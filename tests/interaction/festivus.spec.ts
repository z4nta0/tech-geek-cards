


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the card answers the way it should. How: This asserts on what each check reads, such as a bubble's words.
import { test   } from '@playwright/test'; // What: Test. Why: Each behavior is its own test. How: This declares them.

// #endregion Imports



/**
 * festivus.spec.ts = Festivus Spec
 *
 * @summary
 * Checks the Happy Festivus card's speech bubbles, in whichever engine the
 * project runs: they come and go without ever crowding the wall, they give
 * way to the greeting, two of them speak to the recipient by name, and under
 * reduced motion the finished card shows at once.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type WinBubTyp = { __maxBubNum : number; __seeBubArr : number[] }; // What: Window Bubble Type. Why: The sampler keeps what it sees where the test can read it back. How: This names the most bubbles shown at once and the index of each bubble seen.

// #endregion Types



// #region Constants

const BUB_SEL_STR = '[class*="bubZonDiv"] > div'; // What: Bubble Selector String. Why: Every check reads the bubbles. How: This finds them by the class name Vite keeps inside the hashed class.

// #endregion Constants



// #region Module Init

test( 'the Festivus card never shows more than two bubbles, then clears them for the greeting', async ( { page : curPagObj } ) => { // What: Bubble Count Test. Why: Three long bubbles would cover the room and each other. How: This samples how many show on every frame of the whole card, then checks none is left once the sign-off arrives.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card gives all six lines time to be read. How: This allows a minute and a half.

	await curPagObj.goto( '/happy-festivus?name=Alex&from=Sam' ); // What: Card Open Call. Why: The bubbles are checked on the card itself. How: This opens its page with motion allowed and both names.

	await curPagObj.evaluate( ( bubSelStr ) => { // What: Bubble Sampler Call. Why: A third bubble could show for only a moment. How: On every frame, this keeps the most bubbles seen at least three quarters shown at once, and which have been seen.


		const winBubObj = window as unknown as WinBubTyp; // What: Window Bubble Object. Why: The record is kept where the test can read it back. How: This views the window with its two bubble fields. // What: Type Assertion Note. Why: The window has no such fields in its type. How: The as names the ones this test adds.

		winBubObj.__maxBubNum = 0;  // What: Maximum Bubble Assignment. Why: The card starts with nothing seen. How: This sets the count to zero.
		winBubObj.__seeBubArr = []; // What: Seen Bubble Assignment. Why: The card starts with nothing seen. How: This sets an empty list.


		const samFraFun = () : void => { // What: Sample Frame Function. Why: Every frame is checked. How: This reads the bubbles and asks for the next frame.


			const shoIndArr = Array.from( document.querySelectorAll( bubSelStr ) ).flatMap( ( bubDivEle, bubIndNum ) => Number( getComputedStyle( bubDivEle ).opacity ) > 0.75 && getComputedStyle( bubDivEle ).visibility === 'visible' ? [ bubIndNum ] : [] ); // What: Shown Index Array. Why: A bubble fading past another isn't crowding it. How: This lists the bubbles more than three quarters opaque.


			winBubObj.__maxBubNum = Math.max( winBubObj.__maxBubNum, shoIndArr.length );          // What: Maximum Bubble Update. Why: The check is of the busiest moment. How: This keeps the largest count seen.
			winBubObj.__seeBubArr = [ ...new Set( [ ...winBubObj.__seeBubArr, ...shoIndArr ] ) ]; // What: Seen Bubble Update. Why: A bubble that never shows would make the count meaningless. How: This keeps each bubble's index once it's been seen.

			requestAnimationFrame( samFraFun ); // What: Next Sample Call. Why: The sampling runs for the whole card. How: This asks for the next frame.


		};



		samFraFun(); // What: First Sample Call. Why: The sampling has to start. How: This takes the first sample.


	}, BUB_SEL_STR );

	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 60000 } ); // What: Sign-Off Assertion. Why: The sign-off is the last thing to arrive. How: This waits for it to show.

	expect( await curPagObj.evaluate( () => ( window as unknown as WinBubTyp ).__maxBubNum ) ).toBe( 2 );                              // What: Bubble Count Assertion. Why: Two bubbles overlap in time, never three. How: This checks the busiest moment held exactly two. // What: Type Assertion Note. Why: The window has no such fields in its type. How: The as names the ones this test adds.
	expect( await curPagObj.evaluate( () => ( window as unknown as WinBubTyp ).__seeBubArr.sort() ) ).toEqual( [ 0, 1, 2, 3, 4, 5 ] ); // What: Seen Bubbles Assertion. Why: All six lines have to be said. How: This checks every bubble showed at some point. // What: Type Assertion Note. Why: The window has no such fields in its type. How: The as names the ones this test adds.

	for ( const bubLocObj of await curPagObj.locator( BUB_SEL_STR ).all() ) await expect( bubLocObj ).toBeHidden(); // What: Cleared Wall Loop. Why: A bubble left behind would cover the greeting. How: This checks every bubble is hidden.


} );



test( 'two Festivus lines speak to the recipient by name, or to the reader without one', async ( { page : curPagObj } ) => { // What: Named Lines Test. Why: The grievance and the challenge are made out to the recipient. How: This checks the third and fifth lines' words with a name and without.


	await curPagObj.goto( '/happy-festivus?name=Alex' ); // What: Named Card Open Call. Why: The link carries a recipient. How: This opens the card with a name.

	await expect( curPagObj.locator( BUB_SEL_STR ).nth( 2 ) ).toHaveText( 'Alex, you couldn’t smooth a silk sheet if you had a hot date with a babe… I lost my train of thought.' ); // What: Named Grievance Assertion. Why: The grievance opens with the name. How: This reads the third line.
	await expect( curPagObj.locator( BUB_SEL_STR ).nth( 4 ) ).toHaveText( 'Until you pin me, Alex, Festivus is not over!' );                                                         // What: Named Challenge Assertion. Why: The challenge names the recipient. How: This reads the fifth line.

	await curPagObj.goto( '/happy-festivus' ); // What: Plain Card Open Call. Why: The link carries no recipient. How: This opens the card without a name.

	await expect( curPagObj.locator( BUB_SEL_STR ).nth( 2 ) ).toHaveText( 'You couldn’t smooth a silk sheet if you had a hot date with a babe… I lost my train of thought.' ); // What: Plain Grievance Assertion. Why: Without a name the line speaks to the reader. How: This reads the third line.
	await expect( curPagObj.locator( BUB_SEL_STR ).nth( 4 ) ).toHaveText( 'Until you pin me, Festivus is not over!' );                                                         // What: Plain Challenge Assertion. Why: Without a name the line speaks to the reader. How: This reads the fifth line.


} );



test( 'under reduced motion the Festivus card shows its greeting at once, with the lines kept for screen readers', async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: A visitor who asked for less motion should get the finished card. How: This opens it under reduced motion and checks the greeting, the cleared wall, and the hidden list.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/happy-festivus?from=Sam' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it with a sender.

	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible();       // What: Sign-Off Assertion. Why: The finished card is signed. How: This checks the sign-off shows.
	await expect( curPagObj.getByRole( 'listitem' ) ).toHaveCount( 6 );    // What: Line List Assertion. Why: Screen readers get the lines from a hidden list. How: This checks all six are in the accessibility tree.
	await expect( curPagObj.locator( BUB_SEL_STR ).first() ).toBeHidden(); // What: Hidden Bubble Assertion. Why: The bubbles are over on the finished card. How: This checks the first is hidden.


} );

// #endregion Module Init


