


// #region Imports

import cssModObj from './merry-grumpmas-card.module.css'; // What: CSS Module Object. Why: The card's den, bubbles, and lettering are styled in its own module. How: This maps each class name in merry-grumpmas-card.module.css to its scoped name.


import { ARM_SHA_ARR     } from './grump-drawing.ts';         // What: Arm Shapes Array. Why: The grump reads from his planner. How: These draw the planner and the arms holding it.
import { BOD_SHA_ARR     } from './grump-drawing.ts';         // What: Body Shapes Array. Why: The grump never leaves his armchair. How: These draw the chair and his body in it.
import { BRO_SHA_ARR     } from './grump-drawing.ts';         // What: Brow Shapes Array. Why: The grump scowls. How: These draw both brows.
import { bubSeqFun       } from '../../ui/speech-bubbles.ts'; // What: Bubble Sequence Function. Why: The lines come and go two at a time. How: This adds each bubble's arrival and departure to the timeline.
import { cdnPowFun       } from '../../utils/rhythm.ts';      // What: Core-Design-Number Power Function. Why: The nods, tilts, and glances sit on the scale as powers of the core design number. How: This returns that power.
import { durSecFun       } from '../../utils/rhythm.ts';      // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { FRO_SHA_ARR     } from './grump-drawing.ts';         // What: Frown Shapes Array. Why: The grump scowls. How: These draw his turned-down mouth.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';      // What: GSAP Easing Function. Why: The timeline uses the site's easing tokens. How: This registers a token's curve with GSAP and returns its name.
import { gsap            } from 'gsap';                       // What: GSAP. Why: The whole card plays from one timeline. How: This builds it and registers the plugins.
import { HEA_SHA_ARR     } from './grump-drawing.ts';         // What: Head Shapes Array. Why: The grump has a face for every entry. How: These draw his head, horns, and snout.
import { LID_SHA_ARR     } from './grump-drawing.ts';         // What: Lid Shapes Array. Why: The grump's eyes are half closed. How: These draw both lids.
import { PUP_SHA_ARR     } from './grump-drawing.ts';         // What: Pupil Shapes Array. Why: The grump glances up from his planner. How: These draw both pupils.
import { redMotFun       } from '../../utils/motion.ts';      // What: Reduced Motion Function. Why: A visitor who asked for less motion should see the finished card at once. How: This is true when they did.
import { SCA_SHA_ARR     } from './grump-drawing.ts';         // What: Scarf Shapes Array. Why: The grump wears the scarf he denies knitting. How: These wrap it around his neck.
import { ShaLisCom       } from '../../ui/shape-list.tsx';    // What: Shape List Component. Why: The scene is drawn as flat shapes. How: This paints a list of them.
import { SMI_SHA_ARR     } from './grump-drawing.ts';         // What: Smile Shapes Array. Why: The grump's last line gives him away. How: These draw his grin.
import { SplitText       } from 'gsap/SplitText';             // What: Split Text. Why: The greeting lands one letter at a time. How: This GSAP plugin wraps each letter so it can animate on its own.
import { TRE_BUL_ARR     } from './grump-drawing.ts';         // What: Tree Bulb Array. Why: The little tree lights up. How: These draw its bulbs.
import { TRE_SHA_ARR     } from './grump-drawing.ts';         // What: Tree Shapes Array. Why: The grump did put up a tree, barely. How: These draw the twig in its pot.
import { useGSAP         } from '@gsap/react';                // What: Use GSAP Hook. Why: The timeline has to be undone when the card leaves. How: This runs it after render and reverts it on unmount.
import { useRef          } from 'react';                      // What: Use Reference Hook. Why: The timeline moves real elements. How: This holds each one.
import { useSearchParams } from 'react-router';               // What: Use Search Parameters Hook. Why: A shared link can carry names. How: This reads the address's query.
import { WIN_FRA_ARR     } from './grump-drawing.ts';         // What: Window Frame Array. Why: The den has a window. How: These draw its frame and sill.
import { WIN_SNO_ARR     } from './grump-drawing.ts';         // What: Window Snow Array. Why: It's snowing outside. How: These are its flakes.


import type { CSSProperties } from 'react'; // What: CSS Properties. Why: Each bubble's spot is handed to its style as custom properties. How: This types that object.
import type { JSX           } from 'react'; // What: JSX. Why: Components declare what they return. How: This types it.

