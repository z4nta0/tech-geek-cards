


// #region Imports

import { CAR_REC_ARR   } from './ui/cards.ts';                    // What: Card Record Array. Why: Every card opens at its own address. How: The root and preRouFun look the current path up in the catalog.
import { carLodFun     } from './ui/cards.ts';                    // What: Card Load Function. Why: A card's code is a file of its own, and should start loading as soon as its address is known. How: preRouFun and LazCarCom start its download.
import { createElement } from 'react';                            // What: Create Element. Why: The card page's component arrives as a value rather than a name JSX can use as a tag. How: LazCarCom builds the card page's element with it.
import { HomPagCom     } from './pages/home/home.tsx';            // What: Home Page Component. Why: The site's root address is its Home page, so its code comes with the app's rather than after it. How: The Home route renders it.
import { matchPath     } from 'react-router';                     // What: Match Path. Why: The first page's code is loaded before anything renders. How: preRouFun matches the address against each route's path.
import { NavBarCom     } from 'techgeek-design/ui/nav.tsx';       // What: Navigation Bar Component. Why: Every site page starts with the TechGeek family's shared bar. How: This renders above the routes.
import { PAG_LIN_ARR   } from './ui/page-links.ts';               // What: Page Link Array. Why: The bar and the footer link to the site's pages. How: This is the list the root hands them.
import { relErrFun     } from './utils/reload.ts';                // What: Reload Error Function. Why: A page's file may be gone once a new version of the site is live. How: The loader passes a failed load to it, which reloads the site.
import { Route         } from 'react-router';                     // What: Route. Why: Each page is matched to its path. How: This declares one route per page.
import { Routes        } from 'react-router';                     // What: Routes. Why: Only one page should render for any path. How: This renders the first route whose path matches.
import { SitFooCom     } from 'techgeek-design/ui/footer.tsx';    // What: Site Footer Component. Why: Every site page ends with the TechGeek family's shared footer. How: This renders below the routes.
import { traProFun     } from './utils/promise.ts';               // What: Track Promise Function. Why: A page whose code has loaded should render without waiting. How: This marks each loading promise with its outcome.
import { use           } from 'react';                            // What: Use. Why: A page waits for its code the first time. How: LazPagCom and LazCarCom read a loading promise with it.
import { useLocation   } from 'react-router';                     // What: Use Location. Why: The root picks the card frame or the site frame by path, and each page change remounts the page. How: This reads the current location.
import { useScrTopFun  } from 'techgeek-design/ui/scroll-top.ts'; // What: Use Scroll Top Function. Why: A new page should open at its top rather than where the last one was scrolled. How: The app root calls it once inside the router.


import type { CarRecTyp     } from './ui/cards.ts';                    // What: Card Record Type. Why: The card page plays one card. How: This types the card LazCarCom hands it.
import type { ComponentType } from 'react';                            // What: Component Type. Why: The card page's loader gives its component. How: This types it.
import type { JSX           } from 'react';                            // What: JSX. Why: The components declare the elements they return. How: This types their returns as JSX elements.
import type { PagLinTyp     } from 'techgeek-design/ui/link-types.ts'; // What: Page Link Type. Why: The call to action follows the package's page link shape. How: This types it.
import type { SisLinTyp     } from 'techgeek-design/ui/link-types.ts'; // What: Sister Link Type. Why: The sister sites follow the package's sister link shape. How: This types them.

// #endregion Imports



