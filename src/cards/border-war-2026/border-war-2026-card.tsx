


// #region Imports

import cssModObj from './border-war-2026-card.module.css'; // What: CSS Module Object. Why: The card's layout, scoreboard, lettering, and ring are styled in its own module. How: This maps each class name in border-war-2026-card.module.css to its scoped name.


import { cdnPowFun } from '../../utils/rhythm.ts'; // What: Core-Design-Number Power Function. Why: The card's angles sit on the scale as powers of the core design number, such as a hit fighter's lean. How: This returns that power.
import { durSecFun } from '../../utils/rhythm.ts'; // What: Duration Second Function. Why: Every duration in the timeline is a step on the duration scale, and GSAP takes seconds. How: This returns a step's length in seconds.
import { gsaEasFun } from '../../ui/gsap-ease.ts'; // What: GSAP Easing Function. Why: GSAP can't read the stylesheet's cubic-bezier curves on its own. How: This registers an easing token as a named GSAP ease.
import { gsap      } from 'gsap';                  // What: GSAP. Why: The card plays as one timeline of score changes and punches. How: This is the animation library that builds and plays it.
import { redMotFun } from '../../utils/motion.ts'; // What: Reduced Motion Function. Why: A visitor who asked for less motion should get the finished card at once. How: This reports whether reduced motion is on.
import { rhyPixFun } from '../../utils/rhythm.ts'; // What: Rhythm Pixel Function. Why: The cheer's jolt and rumble move in pixels that sit on the rhythm. How: This returns a rhythm step's size in pixels.
import { useGSAP   } from '@gsap/react';           // What: Use GSAP. Why: The timeline has to be built after the card renders and undone when it leaves. How: This GSAP hook runs it in a context it reverts on unmount.
import { useRef    } from 'react';                 // What: Use Reference. Why: The timeline animates specific elements. How: Each animated element gets a ref.


import type { JSX       } from 'react'; // What: JSX. Why: Each component declares the element it returns. How: This types its return as a JSX element.
import type { RefObject } from 'react'; // What: Reference Object. Why: A fighter's refs are made in the card and handed to the parts that draw it. How: This types each ref a part receives.

// #endregion Imports



/**
 * border-war-2026-card.tsx = Border War 2026 Card
 *
 * @summary
 * The Border War 2026 card, for the 2026 Kansas and Missouri basketball game
 * (KU vs. MU, the rivalry known as the Border War):
 * a cartoon boxing match under a scoreboard. A blue and crimson bird stands
 * for KU and a gold and black tiger for MU, face to face in a ring with their
 * gloves up. The scoreboard steps through the game's scores, and with each
 * step the two trade punches: the side outscored in that stretch takes the
 * heavy one and gains a blemish. At the final score the winner raises both
 * gloves, and the loser sags with crossed-out eyes while stars and swirls
 * circle its head. Last, the winner's cheer fills the middle of the screen
 * and keeps moving: "Rock Chalk!" slams in a word at a time and rumbles for
 * KU, and "M-I-Z!" slides in a character at a time and swells like a chant
 * for MU. The game's scores live in one list, GAM_STE_ARR, which the whole
 * fight is worked out from. Under reduced motion the card opens on its
 * finished scene, the cheer standing still.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Hooks
 *  - Components
 *  - Module Init
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type PoiPosTyp = { xcoNum : number, ycoNum : number }; // What: Point Position Type. Why: The drawing places gloves, shoulders, and circling stars by point. How: This holds a point's X-Coordinate Number and Y-Coordinate Number, in the drawing's own units.

type FigRefTyp = { // What: Fighter References Type. Why: The timeline moves the same parts of either fighter. How: This names the ref each animated part of a fighter takes.


	bleGroRef : RefObject< SVGGElement | null >, // What: Blemish Group Reference. Why: A fighter gains its blemishes one at a time. How: This holds their group, whose children appear in order.
	bobGroRef : RefObject< SVGGElement | null >, // What: Bob Group Reference. Why: A fighter bounces on its feet. How: This holds the group the bounce moves.
	dazGroRef : RefObject< SVGGElement | null >, // What: Dazed Group Reference. Why: The loser's eye is crossed out at the end. How: This holds the crossed-out eye.
	farGloRef : RefObject< SVGGElement | null >, // What: Far Glove Reference. Why: The far arm jabs. How: This holds its glove.
	farSleRef : RefObject< SVGGElement | null >, // What: Far Sleeve Reference. Why: The far arm has to follow its glove. How: This holds the group of its two lines.
	neaGloRef : RefObject< SVGGElement | null >, // What: Near Glove Reference. Why: The near arm throws the heavy punch. How: This holds its glove.
	neaSleRef : RefObject< SVGGElement | null >, // What: Near Sleeve Reference. Why: The near arm has to follow its glove. How: This holds the group of its two lines.
	orbGroRef : RefObject< SVGGElement | null >, // What: Orbit Group Reference. Why: Stars and swirls circle the loser's head. How: This holds their group, whose children the orbit moves.
	posGroRef : RefObject< SVGGElement | null >, // What: Pose Group Reference. Why: A hit fighter leans back, and the loser stays leaning. How: This holds the group the lean turns.
	staGroRef : RefObject< SVGGElement | null >  // What: Stars Group Reference. Why: The stars and swirls show only over the loser. How: This holds the group that appears.


};

type FigProTyp = { figRefObj : FigRefTyp }; // What: Fighter Properties Type. Why: Each fighter's drawing and the face they share take the fighter's refs. How: This types the one prop, the fighter's refs.

// #endregion Types



// #region Constants

type GamSteTyp = { kanNum : number, labStr : string, misNum : number }; // What: Game Step Type. Why: The fight follows the game's score at a few moments. How: This holds one moment: kanNum, KU's score, labStr, the scoreboard's label, and misNum, MU's score.

// #region GAM_STE_ARR

/**
 * GAM_STE_ARR = Game Step Array
 *
 * @summary
 * The game's score at each moment the scoreboard shows, in order, from the
 * tip-off to the final. The whole fight is worked out from these rows: in
 * each step after the first, the side that scored fewer points since the row
 * before takes the heavy punch and gains a blemish (both do when they scored
 * the same), and the side ahead in the last row wins. A fighter shows up to
 * three blemishes. The rows are the real game's scores, which KU won 97 to
 * 64.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const GAM_STE_ARR : GamSteTyp[] = [ // What: Game Step Array. Why: The scoreboard and the fight follow the game's scores. How: Each row is one moment, with both scores and its label.


	{ kanNum : 0,  labStr : 'Tip-Off',  misNum : 0  }, // What: Tip-Off Step. Why: The game starts level. How: The scoreboard opens on this row.
	{ kanNum : 25, labStr : '1st Half', misNum : 14 }, // What: First Half Step. Why: This is the score partway through the first half. How: The scoreboard counts up to it.
	{ kanNum : 43, labStr : 'Halftime', misNum : 34 }, // What: Halftime Step. Why: This is the score at the half. How: The scoreboard counts up to it.
	{ kanNum : 70, labStr : '2nd Half', misNum : 51 }, // What: Second Half Step. Why: This is the score partway through the second half. How: The scoreboard counts up to it.
	{ kanNum : 97, labStr : 'Final',    misNum : 64 }  // What: Final Step. Why: This is the final score, which decides the winner. How: The scoreboard counts up to it, and the ending follows.


];

// #endregion GAM_STE_ARR



const DRO_POS_ARR : PoiPosTyp[] = [ { xcoNum : 142, ycoNum : 206 }, { xcoNum : 152, ycoNum : 202 } ]; // What: Drop Position Array. Why: The loser's arms hang at its sides. How: This holds where the near glove, then the far glove, ends up.
const GUA_POS_ARR : PoiPosTyp[] = [ { xcoNum : 160, ycoNum : 148 }, { xcoNum : 168, ycoNum : 140 } ]; // What: Guard Position Array. Why: A fighter holds its gloves up between punches. How: This holds where the near glove, then the far glove, rests.
const HIT_POS_ARR : PoiPosTyp[] = [ { xcoNum : 212, ycoNum : 118 }, { xcoNum : 206, ycoNum : 124 } ]; // What: Hit Position Array. Why: A punch lands on the other fighter's face. How: This holds where the near glove, then the far glove, reaches.
const SHO_POS_ARR : PoiPosTyp[] = [ { xcoNum : 126, ycoNum : 168 }, { xcoNum : 134, ycoNum : 164 } ]; // What: Shoulder Position Array. Why: Each arm runs from its shoulder to its glove. How: This holds the near shoulder, then the far one.
const VIC_POS_ARR : PoiPosTyp[] = [ { xcoNum : 64,  ycoNum : 82  }, { xcoNum : 178, ycoNum : 60  } ]; // What: Victory Position Array. Why: The winner raises both gloves high, one either side of its head. How: This holds where the near glove, then the far glove, ends up.

const FIN_STE_OBJ = GAM_STE_ARR[ GAM_STE_ARR.length - 1 ];                                 // What: Final Step Object. Why: The final score decides the winner and is read out to screen readers. How: This is the list's last row.
const KAN_WIN_BOO = FIN_STE_OBJ.kanNum > FIN_STE_OBJ.misNum;                               // What: Kansas Wins Boolean. Why: The ending depends on who won. How: This is true when KU's final score is the higher one.
const CHE_LIN_STR = KAN_WIN_BOO ? 'Rock Chalk!' : 'M-I-Z!';                                // What: Cheer Line String. Why: The card ends on the winner's cheer, which screen readers hear too. How: This picks KU's "Rock Chalk!" or MU's "M-I-Z!".
const CHE_PIE_ARR = KAN_WIN_BOO ? [ 'Rock', 'Chalk!' ] : [ 'M', '-', 'I', '-', 'Z', '!' ]; // What: Cheer Piece Array. Why: KU's cheer arrives a word at a time and MU's a character at a time. How: This splits the winner's cheer into the pieces the timeline brings in one by one.
const ORB_KIN_ARR = [ 'star', 'swirl', 'star', 'swirl', 'star' ];                          // What: Orbit Kind Array. Why: Stars and swirls take turns around the loser's head. How: The orbit draws one shape per row, evenly spaced.
const WIN_NAM_STR = KAN_WIN_BOO ? 'KU' : 'MU';                                             // What: Winner Name String. Why: The card names the winner. How: This picks the winning side's name.

const FIN_SCO_STR = `Final score: KU ${ FIN_STE_OBJ.kanNum }, MU ${ FIN_STE_OBJ.misNum }. ${ WIN_NAM_STR } wins. ${ CHE_LIN_STR }`; // What: Final Score String. Why: Screen readers get the game's result in one line. How: This joins the final scores, the winner's name, and the winner's cheer.
const RES_LIN_STR = `${ WIN_NAM_STR } Wins!`;                                                                                       // What: Result Line String. Why: The card names the winner at the end. How: This joins the winner's name and "Wins!".

// #endregion Constants



// #region Helpers

// #region orbPosFun

/**
 * orbPosFun = Orbit Position Function
 *
 * @summary
 * Where a shape circling the loser's head sits at an angle of its orbit: a
 * point on a flat ellipse, 36 units wide either side and 11 tall, around the
 * orbit's own center, so the shapes seem to circle the head seen from the
 * side.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param angDegNum - Angle Degree Number: The shape's place on the orbit, in
 *                    degrees.
 *
 * @returns The point on the orbit at that angle.
 *
 * @example
 * ```ts
 * orbPosFun(0) // => { xcoNum : 36, ycoNum : 0 }
 * ```
 *
*/

