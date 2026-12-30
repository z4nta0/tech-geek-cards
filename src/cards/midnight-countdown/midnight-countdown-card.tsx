


// #region Imports

import cssModObj from './midnight-countdown-card.module.css'; // What: CSS Module Object. Why: The card's sky, city, and lettering are styled in its own module. How: This maps each class name in midnight-countdown-card.module.css to its scoped name.


import { BAL_FAC_ARR     } from './city-drawing.ts';        // What: Ball Facet Array. Why: The ball slides down its pole. How: These draw it.
import { BAL_GLI_ARR     } from './city-drawing.ts';        // What: Ball Glint Array. Why: The ball twinkles. How: These draw its sparkles.
import { BAL_RAY_ARR     } from './city-drawing.ts';        // What: Ball Ray Array. Why: The ball lights up as it lands. How: This draws the rays behind it.
import { burRecFun       } from '../../ui/shape-record.ts'; // What: Burst Record Function. Why: Fireworks go off over the city. How: This draws a ring of rays as a shape record.
import { cdnPowFun       } from '../../utils/rhythm.ts';    // What: Core-Design-Number Power Function. Why: The card's scales and tilts sit on the scale as powers of the core design number. How: This returns that power.
import { CLO_FAC_ARR     } from './city-drawing.ts';        // What: Clock Face Array. Why: A big lit clock counts down. How: These draw it.
import { CLO_OFF_ARR     } from './city-drawing.ts';        // What: Clock Off Array. Why: The clock's bulbs go out one by one. How: These draw them unlit.
import { CLO_ONB_ARR     } from './city-drawing.ts';        // What: Clock On-Bulb Array. Why: The clock's bulbs go out one by one. How: These draw them lit.
import { durSecFun       } from '../../utils/rhythm.ts';    // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { FAR_CIT_ARR     } from './city-drawing.ts';        // What: Far City Array. Why: The city goes on into the distance. How: These draw the back row of buildings.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';    // What: GSAP Easing Function. Why: The timeline uses the site's easing tokens. How: This registers a token's curve with GSAP and returns its name.
import { gsap            } from 'gsap';                     // What: GSAP. Why: The whole card plays from one timeline. How: This builds it and registers the plugins.
import { GUE_ARM_ARR     } from './city-drawing.ts';        // What: Guest Arm Array. Why: The guests cheer at midnight. How: These draw their raised arms.
import { GUE_BOD_ARR     } from './city-drawing.ts';        // What: Guest Body Array. Why: Friends watch from the rooftop. How: These draw them.
import { NEA_CIT_ARR     } from './city-drawing.ts';        // What: Near City Array. Why: The nearer rooftops stand in front of the clock. How: These draw the front row of buildings.
import { newYeaFun       } from '../../utils/date.ts';      // What: New Year Function. Why: The sign rolls over to the right year, every year. How: This works out that year from the visitor's clock.
import { redMotFun       } from '../../utils/motion.ts';    // What: Reduced Motion Function. Why: A visitor who asked for less motion should see the finished card at once. How: This is true when they did.
import { ShaLisCom       } from '../../ui/shape-list.tsx';  // What: Shape List Component. Why: The scene is drawn as flat shapes. How: This paints a list of them.
import { SIG_FRA_ARR     } from './city-drawing.ts';        // What: Sign Frame Array. Why: The rooftop sign names the year. How: These draw it around its digits.
import { SplitText       } from 'gsap/SplitText';           // What: Split Text. Why: The greeting lights up one letter at a time. How: This GSAP plugin wraps each letter so it can animate on its own.
import { STA_SHA_ARR     } from './city-drawing.ts';        // What: Star Shapes Array. Why: It's a clear night. How: These draw the stars.
import { staConFun       } from '../../ui/confetti.ts';     // What: Start Confetti Function. Why: Confetti flies at midnight. How: This readies the canvas and returns its burst and stop functions.
import { TOW_BAC_ARR     } from './city-drawing.ts';        // What: Tower Back Array. Why: The pole stands behind the guests. How: These draw it and the strings of lights.
import { TOW_FRO_ARR     } from './city-drawing.ts';        // What: Tower Front Array. Why: The party is on a tower's roof. How: These draw the tower in front of the guests' feet.
import { useGSAP         } from '@gsap/react';              // What: Use GSAP Hook. Why: The timeline has to be undone when the card leaves. How: This runs it after render and reverts it on unmount.
import { useRef          } from 'react';                    // What: Use Reference Hook. Why: The timeline moves real elements. How: This holds each one.
import { useSearchParams } from 'react-router';             // What: Use Search Parameters Hook. Why: A shared link can carry names. How: This reads the address's query.


import type { CSSProperties } from 'react'; // What: CSS Properties. Why: Each firework's spot is handed to its style as custom properties. How: This types that object.
import type { JSX           } from 'react'; // What: JSX. Why: Components declare what they return. How: This types it.

// #endregion Imports



