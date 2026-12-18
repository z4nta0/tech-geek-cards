


// #region Imports

import type { Page } from '@playwright/test'; // What: Page. Why: Both helpers work on the test's page. How: This types it.

// #endregion Imports



/**
 * bubbles.ts = Bubbles
 *
 * @summary
 * Counts a card's speech bubbles while it plays, for the cards whose lines
 * come and go a few at a time. A sampler looks at every frame, since a
 * bubble too many could show for only a moment, and keeps what it sees in
 * the page until the test reads it back.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Exports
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



// #region Helpers

// #region reaBubFun

/**
 * reaBubFun = Read Bubbles Function
 *
 * @summary
 * Reads back what samBubFun has seen so far. It expects the sampler already
 * started on the same page load.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page the card is playing in.
 *
 * @returns A promise that resolves with the most bubbles shown at once and the
 *          index of each bubble seen, in order.
 *
 * @example
 * ```ts
 * reaBubFun(curPagObj) // => { maxBubNum : 2, seeBubArr : [ 0, 1 ] }
 * ```
 *
*/

const reaBubFun = ( curPagObj : Page ) : Promise< { maxBubNum : number, seeBubArr : number[] } > => curPagObj.evaluate( () => { // What: Read Bubbles Function. Why: The count is judged once the card is over. How: This returns the sampler's record from the page.


	const winBubObj = window as unknown as WinBubTyp; // What: Window Bubble Object. Why: The record is kept in the page. How: This views the window with its two bubble fields. // What: Type Assertion Note. Why: The window has no such fields in its type. How: The as names the ones this test adds.



	return { maxBubNum : winBubObj.__maxBubNum, seeBubArr : winBubObj.__seeBubArr.sort() }; // What: Bubble Record Return. Why: The test asserts on both. How: This hands back the largest count and the seen bubbles in order.


} );

// #endregion reaBubFun



// #region samBubFun

/**
 * samBubFun = Sample Bubbles Function
 *
 * @summary
 * Starts counting the shown bubbles on every frame, a bubble counting once
 * it's more than three quarters opaque, so one fading past another isn't
 * taken for crowding.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page the card is playing in.
 *
 * @returns A promise that settles once the sampler is running, with no value.
 *
 * @example
 * ```ts
 * samBubFun(curPagObj) // => Promise<void>
 * ```
 *
*/

const samBubFun = ( curPagObj : Page ) : Promise< void > => curPagObj.evaluate( ( bubSelStr ) => { // What: Sample Bubbles Function. Why: A third bubble could show for only a moment. How: On every frame, this keeps the most bubbles seen more than three quarters shown at once, and which have been seen.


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

// #endregion samBubFun

// #endregion Helpers



// #region Exports

export { BUB_SEL_STR, reaBubFun, samBubFun }; // What: Named Exports. Why: Each card's spec counts its own bubbles. How: This exports the selector and both helpers.

// #endregion Exports