// #endregion Imports



/**
 * merry-grumpmas-card.tsx = Merry Grumpmas Card
 *
 * @summary
 * A Christmas card about a monster of the site's own, a horned, plum-furred
 * grump who reads the day's plans out of his planner from his armchair. His
 * seven entries come and go in spiky speech bubbles beside or above him,
 * never more than two at a time, and he glances up from the page with each.
 * On the last one he lowers the planner and grins, his twig of a tree lights
 * up, and the greeting lands, signed by its sender. The drawing's shapes
 * live in grump-drawing.ts, and the card's styles and fonts in its own
 * module.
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
 * The planner's entries, in the order they're read. Every row is one line:
 *
 *  - `acrNum` (Number): How far across the bubbles' room it sits, as the
 *    share of the free width on its left, 0 to 1.
 *
 *  - `dowNum` (Number): How far down the bubbles' room it sits, as the share
 *    of the free height above it, 0 to 1. Lines that show together take
 *    opposite halves.
 *
 *  - `linStr` (String): What he reads, as the bubble shows it.
 *
 *  - `steStr` (String): The duration step its reading time allows per word.
 *    A short line needs a slower step, or it would go by too fast.
 *
 *  - `tilNum` (Number): The bubble's turn in degrees, negative to the left.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const LIN_REC_ARR = [ // What: Line Record Array. Why: The bubbles, their hidden copy, and their timing all read the same lines. How: These are the seven, in order.


	{ acrNum : 0.2,  dowNum : 0.05, linStr : '3:00 Sigh at the snow.',         steStr : 'p02', tilNum : -3 }, // What: Snow Row. Why: The day starts as it means to go on. How: This opens the card, high on the left.
	{ acrNum : 0.75, dowNum : 0.85, linStr : '3:45 Glare at the carolers.',    steStr : 'p02', tilNum : 2  }, // What: Carolers Row. Why: He has no time for singing. How: This sits low on the right.
	{ acrNum : 0.7,  dowNum : 0,    linStr : '4:15 Knit a scarf. Deny it.',    steStr : 'p01', tilNum : 3  }, // What: Scarf Row. Why: He's wearing the evidence. How: This sits high on the right.
	{ acrNum : 0.1,  dowNum : 0.8,  linStr : '5:00 Nap. Angrily.',             steStr : 'p04', tilNum : -2 }, // What: Nap Row. Why: Even his rest is cross. How: This sits low on the left.
	{ acrNum : 0.3,  dowNum : 0.1,  linStr : '5:30 Argue with the toaster.',   steStr : 'p02', tilNum : -2 }, // What: Toaster Row. Why: The toaster started it. How: This sits high, left of the middle.
	{ acrNum : 0.9,  dowNum : 0.9,  linStr : '6:15 Count my grudges. Twice.',  steStr : 'p02', tilNum : 3  }, // What: Grudges Row. Why: He keeps a careful list. How: This sits low on the far right.
	{ acrNum : 0.4,  dowNum : 0.15, linStr : 'Christmas? I’ll pencil you in!', steStr : 'p04', tilNum : -3 }  // What: Christmas Row. Why: He'd never admit he was looking forward to it. How: This ends the lines, high in the middle.


];

// #endregion LIN_REC_ARR

// #endregion Constants



// #region Helpers

// #region spiPoiFun

/**
 * spiPoiFun = Spike Point Function
 *
 * @summary
 * The outline every bubble shares, a ring of spikes in a box 200 by 100 that
 * stretches to each bubble's size. Long and short spikes alternate around
 * it, and one is drawn out into a pointer toward the grump.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param poiTipNum - Pointer Tip Number: Which point in the ring becomes the
 *                    pointer's tip, counted clockwise from the right. It has
 *                    to be odd, since the even ones are notches.
 * @param tipPoiStr - Tip Point String: Where the pointer's tip sits in the
 *                    box, as a polygon reads a point.
 *
 * @returns The outline's points, as an SVG polygon reads them.
 *
 * @example
 * ```ts
 * spiPoiFun(11, '104,126') // => '178.0,50.0 196.3,56.7 ...'
 * ```
 *
*/

