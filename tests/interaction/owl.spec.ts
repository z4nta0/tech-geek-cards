


// #region Imports

import { BUB_SEL_STR } from '../support/bubbles.ts'; // What: Bubble Selector String. Why: The bubble checks read the bubbles. How: This finds them in the page.
import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only when the card answers the way it should. How: This asserts on what each check reads, such as the year on the horn.
import { reaBubFun   } from '../support/bubbles.ts'; // What: Read Bubbles Function. Why: The count is judged once the card is over. How: This reads back what the sampler saw.
import { samBubFun   } from '../support/bubbles.ts'; // What: Sample Bubbles Function. Why: The bubbles are counted on every frame. How: This starts the count.
import { test        } from '@playwright/test';      // What: Test. Why: Each behavior is its own test. How: This declares them.

// #endregion Imports



/**
 * owl.spec.ts = Owl Spec
 *
 * @summary
 * Checks the Up Past Midnight card, in whichever engine the project runs:
 * the owl says one line at a time and clears the wall before the greeting,
 * the horn names the year by the visitor's clock on either side of the day
 * the card starts looking ahead, the pendulum swings only when motion is
 * allowed, the window shows on an upright phone, and under reduced motion
 * the finished card shows at once.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const PEN_SEL_STR = 'svg[viewBox="0 -12 160 532"] g[clip-path] > g'; // What: Pendulum Selector String. Why: The swing checks read the pendulum's turn. How: This finds the group the tween rocks, inside the clock's glass.
const YEA_SEL_STR = 'text[data-preview-hide-layer]';                 // What: Year Selector String. Why: The year checks read the horn. How: This finds the year printed on it, the one text the previews hide.

// #endregion Constants



// #region Module Init

test( 'the owl says one line at a time, then clears the wall for the greeting', async ( { page : curPagObj } ) => { // What: Bubble Count Test. Why: The owl talks to himself one thought at a time. How: This samples how many bubbles show on every frame until the greeting starts, then checks nothing is left behind.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card plays for about half a minute. How: This allows a minute and a half.

	await curPagObj.goto( '/up-past-midnight?name=Alex&from=Sam' ); // What: Card Open Call. Why: The bubbles are checked on the card itself. How: This opens its page with motion allowed and both names.

	await samBubFun( curPagObj ); // What: Bubble Sample Call. Why: A second bubble could show for only a moment. How: This starts counting the shown bubbles on every frame.

	await expect( curPagObj.locator( 'h1 *' ).filter( { hasText : /^H$/ } ).first() ).toBeVisible( { timeout : 60000 } ); // What: Greeting Start Assertion. Why: The greeting follows the last line. How: This waits for its first letter to drop in.


	for ( const bubLocObj of await curPagObj.locator( BUB_SEL_STR ).all() ) await expect( bubLocObj ).toBeHidden( { timeout : 1 } ); // What: Cleared Wall Loop. Why: The greeting lands where the bubbles were. How: This checks every bubble is already gone as it starts, with no time to leave late.



	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 15000 } ); // What: Sign-Off Assertion. Why: The card is signed last. How: This waits for the sign-off.


	const { maxBubNum, seeBubArr } = await reaBubFun( curPagObj ); // What: Maximum Bubble Number. Why: The check is of the busiest moment. How: This is the most bubbles seen at once. // What: Seen Bubble Array. Why: A bubble that never shows would make the count meaningless. How: This lists the bubbles seen.


	expect( maxBubNum ).toBe( 1 );                    // What: Bubble Count Assertion. Why: He says one thing at a time. How: This checks the busiest moment held one bubble.
	expect( seeBubArr ).toEqual( [ 0, 1, 2, 3, 4 ] ); // What: Seen Bubbles Assertion. Why: All five lines have to be said. How: This checks every bubble showed at some point.


} );



for ( const [ dayStr, yeaNum ] of [ [ '2026-12-25T23:00:00', 2026 ], [ '2026-12-26T00:30:00', 2027 ], [ '2027-01-01T09:00:00', 2027 ], [ '2027-12-31T23:00:00', 2028 ] ] as const ) { // What: Year Day Loop. Why: The card looks ahead to the coming year from December 26, and names the current one every other day. How: This checks the last evening before that day, its first hour, New Year's Day, and New Year's Eve. // What: Type Assertion Note. Why: A plain array would widen each pair to a list of strings and numbers. How: as const keeps each a date and a year.


	test( `on ${ dayStr.slice( 0, 10 ) } the horn reads ${ yeaNum }`, async ( { page : curPagObj } ) => { // What: Year Test. Why: The card is sent every year, so its year has to come from the date. How: This fixes the page's clock to the day, opens the finished card, and reads the horn and the drawing's name.


		await curPagObj.clock.setFixedTime( new Date( dayStr ) ); // What: Fixed Clock Call. Why: The year is worked out from the visitor's clock. How: This makes the page's Date read the day, in the browser's own time zone.

		await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The horn is unrolled on the finished card. How: This opens the card finished.

		await curPagObj.goto( '/up-past-midnight' ); // What: Card Open Call. Why: The year is set as the card opens. How: This opens its page.

		await expect( curPagObj.locator( YEA_SEL_STR ) ).toHaveText( String( yeaNum ) );                           // What: Horn Year Assertion. Why: The horn prints the year. How: This checks it's the year expected on that day.
		await expect( curPagObj.getByRole( 'img', { name : new RegExp( `reads ${ yeaNum }$` ) } ) ).toBeVisible(); // What: Drawing Name Assertion. Why: Screen readers hear the year in the drawing's name. How: This checks the name ends in the same year.


	} );


}



test( 'the pendulum swings while motion is allowed', async ( { page : curPagObj } ) => { // What: Pendulum Swing Test. Why: The clock ticks on all evening. How: This reads the pendulum's turn twice, a moment apart, and checks it changed.


	await curPagObj.goto( '/up-past-midnight' ); // What: Card Open Call. Why: The pendulum swings from the moment the card opens. How: This opens its page with motion allowed.

	await expect( curPagObj.locator( PEN_SEL_STR ) ).toHaveAttribute( 'transform', /matrix/ ); // What: Swing Start Assertion. Why: The tween sets a turn once it starts. How: This waits for one.


	const firTurStr = await curPagObj.locator( PEN_SEL_STR ).getAttribute( 'transform' ); // What: First Turn String. Why: The swing is judged by a change. How: This reads the pendulum's turn now.


	await expect( curPagObj.locator( PEN_SEL_STR ) ).not.toHaveAttribute( 'transform', firTurStr! ); // What: Swing Assertion. Why: A pendulum stuck in place would look broken. How: This waits for the turn to change. // What: Non-Null Note. Why: TypeScript can't see the attribute is set. How: The assertion above waited for it.


} );



test( 'the window shows behind the owl on an upright phone', async ( { page : curPagObj } ) => { // What: Upright Window Test. Why: The window was once left out on an upright screen. How: This opens the card at a phone's size and checks the window is drawn and reaches above the owl's head.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The finished card is the one measured. How: This opens the card finished.

	await curPagObj.setViewportSize( { height : 844, width : 390 } ); // What: Viewport Call. Why: The check is of an upright phone. How: This sets its size.

	await curPagObj.goto( '/up-past-midnight' ); // What: Card Open Call. Why: The window is placed as the card opens. How: This opens its page.


	const owlBoxObj = ( await curPagObj.getByRole( 'img', { name : /sleepy owl/ } ).boundingBox() )!; // What: Owl Box Object. Why: The window peeks out over the owl. How: This is his drawing's box on screen. // What: Non-Null Note. Why: A hidden element has no box. How: The owl always shows.
	const winBoxObj = await curPagObj.locator( 'svg[viewBox="-12 0 324 256"]' ).boundingBox();        // What: Window Box Object. Why: The window has to show. How: This is its box on screen, or null when it isn't drawn.


	expect( winBoxObj ).not.toBeNull();                                           // What: Window Shown Assertion. Why: The window belongs on every screen. How: This checks it has a box.
	expect( winBoxObj!.y ).toBeLessThan( owlBoxObj.y + owlBoxObj.height * 0.21 ); // What: Window Height Assertion. Why: The window has to show above the owl's head, not hide wholly behind him. How: This checks its top is higher than the top of his head, about a fifth of the way down his drawing, under his hat. // What: Non-Null Note. Why: TypeScript can't see the box is set. How: The assertion above fails first when it isn't.


} );



test( 'under reduced motion the card shows its greeting and the unrolled horn at once, with the lines kept for screen readers', async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: A visitor who asked for less motion should get the finished card. How: This opens it under reduced motion and checks the greeting, the sign-off, the horn, the cleared wall, the still pendulum, and the hidden list.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/up-past-midnight?name=Alex&from=Sam' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it with both names.

	await expect( curPagObj.getByRole( 'heading', { name : 'Happy New Year, Alex!' } ) ).toBeVisible(); // What: Greeting Assertion. Why: The greeting names the recipient. How: This checks the heading by its whole name.
	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible();                                    // What: Sign-Off Assertion. Why: The finished card is signed. How: This checks the sign-off shows.
	await expect( curPagObj.locator( YEA_SEL_STR ) ).toBeVisible();                                     // What: Horn Assertion. Why: The finished card shows the horn unrolled. How: This checks the year on it shows.
	await expect( curPagObj.getByRole( 'listitem' ) ).toHaveCount( 5 );                                 // What: Line List Assertion. Why: Screen readers get the lines from a hidden list. How: This checks all five are in the accessibility tree.
	await expect( curPagObj.locator( PEN_SEL_STR ) ).not.toHaveAttribute( 'transform', /./ );           // What: Still Pendulum Assertion. Why: Nothing loops under reduced motion. How: This checks the pendulum was never turned.

	for ( const bubLocObj of await curPagObj.locator( BUB_SEL_STR ).all() ) await expect( bubLocObj ).toBeHidden(); // What: Cleared Wall Loop. Why: The lines are over on the finished card. How: This checks every bubble is hidden.


} );

// #endregion Module Init


