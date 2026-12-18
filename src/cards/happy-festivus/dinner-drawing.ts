


/**
 * dinner-drawing.ts = Dinner Drawing
 *
 * @summary
 * The Happy Festivus card's dining room, as SVG path data: the dinner table's
 * settings and dishes, with the sliced meatloaf at their middle, and the
 * room's window, doors, wall light, pictures, and aluminum pole. Each piece
 * is a list of flat shapes, painted in order, each with its own color token.
 * Every number is a coordinate in its drawing's own box, which scales with
 * the SVG, so none sits on the design scale.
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

type ShaRecTyp = { colStr : string, patStr : string };         // What: Shape Record Type. Why: Every piece is painted from flat shapes. How: This names a shape's color token and its path.
type DisIteTyp = { posStr : string, shaRecArr : ShaRecTyp[] }; // What: Dish Item Type. Why: Each dish sits at its own place on the table. How: This names its SVG transform and its shapes.

// #endregion Types



// #region Helpers

const shaRecFun = ( colStr : string, patStr : string ) : ShaRecTyp => ( { colStr, patStr } ); // What: Shape Record Function. Why: A shape reads as one short row. How: This pairs a color token with a path.

// #region elpRecFun

/**
 * elpRecFun = Ellipse Record Function
 *
 * @summary
 * An ellipse as a shape record, its outline two half arcs starting at its
 * left edge, so round pieces are painted the same way as any other path.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param colStr    - Color String: The color token it's painted in.
 * @param cenXcoNum - Center X-Coordinate Number: Its middle, across.
 * @param cenYcoNum - Center Y-Coordinate Number: Its middle, down.
 * @param radXcoNum - Radius X-Coordinate Number: Half its width.
 * @param radYcoNum - Radius Y-Coordinate Number: Half its height.
 *
 * @returns The ellipse's shape record.
 *
 * @example
 * ```ts
 * elpRecFun('--fes-pla-col', 0, 0, 10, 5) // => { colStr, patStr }
 * ```
 *
*/

const elpRecFun = ( colStr : string, cenXcoNum : number, cenYcoNum : number, radXcoNum : number, radYcoNum : number ) : ShaRecTyp => shaRecFun( colStr, `M ${ cenXcoNum - radXcoNum } ${ cenYcoNum } a ${ radXcoNum } ${ radYcoNum } 0 1 0 ${ radXcoNum * 2 } 0 a ${ radXcoNum } ${ radYcoNum } 0 1 0 ${ radXcoNum * -2 } 0 Z` ); // What: Ellipse Record Function. Why: Plates, bowls, and peas are all ellipses seen at an angle. How: This draws two half arcs and pairs them with the color.

// #endregion elpRecFun



// #region sliRecFun

/**
 * sliRecFun = Slice Record Function
 *
 * @summary
 * One slice of the meatloaf, leaning on the slice before it: its dark crust
 * behind, its cut face, a glaze of ketchup over its top, and a few specks.
 * Drawn left to right, each slice covers most of the one before, so only
 * the last shows its whole face.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param xcoNum - X-Coordinate Number: The slice's left edge.
 * @param ycoNum - Y-Coordinate Number: The slice's bottom edge.
 *
 * @returns The slice's shape records, in painting order.
 *
 * @example
 * ```ts
 * sliRecFun(0, 0) // => [ { colStr, patStr }, ... ]
 * ```
 *
*/

