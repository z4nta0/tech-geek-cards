


// #region Imports

import cssModObj from './up-past-midnight-card.module.css'; // What: CSS Module Object. Why: The card's room, bubbles, and lettering are styled in its own module. How: This maps each class name in up-past-midnight-card.module.css to its scoped name.


import { BLO_CUR_ARR     } from './owl-drawing.ts';           // What: Blower Curl Array. Why: The party horn waits rolled up. How: These draw its coil.
import { BLO_MOU_ARR     } from './owl-drawing.ts';           // What: Blower Mouthpiece Array. Why: The owl holds the horn in his beak. How: This draws its mouthpiece.
import { BLO_STR_ARR     } from './owl-drawing.ts';           // What: Blower Strip Array. Why: At midnight the horn unrolls. How: These draw its strip.
import { BUR_SHA_ARR     } from './owl-drawing.ts';           // What: Burst Shapes Array. Why: Fireworks go off at midnight. How: These are the bursts.
import { cdnPowFun       } from '../../utils/rhythm.ts';      // What: Core-Design-Number Power Function. Why: The nods, hops, and tilts sit on the scale as powers of the core design number. How: This returns that power.
import { CLO_CAS_ARR     } from './owl-drawing.ts';           // What: Clock Case Array. Why: A grandfather clock counts down to midnight. How: These draw its case and dial.
import { CLO_HOU_ARR     } from './owl-drawing.ts';           // What: Clock Hour Array. Why: The hour hand creeps up to twelve. How: This draws it.
import { CLO_MIN_ARR     } from './owl-drawing.ts';           // What: Clock Minute Array. Why: The minute hand counts down the last minutes. How: This draws it.
import { CLO_PEN_ARR     } from './owl-drawing.ts';           // What: Clock Pendulum Array. Why: The clock ticks on. How: These draw its pendulum.
import { COU_BAC_ARR     } from './owl-drawing.ts';           // What: Couch Back Array. Why: The owl sits on a couch. How: These draw the rug and the couch behind him.
import { COU_FRO_ARR     } from './owl-drawing.ts';           // What: Couch Front Array. Why: The owl sinks into the seat. How: These draw the seat and arms in front of him.
import { durSecFun       } from '../../utils/rhythm.ts';      // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { FAC_FRO_ARR     } from './owl-drawing.ts';           // What: Face Front Array. Why: The brow and beak sit over the eyes. How: These draw them.
import { FEA_SHA_ARR     } from './owl-drawing.ts';           // What: Feather Shapes Array. Why: Feathers fly when the owl jumps. How: These are the loose feathers.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';      // What: GSAP Easing Function. Why: The timeline uses the site's easing tokens. How: This registers a token's curve with GSAP and returns its name.
import { gsap            } from 'gsap';                       // What: GSAP. Why: The whole card plays from one timeline. How: This builds it and registers the plugins.
import { HAT_SHA_ARR     } from './owl-drawing.ts';           // What: Hat Shapes Array. Why: The owl wears a party hat. How: These draw it.
import { HEA_SHA_ARR     } from './owl-drawing.ts';           // What: Head Shapes Array. Why: The owl nods off. How: These draw his head.
import { LID_SHA_ARR     } from './owl-drawing.ts';           // What: Lid Shapes Array. Why: The owl's eyes grow heavy. How: These draw his lids.
import { newYeaFun       } from '../../utils/date.ts';        // What: New Year Function. Why: The card names the year it's sent for, every year. How: This works out that year from the visitor's clock.
import { OWL_BOD_ARR     } from './owl-drawing.ts';           // What: Owl Body Array. Why: The owl sits deep in the couch. How: These draw his body and wings.
import { OWL_TOE_ARR     } from './owl-drawing.ts';           // What: Owl Toe Array. Why: The owl's toes grip the seat. How: These draw them.
import { PUP_SHA_ARR     } from './owl-drawing.ts';           // What: Pupil Shapes Array. Why: The owl's eyes dart when he wakes. How: These draw his pupils.
import { reaSecFun       } from '../../ui/speech-bubbles.ts'; // What: Reading Seconds Function. Why: A long line has to stay up longer than a short one. How: This allows a duration step per word.
import { redMotFun       } from '../../utils/motion.ts';      // What: Reduced Motion Function. Why: A visitor who asked for less motion should see the finished card at once. How: This is true when they did.
import { ShaLisCom       } from '../../ui/shape-list.tsx';    // What: Shape List Component. Why: The scene is drawn as flat shapes. How: This paints a list of them.
import { SplitText       } from 'gsap/SplitText';             // What: Split Text. Why: The greeting lands one letter at a time. How: This GSAP plugin wraps each letter so it can animate on its own.
import { useGSAP         } from '@gsap/react';                // What: Use GSAP Hook. Why: The timeline has to be undone when the card leaves. How: This runs it after render and reverts it on unmount.
import { useRef          } from 'react';                      // What: Use Reference Hook. Why: The timeline moves real elements. How: This holds each one.
import { useSearchParams } from 'react-router';               // What: Use Search Parameters Hook. Why: A shared link can carry names. How: This reads the address's query.
import { WIN_FRA_ARR     } from './owl-drawing.ts';           // What: Window Frame Array. Why: The room has a window. How: These draw its frame and sill.
import { WIN_VIE_ARR     } from './owl-drawing.ts';           // What: Window View Array. Why: The window looks out on the city. How: These draw the skyline and stars.


import type { CSSProperties } from 'react'; // What: CSS Properties. Why: Each bubble's spot is handed to its style as custom properties. How: This types that object.
import type { JSX           } from 'react'; // What: JSX. Why: Components declare what they return. How: This types it.

// #endregion Imports