/**
 * midnight-countdown-card.tsx = Midnight Countdown Card
 *
 * @summary
 * A New Year card that counts down the last ten seconds of the year. A
 * glittering ball slides down its pole on a city rooftop while a big lit
 * clock counts from ten, one of its bulbs going out with each number. At
 * midnight the ball lands and lights up, the clock drops out of sight, the
 * rooftop sign's digits roll over to the new year, and the greeting lights
 * up where the clock was, under fireworks and confetti. The year comes from
 * the visitor's own clock, so the card works every year. The drawing's
 * shapes live in city-drawing.ts, and the card's styles and fonts in its
 * own module.
 *
 * Sections:
 *  - Constants
 *  - Components
 *  - Module Init
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const BUR_COU_NUM = 45;                                                                                      // What: Burst Count Number. Why: Confetti flies from the ball and from both sides. How: This is how many pieces each of the three bursts throws.
const CON_TOK_ARR = [ '--mid-pin-col', '--mid-gol-col', '--mid-bab-col', '--mid-tea-col', '--mid-whi-col' ]; // What: Confetti Token Array. Why: The confetti wears the party's colors. How: These are the card's color tokens it picks from.
const COU_TOP_NUM = 10;                                                                                      // What: Count Top Number. Why: The countdown is the last ten seconds. How: The clock starts here and has a bulb for each.
const DIG_HEI_NUM = 68;                                                                                      // What: Digit Height Number. Why: A digit rolls exactly out of its window as the next rolls in. How: This is the window's height, in the tower drawing's units.



/**
 * FIR_REC_ARR = Firework Record Array
 *
 * @summary
 * The fireworks over the city, in the order they first go off. Every row is
 * one:
 *
 *  - `acrNum` (Number): Its middle's distance across the card, as a percent
 *    of the width.
 *
 *  - `dowNum` (Number): Its middle's distance down the card, as a percent of
 *    the height.
 *
 *  - `innStr` (String): The color token of its short inner rays.
 *
 *  - `outStr` (String): The color token of its long outer rays.
 *
 *  - `sizNum` (Number): Its width, as a percent of the screen's shorter
 *    side.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const FIR_REC_ARR = [ // What: Firework Record Array. Why: The city celebrates at midnight. How: These are the six fireworks, each in a spot and a pair of colors of its own.


	{ acrNum : 52, dowNum : 20, innStr : '--mid-gol-col', outStr : '--mid-pin-col', sizNum : 44 }, // What: Middle Firework Row. Why: The first goes off beside the ball. How: This is a large pink one, high in the middle.
	{ acrNum : 88, dowNum : 16, innStr : '--mid-whi-col', outStr : '--mid-gol-col', sizNum : 38 }, // What: Right Firework Row. Why: The fireworks fill the sky. How: This is a gold one, high on the right.
	{ acrNum : 7,  dowNum : 18, innStr : '--mid-pin-col', outStr : '--mid-bab-col', sizNum : 34 }, // What: Left Firework Row. Why: The fireworks fill the sky. How: This is a blue one, high on the left.
	{ acrNum : 72, dowNum : 48, innStr : '--mid-gol-col', outStr : '--mid-tea-col', sizNum : 36 }, // What: Low Right Firework Row. Why: Some burst closer to the roofs. How: This is a green one, right of the middle.
	{ acrNum : 42, dowNum : 50, innStr : '--mid-whi-col', outStr : '--mid-pin-col', sizNum : 26 }, // What: Low Middle Firework Row. Why: Some burst closer to the roofs. How: This is a small pink one, near the middle.
	{ acrNum : 96, dowNum : 44, innStr : '--mid-pin-col', outStr : '--mid-bab-col', sizNum : 28 }  // What: Low Far Right Firework Row. Why: Some burst closer to the roofs. How: This is a small blue one at the right edge.


];

// #endregion Constants



// #region Components

// #region CouCarCom

/**
 * CouCarCom = Countdown Card Component
 *
 * @summary
 * The Midnight Countdown card: the sky and its stars, the far buildings,
 * the fireworks, the clock, the near buildings, the greeting, the tower with
 * its ball, guests, and sign, and the confetti, stacked from back to front.
 * Its one GSAP timeline is built in useGSAP when the card opens, so leaving
 * the card or replaying it reverts every tween. The greeting adds the
 * recipient's name when the link carries ?name=, and the sign-off shows only
 * when it carries ?from=. The scene is hidden from screen readers, which
 * read one hidden line about it instead.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's sky, city, rooftop, and lettering.
 *
 * @example
 * ```tsx
 * CouCarCom() // => <CouCarCom />
 * ```
 *
*/

