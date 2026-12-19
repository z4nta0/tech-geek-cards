


// #region Imports

import { elpRecFun } from '../../ui/shape-record.ts'; // What: Ellipse Record Function. Why: Eyes, bulbs, and snow are round. How: This draws an ellipse as a shape record.
import { shaRecFun } from '../../ui/shape-record.ts'; // What: Shape Record Function. Why: Every piece is painted from flat shapes. How: This pairs a color token with a path.


import type { ShaRecTyp } from '../../ui/shape-record.ts'; // What: Shape Record Type. Why: Each piece is a list of shapes. How: This types them.

// #endregion Imports



/**
 * grump-drawing.ts = Grump Drawing
 *
 * @summary
 * The Merry Grumpmas card's den, as SVG path data: a horned, plum-furred
 * grump of the site's own, sunk in an armchair with his planner, a twig of a
 * Christmas tree, and a window. The grump is turned partway to the right and
 * drawn around a point between his feet, in separate pieces so his head,
 * eyes, brows, mouth, and planner can each move. Each piece is a list of
 * flat shapes, painted in order, each with its own color token. Every number
 * is a coordinate in its drawing's own box, which scales with the SVG, so
 * none sits on the design scale.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region furRecFun

/**
 * furRecFun = Fur Record Function
 *
 * @summary
 * An ellipse with a shaggy edge, as a shape record: pointed tufts stand
 * around it, all leaning clockwise, their lengths repeating long, short, and
 * middling, so the fur looks uneven but never changes between visits.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param colStr    - Color String: The color token it's painted in.
 * @param cenXcoNum - Center X-Coordinate Number: Its middle, across.
 * @param cenYcoNum - Center Y-Coordinate Number: Its middle, down.
 * @param radXcoNum - Radius X-Coordinate Number: Half its width, without the
 *                    tufts.
 * @param radYcoNum - Radius Y-Coordinate Number: Half its height, without the
 *                    tufts.
 * @param tufCouNum - Tuft Count Number: How many tufts stand around it.
 * @param tufLenNum - Tuft Length Number: How far the longest tuft reaches.
 *
 * @returns The furry ellipse's shape record.
 *
 * @example
 * ```ts
 * furRecFun('--gru-fur-col', 0, 0, 100, 80, 24, 12) // => { colStr, patStr }
 * ```
 *
*/

const furRecFun = ( colStr : string, cenXcoNum : number, cenYcoNum : number, radXcoNum : number, radYcoNum : number, tufCouNum : number, tufLenNum : number ) : ShaRecTyp => { // What: Fur Record Function. Why: The grump is shaggy all over. How: This walks around the ellipse, drawing a tuft per step.


	const poiStrFun = ( steValNum : number, reaLenNum : number ) => `${ ( cenXcoNum + ( radXcoNum + reaLenNum ) * Math.cos( steValNum / tufCouNum * Math.PI * 2 ) ).toFixed( 1 ) } ${ ( cenYcoNum + ( radYcoNum + reaLenNum ) * Math.sin( steValNum / tufCouNum * Math.PI * 2 ) ).toFixed( 1 ) }`; // What: Point String Function. Why: Every tuft's base and tip is a point around the ellipse. How: This returns the point a number of steps around, reaching past the edge by a length, as a path reads it.



	const tufStrArr = Array.from( Array( tufCouNum ).keys(), ( tufIndNum ) => `Q ${ poiStrFun( tufIndNum + 0.35, tufLenNum * 0.5 ) } ${ poiStrFun( tufIndNum + 0.95, tufLenNum * [ 1, 0.55, 0.8 ][ tufIndNum % 3 ] ) } L ${ poiStrFun( tufIndNum + 1, 0 ) }` ); // What: Tuft String Array. Why: The edge is a ring of tufts. How: This curves each one out to its leaning tip and drops straight back to the edge.



	return shaRecFun( colStr, `M ${ poiStrFun( 0, 0 ) } ${ tufStrArr.join( ' ' ) } Z` ); // What: Fur Record Return. Why: Fur is painted like any other shape. How: This joins the tufts into one closed path and pairs it with the color.


};

// #endregion furRecFun



