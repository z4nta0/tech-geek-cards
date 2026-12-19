


// #region Imports

import { BUB_SEL_STR } from '../support/bubbles.ts'; // What: Bubble Selector String. Why: Every check reads the bubbles. How: This finds them in the page.
import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only when the card answers the way it should. How: This asserts on what each check reads, such as a bubble's words.
import { reaBubFun   } from '../support/bubbles.ts'; // What: Read Bubbles Function. Why: The count is judged once the card is over. How: This reads back what the sampler saw.
import { samBubFun   } from '../support/bubbles.ts'; // What: Sample Bubbles Function. Why: The bubbles are counted on every frame. How: This starts the count.
import { test        } from '@playwright/test';      // What: Test. Why: Each behavior is its own test. How: This declares them.

// #endregion Imports



/**
 * grumpmas.spec.ts = Grumpmas Spec
 *
 * @summary
 * Checks the Merry Grumpmas card's planner entries, in whichever engine the
 * project runs: the bubbles come and go two at a time and clear before the
 * greeting, two that show together never touch on an upright screen, where
 * their pointers aim down at the grump, and under reduced motion the
 * finished card shows at once.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



test( 'the Grumpmas card never shows more than two bubbles, then clears them for its greeting', async ( { page : curPagObj } ) => { // What: Bubble Count Test. Why: The bubbles share the wall with the greeting. How: This samples how many show on every frame until the greeting starts, then checks nothing is left behind.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card gives all seven entries time to be read. How: This allows a minute and a half.

	await curPagObj.goto( '/merry-grumpmas?name=Alex&from=Sam' ); // What: Card Open Call. Why: The bubbles are checked on the card itself. How: This opens its page with motion allowed and both names.

	await samBubFun( curPagObj ); // What: Bubble Sample Call. Why: A third bubble could show for only a moment. How: This starts counting the shown bubbles on every frame.

	await expect( curPagObj.locator( 'h1 *' ).filter( { hasText : /^M$/ } ).first() ).toBeVisible( { timeout : 60000 } ); // What: Greeting Start Assertion. Why: The greeting follows the last entry. How: This waits for its first letter to drop in.


	for ( const bubLocObj of await curPagObj.locator( BUB_SEL_STR ).all() ) await expect( bubLocObj ).toBeHidden( { timeout : 1 } ); // What: Cleared Wall Loop. Why: The greeting lands where the bubbles were. How: This checks every bubble is already gone as it starts, with no time to leave late.



	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 15000 } ); // What: Sign-Off Assertion. Why: The card is signed last. How: This waits for the sign-off.


	const { maxBubNum, seeBubArr } = await reaBubFun( curPagObj ); // What: Maximum Bubble Number. Why: The check is of the busiest moment. How: This is the most bubbles seen at once. // What: Seen Bubble Array. Why: A bubble that never shows would make the count meaningless. How: This lists the bubbles seen.


	expect( maxBubNum ).toBe( 2 );                          // What: Bubble Count Assertion. Why: Two bubbles overlap in time, never three. How: This checks the busiest moment held exactly two.
	expect( seeBubArr ).toEqual( [ 0, 1, 2, 3, 4, 5, 6 ] ); // What: Seen Bubbles Assertion. Why: All seven entries have to be read. How: This checks every bubble showed at some point.


} );



for ( const [ widNum, heiNum ] of [ [ 320, 568 ], [ 375, 553 ], [ 390, 844 ], [ 820, 1180 ] ] ) { // What: Upright Screen Loop. Why: A short phone has the least room over the grump's head. How: This runs the bubble check on phones short and tall, and a tablet.


	test( `the Grumpmas bubbles stay apart and point down at the grump at ${ widNum }x${ heiNum }`, async ( { page : curPagObj } ) => { // What: Upright Bubble Test. Why: The bubbles sit over the grump on an upright screen, where two once overlapped and their pointers aimed off its side. How: This measures every bubble's outline on the finished card, shown for the measuring.


		await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: A bubble still popping up can't be measured. How: This opens the card finished.

		await curPagObj.setViewportSize( { height : heiNum, width : widNum } ); // What: Viewport Call. Why: The check is of this screen. How: This sets its size.

		await curPagObj.goto( '/merry-grumpmas' ); // What: Card Open Call. Why: The bubbles are placed as the card opens. How: This opens its page.

		await expect( curPagObj.locator( BUB_SEL_STR ) ).toHaveCount( 7 ); // What: Bubble Presence Assertion. Why: A card still loading has nothing to measure. How: This waits for all seven.

		await curPagObj.evaluate( () => document.fonts.ready.then( () => undefined ) ); // What: Font Wait Call. Why: A fallback font would give the bubbles other sizes. How: This waits for the card's fonts.


		const bubOutArr = await curPagObj.locator( BUB_SEL_STR ).evaluateAll( ( bubDivArr ) => bubDivArr.map( ( bubDivEle ) => { // What: Bubble Outline Array. Why: Each bubble is checked against the next. How: This reads the box around its shown outline, and where its pointer's tip sits.


			( bubDivEle as HTMLElement ).style.transform = 'none'; // What: Full Size Assignment. Why: A bubble that has left could keep a scale. How: This clears it. // What: Type Assertion Note. Why: The locator types its matches as plain elements. How: The selector finds only divs.


			const shoPolEle = Array.from( bubDivEle.querySelectorAll( 'polygon' ) ).find( ( bubPolEle ) => getComputedStyle( bubPolEle ).display !== 'none' )!; // What: Shown Polygon Element. Why: Each bubble holds an outline per layout. How: This finds the one this screen shows. // What: Non-Null Note. Why: TypeScript can't see that one always shows. How: The stylesheet hides one or the other, never both.
			const scrMatObj = shoPolEle.getScreenCTM()!; // What: Screen Matrix Object. Why: The outline's points are in its drawing's box. How: This turns them into screen pixels, tilt included. // What: Non-Null Note. Why: The type allows null for an element that isn't drawn. How: This outline is.
			const scrPoiArr = Array.from( shoPolEle.points, ( polPoiObj ) => polPoiObj.matrixTransform( scrMatObj ) );                                          // What: Screen Point Array. Why: The check is of what's on screen. How: This converts every point.

			const lowPoiObj = scrPoiArr.reduce( ( curLowObj, scrPoiObj ) => scrPoiObj.y > curLowObj.y ? scrPoiObj : curLowObj ); // What: Lowest Point Object. Why: A pointer aimed at the grump reaches down. How: This is the outline's lowest point, its pointer's tip.



			return { // What: Bubble Outline Return. Why: The test judges the edges and the tip. How: This gathers them in screen pixels.


				botNum : lowPoiObj.y,
				lefNum : Math.min( ...scrPoiArr.map( ( scrPoiObj ) => scrPoiObj.x ) ),
				rigNum : Math.max( ...scrPoiArr.map( ( scrPoiObj ) => scrPoiObj.x ) ),
				tipNum : lowPoiObj.x,
				topNum : Math.min( ...scrPoiArr.map( ( scrPoiObj ) => scrPoiObj.y ) )


			};


		} ) );

		const gruBoxObj = ( await curPagObj.getByRole( 'img', { name : /monster/ } ).boundingBox() )!; // What: Grump Box Object. Why: The pointers have to aim at him. How: This is his drawing's box on screen. // What: Non-Null Note. Why: A hidden element has no box. How: The grump always shows.


		bubOutArr.forEach( ( bubOutObj, linIndNum ) => { // What: Bubble Outline Loop. Why: Every bubble has to be in its place. How: This checks its edges, its pointer, and the gap to the next one.


			expect( bubOutObj.lefNum ).toBeGreaterThanOrEqual( 0 );                           // What: Left Edge Assertion. Why: A cut-off bubble looks broken. How: This checks it clears the left edge.
			expect( bubOutObj.rigNum ).toBeLessThanOrEqual( widNum );                         // What: Right Edge Assertion. Why: A cut-off bubble looks broken. How: This checks it clears the right edge.
			expect( bubOutObj.topNum ).toBeGreaterThanOrEqual( 0 );                           // What: Top Edge Assertion. Why: A cut-off bubble looks broken. How: This checks it clears the top.
			expect( bubOutObj.tipNum ).toBeGreaterThan( gruBoxObj.x );                        // What: Pointer Left Assertion. Why: The pointer aims at the grump. How: This checks its tip isn't left of him.
			expect( bubOutObj.tipNum ).toBeLessThan( gruBoxObj.x + gruBoxObj.width );         // What: Pointer Right Assertion. Why: The pointer aims at the grump. How: This checks its tip isn't right of him.
			expect( bubOutObj.botNum ).toBeLessThan( gruBoxObj.y + gruBoxObj.height * 0.25 ); // What: Face Assertion. Why: A bubble over his eyes would hide his glances. How: This checks its pointer stops in the top quarter of his drawing.



			if ( linIndNum === 0 ) return; // What: First Bubble Check. Why: The first has none before it. How: This stops before the gap check.



			const preOutObj = bubOutArr[ linIndNum - 1 ];          // What: Previous Outline Object. Why: A bubble shares the room with the one before it. How: This is that one's outline.
			const uppFirBoo = preOutObj.topNum < bubOutObj.topNum; // What: Upper First Boolean. Why: The bubbles alternate high and low. How: This is true when the one before is the high one.

			expect( uppFirBoo ? preOutObj.botNum : bubOutObj.botNum ).toBeLessThanOrEqual( uppFirBoo ? bubOutObj.topNum : preOutObj.topNum ); // What: Gap Assertion. Why: Two bubbles showing at once once overlapped here. How: This checks the high one's pointer ends above the low one's top.


		} );


	} );


}



test( 'under reduced motion the Grumpmas card shows its greeting at once, with the entries kept for screen readers', async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: A visitor who asked for less motion should get the finished card. How: This opens it under reduced motion and checks the greeting, the sign-off, the cleared wall, and the hidden list.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/merry-grumpmas?name=Alex&from=Sam' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it with both names.

	await expect( curPagObj.getByRole( 'heading', { name : 'Merry Grumpmas, Alex!' } ) ).toBeVisible(); // What: Greeting Assertion. Why: The greeting names the recipient. How: This checks the heading by its whole name.
	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible();                                    // What: Sign-Off Assertion. Why: The finished card is signed. How: This checks the sign-off shows.
	await expect( curPagObj.getByRole( 'listitem' ) ).toHaveCount( 7 );                                 // What: Line List Assertion. Why: Screen readers get the entries from a hidden list. How: This checks all seven are in the accessibility tree.

	for ( const bubLocObj of await curPagObj.locator( BUB_SEL_STR ).all() ) await expect( bubLocObj ).toBeHidden(); // What: Cleared Wall Loop. Why: The entries are over on the finished card. How: This checks every bubble is hidden.


} );


