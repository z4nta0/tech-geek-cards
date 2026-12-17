


// #region Imports

import cssModObj from './merry-elfmas-card.module.css'; // What: CSS Module Object. Why: The card's paper, drawing, lettering, and finale are styled in its own module. How: This maps each class name in merry-elfmas-card.module.css to its scoped name.


import { cdnPowFun       } from '../../utils/rhythm.ts'; // What: Core-Design-Number Power Function. Why: The card's angles and the grin's stretch sit on the scale as powers of the core design number. How: This returns that power.
import { DrawSVGPlugin   } from 'gsap/DrawSVGPlugin';    // What: Draw SVG Plugin. Why: The drawing's outlines and scribbles draw themselves stroke by stroke. How: This GSAP plugin animates how much of a path's stroke shows.
import { durSecFun       } from '../../utils/rhythm.ts'; // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { ELF_PAR_ARR     } from './crayon-drawing.ts';   // What: Elf Parts Array. Why: The elf draws himself after Santa. How: This lists his parts in drawing order.
import { FAC_BUB_OBJ     } from './crayon-drawing.ts';   // What: Face Bubble Object. Why: The finale's face says its line in a bubble. How: This holds the bubble's body and tail paths.
import { FAC_PAR_ARR     } from './crayon-drawing.ts';   // What: Face Parts Array. Why: The finale's face is drawn in crayon. How: This lists its parts, without its mouth and hat.
import { gsaEasFun       } from '../../ui/gsap-ease.ts'; // What: GSAP Easing Function. Why: GSAP can't read the stylesheet's cubic-bezier curves on its own. How: This registers an easing token as a named GSAP ease.
import { gsap            } from 'gsap';                  // What: GSAP. Why: The card plays as one timeline of drawing, writing, and peeking. How: This is the animation library that builds and plays it.
import { HAT_PAR_ARR     } from './crayon-drawing.ts';   // What: Hat Parts Array. Why: The face's hat bobs on its own. How: This lists the hat's parts.
import { MOU_PAR_ARR     } from './crayon-drawing.ts';   // What: Mouth Parts Array. Why: The face's grin widens on its own. How: This lists the mouth's parts.
import { redMotFun       } from '../../utils/motion.ts'; // What: Reduced Motion Function. Why: A visitor who asked for less motion should get the finished card at once. How: This reports whether reduced motion is on.
import { SAN_PAR_ARR     } from './crayon-drawing.ts';   // What: Santa Parts Array. Why: Santa and his throne draw themselves first. How: This lists their parts in drawing order.
import { SCE_BUB_OBJ     } from './crayon-drawing.ts';   // What: Scene Bubble Object. Why: The elf tells Santa off in a bubble. How: This holds the bubble's body and tail paths.
import { SplitText       } from 'gsap/SplitText';        // What: Split Text. Why: The lettering and the bubbles' lines write in one letter at a time. How: This GSAP plugin wraps each letter so it can animate on its own.
import { useGSAP         } from '@gsap/react';           // What: Use GSAP. Why: The timeline has to be built after the card renders and undone when it leaves. How: This GSAP hook runs it in a context it reverts on unmount.
import { useRef          } from 'react';                 // What: Use Reference. Why: The timeline animates specific elements. How: Each animated element gets a ref.
import { useSearchParams } from 'react-router';          // What: Use Search Parameters. Why: The card can name its sender and recipient. How: This reads the address's ?from= and ?name= parameters.


import type { BubPatTyp } from './crayon-drawing.ts'; // What: Bubble Path Type. Why: The bubble component takes a bubble's paths. How: This types its prop.
import type { JSX       } from 'react';               // What: JSX. Why: The components declare the elements they return. How: This types their returns as JSX elements.
import type { ParRecTyp } from './crayon-drawing.ts'; // What: Part Record Type. Why: The part list component takes a list of parts. How: This types its prop.
import type { Ref       } from 'react';               // What: Reference. Why: The components hand their group to the timeline. How: This types their ref props.

// #endregion Imports



