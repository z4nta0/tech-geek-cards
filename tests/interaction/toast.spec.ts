


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the card plays the way it should. How: This asserts on what each check reads, such as the year in the bubbles.
import { test   } from '@playwright/test'; // What: Test. Why: Each behavior is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The helper reads the test's page. How: This types it.

// #endregion Imports



/**
 * toast.spec.ts = Toast Spec
 *
 * @summary
 * Checks the Champagne Toast card, in whichever engine the project runs: the
 * bubbles wait for the glasses' clink and then draw the year, which follows
 * its place when a phone is turned, the year is the one the visitor's clock
 * calls for, the bubbles keep moving only when motion is allowed, and under
 * reduced motion the finished card shows at once.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const YEA_DAY_ARR = [ [ '2026-12-25T23:00:00', '2026' ], [ '2026-12-26T00:30:00', '2027' ], [ '2027-01-01T09:00:00', '2027' ], [ '2029-12-31T23:00:00', '2030' ] ]; // What: Year Day Array. Why: The card looks ahead to the coming year from December 26, and a new decade changes two digits. How: Each row pairs a day with the year the bubbles should draw.
const ZON_BOX_ARR = [ [ 0, 40, 16, 16 ], [ 44, 60, 16, 18 ], [ 44, 20, 16, 16 ], [ 40, 84, 14, 14 ] ];                                                              // What: Zone Box Array. Why: A digit can be told apart by which parts of its box hold bubbles. How: These are its upper left, lower right, upper right, and bottom right, each as left, top, width, and height in a box 60 by 100.
const ZON_DIG_OBJ : Record< string, string > = { '0010' : '7', '0011' : '2', '0111' : '3', '1101' : '6', '1111' : '0' };                                            // What: Zone Digit Object. Why: The test reads the drawn digits back. How: Each key is which zones are filled, in order, and its value the digit they make, covering the digits these years use.

// #endregion Constants



// #region Helpers

// #region reaBubFun

/**
 * reaBubFun = Read Bubbles Function
 *
 * @summary
 * Reads the year the bubbles draw, from the canvas's own pixels, at the
 * place the card keeps for it. Each digit's box is checked in four zones,
 * and the zones with bubbles in them say which digit it is, or a question
 * mark when they match none.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page showing the card.
 *
 * @returns A promise that resolves with the four digits it read.
 *
 * @example
 * ```ts
 * reaBubFun(page) // => '2027'
 * ```
 *
*/

const reaBubFun = async ( curPagObj : Page ) : Promise< string > => { // What: Read Bubbles Function. Why: The year is only drawn, never written, so its pixels have to be read. How: This finds which zones of each digit hold bubbles.


	const zonStrArr = await curPagObj.locator( 'canvas' ).evaluate( ( bubLayEle, zonBoxArr ) => { // What: Zone String Array. Why: The canvas can only be read in the page. How: This returns each digit's four zones as ones and zeros.


		const canCanEle = bubLayEle as HTMLCanvasElement;                                                    // What: Canvas Element. Why: The pixels are read from it. How: This types it. // What: Type Assertion Note. Why: A locator's element types as any element. How: The locator only finds canvases.
		const canRecObj = canCanEle.getBoundingClientRect();                                                 // What: Canvas Rect Object. Why: The year's place is measured on the canvas. How: This measures it.
		const yeaRecObj = document.querySelector( 'div[data-preview-hide-layer]' )!.getBoundingClientRect(); // What: Year Rect Object. Why: The bubbles should fill the place the card keeps for them. How: This measures that box. // What: Non-Null Note. Why: TypeScript can't see that the card renders one. How: The box is always there.

		const pixRatNum = canCanEle.width / canRecObj.width; // What: Pixel Ratio Number. Why: The canvas can hold more pixels than the screen shows. How: This is how many it has for each one.
		const uniPixNum = yeaRecObj.width / 282;             // What: Unit Pixel Number. Why: The zones are given in the digits' own units. How: This is one unit in pixels, the year being 282 of them wide.



		return [ 0, 1, 2, 3 ].map( ( digIndNum ) => zonBoxArr.map( ( [ lefNum, topNum, widNum, heiNum ] ) => { // What: Zone Return. Why: Each digit is told by its zones. How: This marks each one filled when a fair share of it is painted.


			const lefPixNum = ( yeaRecObj.left - canRecObj.left + ( digIndNum * 74 + lefNum ) * uniPixNum ) * pixRatNum;                                               // What: Left Pixel Number. Why: The zone sits inside its digit's box. How: This is its left edge on the canvas.
			const topPixNum = ( yeaRecObj.top - canRecObj.top + topNum * uniPixNum ) * pixRatNum;                                                                      // What: Top Pixel Number. Why: The zone sits inside its digit's box. How: This is its top edge on the canvas.
			const zonDatArr = canCanEle.getContext( '2d' )!.getImageData( lefPixNum, topPixNum, widNum * uniPixNum * pixRatNum, heiNum * uniPixNum * pixRatNum ).data; // What: Zone Data Array. Why: A bubble is painted pixels. How: This reads the zone's, four values each. // What: Non-Null Note. Why: TypeScript can't see that the canvas is 2D. How: The card draws on it that way.


			const paiPixNum = zonDatArr.filter( ( datValNum, datIndNum ) => datIndNum % 4 === 3 && datValNum > 128 ).length; // What: Painted Pixel Number. Why: An empty zone is clear. How: This counts the pixels that are more than half opaque.



			return paiPixNum / ( zonDatArr.length / 4 ) > 0.2 ? '1' : '0'; // What: Filled Return. Why: A stray bubble at a zone's edge doesn't fill it. How: This is 1 when over a fifth of it is painted, measured in all three engines to tell these digits apart.


		} ).join( '' ) );


	}, ZON_BOX_ARR );



	return zonStrArr.map( ( zonValStr ) => ZON_DIG_OBJ[ zonValStr ] ?? '?' ).join( '' ); // What: Read Year Return. Why: The test compares years. How: This turns each digit's zones into the digit.


};