const orbPosFun = ( angDegNum : number ) : PoiPosTyp => ( { // What: Orbit Position Function. Why: Both the still drawing and the moving orbit place shapes around the head. How: This returns the ellipse's point at the angle.


	xcoNum : Math.cos( angDegNum * Math.PI / 180 ) * 36, // What: X-Coordinate Number. Why: The orbit is wide. How: This is the angle's cosine times the ellipse's 36-unit half width.
	ycoNum : Math.sin( angDegNum * Math.PI / 180 ) * 11  // What: Y-Coordinate Number. Why: The orbit is seen nearly edge on. How: This is the angle's sine times the ellipse's 11-unit half height.


} );

// #endregion orbPosFun



// #region staPoiFun

/**
 * staPoiFun = Star Points Function
 *
 * @summary
 * The points of a star centered on its own origin, as a polygon's points
 * attribute: the outline steps around the center, alternating between an
 * outer and an inner radius, starting straight up.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param tipCouNum - Tip Count Number: How many tips the star has.
 * @param outRadNum - Outer Radius Number: How far each tip reaches.
 * @param innRadNum - Inner Radius Number: How far each notch between tips
 *                    sits from the center.
 *
 * @returns The star's points, as "x,y" pairs separated by spaces.
 *
 * @example
 * ```ts
 * staPoiFun(5, 7, 3) // => '0.00,-7.00 1.76,-2.43 ...'
 * ```
 *
*/

const staPoiFun = ( tipCouNum : number, outRadNum : number, innRadNum : number ) : string => Array.from( Array( tipCouNum * 2 ).keys(), ( poiIndNum ) => { // What: Star Points Function. Why: The dizzy stars and the punch bursts are stars of different sizes. How: This maps each point's index to its "x,y" pair and joins them.


	const angRadNum = poiIndNum * Math.PI / tipCouNum - Math.PI / 2; // What: Angle Radian Number. Why: The points step evenly around the center, starting straight up. How: This is the point's index times half a tip's share of the circle, less a quarter turn.
	const radValNum = poiIndNum % 2 === 0 ? outRadNum : innRadNum;   // What: Radius Value Number. Why: Tips and notches alternate. How: Even points take the outer radius and odd ones the inner.



	return `${ ( Math.cos( angRadNum ) * radValNum ).toFixed( 2 ) },${ ( Math.sin( angRadNum ) * radValNum ).toFixed( 2 ) }`; // What: Point Pair Return. Why: A polygon takes its points as "x,y" pairs. How: This returns the point, to two decimal places.


} ).join( ' ' );

// #endregion staPoiFun

const BUR_POI_STR = staPoiFun( 12, 27, 16 ); // What: Burst Points String. Why: A landed punch flashes a spiky burst. How: This is a twelve-tipped star, 27 units out and 16 in.
const STA_POI_STR = staPoiFun( 5, 8, 3.5 );  // What: Star Points String. Why: Stars circle the loser's head. How: This is a five-tipped star, 8 units out and 3.5 in.

// #endregion Helpers



// #region Hooks

// #region useFigRefFun

/**
 * useFigRefFun = Use Fighter References Function
 *
 * @summary
 * The refs one fighter's animated parts take, made once for the card, which
 * hands them to the parts that draw the fighter and reads them in its
 * timeline.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns One ref per animated part of a fighter.
 *
 * @example
 * ```ts
 * useFigRefFun() // => { bleGroRef, bobGroRef, dazGroRef, ... }
 * ```
 *
*/

function useFigRefFun () : FigRefTyp {


	const bleGroRef = useRef< SVGGElement >( null ); // What: Blemish Group Reference. Why: A fighter gains its blemishes one at a time. How: This holds their group.
	const bobGroRef = useRef< SVGGElement >( null ); // What: Bob Group Reference. Why: A fighter bounces on its feet. How: This holds the group the bounce moves.
	const dazGroRef = useRef< SVGGElement >( null ); // What: Dazed Group Reference. Why: The loser's eye is crossed out at the end. How: This holds the crossed-out eye.
	const farGloRef = useRef< SVGGElement >( null ); // What: Far Glove Reference. Why: The far arm jabs. How: This holds its glove.
	const farSleRef = useRef< SVGGElement >( null ); // What: Far Sleeve Reference. Why: The far arm follows its glove. How: This holds its lines' group.
	const neaGloRef = useRef< SVGGElement >( null ); // What: Near Glove Reference. Why: The near arm throws the heavy punch. How: This holds its glove.
	const neaSleRef = useRef< SVGGElement >( null ); // What: Near Sleeve Reference. Why: The near arm follows its glove. How: This holds its lines' group.
	const orbGroRef = useRef< SVGGElement >( null ); // What: Orbit Group Reference. Why: Stars and swirls circle the loser's head. How: This holds their group.
	const posGroRef = useRef< SVGGElement >( null ); // What: Pose Group Reference. Why: A hit fighter leans back. How: This holds the group the lean turns.
	const staGroRef = useRef< SVGGElement >( null ); // What: Stars Group Reference. Why: The stars and swirls show only over the loser. How: This holds the group that appears.



	return { bleGroRef, bobGroRef, dazGroRef, farGloRef, farSleRef, neaGloRef, neaSleRef, orbGroRef, posGroRef, staGroRef }; // What: References Return. Why: The card needs every ref of a fighter together. How: This returns them as one object.


}

// #endregion useFigRefFun

// #endregion Hooks



// #region Components

// #region FigFacCom

/**
 * FigFacCom = Fighter Face Component
 *
 * @summary
 * The parts of a face both fighters share, drawn over the head in the
 * fighter's own space, facing right: the eye and its scowling brow; the three
 * blemishes a fighter can gain, in the order it gains them (a black eye, a
 * crossed bandage, and a lump on the head); the crossed-out eye the loser
 * ends with, which covers the open one; and the stars and swirls that circle
 * the loser's head. The timeline hides the blemishes, the crossed-out eye,
 * and the stars until each is earned.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.figRefObj - Fighter References Object: The fighter's refs,
 *                          of which the face takes the blemish, dazed,
 *                          orbit, and stars ones.
 *
 * @returns The face's shared parts, as an SVG group.
 *
 * @example
 * ```tsx
 * FigFacCom({ figRefObj }) // => <FigFacCom />
 * ```
 *
*/

function FigFacCom ( { figRefObj } : FigProTyp ) : JSX.Element {


	return (


		<g>{ /* What: Face Group Element. Why: Both fighters share an eye, blemishes, and the loser's stars. How: This holds them, over the head. */ }


			<circle
				style={{ fill : 'var( --bow-whi-col )' }} // Border-War White Color = #FFFFFF

				cx='142'
				cy='108'
				r='10'
			/>{ /* What: Eye Circle Element. Why: A big white eye reads from across the ring. How: This draws it on the front of the head. */ }

			<circle
				style={{ fill : 'var( --bow-ink-col )' }} // Border-War Ink Color = #1B1B2A

				cx='146'
				cy='109'
				r='4.5'
			/>{ /* What: Pupil Circle Element. Why: The fighter glares at the other one. How: This draws the pupil toward the front of the eye. */ }

			<path
				d='M130 97 L154 103'
				fill='none'
				strokeWidth='4'
			/>{ /* What: Brow Path Element. Why: A slanted brow makes a scowl. How: This draws a thick line sloping down toward the front. */ }



			<g ref={ figRefObj.bleGroRef }>{ /* What: Blemish Group Element. Why: A fighter gains a blemish each time it takes a heavy punch. How: This holds the three, in the order they appear. */ }


				<circle
					style={{ stroke : 'var( --bow-bru-col )' }} // Border-War Bruise Color = #6B3FA0

					cx='142'
					cy='108'
					fill='none'
					r='13.5'
					strokeWidth='7'
				/>{ /* What: Black Eye Circle Element. Why: The first heavy punch leaves a black eye. How: This draws a purple ring around the eye. */ }

				<g>{ /* What: Bandage Group Element. Why: The second heavy punch leaves a bandage. How: This holds two crossed strips on the cheek. */ }


					<rect
						style={{ fill : 'var( --bow-ban-col )' }} // Border-War Bandage Color = #F2D2A9

						height='9'
						rx='2'
						transform='translate( 116 130 ) rotate( 45 )'
						width='26'
						x='-13'
						y='-4.5'
					/>{ /* What: Bandage Strip Rect Element. Why: A bandage is two strips crossed. How: This draws one, tilted 45 degrees. */ }

					<rect
						style={{ fill : 'var( --bow-ban-col )' }} // Border-War Bandage Color = #F2D2A9

						height='9'
						rx='2'
						transform='translate( 116 130 ) rotate( -45 )'
						width='26'
						x='-13'
						y='-4.5'
					/>{ /* What: Bandage Strip Rect Element. Why: A bandage is two strips crossed. How: This draws the other, tilted the opposite way. */ }


				</g>

				<g>{ /* What: Lump Group Element. Why: The third heavy punch raises a lump. How: This holds the lump and its shine. */ }


					<circle
						style={{ fill : 'var( --bow-lum-col )' }} // Border-War Lump Color = #FF8FA3

						cx='126'
						cy='88'
						r='11'
					/>{ /* What: Lump Circle Element. Why: A cartoon lump swells from the top of the head. How: This draws a pink bump there. */ }

					<path
						style={{ stroke : 'var( --bow-whi-col )' }} // Border-War White Color = #FFFFFF

						d='M120 85 Q122 80 127 80'
						fill='none'
					/>{ /* What: Lump Shine Path Element. Why: A shine makes the lump look swollen. How: This draws a short white curve on it. */ }


				</g>


			</g>



			<g ref={ figRefObj.dazGroRef }>{ /* What: Dazed Group Element. Why: The loser ends with a crossed-out eye. How: This holds a blank eye and its cross, covering the open eye. */ }


				<circle
					style={{ fill : 'var( --bow-whi-col )' }} // Border-War White Color = #FFFFFF

					cx='142'
					cy='108'
					r='10'
				/>{ /* What: Dazed Eye Circle Element. Why: The open eye's pupil has to go. How: This draws a blank eye over it. */ }

				<path
					d='M136 102 L148 114 M148 102 L136 114'
					fill='none'
					strokeWidth='3'
				/>{ /* What: Dazed Cross Path Element. Why: A cross over the eye is the cartoon sign for knocked silly. How: This draws its two strokes. */ }


			</g>



			<g ref={ figRefObj.staGroRef }>{ /* What: Stars Group Element. Why: Stars and swirls circle the loser's head. How: This holds the orbit, shown only for the loser. */ }


				<g
					ref={ figRefObj.orbGroRef }

					transform='translate( 132 76 )'
				>{ /* What: Orbit Group Element. Why: The shapes circle a point just above the head. How: This moves its children's origin there. */ }


					{ ORB_KIN_ARR.map( ( orbKinStr, orbIndNum ) => ( // What: Orbit Shape Map Call. Why: Each shape starts evenly spaced around the orbit. How: This renders one group per row, placed by its share of the circle.


						<g
							key={ orbIndNum }

							transform={ `translate( ${ orbPosFun( orbIndNum * 360 / ORB_KIN_ARR.length ).xcoNum } ${ orbPosFun( orbIndNum * 360 / ORB_KIN_ARR.length ).ycoNum } )` } // What: Orbit Start Transform. Why: Under reduced motion the shapes stay where they start. How: This places the shape at its starting angle on the orbit.
						>{ /* What: Orbit Shape Group Element. Why: The orbit moves each shape as a whole. How: This holds a star or a swirl around its own origin. */ }


							{ orbKinStr === 'star' ? ( // What: Shape Kind Check. Why: Stars and swirls take turns. How: This draws a star for a star row and a swirl otherwise.


								<polygon
									style={{ fill : 'var( --bow-sta-col )' }} // Border-War Star Color = #FFD84D

									points={ STA_POI_STR }
								/> // What: Dizzy Star Polygon Element. Why: Stars circle a dazed cartoon head. How: This draws a small yellow star.


							) : ( // What: Swirl Branch. Why: Every other shape is a swirl. How: This draws the swirl instead.


								<path
									style={{ stroke : 'var( --bow-whi-col )' }} // Border-War White Color = #FFFFFF

									d='M0 1 Q3 -2 0 -4 Q-5 -5 -6 0 Q-6 7 2 7 Q9 5 8 -4'
									fill='none'
								/> // What: Dizzy Swirl Path Element. Why: Swirls join the stars around a dazed head. How: This draws a small white spiral.


							) }


						</g>


					))}


				</g>


			</g>


		</g>


	);


}

