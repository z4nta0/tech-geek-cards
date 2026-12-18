


// #region Imports

import { elpRecFun } from '../../ui/shape-record.ts'; // What: Ellipse Record Function. Why: Faces, wheels, and frosted leaves are round. How: This draws one as a shape record.
import { shaRecFun } from '../../ui/shape-record.ts'; // What: Shape Record Function. Why: Every piece is painted from flat shapes. How: This pairs a color token with a path.


import type { ShaRecTyp } from '../../ui/shape-record.ts'; // What: Shape Record Type. Why: Each piece is a list of shapes. How: This types them.

// #endregion Imports



/**
 * window-drawing.ts = Window Drawing
 *
 * @summary
 * The Merry Christmas Vacation card's window, as SVG path data: the snowy
 * street outside, the neighborly guest in a bathrobe, the old RV, the window
 * that frames them, and the string of Christmas lights around it. Each piece
 * is a list of flat shapes, painted in order, each with its own color token.
 * Every number is a coordinate in the window's own 1,000 by 740 box, which
 * scales with the SVG, so none sits on the design scale.
 *
 * Sections:
 *  - Types
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type BulRecTyp = { colStr : string, xcoNum : number, ycoNum : number }; // What: Bulb Record Type. Why: Each Christmas light hangs at its own spot in its own color. How: This names its color token and where its socket meets the cord.

// #endregion Types



// #region Helpers

// #region limRecFun

/**
 * limRecFun = Limb Record Function
 *
 * @summary
 * A tree limb as a shape record: a straight piece, thick where it grows
 * from and narrowing to a point, so a bare tree is a list of short rows.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param colStr    - Color String: The color token it's painted in.
 * @param staXcoNum - Start X-Coordinate Number: Where it grows from, across.
 * @param staYcoNum - Start Y-Coordinate Number: Where it grows from, down.
 * @param endXcoNum - End X-Coordinate Number: Its tip, across.
 * @param endYcoNum - End Y-Coordinate Number: Its tip, down.
 * @param widNum    - Width Number: Its thickness where it grows from.
 *
 * @returns The limb's shape record.
 *
 * @example
 * ```ts
 * limRecFun('--vac-bar-col', 0, 0, 10, -50, 6) // => { colStr, patStr }
 * ```
 *
*/

const limRecFun = ( colStr : string, staXcoNum : number, staYcoNum : number, endXcoNum : number, endYcoNum : number, widNum : number ) : ShaRecTyp => { // What: Limb Record Function. Why: A bare winter tree is all tapering limbs. How: This draws a long triangle, its base square to its length.


	const lenNum    = Math.hypot( endXcoNum - staXcoNum, endYcoNum - staYcoNum );         // What: Length Number. Why: The base's direction needs the limb's length. How: This measures it from end to end.
	const offXcoNum = Math.round( ( endYcoNum - staYcoNum ) / lenNum * widNum / 2 );      // What: Offset X-Coordinate Number. Why: The base sits square to the limb. How: This is half the width, turned a quarter from the limb's direction, across.
	const offYcoNum = Math.round( ( endXcoNum - staXcoNum ) / lenNum * widNum / 2 ) * -1; // What: Offset Y-Coordinate Number. Why: The base sits square to the limb. How: This is half the width, turned a quarter from the limb's direction, down.



	return shaRecFun( colStr, `M ${ staXcoNum + offXcoNum } ${ staYcoNum + offYcoNum } L ${ endXcoNum } ${ endYcoNum } L ${ staXcoNum - offXcoNum } ${ staYcoNum - offYcoNum } Z` ); // What: Limb Record Return. Why: The tree lists its limbs as shapes. How: This joins the base's two corners to the tip.


};

// #endregion limRecFun



// #region Street Shapes

const LIM_PLA_ARR : [ number, number, number, number, number ][] = [ [ 182, 400, 120, 210, 13 ], [ 184, 380, 214, 190, 13 ], [ 184, 330, 300, 180, 11 ], [ 182, 300, 168, 70, 11 ], [ 142, 278, 70, 170, 8 ], [ 130, 240, 126, 110, 7 ], [ 204, 254, 262, 90, 8 ], [ 240, 257, 350, 230, 7 ], [ 270, 219, 340, 110, 7 ], [ 209, 222, 196, 96, 6 ], [ 100, 222, 60, 250, 5 ], [ 300, 180, 380, 160, 5 ] ]; // What: Limb Place Array. Why: A tree stands bare by the curb. How: Each row is a limb's start, its tip, and its thickness.

