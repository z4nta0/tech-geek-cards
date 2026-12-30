


// #region Imports

import { elpRecFun } from '../../ui/shape-record.ts'; // What: Ellipse Record Function. Why: Eyes, toes, and the clock's face are round. How: This draws an ellipse as a shape record.
import { shaRecFun } from '../../ui/shape-record.ts'; // What: Shape Record Function. Why: Every piece is painted from flat shapes. How: This pairs a color token with a path.


import type { ShaRecTyp } from '../../ui/shape-record.ts'; // What: Shape Record Type. Why: Each piece is a list of shapes. How: This types them.

// #endregion Imports



/**
 * owl-drawing.ts = Owl Drawing
 *
 * @summary
 * The Up Past Midnight card's living room, as SVG path data: an owl of the
 * site's own in a party hat, sitting up on a couch with a party horn in his
 * beak, a grandfather clock, and a window on the city at night. The owl
 * faces us and is drawn around a point between his feet, in separate pieces
 * so his head, eyes, lids, hat, and horn can each move. Each piece is a list
 * of flat shapes, painted in order, each with its own color token. Every
 * number is a coordinate in its drawing's own box, which scales with the
 * SVG, so none sits on the design scale.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

const cheRecFun = ( cenXcoNum : number, cenYcoNum : number ) : ShaRecTyp => shaRecFun( '--owl-fed-col', `M ${ cenXcoNum - 12 } ${ cenYcoNum } Q ${ cenXcoNum } ${ cenYcoNum + 14 } ${ cenXcoNum + 12 } ${ cenYcoNum } Q ${ cenXcoNum } ${ cenYcoNum + 7 } ${ cenXcoNum - 12 } ${ cenYcoNum } Z` );        // What: Chevron Record Function. Why: The owl's belly is patterned with small feathers. How: This draws one shallow crescent, pointing down, around a point.
const feaRecFun = ( colStr : string, cenXcoNum : number, cenYcoNum : number ) : ShaRecTyp => shaRecFun( colStr, `M ${ cenXcoNum } ${ cenYcoNum + 12 } Q ${ cenXcoNum + 8 } ${ cenYcoNum } ${ cenXcoNum } ${ cenYcoNum - 14 } Q ${ cenXcoNum - 8 } ${ cenYcoNum } ${ cenXcoNum } ${ cenYcoNum + 12 } Z` ); // What: Feather Record Function. Why: Feathers fly when the owl jumps. How: This draws one small leaf shape, upright, around a point.

// #region burRecFun

/**
 * burRecFun = Burst Record Function
 *
 * @summary
 * A firework's burst as a shape record: twelve tapered rays standing out
 * from a point, as one path, so the whole burst grows and fades together.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param colStr    - Color String: The color token it's painted in.
 * @param cenXcoNum - Center X-Coordinate Number: Its middle, across.
 * @param cenYcoNum - Center Y-Coordinate Number: Its middle, down.
 * @param radValNum - Radius Value Number: How far its rays reach.
 *
 * @returns The burst's shape record.
 *
 * @example
 * ```ts
 * burRecFun('--owl-fir-col', 80, 80, 40) // => { colStr, patStr }
 * ```
 *
*/

const burRecFun = ( colStr : string, cenXcoNum : number, cenYcoNum : number, radValNum : number ) : ShaRecTyp => { // What: Burst Record Function. Why: Each firework is a ring of rays. How: This draws each ray as a thin wedge from a third of the way out to its tip.


	const poiStrFun = ( angRadNum : number, disValNum : number ) => `${ ( cenXcoNum + disValNum * Math.cos( angRadNum ) ).toFixed( 1 ) } ${ ( cenYcoNum + disValNum * Math.sin( angRadNum ) ).toFixed( 1 ) }`; // What: Point String Function. Why: Every ray's corners sit around the burst's middle. How: This returns the point at an angle and a distance, as a path reads it.



	const rayStrArr = Array.from( Array( 12 ).keys(), ( rayIndNum ) => { // What: Ray String Array. Why: The burst is twelve rays. How: This draws each as a narrow wedge, its base a little to either side of its angle.


		const angRadNum = rayIndNum / 12 * Math.PI * 2; // What: Angle Radian Number. Why: The rays spread evenly around the middle. How: This is the ray's share of a full turn.



		return `M ${ poiStrFun( angRadNum - 0.09, radValNum * 0.35 ) } L ${ poiStrFun( angRadNum, radValNum ) } L ${ poiStrFun( angRadNum + 0.09, radValNum * 0.35 ) } Z`; // What: Ray Return. Why: A ray tapers to a point. How: This joins its base's two corners to its tip.


	} );



	return shaRecFun( colStr, rayStrArr.join( ' ' ) ); // What: Burst Record Return. Why: The burst is painted as one shape. How: This joins the rays into one path and pairs it with the color.


};

