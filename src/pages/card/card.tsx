


// #region Imports

import cssModObj from './card.module.css';                        // What: CSS Module Object. Why: The card page's floating bar and loading message are styled in its own module. How: This maps each class name in card.module.css to its hashed module class.
import marSvgUrl from 'techgeek-design/assets/brand/favicon.svg'; // What: Mark SVG URL. Why: The floating bar shows the design package's hexagon mark, which stands in for the wordmark at 640px and below. How: This is the design package's mark, fingerprinted by Vite.


import { carLodFun       } from '../../ui/cards.ts';                      // What: Card Load Function. Why: A card's code is a file of its own. How: CarPlaCom reads the card's component from the promise this gives.
import { createElement   } from 'react';                                  // What: Create Element. Why: A card's component arrives as a value rather than a name JSX can use as a tag. How: CarPlaCom builds the card's element with it.
import { Link            } from 'react-router';                           // What: Link. Why: The floating bar moves to the Home page and the Gallery without a full page load. How: This renders those two links.
import { modCliFun       } from '../../ui/section-link.ts';               // What: Modified Click Function. Why: The skip link leaves a Ctrl, Cmd, Shift, Alt, or middle click to the browser. How: Its click handler returns early when this reports such a click.
import { ShaDiaCom       } from '../../ui/share-dialog.tsx';              // What: Share Dialog Component. Why: Someone viewing a card can send it on. How: The page mounts it when "Share" is pressed.
import { Suspense        } from 'react';                                  // What: Suspense. Why: A card's code loads the first time its page opens. How: This shows the loading message until it arrives.
import { use             } from 'react';                                  // What: Use. Why: A card waits for its code the first time. How: CarPlaCom reads the card's loading promise with it.
import { useLocation     } from 'react-router';                           // What: Use Location. Why: The share dialog's preview link can open the card's own page again. How: The page reads the location's key, which changes on every navigation.
import { usePagDesFun    } from 'techgeek-design/ui/page-description.ts'; // What: Use Page Description Function. Why: Each card's search description differs from the Home page's. How: The page calls it to swap the one description tag's text while it shows.
import { useSearchParams } from 'react-router';                           // What: Use Search Parameters. Why: The share dialog should start with the names the card is showing. How: The page reads them from its address.
import { useState        } from 'react';                                  // What: Use State. Why: The page remembers whether its share dialog is open and how many times the card has been replayed. How: This holds both.


import type { CarRecTyp } from '../../ui/cards.ts'; // What: Card Record Type. Why: The page plays one card. How: This types its card prop.
import type { JSX       } from 'react';             // What: JSX. Why: The component declares the element it returns. How: This types its return as a JSX element.

// #endregion Imports



/**
 * card.tsx = Card
 *
 * @summary
 * The page at each card's own address: a skip link to the card, the card
 * itself, playing full screen as the page's main content, and a small floating
 * bar over it with the TechGeek mark and TechGeek.cards name, the mark alone
 * at 640px and below (back to the Home page), a link to more cards, a "Replay"
 * button that plays the card again from the start, and a "Share" button that
 * opens the share dialog for this card. The page sets its own title and
 * description, and either its canonical address (a listed card) or a noindex
 * tag (an unlisted one). The card's code arrives on demand, so a short loading
 * message shows until it has, when the page opens from inside the site.
 *
 * Sections:
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Components

type ClcProTyp = { carSluStr : string }; // What: Card-Play-Component Props Type. Why: The card to play is named by its address. How: This types CarPlaCom's props, its middle letter taken from Play since CarPagCom's props hold the usual name.

// #region CarPlaCom

/**
 * CarPlaCom = Card Play Component
 *
 * @summary
 * Plays one card: it reads the card's component from the card's loading
 * promise and renders it. A card whose code has already loaded renders at
 * once, and one still loading suspends, so the Suspense around it shows its
 * fallback until the code arrives.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.carSluStr - Card Slug String: The card's address, without its
 *                          slash.
 *
 * @returns The card's own element.
 *
 * @example
 * ```tsx
 * CarPlaCom({ carSluStr }) // => <CarPlaCom />
 * ```
 *
*/

function CarPlaCom ( { carSluStr } : ClcProTyp ) : JSX.Element {


	return createElement( use( carLodFun( carSluStr ) ) ); // What: Card Element Return. Why: The card is the page, and its component arrives as a value, which JSX can't name as a tag without declaring a component during the render. How: This reads the card's component from its loading promise, suspending until it's there, and builds its element, which plays full screen.


}

// #endregion CarPlaCom



type CpcProTyp = { carRecObj : CarRecTyp }; // What: Card-Page-Component Props Type. Why: The page plays the card its address names. How: This types CarPagCom's props.

// #region CarPagCom