const ARM_SHA_ARR : ShaRecTyp[] = [ // What: Arm Shapes Array. Why: The grump reads from his planner. How: These draw the open planner's cover, then his arms and the paws that hold it.


	shaRecFun( '--gru-cre-col', 'M -14 -240 Q 30 -240 62 -216 Q 100 -242 146 -240 V -110 L 62 -90 L -14 -110 Z' ), // What: Planner Pages. Why: The pages show over the cover. How: This draws them behind it.
	shaRecFun( '--gru-pla-col', 'M -24 -226 L 62 -204 V -84 L -24 -106 Z' ),                                       // What: Planner Front Cover. Why: The planner is held open, its outside to us. How: This draws the half nearer his near paw.
	shaRecFun( '--gru-pls-col', 'M 62 -204 L 154 -226 V -106 L 62 -84 Z' ),                                        // What: Planner Back Cover. Why: The other half turns away from the light. How: This draws it a shade deeper.
	shaRecFun( '--gru-cre-col', 'M 84 -184 L 130 -195 V -137 L 84 -126 Z' ),                                       // What: Planner Label. Why: The cover needs something on it. How: This draws a paper label.
	shaRecFun( '--gru-nos-col', 'M 84 -184 L 130 -195 V -181 L 84 -170 Z' ),                                       // What: Planner Label Band. Why: The label looks like a calendar page. How: This draws the band across its top.
	shaRecFun( '--gru-ink-col', 'M 96 -164 L 102 -165.5 V -158 L 96 -156.5 Z M 112 -168 L 118 -169.5 V -162 L 112 -160.5 Z M 94 -138 Q 106 -156 120 -144 L 118 -141 Q 106 -150 97 -136 Z' ), // What: Planner Label Face. Why: His calendar feels the way he does. How: This draws a small frown on the page.

	shaRecFun( '--gru-fud-col', 'M -128 -272 C -196 -210 -164 -122 -44 -126 L -32 -186 C -84 -184 -92 -216 -74 -262 Z' ), // What: Near Arm. Why: He holds the planner up. How: This bends his near arm across to it.
	shaRecFun( '--gru-fud-col', 'M 112 -262 C 182 -262 212 -170 172 -128 L 138 -152 C 156 -186 138 -214 104 -220 Z' ),    // What: Far Arm. Why: He holds the planner up. How: This bends his far arm around to it.
	furRecFun( '--gru-fur-col', -28, -156, 32, 30, 13, 8 ),                                                               // What: Near Paw. Why: A paw grips the cover. How: This sets a furry one on its near edge.
	furRecFun( '--gru-fur-col', 156, -152, 28, 27, 12, 8 ),                                                               // What: Far Paw. Why: A paw grips the cover. How: This sets a smaller one on its far edge.
	shaRecFun( '--gru-hor-col', 'M -8 -176 L 14 -170 L -6 -164 Z M -4 -158 L 18 -152 L -4 -146 Z M -10 -140 L 10 -134 L -12 -130 Z M 138 -170 L 118 -163 L 137 -158 Z M 134 -152 L 114 -145 L 135 -140 Z' ) // What: Claws. Why: The grump is a monster, if a tired one. How: This points a few blunt claws over the cover.


];