const STR_SHA_ARR : ShaRecTyp[] = [ // What: Street Shapes Array. Why: It's a bright, frosty morning outside. How: These draw the sky, the hedge, the snowbank, the road, the tree, and the trash waiting at the curb.


	shaRecFun( '--vac-sky-col', 'M 0 0 H 1000 V 320 H 0 Z' ), // What: Sky. Why: It's a clear winter's morn. How: This fills the top of the view with pale blue.
	shaRecFun( '--vac-hef-col', 'M 0 180 Q 30 120 80 150 Q 120 90 180 130 Q 230 84 290 126 Q 340 92 400 134 Q 450 96 510 130 Q 560 88 620 132 Q 680 96 740 136 Q 800 98 860 134 Q 920 96 1000 150 V 420 H 0 Z' ),         // What: Frosted Hedge. Why: Frost covers the brush behind the street. How: This draws its pale, bumpy top.
	shaRecFun( '--vac-hed-col', 'M 0 226 Q 40 176 90 204 Q 130 156 190 190 Q 240 148 300 188 Q 350 160 410 196 Q 460 160 520 190 Q 570 156 630 194 Q 690 164 750 198 Q 810 164 870 196 Q 930 166 1000 210 V 430 H 0 Z' ), // What: Dark Hedge. Why: The brush is dark under its frost. How: This draws it in front, a little lower.
	...[ [ 40, 262 ], [ 110, 244 ], [ 250, 250 ], [ 330, 236 ], [ 400, 262 ], [ 470, 240 ], [ 660, 250 ], [ 78, 318 ], [ 290, 312 ], [ 380, 330 ], [ 452, 310 ], [ 640, 320 ], [ 690, 290 ] ].flatMap( ( [ leaXcoNum, leaYcoNum ] ) => [ -26, -12, 4, 18, 30 ].map( ( tipXcoNum, tipIndNum ) => limRecFun( '--vac-hef-col', leaXcoNum, leaYcoNum, leaXcoNum + tipXcoNum, leaYcoNum - 30 + Math.abs( tipIndNum - 2 ) * 6, 5 ) ) ), // What: Frosted Twigs. Why: Icy twigs stand out of the brush. How: This fans five from each point.

	shaRecFun( '--vac-sno-col', 'M 0 366 Q 70 330 150 352 Q 250 376 350 358 Q 470 338 590 366 Q 720 390 1000 360 V 500 H 0 Z' ),                                                                                   // What: Snowbank. Why: The plow left a bank along the far curb. How: This piles it in front of the hedge.
	shaRecFun( '--vac-sns-col', 'M 0 430 Q 120 404 260 430 Q 420 456 600 430 Q 800 408 1000 436 V 500 H 0 Z' ),                                                                                                    // What: Snowbank Shade. Why: The bank's foot is in shadow. How: This shades it blue.
	shaRecFun( '--vac-roa-col', 'M 0 476 Q 240 462 500 474 Q 760 484 1000 470 V 660 H 0 Z' ), // What: Road. Why: The street runs past the house. How: This fills it with cold gray.
	shaRecFun( '--vac-sns-col', 'M 60 500 q 70 -12 150 2 q 40 10 -30 14 q -100 4 -120 -16 Z M 380 494 q 60 -8 110 4 q 10 10 -50 10 q -60 0 -60 -14 Z M 40 566 q 60 -10 110 4 q 10 12 -50 12 q -60 -2 -60 -16 Z' ), // What: Slush Patches. Why: Snow still sticks to the road. How: This scatters pale patches over it.

	shaRecFun( '--vac-bar-col', 'M 168 462 C 174 410 172 350 172 290 H 192 C 192 350 194 410 202 462 Z' ), // What: Tree Trunk. Why: A bare tree stands at the curb. How: This draws its trunk.
	...LIM_PLA_ARR.map( ( limPlaArr ) => limRecFun( '--vac-bar-col', ...limPlaArr ) ),                     // What: Tree Limbs. Why: The tree has lost its leaves. How: This draws each limb.
	...LIM_PLA_ARR.map( ( [ staXcoNum, staYcoNum, endXcoNum, endYcoNum, widNum ] ) => limRecFun( '--vac-sno-col', Math.round( staXcoNum + ( endXcoNum - staXcoNum ) / 4 ), Math.round( staYcoNum + ( endYcoNum - staYcoNum ) / 4 ) - 3, endXcoNum, endYcoNum - 2, widNum / 2 ) ), // What: Frosted Limbs. Why: Snow lies along the limbs. How: This lays a thinner white limb along the outer three quarters of each one.
	shaRecFun( '--vac-sno-col', 'M 138 466 Q 160 434 186 440 Q 214 434 236 466 Q 186 480 138 466 Z' ),     // What: Trunk Drift. Why: Snow piles against the trunk. How: This heaps it at the foot.

	shaRecFun( '--vac-bag-col', 'M 96 590 C 80 540 110 520 136 516 L 130 500 L 152 502 L 150 516 C 184 520 206 546 196 590 Q 146 606 96 590 Z' ), // What: Trash Bag. Why: The trash is out at the curb. How: This draws a tied bag.
	shaRecFun( '--vac-bal-col', 'M 118 548 q 12 -18 28 -20 q -10 12 -14 34 q -10 2 -14 -14 Z M 166 534 q 16 10 16 34 q -12 -6 -16 -34 Z' )        // What: Trash Bag Shine. Why: The plastic catches the light. How: This paints two paler creases.


];

