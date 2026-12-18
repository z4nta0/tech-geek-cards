


// #region Imports

import cssModObj from './merry-christmas-vacation-card.module.css'; // What: CSS Module Object. Why: The card's room, window, bubbles, and lettering are styled in its own module. How: This maps each class name in merry-christmas-vacation-card.module.css to its scoped name.


import { bubSeqFun       } from '../../ui/speech-bubbles.ts'; // What: Bubble Sequence Function. Why: The lines come and go two at a time. How: This adds each bubble's arrival and departure to the timeline.
import { BUL_REC_ARR     } from './window-drawing.ts';        // What: Bulb Records Array. Why: The string of lights runs around the window. How: These are its bulbs, each with its color and spot.
import { cdnPowFun       } from '../../utils/rhythm.ts';      // What: Core-Design-Number Power Function. Why: The lettering's growth and the twinkle's depth sit on the scale as powers of the core design number. How: This returns that power.
import { COR_PAT_STR     } from './window-drawing.ts';        // What: Cord Path String. Why: The lights hang on a cord. How: This is its path.
import { DRA_SHA_ARR     } from './window-drawing.ts';        // What: Drain Shapes Array. Why: The hose empties into the storm drain. How: These draw it.
import { DRI_ARM_ARR     } from './window-drawing.ts';        // What: Drink Arm Array. Why: The guest lifts a drink. How: These draw the arm that holds it.
import { durSecFun       } from '../../utils/rhythm.ts';      // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { FRA_SHA_ARR     } from './window-drawing.ts';        // What: Frame Shapes Array. Why: The street is seen from inside. How: These draw the window's frame and curtains.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';      // What: GSAP Easing Function. Why: The timeline uses the site's easing tokens. How: This registers a token's curve with GSAP and returns its name.
import { gsap            } from 'gsap';                       // What: GSAP. Why: The whole card plays from one timeline. How: This builds it and registers the plugin.
import { GUE_SHA_ARR     } from './window-drawing.ts';        // What: Guest Shapes Array. Why: A guest in a bathrobe stands in the street. How: These draw them.
import { HOS_ARM_ARR     } from './window-drawing.ts';        // What: Hose Arm Array. Why: The guest steadies the hose. How: These draw the arm that holds it.
import { redMotFun       } from '../../utils/motion.ts';      // What: Reduced Motion Function. Why: A visitor who asked for less motion should see the finished card at once. How: This is true when they did.
import { RVE_SHA_ARR     } from './window-drawing.ts';        // What: RV Shapes Array. Why: The hose runs from an old camper. How: These draw it.
import { ShaLisCom       } from '../../ui/shape-list.tsx';    // What: Shape List Component. Why: The view and the window are drawn as flat shapes. How: This paints a list of them.
import { staSnoFun       } from '../../ui/snowfall.ts';       // What: Start Snowfall Function. Why: Snow falls outside the window. How: This starts it and returns the function that stops it.
import { STR_SHA_ARR     } from './window-drawing.ts';        // What: Street Shapes Array. Why: It's a snowy street. How: These draw it.
import { useGSAP         } from '@gsap/react';                // What: Use GSAP Hook. Why: The timeline has to be undone when the card leaves. How: This runs it after render and reverts it on unmount.
import { useRef          } from 'react';                      // What: Use Reference Hook. Why: The timeline moves real elements. How: This holds each one.
import { useSearchParams } from 'react-router';               // What: Use Search Parameters Hook. Why: A shared link can carry names. How: This reads the address's query.


import type { JSX } from 'react'; // What: JSX. Why: Components declare what they return. How: This types it.

// #endregion Imports



