


// #region Imports

import { burRecFun } from '../../ui/shape-record.ts'; // What: Burst Record Function. Why: The glasses' clink flashes. How: This draws a ring of rays as a shape record.
import { elpRecFun } from '../../ui/shape-record.ts'; // What: Ellipse Record Function. Why: A glass's foot and the cork's ends are round. How: This draws an ellipse as a shape record.
import { shaRecFun } from '../../ui/shape-record.ts'; // What: Shape Record Function. Why: Every piece is painted from flat shapes. How: This pairs a color token with a path.


import type { ShaRecTyp } from '../../ui/shape-record.ts'; // What: Shape Record Type. Why: Each piece is a list of shapes. How: This types them.

// #endregion Imports



/**
 * toast-drawing.ts = Toast Drawing
 *
 * @summary
 * The Champagne Toast card's drawing, as SVG path data: a champagne flute,
 * the cork, the flash of the clink, and a sparkle. Each piece is a list of
 * flat shapes, painted in order, each with its own color token. The flute is
 * drawn upright around x 0, its rim at y 0 and its foot at y 300, and the
 * card leans a copy of it each way. Every number is a coordinate in its
 * drawing's own box, which scales with the SVG, so none sits on the design
 * scale.
 *
 * Sections:
 *  - Constants
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const BOW_PAT_STR = 'M -29 0 C -35 50 -38 96 -32 136 C -27 168 -12 184 0 190 C 12 184 27 168 32 136 C 38 96 35 50 29 0 Z'; // What: Bowl Path String. Why: The bowl's outline draws the glass and holds the champagne in. How: This is a tall tulip, a little narrower at its rim than at its middle.

const COR_SHA_ARR : ShaRecTyp[] = [ // What: Cork Shapes Array. Why: The cork flies across to start the toast. How: These draw it standing up around its middle, its round head over its narrower foot.


	shaRecFun( '--cha-cor-col', 'M -13 -4 H 13 L 17 30 Q 0 36 -17 30 Z' ),             // What: Cork Foot Shape. Why: A champagne cork flares below its neck. How: This is its lower part.
	shaRecFun( '--cha-cos-col', 'M 4 -4 H 13 L 17 30 Q 12 33 6 33 Z' ),                // What: Cork Shade Shape. Why: The cork is round. How: This darkens its right side.
	shaRecFun( '--cha-cor-col', 'M -20 -8 C -22 -34 22 -34 20 -8 Q 0 0 -20 -8 Z' ),    // What: Cork Head Shape. Why: The head bulges over the bottle's neck. How: This is its mushroom cap.
	shaRecFun( '--cha-gol-col', 'M -15 -23 C -9 -31 9 -31 15 -23 Q 0 -17 -15 -23 Z' ), // What: Cork Cap Shape. Why: A bottle's cork wears a metal cap. How: This is the gold disc on its top.
	shaRecFun( '--cha-cos-col', [ [ -8, 8 ], [ 1, 15 ], [ -5, 24 ], [ 8, 6 ] ].map( ( [ xcoValNum, ycoValNum ] ) => `M ${ xcoValNum } ${ ycoValNum } h 5 v 2 h -5 Z` ).join( ' ' ) ) // What: Cork Speck Shape. Why: Cork is speckled. How: These are a few short flecks.


];



const CLI_FLA_ARR : ShaRecTyp[] = [ // What: Clink Flash Array. Why: The glasses' touch rings out. How: These draw the flash around 0, 0, its long rays under its short ones.


	burRecFun( '--cha-gol-col', 0, 0, 62 ), // What: Long Ray Shape. Why: The flash reaches out from the rims. How: This is the outer ring of rays.
	burRecFun( '--cha-spa-col', 0, 0, 34 )  // What: Short Ray Shape. Why: The flash is brightest at its middle. How: This is the inner ring, nearly white.


];



const GLA_BAC_ARR : ShaRecTyp[] = [ // What: Glass Back Array. Why: The champagne sits inside the glass. How: These draw the parts behind it: the foot, the stem, and the empty bowl.


	elpRecFun( '--cha-foo-col', 0, 300, 40, 8 ),                                                 // What: Foot Shape. Why: The glass stands on a round foot. How: This is it, seen at a slant.
	elpRecFun( '--cha-shi-col', -10, 298, 18, 3 ),                                               // What: Foot Shine Shape. Why: The foot catches the light. How: This is a short glint on it.
	shaRecFun( '--cha-foo-col', 'M -7 184 C -3 200 -3 270 -10 296 H 10 C 3 270 3 200 7 184 Z' ), // What: Stem Shape. Why: A flute has a long thin stem. How: This tapers it between the bowl and the foot.
	shaRecFun( '--cha-shi-col', 'M -1 200 C 0 230 0 260 -2 284 H 0 C 2 260 2 230 1 200 Z' ),     // What: Stem Shine Shape. Why: The stem catches the light. How: This is a thin streak down it.
	shaRecFun( '--cha-gla-col', BOW_PAT_STR )                                                    // What: Bowl Shape. Why: The bowl shows above the champagne. How: This fills its outline with a pale see-through color.


];



const GLA_FRO_ARR : ShaRecTyp[] = [ // What: Glass Front Array. Why: The glass shines over the champagne. How: These draw its reflections.


	shaRecFun( '--cha-shi-col', 'M -24 22 C -29 60 -31 98 -26 130 C -25 138 -20 138 -20 130 C -24 98 -22 60 -18 22 C -18 16 -23 16 -24 22 Z' ),      // What: Long Shine Shape. Why: A curved glass reflects a streak of light. How: This runs down its left side.
	shaRecFun( '--cha-shi-col', 'M -22 146 C -20 156 -16 164 -11 169 C -8 171 -7 168 -9 165 C -13 160 -16 153 -17 145 C -18 141 -23 142 -22 146 Z' ) // What: Short Shine Shape. Why: The streak breaks where the bowl turns in. How: This is its lower end.


];



const GLA_RIM_ARR : ShaRecTyp[] = [ shaRecFun( '--cha-rim-col', 'M -29 0 A 29 5 0 0 1 29 0 A 29 5 0 0 1 -29 0 Z M -27 0 A 27 3.2 0 0 0 27 0 A 27 3.2 0 0 0 -27 0 Z' ) ]; // What: Glass Rim Array. Why: The rim is the glass's brightest edge, and the bubbles rise from it. How: This is a thin ring, its middle left open.
const SPA_SHA_ARR : ShaRecTyp[] = [ shaRecFun( '--cha-spa-col', 'M 0 -50 C 4 -12 12 -4 50 0 C 12 4 4 12 0 50 C -4 12 -12 4 -50 0 C -12 -4 -4 -12 0 -50 Z' ) ];           // What: Sparkle Shapes Array. Why: Sparkles burst around the year. How: This draws one four-pointed star around 0, 0.

// #endregion Constants



// #region Exports

export { BOW_PAT_STR, CLI_FLA_ARR, COR_SHA_ARR, GLA_BAC_ARR, GLA_FRO_ARR, GLA_RIM_ARR, SPA_SHA_ARR }; // What: Named Exports. Why: The card paints its scene from these. How: This exports each piece by name.

// #endregion Exports


