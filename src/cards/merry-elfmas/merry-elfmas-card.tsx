


// #region Imports

import cssModObj from './merry-elfmas-card.module.css'; // What: CSS Module Object. Why: The card's room, drawing, lettering, and finale are styled in its own module. How: This maps each class name in merry-elfmas-card.module.css to its scoped name.


import { cdnPowFun       } from '../../utils/rhythm.ts';   // What: Core-Design-Number Power Function. Why: The card's angles and the grin's stretch sit on the scale as powers of the core design number. How: This returns that power.
import { durSecFun       } from '../../utils/rhythm.ts';   // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { ELF_SHA_ARR     } from './elf-drawing.ts';        // What: Elf Shapes Array. Why: The elf arrives after Santa. How: These draw him in order.
import { FAC_ABO_ARR     } from './elf-drawing.ts';        // What: Face Above Array. Why: The finale's bubble sits above the face on a wide screen. How: These draw it, pointing down.
import { FAC_BES_ARR     } from './elf-drawing.ts';        // What: Face Beside Array. Why: The finale's bubble sits beside the face on any other screen. How: These draw it, pointing down and left.
import { FAC_SHA_ARR     } from './elf-drawing.ts';        // What: Face Shapes Array. Why: The elf's face closes the card. How: These draw it, without its mouth and hat.
import { gsaEasFun       } from '../../ui/gsap-ease.ts';   // What: GSAP Easing Function. Why: GSAP can't read the stylesheet's cubic-bezier curves on its own. How: This registers an easing token as a named GSAP ease.
import { gsap            } from 'gsap';                    // What: GSAP. Why: The card plays as one timeline of popping in, writing, and peeking. How: This is the animation library that builds and plays it.
import { HAT_SHA_ARR     } from './elf-drawing.ts';        // What: Hat Shapes Array. Why: The face's hat bobs on its own. How: These draw it.
import { MOU_SHA_ARR     } from './elf-drawing.ts';        // What: Mouth Shapes Array. Why: The face's grin widens on its own. How: These draw the mouth.
import { redMotFun       } from '../../utils/motion.ts';   // What: Reduced Motion Function. Why: A visitor who asked for less motion should get the finished card at once. How: This reports whether reduced motion is on.
import { SAN_SHA_ARR     } from './elf-drawing.ts';        // What: Santa Shapes Array. Why: Santa and his throne arrive first. How: These draw them in order.
import { SCE_BUB_ARR     } from './elf-drawing.ts';        // What: Scene Bubble Array. Why: The elf tells Santa off in a bubble. How: These draw its pointer and body.
import { ShaLisCom       } from '../../ui/shape-list.tsx'; // What: Shape List Component. Why: The card is drawn as flat shapes. How: This paints a list of them.
import { SME_SHA_ARR     } from './elf-drawing.ts';        // What: Smell Shapes Array. Why: The smell drifts from Santa to the elf on its own. How: These draw its two lines.
import { SplitText       } from 'gsap/SplitText';          // What: Split Text. Why: The lettering and the bubbles' lines write in one letter at a time. How: This GSAP plugin wraps each letter so it can animate on its own.
import { useGSAP         } from '@gsap/react';             // What: Use GSAP. Why: The timeline has to be built after the card renders and undone when it leaves. How: This GSAP hook runs it in a context it reverts on unmount.
import { useRef          } from 'react';                   // What: Use Reference. Why: The timeline animates specific elements. How: Each animated element gets a ref.
import { useSearchParams } from 'react-router';            // What: Use Search Parameters. Why: The card can name its sender and recipient. How: This reads the address's ?from= and ?name= parameters.


import type { JSX } from 'react'; // What: JSX. Why: The component declares the elements it returns. How: This types its return as a JSX element.

// #endregion Imports