const DRA_SHA_ARR : ShaRecTyp[] = [ // What: Drain Shapes Array. Why: The hose empties into the storm drain. How: These draw its grate, set into the road, and the snow of the near yard.


	elpRecFun( '--vac-iro-col', 332, 616, 60, 17 ),                                                                                          // What: Drain Rim. Why: The drain is iron. How: This draws its rim seen at an angle.
	elpRecFun( '--vac-dar-col', 332, 615, 50, 12 ),                                                                                          // What: Drain Opening. Why: The sewer is dark. How: This fills the rim.
	shaRecFun( '--vac-iro-col', 'M 296 604 h 7 v 22 h -7 Z M 314 602 h 7 v 26 h -7 Z M 343 602 h 7 v 26 h -7 Z M 361 604 h 7 v 22 h -7 Z' ), // What: Drain Bars. Why: The drain has a grate. How: This draws its bars, leaving room for the hose.
	shaRecFun( '--vac-sno-col', 'M 0 640 Q 160 618 330 644 Q 520 664 700 640 Q 860 622 1000 640 V 740 H 0 Z' )                               // What: Near Yard. Why: The house's own yard is under snow. How: This covers the bottom of the view.


];

const RVE_SHA_ARR : ShaRecTyp[] = [ // What: RV Shapes Array. Why: The hose has to come from somewhere. How: These draw the back end of a worn old RV, running off the window's right side.


	elpRecFun( '--vac-ros-col', 850, 566, 170, 20 ),                                                                     // What: RV Shadow. Why: The RV stands on the road. How: This darkens the road below it.
	elpRecFun( '--vac-dar-col', 800, 530, 42, 44 ),                                                                      // What: RV Tire. Why: The RV has wheels. How: This draws the back one.
	elpRecFun( '--vac-iro-col', 800, 530, 22, 23 ),                                                                      // What: RV Hubcap. Why: The wheel has a steel hub. How: This draws it.
	shaRecFun( '--vac-rvb-col', 'M 690 178 Q 692 152 720 150 H 1000 V 524 H 850 C 846 470 754 470 750 524 H 690 Z' ),    // What: RV Body. Why: The RV is a boxy cream camper. How: This draws its side, arched over the wheel.
	shaRecFun( '--vac-rvs-col', 'M 690 178 Q 692 152 720 150 H 734 Q 712 156 712 180 V 524 H 690 Z' ),                   // What: RV Corner Shade. Why: The back corner turns away from the light. How: This shades it.
	shaRecFun( '--vac-rvo-col', 'M 690 330 H 1000 V 352 H 690 Z' ),                                                      // What: RV Orange Stripe. Why: It's an old camper with old stripes. How: This runs an orange band along it.
	shaRecFun( '--vac-rvn-col', 'M 690 358 H 1000 V 372 H 690 Z' ),                                                      // What: RV Brown Stripe. Why: It's an old camper with old stripes. How: This runs a brown band below the orange.
	shaRecFun( '--vac-rvs-col', 'M 742 206 H 886 V 302 H 742 Z' ),                                                       // What: RV Window Frame. Why: The camper has a side window. How: This draws its frame.
	shaRecFun( '--vac-gla-col', 'M 750 214 H 878 V 294 H 750 Z' ),                                                       // What: RV Window Glass. Why: It's dim inside. How: This fills the frame.
	shaRecFun( '--vac-rvb-col', 'M 750 214 H 786 Q 780 258 756 294 H 750 Z M 878 214 H 842 Q 848 258 872 294 H 878 Z' ), // What: RV Curtains. Why: The camper is lived in. How: This hangs a pair in the window.
	shaRecFun( '--vac-tai-col', 'M 694 400 H 708 V 442 H 694 Z' ),                                                       // What: RV Tail Light. Why: The camper faces away. How: This draws its red light at the back corner.
	shaRecFun( '--vac-iro-col', 'M 676 510 H 752 V 528 H 676 Z' ),                                                       // What: RV Bumper. Why: The camper has a steel bumper. How: This draws it across the back corner.
	shaRecFun( '--vac-rus-col', 'M 720 480 q 12 -14 26 -2 q 4 22 -8 32 h -18 Z M 900 500 q 20 -10 30 24 h -34 Z' ),      // What: RV Rust. Why: The camper has seen better days. How: This patches it with rust.
	shaRecFun( '--vac-sno-col', 'M 684 176 Q 690 138 730 136 Q 800 126 870 138 Q 940 128 1000 136 V 160 Q 940 168 880 156 Q 820 166 770 156 Q 730 168 712 162 Q 700 184 684 176 Z' ) // What: RV Roof Snow. Why: It snowed on the camper overnight. How: This lays a drift along its roof.


];

