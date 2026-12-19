


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the smell moves the way it should. How: This asserts on how strongly a smell line shows.
import { test   } from '@playwright/test'; // What: Test. Why: Each behavior is its own test. How: This declares them.


import type { Locator } from '@playwright/test'; // What: Locator. Why: The smell line is found the same way in every check. How: This types what finds it.
import type { Page    } from '@playwright/test'; // What: Page. Why: The line is found in each test's own page. How: This types that page.

// #endregion Imports



/**
 * elfmas.spec.ts = Elfmas Spec
 *
 * @summary
 * Checks the Merry Elfmas card's smell lines, in whichever engine the project
 * runs: they keep fading out and back in as they drift, and under reduced
 * motion they hold still in full view.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



const smeLinFun = ( curPagObj : Page ) : Locator => curPagObj.getByRole( 'img', { name : 'Santa on his golden throne' } ).locator( '> g' ).nth( 2 ).locator( 'path' ).first(); // What: Smell Line Function. Why: Both checks read the same line. How: This finds the upper one, the first shape in the drawing's third group.



test( 'the Elfmas smell lines keep drifting', async ( { page : curPagObj } ) => { // What: Smell Drift Test. Why: The drift gives the finished card its motion. How: This opens the card and checks a line fades out and back in more than once.


	await curPagObj.goto( '/merry-elfmas' ); // What: Card Open Call. Why: The smell is checked on the card itself. How: This opens its page with motion allowed.


	const opaValFun = () : Promise< number > => smeLinFun( curPagObj ).evaluate( ( linCurEle ) => Number( getComputedStyle( linCurEle ).opacity ) ); // What: Opacity Value Function. Why: The drift fades the line as it goes. How: This reads how strongly it shows right now.


	for ( let cycIndNum = 0; cycIndNum < 3; cycIndNum++ ) { // What: Cycle Loop. Why: One fade could be the line's arrival, so it has to come and go again. How: This waits for the line to show and then fade, three times over.


		await expect.poll( opaValFun, { intervals : [ 50 ], timeout : 20000 } ).toBeGreaterThan( 0.7 ); // What: Shown Assertion. Why: The line has to come back each time. How: This waits until it shows strongly.
		await expect.poll( opaValFun, { intervals : [ 50 ], timeout : 20000 } ).toBeLessThan( 0.3 );    // What: Faded Assertion. Why: The line has to fade as it reaches his nose. How: This waits until it has mostly gone.


	}


} );



test( 'under reduced motion the Elfmas smell lines hold still', async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: A visitor who asked for less motion should get a still card. How: This reads a line over a second's worth of frames and checks it never changes.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/merry-elfmas' ); // What: Card Open Call. Why: The finished card is checked on its own page. How: This opens it.

	await expect( smeLinFun( curPagObj ) ).toBeVisible(); // What: Smell Shown Assertion. Why: A line that never shows would hold still too. How: This waits for it.


	const looSeeArr = await smeLinFun( curPagObj ).evaluate( async ( linCurEle ) => { // What: Looks Seen Array. Why: A drift shows as a change between frames. How: This gathers every different opacity and place the line has over 60 frames.


		const looSeeSet = new Set< string >(); // What: Looks Seen Set. Why: Only the different looks matter. How: This keeps each once.


		for ( let fraIndNum = 0; fraIndNum < 60; fraIndNum++ ) { // What: Frame Loop. Why: The drift moves the line on every frame. How: This waits for each frame and notes the line's look.


			await new Promise( requestAnimationFrame ); // What: Frame Wait. Why: A look only changes with a frame. How: This waits for the next one.

			looSeeSet.add( `${ getComputedStyle( linCurEle ).opacity } ${ Math.round( linCurEle.getBoundingClientRect().left * 10 ) }` ); // What: Look Add Call. Why: The drift changes both the line's strength and its place. How: This notes the two together.


		}



		return [ ...looSeeSet ]; // What: Looks Return. Why: A set can't leave the page as it is. How: This hands the looks back as a plain array.


	} );


	expect( looSeeArr ).toHaveLength( 1 );     // What: Still Assertion. Why: Nothing should move. How: This checks every frame looked the same.
	expect( looSeeArr[ 0 ] ).toMatch( /^1 / ); // What: Full View Assertion. Why: The still card shows the whole drawing. How: This checks the line is fully opaque.


} );


