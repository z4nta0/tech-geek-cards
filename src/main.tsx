


// #region Imports

import { AppRooCom     } from './app.tsx';        // What: App Root Component. Why: This is the single component the whole site renders as. How: This is rendered inside the router below.
import { BrowserRouter } from 'react-router';     // What: Browser Router. Why: The routes read the real URL path. How: This wraps AppRooCom so every Route inside it can match against the address bar.
import { createRoot    } from 'react-dom/client'; // What: Create Root. Why: This is React's API for creating the root the site renders into. How: This is called once against index.html's `appMouDiv` element.
import { preRouFun     } from './app.tsx';        // What: Preload Route Function. Why: The first page shouldn't render until its code, split out from the app's, has loaded. How: The root renders once its promise settles.
import { StrictMode    } from 'react';            // What: Strict Mode. Why: Development builds should flag unsafe patterns early. How: This wraps the whole tree below.
import { Suspense      } from 'react';            // What: Suspense. Why: A page or card whose code hasn't loaded yet can't render. How: This holds the whole site, so a page waiting on its code keeps the page before it on screen, since the router changes pages in a transition.


import 'techgeek-design/styles/fonts.css';  // What: Package Fonts Stylesheet Import. Why: Every stylesheet after it assumes the family's self-hosted font faces are already registered. How: This is imported first, purely for its side effect, so the shared package's @font-face rules register before anything sets the fonts.
import 'techgeek-design/styles/tokens.css'; // What: Package Tokens Stylesheet Import. Why: Every module and the base styles read the family's shared tokens. How: This is imported purely for its side effect, before the base styles and the site's own overrides.
import 'techgeek-design/styles/base.css';   // What: Package Base Stylesheet Import. Why: Every page relies on the family's reset, base element styles, focus ring, and shared keyframes. How: This is imported purely for its side effect, after the tokens it reads.
import './styles/styles.css';               // What: Styles Stylesheet Import. Why: This is the site's own global stylesheet, adding its berry color role and setting its layout values. How: This is imported last, purely for its side effect, so its values override the package's defaults.

// #endregion Imports



/**
 * main.tsx = Main
 *
 * @summary
 * The site's entry point, loaded by index.html's module script and imported
 * nowhere else. It waits for the first page's code, and a card's on a card's
 * address, then creates the single React root on index.html's `appMouDiv`
 * element and renders AppRooCom into it, wrapped in StrictMode for
 * development checks, BrowserRouter for the URL-based routing between the
 * pages, and Suspense for the pages and cards whose code loads later. The
 * wait is a promise chain rather than a top-level await, which made the
 * build split what the pages share into extra files in tech-geek-support.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



preRouFun( window.location.pathname ).catch( () => undefined ).then( () => { // What: First Page Wait. Why: The first page should render whole at once, never an empty frame while its code loads. How: This waits for the page's code, and a card's own, then renders whatever happens, since a failed load has already asked the site to reload.


	createRoot( document.getElementById( 'appMouDiv' )! ).render( // What: Root Render Call. Why: This is the site's only mount, rendering the whole app into index.html's mount element. How: This creates a React root on `appMouDiv` and renders AppRooCom inside StrictMode, the router, and Suspense. // What: Non-Null Note. Why: getElementById's return type allows null. How: index.html always ships the `appMouDiv` element, so the lookup can't come back empty.


		<StrictMode>{ /* What: Site Strict Mode. Why: Development builds should flag unsafe patterns early. How: This double-invokes renders and effects in development only, and does nothing in production. */ }


			<BrowserRouter>{ /* What: Site Browser Router. Why: The routes read the real URL path. How: This provides history-based routing to everything inside AppRooCom. */ }


				<Suspense fallback={ null }>{ /* What: Site Suspense. Why: A page or card whose code hasn't loaded yet can't render. How: This waits for it, and since the router changes pages in a transition, the page before it stays on screen meanwhile, while the first page's code is loaded before the site renders at all, so its empty fallback is for a load that failed. */ }


					<AppRooCom />{ /* What: App Root Component. Why: This is the whole site. How: This renders AppRooCom's bar, routes, and footer, or a card's page. */ }


				</Suspense>


			</BrowserRouter>


		</StrictMode>


	);


} );