/**
 * merry-elfmas-card.tsx = Merry Elfmas Card
 *
 * @summary
 * A Christmas card about a big elf who isn't fooled by the store's Santa,
 * painted in flat shapes. The scene builds itself: Santa and his throne pop in
 * piece by piece, then the elf leaning in to sniff him, the smell drifting to
 * his nose from then on. The elf's speech bubble pops up and his line writes
 * in. Then "Merry Elfmas" writes in at the top, each letter a different color
 * with a little wobble as it lands, made out to the recipient by name when the
 * link carries ?name=, and, when the link carries ?from=, the sender's "From"
 * sign-off below the drawing. Last, the elf's grinning face peeks up from the
 * bottom edge, stops halfway, pops all the way up, grins wider, and says its
 * own line, his hat's bell bobbing from then on. Every angle and duration is a
 * step on the design scale, and the curves are the stylesheet's easing tokens.
 * Under reduced motion the card opens finished and still. The drawing's shapes
 * live in elf-drawing.ts.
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

const FAC_TEX_STR = 'I like to smile. Smiling’s my favorite!';                                               // What: Face Text String. Why: The face's bubble carries the elf's happiest line. How: The bubble's visible copy writes in by letter while a hidden copy gives screen readers the whole line.
const LET_COL_ARR = [ '--elf-red-col', '--elf-gre-col', '--elf-blu-col', '--elf-ora-col', '--elf-pur-col' ]; // What: Letter Color Array. Why: Each letter of the lettering is a different color. How: Each letter takes the next of these color tokens, in order, read from the card's root.
const SCE_TEX_STR = 'You smell like beef and cheese, not Santa. You sit on a throne of lies!';               // What: Scene Text String. Why: The elf's bubble carries his line to the store's Santa. How: The bubble's visible copy writes in by letter while a hidden copy gives screen readers the whole line.
const TIL_POW_ARR = [ 1, 2, 0, 1, 2, 0 ];                                                                    // What: Tilt Power Array. Why: The letters settle a little crooked, each its own way, as if hung by hand. How: Each letter rests tilted by the core design number to the next of these powers, about 1 to 1.75 degrees, alternating left and right.

// #endregion Constants



// #region Helpers

// #region popShaFun

/**
 * popShaFun = Pop Shapes Function
 *
 * @summary
 * Adds one group of the drawing to the timeline, starting at the given
 * position: each of its shapes, one after another from the back to the
 * front, fades in as it springs up from about three quarters of its size.
 * The shapes wait hidden until their turn.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param timLinObj - Timeline Object: The card's timeline.
 * @param groEleObj - Group Element Object: The group holding the shapes, as
 *                    ShaLisCom renders them.
 * @param posValStr - Position Value String: Where on the timeline the group
 *                    starts, as GSAP reads a position.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * popShaFun(timLinObj, groEleObj, '+=0.37') // => void
 * ```
 *
*/

const popShaFun = ( timLinObj : gsap.core.Timeline, groEleObj : Element, posValStr : string ) : void => { // What: Pop Shapes Function. Why: Every group of the drawing builds itself the same way. How: This adds one staggered step for its shapes.


	timLinObj.from( groEleObj.children, { autoAlpha : 0, duration : durSecFun( 'p03' ), ease : gsaEasFun( 'ove' ), scale : cdnPowFun( -1 ), stagger : durSecFun( 'm02' ), transformOrigin : '50% 50%' }, posValStr ); // What: Shape Pop Step. Why: The picture builds up piece by piece. How: This springs each shape up from about three quarters of its size over a Base Plus 3 step, each a Base Minus 2 step after the last. // Duration Animation Base Plus 3 ~= 366.9ms, Core-Design-Number to the Power of -1 ~= 0.755, Duration Animation Base Minus 2 ~= 89.9ms


};

// #endregion popShaFun



// #region wriLetFun

/**
 * wriLetFun = Write Letters Function
 *
 * @summary
 * Adds one line of lettering to the timeline, starting at the given
 * position: each letter, one after another, is uncovered from left to
 * right, the way a pen writes it. With a wobble, each also swings in from a
 * tilt of about 9.5 degrees and springs to rest a little crooked. The
 * letters wait hidden until their turn.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param timLinObj - Timeline Object: The card's timeline.
 * @param chaEleArr - Character Element Array: The line's letters, as
 *                    SplitText wraps them.
 * @param staGapStr - Stagger Gap String: The duration step between each
 *                    letter's start.
 * @param wobValBoo - Wobble Value Boolean: Whether each letter wobbles as it
 *                    lands.
 * @param posValStr - Position Value String: Where on the timeline the line
 *                    starts, as GSAP reads a position.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * wriLetFun(timLinObj, chaEleArr, 'm02', true, '+=0.64') // => void
 * ```
 *
*/