// #endregion Street Shapes



// #region Guest Shapes

const GUE_SHA_ARR : ShaRecTyp[] = [ // What: Guest Shapes Array. Why: A guest stands in the street in a bathrobe. How: These draw them facing the house, around a point between their feet, all but their two arms.


	elpRecFun( '--vac-ros-col', 4, 2, 92, 13 ), // What: Guest Shadow. Why: The guest stands on the road. How: This darkens it at their feet.

	shaRecFun( '--vac-ski-col', 'M -46 -160 L -42 -56 H -14 L -6 -160 Z M 6 -160 L 14 -56 H 42 L 46 -160 Z' ), // What: Guest Legs. Why: It's no weather for bare legs. How: This draws both.
	shaRecFun( '--vac-dar-col', 'M -43 -66 H -13 L -12 -10 H -43 Z M 13 -66 H 43 L 43 -10 H 12 Z' ),           // What: Guest Socks. Why: Black socks finish the outfit. How: This pulls one up each shin.
	shaRecFun( '--vac-hat-col', 'M -60 2 Q -60 -16 -42 -18 H -12 V 2 Z M 12 2 V -18 H 42 Q 60 -16 60 2 Z' ),   // What: Guest Shoes. Why: The shoes are just slipped on. How: This draws both, toes out.

	shaRecFun( '--vac-rob-col', 'M -50 -302 C -64 -244 -60 -204 -64 -140 Q 0 -120 64 -140 C 60 -204 64 -244 50 -302 Q 26 -320 0 -318 Q -26 -320 -50 -302 Z' ),                  // What: Guest Robe. Why: The bathrobe is short and white. How: This draws it from the shoulders to above the knee.
	shaRecFun( '--vac-sks-col', 'M -15 -338 H 15 V -310 L 4 -222 L -15 -310 Z' ),                                                                                               // What: Guest Chest. Why: The robe hangs open at the neck. How: This shows the neck and a wedge of chest.
	shaRecFun( '--vac-trm-col', 'M -24 -316 L -13 -318 L 7 -224 L 2 -206 Z M 24 -316 L 13 -318 L 3 -232 L 2 -206 Z' ),                                                          // What: Guest Lapels. Why: The robe is trimmed in blue. How: This runs a band down each side of the opening.
	shaRecFun( '--vac-rod-col', 'M 1 -190 H 5 L 9 -130 H 4 Z' ), // What: Guest Robe Fold. Why: The robe overlaps in front. How: This draws the edge below the belt.
	shaRecFun( '--vac-rod-col', 'M -62 -216 Q 0 -202 62 -216 V -200 Q 0 -186 -62 -200 Z M -4 -202 L 12 -202 L 22 -164 L 12 -162 Z M -2 -202 L 4 -200 L -8 -166 L -18 -170 Z' ), // What: Guest Belt. Why: The robe is tied, barely. How: This wraps the belt and hangs its ends.

	elpRecFun( '--vac-ski-col', 0, -354, 30, 34 ),                                                                         // What: Guest Head. Why: The guest faces the house. How: This draws the face.
	shaRecFun( '--vac-stu-col', 'M -30 -352 Q -28 -319 0 -319 Q 28 -319 30 -352 Q 20 -338 0 -340 Q -20 -338 -30 -352 Z' ), // What: Guest Stubble. Why: It's been a few days. How: This shades the jaw.
	elpRecFun( '--vac-dar-col', -11, -358, 3, 4 ),                                                                         // What: Guest Left Eye. Why: The guest looks at the window. How: This dots it.
	elpRecFun( '--vac-dar-col', 11, -358, 3, 4 ),                                                                          // What: Guest Right Eye. Why: The guest looks at the window. How: This dots it.
	elpRecFun( '--vac-nos-col', 0, -349, 6, 6 ),                                                                           // What: Guest Nose. Why: It's cold out. How: This reddens it.
	shaRecFun( '--vac-dar-col', 'M -15 -340 Q 0 -336 15 -340 Q 11 -322 0 -322 Q -11 -322 -15 -340 Z' ),                    // What: Guest Grin. Why: The guest is having a great morning. How: This opens a wide smile.
	shaRecFun( '--vac-sno-col', 'M -12 -339 Q 0 -336 12 -339 L 10 -333 Q 0 -331 -10 -333 Z' ),                             // What: Guest Teeth. Why: The grin shows teeth. How: This draws the top row.

	shaRecFun( '--vac-hat-col', 'M -35 -366 C -38 -404 -18 -412 0 -412 C 18 -412 38 -404 35 -366 Q 0 -380 -35 -366 Z M -38 -372 L -25 -368 Q -24 -342 -35 -326 Q -48 -332 -46 -352 Z M 38 -372 L 25 -368 Q 24 -342 35 -326 Q 48 -332 46 -352 Z' ), // What: Guest Hat. Why: The one warm thing on is a hunting hat. How: This draws its crown and two loose ear flaps.
	shaRecFun( '--vac-hal-col', 'M -38 -362 Q 0 -382 38 -362 L 35 -380 Q 0 -398 -35 -380 Z' ) // What: Guest Hat Brim. Why: The hat's front flap is turned up. How: This draws it paler across the brow.


];

