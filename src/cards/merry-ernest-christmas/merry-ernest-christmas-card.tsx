


// #region Imports

import cssModObj from './merry-ernest-christmas-card.module.css'; // What: CSS Module Object. Why: The card's house, lettering, and speech bubble are styled in its own module. How: This maps each class name in merry-ernest-christmas-card.module.css to its scoped name.
import houFulUrl from './ernests-house.webp';                     // What: House Full URL. Why: Ernest's house fills a large, dense screen. How: This is the full copy's address, fingerprinted by Vite.
import houMedUrl from './ernests-house-medium.webp';              // What: House Medium URL. Why: A screen of ordinary density needs only about 1,920 pixels of the house. How: This is the 1,920px copy's address, fingerprinted by Vite.
import houPorUrl from './ernests-house-portrait.webp';            // What: House Portrait URL. Why: An upright screen shows only the middle of the house. How: This is the upright cut's address, fingerprinted by Vite.


import { cdnPowFun       } from '../../utils/rhythm.ts';      // What: Core-Design-Number Power Function. Why: The card's angles, squash, and flicker sit on the scale as powers of the core design number. How: This returns that power.
import { durSecFun       } from '../../utils/rhythm.ts';      // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';      // What: GSAP Easing Function. Why: GSAP can't read the stylesheet's cubic-bezier curves on its own. How: This registers an easing token as a named GSAP ease.
import { gsap            } from 'gsap';                       // What: GSAP. Why: The card plays as one timeline of dropping letters and a popping bubble. How: This is the animation library that builds and plays it.
import { redMotFun       } from '../../utils/motion.ts';      // What: Reduced Motion Function. Why: A visitor who asked for less motion should get the finished card at once. How: This reports whether reduced motion is on.
import { rhyPixFun       } from '../../utils/rhythm.ts';      // What: Rhythm Pixel Function. Why: The letters drop from a rhythm step above their places. How: This returns a step's size in pixels.
import { SplitText       } from 'gsap/SplitText';             // What: Split Text. Why: The lettering drops in one letter at a time and the bubble's words pop in one at a time. How: This GSAP plugin wraps each letter or word so it can animate on its own.
import { useGSAP         } from '@gsap/react';                // What: Use GSAP. Why: The timeline has to be built after the card renders and undone when it leaves. How: This GSAP hook runs it in a context it reverts on unmount.
import { useRef          } from 'react';                      // What: Use Reference. Why: The timeline animates specific elements. How: Each animated element gets a ref.
import { useSearchParams } from 'react-router';               // What: Use Search Parameters. Why: The card can name its sender and recipient. How: This reads the address's ?from= and ?name= parameters.
import { useUprScrFun    } from '../../ui/upright-screen.ts'; // What: Use Upright Screen Function. Why: An upright screen shows only the middle of the house, so it takes the upright cut. How: This follows the upright media query.


import type { JSX } from 'react'; // What: JSX. Why: The component declares the element it returns. How: This types its return as a JSX element.

// #endregion Imports