// #endregion FigFacCom



type FacProTyp = { // What: Fighter Arm Component Properties Type. Why: Each of a fighter's two arms is drawn the same way from different points. How: This types the arm's props.


	armIndNum : number,                          // What: Arm Index Number. Why: The near and far arms start from different points. How: This is 0 for the near arm and 1 for the far one.
	gloGroRef : RefObject< SVGGElement | null >, // What: Glove Group Reference. Why: The timeline moves the glove. How: This is the ref the glove takes.
	sleGroRef : RefObject< SVGGElement | null >  // What: Sleeve Group Reference. Why: The timeline keeps the arm reaching its glove. How: This is the ref the arm's lines take.


};

// #region FigArmCom

/**
 * FigArmCom = Fighter Arm Component
 *
 * @summary
 * One of a fighter's arms, in the fighter's own space: a straight arm from
 * the shoulder to the glove, drawn as an ink line under a slimmer colored
 * one so it has an outline, and a round boxing glove with a thumb and a
 * shine. It starts in its guard. The arm takes the color its fighter hands
 * down for that arm, and the glove the fighter's glove color.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.armIndNum - Arm Index Number: 0 for the near arm, 1 for the
 *                          far one.
 * @param props.gloGroRef - Glove Group Reference: The ref the glove takes.
 * @param props.sleGroRef - Sleeve Group Reference: The ref the arm's lines
 *                          take.
 *
 * @returns The arm and its glove, as an SVG group.
 *
 * @example
 * ```tsx
 * FigArmCom({ armIndNum, gloGroRef, sleGroRef }) // => <FigArmCom />
 * ```
 *
*/

function FigArmCom ( { armIndNum, gloGroRef, sleGroRef } : FacProTyp ) : JSX.Element {


	return (


		<g>{ /* What: Arm Group Element. Why: An arm is its sleeve and its glove. How: This holds both. */ }


			<g ref={ sleGroRef }>{ /* What: Sleeve Group Element. Why: The arm's two lines move their far ends together. How: This holds them for the timeline. */ }


				<line
					strokeWidth='18'
					x1={ SHO_POS_ARR[ armIndNum ].xcoNum }
					x2={ GUA_POS_ARR[ armIndNum ].xcoNum }
					y1={ SHO_POS_ARR[ armIndNum ].ycoNum }
					y2={ GUA_POS_ARR[ armIndNum ].ycoNum }
				/>{ /* What: Sleeve Outline Line Element. Why: A line can't carry an outline of its own. How: This draws a wider ink line under the colored one, from the shoulder to the guard. */ }

				<line
					style={{ stroke : armIndNum === 0 ? 'var( --bow-arm-col )' : 'var( --bow-far-col )' }} // Border-War Arm Color, set by its parent, Border-War Far Color, set by its parent // What: Arm Color Choice. Why: The far arm sits in shadow. How: This reads the near arm's color for the near arm and the darker far color otherwise.

					strokeWidth='13'
					x1={ SHO_POS_ARR[ armIndNum ].xcoNum }
					x2={ GUA_POS_ARR[ armIndNum ].xcoNum }
					y1={ SHO_POS_ARR[ armIndNum ].ycoNum }
					y2={ GUA_POS_ARR[ armIndNum ].ycoNum }
				/>{ /* What: Sleeve Line Element. Why: The arm reaches from the shoulder to the glove. How: This draws it in the fighter's arm color, from the shoulder to the guard. */ }


			</g>

			<g
				ref={ gloGroRef }

				transform={ `translate( ${ GUA_POS_ARR[ armIndNum ].xcoNum } ${ GUA_POS_ARR[ armIndNum ].ycoNum } )` } // What: Guard Transform. Why: The glove starts in its guard, and the timeline moves it from there. How: This places the glove's origin at its guard point.
			>{ /* What: Glove Group Element. Why: The glove moves as a whole. How: This holds its thumb, fist, and shine around its own origin. */ }


				<circle
					style={{ fill : 'var( --bow-glo-col )' }} // Border-War Glove Color, set by its parent

					cx='-4'
					cy='-12'
					r='6.5'
				/>{ /* What: Glove Thumb Circle Element. Why: A boxing glove has a thumb on top. How: This draws a small bump above the fist. */ }

				<circle
					style={{ fill : 'var( --bow-glo-col )' }} // Border-War Glove Color, set by its parent

					cx='0'
					cy='0'
					r='15'
				/>{ /* What: Glove Fist Circle Element. Why: A boxing glove is a big round fist. How: This draws it around the glove's origin. */ }

				<path
					style={{ stroke : 'var( --bow-whi-col )' }} // Border-War White Color = #FFFFFF

					d='M-9 -4 Q-6 -10 1 -10'
					fill='none'
				/>{ /* What: Glove Shine Path Element. Why: A shine makes the glove look round and padded. How: This draws a short white curve on it. */ }


			</g>


		</g>


	);


}

// #endregion FigArmCom



// #region KanFigCom

/**
 * KanFigCom = Kansas Fighter Component
 *
 * @summary
 * KU's fighter, a cartoon bird in side profile, drawn facing right in its own
 * space with its feet on the mat: blue tail feathers and body, crimson
 * trunks and head, a big yellow beak, yellow legs and shoes, and crimson
 * gloves on blue arms. Its parts nest in a bob group and a pose group, so
 * the timeline can bounce it and lean it, with the far arm behind the body
 * and the near arm in front.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.figRefObj - Fighter References Object: The refs the bird's
 *                          animated parts take.
 *
 * @returns The bird, as an SVG group.
 *
 * @example
 * ```tsx
 * KanFigCom({ figRefObj }) // => <KanFigCom />
 * ```
 *
*/

function KanFigCom ( { figRefObj } : FigProTyp ) : JSX.Element {


	return (


		<g ref={ figRefObj.bobGroRef }>{ /* What: Bob Group Element. Why: The bird bounces on its feet. How: This holds the whole bird for the bounce. */ }


			<g ref={ figRefObj.posGroRef }>{ /* What: Pose Group Element. Why: The bird leans back when hit. How: This holds the whole bird for the lean. */ }


				<FigArmCom
					armIndNum={ 1 }
					gloGroRef={ figRefObj.farGloRef }
					sleGroRef={ figRefObj.farSleRef }
				/>{ /* What: Fighter Arm Component. Why: The far arm sits behind the body. How: This draws it first. */ }



				<path
					style={{ fill : 'var( --bow-blu-col )' }} // Border-War Blue Color = #0051BA

					d='M94 206 L60 186 L72 208 L56 222 L92 230 Z'
				/>{ /* What: Tail Path Element. Why: The bird has tail feathers. How: This draws two blue points behind the body. */ }

				<path
					style={{ fill : 'var( --bow-yel-col )' }} // Border-War Yellow Color = #FFC82D

					d='M106 234 h8 v26 h-8 Z M124 234 h8 v26 h-8 Z'
				/>{ /* What: Legs Path Element. Why: The bird stands on two thin legs. How: This draws both in yellow. */ }

				<path
					style={{ fill : 'var( --bow-yel-col )' }} // Border-War Yellow Color = #FFC82D

					d='M98 262 a16 7 0 1 0 32 0 a16 7 0 1 0 -32 0 Z M118 262 a16 7 0 1 0 32 0 a16 7 0 1 0 -32 0 Z'
				/>{ /* What: Shoes Path Element. Why: The bird wears big shoes. How: This draws two yellow ovals on the mat. */ }

				<ellipse
					style={{ fill : 'var( --bow-blu-col )' }} // Border-War Blue Color = #0051BA

					cx='118'
					cy='194'
					rx='34'
					ry='46'
				/>{ /* What: Body Ellipse Element. Why: The bird has a round blue body. How: This draws it over the legs. */ }

				<path
					style={{ fill : 'var( --bow-cri-col )' }} // Border-War Crimson Color = #E8000D

					d='M86 210 Q118 224 151 210 L148 234 Q118 248 88 234 Z'
				/>{ /* What: Trunks Path Element. Why: A boxer wears trunks. How: This draws a crimson band around the body's lower half. */ }

				<circle
					style={{ fill : 'var( --bow-cri-col )' }} // Border-War Crimson Color = #E8000D

					cx='132'
					cy='118'
					r='30'
				/>{ /* What: Head Circle Element. Why: The bird has a round crimson head. How: This draws it over the top of the body. */ }

				<path
					style={{ fill : 'var( --bow-yel-col )' }} // Border-War Yellow Color = #FFC82D

					d='M156 104 Q182 104 188 124 Q172 136 154 132 Z'
				/>{ /* What: Beak Path Element. Why: The bird has a big yellow beak. How: This draws it jutting from the front of the head. */ }

				<path
					d='M162 122 Q176 125 187 124'
					fill='none'
				/>{ /* What: Beak Line Path Element. Why: The beak has a mouth. How: This draws a line along it. */ }



				<FigFacCom figRefObj={ figRefObj } />{ /* What: Fighter Face Component. Why: The bird has the shared eye, blemishes, and stars. How: This draws them over the head. */ }



				<FigArmCom
					armIndNum={ 0 }
					gloGroRef={ figRefObj.neaGloRef }
					sleGroRef={ figRefObj.neaSleRef }
				/>{ /* What: Fighter Arm Component. Why: The near arm sits in front of the body. How: This draws it last. */ }


			</g>


		</g>


	);


}

// #endregion KanFigCom



// #region MisFigCom

/**
 * MisFigCom = Missouri Fighter Component
 *
 * @summary
 * MU's fighter, a cartoon tiger in side profile, drawn facing right in its
 * own space with its feet on the mat (the card mirrors it to face left): a
 * gold body with black stripes, a curling tail with a black tip, black
 * trunks, round ears, a white muzzle with a black nose, and black gloves on
 * gold arms. Its parts nest in a bob group and a pose group, so the timeline
 * can bounce it and lean it, with the far arm behind the body and the near
 * arm in front.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.figRefObj - Fighter References Object: The refs the tiger's
 *                          animated parts take.
 *
 * @returns The tiger, as an SVG group.
 *
 * @example
 * ```tsx
 * MisFigCom({ figRefObj }) // => <MisFigCom />
 * ```
 *
*/

