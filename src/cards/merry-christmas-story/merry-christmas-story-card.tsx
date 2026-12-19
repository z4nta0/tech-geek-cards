


// #region Imports

import cssModObj from './merry-christmas-story-card.module.css'; // What: CSS Module Object. Why: The card's room, bubbles, and lettering are styled in its own module. How: This maps each class name in merry-christmas-story-card.module.css to its scoped name.


import { BLU_SHA_ARR     } from './bunny-drawing.ts';         // What: Blush Shapes Array. Why: The boy turns red. How: These draw both cheeks.
import { BOY_SHA_ARR     } from './bunny-drawing.ts';         // What: Boy Shapes Array. Why: The boy wears a pink bunny suit. How: These draw the rug and the suit up to its shoulders.
import { bubSeqFun       } from '../../ui/speech-bubbles.ts'; // What: Bubble Sequence Function. Why: The lines come and go two at a time. How: This adds each bubble's arrival and departure to the timeline.
import { cdnPowFun       } from '../../utils/rhythm.ts';      // What: Core-Design-Number Power Function. Why: The sways, tilts, and glances sit on the scale as powers of the core design number. How: This returns that power.
import { durSecFun       } from '../../utils/rhythm.ts';      // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';      // What: GSAP Easing Function. Why: The timeline uses the site's easing tokens. How: This registers a token's curve with GSAP and returns its name.
import { gsap            } from 'gsap';                       // What: GSAP. Why: The whole card plays from one timeline. How: This builds it and registers the plugins.
import { HEA_SHA_ARR     } from './bunny-drawing.ts';         // What: Head Shapes Array. Why: The boy's face says it all. How: These draw the hood and the face.
import { LEF_EAR_ARR     } from './bunny-drawing.ts';         // What: Left Ear Array. Why: The ears sway. How: These draw the upright one.
import { LID_SHA_ARR     } from './bunny-drawing.ts';         // What: Lid Shapes Array. Why: The boy blinks. How: These draw both closed eyes.
import { PUP_SHA_ARR     } from './bunny-drawing.ts';         // What: Pupil Shapes Array. Why: The boy looks at whoever is talking. How: These draw both pupils.
import { ranValFun       } from '../../utils/random.ts';      // What: Random Value Function. Why: The bubbles show up somewhere new each time. How: This returns a random number between two bounds.
import { redMotFun       } from '../../utils/motion.ts';      // What: Reduced Motion Function. Why: A visitor who asked for less motion should see the finished card at once. How: This is true when they did.
import { RIG_EAR_ARR     } from './bunny-drawing.ts';         // What: Right Ear Array. Why: The ears sway. How: These draw the bent one.
import { ShaLisCom       } from '../../ui/shape-list.tsx';    // What: Shape List Component. Why: The scene is drawn as flat shapes. How: This paints a list of them.
import { SplitText       } from 'gsap/SplitText';             // What: Split Text. Why: The greeting hops in one letter at a time. How: This GSAP plugin wraps each letter so it can animate on its own.
import { TRE_LIG_ARR     } from './bunny-drawing.ts';         // What: Tree Light Array. Why: The tree's lights twinkle. How: These are their colors and spots.
import { TRE_SHA_ARR     } from './bunny-drawing.ts';         // What: Tree Shapes Array. Why: It's Christmas morning. How: These draw the tree and its presents.
import { useGSAP         } from '@gsap/react';                // What: Use GSAP Hook. Why: The timeline has to be undone when the card leaves. How: This runs it after render and reverts it on unmount.
import { useRef          } from 'react';                      // What: Use Reference Hook. Why: The timeline moves real elements. How: This holds each one.
import { useSearchParams } from 'react-router';               // What: Use Search Parameters Hook. Why: A shared link can carry names. How: This reads the address's query.
import { useState        } from 'react';                      // What: Use State Hook. Why: The bubbles' spots are picked once, as the card opens. How: This keeps them.
import { WIN_SHA_ARR     } from './bunny-drawing.ts';         // What: Window Shapes Array. Why: The room has a window. How: These draw it and its curtains.