// #endregion reaBubFun

// #endregion Helpers



// #region Module Init

test( 'the bubbles wait for the clink, draw the year, and follow it when the phone is turned', async ( { page : curPagObj } ) => { // What: Toast Test. Why: The year is made of the toast's own bubbles, and has to stay whole on any screen. How: This plays the card on a sideways phone, then checks the canvas before the clink, the year at the end, and the year again once the phone is upright.


	test.setTimeout( 90000 ); // What: Timeout Call. Why: The card plays for about 13 seconds. How: This allows a minute and a half for a slow machine.

	await curPagObj.setViewportSize( { height : 390, width : 844 } ); // What: Sideways Viewport Call. Why: A sideways phone puts the year beside the glasses. How: This sets its size.

	await curPagObj.clock.install( { time : new Date( '2026-12-31T21:00:00' ) } ); // What: Clock Install Call. Why: The year is worked out from the visitor's clock, and the animation runs on it too. How: This starts the page's clock on New Year's Eve and lets it run.

	await curPagObj.goto( '/champagne-toast?name=Alex&from=Sam' ); // What: Card Open Call. Why: The toast is checked on the card itself. How: This opens its page with motion allowed and both names.

	await expect( curPagObj.getByText( 'Pop!' ) ).toBeVisible(); // What: Pop Assertion. Why: The card opens on the cork's pop. How: This waits for the word.

	expect( await reaBubFun( curPagObj ) ).toBe( '????' ); // What: Empty Year Assertion. Why: The bubbles rise only once the glasses clink. How: This checks no digit is drawn yet.

	await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : 45000 } ); // What: Sign-Off Assertion. Why: The card is signed last. How: This waits for the sign-off.

	expect( await reaBubFun( curPagObj ) ).toBe( '2027' ); // What: Sideways Year Assertion. Why: The bubbles gather into the year. How: This reads it from the canvas.

	await expect( curPagObj.getByText( 'Pop!' ) ).toBeHidden(); // What: Pop Gone Assertion. Why: The word leaves before the glasses arrive. How: This checks it's hidden.

	await curPagObj.setViewportSize( { height : 844, width : 390 } ); // What: Upright Viewport Call. Why: An upright phone puts the year over the glasses. How: This turns the phone.

	await expect.poll( () => reaBubFun( curPagObj ) ).toBe( '2027' );                                      // What: Upright Year Assertion. Why: The bubbles have to follow the year's place. How: This reads the year there, waiting for the redraw.
	await expect( curPagObj.getByRole( 'heading', { name : 'Happy New Year, Alex!' } ) ).toBeInViewport(); // What: Greeting Assertion. Why: The greeting has to follow the turn. How: This checks it's on screen by its whole name.


} );



