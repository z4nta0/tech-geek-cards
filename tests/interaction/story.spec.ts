


// #region Imports

import { BUB_SEL_STR } from '../support/bubbles.ts'; // What: Bubble Selector String. Why: Every check reads the bubbles. How: This finds them in the page.
import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only when the card answers the way it should. How: This asserts on what each check reads, such as a bubble's words.
import { reaBubFun   } from '../support/bubbles.ts'; // What: Read Bubbles Function. Why: The count is judged once the card is over. How: This reads back what the sampler saw.
import { samBubFun   } from '../support/bubbles.ts'; // What: Sample Bubbles Function. Why: The bubbles are counted on every frame. How: This starts the count.
import { test        } from '@playwright/test';      // What: Test. Why: Each behavior is its own test. How: This declares them.

// #endregion Imports



/**
 * story.spec.ts = Story Spec
 *
 * @summary
 * Checks the Merry Christmas Story card's lines and laughs, in whichever
 * engine the project runs: the bubbles come and go two at a time, each
 * keeping to its own side of the boy, every laugh shows and then goes, and
 * under reduced motion the finished card shows at once.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



const LAU_SEL_STR = '[class*="lauZonDiv"] > span'; // What: Laugh Selector String. Why: Each laugh has to show and go. How: This finds them by the class name Vite keeps inside the hashed class.



test( 'the Story card never shows more than two bubbles, then clears them and its laughs', async ( { page : curPagObj } ) => { // What: Bubble Count Test. Why: The bubbles share the room with the boy. How: This samples how many show on every frame of the whole card, waits for each laugh in turn, and checks nothing is left behind.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card gives all four lines time to be read. How: This allows a minute and a half.

	await curPagObj.goto( '/merry-christmas-story?name=Alex&from=Sam' ); // What: Card Open Call. Why: The bubbles are checked on the card itself. How: This opens its page with motion allowed and both names.

	await samBubFun( curPagObj ); // What: Bubble Sample Call. Why: A third bubble could show for only a moment. How: This starts counting the shown bubbles on every frame.

	for ( const lauTexStr of [ '*snicker*', 'Ha ha ha!', 'HA HA HA!', '*snort*', 'Hee hee!' ] ) await expect( curPagObj.getByText( lauTexStr, { exact : true } ) ).toBeVisible( { timeout : 60000 } ); // What: Laugh Loop. Why: The brother laughs five times, in this order. How: This waits for each to show, the last once everything else has landed.



	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible(); // What: Sign-Off Assertion. Why: The card is signed before the last laugh. How: This checks the sign-off shows.


	const { maxBubNum, seeBubArr } = await reaBubFun( curPagObj ); // What: Maximum Bubble Number. Why: The check is of the busiest moment. How: This is the most bubbles seen at once. // What: Seen Bubble Array. Why: A bubble that never shows would make the count meaningless. How: This lists the bubbles seen.


	expect( maxBubNum ).toBe( 2 );                 // What: Bubble Count Assertion. Why: Two bubbles overlap in time, never three. How: This checks the busiest moment held exactly two.
	expect( seeBubArr ).toEqual( [ 0, 1, 2, 3 ] ); // What: Seen Bubbles Assertion. Why: All four lines have to be said. How: This checks every bubble showed at some point.

	for ( const leaLocObj of await curPagObj.locator( `${ BUB_SEL_STR }, ${ LAU_SEL_STR }` ).all() ) await expect( leaLocObj ).toBeHidden(); // What: Cleared Room Loop. Why: The finished card is the greeting alone. How: This checks every bubble and laugh is hidden.


} );



for ( const [ widNum, heiNum ] of [ [ 1440, 900 ], [ 390, 844 ], [ 844, 390 ] ] ) { // What: Screen Loop. Why: The bubbles are placed differently on each shape of screen. How: This runs the side check on a desktop and a phone held both ways.


	test( `the Story bubbles keep to their own sides at ${ widNum.toLocaleString( 'en-US' ) }px wide, wherever they land`, async ( { page : curPagObj } ) => { // What: Bubble Side Test. Why: The spots are random, but the first and third lines belong on the left and the others on the right. How: This opens the card at each end and the middle of the random range and measures every bubble.


		await curPagObj.setViewportSize( { height : heiNum, width : widNum } ); // What: Viewport Call. Why: The check is of this screen. How: This sets its size.



		for ( const ranNum of [ 0, 0.5, 0.999 ] ) { // What: Random Loop. Why: A spot at either extreme is the likeliest to stray. How: This fixes what Math.random returns, then opens the card.


			await curPagObj.addInitScript( ( fixRanNum ) => { Math.random = () => fixRanNum; }, ranNum ); // What: Fixed Random Call. Why: The spots have to be known. How: This makes every draw the same from the next page load on.

			await curPagObj.goto( '/merry-christmas-story' ); // What: Card Open Call. Why: The spots are picked as the card opens. How: This loads it again.

			await expect( curPagObj.locator( BUB_SEL_STR ) ).toHaveCount( 4 ); // What: Bubble Presence Assertion. Why: A card still loading has nothing to measure. How: This waits for all four.


			const bubBoxArr = await curPagObj.locator( BUB_SEL_STR ).evaluateAll( ( bubDivArr ) => bubDivArr.map( ( bubDivEle ) => bubDivEle.parentElement!.getBoundingClientRect().toJSON() as DOMRect ) ); // What: Bubble Box Array. Why: Each bubble's place is checked. How: This reads the box that holds it, which the pop-up doesn't scale, as plain data. // What: Non-Null Note. Why: TypeScript can't see that a bubble has a parent. How: The card wraps each one in its spot. // What: Type Assertion Note. Why: toJSON returns an untyped object. How: It holds every field of the rectangle it's called on.


			bubBoxArr.forEach( ( bubBoxObj, linIndNum ) => { // What: Bubble Box Loop. Why: Every bubble has to be in its place. How: This checks each one's side and that it's all on screen, allowing a few pixels for its tilt.


				if ( linIndNum % 2 === 0 ) expect( bubBoxObj.right ).toBeLessThanOrEqual( widNum / 2 + 5 ); // What: Left Side Assertion. Why: The first and third lines come from the left. How: This checks the bubble ends by the middle.

				else expect( bubBoxObj.left ).toBeGreaterThanOrEqual( widNum / 2 - 5 ); // What: Right Side Assertion. Why: The second and fourth lines come from the right. How: This checks the bubble starts past the middle.



				expect( bubBoxObj.left ).toBeGreaterThanOrEqual( 0 );           // What: Left Edge Assertion. Why: A cut-off line can't be read. How: This checks it clears the left edge.
				expect( bubBoxObj.right ).toBeLessThanOrEqual( widNum );        // What: Right Edge Assertion. Why: A cut-off line can't be read. How: This checks it clears the right edge.
				expect( bubBoxObj.top ).toBeGreaterThanOrEqual( 0 );            // What: Top Edge Assertion. Why: A cut-off line can't be read. How: This checks it clears the top.
				expect( bubBoxObj.bottom ).toBeLessThanOrEqual( heiNum - 74 ); // What: Bar Assertion. Why: The floating bar would cover a line. How: This checks it ends above the bar's margin, about 74px.


			} );


		}


	} );


}



test( 'under reduced motion the Story card shows its greeting at once, with no laughs and the lines kept for screen readers', async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: A visitor who asked for less motion should get the finished card. How: This opens it under reduced motion and checks the greeting, the sign-off, the cleared room, and the hidden list.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/merry-christmas-story?name=Alex&from=Sam' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it with both names.

	await expect( curPagObj.getByRole( 'heading', { name : 'Merry Christmas Story, Alex!' } ) ).toBeVisible(); // What: Greeting Assertion. Why: The greeting names the recipient. How: This checks the heading by its whole name.
	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible();                                           // What: Sign-Off Assertion. Why: The finished card is signed. How: This checks the sign-off shows.
	await expect( curPagObj.getByRole( 'listitem' ) ).toHaveCount( 4 );                                        // What: Line List Assertion. Why: Screen readers get the lines from a hidden list. How: This checks all four are in the accessibility tree.

	for ( const leaLocObj of await curPagObj.locator( `${ BUB_SEL_STR }, ${ LAU_SEL_STR }` ).all() ) await expect( leaLocObj ).toBeHidden(); // What: Cleared Room Loop. Why: The lines and laughs are over on the finished card. How: This checks every one is hidden.


} );


