


// #region Imports

import { BUB_SEL_STR } from '../support/bubbles.ts'; // What: Bubble Selector String. Why: Every check reads the bubbles. How: This finds them in the page.
import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only when the card answers the way it should. How: This asserts on what each check reads, such as a bubble's words.
import { reaBubFun   } from '../support/bubbles.ts'; // What: Read Bubbles Function. Why: The count is judged once the card is over. How: This reads back what the sampler saw.
import { samBubFun   } from '../support/bubbles.ts'; // What: Sample Bubbles Function. Why: The bubbles are counted on every frame. How: This starts the count.
import { test        } from '@playwright/test';      // What: Test. Why: Each behavior is its own test. How: This declares them.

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
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



test( 'the Festivus card never shows more than two bubbles, then clears them for the greeting', async ( { page : curPagObj } ) => { // What: Bubble Count Test. Why: Three long bubbles would cover the room and each other. How: This samples how many show on every frame of the whole card, then checks none is left once the sign-off arrives.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card gives all six lines time to be read. How: This allows a minute and a half.

	await curPagObj.goto( '/happy-festivus?name=Alex&from=Sam' ); // What: Card Open Call. Why: The bubbles are checked on the card itself. How: This opens its page with motion allowed and both names.

	await samBubFun( curPagObj ); // What: Bubble Sample Call. Why: A third bubble could show for only a moment. How: This starts counting the shown bubbles on every frame.

	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 60000 } ); // What: Sign-Off Assertion. Why: The sign-off is the last thing to arrive. How: This waits for it to show.

	const { maxBubNum, seeBubArr } = await reaBubFun( curPagObj ); // What: Maximum Bubble Number. Why: The check is of the busiest moment. How: This is the most bubbles seen at once. // What: Seen Bubble Array. Why: A bubble that never shows would make the count meaningless. How: This lists the bubbles seen.


	expect( maxBubNum ).toBe( 2 );                       // What: Bubble Count Assertion. Why: Two bubbles overlap in time, never three. How: This checks the busiest moment held exactly two.
	expect( seeBubArr ).toEqual( [ 0, 1, 2, 3, 4, 5 ] ); // What: Seen Bubbles Assertion. Why: All six lines have to be said. How: This checks every bubble showed at some point.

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