for ( const [ dayStr, yeaStr ] of YEA_DAY_ARR ) { // What: Year Day Loop. Why: The bubbles have to draw the right year on every day. How: This declares one test per row.


	test( `on ${ dayStr.slice( 0, 10 ) } the bubbles draw ${ yeaStr }`, async ( { page : curPagObj } ) => { // What: Year Test. Why: The card is sent every year, so its year has to come from the date. How: This fixes the page's clock to the day, opens the finished card, and checks the drawn year and the line screen readers hear.


		await curPagObj.clock.setFixedTime( new Date( dayStr ) ); // What: Fixed Clock Call. Why: The year is worked out from the visitor's clock. How: This makes the page's Date read the day, in the browser's own time zone.

		await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The bubbles have settled on the finished card. How: This opens the card finished.

		await curPagObj.goto( '/champagne-toast' ); // What: Card Open Call. Why: The year is set as the card opens. How: This opens its page.

		await expect.poll( () => reaBubFun( curPagObj ) ).toBe( yeaStr );                          // What: Drawn Year Assertion. Why: The bubbles draw the year. How: This reads it from the canvas, waiting for it to be drawn.
		await expect( curPagObj.getByText( `rise and gather into ${ yeaStr }.` ) ).toBeAttached(); // What: Hidden Line Assertion. Why: Screen readers hear the year in a hidden line. How: This checks it names the same one.


	} );


}



for ( const redMotStr of [ 'no-preference', 'reduce' ] as const ) { // What: Motion Loop. Why: The finished year bobs only for a visitor who allows motion. How: This declares one test for each preference. // What: Type Assertion Note. Why: The preference has to type as one of Playwright's two values, not a plain string. How: The as const keeps each one's literal type.


	test( `the finished year ${ redMotStr === 'reduce' ? 'shows at once and stays still under reduced motion' : 'keeps bobbing when motion is allowed' }`, async ( { page : curPagObj } ) => { // What: Bobbing Test. Why: The card stays alive once it's over, but never moves for a visitor who asked it not to. How: This waits for the finished card, then checks whether the canvas changes over half a second.


		test.setTimeout( 90000 ); // What: Timeout Call. Why: With motion, the toast comes first. How: This allows a minute and a half for a slow machine.

		await curPagObj.emulateMedia( { reducedMotion : redMotStr } ); // What: Motion Preference Call. Why: The check is of the card under this preference. How: This sets it before the card opens.

		await curPagObj.goto( '/champagne-toast?name=Alex&from=Sam' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it with both names.

		await expect( curPagObj.getByText( 'From Sam' ) ).toBeVisible( { timeout : redMotStr === 'reduce' ? 5000 : 45000 } ); // What: Sign-Off Assertion. Why: The card is signed last. How: This waits for the sign-off, which reduced motion shows right away.
		await expect( curPagObj.getByRole( 'heading', { name : 'Happy New Year, Alex!' } ) ).toBeVisible();                   // What: Greeting Assertion. Why: The greeting names the recipient. How: This checks the heading by its whole name.

		await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Call. Why: The script font arriving moves the year, which redraws it. How: This waits for the fonts.


		const fraSamBoo = await curPagObj.locator( 'canvas' ).evaluate( async ( bubLayEle ) => { // What: Frame Same Boolean. Why: A bob shows as a changed drawing. How: This compares the canvas with itself thirty frames later.


			const canCanEle = bubLayEle as HTMLCanvasElement; // What: Canvas Element. Why: The drawing is read from it. How: This types it. // What: Type Assertion Note. Why: A locator's element types as any element. How: The locator only finds canvases.


			for ( let fraIndNum = 0; fraIndNum < 5; fraIndNum++ ) await new Promise( requestAnimationFrame ); // What: Settle Loop. Why: The last redraw may still be on its way. How: This waits five frames.



			const firDraStr = canCanEle.toDataURL(); // What: First Drawing String. Why: A change is judged against it. How: This copies the canvas as it is now.


			for ( let fraIndNum = 0; fraIndNum < 30; fraIndNum++ ) await new Promise( requestAnimationFrame ); // What: Frame Loop. Why: A bob would show within half a second. How: This waits thirty frames.



			return canCanEle.toDataURL() === firDraStr; // What: Same Return. Why: The test needs a yes or no. How: This is true when nothing moved.


		} );


		expect( fraSamBoo ).toBe( redMotStr === 'reduce' ); // What: Movement Assertion. Why: Only reduced motion holds the year still. How: This checks the canvas stayed the same under it, and changed without it.


	} );


}

// #endregion Module Init