const spiPoiFun = ( poiTipNum : number, tipPoiStr : string ) : string => { // What: Spike Point Function. Why: The outline is worked out once, when the card's code loads. How: This walks around the box's middle, out to a spike's tip and back with every two steps.


	const poiCouNum = 44; // What: Point Count Number. Why: The edge needs enough spikes to look prickly. How: This is twice the spike count, a tip and a notch for each.



	return Array.from( Array( poiCouNum ).keys(), ( poiIndNum ) => { // What: Spike Points Return. Why: Every point is worked out the same way. How: This places each by its angle, clockwise from the right.


		if ( poiIndNum === poiTipNum ) return tipPoiStr; // What: Pointer Tip Check. Why: The pointer reaches well past the other spikes. How: This puts its tip where the caller asks.



		const angRadNum = poiIndNum / poiCouNum * Math.PI * 2;     // What: Angle Radian Number. Why: The points go around the middle. How: This is the point's share of a full turn.
		const isaLonBoo = poiIndNum % 4 === 1;                     // What: Is-A Long Boolean. Why: The spikes alternate long and short. How: This is true for every other tip.
		const isaTipBoo = poiIndNum % 2 === 1;                     // What: Is-A Tip Boolean. Why: Tips and notches take turns. How: This is true for every odd point.

		const radXcoNum = isaTipBoo ? ( isaLonBoo ? 99 : 90 ) : 80; // What: Radius X-Coordinate Number. Why: A tip reaches farther out than a notch. How: This is the point's distance from the middle, across.
		const radYcoNum = isaTipBoo ? ( isaLonBoo ? 50 : 45 ) : 37; // What: Radius Y-Coordinate Number. Why: A tip reaches farther out than a notch. How: This is the point's distance from the middle, down.



		return `${ ( 100 + radXcoNum * Math.cos( angRadNum ) ).toFixed( 1 ) },${ ( 50 + radYcoNum * Math.sin( angRadNum ) ).toFixed( 1 ) }`; // What: Point Return. Why: A polygon lists its points as pairs. How: This joins the two coordinates.


	} ).join( ' ' );


};

// #endregion spiPoiFun



const DOW_POI_STR = spiPoiFun( 11, '104,126' ); // What: Down Points String. Why: On an upright screen the grump sits below the bubbles. How: This draws the outline with its pointer at the bottom.
const LEF_POI_STR = spiPoiFun( 19, '-14,92' );  // What: Left Points String. Why: On a wide screen the grump sits left of the bubbles. How: This draws the outline with its pointer at the lower left.

// #endregion Helpers



// #region Components

// #region GruCarCom

/**
 * GruCarCom = Grump Card Component
 *
 * @summary
 * The Merry Grumpmas card: the den's wall and floor, the window, the tree,
 * the grump in his armchair, his entries' bubbles, and the greeting, stacked
 * from back to front. Its one GSAP timeline is built in useGSAP when the
 * card opens, so leaving the card or replaying it reverts every tween. The
 * greeting adds the recipient's name when the link carries ?name=, and the
 * sign-off shows only when it carries ?from=. The bubbles are hidden from
 * screen readers, which read the same lines from a hidden copy instead,
 * whole and whenever they like.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's den, grump, bubbles, and lettering.
 *
 * @example
 * ```tsx
 * GruCarCom() // => <GruCarCom />
 * ```
 *
*/