/**
 * merry-christmas-vacation-card.tsx = Merry Christmas Vacation Card
 *
 * @summary
 * A Christmas card in tribute to Christmas Vacation: a picture window on a
 * frosty morning, where a guest in a bathrobe empties an old RV's tank into
 * the storm drain. Four lines come and go in speech bubbles that point to
 * who says them: two people standing out of sight at either side of the
 * window, and the guest outside. Then the string of lights around the window
 * sputters, dies, and blazes on all at once, and the greeting lights up with
 * it, signed by its sender. The drawing's shapes live in window-drawing.ts,
 * and the card's styles and fonts in its own module.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Components
 *  - Module Init
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const BUB_CLA_ARR = [ cssModObj.linBubDivFirst, cssModObj.linBubDivSecond, cssModObj.linBubDivThird, cssModObj.linBubDivFourth ]; // What: Bubble Class Array. Why: Each line's bubble sits beside whoever says it. How: These are the spots' modifier classes, in the lines' order.
const BUL_PAT_STR = 'M -9 6 C -14 20 -8 34 0 40 C 8 34 14 20 9 6 Z';                                                              // What: Bulb Path String. Why: The lights are big, pointed, old-fashioned bulbs. How: This is the glass's outline, hanging from its socket, in the window's own units.
const HOS_PAT_STR = 'M 712 500 C 704 566 664 606 622 588 C 566 560 540 402 466 408 C 396 416 350 510 332 612';                    // What: Hose Path String. Why: The hose runs from the camper through the guest's hand to the drain. How: This is its path in the window's own units, along the road, up to the hand, and down.
const SNO_SET_OBJ = { couNum : 40, sizMaxNum : 5, sizMinNum : 1, speMaxNum : 2, speMinNum : 1 };                                  // What: Snow Settings Object. Why: It's only flurrying. How: This asks for a few small, slow flakes, literals since they tune the snow's look.
const WOR_STE_ARR = [ 'p02', 'bas', 'p05', 'p02' ];                                                                               // What: Word Step Array. Why: The long line would leave the window still too long, and a three-word one would go by too fast. How: This is the duration step each line's reading time allows per word, in the lines' order. // Duration Animation Base Plus 2 ~= 277.0ms, Duration Animation Base ~= 157.8ms, Duration Animation Base Plus 5 ~= 643.9ms

// #endregion Constants



// #region Helpers

const linTexFun = ( namParStr : string | null ) : string[] => [ // What: Line Text Function. Why: The last line speaks to the recipient by name. How: This returns the four lines in order, the last ending on the name when there is one.


	'What are you looking at?',                                                    // What: First Line. Why: Someone left of the window asks. How: This opens the card.
	'Oh, the silent majesty of a winter’s morn. The clean, cool chill of the holiday air. And an asshole in his bathrobe emptying a chemical toilet into my sewer.', // What: Second Line. Why: Someone right of the window answers. How: This sets up the view.
	'Shitter was full!',                                                           // What: Third Line. Why: The guest has heard, or just wants to share. How: This comes from outside, with a lifted drink.
	`Yeah. Have you checked our shitters${ namParStr ? `, ${ namParStr }` : '' }?` // What: Fourth Line. Why: The recipient stands in for whoever asked. How: This ends on their name, or without one.


];

// #endregion Helpers



// #region Components

// #region VacCarCom

/**
 * VacCarCom = Vacation Card Component
 *
 * @summary
 * The Merry Christmas Vacation card: the wall, the window with its view,
 * snow, and lights, the four lines' bubbles, and the greeting, stacked from
 * back to front. Its one GSAP timeline is built in useGSAP when the card
 * opens, so leaving the card or replaying it reverts every tween. The
 * greeting and the last line add the recipient's name when the link carries
 * ?name=, and the sign-off shows only when it carries ?from=. The bubbles
 * are hidden from screen readers, which read the same lines from a hidden
 * copy instead, whole and whenever they like.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's room, window, bubbles, and lettering.
 *
 * @example
 * ```tsx
 * VacCarCom() // => <VacCarCom />
 * ```
 *
*/