const BOD_SHA_ARR : ShaRecTyp[] = [ // What: Body Shapes Array. Why: The grump never leaves his armchair. How: These draw the rug, the chair, and his body and feet in it.


	elpRecFun( '--gru-rug-col', 0, -6, 330, 34 ),                                                                                         // What: Rug. Why: The chair stands on a rug. How: This draws it wider than the chair.
	elpRecFun( '--gru-rul-col', 0, -7, 290, 26 ),                                                                                         // What: Rug Middle. Why: The rug has a border. How: This fills its paler middle.
	shaRecFun( '--gru-chs-col', 'M -206 -60 C -250 -260 -236 -440 -158 -506 C -84 -548 84 -546 146 -500 C 212 -430 218 -250 196 -60 Z' ), // What: Chair Back. Why: The armchair wraps around him. How: This draws its tall, rounded back.
	shaRecFun( '--gru-cha-col', 'M -186 -60 C -226 -260 -212 -424 -144 -486 C -78 -524 78 -522 132 -480 C 190 -416 196 -250 176 -60 Z' ), // What: Chair Back Cushion. Why: The back is padded. How: This draws the lighter cushion inside it.
	shaRecFun( '--gru-chs-col', 'M -212 -120 H 206 V -18 H -212 Z' ),                                                                     // What: Chair Seat. Why: The chair has a base. How: This draws it under him.

	furRecFun( '--gru-fur-col', 0, -186, 152, 158, 34, 18 ), // What: Body. Why: The grump is one big shaggy lump. How: This draws it from his neck to the seat.
	furRecFun( '--gru-ful-col', 34, -176, 96, 112, 24, 12 ), // What: Belly. Why: His belly is paler, and turned the way he faces. How: This sets it right of his middle.

	shaRecFun( '--gru-cha-col', 'M -246 -196 C -246 -246 -152 -246 -152 -196 V -14 H -246 Z M 146 -196 C 146 -242 230 -242 230 -196 V -14 H 146 Z' ),                                                                 // What: Chair Arms. Why: The chair closes in on both sides. How: This draws both arms in front of his body.
	shaRecFun( '--gru-chs-col', 'M -226 -192 C -226 -220 -172 -220 -172 -192 C -172 -164 -226 -164 -226 -192 Z M 164 -192 C 164 -218 212 -218 212 -192 C 212 -166 164 -166 164 -192 Z' ),                             // What: Chair Arm Rolls. Why: The arms are rolled at the front. How: This draws a round end on each.
	furRecFun( '--gru-fur-col', -72, -38, 70, 36, 22, 12 ), // What: Near Foot. Why: His feet stick out over the seat. How: This draws the near one.
	furRecFun( '--gru-fur-col', 84, -34, 76, 38, 22, 12 ), // What: Far Foot. Why: His feet stick out over the seat. How: This draws the far one, turned the way he faces.
	shaRecFun( '--gru-hor-col', 'M -116 -18 L -108 4 L -94 -14 Z M -84 -12 L -74 10 L -62 -12 Z M -50 -14 L -38 6 L -30 -18 Z M 46 -14 L 58 8 L 70 -10 Z M 82 -8 L 96 13 L 106 -10 Z M 118 -14 L 132 5 L 138 -20 Z' ) // What: Toe Claws. Why: The feet match the paws. How: This points three blunt claws down from each.


];

const BRO_SHA_ARR : ShaRecTyp[] = [ // What: Brow Shapes Array. Why: The grump scowls until his last line. How: These draw both heavy brows, slanting in toward the nose.


	shaRecFun( '--gru-fud-col', 'M -38 -500 L -20 -498 L -12 -508 L 4 -496 L 16 -500 L 26 -484 L 48 -474 L 44 -458 C 20 -474 -6 -482 -32 -480 Z' ), // What: Near Brow. Why: The near one is bigger. How: This draws it over the near eye.
	shaRecFun( '--gru-fud-col', 'M 60 -470 L 76 -482 L 84 -496 L 96 -490 L 106 -500 L 120 -490 L 116 -476 C 98 -478 80 -470 66 -456 Z' )            // What: Far Brow. Why: The far one is foreshortened. How: This draws it over the far eye.


];

const FRO_SHA_ARR : ShaRecTyp[] = [ // What: Frown Shapes Array. Why: The grump scowls until his last line. How: This draws his turned-down mouth.


	shaRecFun( '--gru-ink-col', 'M 0 -338 Q 58 -378 116 -342 L 112 -335 Q 58 -366 5 -330 Z' ),      // What: Frown. Why: He isn't enjoying his schedule. How: This curves the mouth down.
	shaRecFun( '--gru-hor-col', 'M 22 -346 L 30 -372 L 42 -354 Z M 80 -354 L 92 -372 L 98 -346 Z' ) // What: Frown Tusks. Why: He has an underbite. How: This stands two small tusks on the lip.


];