// #endregion burRecFun



const BEL_CHE_ARR : ShaRecTyp[] = [ // What: Belly Chevron Array. Why: The owl's belly is patterned with small feathers. How: These are its rows of crescents, staggered.


	cheRecFun( -40, -240 ), // What: First Row Left Chevron. Why: The rows of small feathers are staggered. How: This sets one in the first row, left of his middle.
	cheRecFun( 0, -244 ),   // What: First Row Middle Chevron. Why: The rows of small feathers are staggered. How: This sets one in the first row, down his middle.
	cheRecFun( 40, -240 ),  // What: First Row Right Chevron. Why: The rows of small feathers are staggered. How: This sets one in the first row, right of his middle.
	cheRecFun( -22, -205 ), // What: Second Row Left Chevron. Why: The rows of small feathers are staggered. How: This sets one in the second row, left of his middle.
	cheRecFun( 22, -205 ),  // What: Second Row Right Chevron. Why: The rows of small feathers are staggered. How: This sets one in the second row, right of his middle.
	cheRecFun( -40, -170 ), // What: Third Row Left Chevron. Why: The rows of small feathers are staggered. How: This sets one in the third row, left of his middle.
	cheRecFun( 0, -168 ),   // What: Third Row Middle Chevron. Why: The rows of small feathers are staggered. How: This sets one in the third row, down his middle.
	cheRecFun( 40, -170 ),  // What: Third Row Right Chevron. Why: The rows of small feathers are staggered. How: This sets one in the third row, right of his middle.
	cheRecFun( -22, -135 ), // What: Fourth Row Left Chevron. Why: The rows of small feathers are staggered. How: This sets one in the fourth row, left of his middle.
	cheRecFun( 22, -135 )   // What: Fourth Row Right Chevron. Why: The rows of small feathers are staggered. How: This sets one in the fourth row, right of his middle.


];

const BLO_CUR_ARR : ShaRecTyp[] = [ // What: Blower Curl Array. Why: The party horn waits rolled up. How: These draw its coil at the mouthpiece's end.


	elpRecFun( '--owl-blo-col', 56, -346, 16, 16 ), // What: Curl Outer. Why: The coil is the horn's paper rolled up. How: This draws its outside.
	elpRecFun( '--owl-whi-col', 56, -346, 10, 10 ), // What: Curl Stripe. Why: The paper is striped. How: This draws the white turn inside it.
	elpRecFun( '--owl-blo-col', 57, -345, 5, 5 )    // What: Curl Core. Why: The roll goes all the way in. How: This draws its middle.


];

const BLO_MOU_ARR : ShaRecTyp[] = [ shaRecFun( '--owl-gol-col', 'M 4 -352 H 44 V -340 H 4 Z' ) ]; // What: Blower Mouthpiece Array. Why: The owl holds the horn in his beak. How: This draws the short tube from his beak to the curl.

const BLO_STR_ARR : ShaRecTyp[] = [ // What: Blower Strip Array. Why: At midnight the horn unrolls. How: These draw the flaring paper strip, striped near each end, around the year printed in its middle.


	shaRecFun( '--owl-blo-col', 'M 42 -353 L 248 -380 Q 266 -346 248 -312 L 42 -339 Z' ), // What: Strip. Why: The horn flares toward its tip. How: This draws it from the mouthpiece out, its tip rounded.
	shaRecFun( '--owl-whi-col', 'M 76 -357 L 84 -358 L 84 -334 L 76 -335 Z' ),            // What: Near Stripe. Why: The paper is striped. How: This draws a band near the mouthpiece.
	shaRecFun( '--owl-whi-col', 'M 222 -375 L 230 -376 L 230 -316 L 222 -317 Z' )         // What: Far Stripe. Why: The paper is striped. How: This draws a band near the tip.


];

