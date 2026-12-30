


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: The check passes only when the search finds its card. How: This asserts on the tiles the Gallery shows.
import { test   } from '@playwright/test'; // What: Test. Why: Each way of typing is its own test. How: This declares them.

// #endregion Imports



/**
 * search.spec.ts = Search Spec
 *
 * @summary
 * Checks that the Gallery's search finds a card whose title holds an
 * apostrophe whichever kind a visitor types, in whichever engine the project
 * runs. The titles use the curly one, while a computer's keyboard types the
 * straight one and a phone's may type either.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const SEA_TEX_ARR = [ "mother's day", 'mother’s day', 'mother‘s day' ]; // What: Search Text Array. Why: A keyboard may type any of the three apostrophes. How: This spells one search with each, one test apiece.

// #endregion Constants



// #region Module Init

for ( const seaTexStr of SEA_TEX_ARR ) { // What: Search Test Loop. Why: Every spelling should find the card. How: This declares one test per spelling.


	test( `searching the Gallery for ${ seaTexStr } finds the Mother’s Day card`, async ( { page : curPagObj } ) => { // What: Apostrophe Search Test. Why: A search that misses its card over an apostrophe looks like the card isn't there. How: This types the search and checks the one tile left.


		await curPagObj.goto( '/gallery' ); // What: Gallery Open Call. Why: The search is on the Gallery. How: This opens it.

		await curPagObj.getByLabel( 'Search cards' ).fill( seaTexStr ); // What: Search Fill Call. Why: The grid narrows as a visitor types. How: This types the search into the field.

		await expect( curPagObj.locator( 'article' ) ).toHaveCount( 1 );                // What: One Tile Assertion. Why: Only one card is for Mother's Day. How: This waits until a single tile is left.
		await expect( curPagObj.locator( 'article' ) ).toContainText( 'Mother’s Day' ); // What: Tile Title Assertion. Why: The tile left has to be the right card. How: This checks its text.


	} );


}

// #endregion Module Init


