


// #region Imports

import { elpRecFun } from '../../ui/shape-record.ts'; // What: Ellipse Record Function. Why: The boy is mostly round. How: This draws an ellipse as a shape record.
import { shaRecFun } from '../../ui/shape-record.ts'; // What: Shape Record Function. Why: Every piece is painted from flat shapes. How: This pairs a color token with a path.


import type { ShaRecTyp } from '../../ui/shape-record.ts'; // What: Shape Record Type. Why: Each piece is a list of shapes. How: This types them.

// #endregion Imports



/**
 * bunny-drawing.ts = Bunny Drawing
 *
 * @summary
 * The Merry Christmas Story card's living room, as SVG path data: a boy in a
 * pink bunny suit, the tree with its presents, and a window. The boy is
 * drawn around a point between his feet, in separate pieces so his ears,
 * eyes, eyelids, and cheeks can each move. Each piece is a list of flat
 * shapes, painted in order, each with its own color token. Every number is
 * a coordinate in its drawing's own box, which scales with the SVG, so none
 * sits on the design scale.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type LigRecTyp = { colStr : string, xcoNum : number, ycoNum : number }; // What: Light Record Type. Why: Each light on the tree twinkles on its own. How: This names its color token and its spot.

// #endregion Types



// #region Constants

const TRE_LIG_ARR : LigRecTyp[] = [ // What: Tree Light Array. Why: The tree is strung with colored lights. How: These are their colors and spots, in the tree drawing's own box.


	{ colStr : '--sto-lir-col', xcoNum : 178, ycoNum : 130 },
	{ colStr : '--sto-lib-col', xcoNum : 236, ycoNum : 160 },
	{ colStr : '--sto-liy-col', xcoNum : 150, ycoNum : 188 },
	{ colStr : '--sto-lir-col', xcoNum : 268, ycoNum : 196 },
	{ colStr : '--sto-liy-col', xcoNum : 204, ycoNum : 196 },
	{ colStr : '--sto-lib-col', xcoNum : 120, ycoNum : 300 },
	{ colStr : '--sto-lir-col', xcoNum : 176, ycoNum : 286 },
	{ colStr : '--sto-liy-col', xcoNum : 238, ycoNum : 296 },
	{ colStr : '--sto-lib-col', xcoNum : 296, ycoNum : 308 },
	{ colStr : '--sto-liy-col', xcoNum : 150, ycoNum : 352 },
	{ colStr : '--sto-lir-col', xcoNum : 270, ycoNum : 372 },
	{ colStr : '--sto-lir-col', xcoNum : 90,  ycoNum : 448 },
	{ colStr : '--sto-liy-col', xcoNum : 150, ycoNum : 430 },
	{ colStr : '--sto-lib-col', xcoNum : 212, ycoNum : 440 },
	{ colStr : '--sto-lir-col', xcoNum : 280, ycoNum : 436 },
	{ colStr : '--sto-liy-col', xcoNum : 330, ycoNum : 458 },
	{ colStr : '--sto-liy-col', xcoNum : 64,  ycoNum : 562 },
	{ colStr : '--sto-lib-col', xcoNum : 124, ycoNum : 556 },
	{ colStr : '--sto-lir-col', xcoNum : 300, ycoNum : 560 },
	{ colStr : '--sto-lib-col', xcoNum : 352, ycoNum : 566 }


];

// #endregion Constants



// #region Helpers

const BLU_SHA_ARR : ShaRecTyp[] = [ // What: Blush Shapes Array. Why: The boy reddens as the lines go on. How: These color his cheeks, on top of his face.


	elpRecFun( '--sto-ros-col', -52, -434, 15, 10 ), // What: Left Blush. Why: The boy turns red. How: This colors the left cheek.
	elpRecFun( '--sto-ros-col', 52, -434, 15, 10 )   // What: Right Blush. Why: The boy turns red. How: This colors the right cheek.


];

const BOY_SHA_ARR : ShaRecTyp[] = [ // What: Boy Shapes Array. Why: The boy is stuck in a pink bunny suit. How: These draw the rug, then the suit from its feet to its shoulders.


	elpRecFun( '--sto-rug-col', 0, -4, 300, 32 ), // What: Rug Border. Why: The room has a braided rug. How: This draws its darker outer ring, wider than the boy.
	elpRecFun( '--sto-rul-col', 0, -5, 262, 26 ), // What: Rug Middle. Why: The rug is ringed. How: This fills its paler middle.
	elpRecFun( '--sto-rug-col', 0, -5, 196, 19 ), // What: Rug Center. Why: The rug is ringed. How: This draws its inner ring.

	shaRecFun( '--sto-pid-col', 'M -100 -236 C -112 -150 -104 -84 -96 -34 H -10 C -6 -90 -6 -140 0 -186 C 6 -140 6 -90 10 -34 H 96 C 104 -84 112 -150 100 -236 Z' ), // What: Suit Legs. Why: The suit has baggy legs. How: This draws both, a shade deeper than the body.
	elpRecFun( '--sto-pin-col', -58, -24, 60, 30 ), // What: Left Slipper. Why: The suit has bunny feet. How: This draws the left one.
	elpRecFun( '--sto-pin-col', 58, -24, 60, 30 ), // What: Right Slipper. Why: The suit has bunny feet. How: This draws the right one.
	shaRecFun( '--sto-pin-col', 'M -92 -44 C -106 -70 -104 -88 -94 -88 C -82 -88 -78 -70 -78 -46 Z M -40 -46 C -40 -72 -34 -88 -24 -88 C -14 -86 -14 -68 -26 -42 Z M 92 -44 C 106 -70 104 -88 94 -88 C 82 -88 78 -70 78 -46 Z M 40 -46 C 40 -72 34 -88 24 -88 C 14 -86 14 -68 26 -42 Z' ), // What: Slipper Ears. Why: Each slipper is a bunny too. How: This stands a small pair of ears on each.
	shaRecFun( '--sto-pil-col', 'M -92 -54 C -98 -70 -98 -80 -93 -80 C -87 -80 -85 -68 -85 -52 Z M -34 -52 C -34 -68 -31 -80 -25 -80 C -20 -78 -21 -66 -29 -50 Z M 92 -54 C 98 -70 98 -80 93 -80 C 87 -80 85 -68 85 -52 Z M 34 -52 C 34 -68 31 -80 25 -80 C 20 -78 21 -66 29 -50 Z' ),     // What: Slipper Ear Linings. Why: The ears are paler inside. How: This lines each one.
	shaRecFun( '--sto-ink-col', 'M -80 -30 a 4 5 0 1 0 8 0 a 4 5 0 1 0 -8 0 Z M -44 -30 a 4 5 0 1 0 8 0 a 4 5 0 1 0 -8 0 Z M 36 -30 a 4 5 0 1 0 8 0 a 4 5 0 1 0 -8 0 Z M 72 -30 a 4 5 0 1 0 8 0 a 4 5 0 1 0 -8 0 Z' ),                                                                     // What: Slipper Eyes. Why: The slippers look up. How: This dots a pair on each.
	shaRecFun( '--sto-ros-col', 'M -65 -22 H -51 L -58 -13 Z M 51 -22 H 65 L 58 -13 Z' ), // What: Slipper Noses. Why: Bunnies have pink noses. How: This sets one on each slipper.

	shaRecFun( '--sto-pin-col', 'M -76 -402 C -118 -336 -126 -262 -112 -196 Q -58 -164 0 -168 Q 58 -164 112 -196 C 126 -262 118 -336 76 -402 Q 0 -432 -76 -402 Z' ), // What: Suit Body. Why: The suit is one big pink bag. How: This draws it from the shoulders to the hips.
	elpRecFun( '--sto-pil-col', 0, -274, 66, 88 ),               // What: Suit Belly. Why: A bunny has a pale belly. How: This fills it.
	shaRecFun( '--sto-pid-col', 'M -2 -398 H 2 V -190 H -2 Z' ), // What: Suit Zipper. Why: The suit closes down the front. How: This draws its seam.
	elpRecFun( '--sto-whi-col', 0, -340, 10, 10 ),               // What: Upper Pompom. Why: The suit buttons with pompoms. How: This draws the top one.
	elpRecFun( '--sto-whi-col', 0, -284, 10, 10 ),               // What: Middle Pompom. Why: The suit buttons with pompoms. How: This draws the middle one.
	elpRecFun( '--sto-whi-col', 0, -228, 10, 10 ),               // What: Lower Pompom. Why: The suit buttons with pompoms. How: This draws the bottom one.

	shaRecFun( '--sto-pid-col', 'M -52 -412 C -116 -396 -144 -316 -152 -236 L -106 -226 C -102 -286 -92 -322 -74 -346 Z M 52 -412 C 116 -396 144 -316 152 -236 L 106 -226 C 102 -286 92 -322 74 -346 Z' ), // What: Suit Arms. Why: The boy has given up. How: This hangs both arms at the sides, a shade deeper than the body.
	elpRecFun( '--sto-pin-col', -130, -220, 27, 29 ), // What: Left Paw. Why: The suit has mittens for paws. How: This draws the left one.
	elpRecFun( '--sto-pin-col', 130, -220, 27, 29 )   // What: Right Paw. Why: The suit has mittens for paws. How: This draws the right one.


];

const HEA_SHA_ARR : ShaRecTyp[] = [ // What: Head Shapes Array. Why: The boy's face says it all. How: These draw the hood and the face in it, all but the pupils, lids, and blush.


	elpRecFun( '--sto-pin-col', 0, -486, 112, 104 ), // What: Hood. Why: The suit has a hood. How: This draws it around the head.
	elpRecFun( '--sto-whi-col', 0, -474, 86, 80 ),   // What: Hood Trim. Why: The hood is edged in fluff. How: This draws a white ring around the face.
	elpRecFun( '--sto-ski-col', 0, -472, 75, 70 ),   // What: Face. Why: The boy looks out of the hood. How: This fills it with skin.
	shaRecFun( '--sto-hai-col', 'M -74 -484 C -72 -522 -40 -543 0 -543 C 40 -543 72 -522 74 -484 C 58 -500 50 -512 44 -518 C 38 -504 18 -504 8 -516 C -4 -502 -28 -502 -34 -514 C -44 -500 -60 -494 -74 -484 Z' ), // What: Hair. Why: Blond bangs stick out of the hood. How: This draws them across the forehead.

	shaRecFun( '--sto-hai-col', 'M -52 -506 L -14 -496 L -15 -489 L -53 -498 Z M 52 -506 L 14 -496 L 15 -489 L 53 -498 Z' ), // What: Eyebrows. Why: The boy is not happy about this. How: This slants both down toward the nose.
	elpRecFun( '--sto-ink-col', -31, -468, 27, 26 ),                                                                         // What: Left Glasses Rim. Why: The boy wears big round glasses. How: This draws the left rim.
	elpRecFun( '--sto-ink-col', 31, -468, 27, 26 ),                                                                          // What: Right Glasses Rim. Why: The boy wears big round glasses. How: This draws the right rim.
	shaRecFun( '--sto-ink-col', 'M -8 -474 Q 0 -480 8 -474 V -467 Q 0 -473 -8 -467 Z M -74 -474 L -56 -472 V -466 L -74 -468 Z M 74 -474 L 56 -472 V -466 L 74 -468 Z' ), // What: Glasses Bridge. Why: The rims are joined. How: This draws the bridge and the arms.
	elpRecFun( '--sto-whi-col', -31, -468, 22, 21 ),                                                                         // What: Left Lens. Why: The eyes show through the glass. How: This fills the left rim with the white of the eye.
	elpRecFun( '--sto-whi-col', 31, -468, 22, 21 ),                                                                          // What: Right Lens. Why: The eyes show through the glass. How: This fills the right rim with the white of the eye.

	elpRecFun( '--sto-sks-col', 0, -446, 8, 6 ),                                               // What: Nose. Why: The face needs a nose. How: This draws a small round one.
	shaRecFun( '--sto-ink-col', 'M -24 -412 Q 0 -434 24 -412 L 21 -408 Q 0 -426 -21 -408 Z' )  // What: Frown. Why: The boy is mortified. How: This turns the mouth down.


];

const LEF_EAR_ARR : ShaRecTyp[] = [ // What: Left Ear Array. Why: The ears sway. How: These draw the upright one, which turns on its own.


	shaRecFun( '--sto-pin-col', 'M -78 -548 C -104 -630 -98 -744 -64 -748 C -30 -750 -18 -640 -26 -560 Z' ), // What: Left Ear. Why: The hood has tall ears. How: This draws the left one.
	shaRecFun( '--sto-pil-col', 'M -68 -566 C -84 -636 -80 -720 -62 -724 C -44 -724 -36 -640 -40 -570 Z' )   // What: Left Ear Lining. Why: The ears are paler inside. How: This lines it.


];

const LID_SHA_ARR : ShaRecTyp[] = [ // What: Lid Shapes Array. Why: The boy blinks. How: These close both eyes, shown for a moment at a time.


	elpRecFun( '--sto-sks-col', -31, -468, 22, 21 ),                                                                                                    // What: Left Eyelid. Why: The boy blinks. How: This covers the left lens.
	elpRecFun( '--sto-sks-col', 31, -468, 22, 21 ),                                                                                                     // What: Right Eyelid. Why: The boy blinks. How: This covers the right lens.
	shaRecFun( '--sto-ink-col', 'M -50 -462 Q -31 -452 -12 -462 V -459 Q -31 -448 -50 -459 Z M 50 -462 Q 31 -452 12 -462 V -459 Q 31 -448 50 -459 Z' )  // What: Eyelashes. Why: A closed eye shows its lashes. How: This draws a curve across each lid.


];

const PUP_SHA_ARR : ShaRecTyp[] = [ // What: Pupil Shapes Array. Why: The boy looks at whoever is talking. How: These draw both pupils, which slide together.


	elpRecFun( '--sto-ink-col', -31, -465, 8, 9 ), // What: Left Pupil. Why: The boy looks at whoever is talking. How: This dots the left eye.
	elpRecFun( '--sto-ink-col', 31, -465, 8, 9 ),  // What: Right Pupil. Why: The boy looks at whoever is talking. How: This dots the right eye.
	elpRecFun( '--sto-whi-col', -28, -469, 3, 3 ), // What: Left Eye Shine. Why: The eyes are a little teary. How: This puts a gleam in the left one.
	elpRecFun( '--sto-whi-col', 34, -469, 3, 3 )   // What: Right Eye Shine. Why: The eyes are a little teary. How: This puts a gleam in the right one.


];

const RIG_EAR_ARR : ShaRecTyp[] = [ // What: Right Ear Array. Why: The ears sway. How: These draw the bent one, which turns on its own.


	shaRecFun( '--sto-pin-col', 'M 26 -560 C 20 -610 24 -676 44 -704 C 66 -730 112 -716 128 -676 C 134 -654 124 -634 112 -638 C 104 -662 86 -668 80 -650 C 76 -620 80 -584 78 -548 Z' ), // What: Right Ear. Why: One ear has flopped over, as miserable as he is. How: This draws the right one, bent at its middle.
	shaRecFun( '--sto-pil-col', 'M 40 -570 C 36 -612 40 -654 54 -676 C 62 -686 72 -686 78 -678 C 66 -660 66 -612 66 -566 Z' )                                                            // What: Right Ear Lining. Why: The ears are paler inside. How: This lines the part below the bend.


];

const TRE_SHA_ARR : ShaRecTyp[] = [ // What: Tree Shapes Array. Why: It's Christmas morning. How: These draw the tree and the presents under it, all but its lights.


	elpRecFun( '--sto-fls-col', 210, 676, 190, 20 ), // What: Tree Shadow. Why: The tree stands on the floor. How: This darkens the boards under it.
	shaRecFun( '--sto-tru-col', 'M 190 600 H 230 V 676 H 190 Z' ), // What: Tree Trunk. Why: The tree has a trunk. How: This draws it.
	shaRecFun( '--sto-gre-col', 'M 210 330 L 30 610 q 30 22 60 0 q 30 22 60 0 q 30 22 60 0 q 30 22 60 0 q 30 22 60 0 q 30 22 60 0 Z' ),                                                             // What: Bottom Branches. Why: The tree is full. How: This draws its widest tier, scalloped below.
	shaRecFun( '--sto-grd-col', 'M 210 330 L 92 476 q 19.6667 18 39.3333 0 q 19.6667 18 39.3333 0 q 19.6667 18 39.3333 0 q 19.6667 18 39.3333 0 q 19.6667 18 39.3333 0 q 19.6667 18 39.3333 0 Z' ), // What: Lower Shade. Why: Each tier shades the one below. How: This darkens the bottom tier under the next.
	shaRecFun( '--sto-gre-col', 'M 210 190 L 68 460 q 23.6667 20 47.3333 0 q 23.6667 20 47.3333 0 q 23.6667 20 47.3333 0 q 23.6667 20 47.3333 0 q 23.6667 20 47.3333 0 q 23.6667 20 47.3333 0 Z' ), // What: Middle Branches. Why: The tree is full. How: This draws its middle tier.
	shaRecFun( '--sto-grd-col', 'M 210 190 L 126 318 q 14 16 28 0 q 14 16 28 0 q 14 16 28 0 q 14 16 28 0 q 14 16 28 0 q 14 16 28 0 Z' ),                                                            // What: Upper Shade. Why: Each tier shades the one below. How: This darkens the middle tier under the next.
	shaRecFun( '--sto-gre-col', 'M 210 62 L 110 302 q 16.6667 18 33.3333 0 q 16.6667 18 33.3333 0 q 16.6667 18 33.3333 0 q 16.6667 18 33.3333 0 q 16.6667 18 33.3333 0 q 16.6667 18 33.3333 0 Z' ), // What: Top Branches. Why: The tree comes to a point. How: This draws its top tier.

	shaRecFun( '--sto-gol-col', 'M 148 206 Q 210 250 274 214 L 276 222 Q 210 262 144 216 Z M 112 346 Q 210 404 310 354 L 313 363 Q 210 418 107 358 Z M 76 486 Q 210 556 346 494 L 350 504 Q 210 572 70 498 Z' ), // What: Garland. Why: The tree is wound with gold tinsel. How: This swags a strand across each tier.
	shaRecFun( '--sto-gol-col', 'M 210 14 L 222 46 L 256 48 L 229 69 L 239 102 L 210 83 L 181 102 L 191 69 L 164 48 L 198 46 Z' ),                                                                               // What: Star. Why: A star tops the tree. How: This draws it.

	shaRecFun( '--sto-red-col', 'M 24 590 H 136 V 680 H 24 Z' ),                                                                                             // What: Red Present. Why: It's Christmas morning. How: This sets a red box under the tree.
	shaRecFun( '--sto-whi-col', 'M 72 590 H 88 V 680 H 72 Z M 80 590 C 56 560 40 574 48 584 Q 60 592 80 590 C 104 560 120 574 112 584 Q 100 592 80 590 Z' ), // What: Red Present Ribbon. Why: The present is wrapped. How: This ties a white ribbon and bow around it.
	shaRecFun( '--sto-blu-col', 'M 286 616 H 408 V 682 H 286 Z' ),                                                                                           // What: Blue Present. Why: There's more than one present. How: This sets a flat blue box at the other side.
	shaRecFun( '--sto-gol-col', 'M 286 642 H 408 V 654 H 286 Z M 340 616 H 354 V 682 H 340 Z M 347 616 C 326 590 312 600 318 610 Q 330 618 347 616 C 368 590 382 600 376 610 Q 364 618 347 616 Z' ), // What: Blue Present Ribbon. Why: The present is wrapped. How: This ties a gold ribbon and bow around it.
	shaRecFun( '--sto-pil-col', 'M 150 640 L 138 606 L 160 618 L 172 596 L 190 616 L 208 594 L 222 618 L 246 602 L 238 640 Z' ),                             // What: Tissue Paper. Why: One box has been opened already. How: This spills pale tissue out of it.
	shaRecFun( '--sto-whi-col', 'M 144 638 H 244 V 686 H 144 Z' ),                                                                                           // What: Open Box. Why: The suit came in the mail. How: This draws the box it came in, in front of the tissue.
	shaRecFun( '--sto-pin-col', 'M 188 638 H 200 V 686 H 188 Z' )                                                                                            // What: Open Box Ribbon. Why: The box was tied in pink. How: This leaves a pink band around it.


];

const WIN_SHA_ARR : ShaRecTyp[] = [ // What: Window Shapes Array. Why: The room looks out on a snowy yard. How: These draw the window and its curtains.


	shaRecFun( '--sto-win-col', 'M 24 34 H 296 V 372 H 24 Z' ),                                // What: Window Frame. Why: The room has a window. How: This draws its frame, painted white.
	shaRecFun( '--sto-sky-col', 'M 40 50 H 280 V 356 H 40 Z' ),                                // What: Window Sky. Why: It's a bright, cold morning. How: This fills the panes with pale blue.
	shaRecFun( '--sto-whi-col', 'M 40 290 Q 100 258 160 284 Q 220 306 280 270 V 356 H 40 Z' ), // What: Window Snow. Why: It's a white Christmas. How: This banks snow across the yard.
	shaRecFun( '--sto-whi-col', 'M 70 92 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0 Z M 118 150 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0 Z M 92 220 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0 Z M 186 84 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0 Z M 236 138 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0 Z M 196 216 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0 Z' ), // What: Window Flakes. Why: It's still snowing a little. How: This dots a few flakes over the sky.
	shaRecFun( '--sto-win-col', 'M 154 50 H 166 V 356 H 154 Z M 40 196 H 280 V 208 H 40 Z' ),  // What: Window Bars. Why: The window has four panes. How: This crosses it with two bars.
	shaRecFun( '--sto-win-col', 'M 8 370 H 312 V 392 H 8 Z' ),                                 // What: Window Sill. Why: The frame sits on a sill. How: This draws it.

	shaRecFun( '--sto-cur-col', 'M 8 18 H 112 C 104 120 78 200 44 246 C 52 300 54 350 52 404 H 8 Z M 312 18 H 208 C 216 120 242 200 276 246 C 268 300 266 350 268 404 H 312 Z' ), // What: Curtains. Why: The window is dressed for winter. How: This hangs a red pair, tied back.
	shaRecFun( '--sto-cus-col', 'M 36 18 H 50 C 50 110 42 190 30 242 H 24 C 34 180 38 100 36 18 Z M 284 18 H 270 C 270 110 278 190 290 242 H 296 C 286 180 282 100 284 18 Z' ),   // What: Curtain Folds. Why: The curtains hang in folds. How: This shades one down each.
	shaRecFun( '--sto-gol-col', 'M 8 240 Q 30 252 48 240 L 49 252 Q 30 264 8 252 Z M 312 240 Q 290 252 272 240 L 271 252 Q 290 264 312 252 Z M -6 10 H 326 V 20 H -6 Z' )         // What: Curtain Rod And Ties. Why: The curtains hang from brass. How: This draws the rod and both ties.


];

// #endregion Helpers



// #region Exports

export { BLU_SHA_ARR, BOY_SHA_ARR, HEA_SHA_ARR, LEF_EAR_ARR, LID_SHA_ARR, PUP_SHA_ARR, RIG_EAR_ARR, TRE_LIG_ARR, TRE_SHA_ARR, WIN_SHA_ARR }; // What: Named Exports. Why: The card's component renders each piece. How: This exports the boy's pieces, the tree with its lights, and the window.

// #endregion Exports