const sliRecFun = ( xcoNum : number, ycoNum : number ) : ShaRecTyp[] => [ // What: Slice Record Function. Why: Every slice of the meatloaf is the same shape in a new place. How: This returns its shapes moved to the given point.


	shaRecFun( '--fes-mec-col', `M ${ xcoNum - 14 } ${ ycoNum - 4 } q -14 -70 8 -96 q 34 -30 92 -20 q 44 8 46 52 q 2 44 -4 66 q -70 18 -142 -2 Z` ), // What: Slice Crust. Why: The loaf is browned outside. How: This shows past the face's left and top as a dark edge.
	shaRecFun( '--fes-met-col', `M ${ xcoNum } ${ ycoNum } q -12 -62 8 -86 q 34 -26 86 -16 q 40 8 42 48 q 2 40 -4 56 q -66 14 -132 -2 Z` ),          // What: Slice Face. Why: The cut side shows the meat. How: This paints it a lighter brown, rounded over the top.
	shaRecFun( '--fes-ket-col', `M ${ xcoNum - 12 } ${ ycoNum - 66 } q 0 -32 18 -44 q 42 -24 92 -12 q 42 10 42 56 q -6 12 -13 0 q -4 -22 -18 -26 q -9 18 -18 -2 q -30 -8 -48 -2 q -8 22 -18 4 q -14 4 -17 22 q -10 18 -20 4 Z` ), // What: Slice Glaze. Why: The meatloaf is topped with ketchup. How: This coats the slice's top and drips down its face.
	shaRecFun( '--fes-keh-col', `M ${ xcoNum + 14 } ${ ycoNum - 100 } q 34 -20 74 -12 q 6 5 -2 7 q -36 -4 -66 12 q -10 0 -6 -7 Z` ),                 // What: Slice Glaze Shine. Why: The glaze is wet. How: This paints a lighter streak along its top.
	elpRecFun( '--fes-mec-col', xcoNum + 34, ycoNum - 40, 6, 4 ),                                                                                    // What: Slice Speck Left. Why: Meatloaf has bits in it. How: This dots the face.
	elpRecFun( '--fes-let-col', xcoNum + 66, ycoNum - 22, 5, 3 ),                                                                                    // What: Slice Speck Middle. Why: Meatloaf has herbs in it. How: This dots the face with green.
	elpRecFun( '--fes-mec-col', xcoNum + 98, ycoNum - 44, 7, 4 ),                                                                                    // What: Slice Speck Right. Why: Meatloaf has bits in it. How: This dots the face.
	elpRecFun( '--fes-mel-col', xcoNum + 84, ycoNum - 60, 7, 4 )                                                                                     // What: Slice Speck Light. Why: Breadcrumbs show in the cut face. How: This dots it with a paler brown.


];

// #endregion sliRecFun



// #region Dish Shapes

const PLA_SHA_ARR : ShaRecTyp[] = [ // What: Plate Shapes Array. Why: Every place at the table is set the same way. How: These draw a plate, a floral napkin, a fork, and a knife around the middle of the plate.


	elpRecFun( '--fes-cls-col', 8, 12, 134, 52 ),                                           // What: Plate Shadow. Why: The plate rests on the cloth. How: This darkens the cloth just below it.
	shaRecFun( '--fes-ste-col', 'M -182 -30 h 4 l 1 20 h 5 v -20 h 4 v 20 h 5 l 1 -20 h 4 l 1 24 q 0 10 -9 13 l -4 42 q -5 5 -9 0 l 3 -42 q -8 -4 -7 -13 Z' ), // What: Fork. Why: A fork sits left of each plate. How: This draws its tines and handle.
	shaRecFun( '--fes-ste-col', 'M 160 -26 q 20 14 14 42 l 6 38 q -8 8 -12 0 l -8 -38 Z' ), // What: Knife. Why: A knife sits right of each plate. How: This draws its blade and handle.
	elpRecFun( '--fes-pls-col', 0, 3, 130, 49 ),                                            // What: Plate Edge. Why: The plate has a thickness. How: This shows a darker lip under its rim.
	elpRecFun( '--fes-pla-col', 0, 0, 130, 47 ),                                            // What: Plate. Why: The table is set with white china. How: This draws the plate seen at an angle.
	elpRecFun( '--fes-pls-col', 0, 1, 92, 32 ),                                             // What: Plate Well Edge. Why: The plate dips inside its rim. How: This draws the dip's shaded edge.
	elpRecFun( '--fes-whi-col', 0, 3, 89, 30 ),                                             // What: Plate Well. Why: The plate dips inside its rim. How: This fills the dip with white.
	shaRecFun( '--fes-nas-col', 'M -84 6 L -10 -26 L 88 -8 L 46 22 L -22 24 Z' ),           // What: Napkin Shadow Fold. Why: The napkin is folded. How: This shows its underside below its top fold.
	shaRecFun( '--fes-nap-col', 'M -84 2 L -8 -32 L 86 -14 L 36 12 L -26 18 Z' ),           // What: Napkin. Why: A folded napkin rests on each plate. How: This draws its top fold.
	elpRecFun( '--fes-pin-col', -14, -8, 16, 8 ),                                           // What: Napkin Flower Left. Why: The napkins are floral. How: This prints a pink bloom.
	elpRecFun( '--fes-pin-col', 34, -10, 19, 8 ),                                           // What: Napkin Flower Right. Why: The napkins are floral. How: This prints a pink bloom.
	elpRecFun( '--fes-pid-col', 35, -10, 8, 4 ),                                            // What: Napkin Flower Center. Why: A bloom has a darker middle. How: This dots it.
	shaRecFun( '--fes-lea-col', 'M -46 0 q 12 -14 26 -8 q -8 14 -26 8 Z M 2 0 q 12 -12 24 -2 q -10 12 -24 2 Z M 50 -14 q 12 -6 20 2 q -12 6 -20 -2 Z' ) // What: Napkin Leaves. Why: The napkins are floral. How: This prints three green leaves.


];