/**
 * merry-ernest-christmas-card.tsx = Merry Ernest Christmas Card
 *
 * @summary
 * A Christmas card in tribute to Ernest Saves Christmas, played over a still
 * of Ernest's decorated house. Its lettering drops in one letter at a time:
 * each letter falls, squashes as it lands, and springs back a little crooked,
 * lighting up as it lands like a bulb on the porch's string of lights. "Merry
 * Ernest Christmas" comes first, in the upper left, made out to the recipient
 * by name when the link carries ?name=, then, when the link carries ?from=,
 * the sender's name as a "From" sign-off in the lower right corner. From then
 * on, a few letters at a time keep flickering like loose bulbs. Last, a spiky
 * speech bubble pops out of the house's doorway with his catch phrase, "Know
 * what I mean, Vern?": it springs from its tail, its spikes ripple out around
 * its edge, its words pop in one at a time, and it keeps wobbling. Every
 * distance, angle, and duration is a step on the design scale, and the curves
 * are the stylesheet's easing tokens. Under reduced motion the card opens
 * finished and still.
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

const BUL_COL_ARR = [ '--ern-red-col', '--ern-gre-col', '--ern-yel-col', '--ern-blu-col' ]; // What: Bulb Color Array. Why: The letters light up in the colors of the string of lights on Ernest's porch. How: Each letter takes the next of these color tokens, in order, read from the card's root.
const BUB_TEX_STR = 'Know what I mean, Vern?';                                             // What: Bubble Text String. Why: Ernest's catch phrase fills the speech bubble. How: The bubble's visible copy pops in by word while a hidden copy gives screen readers the whole line.
const SPI_COU_NUM = 20;                                                                    // What: Spike Count Number. Why: The bubble's edge is a ring of spikes, playful rather than smooth. How: This many spikes share the edge the tail doesn't take.
const TIL_POW_ARR = [ 3, 4, 2, 3, 4, 2 ];                                                  // What: Tilt Power Array. Why: The letters settle a little crooked, each its own way, like a homemade sign. How: Each letter tilts by the core design number to the next of these powers, about 1.75 to 3.08 degrees, alternating left and right.
const TWI_COU_NUM = 3;                                                                     // What: Twinkle Count Number. Why: Once the lettering is in, a few letters keep flickering like loose bulbs, without the whole greeting blinking. How: Each round of the twinkle flickers this many letters, picked at random.



/**
 * BUB_GEO_OBJ = Bubble Geometry Object
 *
 * @summary
 * The speech bubble's drawing, in its SVG's own 410 by 270 box, numbers that
 * scale with the SVG and so stay off the design scale. The body is an oval
 * whose edge the spikes stand on; the long and short spikes alternate around
 * it, and the tail reaches down and left from it to the bubble's tip, which
 * the stylesheet places on the house's doorway.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const BUB_GEO_OBJ = { // What: Bubble Geometry Object. Why: The bubble's spikes, body, and tail are drawn from one set of measurements. How: Each property is one measurement in the SVG's box.


	bodXcoNum : 160, // What: Body X-Coordinate Number. Why: The oval body is wide, to hold the phrase. How: This is its horizontal radius, where the spikes stand.
	bodYcoNum : 86,  // What: Body Y-Coordinate Number. Why: The oval body is shorter than it's wide. How: This is its vertical radius, where the spikes stand.
	cenXcoNum : 215, // What: Center X-Coordinate Number. Why: The body sits right of the tail. How: This is the oval's center across the box.
	cenYcoNum : 118, // What: Center Y-Coordinate Number. Why: The body sits above the tail. How: This is the oval's center down the box.
	lonXcoNum : 192, // What: Long X-Coordinate Number. Why: Every other spike reaches farther. How: This is the horizontal radius a long spike's tip reaches.
	lonYcoNum : 112, // What: Long Y-Coordinate Number. Why: Every other spike reaches farther. How: This is the vertical radius a long spike's tip reaches.
	shoXcoNum : 180, // What: Short X-Coordinate Number. Why: The spikes between the long ones are shorter, so the edge looks hand drawn. How: This is the horizontal radius a short spike's tip reaches.
	shoYcoNum : 102, // What: Short Y-Coordinate Number. Why: The spikes between the long ones are shorter, so the edge looks hand drawn. How: This is the vertical radius a short spike's tip reaches.
	taiEndNum : 152, // What: Tail End Number. Why: The tail's base spans an arc of the body's edge, and the spikes start where it ends. How: This is the angle in degrees, clockwise from the right, where the tail's base ends.
	taiStaNum : 128, // What: Tail Start Number. Why: The tail's base spans an arc of the body's edge. How: This is the angle in degrees, clockwise from the right, where the tail's base starts.
	taiXcoNum : 34,  // What: Tail X-Coordinate Number. Why: The tail points down and left, at the doorway. How: This is its tip across the box.
	taiYcoNum : 262  // What: Tail Y-Coordinate Number. Why: The tail points down and left, at the doorway. How: This is its tip down the box.


};

// #endregion Constants



// #region Helpers

type ElpPoiTyp = [ number, number ]; // What: Ellipse Point Type. Why: A point in the bubble's drawing has two coordinates. How: This names them across, then down.

const elpPoiFun = ( angDegNum : number, radXcoNum : number, radYcoNum : number ) : ElpPoiTyp => [ Math.round( BUB_GEO_OBJ.cenXcoNum + radXcoNum * Math.cos( angDegNum * Math.PI / 180 ) ), Math.round( BUB_GEO_OBJ.cenYcoNum + radYcoNum * Math.sin( angDegNum * Math.PI / 180 ) ) ]; // What: Ellipse Point Function. Why: The spikes and tail stand on ovals around the body's center. How: This returns the point at an angle, clockwise from the right, on an oval of the given radii, rounded to whole units.



type SpiPolTyp = { oriStr : string, poiStr : string }; // What: Spike Polygon Type. Why: Each spike is drawn as a triangle and grows from its base. How: This names its SVG origin and its points.

// #region spiPolFun

/**
 * spiPolFun = Spike Polygon Function
 *
 * @summary
 * The bubble's spikes, a ring of triangles standing on the body's edge
 * around the arc the tail doesn't take, long and short in turn. Each
 * triangle's base runs between two neighboring points on the edge and its
 * tip reaches out between them, so the spikes meet at their bases and their
 * outlines form one jagged edge. Each also carries its base's midpoint, the
 * origin it grows from as the spikes ripple out.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns Every spike's origin and points, in order around the edge from
 *          the tail.
 *
 * @example
 * ```ts
 * spiPolFun() // => [ { oriStr : '...', poiStr : '...' }, ... ]
 * ```
 *
*/