/**
 * CarPagCom = Card Page Component
 *
 * @summary
 * Renders one card's page: its title and either its canonical link (a listed
 * card) or a noindex tag (an unlisted one), which React moves into the
 * document head, a skip link, the card's component inside Suspense with a
 * loading message as the fallback, held in the page's main element, and the
 * floating bar. The skip link comes first, waiting above the screen until
 * it's focused, and its plain click focuses the main element without putting
 * #main in the address. The card is keyed by the location's
 * key and a replay count, so "Replay", and the share dialog's preview link
 * opening this same page, remount it, and every card replays the same way,
 * without reaching into its own code. The canonical address leaves out any
 * ?name= or ?from=, so every personalized copy of a card counts as the card's
 * one page. "Share" mounts the share dialog fresh each time it's pressed, with
 * its name fields starting at the names the address carries, and the dialog's
 * close callback unmounts it.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.carRecObj - Card Record Object: {@link CarRecTyp}
 *
 * @returns The page's head tags, the skip link, the card in its main
 *          element, the floating bar, and the share dialog when it's open.
 *
 * @example
 * ```tsx
 * CarPagCom({ carRecObj }) // => <CarPagCom />
 * ```
 *
*/

function CarPagCom ( { carRecObj } : CpcProTyp ) : JSX.Element {


	const locKeyStr = useLocation().key; // What: Location Key String. Why: A link to this same page, such as the share dialog's preview, should play the card again with the names it carries. How: This reads the router's key for the current visit, which every navigation renews, even to the same address.



	const [ repCouNum, setRepCouNum ] = useState( 0 );     // What: Replay Count Number And Setter. Why: "Replay" starts the card over from its first frame. How: Each press counts up, and the card is keyed by the count, so React mounts it fresh.
	const [ shaOpeBoo, setShaOpeBoo ] = useState( false ); // What: Share Open Boolean And Setter. Why: The share dialog shows only after "Share" is pressed. How: This starts closed.
	const [ seaParObj ]               = useSearchParams(); // What: Search Parameters Object. Why: The share dialog should start with the names the card is showing. How: This reads the card's own address, whose ?name= and ?from= the card shows.



	usePagDesFun( carRecObj.seaStr ); // What: Page Description Call. Why: Search listings should describe this card, not repeat the Home page. How: This swaps the one description tag's text for the card's own search description while it shows.



	const carLoaEle = <p className={ cssModObj.carLoaPar }>Opening your card…</p>; // What: Card Loading Element. Why: The card's code arrives on demand, so the visitor should know it's on its way. How: Suspense shows this muted paragraph, centered on the screen, until the card's component has loaded.



	return (


		<>{ /* What: Card Page Fragment. Why: The page's head tags, the card, the bar, and the dialog render side by side. How: This groups them without adding an element. */ }


			<title>{ `${ carRecObj.titStr } Card | TechGeek.cards` }</title>{ /* What: Page Title Element. Why: A visitor's tab and history should name the card. How: React 19 moves this title into the document head while the card is shown. */ }

			{ carRecObj.lisBoo ? ( // What: Listed Card Check. Why: A listed card belongs in search results, while an unlisted one, made for one person, should stay out of them though its link still works. How: This renders the canonical link for a listed card and a noindex tag for an unlisted one.


				<link
					href={ `https://techgeek.cards/${ carRecObj.sluStr }` }
					rel='canonical'
				/> // What: Canonical Link Element. Why: Search engines should treat every personalized copy of the card as one page. How: React 19 moves this link into the head, naming the card's address without its name.


			) : ( // What: Unlisted Card Branch. Why: An unlisted card keeps itself out of search results. How: This renders the noindex tag instead.


				<meta
					name='robots'

					content='noindex'
				/> // What: Robots Meta Element. Why: An unlisted card isn't meant to be found by searching. How: React 19 moves this tag into the head while the card is shown.


			) }

			<a
				className={ cssModObj.carSkiAnc }

				href='#main'

				onClick={ ( cliEveObj ) => { // What: Skip Click Handler. Why: The jump should land on the card without leaving a hash in the address. How: This leaves a modified click to the browser, and otherwise cancels the default and focuses the main element.


					if ( modCliFun( cliEveObj ) ) return; // What: Modified Click Guard. Why: A Ctrl, Cmd, Shift, or Alt click asks the browser to open the link its own way. How: This returns before the default is cancelled.



					cliEveObj.preventDefault(); // What: Default Prevent Call. Why: The browser's own jump would put #main in the address. How: This cancels it.

					document.getElementById( 'main' )?.focus(); // What: Main Focus Call. Why: Focus has to land on the card, so the next Tab continues into it. How: This focuses the page's main element.


				} }
			>Skip to main content</a>{ /* What: Card Skip Anchor Element. Why: Every page opens with a skip link, so a keyboard user can jump straight to its main content, here the card. How: This is the page's first stop, waiting above the screen until it's focused, when it slides down over the card's corner, and its click moves focus to the main element holding the card. */ }



			<nav
				className={ cssModObj.carBarNav }

				aria-label='Card'
			>{ /* What: Card Bar Nav Element. Why: A recipient should be able to find more cards, and a sender to share this one, without the site's full bar covering the card. How: This floats a small dark pill at the bottom of the screen. */ }


				<Link
					className={ cssModObj.barHomAnc }

					to='/'
				>{ /* What: Bar Home Anchor Link. Why: The site's mark and name lead back to its Home page. How: This routes home, showing the mark beside the wordmark, or the mark alone at 640px and below, where the wordmark is hidden but still names the link. */ }


					<img
						className={ cssModObj.barMarIma }

						height='32' // What: Intrinsic Height. Why: The bar shouldn't shift while the mark loads. How: This is the mark's drawing height.
						src={ marSvgUrl }
						width='32' // What: Intrinsic Width. Why: The bar shouldn't shift while the mark loads. How: This is the mark's drawing width.

						alt=''
					/>{ /* What: Bar Mark Image Element. Why: The hexagon mark leads the bar like the site's own bar, and it's decoration the wordmark already names. How: This shows the mark with an empty alt. */ }

					<span className={ cssModObj.barWorSpa }>TechGeek<span className={ cssModObj.barEndSpa }>.cards</span></span>{ /* What: Bar Wordmark Span Element. Why: The site's name reads beside the mark and names the link. How: This shows the wordmark with its ending in orange, hidden from view at 640px and below. */ }


				</Link>



				<Link
					className={ cssModObj.barGalAnc }

					to='/gallery'
				>More cards</Link>{ /* What: Bar Gallery Anchor Link. Why: A recipient may want to send a card of their own. How: This routes to the Gallery. */ }



				<button
					className={ cssModObj.barRepBut }

					type='button'

					onClick={ () => setRepCouNum( ( preCouNum ) => preCouNum + 1 ) } // What: Replay Click Handler. Why: The card should start over from its first frame, the same way for every card. How: This counts the replay up, which remounts the card.
				>Replay</button>{ /* What: Bar Replay Button Element. Why: Anyone viewing the card may want to watch it again. How: This plays the card again from the start. */ }

				<button
					className={ cssModObj.barShaBut }

					type='button'

					onClick={ () => setShaOpeBoo( true ) }
				>Share</button>{ /* What: Bar Share Button Element. Why: Anyone viewing the card can send it on. How: This opens the share dialog for this card. */ }


			</nav>



			<main
				id='main'

				tabIndex={ -1 } // What: Main Focus Target. Why: The skip link moves focus here, and a main element can't take focus on its own. How: This makes it focusable without adding it to the Tab order.
			>{ /* What: Card Main Element. Why: The card is the page's main content, and the skip link jumps here. How: This holds the card, apart from the floating bar and the share dialog; its ID stays the plain word `main`, since the skip link's #main address names it as a navigation target. */ }


				<div className={ cssModObj.carStaDiv }>{ /* What: Card Stage Div Element. Why: Every card's lettering has to clear the floating bar. How: This holds the card, handing it the margin that clears the bar. */ }


					<Suspense fallback={ carLoaEle }>{ /* What: Card Suspense. Why: The card's code arrives on demand. How: This shows the loading message until the card's component has loaded. */ }


						<CarPlaCom
							key={ `${ locKeyStr }-${ repCouNum }` } // What: Card Play Key. Why: A link back to this page, or "Replay", should play the card again from the start. How: The visit's key and the replay count make React mount the card fresh.

							carSluStr={ carRecObj.sluStr }
						/>{ /* What: Card Play Component. Why: The card is the page. How: This plays the card full screen once its code has loaded. */ }


					</Suspense>


				</div>


			</main>



			{ shaOpeBoo && ( // What: Share Dialog Check. Why: The dialog only exists while it's open. How: This mounts it after "Share" is pressed.


				<ShaDiaCom
					carRecObj={ carRecObj }
					froIniStr={ seaParObj.get( 'from' ) ?? '' } // What: From Initial Attribute. Why: A sender previewing a signed card shouldn't have to type their name again. How: This starts the sender field with the address's ?from=, or empty without one.
					namIniStr={ seaParObj.get( 'name' ) ?? '' } // What: Name Initial Attribute. Why: A sender previewing a named card shouldn't have to type the name again. How: This starts the name field with the address's ?name=, or empty without one.

					onDiaCloFun={ () => setShaOpeBoo( false ) }
				/> // What: Share Dialog Component. Why: The visitor sends the card from here. How: This opens the dialog for this card, unmounting it once it closes.


			) }


		</>


	);


}

// #endregion CarPagCom

// #endregion Components



// #region Exports

export { CarPagCom }; // What: Named Export. Why: The app root renders a card's page when the address names a card. How: This exports CarPagCom.

// #endregion Exports