const GLA_SHA_ARR : ShaRecTyp[] = [ // What: Glass Shapes Array. Why: Every place has a wine glass. How: These draw one standing on its foot.


	elpRecFun( '--fes-cls-col', 8, 4, 32, 10 ),                                                        // What: Glass Shadow. Why: The glass stands on the cloth. How: This darkens the cloth at its foot.
	elpRecFun( '--fes-gls-col', 0, 0, 28, 8 ),                                                         // What: Glass Foot. Why: The glass has a round foot. How: This draws it seen at an angle.
	shaRecFun( '--fes-gls-col', 'M -3 0 L -2 -58 L 2 -58 L 3 0 Z' ),                                   // What: Glass Stem. Why: The bowl stands on a stem. How: This draws it.
	shaRecFun( '--fes-gla-col', 'M -27 -132 C -34 -88 -22 -56 0 -54 C 22 -56 34 -88 27 -132 Z' ),      // What: Glass Bowl. Why: The glass is empty and clear. How: This draws its bowl in a pale blue.
	elpRecFun( '--fes-gls-col', 0, -132, 27, 7 ),                                                      // What: Glass Rim. Why: The bowl is open on top. How: This draws its rim.
	elpRecFun( '--fes-gla-col', 0, -131, 23, 5 ),                                                      // What: Glass Mouth. Why: The bowl is open on top. How: This fills the rim, leaving a thin edge.
	shaRecFun( '--fes-whi-col', 'M -20 -122 C -24 -92 -18 -74 -10 -66 C -14 -84 -14 -102 -12 -122 Z' ) // What: Glass Shine. Why: Glass catches the light. How: This draws a highlight down its left side.


];

const PEA_SHA_ARR : ShaRecTyp[] = [ // What: Peas Shapes Array. Why: A bowl of peas sits on the table. How: These draw the bowl, then its peas.


	elpRecFun( '--fes-cls-col', 10, 44, 108, 32 ),                                         // What: Peas Shadow. Why: The bowl rests on the cloth. How: This darkens the cloth below it.
	shaRecFun( '--fes-pls-col', 'M -108 0 C -100 46 -56 62 0 62 C 56 62 100 46 108 0 Z' ), // What: Peas Bowl Side. Why: The bowl is deep. How: This draws its shaded outside.
	elpRecFun( '--fes-pla-col', 0, 0, 108, 34 ),                                           // What: Peas Bowl Rim. Why: The bowl is white china. How: This draws its rim.
	elpRecFun( '--fes-ped-col', 0, 2, 92, 26 ),                                            // What: Peas Bed. Why: The bowl is full. How: This fills it with a deep green.
	...[ [ -70, 2 ], [ -46, -10 ], [ -20, -14 ], [ 8, -15 ], [ 36, -12 ], [ 60, -6 ], [ 76, 4 ], [ -54, 6 ], [ -30, -2 ], [ -4, -4 ], [ 24, -3 ], [ 48, 4 ], [ -38, 13 ], [ -14, 9 ], [ 12, 10 ], [ 34, 14 ], [ -2, 20 ] ].map( ( [ peaXcoNum, peaYcoNum ] ) => elpRecFun( '--fes-pea-col', peaXcoNum, peaYcoNum, 12, 9 ) ) // What: Peas Spread. Why: The peas are heaped in the bowl. How: This paints a pea at each point.


];