const spiPolFun = () : SpiPolTyp[] => { // What: Spike Polygon Function. Why: The bubble's edge is drawn once, when the card's code loads. How: This builds each spike from points on the body's edge and the tip's oval.


	const spiArcNum = ( 360 - BUB_GEO_OBJ.taiEndNum + BUB_GEO_OBJ.taiStaNum ) / SPI_COU_NUM; // What: Spike Arc Number. Why: The spikes share the edge the tail leaves free. How: This is that arc in degrees, divided by the spike count.



	return Array.from( Array( SPI_COU_NUM ).keys(), ( spiIndNum ) => { // What: Spike Map Return. Why: Every spike is built the same way. How: This builds one per place around the edge, starting at the tail's end.


		const basOneArr = elpPoiFun( BUB_GEO_OBJ.taiEndNum + spiIndNum * spiArcNum, BUB_GEO_OBJ.bodXcoNum, BUB_GEO_OBJ.bodYcoNum );         // What: Base One Array. Why: A spike's base starts on the body's edge. How: This is the point at the start of its arc.
		const basTwoArr = elpPoiFun( BUB_GEO_OBJ.taiEndNum + ( spiIndNum + 1 ) * spiArcNum, BUB_GEO_OBJ.bodXcoNum, BUB_GEO_OBJ.bodYcoNum ); // What: Base Two Array. Why: A spike's base ends on the body's edge, where the next spike starts. How: This is the point at the end of its arc.
		const isaLonBoo = spiIndNum % 2 === 0;                                                                                              // What: Is-A Long Boolean. Why: The spikes alternate long and short. How: This is true for every other spike, starting with the first.

		const tipPoiArr = elpPoiFun( BUB_GEO_OBJ.taiEndNum + ( spiIndNum + 0.5 ) * spiArcNum, isaLonBoo ? BUB_GEO_OBJ.lonXcoNum : BUB_GEO_OBJ.shoXcoNum, isaLonBoo ? BUB_GEO_OBJ.lonYcoNum : BUB_GEO_OBJ.shoYcoNum ); // What: Tip Point Array. Why: A spike points out from the middle of its arc. How: This is the point halfway along the arc, on the long or short spikes' oval.



		return { // What: Spike Return. Why: The card draws each spike and grows it from its base. How: This joins its points and its base's midpoint into SVG strings.


			oriStr : `${ ( basOneArr[ 0 ] + basTwoArr[ 0 ] ) / 2 } ${ ( basOneArr[ 1 ] + basTwoArr[ 1 ] ) / 2 }`, // What: Origin String. Why: A spike grows out from its base. How: This is its base's midpoint, as GSAP's svgOrigin reads it.
			poiStr : `${ basOneArr.join( ',' ) } ${ tipPoiArr.join( ',' ) } ${ basTwoArr.join( ',' ) }`        // What: Points String. Why: A spike is a triangle. How: This lists its base's start, its tip, and its base's end, as an SVG polygon reads them.


		};


	} );


};

// #endregion spiPolFun



const SPI_POL_ARR = spiPolFun(); // What: Spike Polygon Array. Why: The bubble's spikes never change. How: This builds them once, when the card's code loads.

const TAI_POI_STR = [ elpPoiFun( BUB_GEO_OBJ.taiStaNum, BUB_GEO_OBJ.bodXcoNum, BUB_GEO_OBJ.bodYcoNum ), [ BUB_GEO_OBJ.taiXcoNum, BUB_GEO_OBJ.taiYcoNum ], elpPoiFun( BUB_GEO_OBJ.taiEndNum, BUB_GEO_OBJ.bodXcoNum, BUB_GEO_OBJ.bodYcoNum ) ].map( ( poiValArr ) => poiValArr.join( ',' ) ).join( ' ' ); // What: Tail Points String. Why: The tail is a long triangle from the body's edge to the doorway. How: This lists its base's start, its tip, and its base's end, as an SVG polygon reads them.



// #region droLetFun

/**
 * droLetFun = Drop Letters Function
 *
 * @summary
 * Adds one line of lettering to the timeline, starting at the given
 * position: each letter, one after another, falls from above into its place,
 * squashes as it lands, lights up in the next bulb color, and springs back
 * to its full height with a small tilt while it flickers like a bulb coming
 * on. The letters wait hidden until their turn, and stay lit and tilted
 * after it.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param timLinObj - Timeline Object: The card's timeline.
 * @param chaEleArr - Character Element Array: The line's letters, as
 *                    SplitText wraps them.
 * @param bulColArr - Bulb Color Array: The lit colors the letters take in
 *                    turn.
 * @param posValStr - Position Value String: Where on the timeline the line
 *                    starts, as GSAP reads a position.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * droLetFun(timLinObj, chaEleArr, bulColArr, '+=0.64') // => void
 * ```
 *
*/