/**
 * app.tsx = App
 *
 * @summary
 * The site's root component, mounted by main.tsx inside the router, and the
 * loaders behind it: every page but Home, and every card, is a file of its
 * own, fetched the first time it's shown. A card's
 * own address, such as /happy-birthday, renders that card alone, full
 * screen, since a card is an experience for its recipient rather than a page
 * of the site. Every other address renders the site's frame: the bar, the
 * main landmark holding whichever page the address matches, and the footer,
 * the bar and footer coming from the shared techgeek-design package with
 * this site's details. The routes are keyed by the current path, so every
 * change of page mounts the new page fresh and its entrance plays again. A
 * new page is added as another route here, and a new card as a row in the
 * card catalog.
 *
 * Sections:
 *  - Constants
 *  - Module State
 *  - Helpers
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const SIT_EMA_STR = 'contact@techgeek.cards';               // What: Site Email String. Why: The phone menu offers the site's contact address. How: The bar links it from the drawer.
const SIT_TAG_STR = 'Hand-coded cards for every occasion.'; // What: Site Tagline String. Why: The phone menu and the footer both show the site's tagline. How: The bar and the footer both show it.
const WOR_END_STR = '.cards';                               // What: Wordmark Ending String. Why: The family's wordmark ends in each site's own domain. How: The bar's wordmark and the footer's copyright both show it after TechGeek.

const CTA_LIN_OBJ : PagLinTyp = { labStr : 'Send a Card', patStr : '/gallery' }; // What: Call-To-Action Link Object. Why: The bar's one button asks a visitor to send a card, the site's main action. How: The bar and the drawer both route it to the Gallery.



const PAG_LOD_OBJ : Record< string, () => Promise< JSX.Element > > = { // What: Page Load Object. Why: Each page but Home loads its code only when it's shown, so a visitor downloads only the pages they open. How: This maps each route's path to a function that loads its page as a file of its own and gives back the page's element.


	'*'        : () => import( './pages/not-found/not-found.tsx' ).then( ( pagModObj ) => <pagModObj.NotFouCom /> ), // What: Not Found Loader. Why: Unknown addresses need a page of their own. How: This loads the 404 page.
	'/about'   : () => import( './pages/about/about.tsx' ).then( ( pagModObj ) => <pagModObj.AboPagCom /> ),         // What: About Loader. Why: The maker's story has its own page. How: This loads the About page.
	'/contact' : () => import( './pages/contact/contact.tsx' ).then( ( pagModObj ) => <pagModObj.ConPagCom /> ),     // What: Contact Loader. Why: The ways to get in touch have their own page. How: This loads the Contact page.
	'/gallery' : () => import( './pages/gallery/gallery.tsx' ).then( ( pagModObj ) => <pagModObj.GalPagCom /> )      // What: Gallery Loader. Why: The listed cards are gathered on one page. How: This loads the Gallery.


};



const SIS_LIN_ARR : SisLinTyp[] = [ // What: Sister Link Array. Why: TechGeek.cards is one of three sister sites, and a visitor here may want z4nta0's portfolio or tech support. How: The footer links to each row in the same tab.


	{ labStr : 'TechGeek.dev',     urlStr : 'https://techgeek.dev/'     }, // What: Developer Link Row. Why: A visitor may want to see the developer behind the cards. How: This links to TechGeek.dev.
	{ labStr : 'TechGeek.support', urlStr : 'https://techgeek.support/' }  // What: Support Link Row. Why: A visitor may need tech support. How: This links to TechGeek.support.


];

// #endregion Constants



// #region Module State

const LOD_PRO_MAP = new Map< string, Promise< unknown > >(); // What: Load Promise Map. Why: React's use() needs the same promise each time a page is shown. How: This keeps each loading promise, under its route's path or the card page's own key, once it's asked for.

// #endregion Module State



// #region Helpers

const carPagFun = () : Promise< ComponentType< { carRecObj : CarRecTyp } > > => import( './pages/card/card.tsx' ).then( ( pagModObj ) => pagModObj.CarPagCom ); // What: Card Page Function. Why: The page every card plays in is needed only at a card's address. How: This loads it as a file of its own and gives back its component.



// #region lodOncFun

/**
 * lodOncFun = Load Once Function
 *
 * @summary
 * Gives the promise of one of the site's split-out files, starting its
 * download the first time it's asked for and handing back that same promise
 * every time after, tracked so React can read a loaded file without waiting.
 * A file that fails to load, most often because a new version of the site
 * replaced it, reloads the site once.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param lodKeyStr - Load Key String: The name the promise is kept under.
 * @param lodProFun - Load Promise Function: Starts the file's download.
 *
 * @returns A promise that resolves with what the file's loader gives.
 *
 * @example
 * ```ts
 * lodOncFun('/about', PAG_LOD_OBJ['/about']) // => <AboPagCom />
 * ```
 *
*/