/**
 * up-past-midnight-card.tsx = Up Past Midnight Card
 *
 * @summary
 * A New Year card about an owl of the site's own, in a party hat on his
 * couch, who means to stay up until midnight. He says so, nods off, jolts
 * awake, rests his eyes, and asks if it's midnight yet, his lines coming one
 * at a time in speech bubbles while a grandfather clock creeps toward
 * twelve. He's fast asleep when it strikes: fireworks burst in the window,
 * he leaps up, and his party horn unrolls with the new year printed on it.
 * The year comes from the visitor's own clock, so the card works every
 * year. The drawing's shapes live in owl-drawing.ts, and the card's styles
 * and fonts in its own module.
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

// #region LIN_REC_ARR

/**
 * LIN_REC_ARR = Line Record Array
 *
 * @summary
 * The owl's lines, in the order he says them. Every row is one line:
 *
 *  - `acrNum` (Number): How far across the bubbles' room it sits, as the
 *    share of the free width on its left, 0 to 1.
 *
 *  - `dowNum` (Number): How far down the bubbles' room it sits, as the share
 *    of the free height above it, 0 to 1.
 *
 *  - `linStr` (String): What he says, as the bubble shows it.
 *
 *  - `steStr` (String): The duration step its reading time allows per word.
 *    A short line needs a slower step, or it would go by too fast.
 *
 *  - `tilNum` (Number): The bubble's turn in degrees, negative to the left.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const LIN_REC_ARR = [ // What: Line Record Array. Why: The bubbles, their hidden copy, and their timing all read the same lines. How: These are the five, in order.


	{ acrNum : 0.1,  dowNum : 0.2,  linStr : 'This year I’m staying up till midnight. Easy.', steStr : 'p02', tilNum : -2 }, // What: Boast Row. Why: He's sure of himself. How: This opens the card, high on the left.
	{ acrNum : 0.3,  dowNum : 0.1,  linStr : 'I’m awake! Totally awake!',                     steStr : 'p03', tilNum : 3  }, // What: Awake Row. Why: He jolts out of his first doze. How: This sits high, a little farther in.
	{ acrNum : 0.05, dowNum : 0.35, linStr : 'Just resting my eyes…',                         steStr : 'p04', tilNum : -3 }, // What: Resting Row. Why: He isn't fooling anyone. How: This sits lower, close to him.
	{ acrNum : 0.25, dowNum : 0.15, linStr : 'Is it midnight yet?',                           steStr : 'p03', tilNum : 2  }, // What: Midnight Row. Why: It almost is. How: This sits high, a little farther in.
	{ acrNum : 0.15, dowNum : 0.25, linStr : 'Whooo! I made it!',                             steStr : 'p03', tilNum : -2 }  // What: Made It Row. Why: Technically, he did. How: This ends the lines, close to him.


];

// #endregion LIN_REC_ARR

// #endregion Constants



// #region Helpers

// #region ovaPoiFun

/**
 * ovaPoiFun = Oval Point Function
 *
 * @summary
 * The outline every bubble shares, a smooth oval in a box 200 by 100 that
 * stretches to each bubble's size, with one of its points drawn out into a
 * pointer toward the owl.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param poiTipNum - Pointer Tip Number: Which of the oval's 48 points
 *                    becomes the pointer's tip, counted clockwise from the
 *                    right.
 * @param tipPoiStr - Tip Point String: Where the pointer's tip sits in the
 *                    box, as a polygon reads a point.
 *
 * @returns The outline's points, as an SVG polygon reads them.
 *
 * @example
 * ```ts
 * ovaPoiFun(12, '96,126') // => '198.0,50.0 197.6,56.4 ...'
 * ```
 *
*/

const ovaPoiFun = ( poiTipNum : number, tipPoiStr : string ) : string => Array.from( Array( 48 ).keys(), ( poiIndNum ) => ( poiIndNum === poiTipNum ? tipPoiStr : `${ ( 100 + 98 * Math.cos( poiIndNum / 48 * Math.PI * 2 ) ).toFixed( 1 ) },${ ( 50 + 48 * Math.sin( poiIndNum / 48 * Math.PI * 2 ) ).toFixed( 1 ) }` ) ).join( ' ' ); // What: Oval Point Function. Why: The outline is worked out once, when the card's code loads. How: This walks around the box's middle, putting the pointer's tip in place of one point.

// #endregion ovaPoiFun



const DOW_POI_STR = ovaPoiFun( 12, '96,126' ); // What: Down Points String. Why: On an upright screen the owl sits below the bubbles. How: This draws the outline with its pointer at the bottom.
const LEF_POI_STR = ovaPoiFun( 21, '-16,96' ); // What: Left Points String. Why: On a wide screen the owl sits left of the bubbles. How: This draws the outline with its pointer at the lower left.

// #endregion Helpers



// #region Components

// #region OwlCarCom

/**
 * OwlCarCom = Owl Card Component
 *
 * @summary
 * The Up Past Midnight card: the room's wall and floor, the window, the
 * grandfather clock, the owl on his couch, his bubbles, and the greeting,
 * stacked from back to front. Its one GSAP timeline is built in useGSAP when
 * the card opens, so leaving the card or replaying it reverts every tween.
 * The greeting adds the recipient's name when the link carries ?name=, and
 * the sign-off shows only when it carries ?from=. The bubbles are hidden
 * from screen readers, which read the same lines from a hidden copy
 * instead, whole and whenever they like.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's room, owl, bubbles, and lettering.
 *
 * @example
 * ```tsx
 * OwlCarCom() // => <OwlCarCom />
 * ```
 *
*/