const droLetFun = ( timLinObj : gsap.core.Timeline, chaEleArr : Element[], bulColArr : string[], posValStr : string ) : void => { // What: Drop Letters Function. Why: Every line of lettering drops in the same way. How: This adds a small timeline per letter, each a stagger after the last.


	const accEasStr = gsaEasFun( 'acc' );   // What: Accelerate Easing String. Why: A falling letter speeds up until it lands. How: This registers the accelerate token and keeps its GSAP name.
	const bouEasStr = gsaEasFun( 'bou' );   // What: Bounce Easing String. Why: A landed letter springs back past its height before it settles. How: This registers the bounce token and keeps its GSAP name.
	const decEasStr = gsaEasFun( 'dec' );   // What: Decelerate Easing String. Why: The squash slows as it bottoms out. How: This registers the decelerate token and keeps its GSAP name.
	const droPixNum = rhyPixFun( 'p08' );   // What: Drop Pixel Number. Why: Each letter falls from well above its place. How: This is the vertical rhythm's Base Plus 8 step, about 138px. // Vertical Rhythm Base Plus 8 ~= 138.199px
	const falDurNum = durSecFun( 'p02' );   // What: Fall Duration Number. Why: The fall is quick, like a dropped toy. How: This is the duration scale's Base Plus 2 step, about 277ms, in seconds. // Duration Animation Base Plus 2 ~= 277.0ms
	const fliDurNum = durSecFun( 'p03' );   // What: Flicker Duration Number. Why: A bulb flickers a few times as it comes on. How: This is the duration scale's Base Plus 3 step, about 367ms, in seconds, the whole flicker's length. // Duration Animation Base Plus 3 ~= 366.9ms
	const rebDurNum = durSecFun( 'p03' );   // What: Rebound Duration Number. Why: The spring back is a little slower than the fall, so it reads as bouncy. How: This is the duration scale's Base Plus 3 step, about 367ms, in seconds. // Duration Animation Base Plus 3 ~= 366.9ms
	const squDurNum = durSecFun( 'm03' );   // What: Squash Duration Number. Why: The squash is a blink on landing. How: This is the duration scale's Base Minus 3 step, about 67.9ms, in seconds. // Duration Animation Base Minus 3 ~= 67.9ms
	const staGapNum = durSecFun( 'm02' );   // What: Stagger Gap Number. Why: The letters drop one after another. How: This is the duration scale's Base Minus 2 step, about 90ms, in seconds, between each letter's start. // Duration Animation Base Minus 2 ~= 89.9ms
	const sqhSclNum = cdnPowFun( -1 );      // What: Squash Height Number. Why: A landing letter squashes to about three quarters of its height. How: This is the core design number to the power of -1, about 0.755. // Core-Design-Number to the Power of -1 ~= 0.755
	const sqwSclNum = 1.15;                 // What: Squash Width Number. Why: A squashed letter bulges sideways. How: This widens it 15%, a literal since the only steps within 10% are 1, which would undo the bulge, and about 1.32, far too wide.
	const linTimObj = gsap.timeline();      // What: Line Timeline Object. Why: The line's letters drop on their own schedule inside the card's. How: This holds them, and is added to the card's timeline at the line's position.



	chaEleArr.forEach( ( chaEleObj, chaIndNum ) => { // What: Letter Loop. Why: Each letter drops on its own, a stagger after the one before. How: This builds a small timeline per letter and adds it to the line's.


		const letTimObj = gsap.timeline();                                                                        // What: Letter Timeline Object. Why: A letter's fall, squash, and spring play in order. How: This holds the letter's steps.
		const tilAngNum = ( chaIndNum % 2 === 0 ? -1 : 1 ) * cdnPowFun( TIL_POW_ARR[ chaIndNum % TIL_POW_ARR.length ] ); // What: Tilt Angle Number. Why: Each letter settles a little crooked, alternating left and right. How: This is the core design number to the letter's tilt power, about 1.75 to 3.08 degrees, negated for every other letter.


		letTimObj.from( chaEleObj, { autoAlpha : 0, duration : falDurNum, ease : accEasStr, y : droPixNum * -1 } );                                       // What: Fall Step. Why: The letter drops into its place. How: This brings it in from above, hidden until it starts.
		letTimObj.to( chaEleObj, { duration : squDurNum, ease : decEasStr, scaleX : sqwSclNum, scaleY : sqhSclNum, transformOrigin : '50% 100%' } );       // What: Squash Step. Why: The letter lands with a squish. How: This flattens and widens it from its bottom edge.
		letTimObj.set( chaEleObj, { color : bulColArr[ chaIndNum % bulColArr.length ] } );                                                                // What: Light Step. Why: Each letter lights up like a bulb as it lands. How: This sets the next bulb color.
		letTimObj.to( chaEleObj, { duration : rebDurNum, ease : bouEasStr, rotation : tilAngNum, scaleX : 1, scaleY : 1 } );                                // What: Spring Step. Why: The letter bounces back to its height and settles crooked. How: This returns its scale past its height and back, tilting it as it goes.
		letTimObj.to( chaEleObj, { duration : fliDurNum, ease : 'none', keyframes : { opacity : [ 1, cdnPowFun( -4 ), 1, cdnPowFun( -2 ), 1 ] } }, '<' ); // What: Flicker Step. Why: A bulb flickers as it comes on. How: Alongside the spring, this dims the letter to about a third, back, to about half, and back. // Core-Design-Number to the Power of -4 ~= 0.325, Core-Design-Number to the Power of -2 ~= 0.570


		linTimObj.add( letTimObj, chaIndNum * staGapNum ); // What: Letter Add Call. Why: The letters drop one after another. How: This starts each a stagger after the one before.


	} );



	timLinObj.add( linTimObj, posValStr ); // What: Line Add Call. Why: The line plays at its place in the card. How: This adds its timeline at the given position.


};

