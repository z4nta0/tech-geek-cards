


// #region Imports

import cssModObj from './happy-festivus-card.module.css'; // What: CSS Module Object. Why: The card's room, table, bubbles, and lettering are styled in its own module. How: This maps each class name in happy-festivus-card.module.css to its scoped name.


import { cdnPowFun       } from '../../utils/rhythm.ts'; // What: Core-Design-Number Power Function. Why: The rattle's and steam's distances sit on the scale as powers of the core design number. How: This returns that power.
import { DIS_ITE_ARR     } from './dinner-drawing.ts';   // What: Dish Items Array. Why: The table is laid for dinner. How: These are its dishes, each with its place and shapes.
import { DOO_SHA_ARR     } from './dinner-drawing.ts';   // What: Door Shapes Array. Why: The room has glass doors. How: These draw them.
import { durSecFun       } from '../../utils/rhythm.ts'; // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { gsaEasFun       } from '../../ui/gsap-ease.ts'; // What: GSAP Easing Function. Why: The timeline uses the site's easing tokens. How: This registers a token's curve with GSAP and returns its name.
import { gsap            } from 'gsap';                  // What: GSAP. Why: The whole card plays from one timeline. How: This builds it and registers the plugin.
import { PIC_SHA_ARR     } from './dinner-drawing.ts';   // What: Picture Shapes Array. Why: Two framed leaves hang on the wall. How: These draw them.
import { redMotFun       } from '../../utils/motion.ts'; // What: Reduced Motion Function. Why: A visitor who asked for less motion should see the finished card at once. How: This is true when they did.
import { SCO_SHA_ARR     } from './dinner-drawing.ts';   // What: Sconce Shapes Array. Why: A brass light warms the wall. How: These draw it.
import { STA_SHA_ARR     } from './dinner-drawing.ts';   // What: Stand Shapes Array. Why: The pole stands in a plain metal foot. How: These draw it.
import { useGSAP         } from '@gsap/react';           // What: Use GSAP Hook. Why: The timeline has to be undone when the card leaves. How: This runs it after render and reverts it on unmount.
import { useRef          } from 'react';                 // What: Use Reference Hook. Why: The timeline moves real elements. How: This holds each one.
import { useSearchParams } from 'react-router';          // What: Use Search Parameters Hook. Why: A shared link can carry names. How: This reads the address's query.
import { WIN_SHA_ARR     } from './dinner-drawing.ts';   // What: Window Shapes Array. Why: The room has a curtained window. How: These draw it.


import type { JSX       } from 'react';               // What: JSX. Why: Components declare what they return. How: This types it.
import type { ShaRecTyp } from './dinner-drawing.ts'; // What: Shape Record Type. Why: The shape list takes the drawing's records. How: This types them.

// #endregion Imports



