


// #region Imports

import cssModObj from './champagne-toast-card.module.css'; // What: CSS Module Object. Why: The card's room, glasses, and lettering are styled in its own module. How: This maps each class name in champagne-toast-card.module.css to its scoped name.


import { BOW_PAT_STR     } from './toast-drawing.ts';      // What: Bowl Path String. Why: The champagne stays inside the glass. How: This is the outline it's clipped to.
import { cdnPowFun       } from '../../utils/rhythm.ts';   // What: Core-Design-Number Power Function. Why: The card's scales and tilts sit on the scale as powers of the core design number. How: This returns that power.
import { CLI_FLA_ARR     } from './toast-drawing.ts';      // What: Clink Flash Array. Why: The glasses' touch rings out. How: These draw its flash.
import { COR_SHA_ARR     } from './toast-drawing.ts';      // What: Cork Shapes Array. Why: A cork flies across to start the toast. How: These draw it.
import { durSecFun       } from '../../utils/rhythm.ts';   // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { GLA_BAC_ARR     } from './toast-drawing.ts';      // What: Glass Back Array. Why: Each glass stands behind its champagne. How: These draw its foot, stem, and bowl.
import { GLA_FRO_ARR     } from './toast-drawing.ts';      // What: Glass Front Array. Why: The glass shines over its champagne. How: These draw its reflections.
import { GLA_RIM_ARR     } from './toast-drawing.ts';      // What: Glass Rim Array. Why: The bubbles rise from the rims. How: This draws one.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';   // What: GSAP Easing Function. Why: The timeline's curves come from the easing tokens. How: This registers a token's curve and returns its GSAP name.
import { gsap            } from 'gsap';                    // What: GSAP. Why: The whole card plays from one timeline. How: This builds it and registers the plugins.
import { newYeaFun       } from '../../utils/date.ts';     // What: New Year Function. Why: The bubbles draw the right year, every year. How: This works out that year from the visitor's clock.
import { redMotFun       } from '../../utils/motion.ts';   // What: Reduced Motion Function. Why: A visitor who asked for less motion should see the finished card at once. How: This is true when they did.
import { ShaLisCom       } from '../../ui/shape-list.tsx'; // What: Shape List Component. Why: The scene is drawn as flat shapes. How: This paints a list of them.
import { SPA_SHA_ARR     } from './toast-drawing.ts';      // What: Sparkle Shapes Array. Why: Sparkles burst around the year. How: This draws one.
import { SplitText       } from 'gsap/SplitText';          // What: Split Text. Why: The greeting is written one word at a time. How: This GSAP plugin wraps each word so it can animate on its own.
import { staBubFun       } from './bubbles.ts';            // What: Start Bubble Function. Why: The champagne's bubbles gather into the year. How: This readies their canvas and returns the functions that run it.
import { useGSAP         } from '@gsap/react';             // What: Use GSAP Hook. Why: The timeline has to be undone when the card leaves. How: This runs it after render and reverts it on unmount.
import { useRef          } from 'react';                   // What: Use Reference Hook. Why: The timeline moves real elements. How: This holds each one.
import { useSearchParams } from 'react-router';            // What: Use Search Parameters Hook. Why: A shared link can carry names. How: This reads the address's query.


import type { CSSProperties } from 'react'; // What: CSS Properties. Why: Each sparkle's spot is handed to its style as custom properties. How: This types that object.
import type { JSX           } from 'react'; // What: JSX. Why: Components declare what they return. How: This types it.

// #endregion Imports