/**
 * merry-elfmas-card.tsx = Merry Elfmas Card
 *
 * @summary
 * A Christmas card in tribute to Elf, drawn in crayon on lined paper, the
 * way a child might draw it, only a little neater. The scene draws itself:
 * Santa and his throne first, every outline traced stroke by stroke and then
 * scribbled in with color, then a big elf leaning in to sniff him. The elf's
 * speech bubble traces itself and his line writes in: "You smell like beef
 * and cheese, not Santa. You sit on a throne of lies!" Then "Merry Elfmas"
 * writes in at the top, each letter a different crayon color with a little
 * wobble as it lands, made out to the recipient by name when the link
 * carries ?name=, and, when the link carries ?from=, the sender's "From"
 * sign-off below the drawing. Last, the elf's grinning face peeks up from
 * the bottom edge, stops halfway, pops all the way up, grins wider, and
 * says "I like to smile. Smiling’s my favorite!", his hat's pom-pom bobbing
 * from then on. Every angle and duration is a step on the design scale, and
 * the curves are the stylesheet's easing tokens. Under reduced motion the
 * card opens finished and still.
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

const FAC_TEX_STR = 'I like to smile. Smiling’s my favorite!';                                   // What: Face Text String. Why: The face's bubble carries the elf's happiest line. How: The bubble's visible copy writes in by letter while a hidden copy gives screen readers the whole line.
const LET_COL_ARR = [ '--elf-red-col', '--elf-gre-col', '--elf-blu-col', '--elf-ora-col', '--elf-pur-col' ]; // What: Letter Color Array. Why: Each letter of the lettering is a different crayon. How: Each letter takes the next of these color tokens, in order, read from the card's root.
const SCE_TEX_STR = 'You smell like beef and cheese, not Santa. You sit on a throne of lies!';    // What: Scene Text String. Why: The elf's bubble carries his line to the store's Santa. How: The bubble's visible copy writes in by letter while a hidden copy gives screen readers the whole line.
const TIL_POW_ARR = [ 1, 2, 0, 1, 2, 0 ];                                                         // What: Tilt Power Array. Why: The letters settle a little crooked, each its own way, like a child's handwriting. How: Each letter rests tilted by the core design number to the next of these powers, about 1 to 1.75 degrees, alternating left and right.

// #endregion Constants



// #region Helpers

// #region draParFun

/**
 * draParFun = Draw Parts Function
 *
 * @summary
 * Adds one group of the drawing to the timeline, starting at the given
 * position: each part's outline traces itself, one after another, its plain
 * paper fill coming in as it does so it covers whatever it's drawn over,
 * and a dot fades in whole; then each part's scribble colors it in, one
 * after another. The parts wait hidden until their turn.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param timLinObj - Timeline Object: The card's timeline.
 * @param groEleObj - Group Element Object: The group holding the parts, one
 *                    group per part, as ParLisCom renders them.
 * @param posValStr - Position Value String: Where on the timeline the group
 *                    starts, as GSAP reads a position.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * draParFun(timLinObj, groEleObj, '+=0.37') // => void
 * ```
 *
*/

const draParFun = ( timLinObj : gsap.core.Timeline, groEleObj : Element, posValStr : string ) : void => { // What: Draw Parts Function. Why: Every group of the drawing draws itself the same way. How: This adds a timeline of outlines, then the group's scribbles, to the card's.


	const decEasStr = gsaEasFun( 'dec' ); // What: Decelerate Easing String. Why: A crayon stroke slows as it closes. How: This registers the decelerate token and keeps its GSAP name.
	const outTimObj = gsap.timeline();    // What: Outline Timeline Object. Why: The outlines trace one after another inside the card's timeline. How: This holds them, and is added to the card's at the group's position.



	Array.from( groEleObj.children ).forEach( ( parGroEle, parIndNum ) => { // What: Part Loop. Why: Each part's outline traces on its own, a stagger after the one before. How: This builds a small timeline per part and adds it to the outlines'.


		const basEleObj = parGroEle.querySelector( '[data-element-name-hook~="parBasPat"]' ); // What: Base Element Object. Why: A shape's paper fill comes in as it's outlined. How: This finds it, or null for a line or dot.
		const dotEleObj = parGroEle.querySelector( '[data-element-name-hook~="parDotPat"]' ); // What: Dot Element Object. Why: A dot fades in whole rather than tracing. How: This finds it, or null for any other part.
		const outEleObj = parGroEle.querySelector( '[data-element-name-hook~="parOutPat"]' ); // What: Outline Element Object. Why: A shape's or line's outline traces itself. How: This finds it, or null for a dot.
		const parTimObj = gsap.timeline();                                                     // What: Part Timeline Object. Why: A part's outline and fill play together. How: This holds the part's steps.


		if ( outEleObj ) parTimObj.from( outEleObj, { drawSVG : 0, duration : durSecFun( 'p01' ), ease : decEasStr } ); // What: Outline Trace Step. Why: The outline draws itself like a crayon stroke. How: This grows its stroke from nothing over a Base Plus 1 step. // Duration Animation Base Plus 1 ~= 209.1ms



		if ( basEleObj ) parTimObj.from( basEleObj, { autoAlpha : 0, duration : durSecFun( 'p01' ), ease : decEasStr }, '<' ); // What: Base Fill Step. Why: A shape covers what it's drawn over as its outline traces. How: Alongside the trace, this fades its paper fill in over a Base Plus 1 step. // Duration Animation Base Plus 1 ~= 209.1ms



		if ( dotEleObj ) parTimObj.from( dotEleObj, { autoAlpha : 0, duration : durSecFun( 'p01' ), ease : decEasStr } ); // What: Dot Fade Step. Why: A dot is too small to trace. How: This fades it in over a Base Plus 1 step. // Duration Animation Base Plus 1 ~= 209.1ms



		outTimObj.add( parTimObj, parIndNum * durSecFun( 'm03' ) ); // What: Part Add Call. Why: The outlines trace one after another. How: This starts each a Base Minus 3 step after the one before. // Duration Animation Base Minus 3 ~= 67.9ms


	} );



	timLinObj.add( outTimObj, posValStr ); // What: Outline Add Call. Why: The group draws at its place in the card. How: This adds the outlines' timeline at the given position.

	timLinObj.from( groEleObj.querySelectorAll( '[data-element-name-hook~="parScrPat"]' ), { drawSVG : 0, duration : durSecFun( 'p02' ), ease : 'none', stagger : durSecFun( 'm02' ) } ); // What: Scribble Step. Why: Once outlined, each part is colored in. How: This scribbles each part's color in over a Base Plus 2 step, each a Base Minus 2 step after the last. // Duration Animation Base Plus 2 ~= 277.0ms, Duration Animation Base Minus 2 ~= 89.9ms


};