const BUR_SHA_ARR : ShaRecTyp[] = [ // What: Burst Shapes Array. Why: Fireworks go off over the city at midnight. How: These are the bursts, each its own shape so each can go off by itself.


	burRecFun( '--owl-fir-col', 78, 70, 44 ),   // What: Pink Burst. Why: The fireworks come in many colors. How: This draws one high on the left.
	burRecFun( '--owl-fiy-col', 214, 58, 50 ),  // What: Gold Burst. Why: The fireworks come in many colors. How: This draws one high on the right.
	burRecFun( '--owl-fib-col', 150, 104, 36 ), // What: Blue Burst. Why: The fireworks come in many colors. How: This draws a small one in the middle.
	burRecFun( '--owl-fig-col', 246, 128, 32 ), // What: Green Burst. Why: The fireworks come in many colors. How: This draws a small one low on the right.
	burRecFun( '--owl-fiy-col', 60, 136, 30 )   // What: Low Gold Burst. Why: The fireworks come in many colors. How: This draws a small one low on the left.


];

const CLO_CAS_ARR : ShaRecTyp[] = [ // What: Clock Case Array. Why: A grandfather clock counts down to midnight. How: These draw its hood, case, base, and the dark glass the pendulum swings behind.


	shaRecFun( '--owl-woo-col', 'M 30 160 H 130 V 470 H 30 Z' ),                              // What: Case. Why: The pendulum hangs in a tall case. How: This draws it under the hood.
	shaRecFun( '--owl-woo-col', 'M 14 172 V 44 Q 80 -12 146 44 V 172 Z' ),                    // What: Hood. Why: The clock's face sits in a domed hood. How: This draws it over the case.
	shaRecFun( '--owl-wod-col', 'M 10 168 H 150 V 182 H 10 Z' ),                              // What: Hood Trim. Why: The hood overhangs the case. How: This draws the ledge under it.
	shaRecFun( '--owl-wod-col', 'M 20 466 H 140 V 512 H 20 Z' ),                              // What: Base. Why: The clock stands on a wider base. How: This draws it under the case.
	shaRecFun( '--owl-wod-col', 'M 24 512 H 42 V 520 H 24 Z M 118 512 H 136 V 520 H 118 Z' ), // What: Feet. Why: The base stands on two feet. How: This draws both.
	shaRecFun( '--owl-gla-col', 'M 44 214 H 116 V 436 H 44 Z' ),                              // What: Glass. Why: The pendulum is seen through a window in the case. How: This draws the dark glass.
	elpRecFun( '--owl-gol-col', 80, 95, 56, 56 ),                                             // What: Face Rim. Why: The face is ringed in brass. How: This draws the ring.
	elpRecFun( '--owl-cfa-col', 80, 95, 49, 49 ),                                             // What: Face. Why: The time has to read clearly. How: This draws the pale dial.
	...Array.from( Array( 12 ).keys(), ( houIndNum ) => elpRecFun( '--owl-ink-col', 80 + 41 * Math.sin( houIndNum / 6 * Math.PI ), 95 - 41 * Math.cos( houIndNum / 6 * Math.PI ), houIndNum === 0 ? 4.5 : 3, houIndNum === 0 ? 4.5 : 3 ) ) // What: Hour Marks. Why: The dial marks every hour, twelve a little bolder. How: This sets a dot at each hour's place around the dial.


];

const CLO_HOU_ARR : ShaRecTyp[] = [ shaRecFun( '--owl-ink-col', 'M 75 99 L 80 64 L 85 99 Z' ) ];   // What: Clock Hour Array. Why: The hour hand reads close to twelve. How: This draws the short, broad hand, pointing at twelve.
const CLO_MIN_ARR : ShaRecTyp[] = [ shaRecFun( '--owl-ink-col', 'M 77 101 L 80 52 L 83 101 Z' ) ]; // What: Clock Minute Array. Why: The minute hand counts down the last minutes. How: This draws the long, thin hand, pointing at twelve.