const POT_SHA_ARR : ShaRecTyp[] = [ // What: Potatoes Shapes Array. Why: A bowl of mashed potatoes sits on the table. How: These draw the bowl, then the potatoes and their butter.


	elpRecFun( '--fes-cls-col', 10, 44, 108, 32 ), // What: Potatoes Shadow. Why: The bowl rests on the cloth. How: This darkens the cloth below it.
	shaRecFun( '--fes-pls-col', 'M -108 0 C -100 46 -56 62 0 62 C 56 62 100 46 108 0 Z' ),                                                                                              // What: Potatoes Bowl Side. Why: The bowl is deep. How: This draws its shaded outside.
	elpRecFun( '--fes-pla-col', 0, 0, 108, 34 ), // What: Potatoes Bowl Rim. Why: The bowl is white china. How: This draws its rim.
	shaRecFun( '--fes-pot-col', 'M -92 4 C -90 -22 -62 -20 -50 -32 C -34 -50 -8 -38 6 -44 C 30 -52 42 -30 60 -26 C 84 -22 92 -8 92 4 C 70 34 -70 34 -92 4 Z' ),                         // What: Potatoes Heap. Why: The bowl is piled high. How: This draws a lumpy mound.
	shaRecFun( '--fes-pod-col', 'M -60 -6 C -40 -22 -22 -8 -6 -18 C 6 -24 18 -14 30 -14 C 16 -4 2 -10 -10 -4 C -28 6 -42 -4 -60 -6 Z M 24 8 C 40 -4 56 2 72 -6 C 64 12 42 16 24 8 Z' ), // What: Potatoes Swirls. Why: The potatoes were spooned in. How: This shades two folds in the mound.
	shaRecFun( '--fes-but-col', 'M -12 -40 L 12 -46 L 24 -38 L 22 -30 L -2 -24 L -14 -32 Z' )                                                                                           // What: Butter. Why: A pat of butter melts on top. How: This draws it.


];

const GRA_SHA_ARR : ShaRecTyp[] = [ // What: Gravy Shapes Array. Why: A gravy boat sits on the table. How: These draw the boat and the gravy in it.


	elpRecFun( '--fes-cls-col', 6, 30, 74, 18 ),                                                           // What: Gravy Shadow. Why: The boat rests on the cloth. How: This darkens the cloth below it.
	shaRecFun( '--fes-pls-col', 'M -54 -34 C -100 -50 -104 8 -50 4 L -50 -5 C -86 -2 -84 -36 -54 -24 Z' ), // What: Gravy Handle. Why: The boat is lifted by its handle. How: This draws a loop on its left.
	elpRecFun( '--fes-pls-col', 0, 26, 40, 10 ),                                                           // What: Gravy Foot. Why: The boat stands on a foot. How: This draws it.
	shaRecFun( '--fes-pla-col', 'M -62 -30 C -60 8 -34 24 0 24 C 34 24 46 2 62 -22 C 72 -36 86 -44 94 -46 C 78 -54 60 -48 48 -42 C 10 -34 -40 -44 -62 -30 Z' ), // What: Gravy Boat. Why: The gravy is served in a china boat. How: This draws its body and spout.
	elpRecFun( '--fes-gra-col', -6, -30, 48, 9 )                                                           // What: Gravy. Why: The boat is full. How: This shows the gravy inside it.


];

const SHK_SHA_ARR : ShaRecTyp[] = [ // What: Shaker Shapes Array. Why: Salt and pepper stand on the table. How: These draw one shaker.


	elpRecFun( '--fes-cls-col', 5, 2, 20, 7 ),                                       // What: Shaker Shadow. Why: The shaker stands on the cloth. How: This darkens the cloth at its foot.
	shaRecFun( '--fes-gls-col', 'M -14 0 L -10 -50 L 10 -50 L 14 0 Q 0 7 -14 0 Z' ), // What: Shaker Body. Why: The shaker is cut glass. How: This draws it, wider at its foot.
	shaRecFun( '--fes-gla-col', 'M -8 -4 L -6 -46 L -1 -46 L -1 -2 Z' ),             // What: Shaker Shine. Why: Glass catches the light. How: This draws a paler strip.
	shaRecFun( '--fes-ste-col', 'M -11 -50 Q -11 -68 0 -68 Q 11 -68 11 -50 Z' )      // What: Shaker Cap. Why: The shaker has a steel cap. How: This draws its dome.


];