/**
 * champagne-toast-card.tsx = Champagne Toast Card
 *
 * @summary
 * A New Year card that raises a glass. A cork pops and flies across the
 * card, two champagne flutes glide in and clink, and their bubbles rise and
 * gather into the digits of the new year. Sparkles burst around it, and the
 * greeting writes itself underneath. The year comes from the visitor's own
 * clock, so the card works every year. The drawing's shapes live in
 * toast-drawing.ts, the bubbles in bubbles.ts, and the card's styles and
 * fonts in its own module.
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

/**
 * BOK_LIG_ARR = Bokeh Light Array
 *
 * @summary
 * The soft round lights behind the toast. Every row is one, in the units of
 * a 1,600 by 900 drawing:
 *
 *  - `alpNum` (Number): How strongly it glows, from 0 to 1.
 *
 *  - `radNum` (Number): Its radius.
 *
 *  - `xcoNum` (Number): Its middle, across.
 *
 *  - `ycoNum` (Number): Its middle, down.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const BOK_LIG_ARR = [ // What: Bokeh Light Array. Why: The room is lit for a party, out of focus. How: These are lights of different sizes and strengths, most of them near the edges.


	{ alpNum : 0.1,  radNum : 70,  xcoNum : 120,  ycoNum : 150 }, // What: Bokeh Light 1 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.07, radNum : 110, xcoNum : 300,  ycoNum : 360 }, // What: Bokeh Light 2 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.12, radNum : 46,  xcoNum : 250,  ycoNum : 90  }, // What: Bokeh Light 3 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.06, radNum : 130, xcoNum : 90,   ycoNum : 620 }, // What: Bokeh Light 4 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.09, radNum : 60,  xcoNum : 390,  ycoNum : 700 }, // What: Bokeh Light 5 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.1,  radNum : 52,  xcoNum : 560,  ycoNum : 180 }, // What: Bokeh Light 6 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.05, radNum : 90,  xcoNum : 700,  ycoNum : 430 }, // What: Bokeh Light 7 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.08, radNum : 64,  xcoNum : 960,  ycoNum : 120 }, // What: Bokeh Light 8 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.06, radNum : 100, xcoNum : 1080, ycoNum : 560 }, // What: Bokeh Light 9 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.11, radNum : 48,  xcoNum : 1200, ycoNum : 250 }, // What: Bokeh Light 10 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.07, radNum : 120, xcoNum : 1370, ycoNum : 420 }, // What: Bokeh Light 11 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.12, radNum : 58,  xcoNum : 1480, ycoNum : 140 }, // What: Bokeh Light 12 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.08, radNum : 84,  xcoNum : 1290, ycoNum : 760 }, // What: Bokeh Light 13 Row. Why: The lights are scattered. How: This is one of them.
	{ alpNum : 0.1,  radNum : 54,  xcoNum : 1530, ycoNum : 660 }  // What: Bokeh Light 14 Row. Why: The lights are scattered. How: This is one of them.


];



/**
 * SPA_REC_ARR = Sparkle Record Array
 *
 * @summary
 * The sparkles around the year and the greeting. Every row is one:
 *
 *  - `acrNum` (Number): Its middle's distance across the lettering, as a
 *    percent of its width.
 *
 *  - `dowNum` (Number): Its middle's distance down the lettering, as a
 *    percent of its height.
 *
 *  - `sizNum` (Number): Its width, as a percent of the screen's shorter
 *    side.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const SPA_REC_ARR = [ // What: Sparkle Record Array. Why: The year arrives in a burst of light. How: These are the eight sparkles, around the lettering's edges.


	{ acrNum : 4,   dowNum : 6,  sizNum : 5 }, // What: Upper Left Sparkle Row. Why: The sparkles are scattered. How: This is one of them.
	{ acrNum : 97,  dowNum : 2,  sizNum : 7 }, // What: Upper Right Sparkle Row. Why: The sparkles are scattered. How: This is one of them.
	{ acrNum : 50,  dowNum : -4, sizNum : 4 }, // What: Top Sparkle Row. Why: The sparkles are scattered. How: This is one of them.
	{ acrNum : 2,   dowNum : 46, sizNum : 7 }, // What: Left Sparkle Row. Why: The sparkles are scattered. How: This is one of them.
	{ acrNum : 99,  dowNum : 50, sizNum : 5 }, // What: Right Sparkle Row. Why: The sparkles are scattered. How: This is one of them.
	{ acrNum : 3,   dowNum : 92, sizNum : 4 }, // What: Lower Left Sparkle Row. Why: The sparkles are scattered. How: This is one of them.
	{ acrNum : 98,  dowNum : 95, sizNum : 6 }, // What: Lower Right Sparkle Row. Why: The sparkles are scattered. How: This is one of them.
	{ acrNum : 27,  dowNum : -2, sizNum : 3 }  // What: Upper Middle Sparkle Row. Why: The sparkles are scattered. How: This is one of them.


];



const DRO_REC_ARR = [ [ -46, -34 ], [ -26, -52 ], [ -6, -40 ], [ 12, -56 ], [ 30, -42 ], [ 50, -30 ] ];                                       // What: Drop Record Array. Why: A few drops jump as the glasses touch. How: Each row is how far one flies, across and up, in the glasses' units.
const FIZ_REC_ARR = [ [ -18, 34, 2.4 ], [ 12, 52, 3 ], [ -6, 74, 2 ], [ 20, 88, 2.4 ], [ -14, 104, 3 ], [ 4, 122, 2 ], [ -2, 20, 2 ] ];       // What: Fizz Record Array. Why: The champagne fizzes in the glass. How: Each row is a bubble's place across, its place below the surface, and its radius.
const GLA_REC_ARR = [ { ideStr : 'chaBowCli--lef', leaNum : 1, xcoNum : 89.4 }, { ideStr : 'chaBowCli--rig', leaNum : -1, xcoNum : 310.6 } ]; // What: Glass Record Array. Why: The two glasses are one drawing, leaning opposite ways. How: Each row is a glass's clip's id, the side it leans to, and its foot's place, set so the leaning rims just touch. // What: Lean Number. Why: The left glass leans right, and the right one left. How: This is 1 or -1. // What: X-Coordinate Number. Why: Each glass stands on its own side. How: This is its foot's middle.
const LEA_DEG_NUM = 16; // What: Lean Degree Number. Why: The rims only touch at one angle. How: This is how far each glass leans, the angle its foot's place was worked out for.
const SUR_YCO_NUM = 44; // What: Surface Y-Coordinate Number. Why: The champagne stays level as its glass leans. How: This is its surface, below the rim, which it turns around.

// #endregion Constants



// #region Components

// #region ToaCarCom

/**
 * ToaCarCom = Toast Card Component
 *
 * @summary
 * The Champagne Toast card: the room and its lights, the glasses, the year's
 * box and the greeting with their sparkles, the cork, the sign-off, and the
 * bubbles, stacked from back to front. Its one GSAP timeline is built in
 * useGSAP when the card opens, so leaving the card or replaying it reverts
 * every tween. The greeting adds the recipient's name when the link carries
 * ?name=, and the sign-off shows only when it carries ?from=. The scene is
 * hidden from screen readers, which read one hidden line about it instead.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's room, glasses, year, and lettering.
 *
 * @example
 * ```tsx
 * ToaCarCom() // => <ToaCarCom />
 * ```
 *
*/