function VacCarCom () : JSX.Element {


	const bubZonRef = useRef< HTMLDivElement >( null );       // What: Bubble Zone Reference. Why: The bubbles come and go in turn. How: This holds the box they're all in.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const driArmRef = useRef< SVGGElement >( null );          // What: Drink Arm Reference. Why: The guest lifts the drink. How: This holds the arm's group.
	const greTitRef = useRef< HTMLHeadingElement >( null );   // What: Greeting Title Reference. Why: The greeting lights up at the end. How: This holds the heading.
	const hosBulRef = useRef< SVGPathElement >( null );       // What: Hose Bulge Reference. Why: A bulge runs along the hose. How: This holds its path.
	const rooDimRef = useRef< HTMLDivElement >( null );       // What: Room Dim Reference. Why: The room goes dark for the lights. How: This holds the shade over the wall.
	const rooGloRef = useRef< HTMLDivElement >( null );       // What: Room Glow Reference. Why: The lights warm the wall. How: This holds the glow behind the window.
	const senLinRef = useRef< HTMLParagraphElement >( null ); // What: Sender Line Reference. Why: The sign-off comes last. How: This holds it, or nothing without a sender.
	const snoFalRef = useRef< HTMLDivElement >( null );       // What: Snow Fall Reference. Why: The snow needs a box to fall in. How: This holds the glass's box.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.
	const linTexArr = linTexFun( namParStr );  // What: Line Text Array. Why: The bubbles, their hidden copy, and their timing all read the same lines. How: This is the four lines, made out to the recipient.



	// #region Vacation Timeline

	/**
	 * merry-christmas-vacation-card.tsx = Vacation Timeline
	 *
	 * @summary
	 * The card's one timeline: each line's bubble pops up in turn and stays
	 * while the next one is read, and the guest lifts the drink along with
	 * the third. Once the last line has been read, the room goes dark, the
	 * lights sputter twice and die, and after a beat they all blaze on
	 * together, with the glow on the wall and the greeting, and the "From"
	 * sign-off rises in after. The two sputters are spread over about a
	 * second and a half, well under three flashes a second, the most a page
	 * can safely show. Beside the timeline, snow falls and the hose bulges
	 * for as long as the card is open, and the lights twinkle once they're
	 * on. Under reduced motion the timeline jumps straight to its end, and
	 * none of those starts.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Vacation Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const bubDivArr = Array.from( bubZonRef.current!.children );                                      // What: Bubble Div Array. Why: Each bubble has its own moment. How: This lists them in the lines' order. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const bulLitArr = carDivRef.current!.querySelectorAll( '[data-element-name-hook~="bulLitGro"]' ); // What: Bulb Lit Array. Why: The lights come on together. How: This finds each bulb's lit group. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const decEasStr = gsaEasFun( 'dec' );                                                             // What: Decelerate Easing String. Why: The sign-off slows as it lands. How: This registers the decelerate token and keeps its GSAP name.
		const fadSecNum = durSecFun( 'p04' );                                                             // What: Fade Seconds Number. Why: The greeting, the glow, and the sign-off arrive at one pace. How: This is the Base Plus 4 step they take. // Duration Animation Base Plus 4 ~= 486.1ms
		const inoEasStr = gsaEasFun( 'ino' );                                                             // What: In-Out Easing String. Why: The arm, the dimming, and the twinkle ease at both ends. How: This registers the in-out token and keeps its GSAP name.
		const oveEasStr = gsaEasFun( 'ove' );                                                             // What: Overshoot Easing String. Why: The greeting lands with a little spring. How: This registers the overshoot token and keeps its GSAP name.
		const timLinObj = gsap.timeline();                                                                // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.

		const { endSecNum, staSecArr } = bubSeqFun( timLinObj, bubDivArr, linTexArr, WOR_STE_ARR ); // What: End Seconds Number. Why: The light show follows the last line. How: This adds every bubble's coming and going to the timeline, and keeps the second the last one starts to leave. // What: Start Seconds Array. Why: The drink is lifted along with the third line. How: This is the second each bubble arrives.



		timLinObj.to( driArmRef.current, { duration : fadSecNum, ease : oveEasStr, repeat : 1, repeatDelay : durSecFun( 'p07' ), rotation : cdnPowFun( 11 ) * -1, svgOrigin : '46 -290', yoyo : true }, staSecArr[ 2 ] ); // What: Drink Lift Step. Why: The guest says cheers. How: As the third bubble arrives, this swings the arm up about 22 degrees from its shoulder, holds it there, and lowers it. // Duration Animation Base Plus 7 ~= 1,130.0ms, Core-Design-Number to the Power of 11 ~= 22.046

		timLinObj.fromTo( rooDimRef.current, { autoAlpha : 0 }, { autoAlpha : 1, duration : durSecFun( 'p06' ), ease : inoEasStr }, endSecNum ); // What: Room Dim Step. Why: Lights need a dark room. How: As the last bubble leaves, this brings the shade over the wall. // Duration Animation Base Plus 6 ~= 853.0ms

		timLinObj.fromTo( bulLitArr, { opacity : 0 }, { duration : durSecFun( 'p08' ), ease : 'none', keyframes : { easeEach : 'none', opacity : [ 0, 1, 0, 0, cdnPowFun( -1 ), 0 ] } } ); // What: Light Sputter Step. Why: The lights don't work the first time. How: This brings them up and lets them die twice. // Duration Animation Base Plus 8 ~= 1,497.0ms, Core-Design-Number to the Power of -1 ~= 0.755

		timLinObj.to( bulLitArr, { duration : durSecFun( 'm03' ), ease : 'none', opacity : 1 }, `+=${ durSecFun( 'p05' ) }` ); // What: Light Blaze Step. Why: Then every light comes on at once. How: After a dark beat, this snaps them all on. // Duration Animation Base Minus 3 ~= 67.9ms, Duration Animation Base Plus 5 ~= 643.9ms

		timLinObj.fromTo( rooGloRef.current, { opacity : 0 }, { duration : fadSecNum, ease : decEasStr, opacity : 1 }, '<' ); // What: Room Glow Step. Why: The lights warm the wall. How: This fades the glow in as they blaze.

		timLinObj.fromTo( greTitRef.current, { opacity : 0, scale : cdnPowFun( -1 ) }, { duration : fadSecNum, ease : oveEasStr, opacity : 1, scale : 1 }, '<' ); // What: Greeting Light Step. Why: The greeting lights up with the window. How: This brings it in as the lights blaze, growing from about three quarters of its size, its opacity alone changing so it stays in the page as the heading from the start. // Core-Design-Number to the Power of -1 ~= 0.755



		if ( senLinRef.current ) timLinObj.fromTo( senLinRef.current, { autoAlpha : 0, yPercent : 50 }, { autoAlpha : 1, duration : fadSecNum, ease : decEasStr, yPercent : 0 }, `+=${ durSecFun( 'p03' ) }` ); // What: Sender Line Step. Why: The card is signed once it's made out, when the link carries a sender. How: A beat later, this fades the line in as it rises half its height. // Duration Animation Base Plus 3 ~= 366.9ms



		if ( redMotFun() ) { // What: Reduced Motion Check. Why: A visitor who asked for less motion should see the finished card at once, with nothing looping. How: This jumps the timeline to its end and stops there.


			timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: The finished card is the greeting over the lit window. How: This moves the timeline to its end.



			return; // What: Reduced Motion Return. Why: The snow, the hose, and the twinkle never end. How: This leaves before any is started.


		}



		timLinObj.add( () => { // What: Twinkle Start Step. Why: The lights twinkle once they're all on. How: At the timeline's end, this starts an endless tween on every bulb.


			gsap.to( bulLitArr, { duration : durSecFun( 'p07' ), ease : inoEasStr, opacity : cdnPowFun( -2 ), repeat : -1, stagger : { each : durSecFun( 'p02' ), from : 'random', repeat : -1, yoyo : true } } ); // What: Twinkle Tween. Why: A string of lights is never quite steady. How: Each bulb dims to about 57% and back, starting one after another in a random order, forever. // Duration Animation Base Plus 7 ~= 1,130.0ms, Core-Design-Number to the Power of -2 ~= 0.570, Duration Animation Base Plus 2 ~= 277.0ms


		} );



		gsap.fromTo( hosBulRef.current, { attr : { 'stroke-dashoffset' : 7 } }, { attr : { 'stroke-dashoffset' : -101 }, delay : durSecFun( 'p06' ), duration : durSecFun( 'p09' ), ease : 'none', repeat : -1, repeatDelay : durSecFun( 'p07' ) } ); // What: Hose Bulge Tween. Why: The tank is emptying. How: This slides a wide dash from one end of the hose to the other, in hundredths of its length, again and again, its offset moving because a transform can't follow a curve's outline. // Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 9 ~= 1,983.0ms, Duration Animation Base Plus 7 ~= 1,130.0ms



		return staSnoFun( snoFalRef.current!, cssModObj.snoFlaDiv, SNO_SET_OBJ ); // What: Snowfall Return. Why: It's snowing until the card closes. How: This starts the snow over the glass and hands useGSAP the function that stops it. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Vacation Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.vacCarDiv }
		>{ /* What: Vacation Card Div Element. Why: The card fills the screen with a wall and its window. How: This stacks the wall, the window, the bubbles, and the lettering, and sets the colors and sizes they share. */ }


			<div
				className={ cssModObj.rooWalDiv }

				aria-hidden='true'
			>{ /* What: Room Wall Div Element. Why: The room surrounds the window. How: This papers the wall and holds the shade that dims it and the glow that warms it. */ }


				<div
					ref={ rooDimRef }

					className={ cssModObj.rooDimDiv }
				/>{ /* What: Room Dim Div Element. Why: The lights shine brightest in the dark. How: This shades the wall, brought in by the timeline. */ }

				<div
					ref={ rooGloRef }

					className={ cssModObj.rooGloDiv }
				/>{ /* What: Room Glow Div Element. Why: The lights warm the wall. How: This glows behind the window, brought in by the timeline. */ }


			</div>



			<div
				className={ cssModObj.winBoxDiv }

				aria-label='A snowy street seen through a house window, where a guest in a short bathrobe and a hat with ear flaps empties an old RV into a storm drain, a drink in hand'
				role='img'
			>{ /* What: Window Box Div Element. Why: The window is the card's picture. How: This stacks the view, the snow, and the frame, described for screen readers. */ }


				<svg
					className={ cssModObj.outSceSvg }

					viewBox='0 0 1000 740'
				>{ /* What: Outside Scene SVG Element. Why: The whole joke is outside. How: This draws the street, the camper, the guest, and the hose, from back to front. */ }


					<ShaLisCom shaRecArr={ STR_SHA_ARR } />{ /* What: Shape List Component. Why: The street is the backdrop. How: This paints its shapes. */ }



					<ShaLisCom shaRecArr={ RVE_SHA_ARR } />{ /* What: Shape List Component. Why: The camper is parked at the right. How: This paints its shapes. */ }



					<ShaLisCom shaRecArr={ DRA_SHA_ARR } />{ /* What: Shape List Component. Why: The drain is in front, on the left. How: This paints its shapes. */ }



					<g transform='translate( 548 590 )'>{ /* What: Guest Group Element. Why: The guest stands between the camper and the drain. How: This places the drawing by the point between their feet. */ }


						<ShaLisCom shaRecArr={ GUE_SHA_ARR } />{ /* What: Shape List Component. Why: The guest faces the house. How: This paints its shapes. */ }



						<g ref={ driArmRef }>{ /* What: Drink Arm Group Element. Why: The drink is lifted on its own. How: The timeline turns this from the shoulder. */ }


							<ShaLisCom shaRecArr={ DRI_ARM_ARR } />{ /* What: Shape List Component. Why: The arm holds a drink. How: This paints its shapes. */ }


						</g>


					</g>



					<path
						className={ cssModObj.hosBasPat }

						d={ HOS_PAT_STR }
					/>{ /* What: Hose Base Path Element. Why: The hose runs from the camper to the drain. How: This draws it in orange, in front of the guest's legs. */ }

					<path
						ref={ hosBulRef }

						className={ cssModObj.hosBulPat }

						d={ HOS_PAT_STR }
						pathLength={ 100 }
					/>{ /* What: Hose Bulge Path Element. Why: The tank is emptying. How: This draws one short bulge, its length counted in hundredths of the hose so GSAP can run it from end to end. */ }

					<path
						className={ cssModObj.hosRidPat }

						d={ HOS_PAT_STR }
					/>{ /* What: Hose Ridge Path Element. Why: The hose is ribbed. How: This draws close ridges along it. */ }

					<g transform='translate( 548 590 )'>{ /* What: Hose Arm Group Element. Why: The hand wraps around the hose. How: This draws the arm over it, placed like the guest. */ }


						<ShaLisCom shaRecArr={ HOS_ARM_ARR } />{ /* What: Shape List Component. Why: The arm steadies the hose. How: This paints its shapes. */ }


					</g>


				</svg>



				<div
					ref={ snoFalRef }

					className={ cssModObj.snoFalDiv }
				/>{ /* What: Snow Fall Div Element. Why: It's snowing outside. How: This covers the glass, where the snowfall script adds its flakes. */ }



				<svg
					className={ cssModObj.winFraSvg }

					viewBox='0 0 1000 740'
				>{ /* What: Window Frame SVG Element. Why: The street is seen from inside. How: This draws the frame, the curtains, and the lights over the view. */ }


					<ShaLisCom shaRecArr={ FRA_SHA_ARR } />{ /* What: Shape List Component. Why: The window has a frame and curtains. How: This paints its shapes. */ }



					<path
						className={ cssModObj.ligCorPat }

						d={ COR_PAT_STR }
					/>{ /* What: Light Cord Path Element. Why: The lights are strung on a cord. How: This draws it up one side, across, and down the other. */ }

					{ BUL_REC_ARR.map( ( bulRecObj, bulIndNum ) => ( // What: Bulb Loop. Why: The string holds many lights. How: This renders each at its spot.


						<g
							key={ bulIndNum }

							transform={ `translate( ${ bulRecObj.xcoNum } ${ bulRecObj.ycoNum } )` }
						>{ /* What: Bulb Place Group Element. Why: Each light hangs from its own spot on the cord. How: This moves it there. */ }


							<path
								style={{ fill : `color-mix( in srgb, var( ${ bulRecObj.colStr } ) 45%, var( --vac-dar-col ) )` }} // Vacation Dark Color = #23262B

								d={ BUL_PAT_STR }
							/>{ /* What: Dark Bulb Path Element. Why: An unlit bulb still shows its color. How: This fills the glass with the color, darkened. */ }



							<g
								className={ cssModObj.bulLitGro }

								data-element-name-hook='bulLitGro'
							>{ /* What: Bulb Lit Group Element. Why: The light goes on and off. How: The timeline finds this by its hook and fades it over the dark bulb. */ }


								<circle
									style={{
										fill    : `var( ${ bulRecObj.colStr } )`,
										opacity : 'var( --cdn-pow-004-rec )' // Core-Design-Number to the Power of 4 Reciprocal ~= 0.325
									}}

									cx='0'
									cy='20'
									r='30'
								/>{ /* What: Bulb Halo Circle Element. Why: A lit bulb glows. How: This spreads its color around it. */ }

								<path
									style={{ fill : `var( ${ bulRecObj.colStr } )` }}

									d={ BUL_PAT_STR }
								/>{ /* What: Lit Bulb Path Element. Why: A lit bulb is bright. How: This fills the glass with its full color. */ }

								<ellipse
									style={{
										fill    : 'var( --vac-whi-col )',    // Vacation White Color = #FFFFFF
										opacity : 'var( --cdn-pow-001-rec )' // Core-Design-Number to the Power of 1 Reciprocal ~= 0.755
									}}

									cx='-3'
									cy='16'
									rx='3'
									ry='7'
								/>{ /* What: Bulb Shine Ellipse Element. Why: The glass catches its own light. How: This paints a white gleam on it. */ }


							</g>



							<path
								className={ cssModObj.bulSocPat }

								d='M -6 -4 H 6 V 8 H -6 Z'
							/>{ /* What: Bulb Socket Path Element. Why: The bulb screws into the cord. How: This draws its socket. */ }


						</g>


					))}


				</svg>


			</div>



			<div
				ref={ bubZonRef }

				className={ cssModObj.bubZonDiv }

				aria-hidden='true'
			>{ /* What: Bubble Zone Div Element. Why: The bubbles are placed around the window. How: This holds all four, hidden from screen readers, which get the lines from the list below. */ }


				{ linTexArr.map( ( linTexStr, linIndNum ) => ( // What: Bubble Loop. Why: Each line has its own bubble. How: This renders all four, each shown in turn by the timeline.


					<div
						key={ linIndNum }

						className={` ${ cssModObj.linBubDiv }   ${ BUB_CLA_ARR[ linIndNum ] } `}
					>{ linTexStr }</div> // What: Line Bubble Div Element. Why: Someone is speaking. How: This shows the line in a round bubble, its modifier placing it and aiming its pointer at whoever says it.


				))}


			</div>



			<h1
				ref={ greTitRef }

				className={ cssModObj.greTitHea }
			>Merry Christmas Vacation{ namParStr ? `, ${ namParStr }` : '' }!</h1>{ /* What: Greeting Title Heading Element. Why: The greeting is the page's h1, made out to its recipient. How: This holds the words the timeline lights up, adding the recipient's name when the link carries one. */ }



			{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


				<p
					ref={ senLinRef }

					className={ cssModObj.senLinPar }
				>From { froParStr }</p> // What: Sender Line Paragraph Element. Why: The card is signed by its sender. How: This shows the line in the bottom right corner, or under the window on an upright screen.


			) }



			<ul className={ cssModObj.scrReaUno }>{ /* What: Screen Reader List Element. Why: The bubbles come and go too fast for a screen reader. How: This holds the same lines, hidden from view. */ }


				{ linTexArr.map( ( linTexStr ) => <li key={ linTexStr }>{ linTexStr }</li> ) /* What: Screen Reader Line Loop. Why: Each line is read whole. How: This lists all four in order. */ }


			</ul>


		</div>


	);


}

// #endregion VacCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( useGSAP ); // What: Plugin Registration Call. Why: GSAP's React hook has to be registered before the timeline uses it. How: This registers it once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { VacCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