const LOA_SHA_ARR : ShaRecTyp[] = [ // What: Loaf Shapes Array. Why: The sliced meatloaf on its bed of lettuce is the dinner's centerpiece. How: These draw the platter, the lettuce, the uncut end, and the slices leaning off it.


	elpRecFun( '--fes-cls-col', 12, 22, 310, 112 ), // What: Platter Shadow. Why: The platter rests on the cloth. How: This darkens the cloth below it.
	elpRecFun( '--fes-pls-col', 0, 8, 302, 108 ),   // What: Platter Edge. Why: The platter has a thickness. How: This shows a darker lip under its rim.
	elpRecFun( '--fes-pla-col', 0, 0, 302, 106 ),   // What: Platter. Why: The meatloaf is served on white china. How: This draws the platter seen at an angle.
	elpRecFun( '--fes-pls-col', 0, 2, 262, 86 ),    // What: Platter Well. Why: The platter dips inside its rim. How: This shades the dip.

	shaRecFun( '--fes-led-col', 'M -262 4 C -290 -22 -250 -40 -232 -38 C -236 -66 -190 -72 -172 -60 C -160 -88 -112 -84 -100 -70 C -70 -92 -30 -88 -10 -74 C 20 -94 62 -88 80 -72 C 112 -88 150 -80 164 -62 C 196 -70 230 -56 232 -36 C 262 -36 284 -12 260 6 C 276 30 246 48 224 46 C 214 74 172 76 152 66 C 130 92 86 88 68 76 C 40 96 -4 94 -22 78 C -52 96 -92 90 -108 74 C -134 86 -178 78 -188 58 C -220 60 -260 44 -262 4 Z' ), // What: Lettuce Under Leaves. Why: The meatloaf sits on a bed of lettuce. How: This draws its ruffled outer edge in a deep green.
	shaRecFun( '--fes-let-col', 'M -246 6 C -262 -14 -232 -30 -214 -28 C -212 -50 -176 -56 -160 -46 C -120 -66 120 -66 154 -48 C 186 -54 212 -40 214 -26 C 240 -24 256 -8 240 8 C 248 26 224 38 206 36 C 190 58 160 60 142 52 C 124 74 86 72 70 62 C 40 78 0 78 -20 64 C -48 80 -86 74 -100 60 C -130 70 -166 62 -176 46 C -206 48 -240 34 -246 6 Z' ),                                                                                // What: Lettuce Top Leaves. Why: The lettuce is fresh and ruffled. How: This draws lighter leaves over the darker ones.
	shaRecFun( '--fes-lel-col', 'M -226 8 q 24 2 46 20 q -14 -24 -42 -28 Z M -140 50 q 20 -16 44 -14 q -22 -8 -48 8 Z M -24 62 q 10 -20 34 -26 q -28 0 -42 22 Z M 70 56 q 8 -18 30 -24 q -26 0 -38 20 Z M 148 46 q 12 -18 38 -22 q -30 -4 -46 18 Z M 224 8 q -20 -2 -38 10 q 12 -20 36 -18 Z' ), // What: Lettuce Veins. Why: Lettuce leaves have pale ribs. How: This draws a rib on each front leaf.

	shaRecFun( '--fes-mec-col', 'M -206 22 C -222 -40 -206 -84 -160 -94 C -110 -104 -66 -96 -40 -78 L -24 24 C -80 40 -160 38 -206 22 Z' ),         // What: Loaf End. Why: Part of the loaf is still whole. How: This draws its browned outside.
	shaRecFun( '--fes-ket-col', 'M -210 -24 C -210 -70 -190 -96 -156 -102 C -108 -112 -64 -104 -36 -84 L -34 -44 Q -46 -24 -56 -46 Q -70 -52 -78 -40 Q -90 -14 -100 -42 Q -118 -52 -130 -42 Q -138 -22 -150 -38 Q -164 -46 -174 -30 Q -190 -2 -210 -24 Z' ), // What: Loaf End Glaze. Why: The whole loaf is topped with ketchup. How: This coats its top and drips down its side.
	shaRecFun( '--fes-keh-col', 'M -190 -62 C -178 -84 -156 -92 -120 -94 Q -110 -90 -120 -86 C -150 -84 -170 -76 -182 -58 Q -192 -54 -190 -62 Z' ), // What: Loaf End Shine. Why: The glaze is wet. How: This paints a lighter streak along its top.

	...sliRecFun( -62, 28 ), // What: Slice One. Why: The loaf is sliced. How: This leans a slice on the uncut end.
	...sliRecFun( -14, 33 ), // What: Slice Two. Why: The loaf is sliced. How: This leans a slice on the one before.
	...sliRecFun( 34, 38 ),  // What: Slice Three. Why: The loaf is sliced. How: This leans a slice on the one before.
	...sliRecFun( 84, 43 )   // What: Slice Four. Why: The last slice shows its whole face. How: This leans it on the one before, in front of them all.


];

// #endregion Dish Shapes



// #region Dinner Layout