// #endregion draParFun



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


		const letTimObj = gsap.timeline();                  // What: Letter Timeline Object. Why: A letter's uncovering and wobble play together. How: This holds the letter's steps.
		const sidValNum = chaIndNum % 2 === 0 ? -1 : 1;     // What: Side Value Number. Why: The letters lean left and right in turn. How: This is -1 for every other letter and 1 for the rest.


		letTimObj.from( chaEleObj, { clipPath : 'inset(0% 100% 0% 0%)', duration : durSecFun( 'm01' ), ease : 'none' } ); // What: Write Step. Why: A letter appears the way a pen writes it. How: This uncovers it from left to right over a Base Minus 1 step. // Duration Animation Base Minus 1 ~= 119.2ms



		if ( wobValBoo ) letTimObj.fromTo( chaEleObj, { rotation : sidValNum * wobAngNum * -1 }, { duration : durSecFun( 'p02' ), ease : bouEasStr, rotation : sidValNum * cdnPowFun( TIL_POW_ARR[ chaIndNum % TIL_POW_ARR.length ] ) }, '<' ); // What: Wobble Step. Why: Each letter lands with a little wobble and rests a little crooked. How: Alongside the writing, this swings it from a tilt one way to a small rest tilt the other, over a Base Plus 2 step. // Duration Animation Base Plus 2 ~= 277.0ms


		linTimObj.add( letTimObj, chaIndNum * durSecFun( staGapStr ) ); // What: Letter Add Call. Why: The letters write one after another. How: This starts each a stagger step after the one before.


	} );



	timLinObj.add( linTimObj, posValStr ); // What: Line Add Call. Why: The line plays at its place in the card. How: This adds its timeline at the given position.


};

// #endregion wriLetFun



// #region draBubFun

/**
 * draBubFun = Draw Bubble Function
 *
 * @summary
 * Adds a speech bubble's drawing to the timeline, starting at the given
 * position: its tail and then its body trace their outlines, their white
 * fills coming in as they do.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param timLinObj - Timeline Object: The card's timeline.
 * @param groEleObj - Group Element Object: The bubble's group, as BubDraCom
 *                    renders it.
 * @param posValStr - Position Value String: Where on the timeline the
 *                    bubble starts, as GSAP reads a position.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * draBubFun(timLinObj, groEleObj, '+=0.64') // => void
 * ```
 *
*/

