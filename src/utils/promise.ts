


/**
 * promise.ts = Promise Helpers
 *
 * @summary
 * The helper that lets React read a promise without waiting when it has
 * already settled. React's use() suspends on a promise it hasn't seen
 * before, even one that settled long ago, unless the promise carries the
 * status and value fields React itself would set on it, which this adds.
 *
 * Sections:
 *  - Types
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type TraProTyp< T > = Promise< T > & { reason? : unknown, status? : 'fulfilled' | 'rejected', value? : T }; // What: Tracked Promise Type. Why: React reads a settled promise's outcome from these fields. How: This adds them, optional until the promise settles, to a promise's own type.

// #endregion Types



// #region Helpers

// #region traProFun

/**
 * traProFun = Track Promise Function
 *
 * @summary
 * Marks a promise with its outcome once it settles: a status of fulfilled
 * and its value, or a status of rejected and its reason, the fields React's
 * use() reads to return a value, or throw a reason, without suspending. It
 * changes nothing else about the promise, and hands back the same promise.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param rawProObj - Raw Promise Object: The promise to track.
 *
 * @returns The same promise, which gains its outcome's fields once it
 *          settles.
 *
 * @example
 * ```ts
 * traProFun(import('./page.tsx')) // => the same promise, tracked
 * ```
 *
*/

function traProFun< T > ( rawProObj : Promise< T > ) : Promise< T > {


	const traProObj : TraProTyp< T > = rawProObj; // What: Tracked Promise Object. Why: The promise gains fields its own type doesn't name. How: This views it through the tracked type.


	traProObj.then( // What: Outcome Tracking Call. Why: React can read the outcome only once it's written on the promise. How: This writes the value or the reason, with its status, when the promise settles, which also counts as handling a rejection.


		( setValObj ) => { // What: Fulfilled Handler. Why: A fulfilled promise's value is what use() returns. How: This writes the fulfilled status and the value.


			traProObj.status = 'fulfilled'; // What: Fulfilled Status Assignment. Why: React checks the status first. How: This marks the promise fulfilled.
			traProObj.value  = setValObj;   // What: Value Assignment. Why: React returns this value. How: This stores the promise's value.


		},

		( setReaObj : unknown ) => { // What: Rejected Handler. Why: A rejected promise's reason is what use() throws. How: This writes the rejected status and the reason.


			traProObj.reason = setReaObj;  // What: Reason Assignment. Why: React throws this reason. How: This stores why the promise failed.
			traProObj.status = 'rejected'; // What: Rejected Status Assignment. Why: React checks the status first. How: This marks the promise rejected.


		}


	);



	return traProObj; // What: Promise Return. Why: The caller keeps using the promise it passed in. How: This hands back the same promise.


}

// #endregion traProFun

// #endregion Helpers



// #region Exports

export { traProFun }; // What: Named Export. Why: The pages and the cards load lazily, and React reads them through use(). How: This exports the tracker.

// #endregion Exports