function CouCarCom () : JSX.Element {


	const balGroRef = useRef< SVGGElement >( null );          // What: Ball Group Reference. Why: The ball slides down its pole. How: This holds the ball, its sparkles, and its rays.
	const bulGroRef = useRef< SVGGElement >( null );          // What: Bulb Group Reference. Why: The clock's bulbs go out one by one. How: This holds the lit ones.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const cloDraRef = useRef< SVGSVGElement >( null );        // What: Clock Drawing Reference. Why: The clock drops out of sight at midnight. How: This holds the whole clock.
	const conCanRef = useRef< HTMLCanvasElement >( null );    // What: Confetti Canvas Reference. Why: The confetti is drawn on it. How: This holds the canvas.
	const digRowRef = useRef< SVGGElement >( null );          // What: Digit Row Reference. Why: The sign's digits roll over. How: This holds the four of them.
	const firZonRef = useRef< HTMLDivElement >( null );       // What: Firework Zone Reference. Why: The fireworks go off one by one. How: This holds the box they're all in.
	const gliGroRef = useRef< SVGGElement >( null );          // What: Glint Group Reference. Why: The ball twinkles. How: This holds its sparkles.
	const greTitRef = useRef< HTMLHeadingElement >( null );   // What: Greeting Title Reference. Why: The greeting lights up at the end. How: This holds the heading SplitText splits.
	const gueGroRef = useRef< SVGGElement >( null );          // What: Guest Group Reference. Why: The guests jump and cheer. How: This holds all four.
	const numGroRef = useRef< SVGGElement >( null );          // What: Number Group Reference. Why: The clock shows one number at a time. How: This holds all ten.
	const rayGroRef = useRef< SVGGElement >( null );          // What: Ray Group Reference. Why: The ball lights up as it lands. How: This holds its rays.
	const senLinRef = useRef< HTMLParagraphElement >( null ); // What: Sender Line Reference. Why: The sign-off comes last. How: This holds it, or nothing without a sender.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.
	const yeaValNum = newYeaFun();             // What: Year Value Number. Why: The sign rolls over to the year the card is sent for. How: This reads it from the visitor's clock.
	const oldYeaStr = String( yeaValNum - 1 ); // What: Old Year String. Why: The sign starts on the year that's ending. How: This is the year before, as text.



	// #region Countdown Timeline

	/**
	 * midnight-countdown-card.tsx = Countdown Timeline
	 *
	 * @summary
	 * The card's one timeline: the ball slides down its pole at a steady pace
	 * while the clock counts from ten, a number and a bulb every Base Plus 7
	 * step, about 1.1 seconds, and the guests hop on the last three. At
	 * midnight the ball lands and its rays spring out, the clock drops behind
	 * the near buildings, the sign's digits roll over, the guests throw up
	 * their arms, confetti bursts, and the fireworks start; then the greeting
	 * lights up a letter at a time and the "From" sign-off rises in. Beside
	 * the timeline, the ball twinkles for as long as the card is open, and
	 * from midnight on the rays turn, the guests keep jumping, and the
	 * fireworks keep going. Under reduced motion the timeline jumps straight
	 * to its end, with the fireworks held open in the sky, and nothing loops.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Countdown Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const armGroArr = Array.from( gueGroRef.current!.querySelectorAll( '[data-element-name-hook~="gueArmGro"]' ) );       // What: Arm Group Array. Why: The guests' arms only go up at midnight. How: This lists each guest's pair. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const bulPatArr = Array.from( bulGroRef.current!.children );                                                          // What: Bulb Path Array. Why: A bulb goes out with each number. How: This lists the lit bulbs, clockwise from the top. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const decEasStr = gsaEasFun( 'dec' );                                                                                 // What: Decelerate Easing String. Why: Arrivals slow as they land. How: This registers the decelerate token and keeps its GSAP name.
		const digGroArr = Array.from( digRowRef.current!.children ).filter( ( digGroEle ) => digGroEle.children.length > 1 ); // What: Digit Group Array. Why: Only the digits that change roll. How: This keeps the ones holding both an old and a new digit. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const firSvgArr = Array.from( firZonRef.current!.children );                                                          // What: Firework SVG Array. Why: Each firework goes off by itself. How: This lists them in their rows' order. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const gliPatArr = Array.from( gliGroRef.current!.children );                                                          // What: Glint Path Array. Why: Each sparkle twinkles by itself. How: This lists the three. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const gueManArr = Array.from( gueGroRef.current!.children );                                                          // What: Guest Member Array. Why: Each guest jumps in their own time. How: This lists the four. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const inoEasStr = gsaEasFun( 'ino' );                                                                                 // What: In-Out Easing String. Why: The sparkles ease at both ends. How: This registers the in-out token and keeps its GSAP name.
		const numTexArr = Array.from( numGroRef.current!.children );                                                          // What: Number Text Array. Why: The clock shows one number at a time. How: This lists them from ten down to one. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const oveEasStr = gsaEasFun( 'ove' );                                                                                 // What: Overshoot Easing String. Why: The numbers, the rays, and the digits spring into place. How: This registers the overshoot token and keeps its GSAP name.
		const secLenNum = durSecFun( 'p07' );                                                                                 // What: Second Length Number. Why: The countdown keeps one steady beat. How: This is a Base Plus 7 step, a little over a real second. // Duration Animation Base Plus 7 ~= 1,130.0ms
		const staSecNum = durSecFun( 'p06' );                                                                                 // What: Start Seconds Number. Why: A visitor needs a moment to take in the scene. How: The countdown starts a Base Plus 6 step in. // Duration Animation Base Plus 6 ~= 853.0ms
		const timLinObj = gsap.timeline();                                                                                    // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words, chars' } );                                   // What: Title Split Object. Why: The greeting lights up one letter at a time. How: This wraps its words and letters, labeling the heading with its full text.

		const midSecNum = staSecNum + secLenNum * COU_TOP_NUM; // What: Midnight Seconds Number. Why: Everything at midnight is timed from the stroke. How: This is the second the count runs out.



		timLinObj.set( [ ...armGroArr, ...firSvgArr, rayGroRef.current, ...numTexArr.slice( 1 ) ], { autoAlpha : 0 }, 0 ); // What: Hidden Start Set. Why: The arms, the fireworks, the rays, and every number but ten wait for their moments. How: This hides each before the first paint.

		timLinObj.fromTo( balGroRef.current, { y : 0 }, { duration : secLenNum * COU_TOP_NUM, ease : 'none', y : 202 }, staSecNum ); // What: Ball Drop Step. Why: The ball marks the last ten seconds. How: This slides it down the pole at a steady pace, reaching the landing as the count runs out.



		numTexArr.forEach( ( numTexEle, numIndNum ) => { // What: Count Loop. Why: The clock counts down one number at a time. How: This springs each number in as the one before it goes, and puts its bulb out as its beat ends.


			const beaSecNum = staSecNum + secLenNum * numIndNum; // What: Beat Seconds Number. Why: Each number has a beat of its own. How: This is the second its beat starts.


			if ( numIndNum > 0 ) timLinObj.set( numTexArr[ numIndNum - 1 ], { autoAlpha : 0 }, beaSecNum ); // What: Last Number Set. Why: The clock shows one number at a time. How: This hides the one before, once there is one.



			timLinObj.fromTo( numTexEle, { autoAlpha : 1, scale : cdnPowFun( 1 ), svgOrigin : '100 100' }, { duration : durSecFun( 'p02' ), ease : oveEasStr, immediateRender : false, scale : 1, svgOrigin : '100 100' }, beaSecNum ); // What: Number Pop Step. Why: Each number lands with a beat. How: This shows it about a third too large and springs it to size, the pivot named at both ends so it stays centered. // Core-Design-Number to the Power of 1 ~= 1.325, Duration Animation Base Plus 2 ~= 277.0ms

			timLinObj.to( bulPatArr[ numIndNum ], { autoAlpha : 0, duration : durSecFun( 'm01' ), ease : 'none' }, beaSecNum + secLenNum - durSecFun( 'm01' ) ); // What: Bulb Out Step. Why: The ring runs down with the count. How: This puts the number's bulb out as its beat ends. // Duration Animation Base Minus 1 ~= 119.2ms


			if ( numIndNum >= COU_TOP_NUM - 3 ) timLinObj.fromTo( gueManArr, { y : 0 }, { duration : durSecFun( 'p03' ), ease : 'none', immediateRender : false, keyframes : { easeEach : decEasStr, y : [ 0, cdnPowFun( 7 ) * -1, 0 ] } }, beaSecNum ); // What: Hop Check. Why: The guests can hardly wait. How: This hops all four about 7 units on each of the last three numbers. // Duration Animation Base Plus 3 ~= 366.9ms, Core-Design-Number to the Power of 7 ~= 7.159


		} );



		// #region Midnight

		/**
		 * midnight-countdown-card.tsx = Midnight
		 *
		 * @summary
		 * The count runs out: the ball's rays spring out, the clock drops
		 * behind the near buildings, the sign's digits roll over from the
		 * last to the first, the guests' arms go up, and the first volley of
		 * fireworks goes off. The greeting's letters appear unlit in the
		 * clock's place, then light up one after another.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		timLinObj.fromTo( rayGroRef.current, { autoAlpha : 1, scale : cdnPowFun( -6 ), svgOrigin : '150 66' }, { duration : durSecFun( 'p05' ), ease : oveEasStr, immediateRender : false, scale : 1, svgOrigin : '150 66' }, midSecNum ); // What: Ray Burst Step. Why: The ball lights up as it lands. How: This springs its rays out from a fifth of their reach, the pivot named at both ends so they stay on the ball. // Core-Design-Number to the Power of -6 ~= 0.185, Duration Animation Base Plus 5 ~= 643.9ms

		timLinObj.to( cloDraRef.current, { duration : durSecFun( 'p05' ), ease : gsaEasFun( 'acc' ), y : () => window.innerHeight }, midSecNum ); // What: Clock Drop Step. Why: The clock's work is done, and the greeting needs its place. How: This drops it a screen's height, behind the near buildings, speeding up as it falls. // Duration Animation Base Plus 5 ~= 643.9ms

		timLinObj.set( cloDraRef.current, { autoAlpha : 0 }, midSecNum + durSecFun( 'p05' ) ); // What: Clock Hide Set. Why: A phone turned upright afterward is taller than the drop, which would bring the clock back into view. How: This hides it once it has dropped. // Duration Animation Base Plus 5 ~= 643.9ms

		timLinObj.to( digGroArr, { duration : durSecFun( 'p07' ), ease : oveEasStr, stagger : { each : durSecFun( 'p02' ), from : 'end' }, y : DIG_HEI_NUM * -1 }, midSecNum ); // What: Digit Roll Step. Why: The year turns over. How: This rolls each changing digit up by a window's height, the last one first. // Duration Animation Base Plus 7 ~= 1,130.0ms, Duration Animation Base Plus 2 ~= 277.0ms

		timLinObj.set( armGroArr, { autoAlpha : 1 }, midSecNum ); // What: Arms Up Set. Why: The guests cheer. How: This shows their raised arms.

		timLinObj.fromTo( firSvgArr, { autoAlpha : 1, scale : cdnPowFun( -6 ) }, { duration : durSecFun( 'p08' ), ease : 'none', immediateRender : false, keyframes : { autoAlpha : [ 1, 1, 0 ], easeEach : decEasStr, scale : [ cdnPowFun( -6 ), 1, cdnPowFun( 1 ) ] }, stagger : durSecFun( 'p03' ) }, midSecNum ); // What: First Volley Step. Why: The city celebrates. How: This bursts each firework from a fifth of its size, one after another, then lets it spread and fade. // Core-Design-Number to the Power of -6 ~= 0.185, Duration Animation Base Plus 8 ~= 1,497.0ms, Core-Design-Number to the Power of 1 ~= 1.325, Duration Animation Base Plus 3 ~= 366.9ms

		const ligSecNum = midSecNum + durSecFun( 'p06' ); // What: Light Seconds Number. Why: The greeting waits for the clock to clear its place. How: This is a Base Plus 6 step after midnight. // Duration Animation Base Plus 6 ~= 853.0ms

		timLinObj.fromTo( titSplObj.chars, { autoAlpha : 0 }, { autoAlpha : cdnPowFun( -5 ), duration : durSecFun( 'p03' ), ease : 'none' }, ligSecNum ); // What: Unlit Greeting Step. Why: A sign shows before it's switched on. How: This fades every letter in to about a quarter of its brightness. // Core-Design-Number to the Power of -5 ~= 0.245, Duration Animation Base Plus 3 ~= 366.9ms

		timLinObj.to( titSplObj.chars, { autoAlpha : 1, duration : durSecFun( 'p01' ), ease : 'none', stagger : durSecFun( 'm02' ) }, ligSecNum + durSecFun( 'p03' ) ); // What: Greeting Light Step. Why: The greeting switches on like a sign's bulbs. How: This brightens each letter, one just after another. // Duration Animation Base Plus 1 ~= 209.1ms, Duration Animation Base Minus 2 ~= 89.9ms, Duration Animation Base Plus 3 ~= 366.9ms

		// #endregion Midnight



		if ( senLinRef.current ) timLinObj.fromTo( senLinRef.current, { autoAlpha : 0, yPercent : 50 }, { autoAlpha : 1, duration : durSecFun( 'p04' ), ease : decEasStr, yPercent : 0 } ); // What: Sender Line Step. Why: The card is signed once it's made out, when the link carries a sender. How: This fades the line in as it rises half its height. // Duration Animation Base Plus 4 ~= 486.1ms



		if ( redMotFun() ) { // What: Reduced Motion Check. Why: A visitor who asked for less motion should see the finished card at once, with nothing looping. How: This jumps the timeline to its end, opens the fireworks, and stops there.


			timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: The finished card is the greeting over the city. How: This moves the timeline to its end.

			gsap.set( firSvgArr, { autoAlpha : cdnPowFun( -2 ), scale : 1 } ); // What: Still Fireworks Set. Why: The volley has faded by the timeline's end, and a still sky would look empty. How: This holds each firework open, at a little over half its brightness so the greeting stands out. // Core-Design-Number to the Power of -2 ~= 0.570



			return; // What: Reduced Motion Return. Why: The twinkles, the jumping, and the fireworks never end, and the confetti never flies. How: This leaves before any of them is started.


		}



		const conSysObj = staConFun( conCanRef.current!, CON_TOK_ARR ); // What: Confetti System Object. Why: Confetti bursts at midnight. How: This readies the canvas and keeps its burst and stop functions. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		const firLooObj = gsap.timeline( { paused : true, repeat : -1 } ); // What: Fireworks Loop Object. Why: The city keeps celebrating after midnight. How: This holds a round of bursts that plays over and over once the first volley is done.


		firSvgArr.forEach( ( firSvgEle, firIndNum ) => firLooObj.fromTo( firSvgEle, { autoAlpha : 1, scale : cdnPowFun( -6 ) }, { duration : durSecFun( 'p08' ), ease : 'none', immediateRender : false, keyframes : { autoAlpha : [ 1, 1, 0 ], easeEach : decEasStr, scale : [ cdnPowFun( -6 ), 1, cdnPowFun( 1 ) ] } }, [ 0, 1.4, 0.6, 3, 2.2, 3.8 ][ firIndNum ] * secLenNum ) ); // What: Loop Burst Step. Why: The fireworks go off at uneven times. How: This bursts each one once a round, at its own number of beats in. // Core-Design-Number to the Power of -6 ~= 0.185, Duration Animation Base Plus 8 ~= 1,497.0ms, Core-Design-Number to the Power of 1 ~= 1.325



		gsap.fromTo( gliPatArr, { rotation : 0, scale : 0, transformOrigin : '50% 50%' }, { duration : durSecFun( 'p07' ), ease : inoEasStr, repeat : -1, rotation : 45, scale : 1, stagger : durSecFun( 'p05' ), yoyo : true } ); // What: Twinkle Tween. Why: The ball glitters all night. How: This grows each sparkle from nothing as it turns, then back, over and over, one after another. // Duration Animation Base Plus 7 ~= 1,130.0ms, Duration Animation Base Plus 5 ~= 643.9ms



		timLinObj.call( () => { // What: Midnight Party Call. Why: Some of the party never ends. How: At midnight, this throws the confetti and starts the guests jumping and the rays turning.


			const balRecObj = balGroRef.current!.getBoundingClientRect(); // What: Ball Rect Object. Why: Confetti flies from the ball. How: This measures where it landed. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: The call runs while the card is mounted.
			const carRecObj = carDivRef.current!.getBoundingClientRect(); // What: Card Rect Object. Why: The confetti is placed on the card's own canvas. How: This measures the card. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: The call runs while the card is mounted.



			conSysObj.burFun( balRecObj.left + balRecObj.width / 2 - carRecObj.left, balRecObj.top + balRecObj.height / 2 - carRecObj.top, BUR_COU_NUM ); // What: Ball Burst Call. Why: The ball sets the party off. How: This throws confetti from its middle.
			conSysObj.burFun( carRecObj.width * 0.6, carRecObj.height * 0.3, BUR_COU_NUM );                                                               // What: Middle Burst Call. Why: The confetti fills the sky. How: This throws more from just right of the card's middle.
			conSysObj.burFun( carRecObj.width * 0.9, carRecObj.height * 0.3, BUR_COU_NUM );                                                               // What: Right Burst Call. Why: The confetti fills the sky. How: This throws more from the right.

			gueManArr.forEach( ( gueManEle, gueIndNum ) => gsap.to( gueManEle, { duration : durSecFun( [ 'p04', 'p05' ][ gueIndNum % 2 ] ), ease : decEasStr, repeat : -1, y : cdnPowFun( 9 ) * -1, yoyo : true } ) ); // What: Jump Loop. Why: The guests keep jumping, not quite in step. How: This bounces each about 13 units up and back, every other one slower. // Duration Animation Base Plus 4 ~= 486.1ms, Duration Animation Base Plus 5 ~= 643.9ms, Core-Design-Number to the Power of 9 ~= 12.566

			gsap.to( rayGroRef.current, { duration : durSecFun( 'p18' ), ease : 'none', repeat : -1, rotation : 360, svgOrigin : '150 66' } ); // What: Ray Turn Tween. Why: The lit ball keeps shining. How: This turns its rays slowly around it, forever. // Duration Animation Base Plus 18 ~= 24,903.0ms


		}, [], midSecNum + durSecFun( 'p05' ) ); // What: Party Position. Why: The rays have to finish springing out before they turn. How: This runs a Base Plus 5 step after midnight. // Duration Animation Base Plus 5 ~= 643.9ms

		timLinObj.call( () => { firLooObj.play(); }, [], midSecNum + durSecFun( 'p03' ) * 5 + durSecFun( 'p08' ) ); // What: Fireworks Start Call. Why: The bursts carry on after the first volley. How: This plays the loop once the last of the volley has faded. // Duration Animation Base Plus 3 ~= 366.9ms, Duration Animation Base Plus 8 ~= 1,497.0ms



		return () => conSysObj.stoFun(); // What: Confetti Stop Return. Why: The confetti's loop must not outlive the card. How: This returns the function that stops it, which GSAP runs as it reverts the rest.


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Countdown Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.couCarDiv }
		>{ /* What: Countdown Card Div Element. Why: The card fills the screen with the city at night. How: This measures the screen and sets the colors its parts share. */ }


			<div className={ cssModObj.nigSkyDiv }>{ /* What: Night Sky Div Element. Why: Everything is sized from the tower's height. How: This works out those sizes, paints the sky, and stacks the city, the rooftop, and the lettering. */ }


				<svg
					className={ cssModObj.staSkySvg }

					preserveAspectRatio='xMidYMin slice'
					viewBox='0 0 1600 900'

					aria-hidden='true'
				>{ /* What: Star Sky SVG Element. Why: It's a clear night. How: This scatters stars over the whole card, cropped to its shape. */ }


					<ShaLisCom shaRecArr={ STA_SHA_ARR } />{ /* What: Shape List Component. Why: The stars are drawn in flat shapes. How: This paints its shapes. */ }


				</svg>



				<svg
					className={ cssModObj.citRowSvg }

					preserveAspectRatio='xMidYMax slice'
					viewBox='0 0 1600 420'

					aria-hidden='true'
				>{ /* What: City Row SVG Element. Why: The city goes on into the distance. How: This stands the far buildings along the card's foot, cropped at the sides to its shape. */ }


					<ShaLisCom shaRecArr={ FAR_CIT_ARR } />{ /* What: Shape List Component. Why: The far buildings are drawn in flat shapes. How: This paints its shapes. */ }


				</svg>



				<div
					ref={ firZonRef }

					className={ cssModObj.firZonDiv }

					aria-hidden='true'
				>{ /* What: Firework Zone Div Element. Why: The fireworks go off behind the nearer roofs. How: This covers the sky and holds all six. */ }


					{ FIR_REC_ARR.map( ( firRecObj ) => ( // What: Firework Loop. Why: Each firework has its own spot, size, and colors. How: This renders all six, each set off by the timeline.


						<svg
							key={ firRecObj.acrNum }

							className={ cssModObj.firBurSvg }
							style={{ '--fir-acr-off' : `${ firRecObj.acrNum }%`, '--fir-bur-wid' : `${ firRecObj.sizNum }cqmin`, '--fir-dow-off' : `${ firRecObj.dowNum }%` } as CSSProperties}

							viewBox='-100 -100 200 200'
						>{ /* What: Firework Burst SVG Element. Why: The city celebrates. How: This centers the burst on its spot, unseen until the timeline sets it off. */ }


							<ShaLisCom shaRecArr={ [ burRecFun( firRecObj.outStr, 0, 0, 98 ), burRecFun( firRecObj.innStr, 0, 0, 52 ) ] } />{ /* What: Shape List Component. Why: A firework bursts in two colors. How: This paints its long rays, then its short ones over them. */ }


						</svg>


					))}


				</div>



				<div
					className={ cssModObj.cloWraDiv }

					aria-hidden='true'
				>{ /* What: Clock Wrap Div Element. Why: The clock counts down where the greeting will be. How: This centers it in the sky beside or above the tower. */ }


					<svg
						ref={ cloDraRef }

						className={ cssModObj.cloDraSvg }

						viewBox='0 0 200 200'
					>{ /* What: Clock Drawing SVG Element. Why: A big lit clock counts down. How: This draws its legs and face, its bulbs, and its numbers. */ }


						<ShaLisCom shaRecArr={ [ ...CLO_FAC_ARR, ...CLO_OFF_ARR ] } />{ /* What: Shape List Component. Why: The clock is drawn in flat shapes. How: This paints its body and its unlit bulbs. */ }



						<g ref={ bulGroRef }>{ /* What: Bulb Group Element. Why: The bulbs go out one by one. How: This holds the lit ones over the unlit ones. */ }


							<ShaLisCom shaRecArr={ CLO_ONB_ARR } />{ /* What: Shape List Component. Why: The bulbs are drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g ref={ numGroRef }>{ /* What: Number Group Element. Why: The clock shows one number at a time. How: This stacks all ten in its middle, each shown in turn by the timeline. */ }


							{ Array.from( Array( COU_TOP_NUM ).keys(), ( numIndNum ) => ( // What: Number Loop. Why: The count runs from ten to one. How: This renders each number, largest first.


								<text
									key={ numIndNum }

									className={ cssModObj.cloNumTex }

									fontSize='92'
									textAnchor='middle'
									x='100'
									y='132'
								>{ COU_TOP_NUM - numIndNum }</text> // What: Clock Number Text Element. Why: The clock counts the last seconds. How: This sets one number in the face's middle.


							))}


						</g>


					</svg>


				</div>



				<svg
					className={ cssModObj.citRowSvg }

					preserveAspectRatio='xMidYMax slice'
					viewBox='0 0 1600 420'

					aria-hidden='true'
				>{ /* What: City Row SVG Element. Why: The clock drops out of sight behind the nearer roofs. How: This stands the near buildings in front of it. */ }


					<ShaLisCom shaRecArr={ NEA_CIT_ARR } />{ /* What: Shape List Component. Why: The near buildings are drawn in flat shapes. How: This paints its shapes. */ }


				</svg>



				<svg
					className={ cssModObj.towDraSvg }

					viewBox='0 0 300 600'

					aria-hidden='true'
				>{ /* What: Tower Drawing SVG Element. Why: The party is on a rooftop. How: This draws the pole, the ball, the guests, the tower, and its sign, from back to front. */ }


					<ShaLisCom shaRecArr={ TOW_BAC_ARR } />{ /* What: Shape List Component. Why: The pole and the lights stand behind the ball. How: This paints its shapes. */ }



					<g ref={ balGroRef }>{ /* What: Ball Group Element. Why: The ball slides down its pole. How: The timeline moves it, its rays and sparkles with it. */ }


						<g ref={ rayGroRef }>{ /* What: Ray Group Element. Why: The ball lights up as it lands. How: This holds its rays, hidden until midnight. */ }


							<ShaLisCom shaRecArr={ BAL_RAY_ARR } />{ /* What: Shape List Component. Why: The rays are drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<ShaLisCom shaRecArr={ BAL_FAC_ARR } />{ /* What: Shape List Component. Why: The ball is drawn in flat shapes. How: This paints its shapes. */ }



						<g ref={ gliGroRef }>{ /* What: Glint Group Element. Why: The ball twinkles. How: This holds its sparkles, each grown and shrunk in turn. */ }


							<ShaLisCom shaRecArr={ BAL_GLI_ARR } />{ /* What: Shape List Component. Why: The sparkles are drawn in flat shapes. How: This paints its shapes. */ }


						</g>


					</g>



					<g ref={ gueGroRef }>{ /* What: Guest Group Element. Why: Friends watch from the rooftop. How: This holds all four, each free to jump. */ }


						{ GUE_BOD_ARR.map( ( gueBodArr, gueIndNum ) => ( // What: Guest Loop. Why: Each guest jumps by themselves. How: This renders each with their arms.


							<g key={ gueIndNum }>{ /* What: Guest Member Group Element. Why: A guest's arms move with them. How: This holds the arms behind the body. */ }


								<g data-element-name-hook='gueArmGro'>{ /* What: Guest Arm Group Element. Why: The arms only go up at midnight. How: This is found by its hook for the timeline to show. */ }


									<ShaLisCom shaRecArr={ GUE_ARM_ARR[ gueIndNum ] } />{ /* What: Shape List Component. Why: The arms are drawn in flat shapes. How: This paints its shapes. */ }


								</g>



								<ShaLisCom shaRecArr={ gueBodArr } />{ /* What: Shape List Component. Why: The guest is drawn in flat shapes. How: This paints its shapes. */ }


							</g>


						))}


					</g>



					<ShaLisCom shaRecArr={ TOW_FRO_ARR } />{ /* What: Shape List Component. Why: The roof's edge hides the guests' feet. How: This paints its shapes. */ }



					<g data-preview-hide-layer=''>{ /* What: Year Sign Group Element. Why: The card's preview images are fixed, so a year in them would go out of date. How: This holds the whole sign, which the preview scripts hide. */ }


						<ShaLisCom shaRecArr={ SIG_FRA_ARR } />{ /* What: Shape List Component. Why: The sign is drawn in flat shapes. How: This paints its shapes. */ }



						<clipPath id='midDigCli'>{ /* What: Midnight Digit Clippath Element. Why: A digit is only seen through its window. How: This limits the digits to the windows' height. */ }


							<rect
								height={ DIG_HEI_NUM }
								width='188'
								x='56'
								y='380'
							/>{ /* What: Clip Window Rect Element. Why: The four windows sit in one row. How: This covers all of them. */ }


						</clipPath>



						<g clipPath='url(#midDigCli)'>{ /* What: Digit Window Group Element. Why: The digits roll in and out of sight. How: This clips them to their windows. */ }


							<g ref={ digRowRef }>{ /* What: Digit Row Group Element. Why: Each digit rolls by itself. How: This holds the four of them. */ }


								{ Array.from( String( yeaValNum ), ( newDigStr, digIndNum ) => ( // What: Digit Loop. Why: The year has four digits. How: This renders each place's new digit, under the old one when the two differ.


									<g key={ digIndNum }>{ /* What: Digit Group Element. Why: A changing digit rolls up a window's height. How: This holds the old digit in its window and the new one below it, or just the one that stays. */ }


										{ newDigStr !== oldYeaStr[ digIndNum ] && ( // What: Old Digit Check. Why: A digit that stays the same doesn't roll. How: This renders the old digit only when it changes.


											<text
												className={ cssModObj.digNumTex }

												fontSize='58'
												textAnchor='middle'
												x={ 78 + digIndNum * 48 }
												y='434'
											>{ oldYeaStr[ digIndNum ] }</text> // What: Old Digit Text Element. Why: The sign starts on the year that's ending. How: This sets the digit in its window.


										) }



										<text
											className={ cssModObj.digNumTex }

											fontSize='58'
											textAnchor='middle'
											x={ 78 + digIndNum * 48 }
											y={ 434 + ( newDigStr !== oldYeaStr[ digIndNum ] ? DIG_HEI_NUM : 0 ) } // What: New Digit Place. Why: A new digit waits out of sight. How: This sets it a window's height lower when it has to roll in.
										>{ newDigStr }</text>{ /* What: New Digit Text Element. Why: The sign ends on the new year. How: This sets the digit in its window, or just below it. */ }


									</g>


								))}


							</g>


						</g>


					</g>


				</svg>



				<div className={ cssModObj.greWraDiv }>{ /* What: Greeting Wrap Div Element. Why: The greeting ends the card. How: This centers it where the clock was. */ }


					<h1
						ref={ greTitRef }

						className={ cssModObj.greTitHea }
					>Happy New Year{ namParStr ? `, ${ namParStr }` : '' }!</h1>{ /* What: Greeting Title Heading Element. Why: The greeting is the page's h1, made out to its recipient. How: This holds the words the timeline lights up, adding the recipient's name when the link carries one. */ }


				</div>



				{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


					<p
						ref={ senLinRef }

						className={ cssModObj.senLinPar }
					>From { froParStr }</p> // What: Sender Line Paragraph Element. Why: The card is signed by its sender. How: This shows the line in the bottom right corner.


				) }



				<p className={ cssModObj.scrReaPar }>A glittering ball slides down its pole on a city rooftop as a clock counts down from ten, and the rooftop sign rolls over to { yeaValNum }.</p>{ /* What: Screen Reader Paragraph Element. Why: The scene is hidden from screen readers. How: This tells them what happens, hidden from view. */ }



				<canvas
					ref={ conCanRef }

					className={ cssModObj.midConCan }

					aria-hidden='true'
				/>{ /* What: Confetti Canvas Element. Why: The confetti is drawn over everything, decoration a screen reader should skip. How: This covers the card for confetti.ts to draw on. */ }


			</div>


		</div>


	);


}

// #endregion CouCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugin and React hook have to be registered before the timeline uses them. How: This registers both once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { CouCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


