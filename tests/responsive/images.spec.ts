


// #region Imports

import { expect    } from '@playwright/test';     // What: Expect. Why: Each page passes only when no image in view waits to load. How: This asserts the problem list is empty.
import { opePagFun } from '../support/states.ts'; // What: Open Page Function. Why: The copy checks open a page on a screen of their own. How: This loads a path and waits for its page to render.
import { opeStaFun } from '../support/states.ts'; // What: Open State Function. Why: Each page is measured settled at its size. How: This loads the page and waits for it.
import { test      } from '@playwright/test';     // What: Test. Why: Each page at each size is its own test. How: This declares them.

// #endregion Imports



/**
 * images.spec.ts = Images Spec
 *
 * @summary
 * Checks that every image in view as a page opens loads at once, in
 * whichever engine the project runs, per the Images rule's loading='lazy' for
 * an image that starts below the fold. Each page with card tiles opens at a
 * phone, a tablet, a portrait monitor, and two desktop sizes, and any image
 * on screen at the top of the page that still carries loading='lazy' is a
 * problem. It also checks each kind of screen downloads the copy of a card's
 * preview cut for it, per the Page Speed rule, since a phone given the full
 * copy downloads several times what it shows.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const COP_ROW_ARR : [ string, number, number, number, string, string ][] = [ // What: Copy Row Array. Why: Which copy of a preview a screen downloads depends on its width and how many device pixels it draws per CSS pixel. How: Each row is a page, a screen's width, height, and pixel ratio, the class of the previews checked, and the ending of the copy they should use.


	[ '/', 412, 823, 1.75, 'envCarIma', '-small' ],         // What: Phone Envelope Row. Why: A card in Home's envelope shows about 167px wide on a phone. How: PageSpeed's test phone should take the 400px copy.
	[ '/', 412, 823, 1.75, 'staPreIma', '-phone' ],         // What: Phone Home Tile Row. Why: A tile on PageSpeed's test phone shows about 630 device pixels wide. How: It should take the 640px copy.
	[ '/gallery', 390, 844, 3, 'staPreIma', '' ],           // What: Dense Phone Row. Why: A phone with three device pixels to a CSS pixel shows a tile over 1,000 device pixels wide. How: It should take the full copy.
	[ '/gallery', 412, 823, 1.75, 'staPreIma', '-phone' ],  // What: Phone Gallery Tile Row. Why: A tile on PageSpeed's test phone shows about 630 device pixels wide. How: It should take the 640px copy.
	[ '/gallery', 1440, 900, 1, 'staPreIma', '-phone' ],    // What: Desktop Row. Why: A tile on a 1,440px desktop screen shows about 415px wide. How: It should take the 640px copy too, the smallest that covers it.
	[ '/gallery', 1440, 900, 1.75, 'staPreIma', '-medium' ] // What: Scaled Desktop Row. Why: The same tile on a screen scaled to 175% shows about 730 device pixels wide. How: It should take the 800px copy.


];

const PAG_PAT_ARR = [ '/', '/gallery' ]; // What: Page Path Array. Why: These pages show card tiles, whose previews decide between loading at once and lazily. How: This lists Home and the Gallery.

const VIE_SIZ_ARR = [ // What: Viewport Size Array. Why: How much of a page is in view as it opens depends on the screen. How: Each row is a screen's width and height.


	{ heiNum : 844,  widNum : 390  }, // What: Phone Size Row. Why: A phone shows one column. How: This is a common phone.
	{ heiNum : 1366, widNum : 1024 }, // What: Tablet Size Row. Why: A tall tablet shows two columns and more rows. How: This is a large tablet held upright.
	{ heiNum : 1920, widNum : 1080 }, // What: Portrait Monitor Row. Why: A monitor turned upright shows the most of a page. How: This is a 1080p monitor turned on its side.
	{ heiNum : 900,  widNum : 1440 }, // What: Laptop Size Row. Why: A laptop shows a desktop layout with a short screen. How: This is a common laptop.
	{ heiNum : 1440, widNum : 2560 }  // What: Large Desktop Row. Why: A large monitor shows the desktop layout with a tall screen. How: This is a 1440p monitor.


];

// #endregion Constants



// #region Module Init

for ( const patCurStr of PAG_PAT_ARR ) { // What: Page Loop. Why: Each page with tiles is checked. How: This walks the page paths.


	for ( const vieSizObj of VIE_SIZ_ARR ) { // What: Size Loop. Why: Each screen size is its own test. How: This walks the sizes.


		test( `${ patCurStr } at ${ vieSizObj.widNum }x${ vieSizObj.heiNum } loads every image in view at once`, async ( { page : curPagObj } ) => { // What: In View Image Test. Why: An image in view as the page opens shouldn't wait to be scrolled near. How: This opens the page settled at the size and lists each lazy image on screen at the top.


			await opeStaFun( curPagObj, { heiNum : vieSizObj.heiNum, ideStr : `images-${ vieSizObj.widNum }`, patStr : patCurStr, widNum : vieSizObj.widNum } ); // What: Page Open Call. Why: Positions are read once the page is at rest. How: This opens the page at the size, back at the top.


			const proLisArr = await curPagObj.evaluate( () => Array.from( document.images ).filter( ( imaCurEle ) => imaCurEle.loading === 'lazy' && imaCurEle.getBoundingClientRect().top < innerHeight && imaCurEle.getBoundingClientRect().bottom > 0 ).map( ( imaCurEle ) => `image "${ imaCurEle.alt }" is in view but lazy` ) ); // What: Problem List Array. Why: Each lazy image on screen is one problem. How: This keeps the lazy images whose box overlaps the screen and names each by its alt text.

			expect( proLisArr ).toEqual( [] ); // What: No Problems Assertion. Why: Every image in view should load at once. How: This checks the list is empty.


		} );


	}


}




for ( const [ patCurStr, vieWidNum, vieHeiNum, pixRatNum, imaClaStr, copEndStr ] of COP_ROW_ARR ) { // What: Copy Row Loop. Why: Each kind of screen is its own test. How: This walks the rows.


	test( `${ patCurStr } at ${ vieWidNum.toLocaleString( 'en-US' ) }px wide and a pixel ratio of ${ pixRatNum } shows the ${ copEndStr.slice( 1 ) || 'full' } copy of each ${ imaClaStr } preview`, async ( { browser : curBroObj, baseURL : basUrlStr } ) => { // What: Preview Copy Test. Why: A sizes hint that drifts from the layout would have a phone download a copy far larger than it shows, or a blurry one. How: This opens the page on a screen of the row's size and pixel ratio and reads which copy each preview chose.


		const curCotObj = await curBroObj.newContext( { baseURL : basUrlStr, deviceScaleFactor : pixRatNum, viewport : { height : vieHeiNum, width : vieWidNum } } ); // What: Current Context Object. Why: A screen's pixel ratio is set when its context is made. How: This opens one at the row's size and ratio.
		const curPagObj = await curCotObj.newPage();                                                                                                                  // What: Current Page Object. Why: The page loads on that screen. How: This opens a page in the context.


		await opePagFun( curPagObj, patCurStr ); // What: Page Open Call. Why: The previews choose their copies as the page loads. How: This opens the page and waits for it to render.


		const copSouArr = await curPagObj.locator( `img[class*="${ imaClaStr }"]` ).evaluateAll( ( imaEleArr : HTMLImageElement[] ) => Promise.all( imaEleArr.filter( ( imaCurEle ) => imaCurEle.loading !== 'lazy' ).map( async ( imaCurEle ) => { // What: Copy Source Array. Why: An image names the copy it chose once it has loaded. How: This waits for each preview that loads at once and reads the file name of the copy it shows.


			await imaCurEle.decode(); // What: Image Decode Wait. Why: The chosen copy is only known once the image has loaded. How: This waits until it's drawn.



			return new URL( imaCurEle.currentSrc ).pathname.split( '/' ).pop() ?? ''; // What: File Name Return. Why: The copy is told by its file's name. How: This reads the last part of the chosen copy's path.


		} ) ) );


		await curCotObj.close(); // What: Context Close Call. Why: The context was opened by the test rather than by Playwright. How: This closes it once the previews are read.

		expect( copSouArr.length ).toBeGreaterThan( 0 );                                                                          // What: Previews Found Assertion. Why: An empty list would pass the check below without proving anything. How: This checks the page showed some previews.
		expect( copSouArr.filter( ( copSouStr ) => !copSouStr.endsWith( `-card-preview-image${ copEndStr }.webp` ) ) ).toEqual( [] ); // What: Right Copy Assertion. Why: Each screen should get the copy cut for it. How: This checks every preview's file name, which the dev server leaves without a hash, ends with the row's ending.


	} );


}

// #endregion Module Init