/**
 * happy-festivus-card.tsx = Happy Festivus Card
 *
 * @summary
 * A Festivus card in tribute to Seinfeld's "The Strike": a family dining
 * room with a bare aluminum pole in its corner and a table laid around a
 * sliced meatloaf. Six of the holiday's lines come and go on the wall in
 * round speech bubbles, never more than two at a time, with no one shown
 * saying them. Then the wall pales and the greeting arrives in dark green
 * lettering, signed by its sender. The drawing's shapes live in
 * dinner-drawing.ts, and the card's styles and fonts in its own module.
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

const BUB_CLA_ARR = [ cssModObj.linBubDivFirst, cssModObj.linBubDivSecond, cssModObj.linBubDivThird, cssModObj.linBubDivFourth, cssModObj.linBubDivFifth, cssModObj.linBubDivSixth ]; // What: Bubble Class Array. Why: Each line's bubble appears in a spot of its own. How: These are the spots' modifier classes, in the lines' order.
const WOR_STE_ARR = [ 'p02', 'bas', 'bas', 'p01', 'p01', 'p01' ]; // What: Word Step Array. Why: The two longest lines would leave the wall still too long at the others' pace. How: This is the duration step each line's reading time allows per word, in the lines' order. // Duration Animation Base Plus 2 ~= 277.0ms, Duration Animation Base ~= 157.8ms, Duration Animation Base Plus 1 ~= 209.1ms

// #endregion Constants



// #region Helpers

const linTexFun = ( namParStr : string | null ) : string[] => [ // What: Line Text Function. Why: Two of the lines speak to the recipient by name. How: This returns the six lines in order, with the name in the third and fifth, which speak to whoever's reading when there isn't one.


	'A Festivus for the rest of us!', // What: First Line. Why: It's the holiday's slogan. How: This opens the card.
	'The tradition of Festivus begins with the airing of grievances. I got a lot of problems with you people! And now you’re gonna hear about it!', // What: Second Line. Why: The airing of grievances comes first. How: This rattles the dishes partway through.
	`${ namParStr ? `${ namParStr }, you` : 'You' } couldn’t smooth a silk sheet if you had a hot date with a babe… I lost my train of thought.`,   // What: Third Line. Why: The first grievance is the recipient's. How: This opens with their name, or with "You" without one.
	'And now as Festivus rolls on, we come to the feats of strength…',                                                                              // What: Fourth Line. Why: The feats of strength follow dinner. How: This trails off into the next line.
	`Until you pin me, ${ namParStr ? `${ namParStr }, ` : '' }Festivus is not over!`,                                                              // What: Fifth Line. Why: The recipient is challenged to wrestle. How: This names them, or leaves the name out without one.
	'This is the best Festivus ever!' // What: Sixth Line. Why: It ends well. How: This closes the lines.


];

const reaSecFun = ( linTexStr : string, worSteStr : string ) : number => linTexStr.split( ' ' ).length * durSecFun( worSteStr ); // What: Reading Seconds Function. Why: A long line has to stay up longer than a short one. How: This allows the given duration step for each word.

// #endregion Helpers



// #region Components

type SlcProTyp = { shaRecArr : ShaRecTyp[] }; // What: Shape List Component Props Type. Why: The shape list is told what to paint. How: This names its one prop.

// #region ShaLisCom

/**
 * ShaLisCom = Shape List Component
 *
 * @summary
 * Paints a list of flat shapes, in order, each in its own color token, for
 * the SVG or group it's placed in.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.shaRecArr - Shape Record Array: The shapes to paint, from the
 *                          back to the front.
 *
 * @returns One path per shape.
 *
 * @example
 * ```tsx
 * ShaLisCom({ shaRecArr }) // => <ShaLisCom />
 * ```
 *
*/

function ShaLisCom ( { shaRecArr } : SlcProTyp ) : JSX.Element {


	return (


		<>{ /* What: Shape List Fragment. Why: The shapes belong to whatever SVG or group holds them. How: This adds no element of its own. */ }


			{ shaRecArr.map( ( shaRecObj, shaIndNum ) => ( // What: Shape Loop. Why: A drawing is many shapes. How: This renders each as a path.


				<path
					key={ shaIndNum }

					style={{ fill : `var( ${ shaRecObj.colStr } )` }}

					d={ shaRecObj.patStr }
				/> // What: Shape Path Element. Why: Each shape is one flat color. How: This fills its outline with its color token.


			))}


		</>


	);


}

// #endregion ShaLisCom



// #region FesCarCom

/**
 * FesCarCom = Festivus Card Component
 *
 * @summary
 * The Happy Festivus card: the dining room, the pole, the laid table, the
 * six lines' bubbles, and the greeting, stacked from back to front. Its one
 * GSAP timeline is built in useGSAP when the card opens, so leaving the card
 * or replaying it reverts every tween. The greeting and two of the lines
 * add the recipient's name when the link carries ?name=, and the sign-off
 * shows only when it carries ?from=. The bubbles are hidden from screen
 * readers, which read the same lines from a hidden copy instead, whole and
 * whenever they like.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's room, table, bubbles, and lettering.
 *
 * @example
 * ```tsx
 * FesCarCom() // => <FesCarCom />
 * ```
 *
*/