function lodOncFun< T > ( lodKeyStr : string, lodProFun : () => Promise< T > ) : Promise< T > {


	const oldProObj = LOD_PRO_MAP.get( lodKeyStr ) as Promise< T > | undefined; // What: Old Promise Object. Why: A file asked for before shouldn't load again. How: This reads the key's promise, if there is one. // What: Type Assertion Note. Why: The map holds every loader's promise as unknown. How: Each key is only ever stored by its own loader, so its promise gives that loader's type.


	if ( oldProObj ) return oldProObj; // What: Loaded Guard. Why: React needs the same promise each time. How: This hands back the one already made.



	const newProObj = traProFun( lodProFun().catch( relErrFun ) ); // What: New Promise Object. Why: The file loads the first time it's asked for. How: This starts loading it, reloading the site if the file has gone, and tracks the promise.


	LOD_PRO_MAP.set( lodKeyStr, newProObj ); // What: Promise Store Call. Why: The next request for the key should find it. How: This keeps the promise under the key.



	return newProObj; // What: Promise Return. Why: The caller reads the file's result from it. How: This hands back the new promise.


}

// #endregion lodOncFun



// #region preRouFun

/**
 * preRouFun = Preload Route Function
 *
 * @summary
 * Loads the code an address needs before the site first renders, so the
 * first page shows whole rather than as an empty frame that fills in. A
 * card's address, with or without a trailing slash, needs the card page and
 * the card itself, Home needs nothing beyond the app's own script, and any
 * other address needs its route's page, an unknown one the 404 page.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param adrPatStr - Address Path String: The path the site opened at.
 *
 * @returns A promise that settles once the address's code has loaded, with no
 *          value.
 *
 * @example
 * ```ts
 * preRouFun('/happy-birthday') // => Promise<void>
 * ```
 *
*/

async function preRouFun ( adrPatStr : string ) : Promise< void > {


	const curPatStr = adrPatStr.replace( /\/+$/, '' );                                             // What: Current Path String. Why: /happy-birthday/ opens the same card as /happy-birthday. How: This drops any trailing slashes.
	const curCarObj = CAR_REC_ARR.find( ( carRecObj ) => `/${ carRecObj.sluStr }` === curPatStr ); // What: Current Card Object. Why: A card's address needs the card page and the card. How: This finds the card whose path matches, or nothing.


	if ( curCarObj ) { // What: Card Address Check. Why: A card plays in its own page, both split out from the app. How: This waits for the two files together, then returns.


		await Promise.all( [ lodOncFun( 'card', carPagFun ), carLodFun( curCarObj.sluStr ) ] ); // What: Card Load Wait. Why: The card shouldn't open on its loading message when its address is where the visit starts. How: This waits for the card page's code and the card's own.



		return; // What: Card Return. Why: A card's address needs no site page. How: This ends the function.


	}



	if ( matchPath( '/', adrPatStr ) ) return; // What: Home Guard. Why: Home's code comes with the app's. How: This returns at once on the root address.



	const rouPatStr = Object.keys( PAG_LOD_OBJ ).find( ( patKeyStr ) => patKeyStr !== '*' && matchPath( patKeyStr, adrPatStr ) ) ?? '*'; // What: Route Path String. Why: The address's route decides which page loads. How: This finds the route path the address matches, or the catch-all.


	await lodOncFun( rouPatStr, PAG_LOD_OBJ[ rouPatStr ] ); // What: Page Load Wait. Why: The first render shouldn't start until its page can render whole. How: This waits for the page's code.


}

// #endregion preRouFun

// #endregion Helpers



// #region Components

type LccProTyp = { carRecObj : CarRecTyp }; // What: Lazy-Card-Component Props Type. Why: The lazy card page plays the card its address names. How: This types LazCarCom's props.