const CLO_PEN_ARR : ShaRecTyp[] = [ // What: Clock Pendulum Array. Why: The clock ticks on. How: These draw the rod and its bob, hanging from just above the glass.


	shaRecFun( '--owl-gol-col', 'M 78 190 H 82 V 388 H 78 Z' ), // What: Rod. Why: The bob hangs on a rod. How: This draws it down from its pivot.
	elpRecFun( '--owl-gol-col', 80, 398, 20, 20 )               // What: Bob. Why: The pendulum ends in a brass weight. How: This draws it at the rod's foot.


];

const COU_BAC_ARR : ShaRecTyp[] = [ // What: Couch Back Array. Why: The owl sits on a couch, which wraps around him. How: These draw the rug, the couch's back, and its back cushions, behind him.


	elpRecFun( '--owl-rug-col', 0, -2, 300, 30 ),                                                                // What: Rug. Why: The couch stands on a rug. How: This draws it wider than the couch.
	elpRecFun( '--owl-rul-col', 0, -3, 262, 22 ),                                                                // What: Rug Middle. Why: The rug has a border. How: This fills its paler middle.
	shaRecFun( '--owl-cod-col', 'M -228 -24 H -208 V 0 H -228 Z M 208 -24 H 228 V 0 H 208 Z' ),                  // What: Couch Legs. Why: The couch stands on short legs. How: This draws one at each end.
	shaRecFun( '--owl-cos-col', 'M -240 -100 V -300 Q -240 -340 -200 -340 H 200 Q 240 -340 240 -300 V -100 Z' ), // What: Couch Back. Why: The couch has a tall back. How: This draws it, its corners rounded.
	shaRecFun( '--owl-cou-col', 'M -218 -110 V -290 Q -218 -316 -192 -316 H -12 Q 0 -316 0 -302 V -110 Z' ),     // What: Near Back Cushion. Why: The back is padded. How: This draws the left cushion.
	shaRecFun( '--owl-cou-col', 'M 218 -110 V -290 Q 218 -316 192 -316 H 12 Q 0 -316 0 -302 V -110 Z' )          // What: Far Back Cushion. Why: The back is padded. How: This draws the right cushion.


];

const COU_FRO_ARR : ShaRecTyp[] = [ // What: Couch Front Array. Why: The owl sinks into the seat between the arms. How: These draw the seat cushions and the arms, in front of his body.


	shaRecFun( '--owl-cou-col', 'M -230 -22 V -96 Q -230 -122 -204 -122 H 204 Q 230 -122 230 -96 V -22 Z' ),                                                                                 // What: Seat. Why: The owl sits on the seat. How: This draws its cushions across the couch.
	shaRecFun( '--owl-cos-col', 'M -2 -120 H 2 V -24 H -2 Z' ), // What: Seat Seam. Why: The seat is two cushions. How: This draws the line between them.
	shaRecFun( '--owl-cou-col', 'M -266 -22 V -188 Q -266 -226 -233 -226 Q -200 -226 -200 -188 V -22 Z' ),                                                                                   // What: Near Arm. Why: The couch has arms. How: This draws the left one.
	shaRecFun( '--owl-cou-col', 'M 266 -22 V -188 Q 266 -226 233 -226 Q 200 -226 200 -188 V -22 Z' ),                                                                                        // What: Far Arm. Why: The couch has arms. How: This draws the right one.
	shaRecFun( '--owl-cos-col', 'M -266 -188 Q -266 -226 -233 -226 Q -200 -226 -200 -188 Q -233 -200 -266 -188 Z M 266 -188 Q 266 -226 233 -226 Q 200 -226 200 -188 Q 233 -200 266 -188 Z' ) // What: Arm Tops. Why: The arms are rolled at the top. How: This shades the top of each.


];

