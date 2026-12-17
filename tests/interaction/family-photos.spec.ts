


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the card asks for the photos it should, when it should. How: This asserts on what each check reads.
import { test   } from '@playwright/test'; // What: Test. Why: The order the photos load in and the copies each screen takes are separate tests. How: This declares them.

// #endregion Imports



/**
 * family-photos.spec.ts = Family Photos Spec
 *
 * @summary
 * Checks how a Family card loads its photos, on the Mother's Day card in
 * whichever engine the project runs. The scenes' photos have to load as the
 * card reaches them rather than all at once, so the first is never held up
 * by the rest, and each kind of screen has to take the copies cut for it, such
 * as an upright screen's upright cuts, with every mosaic cell's photo still
 * covering its cell without being enlarged.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const PHO_PAT_REG = /\/cards\/mothers-day\/[\w-]+\.webp$/; // What: Photo Path Regular-Expression. Why: Only the card's own photos are counted, and the dev server also serves each one's address as a module, with a query. How: This matches an address ending in a WebP in the card's folder.
const SCE_COU_NUM = 10;                                    // What: Scene Count Number. Why: The card has one photo per scene. How: This is how many scenes a Family card plays.

type ScrRowTyp = { copEndStr : string, heiNum : number, labStr : string, widNum : number }; // What: Screen Row Type. Why: Each kind of screen takes its own copies. How: This names the ending its scene photos' names carry, the screen's height and width, and its name in the test's title.

const SCR_ROW_ARR : ScrRowTyp[] = [ // What: Screen Row Array. Why: An upright screen and a wide one take different copies. How: Each row is one screen and the copy it should ask for.


	{ copEndStr : '-portrait', heiNum : 844, labStr : 'an upright phone', widNum : 390  }, // What: Upright Phone Row. Why: An upright screen shows only a photo's middle. How: This expects the upright cuts at 390 by 844.
	{ copEndStr : '',          heiNum : 900, labStr : 'a wide screen',    widNum : 1440 }  // What: Wide Screen Row. Why: A wide screen shows a photo's whole width. How: This expects the full copies at 1,440 by 900.


];

// #endregion Constants



// #region Module Init

test( "a Family card's scene photos load as the card reaches them", async ( { page : curPagObj } ) => { // What: Paced Loading Test. Why: Ten photos fetched at once kept the first from arriving before its scene on a slow phone, and counted against the card's first paint. How: This opens the card playing, checks only the first scene's photo is asked for at first and the second not until the first line has had time to type, then jumps a scene ahead and checks that scene's photo is asked for.


	const reqTimArr : number[] = []; // What: Request Time Array. Why: The gap between requests shows whether the photos wait their turn. How: This collects the time each photo is asked for.


	curPagObj.on( 'request', ( reqCurObj ) => { if ( PHO_PAT_REG.test( reqCurObj.url() ) ) reqTimArr.push( Date.now() ); } ); // What: Request Listener. Why: The page's requests show when it takes each photo. How: This records the time of each photo's request.

	await curPagObj.goto( '/mothers-day' ); // What: Card Open Call. Why: The card asks for its first photo as it opens. How: This opens the Mother's Day card, which plays.

	await expect.poll( () => reqTimArr.length, { timeout : 20000 } ).toBeGreaterThanOrEqual( 2 ); // What: Second Photo Assertion. Why: The second scene's photo still has to load on its own, ahead of its scene. How: This waits until a second photo has been asked for.


	expect( reqTimArr[ 1 ] - reqTimArr[ 0 ] ).toBeGreaterThanOrEqual( 2000 ); // What: Paced Photo Assertion. Why: The second photo is released once the first line is fully written, which takes about four seconds of fading in and typing. How: This checks the second request came at least two seconds after the first.


	const reqCouNum = reqTimArr.length; // What: Request Count Number. Why: The jump below has to add a request. How: This is how many photos were asked for before it.


	await curPagObj.getByRole( 'button', { name : 'Next scene' } ).click(); // What: First Next Click. Why: The second scene's photo is already asked for, so the jump goes one further. How: This presses the scene controls' "Next scene".
	await curPagObj.getByRole( 'button', { name : 'Next scene' } ).click(); // What: Second Next Click. Why: A scene jumped to needs its photo at once. How: This presses "Next scene" again, landing on the third scene.

	await expect.poll( () => reqTimArr.length ).toBeGreaterThan( reqCouNum ); // What: Jumped Photo Assertion. Why: A visitor who jumps ahead shouldn't meet an empty heart. How: This waits until another photo has been asked for.


} );



for ( const scrRowObj of SCR_ROW_ARR ) { // What: Screen Row Loop. Why: Each kind of screen takes its own copies. How: This declares one test per row.


	test( `a Family card on ${ scrRowObj.labStr } takes the photo copies cut for it`, async ( { page : curPagObj } ) => { // What: Screen Copies Test. Why: An upright screen that took the full copies would download three times what it shows, and a mosaic cell given too small a copy would show it blurred. How: This opens the card at the screen's size, steps through its scenes, checks they ask for that screen's copies, skips to the mosaic, and checks every cell's photo covers its cell without being enlarged.


		const reqNamArr : string[] = []; // What: Request Name Array. Why: The copies the card asks for are compared. How: This collects each requested photo's file name.


		curPagObj.on( 'request', ( reqCurObj ) => { if ( PHO_PAT_REG.test( reqCurObj.url() ) ) reqNamArr.push( new URL( reqCurObj.url() ).pathname.split( '/' ).pop()!.replace( '.webp', '' ) ); } ); // What: Request Listener. Why: The page's requests show which copies it takes. How: This records each photo's name without its extension. // What: Non-Null Note. Why: pop() allows undefined for an empty array. How: A path always splits into at least one part.

		await curPagObj.setViewportSize( { height : scrRowObj.heiNum, width : scrRowObj.widNum } ); // What: Viewport Size Call. Why: The copies follow the screen's shape. How: This sets the row's size before the card opens.

		await curPagObj.goto( '/mothers-day' ); // What: Card Open Call. Why: The card asks for its photos as it opens. How: This opens the Mother's Day card.

		for ( let sceIndNum = 1; sceIndNum < SCE_COU_NUM; sceIndNum += 1 ) await curPagObj.getByRole( 'button', { name : 'Next scene' } ).click(); // What: Scene Step Loop. Why: The card asks for each scene's photo as it reaches the scene, and playing all ten would take minutes. How: This presses "Next scene" once per scene after the first.

		await expect.poll( () => new Set( reqNamArr.filter( ( reqNamStr ) => scrRowObj.copEndStr ? reqNamStr.endsWith( scrRowObj.copEndStr ) : !/-(medium|portrait)$/.test( reqNamStr ) ) ).size, { timeout : 20000 } ).toBeGreaterThanOrEqual( SCE_COU_NUM ); // What: Scene Copies Assertion. Why: Every scene's photo has to be the copy cut for the screen. How: This waits until ten different photos have been asked for as the row's copy, the upright cuts on the phone and the full copies on the wide screen.

		await curPagObj.getByRole( 'button', { name : 'Skip to end' } ).click(); // What: Skip Click Call. Why: The mosaic shows at the card's end. How: This presses the scene controls' "Skip to end".

		await expect.poll( () => curPagObj.locator( 'button[aria-label^="View photo"] img' ).evaluateAll( ( celImaArr ) => celImaArr.every( ( celImaEle ) => ( celImaEle as HTMLImageElement ).complete && ( celImaEle as HTMLImageElement ).naturalWidth > 0 ) ), { timeout : 20000 } ).toBe( true ); // What: Cells Loaded Assertion. Why: A cell's copy can only be measured once it has loaded. How: This waits until every cell's photo has arrived. // What: Type Assertion Note. Why: The locator's elements are typed as plain elements. How: The selector matches only images.


		const proLisArr = await curPagObj.locator( 'button[aria-label^="View photo"] img' ).evaluateAll( ( celImaArr ) => celImaArr.flatMap( ( celCurEle, celIndNum ) => { // What: Problem List Array. Why: Every cell is checked at once and reported together. How: This reads each cell's photo and lists what's wrong with it.


			const celImaEle = celCurEle as HTMLImageElement;         // What: Cell Image Element. Why: The photo's own size is read. How: This reads the element as an image. // What: Type Assertion Note. Why: The locator's elements are typed as plain elements. How: The selector matches only images.
			const celAspNum = celImaEle.offsetWidth / celImaEle.offsetHeight; // What: Cell Aspect Number. Why: An upright cut suits only a cell as upright as it. How: This is the cell's laid out width over its height, which a hover's zoom doesn't change.
			const natAspNum = celImaEle.naturalWidth / celImaEle.naturalHeight; // What: Natural Aspect Number. Why: A copy narrower than a full photo is an upright cut. How: This is the loaded copy's width over its height.
			const draScaNum = Math.max( celImaEle.offsetWidth / celImaEle.naturalWidth, celImaEle.offsetHeight / celImaEle.naturalHeight ) * window.devicePixelRatio; // What: Drawn Scale Number. Why: A copy drawn larger than its own pixels shows blurred. How: This is how far the copy is scaled to cover the cell, in device pixels.


			return [ // What: Problems Return. Why: Only text crosses back from the page. How: This lists each problem the cell has.


				...( draScaNum > 1.01 ? [ `cell ${ celIndNum + 1 } enlarges its photo by ${ draScaNum.toFixed( 2 ) }` ] : [] ),                                       // What: Enlarged Photo Problem. Why: A copy too small for its cell shows blurred. How: This reports a copy scaled past its own size, allowing a hundredth for rounding.
				...( natAspNum < 1 && celAspNum > natAspNum + 0.001 ? [ `cell ${ celIndNum + 1 } crops its upright cut sideways` ] : [] ) // What: Cropped Cut Problem. Why: An upright cut in a cell wider than it would show less of the photo than the full copy does. How: This reports an upright copy in a cell less upright than itself.


			];


		} ) );


		expect( proLisArr ).toEqual( [] ); // What: Cell Copies Assertion. Why: Every cell has to show its photo sharp and uncropped by its copy. How: This checks no cell reported a problem.

		expect( reqNamArr.filter( ( reqNamStr ) => ( scrRowObj.copEndStr === '' ) === /-(medium|portrait)$/.test( reqNamStr ) ) ).toEqual( [] ); // What: Screen Copies Assertion. Why: At one device pixel per CSS pixel an upright phone never needs a full copy, and a wide screen shows only full ones. How: This checks the phone asked for no full copy and the wide screen for no smaller one.


	} );


}

// #endregion Module Init