function FesCarCom () : JSX.Element {


	const bubZonRef = useRef< HTMLDivElement >( null );       // What: Bubble Zone Reference. Why: The bubbles come and go in turn. How: This holds the box they're all in.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const disSvgRef = useRef< SVGSVGElement >( null );        // What: Dishes SVG Reference. Why: The dishes rattle and the meatloaf steams. How: This holds the table's drawing.
	const greTitRef = useRef< HTMLHeadingElement >( null );   // What: Greeting Title Reference. Why: The greeting is uncovered at the end. How: This holds the heading.
	const gliSpaRef = useRef< HTMLSpanElement >( null );      // What: Glint Span Reference. Why: A glint runs down the pole. How: This holds it.
	const rooWasRef = useRef< HTMLDivElement >( null );       // What: Room Wash Reference. Why: The wall pales so the lettering stands out. How: This holds the wash over it.
	const senLinRef = useRef< HTMLParagraphElement >( null ); // What: Sender Line Reference. Why: The sign-off comes last. How: This holds it, or nothing without a sender.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.
	const linTexArr = linTexFun( namParStr );  // What: Line Text Array. Why: The bubbles, their hidden copy, and their timing all read the same lines. How: This is the six lines, made out to the recipient.



	// #region Festivus Timeline

	/**
	 * happy-festivus-card.tsx = Festivus Timeline
	 *
	 * @summary
	 * The card's one timeline: each line's bubble pops up in turn and stays
	 * while the next one is read, so two show at most, the older fading out
	 * as a newer one arrives. The dishes rattle when the problems are aired
	 * and when the wrestling starts. Once the last line has been read, the
	 * wall pales, the greeting is uncovered from left to right, and the
	 * "From" sign-off rises in at the right. Beside the timeline, the meatloaf
	 * steams and a glint runs down the pole for as long as the card is open.
	 * Under reduced motion the timeline jumps straight to its end, and
	 * neither the steam nor the glint starts.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Festivus Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const accEasStr = gsaEasFun( 'acc' );                                                             // What: Accelerate Easing String. Why: A bubble speeds up as it leaves. How: This registers the accelerate token and keeps its GSAP name.
		const bubDivArr = Array.from( bubZonRef.current!.children );                                      // What: Bubble Div Array. Why: Each bubble has its own moment. How: This lists them in the lines' order. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const decEasStr = gsaEasFun( 'dec' );                                                             // What: Decelerate Easing String. Why: The lettering slows as it lands. How: This registers the decelerate token and keeps its GSAP name.
		const disGroArr = disSvgRef.current!.querySelectorAll( '[data-element-name-hook~="disRatGro"]' ); // What: Dish Group Array. Why: The dishes rattle. How: This finds each dish's moving group. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const fadSecNum = durSecFun( 'p04' );                                                             // What: Fade Seconds Number. Why: An old bubble leaves as a new one arrives. How: Both take a Base Plus 4 step. // Duration Animation Base Plus 4 ~= 486.1ms
		const inoEasStr = gsaEasFun( 'ino' );                                                             // What: In-Out Easing String. Why: The glint and the greeting's uncovering ease at both ends. How: This registers the in-out token and keeps its GSAP name.
		const oveEasStr = gsaEasFun( 'ove' );                                                             // What: Overshoot Easing String. Why: A bubble pops up with a little spring. How: This registers the overshoot token and keeps its GSAP name.
		const steGroArr = disSvgRef.current!.querySelectorAll( '[data-element-name-hook~="steWisPat"]' ); // What: Steam Group Array. Why: The meatloaf steams. How: This finds its wisps. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const timLinObj = gsap.timeline();                                                                // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.

		const ratDisFun = ( staSecNum : number ) => timLinObj.fromTo( disGroArr, { x : 0, y : 0 }, { duration : durSecFun( 'm05' ), ease : 'none', repeat : 13, x : ( disIndNum : number ) => cdnPowFun( 3 ) * ( disIndNum % 2 === 0 ? 1 : -1 ), y : cdnPowFun( 4 ) * -1, yoyo : true }, staSecNum ); // What: Rattle Dishes Function. Why: The dishes jump when someone pounds the table. How: From the given second, this shakes each dish a few units up and sideways and back seven times, its neighbors going opposite ways. // Duration Animation Base Minus 5 ~= 38.7ms, Core-Design-Number to the Power of 3 ~= 2.325, Core-Design-Number to the Power of 4 ~= 3.080



		let bubSecNum = durSecFun( 'p06' ); // What: Bubble Seconds Number. Why: Each bubble waits for the one before it to be read. How: This is the next bubble's start, opening a Base Plus 6 step in. // Duration Animation Base Plus 6 ~= 853.0ms


		bubDivArr.forEach( ( bubDivEle, bubIndNum ) => { // What: Bubble Loop. Why: Every line comes and goes the same way. How: This adds each bubble's arrival, and the departure of the one two before it.


			if ( bubIndNum > 1 ) { // What: Older Bubble Check. Why: Only two bubbles show at once. How: This clears the bubble two before this one, then gives it a head start.


				timLinObj.to( bubDivArr[ bubIndNum - 2 ], { autoAlpha : 0, duration : fadSecNum, ease : accEasStr }, bubSecNum ); // What: Bubble Leave Step. Why: The older line makes room. How: This fades it out.

				bubSecNum += durSecFun( 'p03' ); // What: Head Start Update. Why: Two bubbles' words shouldn't show through each other. How: This holds the new one back until the old one is nearly gone. // Duration Animation Base Plus 3 ~= 366.9ms


			}



			timLinObj.fromTo( bubDivEle, { autoAlpha : 0, scale : cdnPowFun( -1 ) }, { autoAlpha : 1, duration : fadSecNum, ease : oveEasStr, scale : 1 }, bubSecNum ); // What: Bubble Arrive Step. Why: A new line pops up. How: This fades it in, growing from about three quarters of its size. // Core-Design-Number to the Power of -1 ~= 0.755



			if ( bubIndNum === 1 ) ratDisFun( bubSecNum + reaSecFun( 'The tradition of Festivus begins with the airing of grievances.', WOR_STE_ARR[ 1 ] ) ); // What: Grievances Rattle Check. Why: The problems are announced with a pounded table. How: This rattles the dishes once the line's first sentence has been read.



			if ( bubIndNum === 4 ) ratDisFun( bubSecNum + fadSecNum ); // What: Wrestling Rattle Check. Why: The feats of strength shake the room. How: This rattles the dishes once the fifth bubble is up.



			bubSecNum += fadSecNum + reaSecFun( linTexArr[ bubIndNum ], WOR_STE_ARR[ bubIndNum ] ); // What: Bubble Start Update. Why: The next line waits until this one is read. How: This adds the bubble's fade and its reading time, at the line's own pace.


		} );



		timLinObj.to( bubDivArr[ 4 ], { autoAlpha : 0, duration : fadSecNum, ease : accEasStr }, bubSecNum - reaSecFun( linTexArr[ 5 ], WOR_STE_ARR[ 5 ] ) / 2 ); // What: Fifth Bubble Leave Step. Why: The last line ends the show alone. How: This fades the fifth bubble out halfway through the sixth's reading time.

		timLinObj.to( bubDivArr[ 5 ], { autoAlpha : 0, duration : fadSecNum, ease : accEasStr }, bubSecNum ); // What: Sixth Bubble Leave Step. Why: The wall clears for the greeting. How: This fades the last bubble out once it's been read.

		timLinObj.fromTo( rooWasRef.current, { autoAlpha : 0 }, { autoAlpha : 1, duration : durSecFun( 'p07' ), ease : inoEasStr }, '<' ); // What: Room Wash Step. Why: Dark green lettering needs a pale wall. How: As the last bubble leaves, this brings the wash over it. // Duration Animation Base Plus 7 ~= 1,130.0ms

		timLinObj.fromTo( greTitRef.current, { clipPath : 'inset( -20% 100% -20% 0% )' }, { clipPath : 'inset( -20% -5% -20% 0% )', duration : durSecFun( 'p08' ), ease : inoEasStr }, `-=${ durSecFun( 'p03' ) }` ); // What: Greeting Uncover Step. Why: The greeting arrives along with its shine. How: This uncovers it from left to right, reaching a little past its box so no edge is cut. Its clip-path moves because the letters stay in place, where a transform would move them. // Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 3 ~= 366.9ms

		timLinObj.fromTo( greTitRef.current, { '--fes-shi-off' : '130%' }, { '--fes-shi-off' : '-30%', duration : durSecFun( 'p08' ), ease : inoEasStr }, '<' ); // What: Greeting Shine Step. Why: A bright band runs along the lettering as it's uncovered. How: This moves the gradient's highlight across the lettering, which a transform can't do inside letters. // Duration Animation Base Plus 8 ~= 1,497.0ms



		if ( senLinRef.current ) timLinObj.fromTo( senLinRef.current, { autoAlpha : 0, yPercent : 50 }, { autoAlpha : 1, duration : fadSecNum, ease : decEasStr, yPercent : 0 } ); // What: Sender Line Step. Why: The card is signed once it's made out, when the link carries a sender. How: This fades the line in as it rises half its height.



		if ( redMotFun() ) { // What: Reduced Motion Check. Why: A visitor who asked for less motion should see the finished card at once, with nothing looping. How: This jumps the timeline to its end and stops there.


			timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: The finished card is the greeting on the paled wall. How: This moves the timeline to its end.



			return; // What: Reduced Motion Return. Why: The steam and the glint never end. How: This leaves before either is made.


		}



		gsap.fromTo( steGroArr, { opacity : 0, y : 0 }, { duration : durSecFun( 'p10' ), ease : 'none', keyframes : { opacity : [ 0, cdnPowFun( -2 ), 0 ], y : [ 0, cdnPowFun( 13 ) * -1 ] }, repeat : -1, stagger : { each : durSecFun( 'p07' ), repeat : -1 } } ); // What: Steam Tween. Why: The meatloaf is hot from the oven. How: Each wisp rises about 39 units as it fades in to about 57% and out again, one after another, forever. // Duration Animation Base Plus 10 ~= 2,627.0ms, Core-Design-Number to the Power of -2 ~= 0.570, Core-Design-Number to the Power of 13 ~= 38.692, Duration Animation Base Plus 7 ~= 1,130.0ms

		gsap.fromTo( gliSpaRef.current, { yPercent : -100 }, { delay : durSecFun( 'p04' ), duration : durSecFun( 'p08' ), ease : inoEasStr, repeat : -1, repeatDelay : durSecFun( 'p11' ), yPercent : 500 } ); // What: Glint Tween. Why: The pole should be easy to spot. How: This slides a glint a fifth of the pole's height down past its foot, again every few seconds. // Duration Animation Base Plus 4 ~= 486.1ms, Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 11 ~= 3,480.0ms


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Festivus Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.fesCarDiv }
		>{ /* What: Festivus Card Div Element. Why: The card fills the screen with the dining room. How: This stacks its wall, pole, words, and table, and sets the colors and sizes they share. */ }


			<div
				className={ cssModObj.rooWalDiv }

				aria-hidden='true'
			>{ /* What: Room Wall Div Element. Why: The room is the dinner's backdrop. How: This holds the window, pictures, light, and doors on papered walls, with the wash that pales them, above a strip of floor. */ }


				<svg
					className={ cssModObj.winDraSvg }

					viewBox='0 0 320 560'
				>{ /* What: Window Drawing SVG Element. Why: The room has a curtained window. How: This draws it left of the middle. */ }


					<ShaLisCom shaRecArr={ WIN_SHA_ARR } />{ /* What: Shape List Component. Why: The window is drawn in flat shapes. How: This paints them. */ }


				</svg>



				<svg
					className={ cssModObj.picDraSvg }

					viewBox='0 0 120 290'
				>{ /* What: Picture Drawing SVG Element. Why: Two framed leaves hang on the wall. How: This draws them between the window and the light. */ }


					<ShaLisCom shaRecArr={ PIC_SHA_ARR } />{ /* What: Shape List Component. Why: The pictures are drawn in flat shapes. How: This paints them. */ }


				</svg>



				<svg
					className={ cssModObj.scoDraSvg }

					viewBox='0 0 100 160'
				>{ /* What: Sconce Drawing SVG Element. Why: A brass light warms the wall. How: This draws it beside the pictures. */ }


					<ShaLisCom shaRecArr={ SCO_SHA_ARR } />{ /* What: Shape List Component. Why: The light is drawn in flat shapes. How: This paints them. */ }


				</svg>



				<svg
					className={ cssModObj.dooDraSvg }

					viewBox='0 0 420 620'
				>{ /* What: Door Drawing SVG Element. Why: The room has white glass doors. How: This draws the pair at the right. */ }


					<ShaLisCom shaRecArr={ DOO_SHA_ARR } />{ /* What: Shape List Component. Why: The doors are drawn in flat shapes. How: This paints them. */ }


				</svg>



				<div
					ref={ rooWasRef }

					className={ cssModObj.rooWasDiv }
				/>{ /* What: Room Wash Div Element. Why: The greeting stands out on a pale wall. How: This pales the wall behind the pole and the lettering, brought in by the timeline. */ }


			</div>



			<div
				className={ cssModObj.polStaDiv }

				aria-hidden='true'
			>{ /* What: Pole Stand Div Element. Why: The bare aluminum pole is the holiday's one decoration. How: This stands it in the room's left corner, in front of the wash so it stays bright. */ }


				<div className={ cssModObj.polBodDiv }>{ /* What: Pole Body Div Element. Why: The pole is a plain metal tube. How: This draws it and clips the glint to it. */ }


					<span
						ref={ gliSpaRef }

						className={ cssModObj.gliPolSpa }
					/>{ /* What: Glint Pole Span Element. Why: The glint draws the eye to the pole. How: This waits above it until the timeline slides it down. */ }


				</div>



				<svg
					className={ cssModObj.staDraSvg }

					viewBox='0 0 160 60'
				>{ /* What: Stand Drawing SVG Element. Why: The pole stands on a plain metal foot. How: This draws it at the pole's base. */ }


					<ShaLisCom shaRecArr={ STA_SHA_ARR } />{ /* What: Shape List Component. Why: The stand is drawn in flat shapes. How: This paints them. */ }


				</svg>


			</div>



			<div
				className={ cssModObj.tabDinDiv }

				aria-label='A dining table laid around a sliced meatloaf on a bed of lettuce, with a bare aluminum pole in the corner of the room'
				role='img'
			>{ /* What: Table Dinner Div Element. Why: The dinner is the card's picture. How: This lays the cloth across the bottom and the dishes on it, described for screen readers. */ }


				<svg
					className={ cssModObj.cloDraSvg }

					preserveAspectRatio='none'
					viewBox='0 0 100 100'
				>{ /* What: Cloth Drawing SVG Element. Why: The table runs the width of any screen. How: This stretches the cloth to fill its box. */ }


					<path
						className={ cssModObj.cloEdgPat }

						d='M 0 62 C 5 44 12 17 26 8 C 40 2 60 2 74 8 C 88 17 95 44 100 62 V 100 H 0 Z'
					/>{ /* What: Cloth Edge Path Element. Why: The cloth's back edge is in shade. How: This shows a darker band behind the cloth's top. */ }

					<path
						className={ cssModObj.cloTopPat }

						d='M 0 66 C 5 48 13 20 27 10.5 C 40 4.5 60 4.5 73 10.5 C 87 20 95 48 100 66 V 100 H 0 Z'
					/>{ /* What: Cloth Top Path Element. Why: The table is covered in a pale blue cloth. How: This draws its top, its back corners rounded away so the floor shows. */ }


				</svg>



				<svg
					ref={ disSvgRef }

					className={ cssModObj.disDraSvg }

					viewBox='0 0 1600 520'
				>{ /* What: Dishes Drawing SVG Element. Why: The table is laid for dinner. How: This draws every dish, centered, the ends running off a narrow screen. */ }


					{ DIS_ITE_ARR.map( ( disIteObj, disIndNum ) => ( // What: Dish Loop. Why: The table holds many dishes. How: This renders each in its place.


						<g
							key={ disIndNum }

							transform={ disIteObj.posStr }
						>{ /* What: Dish Place Group Element. Why: Each dish has its own spot and size. How: This moves and scales it. */ }


							<g data-element-name-hook='disRatGro'>{ /* What: Dish Rattle Group Element. Why: The dish shakes in place. How: The timeline finds this by its hook and moves it, leaving the dish's place alone. */ }


								<ShaLisCom shaRecArr={ disIteObj.shaRecArr } />{ /* What: Shape List Component. Why: The dish is drawn in flat shapes. How: This paints them. */ }


							</g>


						</g>


					))}



					{ [ 'M 700 262 q -22 -26 0 -52 q 22 -26 0 -52', 'M 800 244 q 22 -26 0 -52 q -22 -26 0 -52', 'M 900 262 q -22 -26 0 -52 q 22 -26 0 -52' ].map( ( wisPatStr ) => ( // What: Steam Loop. Why: The meatloaf steams. How: This renders three curling wisps above it.


						<path
							key={ wisPatStr }

							className={ cssModObj.steWisPat }

							data-element-name-hook='steWisPat'

							d={ wisPatStr }
						/> // What: Steam Wisp Path Element. Why: A hot dish gives off steam. How: This draws one soft curl, hidden until GSAP, which finds it by its hook, raises it.


					))}


				</svg>


			</div>



			<div
				ref={ bubZonRef }

				className={ cssModObj.bubZonDiv }

				aria-hidden='true'
			>{ /* What: Bubble Zone Div Element. Why: The bubbles stay on the wall, clear of the pole and the dinner. How: This fills the wall right of the pole, hidden from screen readers, which get the lines from the list below. */ }


				{ linTexArr.map( ( linTexStr, linIndNum ) => ( // What: Bubble Loop. Why: Each line has its own bubble. How: This renders all six, each shown in turn by the timeline.


					<div
						key={ linIndNum }

						className={` ${ cssModObj.linBubDiv }   ${ BUB_CLA_ARR[ linIndNum ] } `}
					>{ linTexStr }</div> // What: Line Bubble Div Element. Why: Someone around the table is speaking. How: This shows the line in a round bubble with no pointer, in the spot its modifier gives it.


				))}


			</div>



			<div className={ cssModObj.greWraDiv }>{ /* What: Greeting Wrap Div Element. Why: The greeting ends the card. How: This centers it on the wall the bubbles have left. */ }


				<h1
					ref={ greTitRef }

					className={ cssModObj.greTitHea }
				>Happy Festivus{ namParStr ? `, ${ namParStr }` : '' }!</h1>{ /* What: Greeting Title Heading Element. Why: The greeting is the page's h1, made out to its recipient. How: This holds the words the timeline uncovers, adding the recipient's name when the link carries one. */ }



			</div>



			{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


				<p
					ref={ senLinRef }

					className={ cssModObj.senLinPar }
				>From { froParStr }</p> // What: Sender Line Paragraph Element. Why: The card is signed by its sender. How: This shows the line in the bottom right corner, or above the table's right side on an upright screen.


			) }



			<ul className={ cssModObj.scrReaUno }>{ /* What: Screen Reader List Element. Why: The bubbles come and go too fast for a screen reader. How: This holds the same lines, hidden from view. */ }


				{ linTexArr.map( ( linTexStr ) => <li key={ linTexStr }>{ linTexStr }</li> ) /* What: Screen Reader Line Loop. Why: Each line is read whole. How: This lists all six in order. */ }


			</ul>


		</div>


	);


}

// #endregion FesCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( useGSAP ); // What: Plugin Registration Call. Why: GSAP's React hook has to be registered before the timeline uses it. How: This registers it once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { FesCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