const HEA_SHA_ARR : ShaRecTyp[] = [ // What: Head Shapes Array. Why: The grump's face is turned partway to the right. How: These draw his horns, ears, and head, all but the parts of his face that move.


	shaRecFun( '--gru-hor-col', 'M -52 -500 C -104 -566 -194 -548 -190 -478 C -186 -430 -132 -426 -126 -462 C -140 -452 -158 -462 -154 -482 C -148 -510 -112 -500 -88 -458 Z' ),                                // What: Near Horn. Why: He has a ram's horns. How: This curls the near one out and back around.
	shaRecFun( '--gru-hor-col', 'M 70 -508 C 106 -562 176 -548 172 -490 C 169 -452 130 -448 126 -476 C 138 -470 148 -480 145 -494 C 139 -514 116 -506 102 -474 Z' ),                                            // What: Far Horn. Why: He has a ram's horns. How: This curls the far one, smaller with distance.
	shaRecFun( '--gru-hos-col', 'M -96 -540 L -84 -536 L -100 -490 L -108 -498 Z M -142 -540 L -130 -543 L -132 -503 L -142 -500 Z M -186 -498 L -182 -508 L -152 -492 L -154 -482 Z M 106 -540 L 114 -543 L 120 -504 L 112 -502 Z M 146 -536 L 154 -530 L 142 -502 L 136 -506 Z' ), // What: Horn Ridges. Why: The horns are ridged. How: This bands each one.
	shaRecFun( '--gru-fud-col', 'M -104 -424 C -150 -446 -196 -424 -204 -380 C -176 -366 -132 -374 -104 -392 Z' ),                                                                                              // What: Near Ear. Why: His ears droop. How: This hangs the near one out to the side.
	shaRecFun( '--gru-nos-col', 'M -122 -414 C -150 -424 -178 -410 -188 -386 C -166 -380 -140 -386 -120 -398 Z' ),                                                                                              // What: Near Ear Lining. Why: The ear is lighter inside. How: This lines it.
	furRecFun( '--gru-fur-col', 4, -414, 124, 104, 30, 18 ), // What: Head. Why: His head is as shaggy as the rest of him. How: This draws it over the horns' bases.
	shaRecFun( '--gru-fur-col', 'M -46 -506 C -40 -540 -26 -556 -14 -566 C -14 -550 -8 -540 2 -532 C 6 -552 18 -566 32 -572 C 28 -552 32 -540 40 -530 C 46 -540 56 -546 66 -548 C 58 -530 60 -516 62 -504 Z' ), // What: Forelock. Why: He hasn't combed his hair. How: This stands three loose tufts on top.
	furRecFun( '--gru-ful-col', 58, -370, 78, 48, 20, 7 ), // What: Muzzle. Why: His snout points the way he faces. How: This sets a paler one right of the middle.

	elpRecFun( '--gru-whi-col', 8, -450, 32, 33 ),  // What: Near Eye. Why: The near eye is rounder. How: This draws its white.
	elpRecFun( '--gru-whi-col', 86, -452, 25, 30 ), // What: Far Eye. Why: The far eye is narrower with distance. How: This draws its white.
	elpRecFun( '--gru-nos-col', 72, -406, 34, 23 ), // What: Nose. Why: He has a big, round nose. How: This sets it at the top of the snout.
	elpRecFun( '--gru-whi-col', 82, -415, 9, 5 )    // What: Nose Shine. Why: The nose is shiny. How: This dots it with light.


];

const LID_SHA_ARR : ShaRecTyp[] = [ // What: Lid Shapes Array. Why: The grump looks at his day through half-closed eyes. How: These cover the top of each eye.


	shaRecFun( '--gru-fud-col', 'M -26 -446 A 34 37 0 0 1 42 -446 Q 8 -440 -26 -446 Z' ), // What: Near Lid. Why: The near eye is half closed. How: This covers its upper half.
	shaRecFun( '--gru-fud-col', 'M 59 -448 A 27 34 0 0 1 113 -448 Q 86 -442 59 -448 Z' )  // What: Far Lid. Why: The far eye is half closed. How: This covers its upper half.


];

const PUP_SHA_ARR : ShaRecTyp[] = [ // What: Pupil Shapes Array. Why: The grump glances between his planner and you. How: These draw both pupils, looking down at the page.


	elpRecFun( '--gru-ink-col', 17, -434, 11, 12 ), // What: Near Pupil. Why: He's reading. How: This sets it low in the near eye.
	elpRecFun( '--gru-ink-col', 91, -436, 9, 11 )   // What: Far Pupil. Why: He's reading. How: This sets it low in the far eye.


];

const SCA_SHA_ARR : ShaRecTyp[] = [ // What: Scarf Shapes Array. Why: He knitted a scarf, whatever he says. How: These wrap it around his neck, over the bottom of his head.


	shaRecFun( '--gru-sca-col', 'M -82 -282 L -32 -270 L -44 -190 L -52 -180 L -60 -192 L -70 -182 L -78 -196 L -90 -186 L -96 -200 Z' ),                                // What: Scarf End. Why: One end hangs loose. How: This drops it down his near side, fringed.
	shaRecFun( '--gru-scs-col', 'M -88 -240 L -38 -229 L -41 -211 L -92 -222 Z' ),                                                                                       // What: Scarf End Stripe. Why: The scarf is striped. How: This bands the loose end.
	shaRecFun( '--gru-sca-col', 'M -106 -326 C -50 -296 70 -294 118 -324 C 132 -306 130 -284 114 -272 C 60 -244 -50 -244 -104 -276 C -120 -288 -118 -310 -106 -326 Z' ), // What: Scarf Wrap. Why: The scarf goes around his neck. How: This draws its thick loop.
	shaRecFun( '--gru-scs-col', 'M -70 -311 L -48 -305 L -54 -257 L -76 -264 Z M -8 -300 L 16 -299 L 16 -252 L -8 -252 Z M 58 -303 L 80 -308 L 88 -262 L 66 -256 Z' )    // What: Scarf Stripes. Why: The scarf is striped. How: This bands the loop.


];