function GruCarCom () : JSX.Element {


	const armGroRef = useRef< SVGGElement >( null );          // What: Arm Group Reference. Why: The grump lowers his planner at the end. How: This holds it and the arms holding it.
	const broGroRef = useRef< SVGGElement >( null );          // What: Brow Group Reference. Why: The grump's brows lift with his glances. How: This holds both.
	const bubZonRef = useRef< HTMLDivElement >( null );       // What: Bubble Zone Reference. Why: The bubbles come and go in turn. How: This holds the box they're all in.
	const bulGroRef = useRef< SVGGElement >( null );          // What: Bulb Group Reference. Why: The tree lights up at the end. How: This holds its bulbs.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const froGroRef = useRef< SVGGElement >( null );          // What: Frown Group Reference. Why: The grump stops scowling. How: This holds his frown.
	const greTitRef = useRef< HTMLHeadingElement >( null );   // What: Greeting Title Reference. Why: The greeting lands at the end. How: This holds the heading SplitText splits.
	const heaGroRef = useRef< SVGGElement >( null );          // What: Head Group Reference. Why: The grump nods as he reads. How: This holds his whole head.
	const lidGroRef = useRef< SVGGElement >( null );          // What: Lid Group Reference. Why: The grump's eyes open wider at the end. How: This holds both lids.
	const pupGroRef = useRef< SVGGElement >( null );          // What: Pupil Group Reference. Why: The grump glances up from the page. How: This holds both pupils.
	const senLinRef = useRef< HTMLParagraphElement >( null ); // What: Sender Line Reference. Why: The sign-off comes last. How: This holds it, or nothing without a sender.
	const smiGroRef = useRef< SVGGElement >( null );          // What: Smile Group Reference. Why: The grump grins at the end. How: This holds his grin.
	const snoGroRef = useRef< SVGGElement >( null );          // What: Snow Group Reference. Why: It snows outside the window. How: This holds both copies of the flakes.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.



	// #region Grump Timeline

	/**
	 * merry-grumpmas-card.tsx = Grump Timeline
	 *
	 * @summary
	 * The card's one timeline: each entry's bubble pops up in turn and stays
	 * while the next one is read, the grump nodding at the page and glancing
	 * up at you once he's read it. With the last line he lowers the planner,
	 * his eyes open, and his frown turns into a grin. Then the tree's bulbs
	 * come on one by one, the greeting drops in a letter at a time, and the
	 * "From" sign-off rises in. Beside the timeline, the snow falls for as
	 * long as the card is open, and the bulbs twinkle once they're lit. Under
	 * reduced motion the timeline jumps straight to its end, and neither
	 * starts.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Grump Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const bouEasStr = gsaEasFun( 'bou' );                                                                           // What: Bounce Easing String. Why: The greeting's letters bounce as they land. How: This registers the bounce token and keeps its GSAP name.
		const broPatArr = Array.from( broGroRef.current!.children );                                                    // What: Brow Path Array. Why: Each brow turns its own way. How: This lists the near one, then the far one. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const bubDivArr = Array.from( bubZonRef.current!.querySelectorAll( '[data-element-name-hook~="linBubDiv"]' ) ); // What: Bubble Div Array. Why: Each bubble has its own moment. How: This lists them in the lines' order, each inside the box that places and tilts it. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const bulPatArr = Array.from( bulGroRef.current!.children );                                                    // What: Bulb Path Array. Why: Each bulb comes on by itself. How: This lists them in drawing order. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const decEasStr = gsaEasFun( 'dec' );                                                                           // What: Decelerate Easing String. Why: The sign-off slows as it lands. How: This registers the decelerate token and keeps its GSAP name.
		const fadSecNum = durSecFun( 'p04' );                                                                           // What: Fade Seconds Number. Why: The change of face and the sign-off move at one pace. How: This is the Base Plus 4 step they take. // Duration Animation Base Plus 4 ~= 486.1ms
		const glaSecNum = durSecFun( 'p02' );                                                                           // What: Glance Seconds Number. Why: The entries go by quickly, so his glances do too. How: This is the Base Plus 2 step each takes. // Duration Animation Base Plus 2 ~= 277.0ms
		const inoEasStr = gsaEasFun( 'ino' );                                                                           // What: In-Out Easing String. Why: The nods and glances ease at both ends. How: This registers the in-out token and keeps its GSAP name.
		const timLinObj = gsap.timeline();                                                                              // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words, chars' } );                             // What: Title Split Object. Why: The greeting lands one letter at a time. How: This wraps its words and letters, labeling the heading with its full text.



		const { endSecNum, staSecArr } = bubSeqFun( timLinObj, bubDivArr, LIN_REC_ARR.map( ( linRecObj ) => linRecObj.linStr ), LIN_REC_ARR.map( ( linRecObj ) => linRecObj.steStr ) ); // What: End Seconds Number. Why: The greeting follows the last line. How: This adds every bubble's coming and going to the timeline, and keeps the second the last one starts to leave. // What: Start Seconds Array. Why: The grump moves with each line. How: This is the second each bubble arrives.

		const griSecNum = staSecArr[ staSecArr.length - 1 ]; // What: Grin Seconds Number. Why: The last line changes his mood. How: This is the second it arrives.



		for ( const staSecNum of staSecArr.slice( 0, -1 ) ) { // What: Reading Loop. Why: The grump reads every entry but the last the same way. How: This adds a nod and a glance for each.


			timLinObj.fromTo( heaGroRef.current, { rotation : 0, svgOrigin : '0 -310' }, { duration : fadSecNum, ease : 'none', immediateRender : false, keyframes : { easeEach : inoEasStr, rotation : [ 0, cdnPowFun( 4 ), 0 ] } }, staSecNum ); // What: Nod Step. Why: He reads the line off the page. How: This tips his head about 3 degrees toward the planner and back. // Core-Design-Number to the Power of 4 ~= 3.080

			timLinObj.to( pupGroRef.current, { duration : glaSecNum, ease : inoEasStr, x : cdnPowFun( 5 ) * -1, y : cdnPowFun( 8 ) * -1 }, staSecNum + fadSecNum );     // What: Glance Up Step. Why: He checks that you heard. How: This lifts his pupils about 9 units off the page. // Core-Design-Number to the Power of 5 ~= 4.080, Core-Design-Number to the Power of 8 ~= 9.484
			timLinObj.to( broGroRef.current, { duration : glaSecNum, ease : inoEasStr, y : cdnPowFun( 7 ) * -1 }, '<' );                                                // What: Brow Up Step. Why: His brows go with his eyes. How: This lifts them about 7 units. // Core-Design-Number to the Power of 7 ~= 7.159

			timLinObj.to( [ broGroRef.current, pupGroRef.current ], { duration : glaSecNum, ease : inoEasStr, x : 0, y : 0 }, '>' ); // What: Glance Down Step. Why: There's more on the list. How: This drops his eyes and brows back to the page.


		}



		timLinObj.to( armGroRef.current, { duration : fadSecNum, ease : inoEasStr, rotation : cdnPowFun( 5 ), svgOrigin : '62 -90', y : cdnPowFun( 12 ) }, griSecNum );                                     // What: Planner Lower Step. Why: He's done reading. How: This drops the planner about 29 units and tips it. // Core-Design-Number to the Power of 5 ~= 4.080, Core-Design-Number to the Power of 12 ~= 29.207
		timLinObj.to( broGroRef.current, { duration : fadSecNum, ease : inoEasStr, y : cdnPowFun( 10 ) * -1 }, griSecNum );                                                                                 // What: Brow Lift Step. Why: The scowl goes. How: This lifts his brows clear of his eyes. // Core-Design-Number to the Power of 10 ~= 16.644
		timLinObj.to( broPatArr, { duration : fadSecNum, ease : inoEasStr, rotation : ( broIndNum : number ) => cdnPowFun( 12 ) * ( broIndNum === 0 ? -1 : 1 ), transformOrigin : '50% 50%' }, griSecNum ); // What: Brow Turn Step. Why: Brows slanting in would make the grin look wicked. How: This turns each about 29 degrees, so their inner ends rise. // Core-Design-Number to the Power of 12 ~= 29.207
		timLinObj.to( lidGroRef.current, { duration : fadSecNum, ease : inoEasStr, scaleY : cdnPowFun( -4 ), svgOrigin : '46 -483' }, griSecNum );                                                          // What: Lid Lift Step. Why: His eyes open. How: This shrinks both lids to about a third of their height. // Core-Design-Number to the Power of -4 ~= 0.325
		timLinObj.to( pupGroRef.current, { duration : fadSecNum, ease : inoEasStr, x : cdnPowFun( 5 ) * -1, y : cdnPowFun( 9 ) * -1 }, griSecNum );                                                         // What: Look Up Step. Why: This one is for you. How: This lifts his pupils to the middle of his eyes. // Core-Design-Number to the Power of 5 ~= 4.080, Core-Design-Number to the Power of 9 ~= 12.566

		timLinObj.to( froGroRef.current, { autoAlpha : 0, duration : glaSecNum, ease : 'none' }, griSecNum );                                                                                             // What: Frown Leave Step. Why: The frown gives way to a grin. How: This fades it out.
		timLinObj.fromTo( smiGroRef.current, { autoAlpha : 0, scaleY : 0, svgOrigin : '58 -366' }, { autoAlpha : 1, duration : fadSecNum, ease : gsaEasFun( 'ove' ), scaleY : 1 }, griSecNum );           // What: Grin Step. Why: He can't help it. How: This opens the mouth downward, a little too wide at first.

		timLinObj.fromTo( bulPatArr, { opacity : cdnPowFun( -6 ) }, { duration : durSecFun( 'm03' ), ease : 'none', opacity : 1, stagger : durSecFun( 'bas' ) }, endSecNum ); // What: Bulb Step. Why: The little tree does its best. How: As the last bubble leaves, this turns its bulbs on one after another from a faint glow. // Core-Design-Number to the Power of -6 ~= 0.185, Duration Animation Base Minus 3 ~= 67.9ms, Duration Animation Base ~= 157.8ms

		timLinObj.fromTo( titSplObj.chars, { autoAlpha : 0, rotation : ( chaIndNum : number ) => cdnPowFun( 9 ) * ( chaIndNum % 2 === 0 ? -1 : 1 ), yPercent : cdnPowFun( 16 ) * -1 }, { autoAlpha : 1, duration : durSecFun( 'p05' ), ease : bouEasStr, rotation : 0, stagger : durSecFun( 'm03' ), yPercent : 0 }, endSecNum + fadSecNum ); // What: Greeting Drop Step. Why: The greeting thumps down, as the grump would. How: Once the last bubble is gone, each letter drops from above its place, turned one way or the other, and bounces straight, one just after another. // Core-Design-Number to the Power of 9 ~= 12.566, Core-Design-Number to the Power of 16 ~= 89.953, Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Minus 3 ~= 67.9ms



		if ( senLinRef.current ) timLinObj.fromTo( senLinRef.current, { autoAlpha : 0, yPercent : 50 }, { autoAlpha : 1, duration : fadSecNum, ease : decEasStr, yPercent : 0 } ); // What: Sender Line Step. Why: The card is signed once it's made out, when the link carries a sender. How: This fades the line in as it rises half its height.



		if ( redMotFun() ) { // What: Reduced Motion Check. Why: A visitor who asked for less motion should see the finished card at once, with nothing looping. How: This jumps the timeline to its end and stops there.


			timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: The finished card is the greeting beside the grinning grump. How: This moves the timeline to its end.



			return; // What: Reduced Motion Return. Why: The snow and the twinkle never end. How: This leaves before either is started.


		}



		gsap.fromTo( snoGroRef.current, { y : -280 }, { duration : durSecFun( 'p13' ), ease : 'none', repeat : -1, y : 0 } ); // What: Snow Tween. Why: It snows all evening. How: This slides the two copies of the flakes down by one copy's height, then starts over unseen. // Duration Animation Base Plus 13 ~= 6,107.2ms



		timLinObj.call( () => { gsap.to( bulPatArr, { duration : durSecFun( 'p07' ), ease : inoEasStr, opacity : cdnPowFun( -2 ), stagger : { each : durSecFun( 'p02' ), from : 'random', repeat : -1, yoyo : true } } ); } ); // What: Twinkle Start Call. Why: The bulbs are never quite steady once they're on. How: At the timeline's end, this dims each to about half and back, starting one after another in a random order, forever. // Duration Animation Base Plus 7 ~= 1,130.0ms, Core-Design-Number to the Power of -2 ~= 0.570, Duration Animation Base Plus 2 ~= 277.0ms


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Grump Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.gruCarDiv }
		>{ /* What: Grump Card Div Element. Why: The card fills the screen with the grump's den. How: This measures the screen and sets the colors its parts share. */ }


			<div className={ cssModObj.gruDenDiv }>{ /* What: Grump Den Div Element. Why: Everything is sized from the grump's height. How: This works out those sizes, papers the wall, lays the floor, and stacks the scene, the bubbles, and the lettering. */ }


				<svg
					className={ cssModObj.winDraSvg }

					viewBox='-16 0 272 312'

					aria-hidden='true'
				>{ /* What: Window Drawing SVG Element. Why: It's snowing outside. How: This draws the night sky, the falling flakes, and the frame over them. */ }


					<clipPath id='gruWinCli'>{ /* What: Grump Window Clippath Element. Why: The flakes shouldn't fall over the wall. How: This limits them to the window's opening. */ }


						<rect
							height='272'
							width='212'
							x='14'
							y='14'
						/>{ /* What: Clip Opening Rect Element. Why: The opening is a plain rectangle. How: This reaches just under the frame on every side. */ }


					</clipPath>



					<g clipPath='url(#gruWinCli)'>{ /* What: Window View Group Element. Why: The sky and snow are seen through the window. How: This clips them to its opening. */ }


						<rect
							className={ cssModObj.winSkyRec }

							height='300'
							width='240'
						/>{ /* What: Window Sky Rect Element. Why: It's dark out. How: This fills the opening behind the snow. */ }



						<g ref={ snoGroRef }>{ /* What: Snow Group Element. Why: The snow falls without a seam. How: The timeline slides this down by one copy's height, over and over. */ }


							<ShaLisCom shaRecArr={ WIN_SNO_ARR } />{ /* What: Shape List Component. Why: The flakes are drawn in flat shapes. How: This paints its shapes. */ }



							<g transform='translate(0 280)'>{ /* What: Second Snow Group Element. Why: As one copy leaves, the other fills the window. How: This repeats the flakes one copy's height below. */ }


								<ShaLisCom shaRecArr={ WIN_SNO_ARR } />{ /* What: Shape List Component. Why: The flakes are drawn in flat shapes. How: This paints its shapes. */ }


							</g>


						</g>


					</g>



					<ShaLisCom shaRecArr={ WIN_FRA_ARR } />{ /* What: Shape List Component. Why: The frame covers the snow's edges. How: This paints its shapes. */ }


				</svg>



				<svg
					className={ cssModObj.treDraSvg }

					viewBox='0 0 200 330'

					aria-hidden='true'
				>{ /* What: Tree Drawing SVG Element. Why: The grump did put up a tree, barely. How: This stands the twig and its pot on the floor. */ }


					<ShaLisCom shaRecArr={ TRE_SHA_ARR } />{ /* What: Shape List Component. Why: The twig is drawn in flat shapes. How: This paints its shapes. */ }



					<g ref={ bulGroRef }>{ /* What: Bulb Group Element. Why: The bulbs come on one by one. How: The timeline brightens each path in this. */ }


						<ShaLisCom shaRecArr={ TRE_BUL_ARR } />{ /* What: Shape List Component. Why: The bulbs are drawn in flat shapes. How: This paints its shapes. */ }


					</g>


				</svg>



				<svg
					className={ cssModObj.gruDraSvg }

					viewBox='-250 -590 490 620'

					aria-label='A plump, plum-furred monster with curled horns and a striped scarf, grinning over his planner in an armchair'
					role='img'
				>{ /* What: Grump Drawing SVG Element. Why: The grump in his armchair is the card's picture. How: This sits him on the floor, turned toward the bubbles, described for screen readers. */ }


					<ShaLisCom shaRecArr={ BOD_SHA_ARR } />{ /* What: Shape List Component. Why: The grump sits in his armchair. How: This paints its shapes. */ }



					<g ref={ heaGroRef }>{ /* What: Head Group Element. Why: The grump nods as he reads. How: The timeline turns this from his neck. */ }


						<ShaLisCom shaRecArr={ HEA_SHA_ARR } />{ /* What: Shape List Component. Why: The head is drawn in flat shapes. How: This paints its shapes. */ }



						<g ref={ pupGroRef }>{ /* What: Pupil Group Element. Why: The grump glances up from the page. How: The timeline lifts and drops this. */ }


							<ShaLisCom shaRecArr={ PUP_SHA_ARR } />{ /* What: Shape List Component. Why: The pupils are drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g ref={ lidGroRef }>{ /* What: Lid Group Element. Why: The grump's eyes are half closed until the end. How: The timeline shrinks this upward. */ }


							<ShaLisCom shaRecArr={ LID_SHA_ARR } />{ /* What: Shape List Component. Why: The lids are drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g ref={ broGroRef }>{ /* What: Brow Group Element. Why: The grump's brows follow his eyes. How: The timeline lifts and drops this. */ }


							<ShaLisCom shaRecArr={ BRO_SHA_ARR } />{ /* What: Shape List Component. Why: The brows are drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g ref={ froGroRef }>{ /* What: Frown Group Element. Why: The grump scowls until his last line. How: The timeline fades this out. */ }


							<ShaLisCom shaRecArr={ FRO_SHA_ARR } />{ /* What: Shape List Component. Why: The frown is drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g
							ref={ smiGroRef }

							className={ cssModObj.smiOpeGro }
						>{ /* What: Smile Open Group Element. Why: The grump grins at the end. How: The timeline opens this in the frown's place. */ }


							<ShaLisCom shaRecArr={ SMI_SHA_ARR } />{ /* What: Shape List Component. Why: The grin is drawn in flat shapes. How: This paints its shapes. */ }


						</g>


					</g>



					<ShaLisCom shaRecArr={ SCA_SHA_ARR } />{ /* What: Shape List Component. Why: The scarf covers the bottom of his head. How: This paints its shapes. */ }



					<g ref={ armGroRef }>{ /* What: Arm Group Element. Why: The grump puts his planner down at the end. How: The timeline lowers this, planner, arms, and all. */ }


						<ShaLisCom shaRecArr={ ARM_SHA_ARR } />{ /* What: Shape List Component. Why: The planner is held in front of him. How: This paints its shapes. */ }


					</g>


				</svg>



				<div
					ref={ bubZonRef }

					className={ cssModObj.bubZonDiv }

					aria-hidden='true'
				>{ /* What: Bubble Zone Div Element. Why: The bubbles stay off the grump's face. How: This holds all seven in the room beside or above him, hidden from screen readers, which get the lines from the list below. */ }


					{ LIN_REC_ARR.map( ( linRecObj ) => ( // What: Bubble Loop. Why: Each line has its own bubble. How: This renders all seven, each shown in turn by the timeline.


						<div
							key={ linRecObj.linStr }

							className={ cssModObj.bubSpoDiv }
							style={{ '--bub-acr-off' : linRecObj.acrNum, '--bub-dow-off' : linRecObj.dowNum, '--bub-til-ang' : `${ linRecObj.tilNum }deg` } as CSSProperties}
						>{ /* What: Bubble Spot Div Element. Why: The timeline scales the bubble, which would undo a place set on it. How: This sits at the line's spot and tilt and holds it. */ }


							<div
								className={ cssModObj.linBubDiv }

								data-element-name-hook='linBubDiv'
							>{ /* What: Line Bubble Div Element. Why: The grump reads an entry aloud. How: This holds the spiky outline and the words, found by its hook for the timeline to pop up. */ }


								<svg
									className={ cssModObj.bubEdgSvg }

									preserveAspectRatio='none'
									viewBox='0 0 200 100'
								>{ /* What: Bubble Edge SVG Element. Why: Every line has a different length. How: This stretches the shared outline to the bubble's size, behind its words. */ }


									<polygon
										className={` ${ cssModObj.bubEdgPol }   ${ cssModObj.bubEdgPolLeft } `}

										points={ LEF_POI_STR }
									/>{ /* What: Bubble Edge Polygon Left Element. Why: The grump is a prickly speaker, and sits at the left of a wide screen. How: This draws the ring of spikes with its pointer at the lower left, shown on a wide screen. */ }

									<polygon
										className={` ${ cssModObj.bubEdgPol }   ${ cssModObj.bubEdgPolDown } `}

										points={ DOW_POI_STR }
									/>{ /* What: Bubble Edge Polygon Down Element. Why: The grump sits under the bubbles on an upright screen. How: This draws the ring of spikes with its pointer at the bottom, shown on an upright screen. */ }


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
					>Merry Grumpmas{ namParStr ? `, ${ namParStr }` : '' }!</h1>{ /* What: Greeting Title Heading Element. Why: The greeting is the page's h1, made out to its recipient. How: This holds the words the timeline drops in, adding the recipient's name when the link carries one. */ }


				</div>



				{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


					<p
						ref={ senLinRef }

						className={ cssModObj.senLinPar }
					>From { froParStr }</p> // What: Sender Line Paragraph Element. Why: The card is signed by its sender. How: This shows the line on the floor in the bottom right corner.


				) }



				<ul className={ cssModObj.scrReaUno }>{ /* What: Screen Reader Unordered List Element. Why: The bubbles come and go too fast for a screen reader. How: This holds the same lines, hidden from view. */ }


					{ LIN_REC_ARR.map( ( linRecObj ) => <li key={ linRecObj.linStr }>{ linRecObj.linStr }</li> ) /* What: Screen Reader Line Loop. Why: Each line is read whole. How: This lists all seven in order. */ }


				</ul>


			</div>


		</div>


	);


}

// #endregion GruCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugin and React hook have to be registered before the timeline uses them. How: This registers both once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { GruCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