const HOS_ARM_ARR : ShaRecTyp[] = [ // What: Hose Arm Array. Why: One hand steadies the hose. How: These draw the lowered arm, painted over the hose so the hand grips it.


	shaRecFun( '--vac-rob-col', 'M -48 -302 C -76 -292 -92 -244 -98 -200 L -66 -192 C -62 -222 -54 -246 -44 -262 Z' ), // What: Hose Sleeve. Why: The robe has long sleeves. How: This draws it down to the wrist.
	shaRecFun( '--vac-rod-col', 'M -99 -206 L -65 -198 L -66 -188 L -100 -196 Z' ),                                    // What: Hose Cuff. Why: The sleeve ends in a cuff. How: This shades its edge.
	elpRecFun( '--vac-ski-col', -82, -182, 15, 14 )                                                                    // What: Hose Hand. Why: The hand wraps the hose. How: This draws it.


];

const DRI_ARM_ARR : ShaRecTyp[] = [ // What: Drink Arm Array. Why: The other hand holds a morning drink. How: These draw the raised arm, the can, and the hand around it.


	shaRecFun( '--vac-rob-col', 'M 40 -304 C 66 -302 88 -274 108 -240 Q 100 -222 88 -220 C 68 -234 50 -250 42 -264 Z' ), // What: Upper Drink Sleeve. Why: The robe has long sleeves. How: This draws it from the shoulder to the elbow.
	shaRecFun( '--vac-rob-col', 'M 82 -226 L 108 -238 L 116 -282 L 90 -286 Z' ),                                         // What: Lower Drink Sleeve. Why: The arm is bent. How: This draws the sleeve from the elbow up to the wrist.
	shaRecFun( '--vac-rod-col', 'M 89 -292 L 118 -288 L 116 -278 L 88 -282 Z' ),                                         // What: Drink Cuff. Why: The sleeve ends in a cuff. How: This shades its edge.
	shaRecFun( '--vac-can-col', 'M 92 -342 Q 104 -346 116 -342 V -296 H 92 Z' ),                                         // What: Drink Can. Why: It's never too early. How: This draws a steel can.
	shaRecFun( '--vac-tai-col', 'M 92 -332 H 116 V -316 H 92 Z' ),                                                       // What: Drink Can Label. Why: The can has a red band. How: This wraps it.
	elpRecFun( '--vac-ski-col', 104, -300, 15, 13 )                                                                      // What: Drink Hand. Why: The hand holds the can. How: This draws it.


];

