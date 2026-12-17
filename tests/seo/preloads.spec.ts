


// #region Imports

import { CAR_DAT_ARR } from '../../src/ui/card-data.ts'; // What: Card Data Array. Why: Every card has a raw page of its own. How: The raw page list gains one row per card.
import { expect      } from '@playwright/test';          // What: Expect. Why: Each check passes only when a page's raw HTML names what the page loads. How: This asserts on what each check reads.
import { test        } from '@playwright/test';          // What: Test. Why: Each raw page is its own test. How: This declares them.

// #endregion Imports



/**
 * preloads.spec.ts = Preloads Spec
 *
 * @summary
 * Checks the raw pages the build writes, in whichever engine the project
 * runs: Home's, and the one each card and each split-out site page has.
 * A page's raw HTML has to name every built script and stylesheet the page
 * goes on to request, each fetched once, so nothing waits for the app's
 * script to be found, and every font it preloads has to be one the page
 * shows. Each page's rewrite rule has to sit ahead of the catch-all in the
 * built rules, since without it the address would serve Home's page. A raw
 * page that preloads an image has to offer it as the page's own image does,
 * so the browser fetches one file for both.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const PRE_URL_STR = 'http://localhost:5205'; // What: Preview URL String. Why: The raw pages are written by the build, which only the preview server serves. How: This is its address.

// #region FON_FAC_OBJ

/**
 * FON_FAC_OBJ = Font Face Object
 *
 * @summary
 * The font face each preloaded font file belongs to, keyed by the name the
 * file's built name opens with. Every row is the face's family, its style,
 * and its weight as the stylesheet declares it, which the font check matches
 * against the faces the page has loaded.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const FON_FAC_OBJ : Record< string, [ string, string, string ] > = { // What: Font Face Object. Why: A preloaded file is used only if the page loads the face it belongs to. How: Each key is a font file's name without its hash.


	'dm-mono-latin-400-normal' : [ 'DM Mono', 'normal', '400' ],
	'dm-mono-latin-500-normal' : [ 'DM Mono', 'normal', '500' ],
	'lora-latin-italic'        : [ 'Lora', 'italic', '400' ],
	'syne-latin-normal'        : [ 'Syne', 'normal', '400 800' ]


};

// #endregion FON_FAC_OBJ



const RAW_PAG_ARR : [ string, string ][] = [ // What: Raw Page Array. Why: Each kind of page has its own raw page. How: Each row pairs an address with the file Netlify serves there.


	[ '/', '/index.html' ],              // What: Home Row. Why: Home's raw page is the built page itself. How: This names it.
	[ '/about', '/about.html' ],         // What: About Row. Why: About loads its own code. How: This names its raw page.
	[ '/contact', '/contact.html' ],     // What: Contact Row. Why: Contact loads its own code. How: This names its raw page.
	[ '/gallery', '/gallery.html' ],     // What: Gallery Row. Why: The Gallery loads its own code. How: This names its raw page.

	...CAR_DAT_ARR.map( ( carDatObj ) : [ string, string ] => [ `/${ carDatObj.sluStr }`, `/${ carDatObj.sluStr }.html` ] ) // What: Card Rows. Why: A card's page loads the card page's code and the card's own. How: This names each card's raw page.


];

const IMA_PAG_ARR : string[] = [ '/fathers-day', '/gallery', '/merry-christmas', '/merry-ernest-christmas', '/mothers-day' ]; // What: Image Page Array. Why: These raw pages preload the image their page first shows. How: Each is a page's address, whose raw page is the address with .html.

type VieRowTyp = { heiNum : number, labStr : string, widNum : number }; // What: Viewport Row Type. Why: A preload can depend on the screen's shape and width. How: This names a screen's height, its name in the test's title, and its width.

const VIE_ROW_ARR : VieRowTyp[] = [ // What: Viewport Row Array. Why: An upright phone and a wide screen can take different copies of the preloaded image. How: Each row is one screen.


	{ heiNum : 844, labStr : 'an upright phone', widNum : 390  }, // What: Upright Phone Row. Why: A phone takes the smaller copies and a Family card's upright cut. How: This is 390 by 844.
	{ heiNum : 900, labStr : 'a wide screen',    widNum : 1440 }  // What: Wide Screen Row. Why: A wide screen takes the larger copies and a Family card's full photo. How: This is 1,440 by 900.


];

// #endregion Constants



// #region Module Init

for ( const [ patStr, rawPatStr ] of RAW_PAG_ARR ) { // What: Raw Page Loop. Why: Every raw page has to ask for its own page's files. How: This declares one test per row.


	test( `${ patStr } names every script and stylesheet it loads, and only fonts it shows, in its raw page`, async ( { page : curPagObj, request : reqCotObj } ) => { // What: Page Files Test. Why: A file found only once the app's script has run starts loading a step late on a slow phone, and a preloaded font the page never shows is a wasted download. How: This opens the raw page at its address and compares the files it requests, and the font faces it loads, with what its HTML names.


		const rawHtmStr = await ( await reqCotObj.get( `${ PRE_URL_STR }${ rawPatStr }` ) ).text();          // What: Raw HTML String. Why: The browser can only start early on what the raw page names. How: This fetches the built file.
		const redTexStr = await ( await reqCotObj.get( `${ PRE_URL_STR }/_redirects` ) ).text();             // What: Redirects Text String. Why: The raw page is only served at its address through a rewrite rule. How: This fetches the built rules.
		const rulLisArr = redTexStr.split( '\n' ).map( ( linCurStr ) => linCurStr.trim().split( /\s+/ ) );   // What: Rule List Array. Why: Each rule is checked by its fields. How: This splits each line into them.
		const preFonArr = Array.from( rawHtmStr.matchAll( /\/assets\/([a-z0-9-]+?)-[\w-]{8}\.woff2/g ), ( fonMatArr ) => fonMatArr[ 1 ] ); // What: Preloaded Font Array. Why: Each font the raw page preloads has to be one the page shows. How: This reads each preloaded font file's name without its hash.

		const reqFilArr : string[] = []; // What: Request File Array. Why: Every file the page loads is compared. How: This collects each script's and stylesheet's path.


		curPagObj.on( 'request', ( reqCurObj ) => { if ( /\/assets\/.*\.(css|js)$/.test( reqCurObj.url() ) ) reqFilArr.push( new URL( reqCurObj.url() ).pathname ); } ); // What: Request Listener. Why: The page's requests show what it loads. How: This records the built scripts and stylesheets.

		await curPagObj.route( `${ PRE_URL_STR }${ patStr }`, ( rouCurObj ) => rouCurObj.fulfill( { body : rawHtmStr, contentType : 'text/html' } ) ); // What: Rewrite Route Call. Why: The preview server doesn't read Netlify's rules, so it would serve index.html here. How: This answers the address with its raw page, as Netlify does.

		await curPagObj.goto( `${ PRE_URL_STR }${ patStr }` ); // What: Page Open Call. Why: The page loads its files as a visitor's would. How: This opens the address.

		await expect( curPagObj.locator( '#main h1, #main [class*="carStaDiv"] > :not([class*="carLoaPar"])' ).first() ).toBeAttached(); // What: Page Shown Assertion. Why: Every file the page needs has loaded once it shows. How: This waits for a site page's heading or a card's own element.


		const fonUseArr = await curPagObj.evaluate( async ( fonFacArr ) => { // What: Font Use Array. Why: A preloaded font counts as used only once the page has loaded its face. How: This waits for the page's fonts, then reports, for each face, whether one like it has loaded.


			await document.fonts.ready; // What: Fonts Ready Wait. Why: A face loads only once text needs it. How: This waits until the fonts the page uses have loaded.



			return fonFacArr.map( ( [ famNamStr, styNamStr, weiValStr ] ) => Array.from( document.fonts ).some( ( fonFacObj ) => fonFacObj.family.replace( /['"]/g, '' ) === famNamStr && fonFacObj.style === styNamStr && fonFacObj.weight === weiValStr && fonFacObj.status === 'loaded' ) ); // What: Loaded Faces Return. Why: Only text crosses back from the page. How: This answers true for each face the page has loaded, matched by family, style, and weight.


		}, preFonArr.map( ( preFonStr ) => FON_FAC_OBJ[ preFonStr ] ) );


		expect( preFonArr.length ).toBeGreaterThan( 0 );                                                                                                 // What: Fonts Found Assertion. Why: An empty list would pass the font check below without proving anything. How: This checks the raw page preloads some fonts.
		expect( preFonArr.filter( ( preFonStr ) => !fonUseArr[ preFonArr.indexOf( preFonStr ) ] ) ).toEqual( [] );                                       // What: Used Fonts Assertion. Why: A preloaded font the page never shows is downloaded for nothing. How: This checks every preloaded font's face has loaded.
		expect( reqFilArr.length ).toBeGreaterThan( 0 );                                                                                                 // What: Files Found Assertion. Why: An empty list would pass the checks below without proving anything. How: This checks some files were requested.
		expect( reqFilArr.filter( ( filPatStr ) => !rawHtmStr.includes( filPatStr ) ) ).toEqual( [] );                                                   // What: Named Files Assertion. Why: A file the raw page leaves out loads late. How: This checks the raw page names every one.
		expect( reqFilArr.filter( ( filPatStr, filIndNum ) => reqFilArr.indexOf( filPatStr ) !== filIndNum ) ).toEqual( [] );                            // What: Single Fetch Assertion. Why: A preload the app can't reuse would fetch its file twice. How: This checks no file was requested again.



		if ( patStr !== '/' ) { // What: Own Page Check. Why: Home's raw page is index.html itself, which needs no rewrite rule. How: This checks the rule of every page with a copy of its own.


			expect( rulLisArr.findIndex( ( rulFieArr ) => rulFieArr.join( ' ' ) === `${ patStr } ${ rawPatStr } 200` ) ).toBeGreaterThanOrEqual( 0 );                    // What: Rule Found Assertion. Why: Without its rule the address would serve index.html. How: This checks the built rules hold it.
			expect( rulLisArr.findIndex( ( rulFieArr ) => rulFieArr[ 0 ] === patStr ) ).toBeLessThan( rulLisArr.findIndex( ( [ rulPatStr ] ) => rulPatStr === '/*' ) ); // What: Rule Order Assertion. Why: Netlify uses the first rule that matches, so the catch-all has to come later. How: This compares their places.


		}


	} );


}



for ( const patStr of IMA_PAG_ARR ) for ( const vieRowObj of VIE_ROW_ARR ) { // What: Image Page Loop. Why: Each image preload is checked on each kind of screen. How: This declares one test per page and screen.


	test( `${ patStr } preloads the image it first shows, as its page offers it, on ${ vieRowObj.labStr }`, async ( { page : curPagObj, request : reqCotObj } ) => { // What: Image Preload Test. Why: A preload that offered other copies or sizes than the page's own image would download one file for the preload and another for the image. How: This opens the raw page at the screen's size, finds the preload that applies there, checks an image in the page offers the same copies at high priority, and checks the file that image shows was fetched from the server once.


		const rawHtmStr = await ( await reqCotObj.get( `${ PRE_URL_STR }${ patStr }.html` ) ).text(); // What: Raw HTML String. Why: The preload sits in the raw page. How: This fetches the built file.

		const fetPatArr : string[] = []; // What: Fetched Path Array. Why: A file fetched twice shows the preload wasn't reused. How: This collects the path of every image the server is asked for.


		await curPagObj.setViewportSize( { height : vieRowObj.heiNum, width : vieRowObj.widNum } ); // What: Viewport Size Call. Why: The preload that applies and the copy it picks follow the screen. How: This sets the row's size before the page opens.

		await curPagObj.route( `${ PRE_URL_STR }${ patStr }`, ( rouCurObj ) => rouCurObj.fulfill( { body : rawHtmStr, contentType : 'text/html' } ) ); // What: Rewrite Route Call. Why: The preview server doesn't read Netlify's rules, so it would serve index.html here. How: This answers the address with its raw page, as Netlify does.

		await curPagObj.route( /\/assets\/.*\.webp$/, async ( rouCurObj ) => { // What: Image Route. Why: The preview server doesn't send Netlify's headers, and without the year-long cache the site gives its assets an engine may fetch a preloaded file again. How: This notes each image the server is asked for and answers it with the assets' cache header.


			const serResObj = await rouCurObj.fetch(); // What: Server Response Object. Why: The image itself still comes from the preview server. How: This fetches it.


			fetPatArr.push( new URL( rouCurObj.request().url() ).pathname ); // What: Fetched Path Push. Why: Every fetch is counted. How: This records the image's path.

			await rouCurObj.fulfill( { headers : { ...serResObj.headers(), 'cache-control' : 'public, max-age=31536000, immutable' }, response : serResObj } ); // What: Cached Reply Call. Why: The live site lets browsers keep its assets. How: This passes the image on with the header public/_headers gives /assets/.


		} );

		await curPagObj.goto( `${ PRE_URL_STR }${ patStr }` ); // What: Page Open Call. Why: The page fetches its preload and its image as a visitor's would. How: This opens the address.


		const preRecArr = await curPagObj.evaluate( () => Array.from( document.querySelectorAll< HTMLLinkElement >( 'link[rel="preload"][as="image"]' ) ).filter( ( preLinEle ) => !preLinEle.media || window.matchMedia( preLinEle.media ).matches ).map( ( preLinEle ) => ( { hreStr : preLinEle.getAttribute( 'href' ), priStr : preLinEle.getAttribute( 'fetchpriority' ), setStr : preLinEle.getAttribute( 'imagesrcset' ), sizStr : preLinEle.getAttribute( 'imagesizes' ) } ) ) ); // What: Preload Record Array. Why: Only the preload whose media query matches the screen is fetched. How: This reads each applying image preload's address, priority, source set, and sizes.


		expect( preRecArr.length ).toBe( 1 );            // What: One Preload Assertion. Why: Two preloads applying at once would fetch two files. How: This checks exactly one applies on this screen.
		expect( preRecArr[ 0 ].priStr ).toBe( 'high' ); // What: Preload Priority Assertion. Why: The image is the page's largest first paint. How: This checks the preload asks for high priority.


		const pagImaObj = curPagObj.locator( preRecArr[ 0 ].setStr ? `img[fetchpriority="high"][srcset="${ preRecArr[ 0 ].setStr }"][sizes="${ preRecArr[ 0 ].sizStr }"]` : `img[fetchpriority="high"][src="${ preRecArr[ 0 ].hreStr }"]` ).first(); // What: Page Image Object. Why: The preload is only reused by an image offering the same files, and the image should ask for the priority its preload does. How: This finds the page's high priority image with the preload's source set and sizes, or its one address.


		await expect( pagImaObj ).toBeAttached(); // What: Image Found Assertion. Why: A preload no image matches is fetched for nothing. How: This waits for the matching image to be in the page.

		await expect.poll( () => pagImaObj.evaluate( ( pagImaEle ) => ( pagImaEle as HTMLImageElement ).complete && ( pagImaEle as HTMLImageElement ).naturalWidth > 0 ) ).toBe( true ); // What: Image Loaded Assertion. Why: The file the image shows is known once it has loaded. How: This waits until it has. // What: Type Assertion Note. Why: The locator's element is typed as a plain element. How: The selector matches only images.


		const shoPatStr = await pagImaObj.evaluate( ( pagImaEle ) => new URL( ( pagImaEle as HTMLImageElement ).currentSrc ).pathname ); // What: Shown Path String. Why: The image shows one of the offered copies. How: This reads the path of the file it took. // What: Type Assertion Note. Why: The locator's element is typed as a plain element. How: The selector matches only images.


		expect( fetPatArr.filter( ( fetPatStr ) => fetPatStr === shoPatStr ).length ).toBe( 1 ); // What: Single Fetch Assertion. Why: A preload the image couldn't reuse would fetch its file twice. How: This checks the server was asked for the shown file once.


	} );


}

// #endregion Module Init


