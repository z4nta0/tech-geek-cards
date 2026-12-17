


// #region Imports

import { CAR_DAT_ARR } from '../../src/ui/card-data.ts'; // What: Card Data Array. Why: Every card's page is checked. How: The loop declares one test per card.
import { expect      } from '@playwright/test';          // What: Expect. Why: The check passes only when the browser has counted something as painted. How: This asserts on what the check reads.
import { test        } from '@playwright/test';          // What: Test. Why: Each card is its own test. How: This declares them.

// #endregion Imports



/**
 * first-paint.spec.ts = First Paint Spec
 *
 * @summary
 * Checks, in Chromium only, that every card's page gives the browser a
 * largest paint by the time its floating bar has arrived. Chromium never
 * counts lettering first drawn fully transparent, so a card whose own
 * lettering fades in late once left PageSpeed with no largest paint at all
 * and no score. The bar's entrance now holds it hidden until it starts to
 * show, which lets its lettering count. The largest paint entries are
 * Chromium's own measure, which PageSpeed reads, so the other engines skip.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



test.skip( ( { browserName : broNamStr } ) => broNamStr !== 'chromium', "PageSpeed reads Chromium's largest paint entries, which the other engines count by their own rules, so this runs in Chromium only." ); // What: Chromium Only Skip. Why: The rule being checked, lettering first drawn transparent never counting, is Chromium's. How: This skips the file's tests in Firefox and WebKit, with the reason.



for ( const carDatObj of CAR_DAT_ARR ) { // What: Card Loop. Why: Every card plays under the same floating bar, and any could delay its own lettering. How: This declares one test per card.


	test( `/${ carDatObj.sluStr } has a largest paint once its floating bar has arrived`, async ( { page : curPagObj } ) => { // What: Largest Paint Test. Why: A page with no largest paint gets no PageSpeed score. How: This opens the card with motion, waits for the bar's entrance to end, and checks the browser's first largest paint entry started by then.


		await curPagObj.goto( `/${ carDatObj.sluStr }` ); // What: Card Open Call. Why: The paint entries are recorded from the page's load. How: This opens the card's page.

		const paiLatNum = await curPagObj.getByRole( 'navigation', { name : 'Card' } ).evaluate( async ( carBarEle ) => { // What: Paint Lateness Number. Why: A largest paint that only arrives with the card's own late lettering can fall outside what PageSpeed records. How: This waits for the bar's entrance to end, notes the time, and returns how long after it the first largest paint entry started, negative when the entry came first, or Infinity when none was recorded within a second.


			await Promise.all( carBarEle.getAnimations().map( ( aniCurObj ) => aniCurObj.finished ) ); // What: Bar Entrance Wait. Why: The bar's lettering counts as painted once its entrance has begun to show it. How: This waits for the bar's animations to finish.


			const barEndNum = performance.now(); // What: Bar End Number. Why: The first largest paint is compared with the bar's arrival. How: This reads the time the entrance ended.

			const firPaiNum = await new Promise< number >( ( resProFun ) => { // What: First Paint Number. Why: The browser reports its largest paint candidates as entries. How: This reads the entries recorded so far through a buffered observer and takes the earliest start, or Infinity if none arrives within a second.


				new PerformanceObserver( ( entLisObj ) => resProFun( Math.min( ...entLisObj.getEntries().map( ( entCurObj ) => entCurObj.startTime ) ) ) ).observe( { buffered : true, type : 'largest-contentful-paint' } ); // What: Paint Observer Call. Why: Entries recorded before the observer starts are only handed over when it asks for them. How: This observes the largest paint entries, buffered, and resolves with the earliest one's start.

				setTimeout( () => resProFun( Infinity ), 1000 ); // What: No Entry Timer. Why: An observer with nothing to report never calls back. How: This resolves with Infinity after a second.


			} );



			return firPaiNum - barEndNum; // What: Lateness Return. Why: Only a number crosses back from the page. How: This returns the first entry's start less the bar's arrival.


		} );


		expect( paiLatNum ).toBeLessThanOrEqual( 0 ); // What: Early Paint Assertion. Why: PageSpeed needs a largest paint to score the page, and the bar is the latest thing every card is sure to show early. How: This checks the first entry started no later than the bar's entrance ended.


	} );


}