import type { CSSProperties } from 'react'; // What: CSS Properties. Why: Each bubble's spot is handed to its style as custom properties. How: This types that object.
import type { JSX           } from 'react'; // What: JSX. Why: Components declare what they return. How: This types it.

// #endregion Imports



/**
 * merry-christmas-story-card.tsx = Merry Christmas Story Card
 *
 * @summary
 * A Christmas card in tribute to A Christmas Story: a living room on
 * Christmas morning, with a boy standing on the rug in the pink bunny suit
 * he was sent. Four lines come and go around him in tilted speech bubbles,
 * never more than two at a time, the first and third on his one side and
 * the second and fourth on his other, each at a random spot. He looks
 * toward each line and blushes deeper as they go, while his little brother
 * laughs from just past the lower left edge. Then the greeting hops in over
 * his head, signed by its sender, and gets one last laugh. The drawing's
 * shapes live in bunny-drawing.ts, and the card's styles and fonts in its
 * own module.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Components
 *  - Module Init
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type SpoRecTyp = { // What: Spot Record Type. Why: Each bubble gets a random spot on its side of the boy. How: This names how far along its side it sits each way, and its tilt.


	acrNum : number, // What: Across Number. Why: A bubble can sit nearer the edge or the boy. How: This is the share of the free width left outside it, 0 to 1.
	dowNum : number, // What: Down Number. Why: A bubble can sit high or low. How: This is the share of the free height left above it, 0 to 1.
	tilNum : number  // What: Tilt Number. Why: The bubbles sit a little crooked. How: This is its turn in degrees, negative to the left.


};

// #endregion Types



// #region Constants

const LIN_TEX_ARR = [ // What: Line Text Array. Why: The bubbles, their hidden copy, and their timing all read the same lines. How: These are the four, in order.


	'That is the most precious thing I’ve ever seen in my life.', // What: First Line. Why: Someone adores the suit. How: This opens the card.
	'He looks like a deranged Easter bunny.',                     // What: Second Line. Why: Someone else doesn't. How: This answers from the other side.
	'He does not!',                                               // What: Third Line. Why: The first speaker won't hear it. How: This answers back.
	'He looks like a pink nightmare.'                             // What: Fourth Line. Why: The second speaker stands firm. How: This closes the lines.


];

// #region LAU_REC_ARR

/**
 * LAU_REC_ARR = Laugh Record Array
 *
 * @summary
 * The little brother's laughs, in the order they come. Every row is one
 * laugh:
 *
 *  - `sizStr` (String): How loud it is, `small`, `medium`, or `large`,
 *    which sets its size.
 *
 *  - `texStr` (String): The sound, as it's lettered.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const LAU_REC_ARR = [ // What: Laugh Record Array. Why: The little brother finds all of this very funny. How: These are his laughs, in order.


	{ sizStr : 'small',  texStr : '*snicker*' }, // What: Snicker Row. Why: He tries to hold it in. How: This follows the first line.
	{ sizStr : 'medium', texStr : 'Ha ha ha!' }, // What: Laugh Row. Why: The Easter bunny gets him. How: This follows the second line.
	{ sizStr : 'large',  texStr : 'HA HA HA!' }, // What: Big Laugh Row. Why: The pink nightmare finishes him. How: This follows the fourth line.
	{ sizStr : 'medium', texStr : '*snort*'   }, // What: Snort Row. Why: He's out of breath. How: This follows the big laugh.
	{ sizStr : 'small',  texStr : 'Hee hee!'  }  // What: Last Laugh Row. Why: He gets the last word. How: This follows the greeting and the sign-off.


];

// #endregion LAU_REC_ARR



const WOR_STE_ARR = [ 'p02', 'p02', 'p05', 'p03' ]; // What: Word Step Array. Why: A three-word line would go by too fast at the longer lines' pace. How: This is the duration step each line's reading time allows per word, in the lines' order. // Duration Animation Base Plus 2 ~= 277.0ms, Duration Animation Base Plus 5 ~= 643.9ms, Duration Animation Base Plus 3 ~= 366.9ms

// #endregion Constants



// #region Helpers

// #region spoRecFun

/**
 * spoRecFun = Spot Record Function
 *
 * @summary
 * Picks a random spot for each of the four bubbles. The two on one side of
 * the boy never share a spot, since one is still fading out as the other
 * arrives: a coin toss per side puts one in its upper third and the other
 * in its lower third. Each leans a random two to four degrees or so, the
 * left side's to the left and the right side's to the right.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The four spots, in the lines' order.
 *
 * @example
 * ```ts
 * spoRecFun() // => [ { acrNum, dowNum, tilNum }, ... ]
 * ```
 *
*/