const FAC_FRO_ARR : ShaRecTyp[] = [ // What: Face Front Array. Why: The brows and beak sit over the eyes and lids. How: These draw them last on his face.


	shaRecFun( '--owl-fed-col', 'M -88 -440 Q -48 -474 -8 -446 L -11 -436 Q -48 -460 -85 -430 Z M 88 -440 Q 48 -474 8 -446 L 11 -436 Q 48 -460 85 -430 Z' ), // What: Brows. Why: The owl is cheerful, even half asleep. How: This arches one high over each eye.
	shaRecFun( '--owl-bea-col', 'M -14 -372 Q 0 -381 14 -372 L 0 -338 Z' )                                                                                   // What: Beak. Why: The owl has a small hooked beak. How: This draws it between his eyes.


];

const FEA_SHA_ARR : ShaRecTyp[] = [ // What: Feather Shapes Array. Why: Feathers fly when the owl jumps. How: These are four loose feathers around his middle, each its own shape so each can fly its own way.


	feaRecFun( '--owl-fea-col', -110, -260 ), // What: Near High Feather. Why: A feather flies off up and to the left. How: This sets it by his near wing.
	feaRecFun( '--owl-fed-col', 112, -280 ),  // What: Far High Feather. Why: A feather flies off up and to the right. How: This sets it by his far wing.
	feaRecFun( '--owl-fed-col', -120, -170 ), // What: Near Low Feather. Why: A feather flies off to the left. How: This sets it lower by his near wing.
	feaRecFun( '--owl-fea-col', 118, -160 )   // What: Far Low Feather. Why: A feather flies off to the right. How: This sets it lower by his far wing.


];

const HAT_SHA_ARR : ShaRecTyp[] = [ // What: Hat Shapes Array. Why: The owl is dressed for the party. How: These draw his cone of a party hat, its gold bands, and its pom-pom.


	shaRecFun( '--owl-hat-col', 'M -46 -462 L 46 -470 L 8 -600 Z' ),             // What: Cone. Why: A party hat is a cone. How: This draws it, a little crooked.
	shaRecFun( '--owl-gol-col', 'M -46 -462 L 46 -470 L 43 -480 L -42 -473 Z' ), // What: Brim Band. Why: The hat is trimmed in gold. How: This draws the band at its brim.
	shaRecFun( '--owl-gol-col', 'M -30 -503 L 35 -509 L 30 -525 L -23 -520 Z' ), // What: Middle Band. Why: The hat is striped. How: This draws a band across its middle.
	shaRecFun( '--owl-gol-col', 'M -12 -548 L 22 -551 L 19 -564 L -7 -561 Z' ),  // What: Top Band. Why: The hat is striped. How: This draws a band near its tip.
	elpRecFun( '--owl-gol-col', 8, -604, 15, 15 )                                // What: Pom-Pom. Why: The hat is topped with a pom-pom. How: This draws it at the tip.


];

const HEA_SHA_ARR : ShaRecTyp[] = [ // What: Head Shapes Array. Why: The owl's head nods as he drifts off. How: These draw his ear tufts, head, brow, face, eyes, beak, and cheeks.


	shaRecFun( '--owl-fed-col', 'M -112 -428 L -124 -506 L -60 -462 Z M 112 -428 L 124 -506 L 60 -462 Z' ), // What: Ear Tufts. Why: The owl's tufts stand up beside his hat. How: This draws both.
	elpRecFun( '--owl-fea-col', 0, -385, 122, 98 ),                                                         // What: Head. Why: An owl's head is broad. How: This draws it over his shoulders.
	elpRecFun( '--owl-fac-col', -46, -390, 56, 54 ),                                                        // What: Near Face Disc. Why: An owl's eyes sit in pale feathers. How: This draws the near disc.
	elpRecFun( '--owl-fac-col', 46, -390, 56, 54 ),                                                         // What: Far Face Disc. Why: An owl's eyes sit in pale feathers. How: This draws the far disc.
	elpRecFun( '--owl-blu-col', -86, -348, 15, 9 ),                                                         // What: Near Cheek. Why: The owl is a cheerful sort. How: This draws a rosy cheek.
	elpRecFun( '--owl-blu-col', 86, -348, 15, 9 ),                                                          // What: Far Cheek. Why: The owl is a cheerful sort. How: This draws a rosy cheek.
	elpRecFun( '--owl-whi-col', -46, -392, 38, 38 ),                                                        // What: Near Eye. Why: An owl's eyes are big and round. How: This draws the near one.
	elpRecFun( '--owl-whi-col', 46, -392, 38, 38 )                                                          // What: Far Eye. Why: An owl's eyes are big and round. How: This draws the far one.


];