function OwlCarCom () : JSX.Element {


	const bubZonRef = useRef< HTMLDivElement >( null );       // What: Bubble Zone Reference. Why: The bubbles come and go in turn. How: This holds the box they're all in.
	const burGroRef = useRef< SVGGElement >( null );          // What: Burst Group Reference. Why: The fireworks go off one by one. How: This holds the bursts.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const cloDraRef = useRef< SVGSVGElement >( null );        // What: Clock Drawing Reference. Why: The clock shakes as it strikes twelve. How: This holds the whole clock.
	const curGroRef = useRef< SVGGElement >( null );          // What: Curl Group Reference. Why: The horn's coil vanishes as it unrolls. How: This holds the coil.
	const feaGroRef = useRef< SVGGElement >( null );          // What: Feather Group Reference. Why: Feathers fly when the owl jumps. How: This holds them.
	const flaDivRef = useRef< HTMLDivElement >( null );       // What: Flash Div Reference. Why: The first firework lights up the room. How: This holds the flash.
	const greTitRef = useRef< HTMLHeadingElement >( null );   // What: Greeting Title Reference. Why: The greeting lands at the end. How: This holds the heading SplitText splits.
	const hatGroRef = useRef< SVGGElement >( null );          // What: Hat Group Reference. Why: The owl's hat flies up when he jumps. How: This holds it.
	const heaGroRef = useRef< SVGGElement >( null );          // What: Head Group Reference. Why: The owl nods as he drifts off. How: This holds his whole head.
	const houHanRef = useRef< SVGGElement >( null );          // What: Hour Hand Reference. Why: The hour hand reaches twelve. How: This holds it.
	const lidGroRef = useRef< SVGGElement >( null );          // What: Lid Group Reference. Why: The owl's eyes close and open. How: This holds both lids.
	const minHanRef = useRef< SVGGElement >( null );          // What: Minute Hand Reference. Why: The minute hand counts down. How: This holds it.
	const owlBodRef = useRef< SVGGElement >( null );          // What: Owl Body Reference. Why: The owl leaps at midnight. How: This holds his body and wings.
	const owlTopRef = useRef< SVGGElement >( null );          // What: Owl Top Reference. Why: The owl leaps at midnight, his feet and head with him. How: This holds the pieces drawn in front of the seat.
	const penGroRef = useRef< SVGGElement >( null );          // What: Pendulum Group Reference. Why: The clock's pendulum swings. How: This holds it.
	const pupGroRef = useRef< SVGGElement >( null );          // What: Pupil Group Reference. Why: The owl's eyes dart when he wakes. How: This holds both pupils.
	const senLinRef = useRef< HTMLParagraphElement >( null ); // What: Sender Line Reference. Why: The sign-off comes last. How: This holds it, or nothing without a sender.
	const snoGroRef = useRef< SVGGElement >( null );          // What: Snore Group Reference. Why: Z's float up while he sleeps. How: This holds them.
	const strGroRef = useRef< SVGGElement >( null );          // What: Strip Group Reference. Why: The horn unrolls at midnight. How: This holds its strip and the year on it.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.
	const yeaValNum = newYeaFun();             // What: Year Value Number. Why: The horn names the year the card is sent for. How: This reads it from the visitor's clock.



	// #region Owl Timeline

	/**
	 * up-past-midnight-card.tsx = Owl Timeline
	 *
	 * @summary
	 * The card's one timeline, its time kept in a running second as each
	 * step is added: the owl boasts, drifts off with Z's rising, jolts awake,
	 * rests his eyes, and asks if it's midnight yet, the clock's minute hand
	 * stepping up a minute with each. He sleeps through the last minute; at
	 * twelve the clock shakes, the room flashes, fireworks burst in the
	 * window, and he leaps up, his hat flying and feathers with it. Then his
	 * horn unrolls with the year, he says he made it, the greeting drops in
	 * a letter at a time, and the "From" sign-off rises in. Beside the
	 * timeline, the pendulum swings for as long as the card is open, and the
	 * fireworks keep going once midnight has struck. Under reduced motion the
	 * timeline jumps straight to its end, and neither starts.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Owl Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const bouEasStr = gsaEasFun( 'bou' );                                                                           // What: Bounce Easing String. Why: The greeting's letters bounce as they land. How: This registers the bounce token and keeps its GSAP name.
		const bubDivArr = Array.from( bubZonRef.current!.querySelectorAll( '[data-element-name-hook~="linBubDiv"]' ) ); // What: Bubble Div Array. Why: Each bubble has its own moment. How: This lists them in the lines' order, each inside the box that places and tilts it. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const burPatArr = Array.from( burGroRef.current!.children );                                                    // What: Burst Path Array. Why: Each firework goes off by itself. How: This lists them in drawing order. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const decEasStr = gsaEasFun( 'dec' );                                                                           // What: Decelerate Easing String. Why: Arrivals slow as they land. How: This registers the decelerate token and keeps its GSAP name.
		const fadSecNum = durSecFun( 'p04' );                                                                           // What: Fade Seconds Number. Why: The bubbles and the sign-off move at one pace. How: This is the Base Plus 4 step they take. // Duration Animation Base Plus 4 ~= 486.1ms
		const feaPatArr = Array.from( feaGroRef.current!.children );                                                    // What: Feather Path Array. Why: Each feather flies its own way. How: This lists them in drawing order. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const inoEasStr = gsaEasFun( 'ino' );                                                                           // What: In-Out Easing String. Why: The nods and lids ease at both ends. How: This registers the in-out token and keeps its GSAP name.
		const oveEasStr = gsaEasFun( 'ove' );                                                                           // What: Overshoot Easing String. Why: The bubbles, the ticks, and the horn spring into place. How: This registers the overshoot token and keeps its GSAP name.
		const snoTexArr = Array.from( snoGroRef.current!.children );                                                    // What: Snore Text Array. Why: The Z's rise one after another. How: This lists them, largest first. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const timLinObj = gsap.timeline();                                                                              // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words, chars' } );                             // What: Title Split Object. Why: The greeting lands one letter at a time. How: This wraps its words and letters, labeling the heading with its full text.

		let curSecNum = durSecFun( 'p06' ); // What: Current Seconds Number. Why: Each step follows the one before it. How: This is where the next one goes, opening a Base Plus 6 step in. // Duration Animation Base Plus 6 ~= 853.0ms



		const sayLinFun = ( linIndNum : number ) : void => { // What: Say Line Function. Why: Every line comes and goes the same way, one at a time. How: This pops the line's bubble up, holds it for its reading time, fades it out, and moves the running second past it.


			timLinObj.fromTo( bubDivArr[ linIndNum ], { autoAlpha : 0, scale : cdnPowFun( -1 ) }, { autoAlpha : 1, duration : fadSecNum, ease : oveEasStr, scale : 1 }, curSecNum ); // What: Bubble Arrive Step. Why: A new line pops up. How: This fades it in, growing from about three quarters of its size. // Core-Design-Number to the Power of -1 ~= 0.755

			curSecNum += fadSecNum + reaSecFun( LIN_REC_ARR[ linIndNum ].linStr, LIN_REC_ARR[ linIndNum ].steStr ); // What: Reading Update. Why: The line stays up until it's read. How: This adds its fade and its reading time, at the line's own pace.

			timLinObj.to( bubDivArr[ linIndNum ], { autoAlpha : 0, duration : fadSecNum, ease : gsaEasFun( 'acc' ) }, curSecNum ); // What: Bubble Leave Step. Why: He says one thing at a time. How: This fades it out, speeding up as it goes.

			curSecNum += fadSecNum; // What: Leaving Update. Why: The next step waits for the bubble to go. How: This adds its fade.


		};



		const ticMinFun = ( minValNum : number, atSecNum : number ) : void => { // What: Tick Minute Function. Why: The clock counts down a minute at a time. How: This springs the minute hand six degrees a minute and the hour hand half a degree, to the given minute before midnight.


			timLinObj.to( minHanRef.current, { duration : durSecFun( 'm01' ), ease : oveEasStr, rotation : minValNum * -6, svgOrigin : '80 95' }, atSecNum );   // What: Minute Tick Step. Why: The minute hand jumps to its next mark. How: This turns it to its place. // Duration Animation Base Minus 1 ~= 119.2ms
			timLinObj.to( houHanRef.current, { duration : durSecFun( 'm01' ), ease : oveEasStr, rotation : minValNum * -0.5, svgOrigin : '80 95' }, atSecNum ); // What: Hour Tick Step. Why: The hour hand creeps up with it. How: This turns it a twelfth as far. // Duration Animation Base Minus 1 ~= 119.2ms


		};



		const snoOwlFun = ( atSecNum : number, risSteStr : string, gapSteStr : string ) : number => { // What: Snore Owl Function. Why: Z's float up while he sleeps, slower the deeper he sleeps. How: This sends the three Z's up and off one after another, each rising for the first step given and following the one before it by the second, and returns how long the round takes.


			const gapSecNum = durSecFun( gapSteStr ); // What: Gap Seconds Number. Why: The Z's rise one after another. How: This is how far each follows the one before it.
			const risSecNum = durSecFun( risSteStr ); // What: Rise Seconds Number. Why: A Z drifts up and fades. How: This is how long each takes.



			snoTexArr.forEach( ( snoTexEle, snoIndNum ) => timLinObj.fromTo( snoTexEle, { autoAlpha : 0, x : 0, y : 0 }, { duration : risSecNum, ease : 'none', immediateRender : false, keyframes : { autoAlpha : [ 0, 1, 1, 0 ], x : [ 0, 18, 34, 44 ], y : [ 0, -30, -62, -94 ] } }, atSecNum + snoIndNum * gapSecNum ) ); // What: Z Rise Step. Why: Each Z drifts up and away. How: This fades each in and out as it rises and leans right, each one a gap behind the one before.



			return risSecNum + gapSecNum * 2; // What: Snore Seconds Return. Why: He wakes once the last Z has gone. How: This is the third Z's start plus its rise.


		};



		const dozOwlFun = ( atSecNum : number, nodAngNum : number, halSteStr : string, fulSteStr : string ) : number => { // What: Doze Owl Function. Why: The owl drifts off the same way each time, at his own pace. How: This lowers his lids halfway over the first step given, then all the way over the second, as his head tips forward by the angle given, and returns how long that takes.


			const fulSecNum = durSecFun( fulSteStr ); // What: Full Seconds Number. Why: His eyes then shut. How: This is how long that takes.
			const halSecNum = durSecFun( halSteStr ); // What: Half Seconds Number. Why: His eyes grow heavy first. How: This is how long that takes.



			timLinObj.to( lidGroRef.current, { duration : halSecNum, ease : inoEasStr, y : 40 }, atSecNum );                                                 // What: Heavy Lid Step. Why: His eyes grow heavy. How: This lowers his lids halfway.
			timLinObj.to( heaGroRef.current, { duration : halSecNum, ease : inoEasStr, rotation : nodAngNum / 2, svgOrigin : '0 -300' }, atSecNum );         // What: Droop Step. Why: His head starts to tip. How: This turns it halfway forward from his neck.
			timLinObj.to( lidGroRef.current, { duration : fulSecNum, ease : inoEasStr, y : 78 }, atSecNum + halSecNum );                                     // What: Closed Lid Step. Why: He's out. How: This lowers his lids over his eyes.
			timLinObj.to( heaGroRef.current, { duration : fulSecNum, ease : inoEasStr, rotation : nodAngNum, svgOrigin : '0 -300' }, atSecNum + halSecNum ); // What: Nod Step. Why: His head drops. How: This turns it the rest of the way.



			return halSecNum + fulSecNum; // What: Doze Seconds Return. Why: The snoring starts once he's asleep. How: This is the two steps' length.


		};



		const staOwlFun = ( atSecNum : number ) : void => { // What: Startle Owl Function. Why: The owl jolts awake the same way each time. How: This snaps his head up, his lids open, his pupils darting and his hat wobbling.


			timLinObj.to( heaGroRef.current, { duration : durSecFun( 'm01' ), ease : oveEasStr, rotation : 0, svgOrigin : '0 -300' }, atSecNum );                                                                     // What: Head Snap Step. Why: He's awake. How: This turns his head back upright. // Duration Animation Base Minus 1 ~= 119.2ms
			timLinObj.to( lidGroRef.current, { duration : durSecFun( 'm02' ), ease : 'none', y : 0 }, atSecNum );                                                                                                     // What: Eyes Open Step. Why: Wide awake. How: This pulls his lids back up at once. // Duration Animation Base Minus 2 ~= 89.9ms
			timLinObj.fromTo( pupGroRef.current, { x : 0 }, { duration : durSecFun( 'p04' ), ease : 'none', immediateRender : false, keyframes : { x : [ 0, cdnPowFun( 7 ) * -1, cdnPowFun( 7 ), 0 ] } }, atSecNum ); // What: Dart Step. Why: He checks whether anyone saw. How: This sends his pupils about 7 units left, right, and back. // Duration Animation Base Plus 4 ~= 486.1ms, Core-Design-Number to the Power of 7 ~= 7.159
			timLinObj.fromTo( hatGroRef.current, { rotation : 0 }, { duration : durSecFun( 'p05' ), ease : 'none', immediateRender : false, keyframes : { easeEach : inoEasStr, rotation : [ 0, cdnPowFun( 9 ) * -1, cdnPowFun( 6 ), 0 ] }, svgOrigin : '0 -466' }, atSecNum ); // What: Hat Wobble Step. Why: The hat nearly falls off. How: This rocks it about 13 degrees one way, 5 the other, and back. // Duration Animation Base Plus 5 ~= 643.9ms, Core-Design-Number to the Power of 9 ~= 12.566, Core-Design-Number to the Power of 6 ~= 5.405


		};



		timLinObj.set( minHanRef.current, { rotation : -30, svgOrigin : '80 95' }, 0 );      // What: Minute Start Set. Why: The card opens at five to midnight. How: This turns the minute hand back to the eleven.
		timLinObj.set( houHanRef.current, { rotation : -2.5, svgOrigin : '80 95' }, 0 );     // What: Hour Start Set. Why: The hour hand sits just short of twelve. How: This turns it back a twelfth of the minute hand's turn.
		timLinObj.set( strGroRef.current, { scaleX : 0, svgOrigin : '42 -346' }, 0 );        // What: Strip Start Set. Why: The horn starts rolled up. How: This folds its strip back into the mouthpiece.
		timLinObj.set( [ ...burPatArr, ...feaPatArr, ...snoTexArr ], { autoAlpha : 0 }, 0 ); // What: Hidden Start Set. Why: The fireworks, the loose feathers, and the Z's wait for their moments. How: This hides each one before the first paint, since a hidden parent would keep them hidden.



		sayLinFun( 0 ); // What: Boast Call. Why: He's staying up this year. How: This says the first line.

		ticMinFun( 4, curSecNum ); // What: Four To Call. Why: Time passes. How: This moves the clock to four minutes to midnight.

		curSecNum += dozOwlFun( curSecNum, cdnPowFun( 9 ), 'p06', 'p04' ); // What: First Doze Call. Why: He's out within a minute. How: This drifts him off quickly, his head tipping about 13 degrees. // Core-Design-Number to the Power of 9 ~= 12.566, Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 4 ~= 486.1ms
		curSecNum += snoOwlFun( curSecNum, 'p06', 'p02' );                 // What: First Snore Call. Why: He snores, briefly. How: This sends a quick round of Z's up, so the doze lasts about 2.75 seconds. // Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 2 ~= 277.0ms

		staOwlFun( curSecNum );    // What: First Startle Call. Why: He catches himself. How: This jolts him awake.
		ticMinFun( 3, curSecNum ); // What: Three To Call. Why: Time passes. How: This moves the clock to three minutes to midnight.

		sayLinFun( 1 ); // What: Awake Call. Why: He insists he's fine. How: This says the second line.

		ticMinFun( 2, curSecNum ); // What: Two To Call. Why: Time passes. How: This moves the clock to two minutes to midnight.

		dozOwlFun( curSecNum, cdnPowFun( 9 ), 'p08', 'p06' ); // What: Second Doze Call. Why: He rests his eyes as he says so. How: This drifts him off slowly while the next line shows. // Core-Design-Number to the Power of 9 ~= 12.566, Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 6 ~= 853.0ms

		sayLinFun( 2 ); // What: Resting Call. Why: He's only resting his eyes. How: This says the third line.

		curSecNum += snoOwlFun( curSecNum, 'p09', 'p03' ); // What: Second Snore Call. Why: He's out again. How: This sends a slow round of Z's up. // Duration Animation Base Plus 9 ~= 1,983.0ms, Duration Animation Base Plus 3 ~= 366.9ms

		staOwlFun( curSecNum );    // What: Second Startle Call. Why: He catches himself again. How: This jolts him awake.
		ticMinFun( 1, curSecNum ); // What: One To Call. Why: Time passes. How: This moves the clock to one minute to midnight.

		sayLinFun( 3 ); // What: Midnight Call. Why: He's checking. How: This says the fourth line.

		curSecNum += dozOwlFun( curSecNum, cdnPowFun( 11 ), 'p06', 'p04' ); // What: Last Doze Call. Why: He doesn't make it. How: This drifts him off quickly, his head dropping about 22 degrees. // Core-Design-Number to the Power of 11 ~= 22.053, Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 4 ~= 486.1ms
		curSecNum += snoOwlFun( curSecNum, 'p07', 'p05' );                  // What: Last Snore Call. Why: He's sound asleep. How: This sends a slow, spaced round of Z's up, so the sleep lasts about 3.75 seconds. // Duration Animation Base Plus 7 ~= 1,130.0ms, Duration Animation Base Plus 5 ~= 643.9ms



		// #region Midnight

		/**
		 * up-past-midnight-card.tsx = Midnight
		 *
		 * @summary
		 * The clock reaches twelve and shakes as it strikes; a Base Plus 3
		 * step later the first fireworks go off, the room flashes once, and
		 * the owl leaps up, wide awake, his hat flying up and landing crooked
		 * and four feathers flying off. Then his horn's coil vanishes as its
		 * strip springs out with the year on it.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		const midSecNum = curSecNum;                      // What: Midnight Seconds Number. Why: Everything at midnight is timed from the stroke. How: This is the second the clock reaches twelve.
		const booSecNum = midSecNum + durSecFun( 'p03' ); // What: Boom Seconds Number. Why: The fireworks follow the stroke. How: This is a Base Plus 3 step after it. // Duration Animation Base Plus 3 ~= 366.9ms
		const bloSecNum = booSecNum + durSecFun( 'p07' ); // What: Blow Seconds Number. Why: He blows his horn once he's landed. How: This is a Base Plus 7 step after the boom. // Duration Animation Base Plus 7 ~= 1,130.0ms

		ticMinFun( 0, midSecNum ); // What: Midnight Tick Call. Why: It's midnight. How: This moves both hands to twelve.

		timLinObj.fromTo( cloDraRef.current, { rotation : 0 }, { duration : durSecFun( 'p05' ), ease : 'none', immediateRender : false, keyframes : { easeEach : inoEasStr, rotation : [ 0, cdnPowFun( 2 ), cdnPowFun( 2 ) * -1, cdnPowFun( 1 ), 0 ] }, transformOrigin : '50% 100%' }, midSecNum ); // What: Clock Shake Step. Why: The clock strikes twelve. How: This rocks it on its base about 2 degrees each way and settles it. // Duration Animation Base Plus 5 ~= 643.9ms, Core-Design-Number to the Power of 2 ~= 1.755, Core-Design-Number to the Power of 1 ~= 1.325

		timLinObj.fromTo( flaDivRef.current, { autoAlpha : 0 }, { duration : durSecFun( 'p06' ), ease : 'none', immediateRender : false, keyframes : { autoAlpha : [ 0, cdnPowFun( -2 ), 0 ] } }, booSecNum ); // What: Flash Step. Why: The first fireworks light up the room. How: This flashes it once, to a little over half bright, and lets it fade. // Duration Animation Base Plus 6 ~= 853.0ms, Core-Design-Number to the Power of -2 ~= 0.570

		timLinObj.fromTo( burPatArr, { autoAlpha : 1, scale : cdnPowFun( -6 ), transformOrigin : '50% 50%' }, { duration : durSecFun( 'p08' ), ease : 'none', keyframes : { autoAlpha : [ 1, 1, 0 ], easeEach : decEasStr, scale : [ cdnPowFun( -6 ), 1, cdnPowFun( 1 ) ] }, stagger : durSecFun( 'p01' ) }, booSecNum ); // What: First Volley Step. Why: The city celebrates. How: This bursts each firework from a fifth of its size, one after another, then lets it spread and fade. // Duration Animation Base Plus 8 ~= 1,497.0ms, Core-Design-Number to the Power of -6 ~= 0.185, Core-Design-Number to the Power of 1 ~= 1.325, Duration Animation Base Plus 1 ~= 209.1ms

		timLinObj.fromTo( [ owlBodRef.current, owlTopRef.current ], { y : 0 }, { duration : durSecFun( 'p05' ), ease : 'none', immediateRender : false, keyframes : { easeEach : decEasStr, y : [ 0, cdnPowFun( 13 ) * -1, 0 ] } }, booSecNum );                                                                                        // What: Leap Step. Why: The noise wakes him with a start. How: This throws him about 39 units up and drops him back on the seat. // Duration Animation Base Plus 5 ~= 643.9ms, Core-Design-Number to the Power of 13 ~= 38.690
		timLinObj.to( heaGroRef.current, { duration : durSecFun( 'm01' ), ease : oveEasStr, rotation : 0, svgOrigin : '0 -300' }, booSecNum ); // What: Head Up Step. Why: He's wide awake. How: This snaps his head upright. // Duration Animation Base Minus 1 ~= 119.2ms
		timLinObj.to( lidGroRef.current, { duration : durSecFun( 'm02' ), ease : 'none', y : 0 }, booSecNum ); // What: Lids Up Step. Why: His eyes fly open. How: This pulls his lids back up at once. // Duration Animation Base Minus 2 ~= 89.9ms
		timLinObj.fromTo( hatGroRef.current, { rotation : 0, y : 0 }, { duration : durSecFun( 'p07' ), ease : 'none', immediateRender : false, keyframes : { easeEach : decEasStr, rotation : [ 0, cdnPowFun( 11 ) * -1, cdnPowFun( 9 ) ], y : [ 0, cdnPowFun( 15 ) * -1, cdnPowFun( 4 ) * -1 ] }, svgOrigin : '0 -466' }, booSecNum ); // What: Hat Fly Step. Why: His hat goes flying. How: This throws it about 68 units up, turning it, and lands it crooked about 13 degrees the other way. // Duration Animation Base Plus 7 ~= 1,130.0ms, Core-Design-Number to the Power of 11 ~= 22.053, Core-Design-Number to the Power of 9 ~= 12.566, Core-Design-Number to the Power of 15 ~= 67.908, Core-Design-Number to the Power of 4 ~= 3.080

		timLinObj.fromTo( feaPatArr, { autoAlpha : 1, rotation : 0, x : 0, y : 0 }, { autoAlpha : 0, duration : durSecFun( 'p08' ), ease : decEasStr, rotation : ( feaIndNum : number ) => ( feaIndNum % 2 === 0 ? -1 : 1 ) * 120, transformOrigin : '50% 50%', x : ( feaIndNum : number ) => ( feaIndNum % 2 === 0 ? -1 : 1 ) * 90, y : ( feaIndNum : number ) => ( feaIndNum < 2 ? -70 : 30 ) }, booSecNum ); // What: Feather Fly Step. Why: He loses a few feathers in the fright. How: This sends each one off to its side, turning, the top two upward and the low two out, and fades them away. // Duration Animation Base Plus 8 ~= 1,497.0ms

		timLinObj.to( curGroRef.current, { duration : durSecFun( 'p02' ), ease : gsaEasFun( 'acc' ), scale : 0, svgOrigin : '44 -346' }, bloSecNum );            // What: Curl Vanish Step. Why: The horn unrolls. How: This shrinks its coil into the mouthpiece. // Duration Animation Base Plus 2 ~= 277.0ms
		timLinObj.to( strGroRef.current, { duration : durSecFun( 'p05' ), ease : oveEasStr, scaleX : 1, svgOrigin : '42 -346' }, bloSecNum );                    // What: Strip Unroll Step. Why: The year appears on the horn. How: This springs the strip out from the mouthpiece. // Duration Animation Base Plus 5 ~= 643.9ms
		timLinObj.to( heaGroRef.current, { duration : durSecFun( 'p05' ), ease : inoEasStr, rotation : cdnPowFun( 6 ) * -1, svgOrigin : '0 -300' }, bloSecNum ); // What: Toot Tilt Step. Why: He blows with gusto. How: This tips his head about 5 degrees back. // Duration Animation Base Plus 5 ~= 643.9ms, Core-Design-Number to the Power of 6 ~= 5.405

		curSecNum = bloSecNum + durSecFun( 'p07' ); // What: Horn Update. Why: His last line follows the horn. How: This moves the running second a Base Plus 7 step past the blow. // Duration Animation Base Plus 7 ~= 1,130.0ms

		// #endregion Midnight



		sayLinFun( 4 ); // What: Made It Call. Why: He made it, technically. How: This says the last line.

		timLinObj.fromTo( titSplObj.chars, { autoAlpha : 0, rotation : ( chaIndNum : number ) => cdnPowFun( 9 ) * ( chaIndNum % 2 === 0 ? -1 : 1 ), yPercent : cdnPowFun( 16 ) * -1 }, { autoAlpha : 1, duration : durSecFun( 'p05' ), ease : bouEasStr, rotation : 0, stagger : durSecFun( 'm03' ), yPercent : 0 }, curSecNum ); // What: Greeting Drop Step. Why: The greeting lands like confetti. How: Once the last bubble has gone, each letter drops from above its place, turned one way or the other, and bounces straight, one just after another. // Core-Design-Number to the Power of 9 ~= 12.566, Core-Design-Number to the Power of 16 ~= 89.953, Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Minus 3 ~= 67.9ms



		if ( senLinRef.current ) timLinObj.fromTo( senLinRef.current, { autoAlpha : 0, yPercent : 50 }, { autoAlpha : 1, duration : fadSecNum, ease : decEasStr, yPercent : 0 } ); // What: Sender Line Step. Why: The card is signed once it's made out, when the link carries a sender. How: This fades the line in as it rises half its height.



		if ( redMotFun() ) { // What: Reduced Motion Check. Why: A visitor who asked for less motion should see the finished card at once, with nothing looping. How: This jumps the timeline to its end and stops there.


			timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: The finished card is the greeting beside the owl and his horn. How: This moves the timeline to its end.



			return; // What: Reduced Motion Return. Why: The pendulum and the fireworks never end. How: This leaves before either is started.


		}



		gsap.fromTo( penGroRef.current, { rotation : cdnPowFun( 5 ) * -1, svgOrigin : '80 190' }, { duration : durSecFun( 'p07' ), ease : inoEasStr, repeat : -1, rotation : cdnPowFun( 5 ), svgOrigin : '80 190', yoyo : true } ); // What: Pendulum Tween. Why: The clock ticks on all night. How: This swings the pendulum about 4 degrees each way from its pivot, a Base Plus 7 step a swing, forever, the pivot named at both ends so the swing starts from it. // Core-Design-Number to the Power of 5 ~= 4.080, Duration Animation Base Plus 7 ~= 1,130.0ms



		const firLooObj = gsap.timeline( { paused : true, repeat : -1 } ); // What: Fireworks Loop Object. Why: The city keeps celebrating after midnight. How: This holds a round of bursts that plays over and over once the first volley is done.


		burPatArr.forEach( ( burPatEle, burIndNum ) => firLooObj.fromTo( burPatEle, { autoAlpha : 1, scale : cdnPowFun( -6 ), transformOrigin : '50% 50%' }, { duration : durSecFun( 'p08' ), ease : 'none', keyframes : { autoAlpha : [ 1, 1, 0 ], easeEach : decEasStr, scale : [ cdnPowFun( -6 ), 1, cdnPowFun( 1 ) ] } }, [ 0, 1.4, 0.6, 2.2, 3 ][ burIndNum ] * durSecFun( 'p07' ) ) ); // What: Loop Burst Step. Why: The fireworks go off at uneven times. How: This bursts each one once a round, at its own share of the round's length. // Duration Animation Base Plus 8 ~= 1,497.0ms, Core-Design-Number to the Power of -6 ~= 0.185, Core-Design-Number to the Power of 1 ~= 1.325, Duration Animation Base Plus 7 ~= 1,130.0ms

		timLinObj.call( () => { if ( !redMotFun() ) firLooObj.play(); }, [], booSecNum + durSecFun( 'p09' ) ); // What: Fireworks Start Call. Why: The bursts carry on after the first volley. How: Once it has faded, this plays the loop, unless the visitor asked for less motion. // Duration Animation Base Plus 9 ~= 1,983.0ms


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Owl Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.owlCarDiv }
		>{ /* What: Owl Card Div Element. Why: The card fills the screen with the owl's living room. How: This measures the screen and sets the colors its parts share. */ }


			<div className={ cssModObj.owlRooDiv }>{ /* What: Owl Room Div Element. Why: Everything is sized from the owl's height. How: This works out those sizes, paints the wall and floor, and stacks the scene, the bubbles, and the lettering. */ }


				<svg
					className={ cssModObj.winDraSvg }

					viewBox='-12 0 324 256'

					aria-hidden='true'
				>{ /* What: Window Drawing SVG Element. Why: The city waits for midnight outside. How: This draws the night sky, the skyline, the fireworks, and the frame over them. */ }


					<clipPath id='owlWinCli'>{ /* What: Owl Window Clippath Element. Why: The fireworks shouldn't spill over the wall. How: This limits the view to the window's opening. */ }


						<rect
							height='226'
							width='276'
							x='12'
							y='12'
						/>{ /* What: Clip Opening Rect Element. Why: The opening is a plain rectangle. How: This reaches just under the frame on every side. */ }


					</clipPath>



					<g clipPath='url(#owlWinCli)'>{ /* What: Window View Group Element. Why: The sky, the city, and the fireworks are seen through the window. How: This clips them to its opening. */ }


						<rect
							className={ cssModObj.winSkyRec }

							height='240'
							width='300'
						/>{ /* What: Window Sky Rect Element. Why: It's night. How: This fills the opening behind the city. */ }



						<g ref={ burGroRef }>{ /* What: Burst Group Element. Why: The fireworks wait for midnight. How: This holds the bursts, each hidden until the timeline sets it off. */ }


							<ShaLisCom shaRecArr={ BUR_SHA_ARR } />{ /* What: Shape List Component. Why: The bursts are drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<ShaLisCom shaRecArr={ WIN_VIE_ARR } />{ /* What: Shape List Component. Why: The city stands in front of the fireworks. How: This paints its shapes. */ }


					</g>



					<ShaLisCom shaRecArr={ WIN_FRA_ARR } />{ /* What: Shape List Component. Why: The frame covers the view's edges. How: This paints its shapes. */ }


				</svg>



				<svg
					ref={ cloDraRef }

					className={ cssModObj.cloDraSvg }

					viewBox='0 -12 160 532'

					aria-hidden='true'
				>{ /* What: Clock Drawing SVG Element. Why: A grandfather clock counts down to midnight. How: This stands it on the floor, its pendulum and hands free to move. */ }


					<ShaLisCom shaRecArr={ CLO_CAS_ARR } />{ /* What: Shape List Component. Why: The clock's case and dial are drawn in flat shapes. How: This paints its shapes. */ }



					<clipPath id='owlPenCli'>{ /* What: Owl Pendulum Clippath Element. Why: The pendulum is only seen through the glass. How: This limits it to the glass. */ }


						<rect
							height='222'
							width='72'
							x='44'
							y='214'
						/>{ /* What: Clip Glass Rect Element. Why: The glass is a plain rectangle. How: This matches it. */ }


					</clipPath>



					<g clipPath='url(#owlPenCli)'>{ /* What: Pendulum View Group Element. Why: The pendulum swings behind the glass. How: This clips it to the glass. */ }


						<g ref={ penGroRef }>{ /* What: Pendulum Group Element. Why: The pendulum swings. How: A tween rocks this from its pivot. */ }


							<ShaLisCom shaRecArr={ CLO_PEN_ARR } />{ /* What: Shape List Component. Why: The pendulum is drawn in flat shapes. How: This paints its shapes. */ }


						</g>


					</g>



					<g ref={ houHanRef }>{ /* What: Hour Hand Group Element. Why: The hour hand creeps to twelve. How: The timeline turns this around the dial's middle. */ }


						<ShaLisCom shaRecArr={ CLO_HOU_ARR } />{ /* What: Shape List Component. Why: The hour hand is drawn in flat shapes. How: This paints its shapes. */ }


					</g>



					<g ref={ minHanRef }>{ /* What: Minute Hand Group Element. Why: The minute hand counts down. How: The timeline turns this around the dial's middle. */ }


						<ShaLisCom shaRecArr={ CLO_MIN_ARR } />{ /* What: Shape List Component. Why: The minute hand is drawn in flat shapes. How: This paints its shapes. */ }


					</g>



					<circle
						className={ cssModObj.cloCapCir }

						cx='80'
						cy='95'
						r='5'
					/>{ /* What: Clock Cap Circle Element. Why: The hands are pinned at the middle. How: This covers where they meet with a brass cap. */ }


				</svg>



				<svg
					className={ cssModObj.owlDraSvg }

					viewBox='-270 -620 540 650'

					aria-label={ `A sleepy owl in a party hat on a couch, blowing a party horn that reads ${ yeaValNum }` }
					role='img'
				>{ /* What: Owl Drawing SVG Element. Why: The owl on his couch is the card's picture. How: This sits him on the floor, described for screen readers with the year his horn shows. */ }


					<ShaLisCom shaRecArr={ COU_BAC_ARR } />{ /* What: Shape List Component. Why: The couch wraps around the owl. How: This paints its shapes. */ }



					<g ref={ owlBodRef }>{ /* What: Owl Body Group Element. Why: The owl leaps at midnight. How: The timeline throws this up and drops it with the pieces in front of the seat. */ }


						<ShaLisCom shaRecArr={ OWL_BOD_ARR } />{ /* What: Shape List Component. Why: The owl's body is drawn in flat shapes. How: This paints its shapes. */ }


					</g>



					<ShaLisCom shaRecArr={ COU_FRO_ARR } />{ /* What: Shape List Component. Why: The seat covers the owl's lower half. How: This paints its shapes. */ }



					<g ref={ owlTopRef }>{ /* What: Owl Top Group Element. Why: The owl's toes and head are in front of the seat, and leap with his body. How: The timeline throws this up with the body group. */ }


						<ShaLisCom shaRecArr={ OWL_TOE_ARR } />{ /* What: Shape List Component. Why: The toes grip the seat. How: This paints its shapes. */ }



						<g ref={ heaGroRef }>{ /* What: Head Group Element. Why: The owl nods off and snaps awake. How: The timeline turns this from his neck. */ }


							<ShaLisCom shaRecArr={ HEA_SHA_ARR } />{ /* What: Shape List Component. Why: The head is drawn in flat shapes. How: This paints its shapes. */ }



							<g ref={ pupGroRef }>{ /* What: Pupil Group Element. Why: The owl's eyes dart. How: The timeline slides this side to side. */ }


								<ShaLisCom shaRecArr={ PUP_SHA_ARR } />{ /* What: Shape List Component. Why: The pupils are drawn in flat shapes. How: This paints its shapes. */ }


							</g>



							<clipPath id='owlEyeCli'>{ /* What: Owl Eye Clippath Element. Why: The lids only cover the eyes. How: This limits them to both eyes. */ }


								<circle
									cx='-46'
									cy='-392'
									r='38'
								/>{ /* What: Near Eye Circle Element. Why: The near lid closes over the near eye. How: This matches the eye. */ }

								<circle
									cx='46'
									cy='-392'
									r='38'
								/>{ /* What: Far Eye Circle Element. Why: The far lid closes over the far eye. How: This matches the eye. */ }


							</clipPath>



							<g clipPath='url(#owlEyeCli)'>{ /* What: Lid View Group Element. Why: The lids show only over the eyes. How: This clips them to the eyes. */ }


								<g ref={ lidGroRef }>{ /* What: Lid Group Element. Why: The owl's eyes close and open. How: The timeline slides this down over the eyes and back up. */ }


									<ShaLisCom shaRecArr={ LID_SHA_ARR } />{ /* What: Shape List Component. Why: The lids are drawn in flat shapes. How: This paints its shapes. */ }


								</g>


							</g>



							<ShaLisCom shaRecArr={ FAC_FRO_ARR } />{ /* What: Shape List Component. Why: The brow and beak sit over the eyes. How: This paints its shapes. */ }



							<ShaLisCom shaRecArr={ BLO_MOU_ARR } />{ /* What: Shape List Component. Why: The horn's mouthpiece sits in his beak. How: This paints its shapes. */ }



							<g ref={ curGroRef }>{ /* What: Curl Group Element. Why: The horn waits rolled up. How: The timeline shrinks this away as the horn unrolls. */ }


								<ShaLisCom shaRecArr={ BLO_CUR_ARR } />{ /* What: Shape List Component. Why: The coil is drawn in flat shapes. How: This paints its shapes. */ }


							</g>



							<g ref={ strGroRef }>{ /* What: Strip Group Element. Why: The horn unrolls at midnight with the year on it. How: The timeline springs this out from the mouthpiece. */ }


								<ShaLisCom shaRecArr={ BLO_STR_ARR } />{ /* What: Shape List Component. Why: The strip is drawn in flat shapes. How: This paints its shapes. */ }

								<text
									className={ cssModObj.yeaNumTex }

									data-preview-hide-layer='' // What: Preview Hide Layer. Why: A preview is a fixed image, and a year printed in it would go out of date each January. How: The preview captures hide this element, so they show the horn blank.

									dominantBaseline='central'
									fontSize='38'
									strokeWidth='7'
									textAnchor='middle'
									x='152'
									y='-345'
								>{ yeaValNum }</text>{ /* What: Year Number Text Element. Why: The horn names the new year. How: This prints the year from the visitor's clock in the strip's middle, left out of the preview images. */ }


							</g>



							<g ref={ hatGroRef }>{ /* What: Hat Group Element. Why: The owl's hat wobbles and flies. How: The timeline rocks and throws this. */ }


								<ShaLisCom shaRecArr={ HAT_SHA_ARR } />{ /* What: Shape List Component. Why: The hat is drawn in flat shapes. How: This paints its shapes. */ }


							</g>



							<g ref={ snoGroRef }>{ /* What: Snore Group Element. Why: Z's float up while he sleeps. How: This holds the three Z's above his far tuft, each hidden until the timeline sends it up. */ }


								<text
									className={ cssModObj.snoLetTex }

									fontSize='48'
									x='132'
									y='-470'
								>Z</text>{ /* What: Snore Letter Text Element. Why: The first Z is the biggest. How: This sets it above his far tuft. */ }

								<text
									className={ cssModObj.snoLetTex }

									fontSize='38'
									x='132'
									y='-470'
								>z</text>{ /* What: Snore Letter Text Element. Why: The second Z is smaller. How: This sets it in the same place, to rise after the first. */ }

								<text
									className={ cssModObj.snoLetTex }

									fontSize='30'
									x='132'
									y='-470'
								>z</text>{ /* What: Snore Letter Text Element. Why: The third Z is smallest. How: This sets it in the same place, to rise last. */ }


							</g>


						</g>


					</g>



					<g ref={ feaGroRef }>{ /* What: Feather Group Element. Why: Feathers fly when the owl jumps. How: This holds them, each hidden until the timeline throws it. */ }


						<ShaLisCom shaRecArr={ FEA_SHA_ARR } />{ /* What: Shape List Component. Why: The feathers are drawn in flat shapes. How: This paints its shapes. */ }


					</g>


				</svg>



				<div
					ref={ bubZonRef }

					className={ cssModObj.bubZonDiv }

					aria-hidden='true'
				>{ /* What: Bubble Zone Div Element. Why: The bubbles stay off the owl's face. How: This holds all five in the room beside or above him, hidden from screen readers, which get the lines from the list below. */ }


					{ LIN_REC_ARR.map( ( linRecObj ) => ( // What: Bubble Loop. Why: Each line has its own bubble. How: This renders all five, each shown in turn by the timeline.


						<div
							key={ linRecObj.linStr }

							className={ cssModObj.bubSpoDiv }
							style={{ '--bub-acr-off' : linRecObj.acrNum, '--bub-dow-off' : linRecObj.dowNum, '--bub-til-ang' : `${ linRecObj.tilNum }deg` } as CSSProperties}
						>{ /* What: Bubble Spot Div Element. Why: The timeline scales the bubble, which would undo a place set on it. How: This sits at the line's spot and tilt and holds it. */ }


							<div
								className={ cssModObj.linBubDiv }

								data-element-name-hook='linBubDiv'
							>{ /* What: Line Bubble Div Element. Why: The owl says a line. How: This holds the outline and the words, found by its hook for the timeline to pop up. */ }


								<svg
									className={ cssModObj.bubEdgSvg }

									preserveAspectRatio='none'
									viewBox='0 0 200 100'
								>{ /* What: Bubble Edge SVG Element. Why: Every line has a different length. How: This stretches the shared outline to the bubble's size, behind its words. */ }


									<polygon
										className={` ${ cssModObj.bubEdgPol }   ${ cssModObj.bubEdgPolLeft } `}

										points={ LEF_POI_STR }
									/>{ /* What: Bubble Edge Polygon Left Element. Why: The owl sits at the left of a wide screen. How: This draws the oval with its pointer at the lower left, shown on a wide screen. */ }

									<polygon
										className={` ${ cssModObj.bubEdgPol }   ${ cssModObj.bubEdgPolDown } `}

										points={ DOW_POI_STR }
									/>{ /* What: Bubble Edge Polygon Down Element. Why: The owl sits under the bubbles on an upright screen. How: This draws the oval with its pointer at the bottom, shown on an upright screen. */ }


								</svg>

								<span className={ cssModObj.bubTexSpa }>{ linRecObj.linStr }</span>{ /* What: Bubble Text Span Element. Why: The words sit in front of the outline. How: This shows the line. */ }


							</div>


						</div>


					))}


				</div>



				<div className={ cssModObj.greWraDiv }>{ /* What: Greeting Wrap Div Element. Why: The greeting ends the card. How: This centers it in the room the bubbles leave. */ }


					<h1
						ref={ greTitRef }

						className={ cssModObj.greTitHea }
					>Happy New Year{ namParStr ? `, ${ namParStr }` : '' }!</h1>{ /* What: Greeting Title Heading Element. Why: The greeting is the page's h1, made out to its recipient. How: This holds the words the timeline drops in, adding the recipient's name when the link carries one. */ }


				</div>



				{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


					<p
						ref={ senLinRef }

						className={ cssModObj.senLinPar }
					>From { froParStr }</p> // What: Sender Line Paragraph Element. Why: The card is signed by its sender. How: This shows the line on the floor in the bottom right corner.


				) }



				<ul className={ cssModObj.scrReaUno }>{ /* What: Screen Reader Unordered List Element. Why: The bubbles come and go too fast for a screen reader. How: This holds the same lines, hidden from view. */ }


					{ LIN_REC_ARR.map( ( linRecObj ) => <li key={ linRecObj.linStr }>{ linRecObj.linStr }</li> ) /* What: Screen Reader Line Loop. Why: Each line is read whole. How: This lists all five in order. */ }


				</ul>



				<div
					ref={ flaDivRef }

					className={ cssModObj.flaOveDiv }

					aria-hidden='true'
				/>{ /* What: Flash Overlay Div Element. Why: The first fireworks light up the room. How: This covers the room, unseen until the timeline flashes it. */ }


			</div>


		</div>


	);


}

// #endregion OwlCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugin and React hook have to be registered before the timeline uses them. How: This registers both once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { OwlCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