// #region LazCarCom

/**
 * LazCarCom = Lazy Card Component
 *
 * @summary
 * Renders the card page for one card once the page's code has loaded,
 * suspending until then. It also starts the card's own download as it
 * renders, so the two files load side by side rather than one after the
 * other.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.carRecObj - Card Record Object: {@link CarRecTyp}
 *
 * @returns The card's page.
 *
 * @example
 * ```tsx
 * LazCarCom({ carRecObj }) // => <LazCarCom />
 * ```
 *
*/

function LazCarCom ( { carRecObj } : LccProTyp ) : JSX.Element {


	void carLodFun( carRecObj.sluStr ); // What: Card Load Start. Why: The card page would otherwise ask for the card only once its own code had arrived. How: This starts the card's download now, and the card page reads the same promise later.



	return createElement( use( lodOncFun( 'card', carPagFun ) ), { carRecObj } ); // What: Card Page Return. Why: The card's address plays the card, and the page every card plays in arrives as a value, which JSX can't name as a tag without declaring a component during the render. How: This reads the card page's component from its loading promise, suspending until it's there, and builds its element for the card, which holds its own skip link and main landmark around it.


}

// #endregion LazCarCom



type LpcProTyp = { rouPatStr : string }; // What: Lazy-Page-Component Props Type. Why: The lazy page needs to know which route it shows. How: This types its one prop.

// #region LazPagCom

/**
 * LazPagCom = Lazy Page Component
 *
 * @summary
 * Renders one of the pages that load as files of their own. The first time
 * a route is shown it suspends while the page's code loads, and every time
 * after, the page renders at once from the same promise.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.rouPatStr - Route Path String: The route's path, a key of
 *                          PAG_LOD_OBJ.
 *
 * @returns The page's element.
 *
 * @example
 * ```tsx
 * LazPagCom({ rouPatStr }) // => <LazPagCom />
 * ```
 *
*/

function LazPagCom ( { rouPatStr } : LpcProTyp ) : JSX.Element {


	return use( lodOncFun( rouPatStr, PAG_LOD_OBJ[ rouPatStr ] ) ); // What: Page Element Return. Why: The page renders once its code has loaded. How: This reads the route's page element from its loading promise, suspending until it's there.


}

// #endregion LazPagCom



// #region AppRooCom

/**
 * AppRooCom = App Root Component
 *
 * @summary
 * The top of the component tree. It first looks the current path up in the
 * card catalog, ignoring a trailing slash: a card's path renders only that
 * card's page, which holds its own skip link and main landmark, with no bar
 * or footer. Any other path renders the bar, the page the address matches
 * inside the main landmark the bar's skip link jumps to, and the footer, so
 * every site page shares the same frame. The routes take the current
 * location and use its path as their key, so moving to another page replaces
 * the old page's tree rather than updating it, which restarts the new page's
 * entrance animation. It calls useScrTopFun so a link to another page opens
 * it at the top, as a real page load would, while back, forward, and a
 * reload return the visitor to where they were, as the hook restores it.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's page on a card's path, or a fragment holding the bar,
 *          the main landmark, and the footer.
 *
 * @example
 * ```tsx
 * AppRooCom() // => <AppRooCom />
 * ```
 *
*/