const draBubFun = ( timLinObj : gsap.core.Timeline, groEleObj : Element, posValStr : string ) : void => { // What: Draw Bubble Function. Why: Both bubbles draw themselves the same way. How: This traces their outlines and fades their fills in.


	const decEasStr = gsaEasFun( 'dec' ); // What: Decelerate Easing String. Why: A crayon stroke slows as it closes. How: This registers the decelerate token and keeps its GSAP name.


	timLinObj.from( groEleObj.querySelectorAll( '[data-element-name-hook~="bubOutPat"]' ), { drawSVG : 0, duration : durSecFun( 'p04' ), ease : decEasStr, stagger : durSecFun( 'p01' ) }, posValStr ); // What: Bubble Trace Step. Why: The bubble's outline draws itself, tail first. How: This grows each outline's stroke over a Base Plus 4 step, the body a Base Plus 1 step after the tail. // Duration Animation Base Plus 4 ~= 486.1ms, Duration Animation Base Plus 1 ~= 209.1ms

	timLinObj.from( groEleObj.querySelectorAll( '[data-element-name-hook~="bubFilPat"]' ), { autoAlpha : 0, duration : durSecFun( 'p04' ), ease : decEasStr, stagger : durSecFun( 'p01' ) }, '<' ); // What: Bubble Fill Step. Why: The bubble turns white as it's outlined, covering what's behind it. How: Alongside the trace, this fades each fill in the same way. // Duration Animation Base Plus 4 ~= 486.1ms, Duration Animation Base Plus 1 ~= 209.1ms


};

// #endregion draBubFun

// #endregion Helpers



// #region Components

type PlcProTyp = { parArr : ParRecTyp[], ref? : Ref< SVGGElement > }; // What: Part List Component Props Type. Why: The part list draws a list of parts and can hand its group to the timeline. How: This names its parts and its optional ref.

// #region ParLisCom

/**
 * ParLisCom = Part List Component
 *
 * @summary
 * Draws a list of crayon parts, in order, each in a group of its own: a
 * shape is a plain paper fill, its scribble clipped to its outline, and its
 * ink outline on top; a dot is an ink-filled outline; and a line is a bare
 * ink stroke. A shape's clip path takes the part's ID, so every part in the
 * card needs a different one.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.parArr - Part Array: The parts to draw, in drawing order.
 * @param props.ref    - Reference: The group holding the parts, for the
 *                       timeline to find them in.
 *
 * @returns The parts' group.
 *
 * @example
 * ```tsx
 * ParLisCom({ parArr: SAN_PAR_ARR, ref }) // => <ParLisCom />
 * ```
 *
*/

function ParLisCom ( { parArr, ref } : PlcProTyp ) : JSX.Element {


	return (


		<g ref={ ref }>{ /* What: Part List Group Element. Why: The timeline draws the parts in order. How: This holds one group per part. */ }


			{ parArr.map( ( parRecObj ) => ( // What: Part Map Call. Why: Every part is drawn the same way for its kind. How: This renders one group per part, keyed by its ID.


				<g key={ parRecObj.ideStr }>{ /* What: Part Group Element. Why: A part's fill, scribble, and outline belong together. How: This holds them in that order, so the outline sits on top. */ }


					{ parRecObj.kinStr === 'shape' && ( // What: Shape Check. Why: Only a shape is filled and scribbled in. How: This renders its clip path, paper fill, and scribble.


						<>{ /* What: Shape Fragment. Why: A shape's clip path, fill, and scribble render together. How: This groups them without adding an element. */ }


							<clipPath id={ `parScrCli--${ parRecObj.ideStr }` }>{ /* What: Part Scribble Clippath Element. Why: The scribble covers the shape's whole box, but should only show inside the shape. How: This clips to the shape's outline, its ID named for the part. */ }


								<path d={ parRecObj.outStr } />{ /* What: Clip Outline Path Element. Why: The clip follows the shape's outline. How: This repeats the outline's path. */ }


							</clipPath>


							<path
								className={ cssModObj.parBasPat }

								data-element-name-hook='parBasPat'

								d={ parRecObj.outStr }
							/>{ /* What: Part Base Path Element. Why: A shape covers whatever it's drawn over, the way a child's crayon does. How: This fills the outline with paper. */ }

							<path
								className={ cssModObj.parScrPat }
								style={{ stroke : `var( ${ parRecObj.colStr } )` }}

								data-element-name-hook='parScrPat'

								clipPath={ `url(#parScrCli--${ parRecObj.ideStr })` }
								d={ parRecObj.scrStr! } // What: Non-Null Note. Why: TypeScript can't see that every shape has a scribble. How: shaParFun gives every shape one.
							/>{ /* What: Part Scribble Path Element. Why: The shape is colored in by scribbling. How: This draws the zigzag in the part's crayon color, clipped to its outline. */ }


						</>


					) }



					<path
						className={ parRecObj.kinStr === 'dot' ? cssModObj.parDotPat : cssModObj.parOutPat }

						data-element-name-hook={ parRecObj.kinStr === 'dot' ? 'parDotPat' : 'parOutPat' } // What: Outline Hook. Why: The timeline traces an outline but fades a dot in. How: This names a dot's path apart from every other outline.

						d={ parRecObj.outStr }
					/>{ /* What: Part Outline Path Element. Why: Every part is drawn in ink. How: This strokes its outline, or fills it with ink for a dot. */ }


				</g>


			))}


		</g>


	);


}

