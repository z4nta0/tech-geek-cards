


// #region Imports

import { CAR_DAT_ARR   } from './card-data.ts';      // What: Card Data Array. Why: The catalog is built on the cards' plain data. How: Each data row gains its preview here.
import { createElement } from 'react';               // What: Create Element. Why: The Christmas prank renders the Christmas card with its prank flag set, and this file holds no JSX. How: This builds that element.
import { relErrFun     } from '../utils/reload.ts';  // What: Reload Error Function. Why: A card's file may be gone once a new version of the site is live. How: The card loader passes a failed load to it, which reloads the site.
import { traProFun     } from '../utils/promise.ts'; // What: Track Promise Function. Why: A card whose code has loaded should render without waiting. How: This marks each card's loading promise with its outcome.


import type { CarDatTyp     } from './card-data.ts'; // What: Card Data Type. Why: A card record is a card's data plus its preview. How: This types the data part.
import type { ComponentType } from 'react';          // What: Component Type. Why: Each card's file gives its component. How: This types the component a card's loader resolves to.

// #endregion Imports



/**
 * cards.ts = Cards
 *
 * @summary
 * The card catalog: each card's plain data from card-data.ts, in the same
 * order, joined with its tile preview by its address, and the loader that
 * fetches a card's code, a file of its own, the first time it's asked for.
 * The pages and parts that show or send cards read it, such as the Gallery,
 * which lists and filters it. A new card needs an entry in each lookup
 * here, beside its row in card-data.ts.
 *
 * Sections:
 *  - Constants
 *  - Module State
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

// #region CAR_LOD_OBJ

/**
 * CAR_LOD_OBJ = Card Load Object
 *
 * @summary
 * Every card's loader, keyed by its address. Every row imports the card's
 * own file on demand and gives back its component, so a card's code
 * downloads only when its page opens. Both Christmas cards play one
 * component, the prank with its prank flag set.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const CAR_LOD_OBJ : Record< string, () => Promise< ComponentType > > = { // What: Card Load Object. Why: Each card's page plays its own component, a large animation only that page needs. How: Each key is a card's address.


	'border-war-2026'          : () => import( '../cards/border-war-2026/border-war-2026-card.tsx' ).then( ( carModObj ) => carModObj.BowCarCom ),
	'champagne-toast'          : () => import( '../cards/champagne-toast/champagne-toast-card.tsx' ).then( ( carModObj ) => carModObj.ToaCarCom ),
	'fathers-day'              : () => import( '../cards/fathers-day/fathers-day-card.tsx' ).then( ( carModObj ) => carModObj.FatCarCom ),
	'fathers-day-prank'        : () => import( '../cards/fathers-day-prank/fathers-day-prank-card.tsx' ).then( ( carModObj ) => carModObj.FdpCarCom ),
	'fourth-of-july'           : () => import( '../cards/fourth-of-july/fourth-of-july-card.tsx' ).then( ( carModObj ) => carModObj.FojCarCom ),
	'happy-birthday'           : () => import( '../cards/happy-birthday/happy-birthday-card.tsx' ).then( ( carModObj ) => carModObj.BirCarCom ),
	'happy-festivus'           : () => import( '../cards/happy-festivus/happy-festivus-card.tsx' ).then( ( carModObj ) => carModObj.FesCarCom ),
	'happy-halloween'          : () => import( '../cards/happy-halloween/happy-halloween-card.tsx' ).then( ( carModObj ) => carModObj.HalCarCom ),
	'happy-thanksgiving'       : () => import( '../cards/happy-thanksgiving/happy-thanksgiving-card.tsx' ).then( ( carModObj ) => carModObj.ThaCarCom ),
	'merry-christmas'          : () => import( '../cards/christmas/christmas-card.tsx' ).then( ( carModObj ) => carModObj.ChrCarCom ),
	'merry-christmas-prank'    : () => import( '../cards/christmas/christmas-card.tsx' ).then( ( carModObj ) => () => createElement( carModObj.ChrCarCom, { isaPraBoo : true } ) ),
	'merry-christmas-story'    : () => import( '../cards/merry-christmas-story/merry-christmas-story-card.tsx' ).then( ( carModObj ) => carModObj.StoCarCom ),
	'merry-christmas-vacation' : () => import( '../cards/merry-christmas-vacation/merry-christmas-vacation-card.tsx' ).then( ( carModObj ) => carModObj.VacCarCom ),
	'merry-elfmas'             : () => import( '../cards/merry-elfmas/merry-elfmas-card.tsx' ).then( ( carModObj ) => carModObj.MeeCarCom ),
	'merry-ernest-christmas'   : () => import( '../cards/merry-ernest-christmas/merry-ernest-christmas-card.tsx' ).then( ( carModObj ) => carModObj.MecCarCom ),
	'merry-grumpmas'           : () => import( '../cards/merry-grumpmas/merry-grumpmas-card.tsx' ).then( ( carModObj ) => carModObj.GruCarCom ),
	'midnight-countdown'       : () => import( '../cards/midnight-countdown/midnight-countdown-card.tsx' ).then( ( carModObj ) => carModObj.CouCarCom ),
	'mothers-day'              : () => import( '../cards/mothers-day/mothers-day-card.tsx' ).then( ( carModObj ) => carModObj.MotCarCom ),
	'turkeys-away'             : () => import( '../cards/turkeys-away/turkeys-away-card.tsx' ).then( ( carModObj ) => carModObj.TurCarCom ),
	'up-past-midnight'         : () => import( '../cards/up-past-midnight/up-past-midnight-card.tsx' ).then( ( carModObj ) => carModObj.OwlCarCom )


};

// #endregion CAR_LOD_OBJ



// #region CAR_IMA_OBJ

/**
 * CAR_IMA_OBJ = Card Image Object
 *
 * @summary
 * Every card's tile preview, keyed by its address. Every row is the name its
 * preview's files open with in src/assets/, ahead of -card-preview-image.
 * Each prank shares its listed card's preview.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const CAR_IMA_OBJ : Record< string, string > = { // What: Card Image Object. Why: Each card's tile shows a still of it. How: Each key is a card's address.


	'border-war-2026'          : 'border-war-2026',
	'champagne-toast'          : 'champagne-toast',
	'fathers-day'              : 'fathers-day',
	'fathers-day-prank'        : 'fathers-day',
	'fourth-of-july'           : 'fourth-of-july',
	'happy-birthday'           : 'happy-birthday',
	'happy-festivus'           : 'happy-festivus',
	'happy-halloween'          : 'happy-halloween',
	'happy-thanksgiving'       : 'happy-thanksgiving',
	'merry-christmas'          : 'christmas',
	'merry-christmas-prank'    : 'christmas',
	'merry-christmas-story'    : 'merry-christmas-story',
	'merry-christmas-vacation' : 'merry-christmas-vacation',
	'merry-elfmas'             : 'merry-elfmas',
	'merry-ernest-christmas'   : 'merry-ernest-christmas',
	'merry-grumpmas'           : 'merry-grumpmas',
	'midnight-countdown'       : 'midnight-countdown',
	'mothers-day'              : 'mothers-day',
	'turkeys-away'             : 'turkeys-away',
	'up-past-midnight'         : 'up-past-midnight'


};

// #endregion CAR_IMA_OBJ



const PRE_URL_OBJ = import.meta.glob< string >( '../assets/*-card-preview-image*.webp', { eager : true, import : 'default' } ); // What: Preview URL Object. Why: Each preview ships as four copies, 400, 640, 800, and 1,200px wide, so a phone downloads a small one. How: Vite fingerprints every copy at build time and this maps each file's path to its address.

// #endregion Constants



// #region Module State

const CAR_PRO_MAP = new Map< string, Promise< ComponentType > >(); // What: Card Promise Map. Why: React's use() needs the same promise each time a card is shown. How: This keeps each card's loading promise once it's asked for.

// #endregion Module State



// #region Helpers

const preUrlFun = ( preNamStr : string, copEndStr : string ) : string => PRE_URL_OBJ[ `../assets/${ preNamStr }-card-preview-image${ copEndStr }.webp` ];                                                                          // What: Preview URL Function. Why: A copy is found by its preview's name and its own ending. How: This reads the copy's address from the files Vite found.
const preSetFun = ( preNamStr : string ) : string => `${ preUrlFun( preNamStr, '-small' ) } 400w, ${ preUrlFun( preNamStr, '-phone' ) } 640w, ${ preUrlFun( preNamStr, '-medium' ) } 800w, ${ preUrlFun( preNamStr, '' ) } 1200w`; // What: Preview Set Function. Why: The browser picks a copy by its width. How: This pairs each copy's address with its width in pixels, as an image's srcSet reads them.



type CarRecTyp = CarDatTyp & { // What: Card Record Type. Why: The pages need a card's data and preview together. How: This adds the preview's addresses to the card's data.


	imaStr : string, // What: Image String. Why: A browser that reads no list of copies still needs the preview. How: This is the full copy's fingerprinted address.
	setStr : string  // What: Set String. Why: Each screen should download the smallest copy that stays sharp on it. How: This lists the preview's four copies with their widths, as an image's srcSet reads them.


};

const CAR_REC_ARR : CarRecTyp[] = CAR_DAT_ARR.map( ( carDatObj ) => ( { // What: Card Record Array. Why: Every page that shows or opens a card reads one catalog. How: This joins each card's data with its preview's addresses by its address, in the data's order.


	...carDatObj, // What: Card Data Spread. Why: A record starts from the card's plain data. How: This copies every field of its row.

	imaStr : preUrlFun( CAR_IMA_OBJ[ carDatObj.sluStr ], '' ), // What: Image String. Why: The full copy is the fallback. How: This is the address of the copy with no ending.
	setStr : preSetFun( CAR_IMA_OBJ[ carDatObj.sluStr ] )      // What: Set String. Why: Each screen picks from the four copies. How: This lists them with their widths.


} ) );



// #region carLodFun

/**
 * carLodFun = Card Load Function
 *
 * @summary
 * Gives the promise of a card's component, starting its file's download the
 * first time the card is asked for and handing back that same promise every
 * time after, tracked so React can read a loaded card without waiting. A
 * file that fails to load, most often because a new version of the site
 * replaced it, reloads the site once.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param carSluStr - Card Slug String: The card's address, without its slash.
 *
 * @returns A promise that resolves with the card's component.
 *
 * @example
 * ```ts
 * carLodFun('happy-birthday') // => BirCarCom
 * ```
 *
*/

function carLodFun ( carSluStr : string ) : Promise< ComponentType > {


	const oldProObj = CAR_PRO_MAP.get( carSluStr ); // What: Old Promise Object. Why: A card asked for before shouldn't load again. How: This reads the card's promise, if there is one.


	if ( oldProObj ) return oldProObj; // What: Loaded Guard. Why: React needs the same promise each time. How: This hands back the one already made.



	const newProObj = traProFun( CAR_LOD_OBJ[ carSluStr ]().catch( relErrFun ) ); // What: New Promise Object. Why: The card loads the first time it's asked for. How: This starts loading its file, reloading the site if the file has gone, and tracks the promise.


	CAR_PRO_MAP.set( carSluStr, newProObj ); // What: Promise Store Call. Why: The next request for the card should find it. How: This keeps the promise under the card's address.



	return newProObj; // What: Promise Return. Why: The caller reads the card from it. How: This hands back the new promise.


}

// #endregion carLodFun

// #endregion Helpers



// #region Exports

export { CAR_REC_ARR, carLodFun, type CarRecTyp }; // What: Named Exports. Why: The pages and parts that show or send cards read the catalog and its type, such as the Gallery. How: This exports the catalog, the card loader, and the record type.

// #endregion Exports