const DIS_ITE_ARR : DisIteTyp[] = [ // What: Dish Items Array. Why: The table is laid for a family dinner. How: Each row places one dish in the table's 1,600 by 520 box, from the back of the table to the front.


	{ posStr : 'translate( 470 88 ) scale( 0.72 )',   shaRecArr : PLA_SHA_ARR }, // What: Back Left Setting. Why: A place is laid at the back left. How: This draws it small, since it's farther away.
	{ posStr : 'translate( 800 70 ) scale( 0.72 )',   shaRecArr : PLA_SHA_ARR }, // What: Back Middle Setting. Why: A place is laid at the back middle. How: This draws it small, since it's farther away.
	{ posStr : 'translate( 1130 88 ) scale( 0.72 )',  shaRecArr : PLA_SHA_ARR }, // What: Back Right Setting. Why: A place is laid at the back right. How: This draws it small, since it's farther away.
	{ posStr : 'translate( 632 106 ) scale( 0.8 )',   shaRecArr : GLA_SHA_ARR }, // What: Back Left Glass. Why: The back left place has a glass. How: This stands it between the back settings.
	{ posStr : 'translate( 968 106 ) scale( 0.8 )',   shaRecArr : GLA_SHA_ARR }, // What: Back Right Glass. Why: The back middle place has a glass. How: This stands it between the back settings.
	{ posStr : 'translate( 1316 140 ) scale( 0.8 )',  shaRecArr : GLA_SHA_ARR }, // What: Far Right Glass. Why: The back right place has a glass. How: This stands it beside the setting.
	{ posStr : 'translate( 284 140 ) scale( 0.8 )',   shaRecArr : GLA_SHA_ARR }, // What: Far Left Glass. Why: The left place has a glass. How: This stands it beside the back left setting.
	{ posStr : 'translate( 830 176 ) scale( 0.95 )',  shaRecArr : GRA_SHA_ARR }, // What: Gravy Boat Placement. Why: The gravy is passed around. How: This stands it behind the meatloaf.
	{ posStr : 'translate( 590 206 )',                shaRecArr : PEA_SHA_ARR }, // What: Peas Placement. Why: The peas go with the meatloaf. How: This stands the bowl behind it, on the left.
	{ posStr : 'translate( 1030 202 )',               shaRecArr : POT_SHA_ARR }, // What: Potatoes Placement. Why: The potatoes go with the meatloaf. How: This stands the bowl behind it, on the right.
	{ posStr : 'translate( 220 236 ) scale( 0.95 )',  shaRecArr : PLA_SHA_ARR }, // What: Left Setting. Why: A place is laid at the left end. How: This draws it at the table's middle depth.
	{ posStr : 'translate( 1400 236 ) scale( 0.95 )', shaRecArr : PLA_SHA_ARR }, // What: Right Setting. Why: A place is laid at the right end. How: This draws it at the table's middle depth.
	{ posStr : 'translate( 1142 292 )',               shaRecArr : SHK_SHA_ARR }, // What: Salt Placement. Why: Salt is in reach. How: This stands one shaker right of the meatloaf.
	{ posStr : 'translate( 1182 300 )',               shaRecArr : SHK_SHA_ARR }, // What: Pepper Placement. Why: Pepper is in reach. How: This stands the other shaker beside the salt.
	{ posStr : 'translate( 800 366 )',                shaRecArr : LOA_SHA_ARR }, // What: Meatloaf Placement. Why: The meatloaf is the centerpiece. How: This sets its platter front and center.
	{ posStr : 'translate( 270 424 ) scale( 1.15 )',  shaRecArr : PLA_SHA_ARR }, // What: Front Left Setting. Why: A place is laid at the front left. How: This draws it large, since it's closest.
	{ posStr : 'translate( 1330 424 ) scale( 1.15 )', shaRecArr : PLA_SHA_ARR }  // What: Front Right Setting. Why: A place is laid at the front right. How: This draws it large, since it's closest.


];

// #endregion Dinner Layout



// #region Room Shapes