const wriLetFun = ( timLinObj : gsap.core.Timeline, chaEleArr : Element[], staGapStr : string, wobValBoo : boolean, posValStr : string ) : void => { // What: Write Letters Function. Why: Every line of lettering writes in the same way. How: This adds a small timeline per letter, each a stagger after the last.


	const bouEasStr = gsaEasFun( 'bou' ); // What: Bounce Easing String. Why: A wobbling letter springs past its rest before it settles. How: This registers the bounce token and keeps its GSAP name.
	const linTimObj = gsap.timeline();    // What: Line Timeline Object. Why: The line's letters write on their own schedule inside the card's. How: This holds them, and is added to the card's timeline at the line's position.
	const wobAngNum = cdnPowFun( 8 );     // What: Wobble Angle Number. Why: A letter swings in from a small tilt. How: This is the core design number to the power of 8, about 9.48 degrees. // Core-Design-Number to the Power of 8 ~= 9.484



	chaEleArr.forEach( ( chaEleObj, chaIndNum ) => { // What: Letter Loop. Why: Each letter writes in on its own, a stagger after the one before. How: This builds a small timeline per letter and adds it to the line's.


		const letTimObj = gsap.timeline();              // What: Letter Timeline Object. Why: A letter's uncovering and wobble play together. How: This holds the letter's steps.
		const sidValNum = chaIndNum % 2 === 0 ? -1 : 1; // What: Side Value Number. Why: The letters lean left and right in turn. How: This is -1 for every other letter and 1 for the rest.


		letTimObj.from( chaEleObj, { clipPath : 'inset(0% 100% 0% 0%)', duration : durSecFun( 'm01' ), ease : 'none' } ); // What: Write Step. Why: A letter appears the way a pen writes it. How: This uncovers it from left to right over a Base Minus 1 step. // Duration Animation Base Minus 1 ~= 119.2ms



		if ( wobValBoo ) letTimObj.fromTo( chaEleObj, { rotation : sidValNum * wobAngNum * -1 }, { duration : durSecFun( 'p02' ), ease : bouEasStr, rotation : sidValNum * cdnPowFun( TIL_POW_ARR[ chaIndNum % TIL_POW_ARR.length ] ) }, '<' ); // What: Wobble Step. Why: Each letter lands with a little wobble and rests a little crooked. How: Alongside the writing, this swings it from a tilt one way to a small rest tilt the other, over a Base Plus 2 step. // Duration Animation Base Plus 2 ~= 277.0ms


		linTimObj.add( letTimObj, chaIndNum * durSecFun( staGapStr ) ); // What: Letter Add Call. Why: The letters write one after another. How: This starts each a stagger step after the one before.


	} );



	timLinObj.add( linTimObj, posValStr ); // What: Line Add Call. Why: The line plays at its place in the card. How: This adds its timeline at the given position.


};

// #endregion wriLetFun



// #region popBubFun

/**
 * popBubFun = Pop Bubble Function
 *
 * @summary
 * Adds a speech bubble's arrival to the timeline, starting at the given
 * position: pointer and body together, it fades in and springs up to its
 * full size out of the given point, at or near its pointer's tip.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param timLinObj - Timeline Object: The card's timeline.
 * @param groEleObj - Group Element Object: The bubble's group.
 * @param tipOriStr - Tip Origin String: The point it grows from in the
 *                    drawing's box, as GSAP reads an SVG origin.
 * @param posValStr - Position Value String: Where on the timeline the
 *                    bubble starts, as GSAP reads a position.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * popBubFun(timLinObj, groEleObj, '448 246', '+=0.64') // => void
 * ```
 *
*/

const popBubFun = ( timLinObj : gsap.core.Timeline, groEleObj : Element, tipOriStr : string, posValStr : string ) : void => { // What: Pop Bubble Function. Why: Both bubbles arrive the same way. How: This adds one step that grows the bubble out of whoever is speaking.


	timLinObj.from( groEleObj, { autoAlpha : 0, duration : durSecFun( 'p04' ), ease : gsaEasFun( 'ove' ), scale : 0, svgOrigin : tipOriStr }, posValStr ); // What: Bubble Pop Step. Why: The line bursts out of the elf. How: This grows the bubble from nothing at the given point over a Base Plus 4 step. // Duration Animation Base Plus 4 ~= 486.1ms


};

// #endregion popBubFun

// #endregion Helpers



// #region Components

// #region MeeCarCom

