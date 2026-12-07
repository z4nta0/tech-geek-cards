


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the card answers the way it should. How: This asserts on what each check reads, such as the cheer's transform.
import { test   } from '@playwright/test'; // What: Test. Why: Each behavior is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The helper reads a page. How: This types its page parameter.

// #endregion Imports



/**
 * border-war.spec.ts = Border War Spec
 *
 * @summary
 * Checks the Border War 2026 card's closing cheer, in whichever engine the
 * project runs: with motion allowed the cheer arrives whole at the end of
 * the fight and then keeps moving, and under reduced motion it shows whole
 * at once and stays still. The cheer's motion is read from its transform,
 * which the card's rumble or chant rewrites on every frame.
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

const CHE_SEL_STR = '[class*="cheTexPar"]'; // What: Cheer Selector String. Why: Both checks read the cheer. How: This finds it by the class name Vite keeps inside the hashed class.

// #endregion Constants



// #region Helpers

// #region cheTraFun

/**
 * cheTraFun = Cheer Transform Function
 *
 * @summary
 * Reads the cheer's transform a number of times, a few frames apart, and
 * returns how many different values it found, so 1 means the cheer stood
 * still across the reads. It expects the card's cheer on the page.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page showing the card.
 *
 * @returns A promise that resolves with the number of different transforms.
 *
 * @example
 * ```ts
 * await cheTraFun(curPagObj) // => 1
 * ```
 *
*/

const cheTraFun = async ( curPagObj : Page ) : Promise< number > => { // What: Cheer Transform Function. Why: Both checks ask whether the cheer is moving. How: This reads its transform ten times, 100ms apart, and counts the different values.


	const traValSet = new Set< string >(); // What: Transform Value Set. Why: A moving cheer reads differently from one moment to the next. How: This keeps each different transform read.


	for ( let reaIndNum = 0; reaIndNum < 10; reaIndNum++ ) { // What: Read Loop. Why: One read can't show motion. How: This reads the transform ten times with a wait between.


		traValSet.add( await curPagObj.locator( CHE_SEL_STR ).evaluate( ( cheParEle ) => getComputedStyle( cheParEle ).transform ) ); // What: Transform Read Call. Why: The rumble and the chant both move the cheer through its transform. How: This adds the cheer's computed transform to the set.

		await curPagObj.waitForTimeout( 100 ); // What: Read Wait Call. Why: The chant rests for a beat between shouts, so the reads have to span more than that rest. How: This waits 100ms before the next read.


	}



	return traValSet.size;


};

// #endregion cheTraFun

// #endregion Helpers



// #region Module Init

test( "the Border War card ends on the winner's cheer, which keeps moving", async ( { page : curPagObj } ) => { // What: Cheer Motion Test. Why: The cheer is the card's ending, and one that never arrived or froze in place would go unnoticed. How: This plays the card through, waits for the cheer's last piece to show, and checks its transform keeps changing.


	test.setTimeout( 60000 ); // What: Timeout Call. Why: The card plays its whole fight before the cheer. How: This allows a minute.

	await curPagObj.goto( '/border-war-2026' ); // What: Card Open Call. Why: The cheer is checked on the card itself. How: This opens its page with motion allowed.

	await expect( curPagObj.locator( `${ CHE_SEL_STR } > span` ).first() ).toBeHidden();                      // What: Hidden Cheer Assertion. Why: A cheer showing from the start would pass the check without arriving. How: This checks its first piece is hidden as the card opens.
	await expect( curPagObj.locator( `${ CHE_SEL_STR } > span` ).last() ).toBeVisible( { timeout : 30000 } ); // What: Shown Cheer Assertion. Why: The cheer's pieces arrive in order at the end of the fight. How: This waits for its last piece to show.

	await curPagObj.waitForTimeout( 1000 ); // What: Entrance Wait Call. Why: The loop starts once the last piece has landed. How: This waits a second, longer than a piece's entrance.

	expect( await cheTraFun( curPagObj ) ).toBeGreaterThan( 1 ); // What: Moving Cheer Assertion. Why: The cheer should rumble or chant without stopping. How: This checks its transform took more than one value across the reads.


} );



test( "under reduced motion the Border War card shows the winner's cheer whole and still", async ( { page : curPagObj } ) => { // What: Cheer Stillness Test. Why: A visitor who asked for less motion should get the finished card with nothing looping. How: This opens the card under reduced motion and checks every piece shows and the cheer's transform never changes.


	await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Call. Why: The check is of the card under reduced motion. How: This turns the preference on before the card opens.

	await curPagObj.goto( '/border-war-2026' ); // What: Card Open Call. Why: The cheer is checked on the card itself. How: This opens its page.

	await expect( curPagObj.locator( `${ CHE_SEL_STR } > span` ).first() ).toBeVisible(); // What: First Piece Assertion. Why: The finished card shows the whole cheer. How: This checks its first piece shows.
	await expect( curPagObj.locator( `${ CHE_SEL_STR } > span` ).last() ).toBeVisible();  // What: Last Piece Assertion. Why: The finished card shows the whole cheer. How: This checks its last piece shows.

	expect( await cheTraFun( curPagObj ) ).toBe( 1 ); // What: Still Cheer Assertion. Why: Neither the rumble nor the chant should start under reduced motion. How: This checks its transform kept one value across the reads.


} );

// #endregion Module Init