const WIN_SHA_ARR : ShaRecTyp[] = [ // What: Window Shapes Array. Why: It's a December evening outside the dining room. How: These draw the window, its sheer curtains, and its drapes in a 320 by 560 box.


	shaRecFun( '--fes-tri-col', 'M 36 24 H 284 V 560 H 36 Z' ),                                                                                        // What: Window Frame. Why: The window has a white frame. How: This draws it.
	shaRecFun( '--fes-nig-col', 'M 52 40 H 154 V 280 H 52 Z M 166 40 H 268 V 280 H 166 Z M 52 294 H 154 V 560 H 52 Z M 166 294 H 268 V 560 H 166 Z' ), // What: Window Panes. Why: It's dark out. How: This fills four panes with a night blue.
	shaRecFun( '--fes-cur-col', 'M 44 20 H 142 C 136 180 128 380 104 560 H 30 Z M 276 20 H 178 C 184 180 192 380 216 560 H 290 Z' ),                   // What: Sheer Curtains. Why: Pale curtains hang over the window. How: This draws one drawn back on each side.
	shaRecFun( '--fes-cus-col', 'M 66 20 H 74 C 74 200 68 400 60 560 H 50 C 60 380 66 200 66 20 Z M 98 20 H 108 C 106 200 98 400 84 560 H 74 C 90 380 98 200 98 20 Z M 212 20 H 222 C 222 200 230 380 246 560 H 236 C 222 400 214 200 212 20 Z M 246 20 H 254 C 254 200 260 380 270 560 H 260 C 252 400 246 200 246 20 Z' ), // What: Curtain Folds. Why: The curtains hang in folds. How: This shades two folds on each side.
	shaRecFun( '--fes-dra-col', 'M 0 8 H 58 C 52 200 44 400 40 560 H 0 Z M 320 8 H 262 C 268 200 276 400 280 560 H 320 Z' ),                           // What: Drapes. Why: Heavy drapes frame the window. How: This draws one down each side.
	shaRecFun( '--fes-drs-col', 'M 14 8 H 24 C 22 200 18 400 16 560 H 8 Z M 40 8 H 48 C 44 200 34 400 30 560 H 24 C 32 400 40 200 40 8 Z M 306 8 H 296 C 298 200 302 400 304 560 H 312 Z M 280 8 H 272 C 276 200 286 400 290 560 H 296 C 288 400 280 200 280 8 Z' ), // What: Drape Folds. Why: The drapes hang in folds. How: This shades two folds on each side.
	shaRecFun( '--fes-bra-col', 'M -8 2 H 328 V 12 H -8 Z' )                                                                                           // What: Curtain Rod. Why: The drapes hang from a brass rod. How: This draws it across the top.


];

const DOO_SHA_ARR : ShaRecTyp[] = [ // What: Door Shapes Array. Why: White glass doors close off the dining room. How: These draw the pair in a 420 by 620 box.


	shaRecFun( '--fes-tri-col', 'M 0 0 H 420 V 620 H 0 Z' ),    // What: Door Casing. Why: The doors sit in a white frame. How: This draws it.
	shaRecFun( '--fes-trs-col', 'M 20 20 H 400 V 620 H 20 Z' ), // What: Door Gap. Why: The doors sit inside their frame. How: This shades the edge between them.

	shaRecFun( '--fes-whi-col', 'M 26 26 H 207 V 620 H 26 Z M 213 26 H 394 V 620 H 213 Z' ), // What: Doors. Why: There are two of them. How: This draws both leaves.

	...[ 54, 120, 241, 307 ].flatMap( ( panXcoNum ) => [ 54, 168, 282, 396, 510 ].flatMap( ( panYcoNum ) => [ shaRecFun( '--fes-trs-col', `M ${ panXcoNum - 3 } ${ panYcoNum - 3 } h 65 v 106 h -65 Z` ), shaRecFun( '--fes-gld-col', `M ${ panXcoNum } ${ panYcoNum } h 59 v 100 h -59 Z` ) ] ) ), // What: Door Panes. Why: Each door is ten panes of glass, dark beyond. How: This draws a shaded edge and a pane at every row and column.

	...[ 54, 241 ].map( ( refXcoNum ) => shaRecFun( '--fes-glr-col', `M ${ refXcoNum + 8 } 154 L ${ refXcoNum + 46 } 54 h 13 v 14 L ${ refXcoNum + 24 } 154 Z` ) ), // What: Door Reflections. Why: The glass catches the wall light. How: This draws a slanted gleam in the top left pane of each door.

	elpRecFun( '--fes-bra-col', 198, 344, 8, 9 ), // What: Left Door Knob. Why: The doors have brass knobs. How: This draws the left one.
	elpRecFun( '--fes-bra-col', 222, 344, 8, 9 )  // What: Right Door Knob. Why: The doors have brass knobs. How: This draws the right one.


];

