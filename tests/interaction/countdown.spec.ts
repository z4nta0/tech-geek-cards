


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the card plays the way it should. How: This asserts on what each check reads, such as the year on the sign.
import { test   } from '@playwright/test'; // What: Test. Why: Each behavior is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The helper reads the test's page. How: This types it.

// #endregion Imports



/**
 * countdown.spec.ts = Countdown Spec
 *
 * @summary
 * Checks the Midnight Countdown card, in whichever engine the project runs:
 * the clock counts down as the ball drops and is gone by the greeting, even
 * after a phone is turned upright, the rooftop sign rolls over to the year
 * the visitor's clock calls for, the party keeps going only when motion is
 * allowed, and under reduced motion the finished card shows at once.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const BAL_SEL_STR = 'svg[viewBox="0 0 300 600"] > g:first-of-type';                                                                                                  // What: Ball Selector String. Why: The drop is judged by the ball's place. How: This finds the group the timeline slides down the pole.
const CLO_SEL_STR = 'svg[viewBox="0 0 200 200"]'; // What: Clock Selector String. Why: The clock has to go at midnight. How: This finds its drawing.
const GUE_SEL_STR = 'g:has( > [data-element-name-hook~="gueArmGro"] )';                                                                                              // What: Guest Selector String. Why: The guests keep jumping. How: This finds each guest by the arms inside them.
const YEA_DAY_ARR = [ [ '2026-12-25T23:00:00', 2026 ], [ '2026-12-26T00:30:00', 2027 ], [ '2027-01-01T09:00:00', 2027 ], [ '2029-12-31T23:00:00', 2030 ] ] as const; // What: Year Day Array. Why: The card looks ahead to the coming year from December 26, and a new decade rolls two digits. How: Each row pairs a day with the year the sign should show. // What: Type Assertion Note. Why: Without it each row widens to an array of strings and numbers mixed. How: This keeps the day a string and the year a number.

// #endregion Constants



// #region Helpers

const reaSigFun = ( curPagObj : Page ) : Promise< string > => curPagObj.locator( 'g[data-preview-hide-layer]' ).evaluate( ( sigGroEle ) => { // What: Read Sign Function. Why: A digit that has rolled away is still in the page. How: This joins the digits whose middle sits inside the sign's windows, left to right.


	const winRecObj = sigGroEle.querySelector( 'path:last-of-type' )!.getBoundingClientRect(); // What: Window Rect Object. Why: Only a digit in a window shows. How: This measures the row of windows. // What: Non-Null Note. Why: TypeScript can't see that the sign has one. How: The windows are always drawn.



	return Array.from( sigGroEle.querySelectorAll( 'text' ) ).filter( ( digTexEle ) => { // What: Sign Reading Return. Why: The year is read as a visitor sees it. How: This keeps the digits in view and joins them.


		const digRecObj = digTexEle.getBoundingClientRect();    // What: Digit Rect Object. Why: The digit may have rolled out of sight. How: This measures it.
		const midYcoNum = digRecObj.top + digRecObj.height / 2; // What: Middle Y-Coordinate Number. Why: A digit's box is taller than the digit. How: This is its middle, down the screen.



		return midYcoNum > winRecObj.top && midYcoNum < winRecObj.bottom; // What: In View Return. Why: A digit shows when it's in its window. How: This checks its middle is.


	} ).map( ( digTexEle ) => digTexEle.textContent ).join( '' );


} );

// #endregion Helpers



// #region Module Init

test( 'the clock counts down as the ball drops, then stays out of sight when the phone is turned upright', async ( { page : curPagObj } ) => { // What: Countdown Test. Why: The clock once came back into view when a sideways phone was turned upright after the card finished. How: This plays the card on a sideways phone, watches the clock and the ball, then turns the phone and checks the clock is still hidden.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card plays for about 16 seconds. How: This allows a minute and a half for a slow machine.

	await curPagObj.setViewportSize( { height : 390, width : 844 } ); // What: Sideways Viewport Call. Why: The clock drops a sideways phone's short height. How: This sets its size.

	await curPagObj.goto( '/midnight-countdown?name=Alex&from=Sam' ); // What: Card Open Call. Why: The countdown is checked on the card itself. How: This opens its page with motion allowed and both names.

	await expect( curPagObj.locator( CLO_SEL_STR ).getByText( '9', { exact : true } ) ).toBeVisible( { timeout : 15000 } ); // What: Nine Assertion. Why: The clock has to count. How: This waits for its second number.
	await expect( curPagObj.locator( CLO_SEL_STR ).getByText( '10', { exact : true } ) ).toBeHidden();                      // What: Ten Gone Assertion. Why: The clock shows one number at a time. How: This checks the number before it is hidden.


	const staYcoNum = ( await curPagObj.locator( BAL_SEL_STR ).boundingBox() )!.y; // What: Start Y-Coordinate Number. Why: The drop is judged by a change. How: This is the ball's place near the top. // What: Non-Null Note. Why: A hidden element has no box. How: The ball always shows.


	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 45000 } ); // What: Sign-Off Assertion. Why: The card is signed last. How: This waits for the sign-off.
	await expect( curPagObj.locator( CLO_SEL_STR ) ).toBeHidden();                        // What: Clock Gone Assertion. Why: The greeting takes the clock's place. How: This checks the clock is hidden, not just off screen.

	expect( ( await curPagObj.locator( BAL_SEL_STR ).boundingBox() )!.y ).toBeGreaterThan( staYcoNum + 50 ); // What: Ball Drop Assertion. Why: The ball slides down its pole. How: This checks it ended well below where it was. // What: Non-Null Note. Why: A hidden element has no box. How: The ball always shows.

	await curPagObj.setViewportSize( { height : 844, width : 390 } ); // What: Upright Viewport Call. Why: An upright phone is taller than the clock's drop. How: This turns the phone.

	await expect( curPagObj.locator( CLO_SEL_STR ) ).toBeHidden();                                         // What: Clock Still Gone Assertion. Why: The clock mustn't come back behind the tower. How: This checks it's still hidden.
	await expect( curPagObj.getByRole( 'heading', { name : 'Happy New Year, Alex!' } ) ).toBeInViewport(); // What: Greeting Assertion. Why: The greeting has to follow the turn. How: This checks it's on screen by its whole name.


} );



for ( const [ dayStr, yeaNum ] of YEA_DAY_ARR ) { // What: Year Day Loop. Why: The sign has to show the right year on every day. How: This declares one test per row.


	test( `on ${ dayStr.slice( 0, 10 ) } the sign rolls over to ${ yeaNum }`, async ( { page : curPagObj } ) => { // What: Year Test. Why: The card is sent every year, so its year has to come from the date. How: This fixes the page's clock to the day, opens the finished card, and reads the sign and the line screen readers hear.


		await curPagObj.clock.setFixedTime( new Date( dayStr ) ); // What: Fixed Clock Call. Why: The year is worked out from the visitor's clock. How: This makes the page's Date read the day, in the browser's own time zone.

		await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The sign has rolled over on the finished card. How: This opens the card finished.

		await curPagObj.goto( '/midnight-countdown' ); // What: Card Open Call. Why: The year is set as the card opens. How: This opens its page.

		await expect.poll( () => reaSigFun( curPagObj ) ).toBe( String( yeaNum ) );                          // What: Sign Year Assertion. Why: The sign shows the year. How: This checks the digits in its windows, waiting for them to roll over.
		await expect( curPagObj.getByText( `the rooftop sign rolls over to ${ yeaNum }.` ) ).toBeAttached(); // What: Hidden Line Assertion. Why: Screen readers hear the year in a hidden line. How: This checks it names the same one.


	} );


}



test( 'the guests keep jumping once the year has turned', async ( { page : curPagObj } ) => { // What: Party Test. Why: The finished card should still feel like a party. How: This waits for the greeting, then checks a guest's place changes.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The countdown comes first. How: This allows a minute and a half for a slow machine.

	await curPagObj.goto( '/midnight-countdown?from=Sam' ); // What: Card Open Call. Why: The party is checked on the card itself. How: This opens its page with motion allowed.

	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 45000 } ); // What: Finished Assertion. Why: The check is of the card once it's over. How: This waits for the sign-off.


	const firPlaStr = await curPagObj.locator( GUE_SEL_STR ).first().getAttribute( 'transform' ); // What: First Place String. Why: The jump is judged by a change. How: This reads the guest's place now.


	await expect( curPagObj.locator( GUE_SEL_STR ).first() ).not.toHaveAttribute( 'transform', firPlaStr! ); // What: Jump Assertion. Why: A guest stuck in place isn't celebrating. How: This waits for the place to change. // What: Non-Null Note. Why: TypeScript can't see the attribute is set. How: The countdown's hops set one.


} );



test( 'under reduced motion the card shows its greeting at once, with the clock gone and nobody moving', async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: A visitor who asked for less motion should get the finished card. How: This opens it under reduced motion and checks the greeting, the clock, and that nothing moves.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/midnight-countdown?name=Alex&from=Sam' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it with both names.

	await expect( curPagObj.getByRole( 'heading', { name : 'Happy New Year, Alex!' } ) ).toBeVisible(); // What: Greeting Assertion. Why: The greeting names the recipient. How: This checks the heading by its whole name.
	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible();                                    // What: Sign-Off Assertion. Why: The finished card is signed. How: This checks the sign-off shows.
	await expect( curPagObj.locator( CLO_SEL_STR ) ).toBeHidden();                                      // What: Clock Gone Assertion. Why: The countdown is over. How: This checks the clock is hidden.


	const plaSetNum = await curPagObj.locator( GUE_SEL_STR ).first().evaluate( async ( gueGroEle ) => { // What: Place Set Number. Why: Nothing loops under reduced motion. How: This reads the guest's place on thirty frames and counts how many different ones it saw.


		const seePlaSet = new Set< string | null >(); // What: Seen Place Set. Why: A place seen twice counts once. How: This gathers them.


		for ( let fraIndNum = 0; fraIndNum < 30; fraIndNum++ ) { // What: Frame Loop. Why: A jump would show within half a second. How: This reads the place once a frame.


			await new Promise( requestAnimationFrame ); // What: Frame Wait Call. Why: The place changes at most once a frame. How: This waits for the next one.

			seePlaSet.add( gueGroEle.getAttribute( 'transform' ) ); // What: Place Add Call. Why: Each new place is counted. How: This adds the current one.


		}



		return seePlaSet.size; // What: Count Return. Why: The test compares a number. How: This is how many places were seen.


	} );


	expect( plaSetNum ).toBe( 1 ); // What: Still Guest Assertion. Why: Nobody moves on the finished card. How: This checks only one place was seen.


} );

// #endregion Module Init