const spoRecFun = () : SpoRecTyp[] => { // What: Spot Record Function. Why: The bubbles show up somewhere new each time the card plays. How: This returns a spot for each line.


	const uppFirArr = [ ranValFun( 0, 1 ) < 0.5, ranValFun( 0, 1 ) < 0.5 ]; // What: Upper First Array. Why: Either of a side's two bubbles can be the high one. How: This tosses a coin for each side.



	return [ 0, 1, 2, 3 ].map( ( linIndNum ) => { // What: Spot Records Return. Why: Every line needs a spot. How: This builds one for each.


		const isaFirBoo = linIndNum < 2;                                        // What: Is-A First Boolean. Why: Each side holds two bubbles. How: The first two lines are the first on their sides.
		const isaUppBoo = uppFirArr[ linIndNum % 2 ] === isaFirBoo;             // What: Is-An Upper Boolean. Why: A side's two bubbles keep apart. How: This is true when the toss gave this one the high spot.
		const tilDegNum = ranValFun( cdnPowFun( 2 ), cdnPowFun( 5 ) );          // What: Tilt Degree Number. Why: The bubbles lean only slightly. How: This is about 1.8 to 4.1 degrees. // Core-Design-Number to the Power of 2 ~= 1.755, Core-Design-Number to the Power of 5 ~= 4.080



		return { // What: Spot Record Return. Why: The bubble's style reads all three. How: This gathers its place and its tilt.


			acrNum : ranValFun( 0, 1 ),
			dowNum : isaUppBoo ? ranValFun( 0, 0.3 ) : ranValFun( 0.7, 1 ), // What: Down Number. Why: A side's two bubbles keep apart. How: This picks from the upper or the lower third.
			tilNum : tilDegNum * ( linIndNum % 2 === 0 ? -1 : 1 )           // What: Tilt Number. Why: Bubbles that show together lean different ways. How: This turns the left side's two left and the right side's two right.


		};


	} );


};

// #endregion spoRecFun

// #endregion Helpers



// #region Components

// #region StoCarCom

/**
 * StoCarCom = Story Card Component
 *
 * @summary
 * The Merry Christmas Story card: the wall and floor, the window, the tree,
 * the boy in the bunny suit, the four lines' bubbles, and the greeting,
 * stacked from back to front. Its one GSAP timeline is built in useGSAP when
 * the card opens, so leaving the card or replaying it reverts every tween,
 * and a replay picks new spots for the bubbles. The greeting adds the
 * recipient's name when the link carries ?name=, and the sign-off shows only
 * when it carries ?from=. The bubbles are hidden from screen readers, which
 * read the same lines from a hidden copy instead, whole and whenever they
 * like.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's room, boy, bubbles, and lettering.
 *
 * @example
 * ```tsx
 * StoCarCom() // => <StoCarCom />
 * ```
 *
*/