function AppRooCom () : JSX.Element {


	const curLocObj = useLocation();                                                               // What: Current Location Object. Why: The root picks its frame by path, and the routes remount on each change of page. How: This reads the router's current location.
	const curPatStr = curLocObj.pathname.replace( /\/+$/, '' );                                    // What: Current Path String. Why: /happy-birthday/ should open the same card as /happy-birthday. How: This drops any trailing slashes.
	const curCarObj = CAR_REC_ARR.find( ( carRecObj ) => `/${ carRecObj.sluStr }` === curPatStr ); // What: Current Card Object. Why: A card's address shows the card instead of a site page. How: This finds the card whose path matches, or nothing.



	useScrTopFun(); // What: Scroll Top Call. Why: Every link to another page should open it at its top, a link with a hash at its section, and back, forward, and a reload where the visitor was. How: This runs the hook once from the root, which stays mounted across every route.



	if ( curCarObj ) { // What: Card Frame Check. Why: A card plays alone, full screen, for its recipient. How: When the path names a card, this renders only the card's page, with no bar or footer.


		return (


			<LazCarCom
				key={ curCarObj.sluStr } // What: Card Page Key. Why: Moving from one card straight to another should start the new card fresh. How: Each card's slug is its own key.

				carRecObj={ curCarObj }
			/> // What: Lazy Card Component. Why: The card's address plays the card. How: This renders the card's page for the matched card once its code has loaded, which holds its own skip link and main landmark around the card.


		);


	}



	return (


		<>{ /* What: App Fragment. Why: The bar, the main landmark, and the footer sit directly in the mount element. How: This groups them without a wrapper. */ }


			<NavBarCom
				ctaLinObj={ CTA_LIN_OBJ }
				emaAdrStr={ SIT_EMA_STR }
				pagLinArr={ PAG_LIN_ARR }
				tagLinStr={ SIT_TAG_STR }
				worEndStr={ WOR_END_STR }
			/>{ /* What: Navigation Bar Component. Why: Every site page starts with the family's shared bar. How: This renders it above the page with this site's details, leaving out the optional availability label. */ }



			<main
				id='main'

				tabIndex={ -1 } // What: Main Focus Target. Why: The bar's skip link moves focus here, and a main element can't take focus on its own. How: This makes it focusable without adding it to the Tab order.
			>{ /* What: App Main Element. Why: Each page's content is the main landmark, and the skip link jumps here. How: This holds whichever page the address matches; its ID stays the plain word `main`, since the skip link's #main address names it as a navigation target. */ }


				<Routes
					key={ curLocObj.pathname } // What: Routes Key. Why: A new key makes React mount the new page fresh instead of reusing the old one, so its entrance replays. How: The path changes on every change of page.

					location={ curLocObj }
				>{ /* What: Page Routes. Why: Only one page should render for any path. How: This renders the first route below whose path matches the current location. */ }


					<Route
						element={ <HomPagCom /> }
						path='/'
					/>{ /* What: Home Route. Why: The site's root address is its Home page. How: This renders HomPagCom at the root path. */ }



					<Route
						element={ <LazPagCom rouPatStr='/gallery' /> }
						path='/gallery'
					/>{ /* What: Gallery Route. Why: The listed cards are gathered on one page. How: This renders the Gallery at /gallery, once its code has loaded. */ }



					<Route
						element={ <LazPagCom rouPatStr='/about' /> }
						path='/about'
					/>{ /* What: About Route. Why: The maker's story has its own page. How: This renders the About page at /about, once its code has loaded. */ }



					<Route
						element={ <LazPagCom rouPatStr='/contact' /> }
						path='/contact'
					/>{ /* What: Contact Route. Why: The ways to get in touch have their own page. How: This renders the Contact page at /contact, once its code has loaded. */ }



					<Route
						element={ <LazPagCom rouPatStr='*' /> }
						path='*'
					/>{ /* What: Not Found Route. Why: Every unknown address should land somewhere useful. How: This catch-all renders the 404 page, once its code has loaded, for any path the routes above miss. */ }


				</Routes>


			</main>



			<SitFooCom
				pagLinArr={ PAG_LIN_ARR }
				sisLinArr={ SIS_LIN_ARR }
				tagLinStr={ SIT_TAG_STR }
				worEndStr={ WOR_END_STR }
			/>{ /* What: Site Footer Component. Why: Every site page ends with the family's shared footer. How: This renders it below the page with this site's details. */ }


		</>


	);


}

// #endregion AppRooCom

// #endregion Components



// #region Exports

export { AppRooCom, preRouFun }; // What: Named Exports. Why: The site's entry point loads the first page's code, then mounts the root. How: This exports the loader and AppRooCom.

// #endregion Exports


