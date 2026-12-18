


// #region Imports

import { BUB_SEL_STR } from '../support/bubbles.ts'; // What: Bubble Selector String. Why: Every check reads the bubbles. How: This finds them in the page.
import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only when the card answers the way it should. How: This asserts on what each check reads, such as a bubble's words.
import { reaBubFun   } from '../support/bubbles.ts'; // What: Read Bubbles Function. Why: The count is judged once the card is over. How: This reads back what the sampler saw.
import { samBubFun   } from '../support/bubbles.ts'; // What: Sample Bubbles Function. Why: The bubbles are counted on every frame. How: This starts the count.
import { test        } from '@playwright/test';      // What: Test. Why: Each behavior is its own test. How: This declares them.

// #endregion Imports



/**
 * vacation.spec.ts = Vacation Spec
 *
 * @summary
 * Checks the Merry Christmas Vacation card's lines and lights, in whichever
 * engine the project runs: the bubbles come and go without crowding the
 * window, the last one speaks to the recipient by name, the string of lights
 * ends up lit, and under reduced motion the finished card shows at once.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



const BUL_SEL_STR = '[data-element-name-hook~="bulLitGro"]'; // What: Bulb Selector String. Why: The light show ends with every light on. How: This finds each bulb's lit half by its hook.



test( 'the Vacation card never shows more than two bubbles, then clears them and lights the window', async ( { page : curPagObj } ) => { // What: Bubble Count Test. Why: The bubbles share the wall with the window. How: This samples how many show on every frame of the whole card, then checks none is left and every light is on once the sign-off arrives.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card gives all four lines time to be read. How: This allows a minute and a half.

	await curPagObj.goto( '/merry-christmas-vacation?name=Alex&from=Sam' ); // What: Card Open Call. Why: The bubbles are checked on the card itself. How: This opens its page with motion allowed and both names.

	await samBubFun( curPagObj ); // What: Bubble Sample Call. Why: A third bubble could show for only a moment. How: This starts counting the shown bubbles on every frame.

	await expect( curPagObj.locator( BUL_SEL_STR ).first() ).toHaveCSS( 'opacity', '0' ); // What: Dark Lights Assertion. Why: The lights are saved for the ending. How: This checks the first is off while the lines play.

	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 60000 } ); // What: Sign-Off Assertion. Why: The sign-off is the last thing to arrive. How: This waits for it to show.


	const { maxBubNum, seeBubArr } = await reaBubFun( curPagObj ); // What: Maximum Bubble Number. Why: The check is of the busiest moment. How: This is the most bubbles seen at once. // What: Seen Bubble Array. Why: A bubble that never shows would make the count meaningless. How: This lists the bubbles seen.


	expect( maxBubNum ).toBe( 2 );                 // What: Bubble Count Assertion. Why: Two bubbles overlap in time, never three. How: This checks the busiest moment held exactly two.
	expect( seeBubArr ).toEqual( [ 0, 1, 2, 3 ] ); // What: Seen Bubbles Assertion. Why: All four lines have to be said. How: This checks every bubble showed at some point.

	for ( const bubLocObj of await curPagObj.locator( BUB_SEL_STR ).all() ) await expect( bubLocObj ).toBeHidden(); // What: Cleared Wall Loop. Why: A bubble left behind would cover the window. How: This checks every bubble is hidden.



	expect( await curPagObj.locator( BUL_SEL_STR ).evaluateAll( ( bulLitArr ) => bulLitArr.every( ( bulLitEle ) => Number( getComputedStyle( bulLitEle ).opacity ) > 0.5 ) ) ).toBe( true ); // What: Lit Lights Assertion. Why: The lights blaze on for the greeting and only dim partway as they twinkle. How: This checks every one is more than half lit.


} );



test( 'the last Vacation line speaks to the recipient by name, or to the reader without one', async ( { page : curPagObj } ) => { // What: Named Line Test. Why: The recipient stands in for whoever asked. How: This checks the last line's words with a name and without.


	await curPagObj.goto( '/merry-christmas-vacation?name=Alex' ); // What: Named Card Open Call. Why: The link carries a recipient. How: This opens the card with a name.

	await expect( curPagObj.locator( BUB_SEL_STR ).last() ).toHaveText( 'Yeah. Have you checked our shitters, Alex?' ); // What: Named Line Assertion. Why: The line ends on the recipient. How: This reads the last bubble.

	await curPagObj.goto( '/merry-christmas-vacation' ); // What: Plain Card Open Call. Why: The link carries no recipient. How: This opens the card without a name.

	await expect( curPagObj.locator( BUB_SEL_STR ).last() ).toHaveText( 'Yeah. Have you checked our shitters?' ); // What: Plain Line Assertion. Why: Without a name the line speaks to the reader. How: This reads the last bubble.


} );



test( 'under reduced motion the Vacation card shows its lit window at once, with no snow and the lines kept for screen readers', async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: A visitor who asked for less motion should get the finished card. How: This opens it under reduced motion and checks the greeting, the lights, the still air, and the hidden list.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/merry-christmas-vacation?from=Sam' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it with a sender.

	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible();                      // What: Sign-Off Assertion. Why: The finished card is signed. How: This checks the sign-off shows.
	await expect( curPagObj.getByRole( 'listitem' ) ).toHaveCount( 4 );                   // What: Line List Assertion. Why: Screen readers get the lines from a hidden list. How: This checks all four are in the accessibility tree.
	await expect( curPagObj.locator( BUB_SEL_STR ).first() ).toBeHidden();                // What: Hidden Bubble Assertion. Why: The bubbles are over on the finished card. How: This checks the first is hidden.
	await expect( curPagObj.locator( BUL_SEL_STR ).first() ).toHaveCSS( 'opacity', '1' ); // What: Steady Light Assertion. Why: The lights end up on. How: This checks the first is fully lit.
	await expect( curPagObj.locator( '[class*="snoFlaDiv"]' ) ).toHaveCount( 0 );         // What: No Snow Assertion. Why: The snow never ends, so it never starts here. How: This checks no flake was made.


} );