// #endregion Guest Shapes



// #region Window Shapes

const FRA_SHA_ARR : ShaRecTyp[] = [ // What: Frame Shapes Array. Why: The street is seen from inside the house. How: These draw the window's frame, its sill, and its curtains over the view.


	shaRecFun( '--vac-tri-col', 'M 30 10 H 970 V 700 H 30 Z M 78 56 V 652 H 922 V 56 Z' ),     // What: Window Casing. Why: The window has a painted frame. How: This draws it as a ring, its inner edge running the other way so the view shows through.
	shaRecFun( '--vac-trs-col', 'M 70 48 H 930 V 660 H 70 Z M 78 56 V 652 H 922 V 56 Z' ),     // What: Window Casing Edge. Why: The frame steps in toward the glass. How: This shades a thin ring around the view.
	shaRecFun( '--vac-tri-col', 'M 262 56 H 274 V 652 H 262 Z M 726 56 H 738 V 652 H 726 Z' ), // What: Window Mullions. Why: A picture window has a narrow pane at each side. How: This draws the bars between them.
	shaRecFun( '--vac-tri-col', 'M 2 694 H 998 V 720 H 2 Z' ),                                 // What: Window Sill. Why: The frame sits on a deep sill. How: This draws its front edge.
	shaRecFun( '--vac-trs-col', 'M 36 720 H 964 V 738 H 36 Z' ),                               // What: Window Apron. Why: The sill shades the trim below it. How: This draws that trim.

	...[ ( xcoNum : number ) => xcoNum, ( xcoNum : number ) => 1000 - xcoNum ].flatMap( ( sidXcoFun ) => [ // What: Curtain Pair. Why: The window has matching curtains. How: This draws the left one, then its mirror image.


		shaRecFun( '--vac-cur-col', `M ${ sidXcoFun( 6 ) } -8 H ${ sidXcoFun( 206 ) } C ${ sidXcoFun( 196 ) } 160 ${ sidXcoFun( 166 ) } 320 ${ sidXcoFun( 92 ) } 420 C ${ sidXcoFun( 112 ) } 520 ${ sidXcoFun( 118 ) } 600 ${ sidXcoFun( 116 ) } 692 H ${ sidXcoFun( 6 ) } Z` ), // What: Curtain. Why: A red curtain is tied back at each side. How: This sweeps it in to its tie and lets it fall to the sill.
		shaRecFun( '--vac-cus-col', `M ${ sidXcoFun( 56 ) } -8 H ${ sidXcoFun( 78 ) } C ${ sidXcoFun( 78 ) } 180 ${ sidXcoFun( 66 ) } 320 ${ sidXcoFun( 48 ) } 414 H ${ sidXcoFun( 40 ) } C ${ sidXcoFun( 52 ) } 300 ${ sidXcoFun( 58 ) } 160 ${ sidXcoFun( 56 ) } -8 Z M ${ sidXcoFun( 128 ) } -8 H ${ sidXcoFun( 152 ) } C ${ sidXcoFun( 146 ) } 180 ${ sidXcoFun( 112 ) } 330 ${ sidXcoFun( 70 ) } 414 H ${ sidXcoFun( 62 ) } C ${ sidXcoFun( 98 ) } 320 ${ sidXcoFun( 126 ) } 180 ${ sidXcoFun( 128 ) } -8 Z M ${ sidXcoFun( 44 ) } 436 H ${ sidXcoFun( 54 ) } Q ${ sidXcoFun( 60 ) } 560 ${ sidXcoFun( 56 ) } 692 H ${ sidXcoFun( 38 ) } Q ${ sidXcoFun( 46 ) } 560 ${ sidXcoFun( 44 ) } 436 Z M ${ sidXcoFun( 74 ) } 436 H ${ sidXcoFun( 82 ) } Q ${ sidXcoFun( 92 ) } 560 ${ sidXcoFun( 92 ) } 692 H ${ sidXcoFun( 76 ) } Q ${ sidXcoFun( 80 ) } 560 ${ sidXcoFun( 74 ) } 436 Z` ), // What: Curtain Folds. Why: The curtain hangs in folds. How: This shades two above the tie and two below it.
		shaRecFun( '--vac-gol-col', `M ${ sidXcoFun( 4 ) } 412 Q ${ sidXcoFun( 60 ) } 432 ${ sidXcoFun( 98 ) } 412 L ${ sidXcoFun( 100 ) } 428 Q ${ sidXcoFun( 60 ) } 450 ${ sidXcoFun( 4 ) } 430 Z` )                                                                           // What: Curtain Tie. Why: A gold tie holds the curtain back. How: This wraps it at the waist.


	] ),

	shaRecFun( '--vac-gol-col', 'M -14 -18 H 1014 V -6 H -14 Z' ), // What: Curtain Rod. Why: The curtains hang from a brass rod. How: This draws it across the top.
	elpRecFun( '--vac-gol-col', -16, -12, 12, 12 ),                // What: Left Rod Finial. Why: The rod ends in a knob. How: This draws the left one.
	elpRecFun( '--vac-gol-col', 1016, -12, 12, 12 )                // What: Right Rod Finial. Why: The rod ends in a knob. How: This draws the right one.


];