const SMI_SHA_ARR : ShaRecTyp[] = [ // What: Smile Shapes Array. Why: The grump's last line gives him away. How: These draw his wide grin.


	shaRecFun( '--gru-ink-col', 'M -4 -366 Q 58 -340 120 -368 Q 108 -316 60 -314 Q 10 -316 -4 -366 Z' ), // What: Grin. Why: He's smiling, for once. How: This opens the mouth in a wide curve.
	shaRecFun( '--gru-nos-col', 'M 26 -326 Q 58 -346 92 -326 Q 76 -314 60 -314 Q 42 -314 26 -326 Z' ),   // What: Tongue. Why: The mouth is open. How: This fills its bottom.
	shaRecFun( '--gru-hor-col', 'M 18 -326 L 24 -352 L 38 -320 Z M 80 -318 L 94 -352 L 100 -326 Z' )     // What: Grin Tusks. Why: The underbite shows in a smile too. How: This stands both tusks on the lower lip.


];

const TRE_BUL_ARR : ShaRecTyp[] = [ // What: Tree Bulb Array. Why: The little tree lights up at the end. How: These are its few bulbs, one at each branch's tip.


	elpRecFun( '--gru-lir-col', 34, 96, 9, 11 ),   // What: Top Left Bulb. Why: The tree has a bulb per branch. How: This hangs a red one.
	elpRecFun( '--gru-liy-col', 156, 74, 9, 11 ),  // What: Top Right Bulb. Why: The tree has a bulb per branch. How: This hangs a yellow one.
	elpRecFun( '--gru-lib-col', 18, 160, 9, 11 ),  // What: Middle Left Bulb. Why: The tree has a bulb per branch. How: This hangs a blue one.
	elpRecFun( '--gru-lir-col', 180, 138, 9, 11 ), // What: Middle Right Bulb. Why: The tree has a bulb per branch. How: This hangs a red one.
	elpRecFun( '--gru-liy-col', 38, 222, 9, 11 ),  // What: Bottom Left Bulb. Why: The tree has a bulb per branch. How: This hangs a yellow one.
	elpRecFun( '--gru-lib-col', 170, 206, 9, 11 ), // What: Bottom Right Bulb. Why: The tree has a bulb per branch. How: This hangs a blue one.
	elpRecFun( '--gru-liy-col', 118, 14, 12, 12 )  // What: Tip Bulb. Why: The tree is too thin for a star. How: This sets one big yellow bulb on its bent tip.


];

