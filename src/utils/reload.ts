


/**
 * reload.ts = Reload Helpers
 *
 * @summary
 * The helpers that reload the page when a script it asks for has gone, most
 * often because a new version of the site went live while the page was
 * open, so its older script names no longer exist. A reload fetches the new
 * version. It reloads at most once in a short while, so a script that's
 * missing for another reason can't send the page into a loop.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const REL_GAP_NUM = 10000;          // What: Reload Gap Number. Why: A reload that doesn't fix the problem shouldn't repeat at once. How: This is the time, in milliseconds, that must pass before the page reloads again.
const REL_KEY_STR = 'relOncTimNum'; // What: Reload Key String. Why: The time of the last reload has to outlast the reload itself. How: This is the session storage key it's kept under.

// #endregion Constants



// #region Helpers

// #region relOncFun

/**
 * relOncFun = Reload Once Function
 *
 * @summary
 * Reloads the page, unless it already reloaded for this reason within the
 * last ten seconds, and records when it did in the tab's session storage.
 * Where storage can't be read or written, it doesn't reload at all, since
 * without the record nothing could stop a loop.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * relOncFun() // => reloads the page
 * ```
 *
*/

function relOncFun () : void {


	try { // What: Guard Record Attempt. Why: Storage can be blocked, such as in some private windows. How: This reads the last reload's time, returns if it was recent, and records the time now.


		const lasTimNum = Number( sessionStorage.getItem( REL_KEY_STR ) ?? 0 ); // What: Last Time Number. Why: The guard compares the time now with the last reload's. How: This reads the stored time, or zero when there's none.


		if ( Date.now() - lasTimNum < REL_GAP_NUM ) return; // What: Recent Reload Guard. Why: A reload that just happened didn't fix the problem, so another won't. How: This returns without reloading.



		sessionStorage.setItem( REL_KEY_STR, String( Date.now() ) ); // What: Time Write Call. Why: The next failure has to know this reload happened. How: This stores the time now.


	}

	catch { return; } // What: Blocked Storage Fallback. Why: Without a record, nothing could stop the page reloading over and over. How: This returns without reloading.



	window.location.reload(); // What: Reload Call. Why: A fresh load fetches the site's current scripts. How: This reloads the page.


}

// #endregion relOncFun



// #region relErrFun

/**
 * relErrFun = Reload Error Function
 *
 * @summary
 * Handles a script that failed to load: it reloads the page once, through
 * relOncFun, then throws the failure on, so whatever waited on the script
 * still fails rather than going on without it. Passed straight to a
 * promise's catch, it keeps the promise's type, since it never returns.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param lodErrObj - Load Error Object: Why the script failed to load.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * import('./page.tsx').catch(relErrFun) // => reloads the page, then throws
 * ```
 *
*/

function relErrFun ( lodErrObj : unknown ) : never {


	relOncFun(); // What: Reload Call. Why: A fresh load fetches the site's current scripts. How: This reloads the page, at most once in a short while.



	throw lodErrObj; // What: Failure Rethrow. Why: Whatever waited on the script can't go on without it. How: This throws the failure on.


}

// #endregion relErrFun

// #endregion Helpers



// #region Exports

export { relErrFun }; // What: Named Export. Why: The page and card loaders reload when their script has gone. How: This exports the handler they pass a failed load to.

// #endregion Exports