// #endregion droLetFun

// #endregion Helpers





// #region Components

// #region MecCarCom

/**
 * MecCarCom = Merry-Ernest-Christmas Card Component
 *
 * @summary
 * The Merry Ernest Christmas card: Ernest's house filling the screen, the
 * greeting in its upper corner, the speech bubble pointing at the doorway, and
 * the sign-off in its lower right corner. Its one GSAP timeline is built in
 * useGSAP when the card opens, so leaving the card or replaying it reverts
 * every tween and split. The greeting adds the recipient's name when the link
 * carries ?name=, and the "From" sign-off shows only when it carries ?from=.
 * An upright screen takes the house's upright cut and any other a full copy by
 * its size, switching when a phone turns.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's house, lettering, and speech bubble.
 *
 * @example
 * ```tsx
 * MecCarCom() // => <MecCarCom />
 * ```
 *
*/

function MecCarCom () : JSX.Element {


	const bubPopRef = useRef< HTMLDivElement >( null );     // What: Bubble Pop Reference. Why: The bubble springs out and wobbles. How: This holds the box the timeline scales and turns.
	const bubVisRef = useRef< HTMLSpanElement >( null );    // What: Bubble Visible Reference. Why: The phrase's words pop in one at a time. How: This holds the span SplitText splits.
	const carDivRef = useRef< HTMLDivElement >( null );     // What: Card Div Reference. Why: The timeline's selectors and cleanup are scoped to the card, and its colors are read from its root. How: This holds the card's root.
	const greTitRef = useRef< HTMLHeadingElement >( null ); // What: Greeting Title Reference. Why: The greeting drops in by letter. How: This holds the heading.
	const senVisRef = useRef< HTMLSpanElement >( null );    // What: Sender Visible Reference. Why: The "From" line drops in by letter. How: This holds the span SplitText splits, or nothing without a sender.
	const spiGroRef = useRef< SVGGElement >( null );        // What: Spike Group Reference. Why: The spikes ripple out one after another. How: This holds the group that draws them.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.
	const uprScrBoo = useUprScrFun();          // What: Upright Screen Boolean. Why: An upright screen shows only the middle of the house. How: This follows the upright media query.



	// #region Ernest Timeline

	/**
	 * merry-ernest-christmas-card.tsx = Ernest Timeline
	 *
	 * @summary
	 * The card's one timeline: after a pause, the greeting drops in by letter;
	 * after another, the "From" sign-off, when the link carries it, and the
	 * letters start to twinkle; and after a last pause the bubble springs out
	 * of its tail's tip, turning upright as it grows, its spikes ripple out
	 * around its edge from the tail, and its words pop in one at a time. Then
	 * it starts a slow wobble that never ends. Under reduced motion the
	 * timeline jumps straight to its end, and neither the twinkle nor the
	 * wobble starts.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Ernest Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const bouEasStr = gsaEasFun( 'bou' );                                                              // What: Bounce Easing String. Why: The bubble, its spikes, and its words spring past their size before they settle. How: This registers the bounce token and keeps its GSAP name.
		const bubSplObj = SplitText.create( bubVisRef.current, { aria : 'none', type : 'words' } );         // What: Bubble Split Object. Why: The phrase pops in one word at a time. How: This wraps the visible copy's words, adding no labels, since a hidden copy speaks for it.
		const inoEasStr = gsaEasFun( 'ino' );                                                              // What: In-Out Easing String. Why: The wobble eases into and out of each swing. How: This registers the in-out token and keeps its GSAP name.
		const pauPosStr = `+=${ durSecFun( 'p05' ) }`;                                                     // What: Pause Position String. Why: Each line, and the bubble, waits a moment after the one before. How: This GSAP position starts a step the duration scale's Base Plus 5 step, about 644ms, after the last ends. // Duration Animation Base Plus 5 ~= 643.9ms
		const rooStyObj = getComputedStyle( carDivRef.current! );                                         // What: Root Style Object. Why: The bulb colors are the card's own tokens. How: This reads the card root's computed style. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words, chars' } );                // What: Title Split Object. Why: The greeting drops in one letter at a time. How: This wraps its words and letters, labeling the heading with its full text.
		const timLinObj = gsap.timeline();                                                                 // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.

		const bulColArr = BUL_COL_ARR.map( ( tokNamStr ) => rooStyObj.getPropertyValue( tokNamStr ).trim() ); // What: Bulb Color Array. Why: GSAP tweens a color it's given, not a token's name. How: This reads each bulb token's value from the card's root.


		droLetFun( timLinObj, titSplObj.chars, bulColArr, pauPosStr ); // What: Greeting Drop Call. Why: The greeting comes first. How: After a pause, this drops it in by letter.



		const senChaArr = senVisRef.current ? SplitText.create( senVisRef.current, { aria : 'none', type : 'words, chars' } ).chars : []; // What: Sender Character Array. Why: The "From" sign-off drops in and twinkles by letter, when the link carries a sender. How: This splits its visible copy, adding no labels since a hidden copy speaks for it, or is empty without one.


		if ( senChaArr.length > 0 ) droLetFun( timLinObj, senChaArr, bulColArr, pauPosStr ); // What: Sender Line Drop Call. Why: The card is signed before the bubble pops, when the link carries a sender. How: After a pause, this drops its letters in.



		// #region Twinkle Loop

		/**
		 * merry-ernest-christmas-card.tsx = Twinkle Loop
		 *
		 * @summary
		 * Once the greeting and sign-off are in, a few of their letters keep
		 * flickering, like loose bulbs on a string of lights, slowly enough
		 * not to blink. About every two seconds a round picks three letters at
		 * random, a fresh three each time, and each dims to about a third,
		 * back, to about half, and back over about a second and a half,
		 * starting at a random moment in the round's first two thirds of a
		 * second so the three don't flicker together. It never ends, and never
		 * starts under reduced motion.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		const twiChaArr = [ ...titSplObj.chars, ...senChaArr ]; // What: Twinkle Character Array. Why: Any letter of the greeting or sign-off can twinkle. How: This lists them all.

		const twiRouFun = () => { for ( const chaEleObj of gsap.utils.shuffle( [ ...twiChaArr ] ).slice( 0, TWI_COU_NUM ) ) gsap.to( chaEleObj, { delay : gsap.utils.random( 0, durSecFun( 'p05' ) ), duration : durSecFun( 'p08' ), keyframes : { easeEach : inoEasStr, opacity : [ 1, cdnPowFun( -4 ), 1, cdnPowFun( -2 ), 1 ] }, overwrite : 'auto' } ); }; // What: Twinkle Round Function. Why: Each round flickers a fresh few letters. How: This shuffles a copy of the letters, takes the first three, and flickers each over a Base Plus 8 step, after a random wait of up to a Base Plus 5 step, outside the card's GSAP context, so the hook's cleanup kills them by their letters. // Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Plus 8 ~= 1,497.0ms, Core-Design-Number to the Power of -4 ~= 0.325, Core-Design-Number to the Power of -2 ~= 0.570
		const twiTweObj = gsap.to( {}, { duration : durSecFun( 'p09' ), onRepeat : twiRouFun, onStart : twiRouFun, paused : true, repeat : -1 } ); // What: Twinkle Tween Object. Why: The rounds repeat for as long as the card is open. How: This empty tween runs a round as it starts and each time it repeats, every Base Plus 9 step, held paused until the lettering is in. // Duration Animation Base Plus 9 ~= 1,983.1ms


		timLinObj.call( () => { if ( !redMotFun() ) twiTweObj.play(); } ); // What: Twinkle Start Call. Why: The letters twinkle once the lettering is in, but never under reduced motion. How: This plays the paused rounds when the timeline reaches this point.

		// #endregion Twinkle Loop



		// #region Bubble Pop

		/**
		 * merry-ernest-christmas-card.tsx = Bubble Pop
		 *
		 * @summary
		 * The bubble springs out of its tail's tip, which its box turns and
		 * scales around, from nothing and tipped about 22 degrees to full size
		 * upright. As it grows, its spikes ripple out one after another
		 * around the edge, each growing from its own base. Then its words pop
		 * in, each tipped about 9.5 degrees the other way from the last, and
		 * once they're in, the wobble starts unless reduced motion is on.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		const popAngNum = cdnPowFun( 11 );     // What: Pop Angle Number. Why: The bubble twists upright as it springs out. How: This is the core design number to the power of 11, about 22.0 degrees. // Core-Design-Number to the Power of 11 ~= 22.043
		const spiEleArr = Array.from( spiGroRef.current!.children ); // What: Spike Element Array. Why: The spikes ripple out one by one. How: This lists the group's polygons, in order around the edge. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const worAngNum = cdnPowFun( 8 );      // What: Word Angle Number. Why: Each word pops in from a small tilt. How: This is the core design number to the power of 8, about 9.48 degrees. // Core-Design-Number to the Power of 8 ~= 9.482

		const wobTweObj = gsap.to( bubPopRef.current, { duration : durSecFun( 'p08' ), ease : inoEasStr, paused : true, repeat : -1, rotation : cdnPowFun( 3 ), yoyo : true } ); // What: Wobble Tween Object. Why: The bubble keeps rocking, as if Ernest is still talking. How: This rocks it about 2.32 degrees and back, each swing the duration scale's Base Plus 8 step, about 1.50s, held paused until the bubble is in. // Duration Animation Base Plus 8 ~= 1,497.0ms, Core-Design-Number to the Power of 3 ~= 2.325


		timLinObj.from( bubPopRef.current, { duration : durSecFun( 'p04' ), ease : bouEasStr, rotation : popAngNum, scale : 0 }, pauPosStr ); // What: Bubble Spring Step. Why: The bubble springs out of the doorway. How: After a pause, this grows it from nothing around its tail's tip over the duration scale's Base Plus 4 step, about 486ms, turning it upright. // Duration Animation Base Plus 4 ~= 486.1ms

		timLinObj.from( spiEleArr, { duration : durSecFun( 'p01' ), ease : bouEasStr, scale : 0, stagger : durSecFun( 'm05' ), svgOrigin : ( spiIndNum : number ) => SPI_POL_ARR[ spiIndNum ].oriStr }, `<+=${ durSecFun( 'm03' ) }` ); // What: Spike Ripple Step. Why: The spikes ripple out around the edge while the bubble is still springing, so it never sits as a bare oval. How: A Base Minus 3 step into the spring, this grows each spike from its base over a Base Plus 1 step, each a Base Minus 5 step after the last. // Duration Animation Base Minus 3 ~= 67.9ms, Duration Animation Base Plus 1 ~= 209.1ms, Duration Animation Base Minus 5 ~= 38.7ms

		timLinObj.from( bubSplObj.words, { duration : durSecFun( 'p02' ), ease : bouEasStr, rotation : ( worIndNum : number ) => ( worIndNum % 2 === 0 ? -1 : 1 ) * worAngNum, scale : 0, stagger : durSecFun( 'bas' ) } ); // What: Word Pop Step. Why: The phrase pops in one word at a time. How: This grows each word from nothing over a Base Plus 2 step, a base step after the last, from a tilt alternating left and right. // Duration Animation Base Plus 2 ~= 277.0ms, Duration Animation Base ~= 157.8ms

		timLinObj.call( () => { if ( !redMotFun() ) wobTweObj.play(); } ); // What: Wobble Start Call. Why: The bubble rocks once it's in, but never under reduced motion. How: This plays the paused wobble when the timeline reaches its end.

		// #endregion Bubble Pop






		if ( redMotFun() ) timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: A visitor who asked for less motion should see the finished card at once. How: This jumps the timeline to its end.



		return () => gsap.killTweensOf( twiChaArr ); // What: Twinkle Cleanup Return. Why: A round's flickers are made outside the card's context, so reverting it won't stop them. How: This returns the function that kills every tween on the twinkling letters, which GSAP runs as it reverts the timeline.


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Ernest Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.mecCarDiv }
		>{ /* What: Merry-Ernest-Christmas Card Div Element. Why: The card fills the screen, its house, lettering, and bubble stacked in it. How: This holds them all and sets the colors and sizes they share. */ }


			<img
				className={ cssModObj.houBacIma }

				fetchPriority='high' // What: Fetch Priority. Why: The house is the card's largest first image. How: This asks the browser to fetch it ahead of its other downloads, as the card's raw page preloads it.
				height={ 1472 } // What: Intrinsic Height. Why: The page shouldn't shift while the image loads. How: This is the house's height in pixels, which every copy shares at full size.
				sizes={ uprScrBoo ? undefined : 'max(100vw, 186vh)' } // What: House Sizes. Why: The browser picks a copy before it lays the page out, so it has to be told how wide the house shows. How: On a wide screen, this gives its width as covering the screen, the larger of the screen's width and 1.86 times its height, the house's shape; an upright screen takes one copy and needs none.
				src={ uprScrBoo ? houPorUrl : houFulUrl } // What: House Source. Why: An upright screen shows only the house's middle. How: This takes the upright cut there and the full copy elsewhere.
				srcSet={ uprScrBoo ? undefined : `${ houMedUrl } 2008w, ${ houFulUrl } 2737w` } // What: House Source Set. Why: A screen of ordinary density needs only the 1,920px copy. How: On a wide screen, this offers the two copies by width.
				width={ uprScrBoo ? 1104 : 2737 } // What: Intrinsic Width. Why: The page shouldn't shift while the image loads. How: This is the upright cut's width on an upright screen and the full copy's elsewhere.

				alt="Ernest's house decorated for Christmas, with reindeer on the roof, strings of lights, and a mailbox reading Ernest"
			/>{ /* What: House Background Image Element. Why: The card plays over a still of Ernest's house. How: This covers the screen with it, centered on the doorway. */ }



			<div className={ cssModObj.greStaDiv }>{ /* What: Greeting Stack Div Element. Why: The greeting sits in the upper corner, clear of the doorway. How: This holds it at the upper left, centered across the top on an upright screen. */ }


				<h1
					ref={ greTitRef }

					className={ cssModObj.greTitHea }
				>Merry Ernest Christmas{ namParStr ? `, ${ namParStr }!` : '' }</h1>{ /* What: Greeting Title Heading Element. Why: The greeting leads the card, as the page's h1, made out to its recipient. How: This holds the words the timeline drops in by letter, adding the recipient's name and an exclamation mark when the link carries one. */ }


			</div>



			{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


				<p className={ cssModObj.senLinPar }>{ /* What: Sender Line Paragraph Element. Why: The card is signed by its sender, in the lower right corner like a real card. How: This holds the "From" line's visible copy and its hidden copy. */ }


					<span
						ref={ senVisRef }

						aria-hidden='true'
					>From { froParStr }</span>{ /* What: Sender Visible Span Element. Why: Split into letters, the line would be read out one letter at a time. How: This shows the copy the timeline drops in, hidden from screen readers. */ }

					<span className={ cssModObj.scrReaSpa }>From { froParStr }</span>{ /* What: Screen Reader Span Element. Why: Screen readers should hear the line whole. How: This holds the same line, hidden from view. */ }


				</p>


			) }



			<div
				className={ cssModObj.speBubDiv }

				data-preview-hide-layer='' // What: Preview Hide Layer. Why: The link preview moves the greeting into the center square some apps crop to, where the bubble would cover it. How: The link preview script hides this element while it captures.
			>{ /* What: Speech Bubble Div Element. Why: Ernest calls out from the doorway. How: This places the bubble with its tail's tip on the doorway, tilted. */ }


				<div
					ref={ bubPopRef }

					className={ cssModObj.bubPopDiv }
				>{ /* What: Bubble Pop Div Element. Why: The bubble springs out and wobbles around its tail's tip. How: This holds its drawing and its words, scaled and turned by the timeline. */ }


					<svg
						className={ cssModObj.speBubSvg }

						viewBox='0 0 410 270'

						aria-hidden='true'
					>{ /* What: Speech Bubble SVG Element. Why: The bubble is a spiky oval with a tail, decoration a screen reader should skip. How: This draws the tail, the spikes, and the body in the bubble's own box. */ }


						<polygon
							className={ cssModObj.bubEdgPol }

							points={ TAI_POI_STR }
						/>{ /* What: Bubble Edge Polygon Element. Why: The tail points at the doorway. How: This draws the long triangle from the body's edge to the bubble's tip. */ }


						<g ref={ spiGroRef }>{ /* What: Spike Group Element. Why: The spikes ripple out one by one. How: This holds them in order around the edge. */ }


							{ SPI_POL_ARR.map( ( spiPolObj ) => ( // What: Spike Map Call. Why: Every spike is drawn the same way. How: This renders one triangle per spike, keyed by its points.


								<polygon
									key={ spiPolObj.poiStr }

									className={ cssModObj.bubEdgPol }

									points={ spiPolObj.poiStr }
								/> // What: Bubble Edge Polygon Element. Why: The spikes make the bubble's edge playful. How: This draws one spike standing on the body's edge.


							))}


						</g>


						<ellipse
							className={ cssModObj.bubBodEll }

							cx={ BUB_GEO_OBJ.cenXcoNum }
							cy={ BUB_GEO_OBJ.cenYcoNum }
							rx={ BUB_GEO_OBJ.bodXcoNum }
							ry={ BUB_GEO_OBJ.bodYcoNum }
						/>{ /* What: Bubble Body Ellipse Element. Why: The phrase sits on a plain oval, which hides the spikes' and tail's bases. How: This draws the body over them, on the oval the spikes stand on. */ }


					</svg>


					<p className={ cssModObj.bubTexPar }>{ /* What: Bubble Text Paragraph Element. Why: The bubble carries Ernest's catch phrase. How: This holds the phrase's visible copy and its hidden copy, centered on the body. */ }


						<span
							ref={ bubVisRef }

							aria-hidden='true'
						>Know what I mean,<br />Vern?</span>{ /* What: Bubble Visible Span Element. Why: Split into words, the phrase would be read out a word at a time. How: This shows the copy the timeline pops in, its name on a line of its own, hidden from screen readers. */ }

						<span className={ cssModObj.scrReaSpa }>{ BUB_TEX_STR }</span>{ /* What: Screen Reader Span Element. Why: Screen readers should hear the phrase whole. How: This holds the same phrase, hidden from view. */ }


					</p>


				</div>


			</div>


		</div>


	);


}

// #endregion MecCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugin and React hook have to be registered before the timeline uses them. How: This registers both once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { MecCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