const TRE_SHA_ARR : ShaRecTyp[] = [ // What: Tree Shapes Array. Why: The grump did put up a tree, barely. How: These draw a bare twig in a pot, its box 200 by 330.


	shaRecFun( '--gru-twi-col', 'M 92 280 C 88 200 104 130 94 76 C 92 48 100 26 118 18 L 120 24 C 106 34 102 50 104 76 C 112 130 102 200 108 280 Z' ), // What: Twig Trunk. Why: The tree is one crooked twig. How: This bends it up from the pot.
	shaRecFun( '--gru-twi-col', 'M 98 118 C 72 112 48 98 34 84 L 32 88 C 46 106 72 122 99 128 Z M 100 100 C 122 94 142 80 154 62 L 158 65 C 146 88 124 104 101 110 Z M 98 182 C 66 178 38 164 18 148 L 16 152 C 36 174 66 188 99 192 Z M 102 164 C 132 158 160 142 178 126 L 181 130 C 164 152 132 168 102 174 Z M 98 236 C 78 234 56 224 38 210 L 36 214 C 54 234 78 244 98 246 Z M 102 224 C 128 222 150 212 168 194 L 171 198 C 154 222 128 232 102 234 Z' ), // What: Twig Branches. Why: It has six sad branches. How: This droops three to each side.
	shaRecFun( '--gru-nee-col', 'M 50 100 L 44 84 L 56 102 L 56 90 L 64 108 L 60 122 L 54 106 L 44 114 Z M 128 94 L 124 78 L 134 88 L 140 74 L 142 86 L 136 106 L 130 98 Z M 40 168 L 38 150 L 50 170 L 54 156 L 60 178 L 50 188 L 46 174 Z M 140 158 L 136 138 L 148 152 L 156 138 L 156 150 L 148 172 L 142 162 Z M 60 230 L 58 214 L 70 232 L 76 220 L 78 238 L 66 248 Z M 132 224 L 130 206 L 142 218 L 150 204 L 150 216 L 140 236 Z M 92 60 L 82 52 L 96 50 L 88 38 L 102 42 L 106 60 Z' ), // What: Needles. Why: A few needles are left. How: This tufts each branch.
	shaRecFun( '--gru-nos-col', 'M 56 268 H 144 V 288 H 136 L 128 328 H 72 L 64 288 H 56 Z' ),                                                         // What: Pot. Why: The twig needs somewhere to stand. How: This draws a clay pot with a rim.
	shaRecFun( '--gru-cha-col', 'M 64 288 H 136 L 134.5 296 H 65.5 Z' )                                                                                // What: Pot Shade. Why: The rim casts a shadow. How: This darkens the pot just under it.


];

const WIN_FRA_ARR : ShaRecTyp[] = [ // What: Window Frame Array. Why: The snow falls behind the window's bars. How: These draw the frame, its bars, and the snowy sill, all in front of the sky.


	shaRecFun( '--gru-win-col', 'M 0 0 H 240 V 300 H 0 Z M 16 16 V 284 H 224 V 16 Z' ),                                                                                    // What: Window Frame. Why: The window is framed in wood. How: This draws the frame with its opening cut out.
	shaRecFun( '--gru-win-col', 'M 114 10 H 126 V 290 H 114 Z M 10 134 H 230 V 146 H 10 Z' ),                                                                              // What: Window Bars. Why: The window has four panes. How: This crosses it with two bars.
	shaRecFun( '--gru-win-col', 'M -16 292 H 256 V 312 H -16 Z' ), // What: Window Sill. Why: The frame rests on a sill. How: This draws it a little wider.
	shaRecFun( '--gru-whi-col', 'M 16 284 C 34 262 60 268 78 274 C 94 264 106 268 114 276 V 284 Z M 126 284 V 272 C 144 264 160 276 176 270 C 196 262 214 268 224 284 Z' ) // What: Window Snow. Why: The snow has piled up outside. How: This drifts it along the bottom panes.


];

const WIN_SNO_ARR : ShaRecTyp[] = [ // What: Window Snow Array. Why: It snows all evening. How: These are one window's height of flakes, 280 tall, drawn twice, one above the other, so the fall never shows a seam.


	elpRecFun( '--gru-whi-col', 40, 30, 4, 4 ),   // What: First Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 96, 62, 3, 3 ),   // What: Second Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 160, 24, 5, 5 ),  // What: Third Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 204, 88, 3, 3 ),  // What: Fourth Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 62, 120, 5, 5 ),  // What: Fifth Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 144, 112, 4, 4 ), // What: Sixth Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 30, 184, 3, 3 ),  // What: Seventh Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 100, 196, 4, 4 ), // What: Eighth Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 186, 170, 5, 5 ), // What: Ninth Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 54, 250, 4, 4 ),  // What: Tenth Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 150, 240, 3, 3 ), // What: Eleventh Flake. Why: The flakes are scattered. How: This places one.
	elpRecFun( '--gru-whi-col', 212, 256, 4, 4 )  // What: Twelfth Flake. Why: The flakes are scattered. How: This places one.


];

// #endregion Helpers



// #region Exports

export { ARM_SHA_ARR, BOD_SHA_ARR, BRO_SHA_ARR, FRO_SHA_ARR, HEA_SHA_ARR, LID_SHA_ARR, PUP_SHA_ARR, SCA_SHA_ARR, SMI_SHA_ARR, TRE_BUL_ARR, TRE_SHA_ARR, WIN_FRA_ARR, WIN_SNO_ARR }; // What: Named Exports. Why: The card paints the den from these. How: This exports every piece's shapes.

// #endregion Exports