const LID_SHA_ARR : ShaRecTyp[] = [ // What: Lid Shapes Array. Why: The owl's eyes grow heavy. How: These draw both lids as one band over the eyes, its lower edge lined, slid down over them to close them.


	shaRecFun( '--owl-lid-col', 'M -92 -512 H 92 V -428 H -92 Z' ), // What: Lid Band. Why: The lids come down together. How: This draws them above the eyes, open.
	shaRecFun( '--owl-fed-col', 'M -92 -432 H 92 V -426 H -92 Z' )  // What: Lid Line. Why: A lid's edge shows as a line. How: This draws it along the band's foot.


];

const OWL_BOD_ARR : ShaRecTyp[] = [ // What: Owl Body Array. Why: The owl sits deep in the couch. How: These draw his body, belly, and wings, the seat covering his lower half.


	elpRecFun( '--owl-fea-col', 0, -205, 128, 150 ),                                                            // What: Body. Why: The owl is round. How: This draws him from his neck to the seat.
	elpRecFun( '--owl-bel-col', 0, -178, 86, 108 ),                                                             // What: Belly. Why: His belly is paler. How: This draws it down his front.
	...BEL_CHE_ARR,                                                                                             // What: Belly Chevrons Spread. Why: The belly is patterned. How: This adds its rows of crescents.
	shaRecFun( '--owl-fed-col', 'M -110 -300 C -176 -250 -170 -140 -104 -84 C -80 -150 -82 -240 -110 -300 Z' ), // What: Near Wing. Why: An owl's wings fold at his sides. How: This draws the left one.
	shaRecFun( '--owl-fed-col', 'M 110 -300 C 176 -250 170 -140 104 -84 C 80 -150 82 -240 110 -300 Z' )         // What: Far Wing. Why: An owl's wings fold at his sides. How: This draws the right one.


];

const OWL_TOE_ARR : ShaRecTyp[] = [ // What: Owl Toe Array. Why: The owl's toes grip the seat's front edge. How: These draw three on each foot.


	elpRecFun( '--owl-bea-col', -56, -120, 10, 8 ), // What: Near Outer Toe. Why: Each foot has three toes. How: This rounds one over the seat's edge.
	elpRecFun( '--owl-bea-col', -38, -116, 10, 8 ), // What: Near Middle Toe. Why: Each foot has three toes. How: This rounds one over the seat's edge.
	elpRecFun( '--owl-bea-col', -20, -120, 10, 8 ), // What: Near Inner Toe. Why: Each foot has three toes. How: This rounds one over the seat's edge.
	elpRecFun( '--owl-bea-col', 20, -120, 10, 8 ),  // What: Far Inner Toe. Why: Each foot has three toes. How: This rounds one over the seat's edge.
	elpRecFun( '--owl-bea-col', 38, -116, 10, 8 ),  // What: Far Middle Toe. Why: Each foot has three toes. How: This rounds one over the seat's edge.
	elpRecFun( '--owl-bea-col', 56, -120, 10, 8 )   // What: Far Outer Toe. Why: Each foot has three toes. How: This rounds one over the seat's edge.


];

const PUP_SHA_ARR : ShaRecTyp[] = [ // What: Pupil Shapes Array. Why: The owl's eyes dart when he wakes. How: These draw both pupils and their glints.


	elpRecFun( '--owl-ink-col', -42, -388, 18, 18 ), // What: Near Pupil. Why: The eyes look out at us. How: This draws the near one.
	elpRecFun( '--owl-ink-col', 42, -388, 18, 18 ),  // What: Far Pupil. Why: The eyes look out at us. How: This draws the far one.
	elpRecFun( '--owl-whi-col', -35, -396, 6, 6 ),   // What: Near Glint. Why: Bright eyes catch the light. How: This draws a spot on the near pupil.
	elpRecFun( '--owl-whi-col', 49, -396, 6, 6 )     // What: Far Glint. Why: Bright eyes catch the light. How: This draws a spot on the far pupil.


];