// #endregion ParLisCom



type BdcProTyp = { bubObj : BubPatTyp, ref : Ref< SVGGElement > }; // What: Bubble Drawing Component Props Type. Why: The bubble drawing draws one bubble and hands its group to the timeline. How: This names its paths and its ref.

// #region BubDraCom

/**
 * BubDraCom = Bubble Drawing Component
 *
 * @summary
 * Draws a speech bubble in crayon: its tail, then its body, each a white
 * fill with an ink outline. The body comes second, so its fill covers the
 * tail's base and the two read as one shape.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.bubObj - Bubble Object: The bubble's body and tail paths.
 * @param props.ref    - Reference: The bubble's group, for the timeline to
 *                       find its paths in.
 *
 * @returns The bubble's group.
 *
 * @example
 * ```tsx
 * BubDraCom({ bubObj: SCE_BUB_OBJ, ref }) // => <BubDraCom />
 * ```
 *
*/

function BubDraCom ( { bubObj, ref } : BdcProTyp ) : JSX.Element {


	return (


		<g ref={ ref }>{ /* What: Bubble Drawing Group Element. Why: The timeline finds the bubble's paths in it. How: This holds the tail and the body, each a fill under an outline. */ }


			<path
				className={ cssModObj.bubFilPat }

				data-element-name-hook='bubFilPat'

				d={ bubObj.taiStr }
			/>{ /* What: Bubble Fill Path Element. Why: The tail is white. How: This fills the tail's path. */ }


			<path
				className={ cssModObj.bubOutPat }

				data-element-name-hook='bubOutPat'

				d={ bubObj.taiStr }
			/>{ /* What: Bubble Outline Path Element. Why: The tail is outlined in ink. How: This strokes the tail's path. */ }


			<path
				className={ cssModObj.bubFilPat }

				data-element-name-hook='bubFilPat'

				d={ bubObj.bodStr }
			/>{ /* What: Bubble Fill Path Element. Why: The body is white, and covers the tail's base. How: This fills the body's path. */ }


			<path
				className={ cssModObj.bubOutPat }

				data-element-name-hook='bubOutPat'

				d={ bubObj.bodStr }
			/>{ /* What: Bubble Outline Path Element. Why: The body is outlined in ink. How: This strokes the body's path. */ }


		</g>


	);


}

// #endregion BubDraCom



// #region MeeCarCom

/**
 * MeeCarCom = Merry-Elfmas Card Component
 *
 * @summary
 * The Merry Elfmas card: a sheet of lined paper with the greeting across the
 * top, the crayon scene of the elf sniffing Santa below it with the elf's
 * bubble above them, the "From" sign-off at the bottom right, and the elf's
 * face waiting below the bottom left edge for the finale. Its one GSAP
 * timeline is built in useGSAP when the card opens, so leaving the card or
 * replaying it reverts every tween and split. The greeting adds the
 * recipient's name when the link carries ?name=, and the sign-off shows only
 * when it carries ?from=.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's paper, drawing, lettering, and finale.
 *
 * @example
 * ```tsx
 * MeeCarCom() // => <MeeCarCom />
 * ```
 *
*/

