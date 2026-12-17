


// #region Imports

import { useSyncExternalStore } from 'react'; // What: Use Sync External Store. Why: A card picks its images' copies by whether the screen stands upright, which changes when a phone turns. How: This reads the media query's answer and re-renders when it changes.

// #endregion Imports



/**
 * upright-screen.ts = Upright Screen
 *
 * @summary
 * Whether the screen stands upright, no wider than three quarters of its
 * height, for cards whose full-screen images ship an upright cut beside
 * their full copy, such as the Family cards' scene photos. A screen that
 * shape shows only the middle of a landscape image covering it, so it
 * downloads the smaller cut. The hook follows the media query, so a turned
 * phone switches copies.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Hooks
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const UPR_MED_STR = '(max-aspect-ratio: 3/4)'; // What: Upright Media String. Why: An upright screen covered by an image shows only its middle, so it takes the upright cut. How: This media query matches a screen no wider than three quarters of its height, the cut's own shape.

// #endregion Constants



// #region Helpers

const uprGetFun = () : boolean => window.matchMedia( UPR_MED_STR ).matches; // What: Upright Get Function. Why: A card picks its images' copies by whether the screen stands upright. How: This reads the upright media query's answer.



// #region uprSubFun

/**
 * uprSubFun = Upright Subscribe Function
 *
 * @summary
 * Subscribes to the upright media query for useSyncExternalStore, so a card
 * re-renders with the other copies when a phone turns or a window is
 * reshaped across the query's edge.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param chaCalFun - Change Callback Function: Called whenever the query's
 *                    answer changes.
 *
 * @returns A function that removes the listener.
 *
 * @example
 * ```ts
 * uprSubFun(chaCalFun) // => () => void
 * ```
 *
*/

const uprSubFun = ( chaCalFun : () => void ) : ( () => void ) => { // What: Upright Subscribe Function. Why: A card has to hear when the screen turns upright or back. How: This listens for the media query's change and returns the listener's removal.


	const uprMedObj = window.matchMedia( UPR_MED_STR ); // What: Upright Media Object. Why: The listener is added to and removed from the same query. How: This holds the upright media query.


	uprMedObj.addEventListener( 'change', chaCalFun ); // What: Change Listener Call. Why: A turned phone changes which copies fit. How: This calls back on every change of the query's answer.



	return () => uprMedObj.removeEventListener( 'change', chaCalFun ); // What: Listener Removal Return. Why: A card that closes shouldn't keep listening. How: This hands back the function that removes the listener.


};

// #endregion uprSubFun

// #endregion Helpers



// #region Hooks

// #region useUprScrFun

/**
 * useUprScrFun = Use Upright Screen Function
 *
 * @summary
 * Whether the screen stands upright right now, re-rendering the component
 * whenever the answer changes, such as when a phone turns.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns True on a screen no wider than three quarters of its height.
 *
 * @example
 * ```ts
 * useUprScrFun() // => true on an upright phone
 * ```
 *
*/

const useUprScrFun = () : boolean => useSyncExternalStore( uprSubFun, uprGetFun ); // What: Use Upright Screen Function. Why: A card's image copies depend on the screen's shape. How: This follows the upright media query through React's external store hook.

// #endregion useUprScrFun

// #endregion Hooks



// #region Exports

export { useUprScrFun }; // What: Named Export. Why: Cards with upright image cuts share one test of the screen's shape. How: This exports the hook that follows it.

// #endregion Exports