const BUL_COL_ARR = [ '--vac-bur-col', '--vac-bug-col', '--vac-buy-col', '--vac-bub-col', '--vac-buo-col' ]; // What: Bulb Color Array. Why: The lights are big, old-fashioned, and every color. How: The string repeats these five tokens in order.

const BUL_REC_ARR : BulRecTyp[] = [ // What: Bulb Records Array. Why: The lights run up one side of the window, across its top, and down the other. How: This places them evenly along the string, then gives each the next color.


	...Array.from( Array( 10 ).keys(), ( stoIndNum ) => ( { xcoNum : 4 + stoIndNum % 2 * 10, ycoNum : 664 - stoIndNum * 70 } ) ), // What: Left Bulb Spots. Why: The string climbs the left side. How: This steps up it, a little side to side.
	...Array.from( Array( 15 ).keys(), ( stoIndNum ) => ( { xcoNum : 45 + stoIndNum * 65, ycoNum : -4 + stoIndNum % 2 * 14 } ) ), // What: Top Bulb Spots. Why: The string crosses the top. How: This steps along it, a little up and down.
	...Array.from( Array( 10 ).keys(), ( stoIndNum ) => ( { xcoNum : 996 - stoIndNum % 2 * 10, ycoNum : 34 + stoIndNum * 70 } ) ) // What: Right Bulb Spots. Why: The string comes down the right side. How: This steps down it, a little side to side.


].map( ( bulSpoObj, bulIndNum ) => ( { colStr : BUL_COL_ARR[ bulIndNum % BUL_COL_ARR.length ], ...bulSpoObj } ) );

const COR_PAT_STR = BUL_REC_ARR.map( ( bulRecObj, bulIndNum ) => bulIndNum === 0 ? `M ${ bulRecObj.xcoNum } ${ bulRecObj.ycoNum }` : `Q ${ ( bulRecObj.xcoNum + BUL_REC_ARR[ bulIndNum - 1 ].xcoNum ) / 2 } ${ ( bulRecObj.ycoNum + BUL_REC_ARR[ bulIndNum - 1 ].ycoNum ) / 2 + 12 } ${ bulRecObj.xcoNum } ${ bulRecObj.ycoNum }` ).join( ' ' ); // What: Cord Path String. Why: The lights are strung on one cord. How: This joins their sockets in order, sagging a little between each two.

// #endregion Window Shapes

// #endregion Helpers



// #region Exports

export { type BulRecTyp, BUL_REC_ARR, COR_PAT_STR, DRA_SHA_ARR, DRI_ARM_ARR, FRA_SHA_ARR, GUE_SHA_ARR, HOS_ARM_ARR, RVE_SHA_ARR, STR_SHA_ARR }; // What: Named Exports. Why: The card's component renders each piece. How: This exports the view's shapes, the window's, and the string of lights.

// #endregion Exports