function ToaCarCom () : JSX.Element {


	const bokLigRef = useRef< SVGSVGElement >( null );        // What: Bokeh Light Reference. Why: The lights glow softly brighter and dimmer. How: This holds them all.
	const bubLayRef = useRef< HTMLCanvasElement >( null );    // What: Bubble Layer Reference. Why: The bubbles are drawn on it. How: This holds the canvas.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const corDraRef = useRef< SVGSVGElement >( null );        // What: Cork Drawing Reference. Why: The cork flies across the card. How: This holds it.
	const droGroRef = useRef< SVGGElement >( null );          // What: Drop Group Reference. Why: Drops jump as the glasses touch. How: This holds them.
	const flaGroRef = useRef< SVGGElement >( null );          // What: Flash Group Reference. Why: The clink flashes. How: This holds its rays.
	const glaPaiRef = useRef< SVGGElement >( null );          // What: Glass Pair Reference. Why: The glasses glide in and clink. How: This holds both.
	const greTitRef = useRef< HTMLHeadingElement >( null );   // What: Greeting Title Reference. Why: The greeting is written at the end. How: This holds the heading SplitText splits.
	const letBloRef = useRef< HTMLDivElement >( null );       // What: Lettering Block Reference. Why: The sparkles burst around the lettering. How: This holds them with it.
	const popWorRef = useRef< HTMLParagraphElement >( null ); // What: Pop Word Reference. Why: The cork is heard. How: This holds the word.
	const senLinRef = useRef< HTMLParagraphElement >( null ); // What: Sender Line Reference. Why: The sign-off comes last. How: This holds it, or nothing without a sender.
	const yeaBoxRef = useRef< HTMLDivElement >( null );       // What: Year Box Reference. Why: The bubbles gather where the year goes. How: This holds its empty box.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.
	const yeaValNum = newYeaFun();             // What: Year Value Number. Why: The bubbles draw the year the card is sent for. How: This reads it from the visitor's clock.



	// #region Toast Timeline

	/**
	 * champagne-toast-card.tsx = Toast Timeline
	 *
	 * @summary
	 * The card's one timeline: the word "Pop!" springs up and the cork
	 * tumbles across in an arc, the glasses glide in from both sides, draw
	 * back, and clink with a flash and a few drops, their champagne sloshing
	 * level again, and the bubbles start to rise. Once the last of them has
	 * settled into the year, the sparkles burst, the greeting is written a
	 * word at a time, and the "From" sign-off rises in. Beside the timeline,
	 * the lights glow and the glasses fizz for as long as the card is open,
	 * and the sparkles twinkle once they're out. Under reduced motion the
	 * timeline jumps straight to its end, the year is drawn already settled,
	 * and nothing loops.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Toast Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const accEasStr = gsaEasFun( 'acc' );                                                                           // What: Accelerate Easing String. Why: The glasses speed up into the clink. How: This registers the accelerate token and keeps its GSAP name.
		const bokCirArr = Array.from( bokLigRef.current!.children );                                                    // What: Bokeh Circle Array. Why: Each light glows in its own time. How: This lists them. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const decEasStr = gsaEasFun( 'dec' );                                                                           // What: Decelerate Easing String. Why: Arrivals slow as they land. How: This registers the decelerate token and keeps its GSAP name.
		const droCirArr = Array.from( droGroRef.current!.children );                                                    // What: Drop Circle Array. Why: Each drop jumps its own way. How: This lists them. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const glaGroArr = Array.from( glaPaiRef.current!.children );                                                    // What: Glass Group Array. Why: The glasses mirror each other. How: This lists the left one, then the right one. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const inoEasStr = gsaEasFun( 'ino' );                                                                           // What: In-Out Easing String. Why: The champagne, the lights, and the pen ease at both ends. How: This registers the in-out token and keeps its GSAP name.
		const oveEasStr = gsaEasFun( 'ove' );                                                                           // What: Overshoot Easing String. Why: The word, the flash, and the sparkles spring into place. How: This registers the overshoot token and keeps its GSAP name.
		const rimGroArr = Array.from( glaPaiRef.current!.querySelectorAll( '[data-element-name-hook~="chaRimGro"]' ) ); // What: Rim Group Array. Why: The bubbles rise from the rims. How: This finds the left one, then the right one. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const spaSvgArr = Array.from( letBloRef.current!.querySelectorAll( 'svg' ) );                                   // What: Sparkle SVG Array. Why: Each sparkle bursts by itself. How: This lists them. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const timLinObj = gsap.timeline();                                                                              // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words' } );                                    // What: Title Split Object. Why: The greeting is written one word at a time. How: This wraps its words, labeling the heading with its full text.
		const winGroArr = Array.from( glaPaiRef.current!.querySelectorAll( '[data-element-name-hook~="chaWinGro"]' ) ); // What: Wine Group Array. Why: The champagne stays level while its glass leans. How: This finds the left glass's, then the right one's. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		const bubSysObj = staBubFun( bubLayRef.current!, yeaBoxRef.current!, rimGroArr, String( yeaValNum ) ); // What: Bubble System Object. Why: The bubbles rise at the clink. How: This readies their canvas and keeps the functions that run it. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const cliSecNum = durSecFun( 'p07' ) + durSecFun( 'p08' ) + durSecFun( 'p06' ) + durSecFun( 'p01' );   // What: Clink Seconds Number. Why: The flash, the drops, and the bubbles all start as the rims touch. How: This adds up the wait, the glide, the draw back, and the swing before it. // Duration Animation Base Plus 7 ~= 1,130.0ms, Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 1 ~= 209.1ms
		const { height : carHeiNum, width : carWidNum } = carDivRef.current!.getBoundingClientRect();          // What: Card Height Number. Why: The cork's arc spans the card. How: This is its height. // What: Card Width Number. Why: The cork's arc spans the card. How: This is its width. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		const setSecNum = cliSecNum + durSecFun( 'p10' ) + durSecFun( 'p09' ); // What: Settled Seconds Number. Why: The greeting waits for the year. How: This is when the last bubble has left and landed. // Duration Animation Base Plus 10 ~= 2,626.0ms, Duration Animation Base Plus 9 ~= 1,983.0ms



		timLinObj.set( [ corDraRef.current, ...droCirArr, flaGroRef.current, popWorRef.current, ...spaSvgArr ], { autoAlpha : 0 }, 0 ); // What: Hidden Start Set. Why: The cork, the word, the clink, and the sparkles wait for their moments. How: This hides each before the first paint.

		timLinObj.set( titSplObj.words, { clipPath : 'inset( -30% 110% -30% -10% )' }, 0 ); // What: Unwritten Greeting Set. Why: The greeting isn't written yet. How: This clips every word away to its left edge, the negative sides leaving room for the script's loops.



		// #region Cork Flight

		timLinObj.fromTo( popWorRef.current, { autoAlpha : 1, rotation : cdnPowFun( 9 ) * -1, scale : 0 }, { duration : durSecFun( 'p03' ), ease : oveEasStr, immediateRender : false, scale : 1 }, durSecFun( 'p03' ) ); // What: Pop Word Step. Why: The cork is heard. How: This springs the word up from nothing, tilted about 13 degrees. // Core-Design-Number to the Power of 9 ~= 12.566, Duration Animation Base Plus 3 ~= 366.9ms

		timLinObj.to( popWorRef.current, { autoAlpha : 0, duration : durSecFun( 'p03' ), ease : accEasStr }, durSecFun( 'p06' ) ); // What: Pop Word Leave Step. Why: The glasses need the room. How: This fades the word out as the cork gets away. // Duration Animation Base Plus 3 ~= 366.9ms, Duration Animation Base Plus 6 ~= 853.0ms

		timLinObj.fromTo( corDraRef.current, { autoAlpha : 1, x : carWidNum * -0.15 }, { duration : durSecFun( 'p08' ), ease : 'none', immediateRender : false, x : carWidNum * 1.1 }, durSecFun( 'p03' ) ); // What: Cork Cross Step. Why: The cork flies right past. How: This carries it from beyond the left edge to beyond the right at a steady pace. // Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 3 ~= 366.9ms

		timLinObj.fromTo( corDraRef.current, { rotation : -60, y : carHeiNum * 0.62 }, { duration : durSecFun( 'p08' ), ease : 'none', immediateRender : false, keyframes : { y : [ carHeiNum * 0.62, carHeiNum * 0.14, carHeiNum * 0.34 ], easeEach : 'sine.inOut' }, rotation : 660 }, durSecFun( 'p03' ) ); // What: Cork Arc Step. Why: The cork shoots up, slows, and starts to fall. How: This lifts it most of the way up the card and lets it drop again, tumbling twice around. // Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 3 ~= 366.9ms

		timLinObj.set( corDraRef.current, { autoAlpha : 0 }, durSecFun( 'p03' ) + durSecFun( 'p08' ) ); // What: Cork Hide Set. Why: A wider screen, as when a phone is turned, would bring the cork back into view. How: This hides it once it's past the edge. // Duration Animation Base Plus 3 ~= 366.9ms, Duration Animation Base Plus 8 ~= 1,497.0ms

		// #endregion Cork Flight



		GLA_REC_ARR.forEach( ( { leaNum, xcoNum }, glaIndNum ) => { // What: Glass Loop. Why: The glasses do the same thing in mirror image. How: This glides one in, draws it back, and swings it into the clink, its champagne staying level.


			const footOrStr = `${ xcoNum } 300`; // What: Foot Origin String. Why: A glass leans from its foot. How: This is the point it turns around, in the drawing's units.


			timLinObj.fromTo( glaGroArr[ glaIndNum ], { rotation : 0, svgOrigin : footOrStr, x : leaNum * -900 }, { duration : durSecFun( 'p08' ), ease : decEasStr, x : 0 }, durSecFun( 'p07' ) ); // What: Glide Step. Why: Friends reach in from both sides. How: This slides the glass in from past its own edge, slowing as it arrives, once the word has gone. // Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 7 ~= 1,130.0ms

			timLinObj.fromTo( [ glaGroArr[ glaIndNum ] ], { rotation : 0, svgOrigin : footOrStr }, { duration : cliSecNum - durSecFun( 'p07' ) - durSecFun( 'p08' ), ease : 'none', immediateRender : false, keyframes : [ { duration : durSecFun( 'p06' ), ease : inoEasStr, rotation : leaNum * cdnPowFun( 7 ) * -1 }, { duration : durSecFun( 'p01' ), ease : accEasStr, rotation : leaNum * LEA_DEG_NUM }, { duration : durSecFun( 'p01' ), ease : decEasStr, rotation : leaNum * ( LEA_DEG_NUM - cdnPowFun( 4 ) ) }, { duration : durSecFun( 'p05' ), ease : inoEasStr, rotation : leaNum * LEA_DEG_NUM } ], svgOrigin : footOrStr }, durSecFun( 'p07' ) + durSecFun( 'p08' ) ); // What: Clink Step. Why: The glasses draw back, meet, bounce, and rest together. How: This leans the glass about 7 degrees away, swings it to where the rims touch, lets it spring back about 3, and settles it. // Core-Design-Number to the Power of 7 ~= 7.159, Core-Design-Number to the Power of 4 ~= 3.079, Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 1 ~= 209.1ms, Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 7 ~= 1,130.0ms

			timLinObj.fromTo( winGroArr[ glaIndNum ], { rotation : 0, svgOrigin : '0 0' }, { ease : 'none', immediateRender : false, keyframes : [ { duration : durSecFun( 'p06' ), ease : inoEasStr, rotation : leaNum * cdnPowFun( 7 ) }, { duration : durSecFun( 'p03' ), ease : decEasStr, rotation : leaNum * -28 }, { duration : durSecFun( 'p04' ), ease : inoEasStr, rotation : leaNum * -8 }, { duration : durSecFun( 'p05' ), ease : inoEasStr, rotation : leaNum * -20 }, { duration : durSecFun( 'p06' ), ease : inoEasStr, rotation : leaNum * LEA_DEG_NUM * -1 } ], svgOrigin : '0 0' }, durSecFun( 'p07' ) + durSecFun( 'p08' ) ); // What: Slosh Step. Why: Champagne stays level, but not at once. How: This turns it against its glass's lean, past level and back a little less each time, until it's flat. // Core-Design-Number to the Power of 7 ~= 7.159, Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 3 ~= 366.9ms, Duration Animation Base Plus 4 ~= 486.1ms, Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Plus 8 ~= 1,497.0ms, Duration Animation Base Plus 7 ~= 1,130.0ms


		} );



		timLinObj.fromTo( flaGroRef.current, { autoAlpha : 1, scale : cdnPowFun( -6 ), svgOrigin : '0 0' }, { duration : durSecFun( 'p06' ), ease : 'none', immediateRender : false, keyframes : { autoAlpha : [ 1, 1, 0 ], easeEach : decEasStr, scale : [ cdnPowFun( -6 ), 1, cdnPowFun( 1 ) ] }, svgOrigin : '0 0' }, cliSecNum ); // What: Flash Step. Why: The clink rings out. How: This springs the rays out from where the rims touch, then lets them spread and fade. // Core-Design-Number to the Power of -6 ~= 0.185, Duration Animation Base Plus 6 ~= 853.0ms, Core-Design-Number to the Power of 1 ~= 1.325

		droCirArr.forEach( ( droCirEle, droIndNum ) => timLinObj.fromTo( droCirEle, { autoAlpha : 1, x : 0, y : 0 }, { duration : durSecFun( 'p06' ), ease : 'none', immediateRender : false, keyframes : { autoAlpha : [ 1, 1, 0 ], easeEach : 'sine.out', y : [ 0, DRO_REC_ARR[ droIndNum ][ 1 ], 30 ] }, x : DRO_REC_ARR[ droIndNum ][ 0 ] }, cliSecNum ) ); // What: Drop Loop. Why: The champagne splashes. How: This throws each drop up and out from the rims, then lets it fall and fade. // Duration Animation Base Plus 6 ~= 853.0ms

		timLinObj.fromTo( spaSvgArr, { autoAlpha : 1, scale : 0 }, { duration : durSecFun( 'p05' ), ease : oveEasStr, immediateRender : false, scale : 1, stagger : durSecFun( 'm02' ) }, setSecNum ); // What: Sparkle Burst Step. Why: The year has arrived. How: This springs each sparkle out from nothing, one just after another. // Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Minus 2 ~= 89.9ms

		timLinObj.to( titSplObj.words, { clipPath : 'inset( -30% -10% -30% -10% )', duration : durSecFun( 'p06' ), ease : 'none', stagger : durSecFun( 'p05' ) }, setSecNum + durSecFun( 'p02' ) ); // What: Greeting Write Step. Why: The greeting is handwritten. How: This uncovers each word from left to right, the next starting as the last nears its end, a clip that moves since a transform would slide the letters instead. // Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Plus 2 ~= 277.0ms



		if ( senLinRef.current ) timLinObj.fromTo( senLinRef.current, { autoAlpha : 0, yPercent : 50 }, { autoAlpha : 1, duration : durSecFun( 'p04' ), ease : decEasStr, yPercent : 0 } ); // What: Sender Line Step. Why: The card is signed once it's made out, when the link carries a sender. How: This fades the line in as it rises half its height. // Duration Animation Base Plus 4 ~= 486.1ms



		if ( redMotFun() ) { // What: Reduced Motion Check. Why: A visitor who asked for less motion should see the finished card at once, with nothing looping. How: This jumps the timeline to its end, draws the year settled, and stops there.


			timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: The finished card is the greeting under the year. How: This moves the timeline to its end.

			bubSysObj.finFun(); // What: Finished Year Call. Why: The bubbles have already gathered. How: This draws them in place, still.



			return () => bubSysObj.stoFun(); // What: Reduced Motion Return. Why: The glow, the fizz, and the twinkles never end, so none of them starts, and the canvas still watches its size. How: This leaves before the loops, returning the function that stops the watching.


		}



		timLinObj.call( () => bubSysObj.risFun(), [], cliSecNum ); // What: Bubble Rise Call. Why: The clink shakes the bubbles loose. How: This starts them rising as the rims touch.

		timLinObj.call( () => { // What: Twinkle Call. Why: The year keeps shining. How: This starts the sparkles twinkling once they're all out.


			gsap.to( spaSvgArr, { duration : durSecFun( 'p07' ), ease : inoEasStr, repeat : -1, scale : cdnPowFun( -4 ), stagger : durSecFun( 'p03' ), yoyo : true } ); // What: Twinkle Tween. Why: The sparkles aren't in step. How: This shrinks each to about a third and back, over and over, one after another. // Duration Animation Base Plus 7 ~= 1,130.0ms, Core-Design-Number to the Power of -4 ~= 0.325, Duration Animation Base Plus 3 ~= 366.9ms


		}, [], setSecNum + durSecFun( 'p05' ) + durSecFun( 'm02' ) * spaSvgArr.length ); // What: Twinkle Position. Why: The burst has to finish first. How: This runs once the last sparkle is out. // Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Minus 2 ~= 89.9ms

		gsap.to( bokCirArr, { duration : durSecFun( 'p10' ), ease : inoEasStr, opacity : cdnPowFun( -3 ), repeat : -1, stagger : { each : durSecFun( 'p04' ), from : 'random' }, yoyo : true } ); // What: Glow Tween. Why: The room is alive before anything moves. How: This dims each light to under half and back, slowly, none of them in step. // Duration Animation Base Plus 10 ~= 2,626.0ms, Core-Design-Number to the Power of -3 ~= 0.430, Duration Animation Base Plus 4 ~= 486.1ms

		winGroArr.forEach( ( winGroEle ) => Array.from( winGroEle.querySelectorAll( 'circle' ) ).forEach( ( fizCirEle, fizIndNum ) => gsap.fromTo( fizCirEle, { y : 150 - FIZ_REC_ARR[ fizIndNum ][ 1 ] }, { duration : durSecFun( 'p09' ), ease : 'none', repeat : -1, y : FIZ_REC_ARR[ fizIndNum ][ 1 ] * -1 } ).progress( fizIndNum * 0.618 % 1 ) ) ); // What: Fizz Loop. Why: The champagne fizzes in the glass. How: This sends each bubble from the bottom to the surface, over and over, the golden ratio spreading their starts. // Duration Animation Base Plus 9 ~= 1,983.0ms



		return () => bubSysObj.stoFun(); // What: Bubble Stop Return. Why: The bubbles' loop must not outlive the card. How: This returns the function that stops it, which GSAP runs as it reverts the rest.


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Toast Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.toaCarDiv }
		>{ /* What: Toast Card Div Element. Why: The card fills the screen with the toast. How: This measures the screen and sets the colors its parts share. */ }


			<div className={ cssModObj.greRooDiv }>{ /* What: Green Room Div Element. Why: Everything is sized from the glasses' height. How: This works out those sizes, paints the room, and stacks the lights, the glasses, and the lettering. */ }


				<svg
					ref={ bokLigRef }

					className={ cssModObj.bokLigSvg }

					preserveAspectRatio='xMidYMid slice'
					viewBox='0 0 1600 900'

					aria-hidden='true'
				>{ /* What: Bokeh Light SVG Element. Why: The room is lit for a party. How: This scatters soft round lights over the whole card, cropped to its shape. */ }


					{ BOK_LIG_ARR.map( ( bokLigObj ) => ( // What: Bokeh Loop. Why: Each light has its own spot, size, and strength. How: This renders them all.


						<circle
							key={ bokLigObj.xcoNum }

							style={{ fill : 'var( --cha-bok-col )' }} // Champagne Bokeh Color = #FFDF94

							cx={ bokLigObj.xcoNum }
							cy={ bokLigObj.ycoNum }
							fillOpacity={ bokLigObj.alpNum }
							r={ bokLigObj.radNum }
						/> // What: Bokeh Circle Element. Why: A light out of focus is a soft disc. How: This paints it faintly, the timeline dimming it and back.


					))}


				</svg>



				<svg
					className={ cssModObj.glaDraSvg }

					viewBox='0 0 400 312'

					aria-hidden='true'
				>{ /* What: Glass Drawing SVG Element. Why: Two glasses clink. How: This draws the pair, the drops, and the flash where their rims touch. */ }


					<g ref={ glaPaiRef }>{ /* What: Glass Pair Element. Why: The timeline moves both glasses. How: This holds the left one, then the right one. */ }


						{ GLA_REC_ARR.map( ( glaRecObj ) => ( // What: Glass Loop. Why: Both glasses are the same drawing. How: This renders each around its own foot.


							<g key={ glaRecObj.ideStr }>{ /* What: Glass Group Element. Why: The timeline slides and leans it. How: This holds one glass, which GSAP moves. */ }


								<g transform={ `translate( ${ glaRecObj.xcoNum } 0 )` }>{ /* What: Glass Place Element. Why: The drawing stands around 0. How: This moves it to its own side. */ }


									<clipPath id={ glaRecObj.ideStr }><path d={ BOW_PAT_STR } /></clipPath>{ /* What: Champagne Bowl ClipPath Element. Why: The champagne turns inside the glass without spilling out. How: This clips it to the bowl's outline, its id naming which glass it's for. */ }



									<ShaLisCom shaRecArr={ GLA_BAC_ARR } />{ /* What: Shape List Component. Why: The glass is drawn in flat shapes. How: This paints its foot, stem, and empty bowl. */ }



									<g clipPath={ `url( #${ glaRecObj.ideStr } )` }>{ /* What: Wine Clip Element. Why: The champagne stays in the bowl. How: This applies the bowl's clip. */ }


										<g transform={ `translate( 0 ${ SUR_YCO_NUM } )` }>{ /* What: Wine Place Element. Why: The champagne turns around the middle of its surface. How: This puts that point at 0, 0. */ }


											<g data-element-name-hook='chaWinGro'>{ /* What: Champagne Wine Group Element. Why: The champagne stays level as the glass leans. How: This holds it for the timeline, which finds it by its hook. */ }


												<rect
													style={{ fill : 'var( --cha-win-col )' }} // Champagne Wine Color = #F7D274

													height='220'
													width='160'
													x='-80'
													y='0'
												/>{ /* What: Wine Rect Element. Why: The bowl is mostly full. How: This fills it below the surface, wide enough to lean. */ }

												<rect
													style={{ fill : 'var( --cha-dee-col )' }} // Champagne Deep Color = #E2AE45

													height='140'
													width='160'
													x='-80'
													y='84'
												/>{ /* What: Deep Wine Rect Element. Why: The champagne is darker toward the bottom. How: This covers its lower part. */ }

												<rect
													style={{ fill : 'var( --cha-bua-col )' }} // Champagne Bubble Color One = #FFF6D8

													height='8'
													width='160'
													x='-80'
													y='-4'
												/>{ /* What: Foam Rect Element. Why: Fresh champagne wears a line of foam. How: This lays a pale band along its surface. */ }



												{ FIZ_REC_ARR.map( ( [ xcoValNum, ycoValNum, radValNum ] ) => ( // What: Fizz Loop. Why: The champagne fizzes. How: This renders each bubble at its resting place.


													<circle
														key={ ycoValNum }

														style={{ fill : 'var( --cha-bua-col )' }} // Champagne Bubble Color One = #FFF6D8

														cx={ xcoValNum }
														cy={ ycoValNum }
														r={ radValNum }
													/> // What: Fizz Circle Element. Why: Bubbles rise through the glass. How: This draws one, the timeline sending it up.


												))}


											</g>


										</g>


									</g>



									<ShaLisCom shaRecArr={ GLA_FRO_ARR } />{ /* What: Shape List Component. Why: The glass shines over the champagne. How: This paints its reflections. */ }



									<g data-element-name-hook='chaRimGro'>{ /* What: Champagne Rim Group Element. Why: The bubbles rise from the rim. How: This holds it for the card's script, which finds it by its hook. */ }


										<ShaLisCom shaRecArr={ GLA_RIM_ARR } />{ /* What: Shape List Component. Why: The rim is drawn as a flat shape. How: This paints it. */ }


									</g>


								</g>


							</g>


						))}


					</g>



					<g transform='translate( 200 20 )'>{ /* What: Clink Place Element. Why: The rims touch at one point. How: This puts it at 0, 0. */ }


						<g ref={ flaGroRef }>{ /* What: Flash Group Element. Why: The clink flashes. How: This holds the rays, unseen until the timeline sets them off. */ }


							<ShaLisCom shaRecArr={ CLI_FLA_ARR } />{ /* What: Shape List Component. Why: The flash is drawn in flat shapes. How: This paints its rays. */ }


						</g>



						<g ref={ droGroRef }>{ /* What: Drop Group Element. Why: A few drops jump. How: This holds them, unseen until the timeline throws them. */ }


							{ DRO_REC_ARR.map( ( [ xcoValNum ], droIndNum ) => ( // What: Drop Loop. Why: Each drop flies its own way. How: This renders them all where the rims touch.


								<circle
									key={ xcoValNum }

									style={{ fill : 'var( --cha-win-col )' }} // Champagne Wine Color = #F7D274

									r={ 2.5 + droIndNum % 3 } // What: Radius. Why: The drops aren't all one size. How: This steps through three sizes.
								/>                            // What: Drop Circle Element. Why: The champagne splashes. How: This draws one drop.


							))}


						</g>


					</g>


				</svg>



				<div className={ cssModObj.letWraDiv }>{ /* What: Lettering Wrap Div Element. Why: The year and the greeting share the room over the glasses. How: This centers them in it, or beside the glasses on a short, wide screen. */ }


					<div
						ref={ letBloRef }

						className={ cssModObj.letBloDiv }
					>{ /* What: Lettering Block Div Element. Why: The sparkles follow the lettering's size. How: This stacks the year's box over the greeting, the sparkles placed around both. */ }


						<div
							ref={ yeaBoxRef }

							className={ cssModObj.yeaBoxDiv }

							data-preview-hide-layer
						/>{ /* What: Year Box Div Element. Why: The bubbles gather here, and the preview images leave the year out, since they'd go stale. How: This keeps the year's room, marked for the preview scripts to hide. */ }

						<h1
							ref={ greTitRef }

							className={ cssModObj.greTitHea }
						>Happy New Year{ namParStr ? `, ${ namParStr }` : '' }!</h1>{ /* What: Greeting Title Heading Element. Why: The greeting is the page's h1, made out to its recipient. How: This holds the words the timeline writes, adding the recipient's name when the link carries one. */ }

						{ SPA_REC_ARR.map( ( spaRecObj ) => ( // What: Sparkle Loop. Why: Each sparkle has its own spot and size. How: This renders all eight, each set off by the timeline.


							<svg
								key={ spaRecObj.acrNum }

								className={ cssModObj.spaDraSvg }
								style={{ '--spa-acr-off' : `${ spaRecObj.acrNum }%`, '--spa-dow-off' : `${ spaRecObj.dowNum }%`, '--spa-dra-wid' : `${ spaRecObj.sizNum }cqmin` } as CSSProperties}

								viewBox='-50 -50 100 100'

								aria-hidden='true'
							>{ /* What: Sparkle Drawing SVG Element. Why: The year arrives in a burst of light. How: This centers the sparkle on its spot, unseen until the timeline sets it off. */ }


								<ShaLisCom shaRecArr={ SPA_SHA_ARR } />{ /* What: Shape List Component. Why: A sparkle is one flat shape. How: This paints it. */ }


							</svg>


						))}


					</div>


				</div>



				<p
					ref={ popWorRef }

					className={ cssModObj.popWorPar }

					aria-hidden='true'
				>Pop!</p>{ /* What: Pop Word Paragraph Element. Why: The card opens on a cork's pop. How: This holds the word, which the timeline springs up and takes away. */ }



				<svg
					ref={ corDraRef }

					className={ cssModObj.corDraSvg }

					viewBox='-40 -40 80 80'

					aria-hidden='true'
				>{ /* What: Cork Drawing SVG Element. Why: The cork flies across the card. How: This draws it, unseen until the timeline throws it. */ }


					<ShaLisCom shaRecArr={ COR_SHA_ARR } />{ /* What: Shape List Component. Why: The cork is drawn in flat shapes. How: This paints its shapes. */ }


				</svg>



				{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


					<p
						ref={ senLinRef }

						className={ cssModObj.senLinPar }
					>From { froParStr }</p> // What: Sender Line Paragraph Element. Why: The card is signed by its sender. How: This shows the line in the bottom right corner.


				) }



				<p className={ cssModObj.scrReaPar }>A champagne cork pops and flies past, two glasses clink, and their bubbles rise and gather into { yeaValNum }.</p>{ /* What: Screen Reader Paragraph Element. Why: The scene is hidden from screen readers. How: This tells them what happens, hidden from view. */ }



				<canvas
					ref={ bubLayRef }

					className={ cssModObj.bubLayCan }

					data-preview-hide-layer

					aria-hidden='true'
				/>{ /* What: Bubble Layer Canvas Element. Why: The bubbles are decoration a screen reader should skip, and the year they draw is left out of the preview images. How: This covers the card for bubbles.ts to draw on, marked for the preview scripts to hide. */ }


			</div>


		</div>


	);


}

// #endregion ToaCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugin and React hook have to be registered before the timeline uses them. How: This registers both once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { ToaCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