function MeeCarCom () : JSX.Element {


	const carDivRef = useRef< HTMLDivElement >( null );     // What: Card Div Reference. Why: The timeline's selectors and cleanup are scoped to the card, and its colors are read from its root. How: This holds the card's root.
	const elfGroRef = useRef< SVGGElement >( null );        // What: Elf Group Reference. Why: The elf draws himself after Santa. How: This holds his parts' group.
	const facBubRef = useRef< SVGGElement >( null );        // What: Face Bubble Reference. Why: The face's bubble draws itself. How: This holds the bubble's group.
	const facMovRef = useRef< HTMLDivElement >( null );     // What: Face Move Reference. Why: The face peeks up from the bottom edge. How: This holds the box the timeline slides.
	const facVisRef = useRef< HTMLSpanElement >( null );    // What: Face Visible Reference. Why: The face's line writes in by letter. How: This holds the span SplitText splits.
	const greTitRef = useRef< HTMLHeadingElement >( null ); // What: Greeting Title Reference. Why: The greeting writes in by letter. How: This holds the heading.
	const hatGroRef = useRef< SVGGElement >( null );        // What: Hat Group Reference. Why: The face's hat bobs. How: This holds the hat's group.
	const mouGroRef = useRef< SVGGElement >( null );        // What: Mouth Group Reference. Why: The face's grin widens. How: This holds the mouth's group.
	const sanGroRef = useRef< SVGGElement >( null );        // What: Santa Group Reference. Why: Santa and his throne draw themselves first. How: This holds their parts' group.
	const sceBubRef = useRef< SVGGElement >( null );        // What: Scene Bubble Reference. Why: The elf's bubble draws itself. How: This holds the bubble's group.
	const sceVisRef = useRef< HTMLSpanElement >( null );    // What: Scene Visible Reference. Why: The elf's line writes in by letter. How: This holds the span SplitText splits.
	const senVisRef = useRef< HTMLSpanElement >( null );    // What: Sender Visible Reference. Why: The "From" line writes in by letter. How: This holds the span SplitText splits, or nothing without a sender.

	const [ seaParObj ] = useSearchParams(); // What: Search Parameters Object. Why: The card can name its sender and recipient. How: This reads the address's query.

	const froParStr = seaParObj.get( 'from' ); // What: From Parameter String. Why: A shared link can carry the sender's name. How: This reads ?from=, or null without one.
	const namParStr = seaParObj.get( 'name' ); // What: Name Parameter String. Why: A shared link can carry the recipient's name. How: This reads ?name=, or null without one.



	// #region Elfmas Timeline

	/**
	 * merry-elfmas-card.tsx = Elfmas Timeline
	 *
	 * @summary
	 * The card's one timeline: after a pause, Santa and his throne draw
	 * themselves, outlines and then color, then the elf does the same. His
	 * bubble traces itself and his line writes in, then the greeting writes
	 * in letter by letter in crayon colors, then the "From" sign-off when the
	 * link carries it. Last, the face peeks up from the bottom edge, stops
	 * about halfway, pops the rest of the way, and grins wider while its
	 * bubble draws and its line writes in. Then the hat starts a bob that
	 * never ends. Under reduced motion the timeline jumps straight to its
	 * end, and the hat never bobs.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Elfmas Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const bouEasStr = gsaEasFun( 'bou' );                                                                 // What: Bounce Easing String. Why: The face pops up and grins with a spring. How: This registers the bounce token and keeps its GSAP name.
		const decEasStr = gsaEasFun( 'dec' );                                                                 // What: Decelerate Easing String. Why: The face slows as it peeks up. How: This registers the decelerate token and keeps its GSAP name.
		const facSplObj = SplitText.create( facVisRef.current, { aria : 'none', type : 'words, chars' } );     // What: Face Split Object. Why: The face's line writes in one letter at a time. How: This wraps the visible copy's words and letters, adding no labels, since a hidden copy speaks for it.
		const inoEasStr = gsaEasFun( 'ino' );                                                                 // What: In-Out Easing String. Why: The hat eases into and out of each bob. How: This registers the in-out token and keeps its GSAP name.
		const pauPosStr = `+=${ durSecFun( 'p05' ) }`;                                                        // What: Pause Position String. Why: Each step waits a moment after the one before. How: This GSAP position starts a step the duration scale's Base Plus 5 step, about 644ms, after the last ends. // Duration Animation Base Plus 5 ~= 643.9ms
		const rooStyObj = getComputedStyle( carDivRef.current! );                                            // What: Root Style Object. Why: The crayon colors are the card's own tokens. How: This reads the card root's computed style. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.
		const sceSplObj = SplitText.create( sceVisRef.current, { aria : 'none', type : 'words, chars' } );     // What: Scene Split Object. Why: The elf's line writes in one letter at a time. How: This wraps the visible copy's words and letters, adding no labels, since a hidden copy speaks for it.
		const timLinObj = gsap.timeline();                                                                    // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline.
		const titSplObj = SplitText.create( greTitRef.current, { type : 'words, chars' } );                   // What: Title Split Object. Why: The greeting writes in one letter at a time. How: This wraps its words and letters, labeling the heading with its full text.

		const letColArr = LET_COL_ARR.map( ( tokNamStr ) => rooStyObj.getPropertyValue( tokNamStr ).trim() ); // What: Letter Color Array. Why: GSAP sets a color it's given, not a token's name. How: This reads each crayon token's value from the card's root.
		const senChaArr = senVisRef.current ? SplitText.create( senVisRef.current, { aria : 'none', type : 'words, chars' } ).chars : []; // What: Sender Character Array. Why: The "From" sign-off writes in by letter, when the link carries a sender. How: This splits its visible copy, adding no labels since a hidden copy speaks for it, or is empty without one.


		gsap.set( [ ...titSplObj.chars, ...senChaArr ], { color : ( chaIndNum : number ) => letColArr[ chaIndNum % letColArr.length ] } ); // What: Crayon Color Set. Why: Each letter of the lettering is a different crayon. How: This colors the greeting's and sign-off's letters in turn through the crayon colors.



		draParFun( timLinObj, sanGroRef.current!, `+=${ durSecFun( 'p03' ) }` ); // What: Santa Draw Call. Why: Santa and his throne draw themselves first. How: After a Base Plus 3 step, this traces their outlines and colors them in. // Duration Animation Base Plus 3 ~= 366.9ms // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		draParFun( timLinObj, elfGroRef.current!, '>' ); // What: Elf Draw Call. Why: The elf draws himself once Santa is done. How: This traces his outlines and colors him in, starting as Santa's last scribble ends. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		draBubFun( timLinObj, sceBubRef.current!, pauPosStr ); // What: Scene Bubble Draw Call. Why: The elf's bubble appears once he's drawn. How: After a pause, this traces it and fills it white. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		wriLetFun( timLinObj, sceSplObj.chars, 'm05', false, '>' ); // What: Scene Line Write Call. Why: The elf's line writes in once his bubble is drawn. How: This uncovers its letters one after another, a Base Minus 5 step apart. // Duration Animation Base Minus 5 ~= 38.7ms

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
		 * over half its width. Its bubble then traces itself and its line
		 * writes in, and once that's in, the hat's bob starts unless reduced
		 * motion is on.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		const hatTweObj = gsap.fromTo( hatGroRef.current, { rotation : cdnPowFun( 3 ) * -1 }, { duration : durSecFun( 'p07' ), ease : inoEasStr, paused : true, repeat : -1, rotation : cdnPowFun( 3 ), svgOrigin : '150 125', yoyo : true } ); // What: Hat Tween Object. Why: The hat's pom-pom keeps bobbing, as if he's still bouncing with joy. How: This rocks the hat about 2.32 degrees each way around its brim's middle, each swing a Base Plus 7 step, held paused until the face's line is in. // Core-Design-Number to the Power of 3 ~= 2.325, Duration Animation Base Plus 7 ~= 1,130.0ms


		timLinObj.fromTo( facMovRef.current, { yPercent : 110 }, { duration : durSecFun( 'p05' ), ease : decEasStr, yPercent : 45 }, pauPosStr ); // What: Face Peek Step. Why: The face peeks up from the bottom edge. How: After a pause, this slides it from a tenth of its height below the edge, so its outline never peeks early, to a little past halfway up over a Base Plus 5 step. // Duration Animation Base Plus 5 ~= 643.9ms

		timLinObj.to( facMovRef.current, { duration : durSecFun( 'p03' ), ease : bouEasStr, yPercent : 0 }, `+=${ durSecFun( 'p06' ) }` ); // What: Face Pop Step. Why: After peeking, the face pops all the way up. How: A Base Plus 6 step later, this springs it the rest of the way over a Base Plus 3 step. // Duration Animation Base Plus 6 ~= 853.0ms, Duration Animation Base Plus 3 ~= 366.9ms

		timLinObj.from( mouGroRef.current, { duration : durSecFun( 'p04' ), ease : bouEasStr, scaleX : cdnPowFun( -2 ), svgOrigin : '150 262' }, '>' ); // What: Grin Step. Why: His grin widens once he's up. How: This stretches the mouth from about 57% of its width around its middle over a Base Plus 4 step. // Core-Design-Number to the Power of -2 ~= 0.570, Duration Animation Base Plus 4 ~= 486.1ms

		draBubFun( timLinObj, facBubRef.current!, '<' ); // What: Face Bubble Draw Call. Why: The face speaks as it grins. How: Alongside the grin, this traces its bubble and fills it white. // What: Non-Null Note. Why: TypeScript can't see that the ref is set. How: useGSAP runs after the render that attaches it.

		wriLetFun( timLinObj, facSplObj.chars, 'm04', false, '>' ); // What: Face Line Write Call. Why: The face's line writes in once its bubble is drawn. How: This uncovers its letters one after another, a Base Minus 4 step apart. // Duration Animation Base Minus 4 ~= 51.3ms

		timLinObj.call( () => { if ( !redMotFun() ) hatTweObj.play(); } ); // What: Hat Bob Start Call. Why: The hat bobs once the line is in, but never under reduced motion. How: This plays the paused bob when the timeline reaches its end.

		// #endregion Face Finale



		if ( redMotFun() ) timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: A visitor who asked for less motion should see the finished card at once. How: This jumps the timeline to its end.


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Elfmas Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.meeCarDiv }
		>{ /* What: Merry-Elfmas Card Div Element. Why: The card fills the screen with a sheet of paper, its lettering, drawing, and finale laid out on it. How: This holds them all and sets the colors and sizes they share. */ }


			<h1
				ref={ greTitRef }

				className={ cssModObj.greTitHea }
			>Merry Elfmas{ namParStr ? `, ${ namParStr }!` : '' }</h1>{ /* What: Greeting Title Heading Element. Why: The greeting leads the card, as the page's h1, made out to its recipient. How: This holds the words the timeline writes in by letter, adding the recipient's name and an exclamation mark when the link carries one. */ }



			<div className={ cssModObj.sceCelDiv }>{ /* What: Scene Cell Div Element. Why: The drawing takes whatever room the lettering leaves. How: This fills the middle row and centers the drawing in it. */ }


				<div className={ cssModObj.sceWraDiv }>{ /* What: Scene Wrap Div Element. Why: The drawing and its bubble's words scale together, at the drawing's shape. How: This is the largest box of the drawing's shape that fits the cell, holding both. */ }


					<svg
						className={ cssModObj.sceDraSvg }

						viewBox='0 0 800 760'

						aria-label='A crayon drawing of Santa on his golden throne, with a big elf in a pointy green hat leaning in to sniff him'
						role='img'
					>{ /* What: Scene Drawing SVG Element. Why: The card's picture is a child's crayon drawing. How: This draws Santa and his throne, the elf, and the elf's bubble, in that order, in the drawing's own box. */ }


						<ParLisCom
							ref={ sanGroRef }

							parArr={ SAN_PAR_ARR }
						/>{ /* What: Part List Component. Why: Santa and his throne are drawn first. How: This draws their parts. */ }



						<ParLisCom
							ref={ elfGroRef }

							parArr={ ELF_PAR_ARR }
						/>{ /* What: Part List Component. Why: The elf is drawn over Santa's side. How: This draws his parts and the smell lines. */ }



						<BubDraCom
							ref={ sceBubRef }

							bubObj={ SCE_BUB_OBJ }
						/>{ /* What: Bubble Drawing Component. Why: The elf tells Santa off. How: This draws his bubble above them, its tail pointing at him. */ }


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


							<ParLisCom parArr={ FAC_PAR_ARR } />{ /* What: Part List Component. Why: The face is drawn in crayon. How: This draws its parts. */ }



							<ParLisCom
								ref={ mouGroRef }

								parArr={ MOU_PAR_ARR }
							/>{ /* What: Part List Component. Why: The grin stretches on its own. How: This draws the mouth in a group of its own. */ }



							<ParLisCom
								ref={ hatGroRef }

								parArr={ HAT_PAR_ARR }
							/>{ /* What: Part List Component. Why: The hat bobs on its own. How: This draws the hat in a group of its own. */ }


						</svg>


					</div>


				</div>



				<div className={ cssModObj.facBubDiv }>{ /* What: Face Bubble Div Element. Why: The face says its line from up and to its right. How: This places the bubble with its tail at the face. */ }


					<svg
						className={ cssModObj.facBubSvg }

						viewBox='0 0 400 200'

						aria-hidden='true'
					>{ /* What: Face Bubble SVG Element. Why: The bubble is decoration around the face's line. How: This draws it in its own box. */ }


						<BubDraCom
							ref={ facBubRef }

							bubObj={ FAC_BUB_OBJ }
						/>{ /* What: Bubble Drawing Component. Why: The face speaks. How: This draws its bubble, its tail pointing down at the face. */ }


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

gsap.registerPlugin( DrawSVGPlugin, SplitText, useGSAP ); // What: Plugin Registration Call. Why: GSAP's plugins and React hook have to be registered before the timeline uses them. How: This registers all three once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { MeeCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