function MisFigCom ( { figRefObj } : FigProTyp ) : JSX.Element {


	return (


		<g ref={ figRefObj.bobGroRef }>{ /* What: Bob Group Element. Why: The tiger bounces on its feet. How: This holds the whole tiger for the bounce. */ }


			<g ref={ figRefObj.posGroRef }>{ /* What: Pose Group Element. Why: The tiger leans back when hit. How: This holds the whole tiger for the lean. */ }


				<FigArmCom
					armIndNum={ 1 }
					gloGroRef={ figRefObj.farGloRef }
					sleGroRef={ figRefObj.farSleRef }
				/>{ /* What: Fighter Arm Component. Why: The far arm sits behind the body. How: This draws it first. */ }



				<path
					style={{ fill : 'var( --bow-gol-col )' }} // Border-War Gold Color = #F1B82D

					d='M94 214 Q60 222 56 192 Q56 178 46 170 L54 162 Q68 174 66 192 Q68 208 94 202 Z'
				/>{ /* What: Tail Path Element. Why: The tiger has a long tail. How: This draws it curling up behind the body. */ }

				<path
					style={{ fill : 'var( --bow-bla-col )' }} // Border-War Black Color = #1A1A1A

					d='M46 170 L54 162 Q62 168 64 178 L56 181 Q54 174 46 170 Z'
				/>{ /* What: Tail Tip Path Element. Why: A tiger's tail ends in black. How: This draws the tip over the tail's end. */ }

				<path
					style={{ fill : 'var( --bow-gol-col )' }} // Border-War Gold Color = #F1B82D

					d='M102 232 h12 v28 h-12 Z M122 232 h12 v28 h-12 Z'
				/>{ /* What: Legs Path Element. Why: The tiger stands on two sturdy legs. How: This draws both in gold. */ }

				<path
					style={{ fill : 'var( --bow-whi-col )' }} // Border-War White Color = #FFFFFF

					d='M100 262 a14 7 0 1 0 28 0 a14 7 0 1 0 -28 0 Z M120 262 a14 7 0 1 0 28 0 a14 7 0 1 0 -28 0 Z'
				/>{ /* What: Paws Path Element. Why: The tiger has white paws. How: This draws two white ovals on the mat. */ }

				<ellipse
					style={{ fill : 'var( --bow-gol-col )' }} // Border-War Gold Color = #F1B82D

					cx='118'
					cy='194'
					rx='36'
					ry='46'
				/>{ /* What: Body Ellipse Element. Why: The tiger has a round gold body. How: This draws it over the legs. */ }

				<path
					style={{ fill : 'var( --bow-bla-col )' }} // Border-War Black Color = #1A1A1A

					d='M88 160 L104 167 L90 172 Z M83 177 L100 181 L84 188 Z M82 194 L98 197 L84 204 Z'
				/>{ /* What: Body Stripes Path Element. Why: A tiger has stripes. How: This draws three black wedges down its back. */ }

				<path
					style={{ fill : 'var( --bow-bla-col )' }} // Border-War Black Color = #1A1A1A

					d='M84 210 Q118 224 153 210 L150 234 Q118 248 86 234 Z'
				/>{ /* What: Trunks Path Element. Why: A boxer wears trunks. How: This draws a black band around the body's lower half. */ }

				<path
					style={{ fill : 'var( --bow-gol-col )' }} // Border-War Gold Color = #F1B82D

					d='M96 98 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 Z M120 90 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 Z'
				/>{ /* What: Ears Path Element. Why: The tiger has round ears. How: This draws two gold circles behind the top of the head. */ }

				<circle
					style={{ fill : 'var( --bow-gol-col )' }} // Border-War Gold Color = #F1B82D

					cx='132'
					cy='118'
					r='30'
				/>{ /* What: Head Circle Element. Why: The tiger has a round gold head. How: This draws it over the ears and the top of the body. */ }

				<path
					style={{ fill : 'var( --bow-bla-col )' }} // Border-War Black Color = #1A1A1A

					d='M103 108 L117 113 L104 119 Z M105 125 L119 128 L109 136 Z'
				/>{ /* What: Head Stripes Path Element. Why: The stripes carry on up the head. How: This draws two black wedges at its back. */ }

				<ellipse
					style={{ fill : 'var( --bow-whi-col )' }} // Border-War White Color = #FFFFFF

					cx='158'
					cy='127'
					rx='17'
					ry='12'
				/>{ /* What: Muzzle Ellipse Element. Why: The tiger has a white muzzle. How: This draws it jutting from the front of the head. */ }

				<path
					style={{ fill : 'var( --bow-bla-col )' }} // Border-War Black Color = #1A1A1A

					d='M167 118 h10 l-5 7 Z'
				/>{ /* What: Nose Path Element. Why: The tiger has a black nose. How: This draws a small wedge at the muzzle's tip. */ }

				<path
					d='M172 126 Q170 134 159 133'
					fill='none'
				/>{ /* What: Mouth Path Element. Why: The muzzle has a mouth. How: This draws a curve under the nose. */ }



				<FigFacCom figRefObj={ figRefObj } />{ /* What: Fighter Face Component. Why: The tiger has the shared eye, blemishes, and stars. How: This draws them over the head. */ }



				<FigArmCom
					armIndNum={ 0 }
					gloGroRef={ figRefObj.neaGloRef }
					sleGroRef={ figRefObj.neaSleRef }
				/>{ /* What: Fighter Arm Component. Why: The near arm sits in front of the body. How: This draws it last. */ }


			</g>


		</g>


	);


}

// #endregion MisFigCom



// #region BowCarCom

/**
 * BowCarCom = Border-War Card Component
 *
 * @summary
 * The Border War 2026 card, played as one GSAP timeline when it opens, built
 * in useGSAP, so leaving the card or replaying it reverts every tween. The
 * heading and the scoreboard sit at the top, and the ring fills the rest of
 * the screen above the card page's floating bar, with the winner's line
 * drawn over the fighters' heads and the winner's cheer laid over the middle
 * of the card. The scoreboard, the ring, and the cheer are decoration,
 * hidden from screen readers, which hear the heading and one line giving the
 * final score, the winner, and the cheer.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The card's heading, scoreboard, ring, and cheer.
 *
 * @example
 * ```tsx
 * BowCarCom() // => <BowCarCom />
 * ```
 *
*/