const SCO_SHA_ARR : ShaRecTyp[] = [ // What: Sconce Shapes Array. Why: A brass light warms the wall. How: These draw it in a 100 by 160 box.


	elpRecFun( '--fes-bra-col', 50, 116, 17, 22 ), // What: Sconce Plate. Why: The light is fixed to the wall. How: This draws its round brass plate.
	shaRecFun( '--fes-brs-col', 'M 46 116 C 30 150 8 134 20 92 H 27 C 20 124 34 132 44 110 Z M 54 116 C 70 150 92 134 80 92 H 73 C 80 124 66 132 56 110 Z' ), // What: Sconce Arms. Why: Two arms hold the lamps. How: This curls one up on each side.
	shaRecFun( '--fes-lam-col', 'M 10 92 L 4 50 Q 22 42 42 50 L 36 92 Z M 64 92 L 58 50 Q 78 42 96 50 L 90 92 Z' ),                                           // What: Sconce Shades. Why: The lamps glow through glass shades. How: This draws both, lit.
	shaRecFun( '--fes-whi-col', 'M 18 84 L 16 60 Q 23 56 30 60 L 28 84 Z M 72 84 L 70 60 Q 77 56 84 60 L 82 84 Z' )                                           // What: Sconce Bulbs. Why: The light is brightest at the bulb. How: This draws a white glow in each shade.


];

const PIC_SHA_ARR : ShaRecTyp[] = [ // What: Picture Shapes Array. Why: Two framed leaves hang on the wall. How: These draw them, one over the other, in a 120 by 290 box.


	shaRecFun( '--fes-brs-col', 'M 0 0 H 120 V 136 H 0 Z M 0 154 H 120 V 290 H 0 Z' ),                                                                              // What: Picture Frame Edges. Why: The frames are gilt wood. How: This draws their dark outer edges.
	shaRecFun( '--fes-bra-col', 'M 5 5 H 115 V 131 H 5 Z M 5 159 H 115 V 285 H 5 Z' ),                                                                              // What: Picture Frames. Why: The frames are gilt wood. How: This draws their gold faces.
	shaRecFun( '--fes-nig-col', 'M 14 14 H 106 V 122 H 14 Z M 14 168 H 106 V 276 H 14 Z' ),                                                                         // What: Picture Mats. Why: Each leaf is mounted on a dark mat. How: This fills the frames.
	shaRecFun( '--fes-pot-col', 'M 36 34 H 84 V 102 H 36 Z M 36 188 H 84 V 256 H 36 Z' ),                                                                           // What: Picture Papers. Why: Each leaf is pressed on cream paper. How: This draws the papers.
	shaRecFun( '--fes-mel-col', 'M 60 44 q 18 22 1 46 q -18 -24 -1 -46 Z M 60 90 l 2 8 l -3 0 Z M 58 200 q 20 18 4 44 q -20 -20 -4 -44 Z M 62 244 l 2 8 l -4 0 Z' ) // What: Pressed Leaves. Why: The pictures are of dried leaves. How: This draws one on each paper.


];

const STA_SHA_ARR : ShaRecTyp[] = [ // What: Stand Shapes Array. Why: The Festivus pole needs no decoration, only a stand. How: These draw its plain crossed foot in a 160 by 60 box.


	elpRecFun( '--fes-flr-col', 80, 44, 80, 15 ),                                               // What: Stand Shadow. Why: The stand rests on the floor. How: This darkens the floor below it.
	shaRecFun( '--fes-ald-col', 'M 62 26 L 8 44 L 12 52 L 80 38 L 148 52 L 152 44 L 98 26 Z' ), // What: Stand Feet. Why: The stand has a crossed metal foot. How: This draws its front feet, splayed.
	shaRecFun( '--fes-alu-col', 'M 62 22 L 8 40 L 10 46 L 80 32 L 150 46 L 152 40 L 98 22 Z' ), // What: Stand Feet Tops. Why: The metal catches the light from above. How: This paints the feet's upper faces paler.
	shaRecFun( '--fes-ald-col', 'M 62 0 H 98 V 28 Q 80 36 62 28 Z' ),                           // What: Stand Collar. Why: A collar holds the pole upright. How: This draws it.
	shaRecFun( '--fes-all-col', 'M 70 0 H 77 V 30 H 70 Z' )                                     // What: Stand Collar Shine. Why: The metal catches the light. How: This draws a bright line down it.


];

// #endregion Room Shapes

// #endregion Helpers



// #region Exports

export { DIS_ITE_ARR, DOO_SHA_ARR, PIC_SHA_ARR, SCO_SHA_ARR, type ShaRecTyp, STA_SHA_ARR, WIN_SHA_ARR }; // What: Named Exports. Why: The card's component renders each piece. How: This exports the table's layout, the room's shapes, and the shape type.

// #endregion Exports


