


// #region Imports

import { cdnPowFun } from '../utils/rhythm.ts'; // What: Core-Design-Number Power Function. Why: A bubble grows as it pops up. How: This gives the scale it starts from.
import { durSecFun } from '../utils/rhythm.ts'; // What: Duration Second Function. Why: The bubbles' fades and reading times follow the duration scale. How: This returns a step's length in seconds.
import { gsaEasFun } from './gsap-ease.ts';     // What: GSAP Easing Function. Why: The bubbles ease by the stylesheet's own curves. How: This registers a token's curve with GSAP and returns its name.

// #endregion Imports



/**
 * speech-bubbles.ts = Speech Bubbles
 *
 * @summary
 * The pacing of a card's speech bubbles, for cards whose lines come and go
 * one after another: how long a line stays up before the next arrives, and
 * the steps that bring each bubble in and out. Only the timing lives here,
 * since each card draws and places its own bubbles. Moved here from the
 * Happy Festivus card once a second card spoke the same way.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

const reaSecFun = ( linTexStr : string, worSteStr : string ) : number => linTexStr.split( ' ' ).length * durSecFun( worSteStr ); // What: Reading Seconds Function. Why: A long line has to stay up longer than a short one. How: This allows the given duration step for each word.

// #region bubSeqFun

/**
 * bubSeqFun = Bubble Sequence Function
 *
 * @summary
 * Adds a card's speech bubbles to its timeline, so no more than two show at
 * once. Each pops up in turn and stays while the next one is read: the
 * bubble two before it fades out first, with a head start so their words
 * don't show through each other. The next to last leaves halfway through
 * the last line's reading time, and the last leaves once it's been read.
 * The first starts a Base Plus 6 step in.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param timLinObj - Timeline Object: The card's timeline, which the steps
 *                    are added to at their own seconds.
 * @param bubDivArr - Bubble Div Array: The bubbles, in the order they speak,
 *                    at least two of them.
 * @param linTexArr - Line Text Array: Each bubble's line, whose words are
 *                    counted.
 * @param worSteArr - Word Step Array: The duration step each line allows
 *                    per word.
 *
 * @returns The second the last bubble starts to leave, and the second each
 *          bubble arrives.
 *
 * @example
 * ```ts
 * bubSeqFun(timLinObj, bubDivArr, linTexArr, worSteArr)
 * // => { endSecNum, staSecArr }
 * ```
 *
*/

const bubSeqFun = ( timLinObj : gsap.core.Timeline, bubDivArr : Element[], linTexArr : string[], worSteArr : string[] ) : { endSecNum : number, staSecArr : number[] } => { // What: Bubble Sequence Function. Why: Every line comes and goes the same way. How: This adds each bubble's steps to the timeline and returns their seconds.


	const accEasStr = gsaEasFun( 'acc' );   // What: Accelerate Easing String. Why: A bubble speeds up as it leaves. How: This registers the accelerate token and keeps its GSAP name.
	const fadSecNum = durSecFun( 'p04' );   // What: Fade Seconds Number. Why: An old bubble leaves as a new one arrives. How: Both take a Base Plus 4 step. // Duration Animation Base Plus 4 ~= 486.1ms
	const lasIndNum = bubDivArr.length - 1; // What: Last Index Number. Why: The last two bubbles have no later one to send them off. How: This is the last bubble's place in the list.
	const oveEasStr = gsaEasFun( 'ove' );   // What: Overshoot Easing String. Why: A bubble pops up with a little spring. How: This registers the overshoot token and keeps its GSAP name.

	const staSecArr : number[] = []; // What: Start Seconds Array. Why: A card times its other motion by its lines. How: This gathers the second each bubble arrives.

	let bubSecNum = durSecFun( 'p06' ); // What: Bubble Seconds Number. Why: Each bubble waits for the one before it to be read. How: This is the next bubble's start, opening a Base Plus 6 step in. // Duration Animation Base Plus 6 ~= 853.0ms



	bubDivArr.forEach( ( bubDivEle, bubIndNum ) => { // What: Bubble Loop. Why: Every line comes and goes the same way. How: This adds each bubble's arrival, and the departure of the one two before it.


		if ( bubIndNum > 1 ) { // What: Older Bubble Check. Why: Only two bubbles show at once. How: This clears the bubble two before this one, then gives it a head start.


			timLinObj.to( bubDivArr[ bubIndNum - 2 ], { autoAlpha : 0, duration : fadSecNum, ease : accEasStr }, bubSecNum ); // What: Bubble Leave Step. Why: The older line makes room. How: This fades it out.

			bubSecNum += durSecFun( 'p03' ); // What: Head Start Update. Why: Two bubbles' words shouldn't show through each other. How: This holds the new one back until the old one is nearly gone. // Duration Animation Base Plus 3 ~= 366.9ms


		}



		timLinObj.fromTo( bubDivEle, { autoAlpha : 0, scale : cdnPowFun( -1 ) }, { autoAlpha : 1, duration : fadSecNum, ease : oveEasStr, scale : 1 }, bubSecNum ); // What: Bubble Arrive Step. Why: A new line pops up. How: This fades it in, growing from about three quarters of its size. // Core-Design-Number to the Power of -1 ~= 0.755

		staSecArr.push( bubSecNum ); // What: Start Second Push Call. Why: The card may move something along with the line. How: This keeps the second it arrives.


		bubSecNum += fadSecNum + reaSecFun( linTexArr[ bubIndNum ], worSteArr[ bubIndNum ] ); // What: Bubble Start Update. Why: The next line waits until this one is read. How: This adds the bubble's fade and its reading time, at the line's own pace.


	} );



	timLinObj.to( bubDivArr[ lasIndNum - 1 ], { autoAlpha : 0, duration : fadSecNum, ease : accEasStr }, bubSecNum - reaSecFun( linTexArr[ lasIndNum ], worSteArr[ lasIndNum ] ) / 2 ); // What: Next To Last Bubble Leave Step. Why: The last line ends the show alone. How: This fades the bubble before it out halfway through its reading time.
	timLinObj.to( bubDivArr[ lasIndNum ], { autoAlpha : 0, duration : fadSecNum, ease : accEasStr }, bubSecNum );                                                                       // What: Last Bubble Leave Step. Why: The scene clears for the greeting. How: This fades the last bubble out once it's been read.



	return { endSecNum : bubSecNum, staSecArr }; // What: Bubble Seconds Return. Why: The card's other motion is timed by the lines. How: This hands back when the last bubble leaves and when each one arrives.


};

// #endregion bubSeqFun

// #endregion Helpers



// #region Exports

export { bubSeqFun, reaSecFun }; // What: Named Exports. Why: A card's timeline paces its lines with these. How: This exports both helpers by name.

// #endregion Exports