function BowCarCom () : JSX.Element {


	const carConRef = useRef< HTMLDivElement >( null );       // What: Card Content Reference. Why: The content jolts as each word of KU's cheer slams in. How: This holds the content column.
	const carDivRef = useRef< HTMLDivElement >( null );       // What: Card Div Reference. Why: The timeline's cleanup is scoped to the card. How: This holds the card's root.
	const cheParRef = useRef< HTMLParagraphElement >( null ); // What: Cheer Paragraph Reference. Why: The winner's cheer comes in piece by piece, then keeps moving as a whole. How: This holds the cheer.
	const kanBurRef = useRef< SVGGElement >( null );          // What: Kansas Burst Reference. Why: A burst flashes over KU's face when a heavy punch lands on it. How: This holds that burst.
	const kanFigObj = useFigRefFun();                         // What: Kansas Fighter Object. Why: The timeline moves KU's fighter. How: This holds the refs of its animated parts.
	const kanScoRef = useRef< HTMLSpanElement >( null );      // What: Kansas Score Reference. Why: KU's score counts up. How: This holds the scoreboard's KU number.
	const misBurRef = useRef< SVGGElement >( null );          // What: Missouri Burst Reference. Why: A burst flashes over MU's face when a heavy punch lands on it. How: This holds that burst.
	const misFigObj = useFigRefFun();                         // What: Missouri Fighter Object. Why: The timeline moves MU's fighter. How: This holds the refs of its animated parts.
	const misScoRef = useRef< HTMLSpanElement >( null );      // What: Missouri Score Reference. Why: MU's score counts up. How: This holds the scoreboard's MU number.
	const perLabRef = useRef< HTMLSpanElement >( null );      // What: Period Label Reference. Why: The scoreboard's label changes with each step. How: This holds the label.
	const resGroRef = useRef< SVGGElement >( null );          // What: Result Group Reference. Why: The winner's line pops in at the end. How: This holds its group.



	// #region Fight Timeline

	/**
	 * border-war-2026-card.tsx = Fight Timeline
	 *
	 * @summary
	 * The card's one timeline. Both fighters bounce on their feet from the
	 * start. After a Base Plus 8 beat on the tip-off, each step of the game
	 * takes a Base Plus 10 step: the label changes, the scores count up over
	 * a Base Plus 7 step, the side outscored in the step jabs with its far
	 * glove, and a Base Plus 5 step later the other side lands its near
	 * glove, with a burst, a deeper lean, and the next blemish for the side
	 * it lands on. When both scored the same, both land the heavy punch at
	 * once. One step after the last, the winner raises its gloves, the loser
	 * sags with its arms down and its eye crossed out, its stars and swirls
	 * pop in and start circling, and the winner's line pops in. Two Base Plus
	 * 5 steps after that line starts, the winner's cheer arrives over the
	 * middle of the card. KU's grows from nothing a word at a time, speeding
	 * up until it lands, the content jolting under each landing, and then
	 * rumbles; MU's slides in from the right edge a character at a time and
	 * then swells and settles, over and over, like a chant. Under reduced
	 * motion the timeline jumps straight to its end, and the bounce, the
	 * circling, and the cheer's rumble or chant never start.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	*/

	useGSAP( () => { // What: Fight Timeline Hook. Why: The timeline has to run after the card renders and be undone when it leaves. How: This builds and plays it in a GSAP context.


		const accEasStr = gsaEasFun( 'acc' );                                                     // What: Accelerate Easing String. Why: A punch speeds up as it goes out, and a burst fades as it leaves. How: This registers the accelerate token and keeps its GSAP name.
		const bigAngNum = cdnPowFun( 8 );                                                         // What: Big Angle Number. Why: A heavy punch rocks its target back. How: This is the core design number to the 8th power, in degrees. // Core-Design-Number to the Power of 8 ~= 9.484
		const bigGapNum = durSecFun( 'p05' );                                                     // What: Big Gap Number. Why: The heavy punch answers the jab. How: This is the Base Plus 5 step after the step starts, in seconds. // Duration Animation Base Plus 5 ~= 643.9ms
		const bleDurNum = durSecFun( 'p02' );                                                     // What: Blemish Duration Number. Why: A blemish pops up quickly. How: This is the Base Plus 2 step, in seconds. // Duration Animation Base Plus 2 ~= 277.0ms
		const bobDurNum = durSecFun( 'p03' );                                                     // What: Bob Duration Number. Why: A fighter bounces at a boxer's quick pace. How: This is the Base Plus 3 step each way, in seconds. // Duration Animation Base Plus 3 ~= 366.9ms
		const bouEasStr = gsaEasFun( 'bou' );                                                     // What: Bounce Easing String. Why: Bursts, blemishes, and the ending's stars pop in with a springy bounce. How: This registers the bounce token and keeps its GSAP name.
		const burDurNum = durSecFun( 'p01' );                                                     // What: Burst Duration Number. Why: A burst pops and fades in a flash. How: This is the Base Plus 1 step each way, in seconds. // Duration Animation Base Plus 1 ~= 209.1ms
		const couDurNum = durSecFun( 'p07' );                                                     // What: Count Duration Number. Why: The scores tick up while the punches fly. How: This is the Base Plus 7 step, in seconds. // Duration Animation Base Plus 7 ~= 1,130.0ms
		const decEasStr = gsaEasFun( 'dec' );                                                     // What: Decelerate Easing String. Why: Things arriving slow as they land. How: This registers the decelerate token and keeps its GSAP name.
		const endDurNum = durSecFun( 'p05' );                                                     // What: Ending Duration Number. Why: The winner's and loser's last poses arrive at an unhurried pace. How: This is the Base Plus 5 step, in seconds. // Duration Animation Base Plus 5 ~= 643.9ms
		const firStaNum = durSecFun( 'p08' );                                                     // What: First Start Number. Why: The tip-off holds for a beat before the first step. How: This is the Base Plus 8 step, in seconds from the start. // Duration Animation Base Plus 8 ~= 1,497.0ms
		const inoEasStr = gsaEasFun( 'ino' );                                                     // What: In-Out Easing String. Why: A fighter bounces smoothly up and down. How: This registers the in-out token and keeps its GSAP name.
		const jabAngNum = cdnPowFun( 5 );                                                         // What: Jab Angle Number. Why: A jab only nudges its target back. How: This is the core design number to the 5th power, in degrees. // Core-Design-Number to the Power of 5 ~= 4.080
		const losAngNum = cdnPowFun( 9 );                                                         // What: Loser Angle Number. Why: The loser ends sagging backward. How: This is the core design number to the 9th power, in degrees. // Core-Design-Number to the Power of 9 ~= 12.564
		const losFigObj = KAN_WIN_BOO ? misFigObj : kanFigObj;                                    // What: Loser Fighter Object. Why: The ending dazes the loser. How: This picks MU's fighter when KU won, and KU's otherwise.
		const orbDurNum = durSecFun( 'p10' );                                                     // What: Orbit Duration Number. Why: The stars and swirls circle at a woozy pace. How: This is the Base Plus 10 step a lap, in seconds. // Duration Animation Base Plus 10 ~= 2,627.0ms
		const oveEasStr = gsaEasFun( 'ove' );                                                     // What: Overshoot Easing String. Why: A rocked fighter and raised gloves settle with a little overshoot. How: This registers the gentle overshoot token and keeps its GSAP name.
		const punBacNum = durSecFun( 'p02' );                                                     // What: Punch Back Number. Why: A glove returns to its guard slower than it went out. How: This is the Base Plus 2 step, in seconds. // Duration Animation Base Plus 2 ~= 277.0ms
		const punOutNum = durSecFun( 'm01' );                                                     // What: Punch Out Number. Why: A punch snaps out. How: This is the Base Minus 1 step, in seconds. // Duration Animation Base Minus 1 ~= 119.2ms
		const recDurNum = durSecFun( 'p03' );                                                     // What: Recovery Duration Number. Why: A rocked fighter rights itself after a hit. How: This is the Base Plus 3 step, in seconds. // Duration Animation Base Plus 3 ~= 366.9ms
		const redMotBoo = redMotFun();                                                            // What: Reduced Motion Boolean. Why: Under reduced motion the card opens finished and nothing loops. How: This reads the preference once, as the card opens.
		const scoValObj = { kanNum : GAM_STE_ARR[ 0 ].kanNum, misNum : GAM_STE_ARR[ 0 ].misNum }; // What: Kansas Number. Why: KU's score counts up through the game. How: The timeline tweens it from the first step's score. // What: Missouri Number. Why: MU's score counts up through the game. How: The timeline tweens it from the first step's score.
		const steGapNum = durSecFun( 'p10' );                                                     // What: Step Gap Number. Why: Each step of the game gets time for its count and its punches. How: This is the Base Plus 10 step between steps, in seconds. // Duration Animation Base Plus 10 ~= 2,627.0ms
		const timLinObj = gsap.timeline( { defaults : { ease : decEasStr } } );                   // What: Timeline Object. Why: The whole card plays as one sequence. How: This creates the timeline, its tweens decelerating unless told otherwise.
		const winFigObj = KAN_WIN_BOO ? kanFigObj : misFigObj;                                    // What: Winner Fighter Object. Why: The ending raises the winner's gloves. How: This picks KU's fighter when KU won, and MU's otherwise.

		const endStaNum = firStaNum + ( GAM_STE_ARR.length - 1 ) * steGapNum; // What: Ending Start Number. Why: The ending follows the last step by one more step's time. How: This is the first start plus a gap for each step after the tip-off, in seconds.

		const kanBobObj = gsap.to( kanFigObj.bobGroRef.current, { duration : bobDurNum, ease : inoEasStr, paused : true, repeat : -1, y : -4, yoyo : true } ); // What: Kansas Bob Object. Why: KU's fighter bounces on its feet, but never under reduced motion. How: This builds a paused, endless tween lifting it 4 units and back.
		const misBobObj = gsap.to( misFigObj.bobGroRef.current, { duration : bobDurNum, ease : inoEasStr, paused : true, repeat : -1, y : -4, yoyo : true } ); // What: Missouri Bob Object. Why: MU's fighter bounces on its feet, but never under reduced motion. How: This builds a paused, endless tween lifting it 4 units and back.

		const orbAngObj = { angNum : 0 };                                      // What: Angle Number. Why: The orbit turns through a full circle. How: The orbit tween runs it from 0 to 360 degrees.
		const orbEleArr = Array.from( losFigObj.orbGroRef.current!.children ); // What: Orbit Element Array. Why: The orbit moves each star and swirl over the loser. How: This lists the orbit group's children. // What: Non-Null Note. Why: The orbit group is rendered with the card. How: Its ref is set before this hook runs.

		const orbTweObj = gsap.to( orbAngObj, { // What: Orbit Tween Object. Why: The stars and swirls circle the loser's head, but never under reduced motion. How: This builds a paused, endless tween that turns the orbit's angle at a steady pace and places each shape on every update.


			angNum   : 360,       // What: Angle Number. Why: A lap is a full circle. How: The tween runs the angle to 360 degrees.
			duration : orbDurNum, // What: Duration. Why: A lap takes a woozy while. How: This is the orbit's duration.
			ease     : 'none',    // What: Ease. Why: An orbit turns at a steady pace. How: This uses no easing.
			paused   : true,      // What: Paused. Why: The orbit starts only at the ending. How: This builds it paused.
			repeat   : -1,        // What: Repeat. Why: The stars keep circling. How: This repeats the lap endlessly.

			onUpdate : () => orbEleArr.forEach( ( orbCurEle, orbIndNum ) => { // What: Orbit Update Function. Why: Every shape moves around the orbit together. How: This places each one at the orbit's angle plus its own share of the circle.


				const orbPosObj = orbPosFun( orbAngObj.angNum + orbIndNum * 360 / orbEleArr.length ); // What: Orbit Position Object. Why: Each shape keeps its spacing from the others. How: This is the orbit's point at the current angle plus the shape's offset.


				orbCurEle.setAttribute( 'transform', `translate( ${ orbPosObj.xcoNum } ${ orbPosObj.ycoNum } )` ); // What: Shape Placement Call. Why: The shape was placed by its transform attribute. How: This rewrites that attribute with the new point.


			} )


		} );



		// #region scoShoFun

		/**
		 * scoShoFun = Score Show Function
		 *
		 * @summary
		 * Writes both counting scores to the scoreboard as whole numbers.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		 * @param void - This function takes no parameters.
		 *
		 * @returns This function does not return anything.
		 *
		 * @example
		 * ```ts
		 * scoShoFun() // => void
		 * ```
		 *
		*/

		const scoShoFun = () : void => { // What: Score Show Function. Why: The scoreboard has to follow the counting scores. How: This writes each rounded score into its number.


			kanScoRef.current!.textContent = String( Math.round( scoValObj.kanNum ) ); // What: Kansas Score Write. Why: KU's number follows its count. How: This writes the rounded score. // What: Non-Null Note. Why: The number is rendered with the card. How: Its ref is set before this hook runs.
			misScoRef.current!.textContent = String( Math.round( scoValObj.misNum ) ); // What: Missouri Score Write. Why: MU's number follows its count. How: This writes the rounded score. // What: Non-Null Note. Why: The number is rendered with the card. How: Its ref is set before this hook runs.


		};

		// #endregion scoShoFun



		// #region armMovFun

		/**
		 * armMovFun = Arm Move Function
		 *
		 * @summary
		 * Adds one arm movement to the timeline: the glove travels to a point
		 * in its fighter's space, and the far ends of the arm's two lines
		 * follow it, so the arm keeps reaching from the shoulder to the glove.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		 * @param gloGroRef - Glove Group Reference: The ref of the glove to
		 *                    move.
		 * @param sleGroRef - Sleeve Group Reference: The ref of the group
		 *                    holding the arm's two lines.
		 * @param endPosObj - End Position Object: Where the glove ends up.
		 * @param movDurNum - Move Duration Number: How long the move takes,
		 *                    in seconds.
		 * @param movEasStr - Move Easing String: The GSAP ease's name.
		 * @param staTimNum - Start Time Number: When the move starts, in
		 *                    seconds from the timeline's start.
		 *
		 * @returns This function does not return anything.
		 *
		 * @example
		 * ```ts
		 * armMovFun(gloGroRef, sleGroRef, endPosObj, ...) // => void
		 * ```
		 *
		*/

		const armMovFun = ( gloGroRef : RefObject< SVGGElement | null >, sleGroRef : RefObject< SVGGElement | null >, endPosObj : PoiPosTyp, movDurNum : number, movEasStr : string, staTimNum : number ) : void => { // What: Arm Move Function. Why: Every punch and pose moves a glove and its arm together. How: This adds a tween for the glove and one for the arm's lines, at the same time.


			timLinObj.to( gloGroRef.current, { duration : movDurNum, ease : movEasStr, x : endPosObj.xcoNum, y : endPosObj.ycoNum }, staTimNum ); // What: Glove Move. Why: The glove travels to the point. How: This tweens its position there.

			timLinObj.to( sleGroRef.current!.children, { attr : { x2 : endPosObj.xcoNum, y2 : endPosObj.ycoNum }, duration : movDurNum, ease : movEasStr }, staTimNum ); // What: Sleeve Move. Why: The arm has to keep reaching its glove. How: This tweens both lines' far ends to the same point. // What: Non-Null Note. Why: The lines' group is rendered with the card. How: Its ref is set before this hook runs.


		};

		// #endregion armMovFun



		// #region punThrFun

		/**
		 * punThrFun = Punch Throw Function
		 *
		 * @summary
		 * Adds one punch to the timeline: the attacker's glove snaps out to
		 * the target's face and returns to its guard, and as it lands the
		 * target leans back and rights itself. A heavy punch uses the near
		 * glove and rocks the target further; a jab uses the far glove.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		 * @param attFigObj - Attacker Fighter Object: The refs of the fighter
		 *                    throwing the punch.
		 * @param tarFigObj - Target Fighter Object: The refs of the fighter it
		 *                    lands on.
		 * @param isaBigBoo - Is-A Big Boolean: True for a heavy punch, false
		 *                    for a jab.
		 * @param staTimNum - Start Time Number: When the punch starts, in
		 *                    seconds from the timeline's start.
		 *
		 * @returns This function does not return anything.
		 *
		 * @example
		 * ```ts
		 * punThrFun(kanFigObj, misFigObj, true, 2) // => void
		 * ```
		 *
		*/

		const punThrFun = ( attFigObj : FigRefTyp, tarFigObj : FigRefTyp, isaBigBoo : boolean, staTimNum : number ) : void => { // What: Punch Throw Function. Why: Every step of the game trades punches. How: This adds the glove's trip out and back and the target's lean and recovery.


			const armIndNum = isaBigBoo ? 0 : 1;                                     // What: Arm Index Number. Why: The near arm throws heavy punches and the far arm jabs. How: This is 0 for a heavy punch and 1 for a jab.
			const gloGroRef = isaBigBoo ? attFigObj.neaGloRef : attFigObj.farGloRef; // What: Glove Group Reference. Why: The punch moves one glove. How: This picks the near glove for a heavy punch and the far one for a jab.
			const leaAngNum = isaBigBoo ? bigAngNum : jabAngNum;                     // What: Lean Angle Number. Why: A heavy punch rocks its target further than a jab. How: This picks the big angle or the jab's.
			const sleGroRef = isaBigBoo ? attFigObj.neaSleRef : attFigObj.farSleRef; // What: Sleeve Group Reference. Why: The glove's arm follows it. How: This picks the same arm's lines.


			armMovFun( gloGroRef, sleGroRef, HIT_POS_ARR[ armIndNum ], punOutNum, accEasStr, staTimNum );             // What: Punch Out Call. Why: The glove snaps out to the target's face. How: This moves the arm to its hit point, accelerating.
			armMovFun( gloGroRef, sleGroRef, GUA_POS_ARR[ armIndNum ], punBacNum, decEasStr, staTimNum + punOutNum ); // What: Punch Back Call. Why: The glove returns to its guard. How: This moves the arm back once the punch has landed, decelerating.

			timLinObj.to( tarFigObj.posGroRef.current, { duration : punOutNum, rotation : leaAngNum * -1 }, staTimNum + punOutNum );          // What: Target Lean. Why: A landed punch knocks its target back. How: This turns the target backward about its feet as the punch lands.
			timLinObj.to( tarFigObj.posGroRef.current, { duration : recDurNum, ease : oveEasStr, rotation : 0 }, staTimNum + punOutNum * 2 ); // What: Target Recovery. Why: The target rights itself. How: This turns it upright again, with a little overshoot.


		};

		// #endregion punThrFun



		// #region hurShoFun

		/**
		 * hurShoFun = Hurt Show Function
		 *
		 * @summary
		 * Adds a heavy punch's marks to the timeline: the burst over the
		 * target's face pops in and fades, and the target's next blemish pops
		 * in to stay. A target that already shows all three blemishes gains
		 * none.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		 * @param tarFigObj - Target Fighter Object: The refs of the fighter
		 *                    the punch lands on.
		 * @param burGroRef - Burst Group Reference: The ref of the burst over
		 *                    that fighter's face.
		 * @param bleIndNum - Blemish Index Number: Which of the fighter's
		 *                    blemishes appears, counting from 0.
		 * @param staTimNum - Start Time Number: When the punch lands, in
		 *                    seconds from the timeline's start.
		 *
		 * @returns This function does not return anything.
		 *
		 * @example
		 * ```ts
		 * hurShoFun(misFigObj, misBurRef, 0, 2.1) // => void
		 * ```
		 *
		*/

		const hurShoFun = ( tarFigObj : FigRefTyp, burGroRef : RefObject< SVGGElement | null >, bleIndNum : number, staTimNum : number ) : void => { // What: Hurt Show Function. Why: A heavy punch leaves a flash and a mark. How: This adds the burst's pop and fade and the blemish's pop.


			const bleCurEle = tarFigObj.bleGroRef.current!.children[ bleIndNum ]; // What: Blemish Current Element. Why: The fighter gains its next blemish. How: This reads the blemish at the index, undefined past the third. // What: Non-Null Note. Why: The blemish group is rendered with the card. How: Its ref is set before this hook runs.


			timLinObj.fromTo( burGroRef.current, { autoAlpha : 0, scale : 0 }, { autoAlpha : 1, duration : burDurNum, ease : bouEasStr, scale : 1 }, staTimNum ); // What: Burst Pop. Why: A landed punch flashes a burst. How: This grows it from nothing with a bounce.

			timLinObj.to( burGroRef.current, { autoAlpha : 0, duration : burDurNum, ease : accEasStr }, staTimNum + recDurNum ); // What: Burst Fade. Why: The burst is only a flash. How: This fades it out once the target has righted itself.



			if ( bleCurEle ) timLinObj.to( bleCurEle, { autoAlpha : 1, duration : bleDurNum, ease : bouEasStr, scale : 1 }, staTimNum ); // What: Blemish Pop. Why: The punch leaves its mark, while a fighter has one left to gain. How: This grows the blemish in with a bounce, to stay.


		};

		// #endregion hurShoFun



		let kanBleNum = 0; // What: Kansas Blemish Number. Why: KU's fighter gains its blemishes in order. How: This counts the heavy punches it has taken so far.
		let misBleNum = 0; // What: Missouri Blemish Number. Why: MU's fighter gains its blemishes in order. How: This counts the heavy punches it has taken so far.


		gsap.set( [ kanFigObj.posGroRef.current, misFigObj.posGroRef.current ], { transformOrigin : '50% 100%' } ); // What: Lean Origin Set. Why: A fighter leans about its feet. How: This sets both pose groups' origin to their bottom center.

		gsap.set( [ ...kanFigObj.bleGroRef.current!.children, ...misFigObj.bleGroRef.current!.children ], { autoAlpha : 0, scale : 0, transformOrigin : '50% 50%' } ); // What: Blemish Hide Set. Why: Both fighters start unmarked. How: This hides every blemish, shrunk to nothing about its center. // What: Non-Null Note. Why: The blemish groups are rendered with the card. How: Their refs are set before this hook runs.

		gsap.set( [ kanBurRef.current, losFigObj.staGroRef.current, misBurRef.current, resGroRef.current ], { transformOrigin : '50% 50%' } ); // What: Pop Origin Set. Why: The bursts, the loser's stars, and the winner's line each grow from their own center, and an origin first set while one is shrunk to nothing would shift it. How: This sets their origins to their centers while they're still full size.

		gsap.set( [ kanBurRef.current, misBurRef.current, winFigObj.dazGroRef.current, winFigObj.staGroRef.current ], { autoAlpha : 0 } ); // What: Extras Hide Set. Why: The bursts show only as punches land, and the winner never gets the crossed-out eye or the stars. How: This hides them.



		for ( let steIndNum = 1; steIndNum < GAM_STE_ARR.length; steIndNum++ ) { // What: Game Step Loop. Why: Each step of the game after the tip-off plays its count and its punches. How: This adds every later row's tweens to the timeline.


			const curSteObj = GAM_STE_ARR[ steIndNum ];                  // What: Current Step Object. Why: The step counts up to this row's scores. How: This reads the row.
			const preSteObj = GAM_STE_ARR[ steIndNum - 1 ];              // What: Previous Step Object. Why: The step's punches depend on the points scored since the row before. How: This reads that row.
			const steStaNum = firStaNum + ( steIndNum - 1 ) * steGapNum; // What: Step Start Number. Why: The steps play one after another. How: This is the first start plus a gap for each earlier step, in seconds.
			const bigStaNum = steStaNum + bigGapNum;                     // What: Big Start Number. Why: The heavy punch answers the jab. How: This is the step's start plus the big gap, in seconds.
			const kanGaiNum = curSteObj.kanNum - preSteObj.kanNum;       // What: Kansas Gain Number. Why: The step turns on who scored more in it. How: This is KU's points since the row before.
			const misGaiNum = curSteObj.misNum - preSteObj.misNum;       // What: Missouri Gain Number. Why: The step turns on who scored more in it. How: This is MU's points since the row before.
			const kanHurBoo = misGaiNum >= kanGaiNum;                    // What: Kansas Hurt Boolean. Why: The side that didn't outscore the other takes the heavy punch. How: This is true when MU scored at least as many points as KU in the step.
			const misHurBoo = kanGaiNum >= misGaiNum;                    // What: Missouri Hurt Boolean. Why: The side that didn't outscore the other takes the heavy punch. How: This is true when KU scored at least as many points as MU in the step.


			timLinObj.call( () => { perLabRef.current!.textContent = curSteObj.labStr; }, [], steStaNum ); // What: Label Change Call. Why: The scoreboard names the step. How: This writes the row's label as the step starts. // What: Non-Null Note. Why: The label is rendered with the card. How: Its ref is set before this hook runs.

			timLinObj.to( scoValObj, { duration : couDurNum, ease : 'none', kanNum : curSteObj.kanNum, misNum : curSteObj.misNum, onUpdate : scoShoFun }, steStaNum ); // What: Score Count. Why: The scores tick up to the row's. How: This tweens both at a steady pace, writing them to the scoreboard on every update.



			if ( !kanHurBoo ) punThrFun( misFigObj, kanFigObj, false, steStaNum ); // What: Missouri Jab Check. Why: The side outscored in the step still gets a jab in first. How: This has MU jab when KU alone outscored it.



			if ( !misHurBoo ) punThrFun( kanFigObj, misFigObj, false, steStaNum ); // What: Kansas Jab Check. Why: The side outscored in the step still gets a jab in first. How: This has KU jab when MU alone outscored it.



			if ( kanHurBoo ) { // What: Kansas Hurt Check. Why: KU takes the heavy punch when it didn't outscore MU. How: This adds MU's heavy punch, its marks on KU, and counts the blemish.


				punThrFun( misFigObj, kanFigObj, true, bigStaNum ); // What: Missouri Heavy Punch Call. Why: MU lands its near glove. How: This adds the punch at the big start.

				hurShoFun( kanFigObj, kanBurRef, kanBleNum, bigStaNum + punOutNum ); // What: Kansas Marks Call. Why: The punch leaves a burst and a blemish on KU. How: This adds them as the punch lands.


				kanBleNum += 1; // What: Kansas Blemish Count. Why: KU's next heavy punch brings its next blemish. How: This adds one to the count.


			}



			if ( misHurBoo ) { // What: Missouri Hurt Check. Why: MU takes the heavy punch when it didn't outscore KU. How: This adds KU's heavy punch, its marks on MU, and counts the blemish.


				punThrFun( kanFigObj, misFigObj, true, bigStaNum ); // What: Kansas Heavy Punch Call. Why: KU lands its near glove. How: This adds the punch at the big start.

				hurShoFun( misFigObj, misBurRef, misBleNum, bigStaNum + punOutNum ); // What: Missouri Marks Call. Why: The punch leaves a burst and a blemish on MU. How: This adds them as the punch lands.


				misBleNum += 1; // What: Missouri Blemish Count. Why: MU's next heavy punch brings its next blemish. How: This adds one to the count.


			}


		}



		armMovFun( winFigObj.neaGloRef, winFigObj.neaSleRef, VIC_POS_ARR[ 0 ], endDurNum, oveEasStr, endStaNum ); // What: Winner Near Arm Call. Why: The winner raises its gloves in victory. How: This lifts the near glove over its head, with a little overshoot.
		armMovFun( winFigObj.farGloRef, winFigObj.farSleRef, VIC_POS_ARR[ 1 ], endDurNum, oveEasStr, endStaNum ); // What: Winner Far Arm Call. Why: The winner raises its gloves in victory. How: This lifts the far glove over its head, with a little overshoot.
		armMovFun( losFigObj.neaGloRef, losFigObj.neaSleRef, DRO_POS_ARR[ 0 ], endDurNum, decEasStr, endStaNum ); // What: Loser Near Arm Call. Why: The loser's arms go limp. How: This drops the near glove to its side.
		armMovFun( losFigObj.farGloRef, losFigObj.farSleRef, DRO_POS_ARR[ 1 ], endDurNum, decEasStr, endStaNum ); // What: Loser Far Arm Call. Why: The loser's arms go limp. How: This drops the far glove to its side.

		timLinObj.to( losFigObj.posGroRef.current, { duration : endDurNum, ease : oveEasStr, rotation : losAngNum * -1 }, endStaNum ); // What: Loser Sag. Why: The loser reels. How: This leans it backward about its feet, to stay.

		timLinObj.fromTo( losFigObj.dazGroRef.current, { autoAlpha : 0 }, { autoAlpha : 1, duration : punOutNum }, endStaNum );                                                     // What: Dazed Eye Fade. Why: The loser's eye is crossed out. How: This fades the crossed-out eye in over the open one.
		timLinObj.fromTo( losFigObj.staGroRef.current, { autoAlpha : 0, scale : 0 }, { autoAlpha : 1, duration : recDurNum, ease : bouEasStr, scale : 1 }, endStaNum + burDurNum ); // What: Stars Pop. Why: Stars and swirls appear over the loser's head. How: This grows them from nothing with a bounce, just after the sag starts.
		timLinObj.fromTo( resGroRef.current, { autoAlpha : 0, scale : 0 }, { autoAlpha : 1, duration : endDurNum, ease : bouEasStr, scale : 1 }, endStaNum + recDurNum );           // What: Result Pop. Why: The card names the winner. How: This grows the winner's line from nothing with a bounce, once the poses are under way.



		// #region Winner's Cheer

		/**
		 * border-war-2026-card.tsx = Winner's Cheer
		 *
		 * @summary
		 * The cheer that ends the card. Its pieces come in one after
		 * another on the timeline, so reduced motion's jump leaves them
		 * all in place, while the rumble and the chant are endless and
		 * built paused, like the bounce, for the motion branch below to
		 * start once the last piece has landed.
		 *
		 * @author z4nta0 <https://github.com/z4nta0>
		 *
		*/

		const chaScaNum = cdnPowFun( 1 );                               // What: Chant Scale Number. Why: A chanted cheer swells with each shout. How: This is the core design number, the size MU's cheer grows to. // Core-Design-Number to the Power of 1 ~= 1.325
		const chePieArr = Array.from( cheParRef.current!.children );    // What: Cheer Piece Array. Why: The cheer comes in a piece at a time. How: This lists the cheer's spans. // What: Non-Null Note. Why: The cheer is rendered with the card. How: Its ref is set before this hook runs.
		const cheStaNum = endStaNum + recDurNum + endDurNum * 2;        // What: Cheer Start Number. Why: The cheer follows the winner's line, once it has landed and held a beat. How: This is the line's start plus two ending durations, in seconds.
		const jolDurNum = punOutNum / 2;                                // What: Jolt Duration Number. Why: A slam knocks the content down and back in an instant. How: This is half a punch's time each way, in seconds.
		const jolPixNum = rhyPixFun( 'm02' );                           // What: Jolt Pixel Number. Why: The content drops a little under each slam. How: This is the Vertical Rhythm Base Minus 2 step, in pixels. // Vertical Rhythm Base Minus 2 ~= 8.304px
		const pieDurNum = durSecFun( 'p03' );                           // What: Piece Duration Number. Why: Each piece of the cheer arrives quickly. How: This is the Base Plus 3 step, in seconds. // Duration Animation Base Plus 3 ~= 366.9ms
		const pieGapNum = KAN_WIN_BOO ? durSecFun( 'p04' ) : burDurNum; // What: Piece Gap Number. Why: KU's two words land a beat apart, while MU's six characters follow each other closely. How: This is the Base Plus 4 step between KU's pieces and the Base Plus 1 step between MU's, in seconds. // Duration Animation Base Plus 4 ~= 486.1ms, Duration Animation Base Plus 1 ~= 209.1ms
		const rumDurNum = durSecFun( 'm04' );                           // What: Rumble Duration Number. Why: A rumble shakes many times a second. How: This is the Base Minus 4 step a shake, in seconds. // Duration Animation Base Minus 4 ~= 51.3ms
		const rumPixNum = rhyPixFun( 'm05' );                           // What: Rumble Pixel Number. Why: A rumble moves the cheer only slightly. How: This is the Vertical Rhythm Base Minus 5 step, the farthest a shake goes each way, in pixels. // Vertical Rhythm Base Minus 5 ~= 3.572px
		const sliOffNum = carDivRef.current!.offsetWidth;               // What: Slide Offset Number. Why: MU's characters start past the card's right edge. How: This is the card's width, in pixels. // What: Non-Null Note. Why: The card's root is rendered with the card. How: Its ref is set before this hook runs.

		const looStaNum = cheStaNum + ( chePieArr.length - 1 ) * pieGapNum + pieDurNum; // What: Loop Start Number. Why: The rumble or the chant starts once the whole cheer is in. How: This is the last piece's start plus its duration, in seconds.

		const chaTimObj = gsap.timeline( { paused : true, repeat : -1, repeatDelay : pieDurNum } ); // What: Chant Timeline Object. Why: MU's cheer swells and settles over and over, like a crowd chanting it, but never under reduced motion. How: This builds a paused, endless timeline with a beat between shouts.

		const rumTweObj = gsap.to( cheParRef.current, { // What: Rumble Tween Object. Why: KU's cheer rumbles once it has slammed in, but never under reduced motion. How: This builds a paused, endless tween that moves the cheer to a new random spot and tilt on every repeat.


			duration      : rumDurNum, // What: Duration. Why: A rumble shakes many times a second. How: This is the rumble's duration.
			ease          : 'none',    // What: Ease. Why: A shake has no time to ease. How: This uses no easing.
			paused        : true,      // What: Paused. Why: The rumble starts only once the cheer is in. How: This builds it paused.
			repeat        : -1,        // What: Repeat. Why: The cheer keeps rumbling. How: This repeats the shake endlessly.
			repeatRefresh : true,      // What: Repeat Refresh. Why: Every shake goes somewhere new. How: This has each repeat read the random values again, starting from where the last shake ended.

			rotation : () => gsap.utils.random( -1, 1 ),                 // What: Rotation. Why: A rumble tilts as well as moves. How: This picks a tilt of up to a degree either way.
			x        : () => gsap.utils.random( -rumPixNum, rumPixNum ), // What: X. Why: A rumble moves side to side. How: This picks a spot up to the rumble's reach either way.
			y        : () => gsap.utils.random( -rumPixNum, rumPixNum )  // What: Y. Why: A rumble moves up and down. How: This picks a spot up to the rumble's reach either way.


		} );


		chaTimObj.to( cheParRef.current, { duration : bleDurNum, scale : chaScaNum } );           // What: Chant Swell. Why: Each shout bursts out. How: This grows the cheer quickly, slowing as it peaks.
		chaTimObj.to( cheParRef.current, { duration : pieDurNum, ease : inoEasStr, scale : 1 } ); // What: Chant Settle. Why: The cheer shrinks back between shouts. How: This eases it smoothly back to its own size.



		gsap.set( chePieArr, { autoAlpha : 0 } ); // What: Cheer Hide Set. Why: The cheer shows only at the end. How: This hides every piece until the timeline shows it.



		chePieArr.forEach( ( chePieEle, pieIndNum ) => { // What: Cheer Piece Loop. Why: The cheer's pieces come in one after another. How: This adds each piece's entrance to the timeline, a gap after the piece before.


			const pieStaNum = cheStaNum + pieIndNum * pieGapNum; // What: Piece Start Number. Why: The pieces follow each other. How: This is the cheer's start plus a gap for each earlier piece, in seconds.


			timLinObj.set( chePieEle, { autoAlpha : 1 }, pieStaNum ); // What: Piece Show Set. Why: A piece stays hidden until its turn, then arrives solid. How: This shows it at once as its entrance starts.


			if ( KAN_WIN_BOO ) { // What: Kansas Cheer Check. Why: KU's words slam into the screen. How: This adds the word's growth and the jolt as it lands.


				timLinObj.fromTo( chePieEle, { scale : 0 }, { duration : pieDurNum, ease : accEasStr, scale : 1 }, pieStaNum ); // What: Word Slam. Why: A word rushes at the screen and hits it. How: This grows it from nothing, speeding up until it stops dead at full size.

				timLinObj.to( carConRef.current, { duration : jolDurNum, ease : 'none', repeat : 1, y : jolPixNum, yoyo : true }, pieStaNum + pieDurNum ); // What: Content Jolt. Why: The slam shakes everything under it. How: This knocks the content down and straight back as the word lands.


			}

			else timLinObj.fromTo( chePieEle, { x : sliOffNum }, { duration : pieDurNum, x : 0 }, pieStaNum ); // What: Character Slide. Why: MU's characters come in from the right, one at a time. How: This slides the character from past the card's right edge to its place, slowing as it arrives.


		} );

		// #endregion Winner's Cheer



		if ( redMotBoo ) timLinObj.progress( 1 ); // What: Reduced Motion Jump. Why: A visitor who asked for less motion should see the finished card at once. How: This jumps the timeline to its end, running its label and score updates on the way.

		else { // What: Motion Branch. Why: The bounce, the circling stars, and the cheer's rumble or chant loop, so they run only with motion allowed. How: This starts the bounces now and schedules the ending's loop changes.


			kanBobObj.play();                // What: Kansas Bob Start. Why: KU's fighter bounces from the start. How: This plays its paused bounce.
			misBobObj.play( bobDurNum / 2 ); // What: Missouri Bob Start. Why: The two fighters shouldn't bounce in step. How: This plays MU's bounce from halfway up.

			timLinObj.call( () => { ( KAN_WIN_BOO ? misBobObj : kanBobObj ).pause(); }, [], endStaNum ); // What: Loser Bob Stop Call. Why: A dazed fighter stops bouncing, while the winner bounces on. How: This pauses the loser's bounce as the ending starts.
			timLinObj.call( () => { orbTweObj.play(); }, [], endStaNum );                                // What: Orbit Start Call. Why: The stars and swirls circle once they appear. How: This plays the paused orbit as the ending starts.
			timLinObj.call( () => { ( KAN_WIN_BOO ? rumTweObj : chaTimObj ).play(); }, [], looStaNum );  // What: Cheer Loop Start Call. Why: The cheer keeps moving once it's all in. How: This plays KU's rumble or MU's chant as the last piece lands.


		}


	}, { scope : carDivRef } ); // What: Hook Options. Why: The timeline is built once, when the card opens, and its cleanup is tied to the card. How: This scopes the context to the card's root, with no dependencies.

	// #endregion Fight Timeline



	return (


		<div
			ref={ carDivRef }

			className={ cssModObj.bowCarDiv }
		>{ /* What: Border-War Card Div Element. Why: The card fills the screen with a dark arena. How: This holds the card's content. */ }


			<div
				ref={ carConRef }

				className={ cssModObj.carConDiv }
			>{ /* What: Card Content Div Element. Why: The heading, scoreboard, and ring stack down the screen. How: This lays them out in a column clear of the floating bar. */ }


				<div className={ cssModObj.topRowDiv }>{ /* What: Top Row Div Element. Why: The heading and scoreboard stack on a tall screen and sit side by side on a short, wide one. How: This holds the two. */ }


					<h1 className={ cssModObj.gamTitHea }>Border War 2026</h1>{ /* What: Game Title Heading Element. Why: The card is named for the game. How: This shows the rivalry's name and the year in comic lettering. */ }


					<div
						className={ cssModObj.scoBoaDiv }

						aria-hidden='true'
					>{ /* What: Score Board Div Element. Why: The scoreboard counts through the game, which would be noise read aloud, so screen readers get the final score in one line instead. How: This holds KU's side, the label, and MU's side, hidden from screen readers. */ }


						<div className={ cssModObj.scoTeaDiv }>{ /* What: Score Team Div Element. Why: KU's name and score sit together. How: This holds the name, then the number. */ }


							<span className={` ${ cssModObj.teaNamSpa }   ${ cssModObj.teaNamSpaKansas } `}>KU</span>{ /* What: Team Name Span Kansas Element. Why: The board names KU's side. How: This shows "KU" on a blue plate. */ }

							<span
								ref={ kanScoRef }

								className={ cssModObj.teaScoSpa }
							>{ GAM_STE_ARR[ 0 ].kanNum }</span>{ /* What: Team Score Span Element. Why: KU's score counts up through the game. How: This starts on the first step's score, and the timeline rewrites it. */ }


						</div>

						<span
							ref={ perLabRef }

							className={ cssModObj.perLabSpa }
						>{ GAM_STE_ARR[ 0 ].labStr }</span>{ /* What: Period Label Span Element. Why: The board says which part of the game the score is from. How: This starts on the first step's label, and the timeline rewrites it. */ }

						<div className={ cssModObj.scoTeaDiv }>{ /* What: Score Team Div Element. Why: MU's score and name sit together. How: This holds the number, then the name, mirroring KU's side. */ }


							<span
								ref={ misScoRef }

								className={ cssModObj.teaScoSpa }
							>{ GAM_STE_ARR[ 0 ].misNum }</span>{ /* What: Team Score Span Element. Why: MU's score counts up through the game. How: This starts on the first step's score, and the timeline rewrites it. */ }

							<span className={` ${ cssModObj.teaNamSpa }   ${ cssModObj.teaNamSpaMissouri } `}>MU</span>{ /* What: Team Name Span Missouri Element. Why: The board names MU's side. How: This shows "MU" on a gold plate. */ }


						</div>


					</div>


				</div>

				<p className={ cssModObj.scrReaPar }>{ FIN_SCO_STR }</p>{ /* What: Screen Reader Paragraph Element. Why: Screen readers skip the counting scoreboard and the ring. How: This gives the final score and the winner in one visually hidden line. */ }



				<div className={ cssModObj.rinWraDiv }>{ /* What: Ring Wrap Div Element. Why: The ring fills whatever height is left, and the drawing scales to fit it. How: This holds the drawing. */ }


					<svg
						className={ cssModObj.rinSceSvg }

						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth='2.5'
						viewBox='0 -46 400 366'

						aria-hidden='true'
					>{ /* What: Ring Scene SVG Element. Why: The fight is a drawing, decoration a screen reader should skip. How: This draws the ring, both fighters, and the bursts, hidden from screen readers. */ }


						<path
							style={{ stroke : 'var( --bow-rop-col )' }} // Border-War Rope Color = #F4F4F4

							d='M28 142 H372 M28 172 H372 M28 202 H372'
							fill='none'
							strokeWidth='4'
						/>{ /* What: Ropes Path Element. Why: A boxing ring has ropes. How: This draws three white lines between the posts, behind the fighters. */ }

						<path
							style={{ fill : 'var( --bow-pos-col )' }} // Border-War Post Color = #9AA3B5

							d='M22 118 h12 v146 h-12 Z M366 118 h12 v146 h-12 Z'
						/>{ /* What: Posts Path Element. Why: The ropes hang from corner posts. How: This draws a grey post at each side. */ }

						<rect
							style={{ fill : 'var( --bow-blu-col )' }} // Border-War Blue Color = #0051BA

							height='78'
							rx='5'
							width='18'
							x='19'
							y='132'
						/>{ /* What: Kansas Corner Pad Rect Element. Why: Each fighter has a corner in its own color. How: This draws a blue pad on the left post. */ }

						<rect
							style={{ fill : 'var( --bow-gol-col )' }} // Border-War Gold Color = #F1B82D

							height='78'
							rx='5'
							width='18'
							x='363'
							y='132'
						/>{ /* What: Missouri Corner Pad Rect Element. Why: Each fighter has a corner in its own color. How: This draws a gold pad on the right post. */ }

						<path
							style={{ fill : 'var( --bow-mat-col )' }} // Border-War Mat Color = #E9EDF5

							d='M20 262 H380 L400 292 H0 Z'
						/>{ /* What: Mat Path Element. Why: The fighters stand on the ring's mat. How: This draws its top, widening toward the viewer. */ }

						<rect
							style={{ fill : 'var( --bow-apr-col )' }} // Border-War Apron Color = #2A3350

							height='26'
							width='400'
							x='0'
							y='292'
						/>{ /* What: Apron Rect Element. Why: The ring's side faces the viewer. How: This draws a dark band under the mat. */ }



						<g
							className={ cssModObj.kanFigGro }

							transform='translate( 8 0 )'
						>{ /* What: Kansas Fighter Group Element. Why: KU's fighter stands on the left, facing right. How: This shifts it toward the middle and sets its arm and glove colors. */ }


							<KanFigCom figRefObj={ kanFigObj } />{ /* What: Kansas Fighter Component. Why: KU's fighter is the bird. How: This draws it with its refs. */ }


						</g>

						<g
							className={ cssModObj.misFigGro }

							transform='translate( 392 0 ) scale( -1 1 )'
						>{ /* What: Missouri Fighter Group Element. Why: MU's fighter stands on the right, facing left. How: This mirrors it across the ring and sets its arm and glove colors. */ }


							<MisFigCom figRefObj={ misFigObj } />{ /* What: Missouri Fighter Component. Why: MU's fighter is the tiger. How: This draws it with its refs. */ }


						</g>



						<g
							ref={ kanBurRef }

							transform='translate( 170 112 )'
						>{ /* What: Kansas Burst Group Element. Why: A heavy punch landing on KU flashes a burst. How: This holds a spiky star and its word over KU's face, which the timeline pops in. */ }


							<polygon
								style={{ fill : 'var( --bow-sta-col )' }} // Border-War Star Color = #FFD84D

								points={ BUR_POI_STR }
							/>{ /* What: Burst Polygon Element. Why: A comic punch lands in a spiky flash. How: This draws a twelve-tipped yellow star. */ }

							<text
								className={ cssModObj.comTexTex }

								style={{ fill : 'var( --bow-cri-col )' }} // Border-War Crimson Color = #E8000D

								fontSize='17'
								strokeWidth='3'
								textAnchor='middle'
								y='6'
							>BAM!</text>{ /* What: Burst Text Text Element. Why: A comic punch comes with a word. How: This sets "BAM!" in the middle of the burst. */ }


						</g>

						<g
							ref={ misBurRef }

							transform='translate( 230 112 )'
						>{ /* What: Missouri Burst Group Element. Why: A heavy punch landing on MU flashes a burst. How: This holds a spiky star and its word over MU's face, which the timeline pops in. */ }


							<polygon
								style={{ fill : 'var( --bow-sta-col )' }} // Border-War Star Color = #FFD84D

								points={ BUR_POI_STR }
							/>{ /* What: Burst Polygon Element. Why: A comic punch lands in a spiky flash. How: This draws a twelve-tipped yellow star. */ }

							<text
								className={ cssModObj.comTexTex }

								style={{ fill : 'var( --bow-cri-col )' }} // Border-War Crimson Color = #E8000D

								fontSize='17'
								strokeWidth='3'
								textAnchor='middle'
								y='6'
							>POW!</text>{ /* What: Burst Text Text Element. Why: A comic punch comes with a word. How: This sets "POW!" in the middle of the burst. */ }


						</g>


						<g
							ref={ resGroRef }

							transform='translate( 200 -22 )'
						>{ /* What: Result Group Element. Why: The winner's line pops in over the fighters' heads. How: This holds the line around its own origin above the ring, which the timeline grows in. */ }


							<text
								className={ cssModObj.comTexTex }

								style={{ fill : 'var( --bow-sta-col )' }} // Border-War Star Color = #FFD84D

								fontSize='40'
								strokeWidth='5'
								textAnchor='middle'
								y='14'
							>{ RES_LIN_STR }</text>{ /* What: Result Text Text Element. Why: The card names the winner at the end. How: This sets the winner's line in big yellow letters, centered on the group's origin. */ }


						</g>


					</svg>


				</div>


			</div>



			<div
				className={ cssModObj.cheWraDiv }

				data-preview-hide-layer=''

				aria-hidden='true'
			>{ /* What: Cheer Wrap Div Element. Why: The winner's cheer sits in the middle of the screen, over the fight, and screen readers hear it in the result line instead. How: This covers the card and centers the cheer, hidden from screen readers, and its data-preview-hide-layer attribute lets the preview captures leave it out, so they show the fight. */ }


				<p
					ref={ cheParRef }

					className={` ${ cssModObj.cheTexPar }   ${ KAN_WIN_BOO ? cssModObj.cheTexParKansas : cssModObj.cheTexParMissouri } `}
				>{ /* What: Cheer Text Paragraph Element. Why: The card ends on the winner's cheer in very big letters. How: This holds the cheer's pieces in the winner's colors, which the timeline brings in and then keeps moving. */ }


					{ CHE_PIE_ARR.map( ( chePieStr, pieIndNum ) => ( // What: Cheer Piece Map. Why: Each piece of the cheer arrives on its own. How: This draws a span per word of KU's cheer or per character of MU's.


						<span key={ pieIndNum }>{ chePieStr }</span> // What: Cheer Piece Span Element. Why: The timeline moves each piece by itself. How: This holds one word or character.


					))}


				</p>


			</div>


		</div>


	);


}

// #endregion BowCarCom

// #endregion Components



// #region Module Init

gsap.registerPlugin( useGSAP ); // What: Plugin Registration Call. Why: GSAP's React hook has to be registered before the timeline uses it. How: This registers it once, when the card's code loads.

// #endregion Module Init



// #region Exports

export { BowCarCom }; // What: Named Export. Why: The card catalog loads the card on demand. How: This exports the card's component by name.

// #endregion Exports