/**
 * MeeCarCom = Merry-Elfmas Card Component
 *
 * @summary
 * The Merry Elfmas card: a pale wall and floor with the greeting across the
 * top, the scene of the elf sniffing Santa below it with the elf's bubble
 * above them, the "From" sign-off at the bottom right, and the elf's face
 * waiting below the bottom left edge for the finale. Its one GSAP timeline is
 * built in useGSAP when the card opens, so leaving the card or replaying it
 * reverts every tween and split. The greeting adds the recipient's name when
 * the link carries ?name=, and the sign-off shows only when it carries ?from=.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's room, drawing, lettering, and finale.
 *
 * @example
 * ```tsx
 * MeeCarCom() // => <MeeCarCom />
 * ```
 *
*/

function MeeCarCom () : JSX.Element {


	const carDivRef = useRef< HTMLDivElement >( null );     // What: Card Div Reference. Why: The timeline's selectors and cleanup are scoped to the card, and its colors are read from its root. How: This holds the card's root.
	const elfGroRef = useRef< SVGGElement >( null );        // What: Elf Group Reference. Why: The elf arrives after Santa. How: This holds his shapes' group.
	const facBubRef = useRef< SVGGElement >( null );        // What: Face Bubble Reference. Why: The face's bubble pops up. How: This holds the bubble's group.
	const facMovRef = useRef< HTMLDivElement >( null );     // What: Face Move Reference. Why: The face peeks up from the bottom edge. How: This holds the box the timeline slides.
	const facVisRef = useRef< HTMLSpanElement >( null );    // What: Face Visible Reference. Why: The face's line writes in by letter. How: This holds the span SplitText splits.
	const greTitRef = useRef< HTMLHeadingElement >( null ); // What: Greeting Title Reference. Why: The greeting writes in by letter. How: This holds the heading.
	const hatGroRef = useRef< SVGGElement >( null );        // What: Hat Group Reference. Why: The face's hat bobs. How: This holds the hat's group.
	const mouGroRef = useRef< SVGGElement >( null );        // What: Mouth Group Reference. Why: The face's grin widens. How: This holds the mouth's group.
	const sanGroRef = useRef< SVGGElement >( null );        // What: Santa Group Reference. Why: Santa and his throne arrive first. How: This holds their shapes' group.
	const sceBubRef = useRef< SVGGElement >( null );        // What: Scene Bubble Reference. Why: The elf's bubble pops up. How: This holds the bubble's group.
	const sceVisRef = useRef< HTMLSpanElement >( null );    // What: Scene Visible Reference. Why: The elf's line writes in by letter. How: This holds the span SplitText splits.
	const senVisRef = useRef< HTMLSpanElement >( null );    // What: Sender Visible Reference. Why: The "From" line writes in by letter. How: This holds the span SplitText splits, or nothing without a sender.
	const smeGroRef = useRef< SVGGElement >( null );        // What: Smell Group Reference. Why: The smell lines keep drifting. How: This holds the lines' group.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.



	// #region Elfmas Timeline

	/**
	 * merry-elfmas-card.tsx = Elfmas Timeline
	 *
	 * @summary
	 * The card's one timeline: after a pause, Santa and his throne pop in
	 * piece by piece, then the elf does the same, and the smell lines drift
	 * toward his nose from then on. His bubble pops up and his line writes in,
	 * then the greeting writes in letter by letter in its colors, then the
	 * "From" sign-off when the link carries it. Last, the face peeks up from
	 * the bottom edge, stops about halfway, pops the rest of the way, and
	 * grins wider while its bubble pops up and its line writes in. Then the
	 * hat starts a bob that never ends. Under reduced motion the timeline
	 * jumps straight to its end, and neither the smell nor the hat moves.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Elfmas Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const bouEasStr = gsaEasFun( 'bou' );                                                              // What: Bounce Easing String. Why: The face pops up and grins with a spring. How: This registers the bounce token and keeps its GSAP name.
		const decEasStr = gsaEasFun( 'dec' );                                                              // What: Decelerate Easing String. Why: The face slows as it peeks up. How: This registers the decelerate token and keeps its GSAP name.
		const facSplObj = SplitText.create( facVisRef.current, { aria : 'none', type : 'words, chars' } ); // What: Face Split Object. Why: The face's line writes in one letter at a time. How: This wraps the visible copy's words and letters, adding no labels, since a hidden copy speaks for it.
		const inoEasStr = gsaEasFun( 'ino' );                                                              // What: In-Out Easing String. Why: The hat eases into and out of each bob. How: This registers the in-out token and keeps its GSAP name.
		const pauPosStr = `+=${ durSecFun( 'p05' ) }`;                                                     // What: Pause Position String. Why: Each step waits a moment after the one before. How: This GSAP position starts a step the duration scale's Base Plus 5 step, about 644ms, after the last ends. // Duration Animation Base Plus 5 ~= 643.9ms
		const rooStyObj = getComputedStyle( carDivRef.current! );                                          // What: Root Style Object. Why: The letters' colors are the card's own tokens. How: This reads the card root's computed style. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const sceSplObj = SplitText.create( sceVisRef.current, { aria : 'none', type : 'words, chars' } ); // What: Scene Split Object. Why: The elf's line writes in one letter at a time. How: This wraps the visible copy's words and letters, adding no labels, since a hidden copy speaks for it.
		const timLinObj = gsap.timeline();                                                                 // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words, chars' } );                // What: Title Split Object. Why: The greeting writes in one letter at a time. How: This wraps its words and letters, labeling the heading with its full text.

		const letColArr = LET_COL_ARR.map( ( tokNamStr ) => rooStyObj.getPropertyValue( tokNamStr ).trim() );                             // What: Letter Color Array. Why: GSAP sets a color it's given, not a token's name. How: This reads each one's value from the card's root.
		const senChaArr = senVisRef.current ? SplitText.create( senVisRef.current, { aria : 'none', type : 'words, chars' } ).chars : []; // What: Sender Character Array. Why: The "From" sign-off writes in by letter, when the link carries a sender. How: This splits its visible copy, adding no labels since a hidden copy speaks for it, or is empty without one.


		gsap.set( [ ...titSplObj.chars, ...senChaArr ], { color : ( chaIndNum : number ) => letColArr[ chaIndNum % letColArr.length ] } ); // What: Letter Color Set. Why: Each letter of the lettering is a different color. How: This colors the greeting's and sign-off's letters in turn through the five colors.



		// #region Smell Drift

		/**
		 * merry-elfmas-card.tsx = Smell Drift
		 *
		 * @summary
		 * The smell lines' endless loop, held paused until they're in. Each
		 * line drifts toward the elf's nose as it fades out, then starts again
		 * from Santa's side, fading in as it drifts back to where it's drawn,
		 * so the loop has no seam. The lower line runs half a cycle behind the
		 * upper one, so one of them always shows.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		const smeLooObj = gsap.timeline( { paused : true } ); // What: Smell Loop Object. Why: Both lines drift on a loop outside the card's timeline, so it can end while they carry on. How: This holds each line's loop, paused until the timeline plays it.



		Array.from( smeGroRef.current!.children ).forEach( ( linCurEle, linIndNum ) => { // What: Smell Line Loop. Why: Each line drifts on its own. How: This builds a repeating timeline per line and adds it to the loop. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.


			const driTimObj = gsap.timeline( { repeat : -1 } ); // What: Drift Timeline Object. Why: A line's drift never ends. How: This repeats its two halves forever.


			driTimObj.to( linCurEle, { duration : durSecFun( 'p07' ), ease : 'none', opacity : 0, x : 16 } ); // What: Drift Out Step. Why: The smell reaches the elf's nose. How: This slides the line 16 of the drawing's units right as it fades out, over a Base Plus 7 step. // Duration Animation Base Plus 7 ~= 1,130.0ms

			driTimObj.fromTo( linCurEle, { opacity : 0, x : -16 }, { duration : durSecFun( 'p07' ), ease : 'none', immediateRender : false, opacity : 1, x : 0 } ); // What: Drift In Step. Why: More of the smell leaves Santa. How: This starts the line 16 units to the left and slides it back to its place as it fades in, over a Base Plus 7 step. // Duration Animation Base Plus 7 ~= 1,130.0ms

			smeLooObj.add( driTimObj, linIndNum * durSecFun( 'p07' ) ); // What: Drift Add Call. Why: The lines take turns, so one always shows. How: This starts the lower line half a cycle after the upper one. // Duration Animation Base Plus 7 ~= 1,130.0ms


		} );

		// #endregion Smell Drift



		popShaFun( timLinObj, sanGroRef.current!, `+=${ durSecFun( 'p03' ) }` ); // What: Santa Pop Call. Why: Santa and his throne arrive first. How: After a Base Plus 3 step, this pops their shapes in. // Duration Animation Base Plus 3 ~= 366.9ms // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		popShaFun( timLinObj, elfGroRef.current!, '>' ); // What: Elf Pop Call. Why: The elf arrives once Santa is there. How: This pops his shapes in, starting as Santa's last one lands. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		popShaFun( timLinObj, smeGroRef.current!, '>' ); // What: Smell Pop Call. Why: The elf catches the smell once he's leaning in. How: This pops both lines in, starting as his last shape lands. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		timLinObj.call( () => { if ( !redMotFun() ) smeLooObj.play(); } ); // What: Smell Drift Start Call. Why: The smell drifts from then on, but never under reduced motion. How: This plays the paused loop once both lines are in.

		popBubFun( timLinObj, sceBubRef.current!, '448 246', pauPosStr ); // What: Scene Bubble Pop Call. Why: The elf speaks once he's there. How: After a pause, this grows his bubble out of its pointer's tip. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		wriLetFun( timLinObj, sceSplObj.chars, 'm05', false, '>' ); // What: Scene Line Write Call. Why: The elf's line writes in once his bubble is up. How: This uncovers its letters one after another, a Base Minus 5 step apart. // Duration Animation Base Minus 5 ~= 38.7ms

		wriLetFun( timLinObj, titSplObj.chars, 'm02', true, pauPosStr ); // What: Greeting Write Call. Why: The greeting comes after the elf's line. How: After a pause, this writes its letters in, a Base Minus 2 step apart, each wobbling as it lands. // Duration Animation Base Minus 2 ~= 89.9ms



		if ( senChaArr.length > 0 ) wriLetFun( timLinObj, senChaArr, 'm02', true, pauPosStr ); // What: Sender Line Write Call. Why: The card is signed before the finale, when the link carries a sender. How: After a pause, this writes its letters in like the greeting's.



		// #region Face Finale

		/**
		 * merry-elfmas-card.tsx = Face Finale
		 *
		 * @summary
		 * The elf's face slides up from below the bottom edge and stops a
		 * little past halfway, peeking. After a moment it pops the rest of the
		 * way up with a spring, and its grin stretches wider from a little
		 * over half its width. Its bubble pops up with the grin and its line
		 * writes in, and once that's in, the hat's bob starts unless reduced
		 * motion is on.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		const hatTweObj = gsap.fromTo( hatGroRef.current, { rotation : cdnPowFun( 3 ) * -1 }, { duration : durSecFun( 'p07' ), ease : inoEasStr, paused : true, repeat : -1, rotation : cdnPowFun( 3 ), svgOrigin : '150 125', yoyo : true } ); // What: Hat Tween Object. Why: The hat's bell keeps bobbing, as if he's still bouncing with joy. How: This rocks the hat about 2.32 degrees each way around its brim's middle, each swing a Base Plus 7 step, held paused until the face's line is in. // Core-Design-Number to the Power of 3 ~= 2.325, Duration Animation Base Plus 7 ~= 1,130.0ms


		timLinObj.fromTo( facMovRef.current, { yPercent : 110 }, { duration : durSecFun( 'p05' ), ease : decEasStr, yPercent : 45 }, pauPosStr ); // What: Face Peek Step. Why: The face peeks up from the bottom edge. How: After a pause, this slides it from a tenth of its height below the edge, so it never peeks early, to a little past halfway up over a Base Plus 5 step. // Duration Animation Base Plus 5 ~= 643.9ms

		timLinObj.to( facMovRef.current, { duration : durSecFun( 'p03' ), ease : bouEasStr, yPercent : 0 }, `+=${ durSecFun( 'p06' ) }` ); // What: Face Pop Step. Why: After peeking, the face pops all the way up. How: A Base Plus 6 step later, this springs it the rest of the way over a Base Plus 3 step. // Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 3 ~= 366.9ms

		timLinObj.from( mouGroRef.current, { duration : durSecFun( 'p04' ), ease : bouEasStr, scaleX : cdnPowFun( -2 ), svgOrigin : '150 262' }, '>' ); // What: Grin Step. Why: His grin widens once he's up. How: This stretches the mouth from about 57% of its width around its middle over a Base Plus 4 step. // Core-Design-Number to the Power of -2 ~= 0.570, Duration Animation Base Plus 4 ~= 486.1ms

		popBubFun( timLinObj, facBubRef.current!, '20 196', '<' ); // What: Face Bubble Pop Call. Why: The face speaks as it grins. How: Alongside the grin, this grows its bubble out of its lower left corner, where either layout's pointer ends. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		wriLetFun( timLinObj, facSplObj.chars, 'm04', false, '>' ); // What: Face Line Write Call. Why: The face's line writes in once its bubble is up. How: This uncovers its letters one after another, a Base Minus 4 step apart. // Duration Animation Base Minus 4 ~= 51.3ms

		timLinObj.call( () => { if ( !redMotFun() ) hatTweObj.play(); } ); // What: Hat Bob Start Call. Why: The hat bobs once the line is in, but never under reduced motion. How: This plays the paused bob when the timeline reaches its end.

		// #endregion Face Finale



		if ( redMotFun() ) timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: A visitor who asked for less motion should see the finished card at once. How: This jumps the timeline to its end.


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Elfmas Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.meeCarDiv }
		>{ /* What: Merry-Elfmas Card Div Element. Why: The card fills the screen with a room, its lettering, drawing, and finale laid out in it. How: This holds them all and sets the colors and sizes they share. */ }


			<h1
				ref={ greTitRef }

				className={ cssModObj.greTitHea }
			>Merry Elfmas{ namParStr ? `, ${ namParStr }!` : '' }</h1>{ /* What: Greeting Title Heading Element. Why: The greeting leads the card, as the page's h1, made out to its recipient. How: This holds the words the timeline writes in by letter, adding the recipient's name and an exclamation mark when the link carries one. */ }



			<div className={ cssModObj.sceCelDiv }>{ /* What: Scene Cell Div Element. Why: The drawing takes whatever room the lettering leaves. How: This fills the middle row and centers the drawing in it. */ }


				<div className={ cssModObj.sceWraDiv }>{ /* What: Scene Wrap Div Element. Why: The drawing and its bubble's words scale together, at the drawing's shape. How: This is the largest box of the drawing's shape that fits the cell, holding both, with the floor behind them. */ }


					<svg
						className={ cssModObj.sceDraSvg }

						viewBox='0 0 800 760'

						aria-label='Santa on his golden throne, with a big elf in a pointy green hat leaning in to sniff him'
						role='img'
					>{ /* What: Scene Drawing SVG Element. Why: The card's picture is Santa and a suspicious elf. How: This draws Santa and his throne, the elf, the smell between them, and the elf's bubble, in that order, in the drawing's own box. */ }


						<g ref={ sanGroRef }>{ /* What: Santa Group Element. Why: Santa and his throne arrive first. How: The timeline pops in each shape in this. */ }


							<ShaLisCom shaRecArr={ SAN_SHA_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g ref={ elfGroRef }>{ /* What: Elf Group Element. Why: The elf stands over Santa's side. How: The timeline pops in each shape in this. */ }


							<ShaLisCom shaRecArr={ ELF_SHA_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g ref={ smeGroRef }>{ /* What: Smell Group Element. Why: The elf has caught Santa's scent. How: The timeline pops in each line in this, then keeps both drifting toward his nose. */ }


							<ShaLisCom shaRecArr={ SME_SHA_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


						</g>



						<g ref={ sceBubRef }>{ /* What: Bubble Shape Group Element. Why: The elf tells Santa off. How: The timeline grows this out of its pointer, which aims at him. */ }


							<ShaLisCom shaRecArr={ SCE_BUB_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


						</g>


					</svg>



					<p className={ cssModObj.bubTexPar }>{ /* What: Bubble Text Paragraph Element. Why: The elf's line sits in his bubble. How: This holds its visible copy and its hidden copy, centered on the bubble's body. */ }


						<span
							ref={ sceVisRef }

							aria-hidden='true'
						>{ SCE_TEX_STR }</span>{ /* What: Scene Visible Span Element. Why: Split into letters, the line would be read out one letter at a time. How: This shows the copy the timeline writes in, hidden from screen readers. */ }

						<span className={ cssModObj.scrReaSpa }>{ SCE_TEX_STR }</span>{ /* What: Screen Reader Span Element. Why: Screen readers should hear the line whole. How: This holds the same line, hidden from view. */ }


					</p>


				</div>


			</div>



			{ froParStr && ( // What: Sender Line Check. Why: The "From" line only shows when the link names a sender. How: This renders it when ?from= is set.


				<p className={ cssModObj.senLinPar }>{ /* What: Sender Line Paragraph Element. Why: The card is signed by its sender, below the drawing. How: This holds the "From" line's visible copy and its hidden copy, at the bottom right. */ }


					<span
						ref={ senVisRef }

						aria-hidden='true'
					>From { froParStr }</span>{ /* What: Sender Visible Span Element. Why: Split into letters, the line would be read out one letter at a time. How: This shows the copy the timeline writes in, hidden from screen readers. */ }

					<span className={ cssModObj.scrReaSpa }>From { froParStr }</span>{ /* What: Screen Reader Span Element. Why: Screen readers should hear the line whole. How: This holds the same line, hidden from view. */ }


				</p>


			) }



			<div className={ cssModObj.finWraDiv }>{ /* What: Finale Wrap Div Element. Why: The face and its bubble rise at the bottom left for the finale. How: This holds them there, clear of the floating bar on a narrow screen. */ }


				<div className={ cssModObj.facCliDiv }>{ /* What: Face Clip Div Element. Why: The face peeks up from an edge, hidden below it until it rises. How: This clips everything below its own bottom. */ }


					<div
						ref={ facMovRef }

						className={ cssModObj.facMovDiv }
					>{ /* What: Face Move Div Element. Why: The face slides up as one piece. How: This holds its drawing, moved by the timeline. */ }


						<svg
							className={ cssModObj.facDraSvg }

							viewBox='0 0 300 330'

							aria-hidden='true'
						>{ /* What: Face Drawing SVG Element. Why: The finale's face is decoration, its words given by its bubble. How: This draws the face, then its mouth and hat, which move on their own. */ }


							<ShaLisCom shaRecArr={ FAC_SHA_ARR } />{ /* What: Shape List Component. Why: The face is drawn in flat shapes. How: This paints its shapes. */ }



							<g ref={ mouGroRef }>{ /* What: Mouth Group Element. Why: The grin stretches on its own. How: The timeline widens this. */ }


								<ShaLisCom shaRecArr={ MOU_SHA_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


							</g>



							<g ref={ hatGroRef }>{ /* What: Hat Group Element. Why: The hat bobs on its own. How: The timeline rocks this. */ }


								<ShaLisCom shaRecArr={ HAT_SHA_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


							</g>


						</svg>


					</div>


				</div>



				<div className={ cssModObj.facBubDiv }>{ /* What: Face Bubble Div Element. Why: The face says its line from up and to its right. How: This places the bubble with its tail at the face. */ }


					<svg
						className={ cssModObj.facBubSvg }

						viewBox='0 0 400 200'

						aria-hidden='true'
					>{ /* What: Face Bubble SVG Element. Why: The bubble is decoration around the face's line. How: This draws it in its own box. */ }


						<g ref={ facBubRef }>{ /* What: Bubble Shape Group Element. Why: The face speaks. How: The timeline grows this out of its pointer, which aims at the face. */ }


							<g className={ cssModObj.bubAboGro }>{ /* What: Bubble Above Group Element. Why: A wide screen has the bubble above the face. How: This holds the one that points down, shown only there. */ }


								<ShaLisCom shaRecArr={ FAC_ABO_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


							</g>



							<g className={ cssModObj.bubBesGro }>{ /* What: Bubble Beside Group Element. Why: An upright or short screen has the bubble beside the face. How: This holds the one that points down and left, shown only there. */ }


								<ShaLisCom shaRecArr={ FAC_BES_ARR } />{ /* What: Shape List Component. Why: This piece is drawn in flat shapes. How: This paints its shapes. */ }


							</g>


						</g>


					</svg>



					<p className={ cssModObj.facTexPar }>{ /* What: Face Text Paragraph Element. Why: The face's line sits in its bubble. How: This holds its visible copy and its hidden copy, centered on the bubble's body. */ }


						<span
							ref={ facVisRef }

							aria-hidden='true'
						>{ FAC_TEX_STR }</span>{ /* What: Face Visible Span Element. Why: Split into letters, the line would be read out one letter at a time. How: This shows the copy the timeline writes in, hidden from screen readers. */ }

						<span className={ cssModObj.scrReaSpa }>{ FAC_TEX_STR }</span>{ /* What: Screen Reader Span Element. Why: Screen readers should hear the line whole. How: This holds the same line, hidden from view. */ }


					</p>


				</div>


			</div>


		</div>


	);


}

// #endregion MeeCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugin and React hook have to be registered before the timeline uses them. How: This registers both once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { MeeCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