const WIN_FRA_ARR : ShaRecTyp[] = [ // What: Window Frame Array. Why: The window is framed in pale trim. How: These draw its sides, its cross bars, and its sill, over the view.


	shaRecFun( '--owl-tri-col', 'M 0 0 H 300 V 14 H 0 Z M 0 0 H 14 V 240 H 0 Z M 286 0 H 300 V 240 H 286 Z' ), // What: Frame. Why: The view is framed on three sides. How: This draws the top and both sides.
	shaRecFun( '--owl-tri-col', 'M 146 0 H 154 V 240 H 146 Z M 0 118 H 300 V 126 H 0 Z' ),                     // What: Cross Bars. Why: The window is four panes. How: This draws the bars between them.
	shaRecFun( '--owl-tri-col', 'M -12 236 H 312 V 256 H -12 Z' )                                              // What: Sill. Why: The window has a sill. How: This draws it wider than the frame.


];

const WIN_VIE_ARR : ShaRecTyp[] = [ // What: Window View Array. Why: The owl's window looks out on the city. How: These draw the stars, the buildings, and their lit windows, in front of the night sky.


	elpRecFun( '--owl-whi-col', 40, 34, 2, 2 ),      // What: High Left Star. Why: It's a clear night. How: This sets a small dot in the sky.
	elpRecFun( '--owl-whi-col', 118, 52, 2.5, 2.5 ), // What: Upper Left Star. Why: It's a clear night. How: This sets a small dot in the sky.
	elpRecFun( '--owl-whi-col', 182, 28, 2, 2 ),     // What: Top Star. Why: It's a clear night. How: This sets a small dot in the sky.
	elpRecFun( '--owl-whi-col', 264, 88, 2, 2 ),     // What: Low Right Star. Why: It's a clear night. How: This sets a small dot in the sky.
	elpRecFun( '--owl-whi-col', 98, 104, 1.5, 1.5 ), // What: Low Left Star. Why: It's a clear night. How: This sets a small dot in the sky.
	shaRecFun( '--owl-cit-col', 'M 14 236 V 170 H 46 V 150 H 78 V 182 H 104 V 132 H 128 V 116 H 142 V 132 H 160 V 176 H 196 V 146 H 230 V 162 H 254 V 124 H 286 V 236 Z' ), // What: Skyline. Why: The city waits for midnight too. How: This draws the row of buildings along the sill.
	shaRecFun( '--owl-liy-col', 'M 24 182 H 30 V 190 H 24 Z M 58 162 H 64 V 170 H 58 Z M 58 196 H 64 V 204 H 58 Z M 112 146 H 118 V 154 H 112 Z M 112 176 H 118 V 184 H 112 Z M 134 128 H 138 V 134 H 134 Z M 170 190 H 176 V 198 H 170 Z M 206 160 H 212 V 168 H 206 Z M 218 192 H 224 V 200 H 218 Z M 264 140 H 270 V 148 H 264 Z M 264 176 H 270 V 184 H 264 Z' ) // What: Lit Windows. Why: Everyone in town is up late. How: This draws a scatter of lit squares across the buildings.


];

// #endregion Helpers



// #region Exports

export { BLO_CUR_ARR, BLO_MOU_ARR, BLO_STR_ARR, BUR_SHA_ARR, CLO_CAS_ARR, CLO_HOU_ARR, CLO_MIN_ARR, CLO_PEN_ARR, COU_BAC_ARR, COU_FRO_ARR, FAC_FRO_ARR, FEA_SHA_ARR, HAT_SHA_ARR, HEA_SHA_ARR, LID_SHA_ARR, OWL_BOD_ARR, OWL_TOE_ARR, PUP_SHA_ARR, WIN_FRA_ARR, WIN_VIE_ARR }; // What: Named Exports. Why: The card paints its room from these. How: This exports every piece's shapes.

// #endregion Exports