function StoCarCom () : JSX.Element {


	const bluGroRef = useRef< SVGGElement >( null );          // What: Blush Group Reference. Why: The boy turns red. How: This holds both cheeks.
	const bubZonRef = useRef< HTMLDivElement >( null );       // What: Bubble Zone Reference. Why: The bubbles come and go in turn. How: This holds the box they're all in.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const greTitRef = useRef< HTMLHeadingElement >( null );   // What: Greeting Title Reference. Why: The greeting hops in at the end. How: This holds the heading SplitText splits.
	const lauZonRef = useRef< HTMLDivElement >( null );       // What: Laugh Zone Reference. Why: The laughs come and go in turn. How: This holds the box they're all in.
	const lefEarRef = useRef< SVGGElement >( null );          // What: Left Ear Reference. Why: The ears sway. How: This holds the upright one.
	const lidGroRef = useRef< SVGGElement >( null );          // What: Lid Group Reference. Why: The boy blinks. How: This holds both eyelids.
	const pupGroRef = useRef< SVGGElement >( null );          // What: Pupil Group Reference. Why: The boy looks at whoever is talking. How: This holds both pupils.
	const rigEarRef = useRef< SVGGElement >( null );          // What: Right Ear Reference. Why: The ears sway. How: This holds the bent one.
	const senLinRef = useRef< HTMLParagraphElement >( null ); // What: Sender Line Reference. Why: The sign-off comes last. How: This holds it, or nothing without a sender.

	const [ seaParObj ] = useSearchParams();     // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.
	const [ spoRecArr ] = useState( spoRecFun ); // What: Spot Record Array. Why: The bubbles shouldn't jump if the card renders again. How: This picks their spots once, as the card opens.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.



	// #region Story Timeline

	/**
	 * merry-christmas-story-card.tsx = Story Timeline
	 *
	 * @summary
	 * The card's one timeline: each line's bubble pops up in turn and stays
	 * while the next one is read, the boy glancing to its side and his blush
	 * deepening. His little brother laughs as the first and second lines
	 * finish sinking in, and hardest after the fourth, which the boy glances
	 * at before he looks straight ahead. Then the greeting hops in a letter
	 * at a time, the "From" sign-off rises in, and one last laugh gets out.
	 * the timeline, his ears sway, he blinks, and the tree's lights twinkle
	 * for as long as the card is open. Under reduced motion the timeline
	 * jumps straight to its end, where the laughs are over, and none of those
	 * starts.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Story Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const bubDivArr = Array.from( bubZonRef.current!.querySelectorAll( '[data-element-name-hook~="linBubDiv"]' ) ); // What: Bubble Div Array. Why: Each bubble has its own moment. How: This lists them in the lines' order, each inside the box that places and tilts it. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const decEasStr = gsaEasFun( 'dec' );                                                                           // What: Decelerate Easing String. Why: The sign-off slows as it lands. How: This registers the decelerate token and keeps its GSAP name.
		const fadSecNum = durSecFun( 'p04' );                                                                           // What: Fade Seconds Number. Why: The glances, the blush, and the sign-off move at one pace. How: This is the Base Plus 4 step they take. // Duration Animation Base Plus 4 ~= 486.1ms
		const inoEasStr = gsaEasFun( 'ino' );                                                                           // What: In-Out Easing String. Why: The glances, ears, and lights ease at both ends. How: This registers the in-out token and keeps its GSAP name.
		const lauSecNum = durSecFun( 'p07' );                                                                           // What: Laugh Seconds Number. Why: Every laugh is over quickly. How: This is the Base Plus 7 step each one lasts. // Duration Animation Base Plus 7 ~= 1,130.0ms
		const lauSpaArr = Array.from( lauZonRef.current!.children );                                                    // What: Laugh Span Array. Why: Each laugh has its own moment. How: This lists them in order. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const ligCirArr = carDivRef.current!.querySelectorAll( '[data-element-name-hook~="treLigCir"]' );               // What: Light Circle Array. Why: The tree's lights twinkle. How: This finds each one. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const timLinObj = gsap.timeline();                                                                              // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words, chars' } );                             // What: Title Split Object. Why: The greeting hops in one letter at a time. How: This wraps its words and letters, labeling the heading with its full text.

		const addLauFun = ( lauIndNum : number, staSecNum : number ) => timLinObj.fromTo( lauSpaArr[ lauIndNum ], { autoAlpha : 0 }, { duration : lauSecNum, ease : 'none', keyframes : { autoAlpha : [ 0, 1, 1, 1, 0 ], easeEach : 'none', rotation : [ -9, -3, -9, -3, -9, -3, -9 ], scale : [ cdnPowFun( -1 ), 1, 1, 1, 1 ], yPercent : [ 0, -100 ] } }, staSecNum ); // What: Add Laugh Function. Why: Every laugh comes and goes the same way. How: From the given second, this pops one up from about three quarters of its size, shakes it as it drifts up its own height, and fades it out. Its tilts are literals, since they only tune the shake. // Core-Design-Number to the Power of -1 ~= 0.755



		const { endSecNum, staSecArr } = bubSeqFun( timLinObj, bubDivArr, LIN_TEX_ARR, WOR_STE_ARR ); // What: End Seconds Number. Why: The greeting follows the last line. How: This adds every bubble's coming and going to the timeline, and keeps the second the last one starts to leave. // What: Start Seconds Array. Why: The boy reacts to each line. How: This is the second each bubble arrives.



		staSecArr.forEach( ( staSecNum, linIndNum ) => { // What: Reaction Loop. Why: The boy hears every word. How: This adds a glance and a deeper blush for each line.


			timLinObj.to( pupGroRef.current, { duration : fadSecNum, ease : inoEasStr, x : cdnPowFun( 8 ) * ( linIndNum % 2 === 0 ? -1 : 1 ) }, staSecNum ); // What: Glance Step. Why: The boy looks at whoever is talking. How: This slides his pupils about 9 units to that side. // Core-Design-Number to the Power of 8 ~= 9.484

			timLinObj.fromTo( bluGroRef.current, { opacity : linIndNum / 4 }, { duration : fadSecNum, ease : 'none', immediateRender : linIndNum === 0, opacity : ( linIndNum + 1 ) / 4 }, staSecNum ); // What: Blush Step. Why: Every line makes it worse. How: This deepens his cheeks by a quarter.


		} );



		addLauFun( 0, staSecArr[ 1 ] - durSecFun( 'p05' ) );                  // What: Snicker Call. Why: The first line is too much for him. How: This lets the snicker out as that line has nearly been read. // Duration Animation Base Plus 5 ~= 643.9ms
		addLauFun( 1, staSecArr[ 2 ] - lauSecNum );                           // What: Laugh Call. Why: The second line gets a real laugh. How: This ends it just as the third line arrives.
		addLauFun( 2, endSecNum );                                            // What: Big Laugh Call. Why: The fourth line gets the biggest laugh. How: This starts it as the last bubble leaves.
		addLauFun( 3, endSecNum + lauSecNum );                                // What: Snort Call. Why: He laughs himself breathless. How: This follows straight after the big laugh.



		timLinObj.to( pupGroRef.current, { duration : fadSecNum, ease : inoEasStr, x : cdnPowFun( 8 ) * -1 }, endSecNum + durSecFun( 'bas' ) ); // What: Laugh Glance Step. Why: The boy has heard his brother. How: This slides his pupils toward the laugh. // Duration Animation Base ~= 157.8ms, Core-Design-Number to the Power of 8 ~= 9.484

		timLinObj.to( pupGroRef.current, { duration : fadSecNum, ease : inoEasStr, x : 0 }, endSecNum + lauSecNum ); // What: Stare Step. Why: The boy looks to you for help. How: Once the big laugh is over, this centers his pupils.

		timLinObj.fromTo( titSplObj.chars, { opacity : 0 }, { duration : durSecFun( 'p05' ), ease : 'none', keyframes : { easeEach : inoEasStr, opacity : [ 0, 1, 1 ], yPercent : [ cdnPowFun( 16 ), cdnPowFun( 13 ) * -1, 0 ] }, stagger : durSecFun( 'm03' ) } ); // What: Greeting Hop Step. Why: The greeting arrives like a bunny. How: Each letter hops up from below, over its place, and down into it, one just after another. // Duration Animation Base Plus 5 ~= 643.9ms, Core-Design-Number to the Power of 16 ~= 89.9, Core-Design-Number to the Power of 13 ~= 38.7, Duration Animation Base Minus 3 ~= 67.9ms



		if ( senLinRef.current ) timLinObj.fromTo( senLinRef.current, { autoAlpha : 0, yPercent : 50 }, { autoAlpha : 1, duration : fadSecNum, ease : decEasStr, yPercent : 0 } ); // What: Sender Line Step. Why: The card is signed once it's made out, when the link carries a sender. How: This fades the line in as it rises half its height.



		addLauFun( 4, timLinObj.duration() + fadSecNum ); // What: Last Laugh Call. Why: He couldn't help it. How: A beat after everything has landed, this lets one more small laugh out.



		if ( redMotFun() ) { // What: Reduced Motion Check. Why: A visitor who asked for less motion should see the finished card at once, with nothing looping. How: This jumps the timeline to its end and stops there.


			timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: The finished card is the greeting over the boy. How: This moves the timeline to its end.



			return; // What: Reduced Motion Return. Why: The ears, the blinks, and the twinkle never end. How: This leaves before any is started.


		}



		gsap.fromTo( lefEarRef.current, { rotation : cdnPowFun( 4 ) * -1, svgOrigin : '-52 -552' }, { duration : durSecFun( 'p08' ), ease : inoEasStr, repeat : -1, rotation : cdnPowFun( 4 ), yoyo : true } );  // What: Left Ear Tween. Why: The ears are stuffed and never quite still. How: This rocks the upright one about 3 degrees each way from its base. // Core-Design-Number to the Power of 4 ~= 3.080, Duration Animation Base Plus 8 ~= 1,497.0ms
		gsap.fromTo( rigEarRef.current, { rotation : cdnPowFun( 2 ) * -1, svgOrigin : '52 -552' }, { duration : durSecFun( 'p07' ), ease : inoEasStr, repeat : -1, rotation : cdnPowFun( 5 ), yoyo : true } );   // What: Right Ear Tween. Why: The bent ear hangs looser. How: This rocks it a little further and faster, so the two never move together. // Core-Design-Number to the Power of 2 ~= 1.755, Core-Design-Number to the Power of 5 ~= 4.080, Duration Animation Base Plus 7 ~= 1,130.0ms

		gsap.fromTo( lidGroRef.current, { opacity : 0 }, { delay : durSecFun( 'p06' ), duration : durSecFun( 'p01' ), ease : 'none', keyframes : { easeEach : 'none', opacity : [ 0, 1, 1, 0 ] }, repeat : -1, repeatDelay : durSecFun( 'p10' ) } ); // What: Blink Tween. Why: The boy is trying not to cry. How: This closes and opens his eyes every few seconds. // Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 1 ~= 209.1ms, Duration Animation Base Plus 10 ~= 2,627.4ms

		gsap.to( ligCirArr, { duration : durSecFun( 'p07' ), ease : inoEasStr, opacity : cdnPowFun( -4 ), repeat : -1, stagger : { each : durSecFun( 'p02' ), from : 'random', repeat : -1, yoyo : true } } ); // What: Twinkle Tween. Why: The tree's lights are never quite steady. How: Each dims to about a third and back, starting one after another in a random order, forever. // Duration Animation Base Plus 7 ~= 1,130.0ms, Core-Design-Number to the Power of -4 ~= 0.325, Duration Animation Base Plus 2 ~= 277.0ms


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Story Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.stoCarDiv }
		>{ /* What: Story Card Div Element. Why: The card fills the screen with the living room. How: This measures the screen and sets the colors its parts share. */ }


			<div className={ cssModObj.livRooDiv }>{ /* What: Living Room Div Element. Why: Everything is sized from the boy's height. How: This works out those sizes, papers the wall, lays the floor, and stacks the scene, the bubbles, and the lettering. */ }


				<svg
					className={ cssModObj.winDraSvg }

					viewBox='0 0 320 410'

					aria-hidden='true'
				>{ /* What: Window Drawing SVG Element. Why: It's snowing outside. How: This draws the window at the right. */ }


					<ShaLisCom shaRecArr={ WIN_SHA_ARR } />{ /* What: Shape List Component. Why: The window is drawn in flat shapes. How: This paints its shapes. */ }


				</svg>



				<svg
					className={ cssModObj.treDraSvg }

					viewBox='0 0 420 700'

					aria-hidden='true'
				>{ /* What: Tree Drawing SVG Element. Why: It's Christmas morning. How: This draws the tree and its presents at the left. */ }


					<ShaLisCom shaRecArr={ TRE_SHA_ARR } />{ /* What: Shape List Component. Why: The tree is drawn in flat shapes. How: This paints its shapes. */ }



					{ TRE_LIG_ARR.map( ( ligRecObj, ligIndNum ) => ( // What: Light Loop. Why: The tree holds many lights. How: This renders each at its spot.


					<circle
						key={ ligIndNum }

						style={{ fill : `var( ${ ligRecObj.colStr } )` }}

						data-element-name-hook='treLigCir'

						cx={ ligRecObj.xcoNum }
						cy={ ligRecObj.ycoNum }
						r='9'
					/> // What: Tree Light Circle Element. Why: Each light twinkles on its own. How: This fills it with its color, found by its hook for the timeline to dim.


					))}


				</svg>



				<svg
					className={ cssModObj.boyDraSvg }

					viewBox='-180 -760 360 790'

					aria-label='A boy in round glasses and a fuzzy pink bunny suit, hood, ears, and slippers included, frowning on the rug beside a Christmas tree'
					role='img'
				>{ /* What: Boy Drawing SVG Element. Why: The boy in the bunny suit is the card's picture. How: This stands him in the middle of the room, described for screen readers. */ }


					<ShaLisCom shaRecArr={ BOY_SHA_ARR } />{ /* What: Shape List Component. Why: The boy stands on the rug. How: This paints its shapes. */ }



					<g ref={ lefEarRef }>{ /* What: Left Ear Group Element. Why: The ear sways on its own. How: The timeline turns this from the ear's base, behind the hood. */ }


						<ShaLisCom shaRecArr={ LEF_EAR_ARR } />{ /* What: Shape List Component. Why: The ear is drawn in flat shapes. How: This paints its shapes. */ }


					</g>



					<g ref={ rigEarRef }>{ /* What: Right Ear Group Element. Why: The ear sways on its own. How: The timeline turns this from the ear's base, behind the hood. */ }


						<ShaLisCom shaRecArr={ RIG_EAR_ARR } />{ /* What: Shape List Component. Why: The ear is drawn in flat shapes. How: This paints its shapes. */ }


					</g>



					<ShaLisCom shaRecArr={ HEA_SHA_ARR } />{ /* What: Shape List Component. Why: The face looks out of the hood. How: This paints its shapes. */ }



					<g ref={ bluGroRef }>{ /* What: Blush Group Element. Why: The boy turns redder with every line. How: The timeline brings this in by quarters. */ }


						<ShaLisCom shaRecArr={ BLU_SHA_ARR } />{ /* What: Shape List Component. Why: The cheeks are drawn in flat shapes. How: This paints its shapes. */ }


					</g>



					<g ref={ pupGroRef }>{ /* What: Pupil Group Element. Why: The boy's eyes follow the talk. How: The timeline slides this from side to side. */ }


						<ShaLisCom shaRecArr={ PUP_SHA_ARR } />{ /* What: Shape List Component. Why: The pupils are drawn in flat shapes. How: This paints its shapes. */ }


					</g>



					<g
						ref={ lidGroRef }

						className={ cssModObj.lidCloGro }
					>{ /* What: Lid Closed Group Element. Why: The boy blinks. How: The timeline shows this for a moment at a time, over the eyes. */ }


						<ShaLisCom shaRecArr={ LID_SHA_ARR } />{ /* What: Shape List Component. Why: The eyelids are drawn in flat shapes. How: This paints its shapes. */ }


					</g>


				</svg>



				<div
					ref={ bubZonRef }

					className={ cssModObj.bubZonDiv }

					aria-hidden='true'
				>{ /* What: Bubble Zone Div Element. Why: The bubbles stay off the boy. How: This holds all four in the room beside or above him, hidden from screen readers, which get the lines from the list below. */ }


					{ LIN_TEX_ARR.map( ( linTexStr, linIndNum ) => ( // What: Bubble Loop. Why: Each line has its own bubble. How: This renders all four, each shown in turn by the timeline.


						<div
							key={ linIndNum }

							className={` ${ cssModObj.bubSpoDiv }   ${ linIndNum % 2 === 0 ? cssModObj.bubSpoDivLeft : cssModObj.bubSpoDivRight } `} // What: Spot Side Class. Why: Each speaker keeps to one side of the boy. How: This sends the first and third lines left, and the second and fourth right.
							style={{ '--bub-acr-off' : spoRecArr[ linIndNum ].acrNum, '--bub-dow-off' : spoRecArr[ linIndNum ].dowNum, '--bub-til-ang' : `${ spoRecArr[ linIndNum ].tilNum }deg` } as CSSProperties}
						>{ /* What: Bubble Spot Div Element. Why: The timeline scales the bubble, which would undo a place set on it. How: This sits at the line's random spot and tilt and holds it. */ }


							<div
								className={ cssModObj.linBubDiv }

								data-element-name-hook='linBubDiv'
							>{ linTexStr }</div>{ /* What: Line Bubble Div Element. Why: Someone in the family is speaking. How: This shows the line in a round bubble with no pointer, found by its hook for the timeline to pop up. */ }


						</div>


					))}


				</div>



				<div
					ref={ lauZonRef }

					className={ cssModObj.lauZonDiv }

					aria-hidden='true'
				>{ /* What: Laugh Zone Div Element. Why: The little brother is laughing just out of sight. How: This holds all his laughs in the lower left corner, hidden from screen readers, since they're only background noise. */ }


					{ LAU_REC_ARR.map( ( lauRecObj ) => ( // What: Laugh Loop. Why: Each laugh has its own moment. How: This renders them all, each shown in turn by the timeline.


						<span
							key={ lauRecObj.texStr }

							className={` ${ cssModObj.lauSouSpa }   ${ lauRecObj.sizStr === 'large' ? cssModObj.lauSouSpaLarge : '' }   ${ lauRecObj.sizStr === 'small' ? cssModObj.lauSouSpaSmall : '' } `}
						>{ lauRecObj.texStr }</span> // What: Laugh Sound Span Element. Why: The laugh is lettered rather than spoken in a bubble. How: This shows the sound at its size, medium without a modifier.


					))}


				</div>



				<div className={ cssModObj.greWraDiv }>{ /* What: Greeting Wrap Div Element. Why: The greeting ends the card. How: This centers it over the boy's head. */ }


					<h1
						ref={ greTitRef }

						className={ cssModObj.greTitHea }
					>Merry Christmas Story{ namParStr ? `, ${ namParStr }` : '' }!</h1>{ /* What: Greeting Title Heading Element. Why: The greeting is the page's h1, made out to its recipient. How: This holds the words the timeline hops in, adding the recipient's name when the link carries one. */ }


				</div>



				{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


					<p
						ref={ senLinRef }

						className={ cssModObj.senLinPar }
					>From { froParStr }</p> // What: Sender Line Paragraph Element. Why: The card is signed by its sender. How: This shows the line on the floor in the bottom right corner.


				) }



				<ul className={ cssModObj.scrReaUno }>{ /* What: Screen Reader Unordered List Element. Why: The bubbles come and go too fast for a screen reader. How: This holds the same lines, hidden from view. */ }


					{ LIN_TEX_ARR.map( ( linTexStr ) => <li key={ linTexStr }>{ linTexStr }</li> ) /* What: Screen Reader Line Loop. Why: Each line is read whole. How: This lists all four in order. */ }


				</ul>


			</div>


		</div>


	);


}

// #endregion StoCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugin and React hook have to be registered before the timeline uses them. How: This registers both once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { StoCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


