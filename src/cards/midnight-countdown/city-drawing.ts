


// #region Imports

import { burRecFun } from '../../ui/shape-record.ts'; // What: Burst Record Function. Why: The ball shines once it lands. How: This draws a ring of rays as a shape record.
import { elpRecFun } from '../../ui/shape-record.ts'; // What: Ellipse Record Function. Why: The ball and the bulbs are round. How: This draws an ellipse as a shape record.
import { shaRecFun } from '../../ui/shape-record.ts'; // What: Shape Record Function. Why: Every piece is painted from flat shapes. How: This pairs a color token with a path.


import type { ShaRecTyp } from '../../ui/shape-record.ts'; // What: Shape Record Type. Why: Each piece is a list of shapes. How: This types them.

// #endregion Imports



/**
 * city-drawing.ts = City Drawing
 *
 * @summary
 * The Midnight Countdown card's city, as SVG path data: two rows of
 * buildings with lit windows, a tower with a pole on its roof, the
 * glittering ball that slides down it, the guests watching from the
 * rooftop, and the countdown clock. Each piece is a list of flat shapes,
 * painted in order, each with its own color token, and the pieces that
 * repeat, such as a building's windows, are worked out from a few numbers.
 * Every number is a coordinate in its drawing's own box, which scales with
 * the SVG, so none sits on the design scale.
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

type BuiRowTyp = [ lefXcoNum : number, topYcoNum : number, widValNum : number ]; // What: Building Row Type. Why: A row of buildings reads as a short table. How: This names a building's left edge, its roof, and its width.

// #endregion Types



// #region Constants

const FAR_BUI_ARR : BuiRowTyp[] = [ [ 0, 150, 90 ], [ 90, 90, 70 ], [ 160, 180, 80 ], [ 240, 60, 76 ], [ 316, 140, 94 ], [ 410, 100, 60 ], [ 470, 170, 90 ], [ 560, 40, 70 ], [ 630, 130, 80 ], [ 710, 80, 74 ], [ 784, 160, 86 ], [ 870, 50, 66 ], [ 936, 140, 94 ], [ 1030, 90, 70 ], [ 1100, 170, 90 ], [ 1190, 70, 80 ], [ 1270, 150, 80 ], [ 1350, 30, 70 ], [ 1420, 120, 90 ], [ 1510, 80, 90 ] ]; // What: Far Building Array. Why: The city goes on into the distance. How: These are the taller, hazier buildings at the back.
const NEA_BUI_ARR : BuiRowTyp[] = [ [ 0, 250, 120 ], [ 120, 200, 90 ], [ 210, 280, 130 ], [ 340, 220, 100 ], [ 440, 270, 110 ], [ 550, 210, 86 ], [ 636, 290, 134 ], [ 770, 230, 96 ], [ 866, 270, 124 ], [ 990, 190, 90 ], [ 1080, 260, 130 ], [ 1210, 220, 90 ], [ 1300, 280, 110 ], [ 1410, 200, 90 ], [ 1500, 250, 100 ] ];                                                                          // What: Near Building Array. Why: The nearer rooftops stand in front. How: These are the shorter, darker buildings.

// #endregion Constants



// #region Helpers

const rowRecFun = ( colStr : string, buiRowArr : BuiRowTyp[] ) : ShaRecTyp => shaRecFun( colStr, buiRowArr.map( ( [ lefXcoNum, topYcoNum, widValNum ] ) => `M ${ lefXcoNum } 420 V ${ topYcoNum } H ${ lefXcoNum + widValNum } V 420 Z` ).join( ' ' ) ); // What: Row Record Function. Why: A row of buildings is one flat color. How: This joins their outlines into one path, down to the drawing's foot.

// #region facRecFun

/**
 * facRecFun = Facet Record Function
 *
 * @summary
 * One color's share of the ball's cut-glass facets, as one path. The ball
 * is seen as a globe cut into rows and columns, each facet drawn where its
 * corners fall on the side facing us, so the facets narrow toward the edge
 * the way they do on a real one. A facet's row and column decide which of
 * the four shares it belongs to, scattering the colors.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param colStr    - Color String: The color token it's painted in.
 * @param shaIndNum - Share Index Number: Which of the four shares to draw,
 *                    0 to 3.
 *
 * @returns The share's shape record.
 *
 * @example
 * ```ts
 * facRecFun('--mid-gla-col', 0) // => { colStr, patStr }
 * ```
 *
*/

const facRecFun = ( colStr : string, shaIndNum : number ) : ShaRecTyp => { // What: Facet Record Function. Why: The ball glitters in several colors. How: This walks the facets facing us and draws the ones in the given share.


	const corStrFun = ( rowValNum : number, colValNum : number ) : string => { // What: Corner String Function. Why: Each facet's corners sit on a globe. How: This turns a row and a column into a point on the ball, 38 units in radius around its middle at 150, 66.


		const latRadNum = ( rowValNum / 8 - 0.5 ) * Math.PI; // What: Latitude Radian Number. Why: The rows run from the ball's top to its bottom. How: This is the row's share of half a turn.
		const lonRadNum = ( colValNum / 8 - 0.5 ) * Math.PI; // What: Longitude Radian Number. Why: The columns run from its left edge to its right. How: This is the column's share of half a turn.



		return `${ ( 150 + 38 * Math.cos( latRadNum ) * Math.sin( lonRadNum ) ).toFixed( 1 ) } ${ ( 66 + 38 * Math.sin( latRadNum ) ).toFixed( 1 ) }`; // What: Corner Return. Why: A path reads its points as text. How: This writes the point's two coordinates.


	};



	const facStrArr = Array.from( Array( 64 ).keys() ).filter( ( facIndNum ) => ( Math.floor( facIndNum / 8 ) * 3 + facIndNum % 8 * 5 ) % 4 === shaIndNum ).map( ( facIndNum ) => { // What: Facet String Array. Why: The share is drawn as one path. How: This keeps the share's facets out of the 64 facing us and draws each as a four-sided piece with a thin gap around it.


		const colValNum = facIndNum % 8 + 0.08;               // What: Column Value Number. Why: The facet starts just past the gap. How: This is its left edge, in columns.
		const rowValNum = Math.floor( facIndNum / 8 ) + 0.08; // What: Row Value Number. Why: The facet starts just past the gap. How: This is its top edge, in rows.



		return `M ${ corStrFun( rowValNum, colValNum ) } L ${ corStrFun( rowValNum, colValNum + 0.84 ) } L ${ corStrFun( rowValNum + 0.84, colValNum + 0.84 ) } L ${ corStrFun( rowValNum + 0.84, colValNum ) } Z`; // What: Facet Return. Why: A facet has four corners. How: This joins them.


	} );



	return shaRecFun( colStr, facStrArr.join( ' ' ) ); // What: Facet Record Return. Why: The share is painted as one shape. How: This joins its facets and pairs them with the color.


};

// #endregion facRecFun



// #region gueRecFun

/**
 * gueRecFun = Guest Record Function
 *
 * @summary
 * A guest at the rooftop party, seen from behind as they watch the ball: a
 * coat, a neck, a head of hair, and a pointed hat with a pom-pom. Their
 * feet are hidden by the roof's edge, painted over them. Their raised arms
 * are drawn apart, by armRecFun, since they only go up at midnight.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param cenXcoNum - Center X-Coordinate Number: Their middle, across.
 * @param coaColStr - Coat Color String: The color token of their coat.
 * @param haiColStr - Hair Color String: The color token of their hair.
 * @param hatColStr - Hat Color String: The color token of their hat.
 * @param skiColStr - Skin Color String: The color token of their skin.
 *
 * @returns The guest's shape records, from back to front.
 *
 * @example
 * ```ts
 * gueRecFun(50, coaColStr, haiColStr, hatColStr, skiColStr) // => [ ... ]
 * ```
 *
*/

const gueRecFun = ( cenXcoNum : number, coaColStr : string, haiColStr : string, hatColStr : string, skiColStr : string ) : ShaRecTyp[] => [ // What: Guest Record Function. Why: The guests differ only in place and colors. How: This draws one around their own middle.


	shaRecFun( coaColStr, `M ${ cenXcoNum - 14 } 340 V 314 Q ${ cenXcoNum - 13 } 300 ${ cenXcoNum } 299 Q ${ cenXcoNum + 13 } 300 ${ cenXcoNum + 14 } 314 V 340 Z` ), // What: Coat. Why: It's a winter night. How: This draws round shoulders and a straight back.
	shaRecFun( skiColStr, `M ${ cenXcoNum - 4 } 288 H ${ cenXcoNum + 4 } V 302 H ${ cenXcoNum - 4 } Z` ),                  // What: Neck. Why: The head sits on something. How: This joins it to the coat.
	elpRecFun( haiColStr, cenXcoNum, 283, 10, 11 ),                                                                        // What: Hair. Why: The guest faces the ball, away from us. How: This draws the back of their head.
	shaRecFun( hatColStr, `M ${ cenXcoNum - 8 } 276 Q ${ cenXcoNum } 279 ${ cenXcoNum + 8 } 276 L ${ cenXcoNum } 252 Z` ), // What: Hat. Why: It's a party. How: This sets a cone on their head.
	elpRecFun( '--mid-whi-col', cenXcoNum, 252, 3.4, 3.4 )                                                                 // What: Pom-Pom. Why: A party hat has one. How: This caps the cone.


];

// #endregion gueRecFun



const armRecFun = ( cenXcoNum : number, coaColStr : string, skiColStr : string ) : ShaRecTyp[] => [ // What: Arm Record Function. Why: The guests throw their arms up at midnight. How: This draws both of a guest's raised sleeves, then a hand at the end of each.


	shaRecFun( coaColStr, `M ${ cenXcoNum - 13 } 316 L ${ cenXcoNum - 24 } 284 L ${ cenXcoNum - 17 } 281 L ${ cenXcoNum - 5 } 306 Z M ${ cenXcoNum + 13 } 316 L ${ cenXcoNum + 24 } 284 L ${ cenXcoNum + 17 } 281 L ${ cenXcoNum + 5 } 306 Z` ), // What: Sleeves. Why: Both arms go up. How: This draws one out to each side.
	elpRecFun( skiColStr, cenXcoNum - 21, 279, 4.4, 4.4 ), // What: Left Hand. Why: The sleeve ends in a hand. How: This caps the left one.
	elpRecFun( skiColStr, cenXcoNum + 21, 279, 4.4, 4.4 )  // What: Right Hand. Why: The sleeve ends in a hand. How: This caps the right one.


];



// #region winRecFun

/**
 * winRecFun = Window Record Function
 *
 * @summary
 * The lit windows of a row of buildings, as one path: each building holds
 * a grid of small windows inside its walls, and a fixed scatter lights some
 * of them, so the city looks lived in and draws the same on every visit.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param colStr    - Color String: The color token they're painted in.
 * @param buiRowArr - Building Row Array: The buildings to light.
 * @param litPerNum - Lit Percent Number: About what share of the windows are
 *                    lit, as a percent.
 *
 * @returns The windows' shape record.
 *
 * @example
 * ```ts
 * winRecFun('--mid-wif-col', FAR_BUI_ARR, 24) // => { colStr, patStr }
 * ```
 *
*/

const winRecFun = ( colStr : string, buiRowArr : BuiRowTyp[], litPerNum : number ) : ShaRecTyp => { // What: Window Record Function. Why: The city's lights are on. How: This lays a grid over each building and draws the windows its scatter lights.


	const winStrArr = buiRowArr.flatMap( ( [ lefXcoNum, topYcoNum, widValNum ], buiIndNum ) => { // What: Window String Array. Why: Every building has its own grid. How: This lists each building's lit windows.


		const couValNum = Math.floor( ( widValNum - 12 ) / 14 );                 // What: Count Value Number. Why: The windows fill the wall between its corners. How: This is how many fit across, 14 units apart.
		const insValNum = ( widValNum - couValNum * 14 + 7 ) / 2;                // What: Inset Value Number. Why: The grid sits in the building's middle. How: This is the wall left on each side.
		const rowCouNum = Math.max( 0, Math.floor( ( 290 - topYcoNum ) / 18 ) ); // What: Row Count Number. Why: The windows stop well above the drawing's foot, where the sign-off goes. How: This is how many rows fit, 18 units apart.



		return Array.from( Array( couValNum * rowCouNum ).keys() ).filter( ( winIndNum ) => ( winIndNum * winIndNum * 31 + winIndNum * 17 + buiIndNum * 53 ) % 101 < litPerNum ).map( ( winIndNum ) => `M ${ ( lefXcoNum + insValNum + winIndNum % couValNum * 14 ).toFixed( 1 ) } ${ topYcoNum + 12 + Math.floor( winIndNum / couValNum ) * 18 } h 7 v 9 h -7 Z` ); // What: Lit Window Return. Why: Only some windows are lit. How: This keeps the ones the scatter picks and draws each as a small upright rectangle.


	} );



	return shaRecFun( colStr, winStrArr.join( ' ' ) ); // What: Window Record Return. Why: The row's windows are painted as one shape. How: This joins them and pairs them with the color.


};

// #endregion winRecFun



const BAL_FAC_ARR : ShaRecTyp[] = [ // What: Ball Facet Array. Why: The ball is cut glass. How: These draw its dark globe and its facets in four colors.


	elpRecFun( '--mid-bad-col', 150, 66, 40, 40 ), // What: Globe. Why: The gaps between the facets are dark. How: This draws the ball under them.
	facRecFun( '--mid-gla-col', 0 ),               // What: Pale Facets. Why: Some facets catch the light. How: This draws the first share.
	facRecFun( '--mid-bab-col', 1 ),               // What: Blue Facets. Why: The glass is tinted. How: This draws the second share.
	facRecFun( '--mid-pin-col', 2 ),               // What: Pink Facets. Why: The glass is tinted. How: This draws the third share.
	facRecFun( '--mid-gol-col', 3 )                // What: Gold Facets. Why: The glass is tinted. How: This draws the last share.


];

const BAL_GLI_ARR : ShaRecTyp[] = [ // What: Ball Glint Array. Why: The ball twinkles as it turns the light. How: These are three four-pointed sparkles, each its own shape so each can twinkle by itself.


	shaRecFun( '--mid-whi-col', 'M 132 28 Q 134 44 150 46 Q 134 48 132 64 Q 130 48 114 46 Q 130 44 132 28 Z' ), // What: Upper Left Sparkle. Why: The light catches the ball's shoulder. How: This draws the largest one.
	shaRecFun( '--mid-whi-col', 'M 172 60 Q 173 71 184 72 Q 173 73 172 84 Q 171 73 160 72 Q 171 71 172 60 Z' ), // What: Right Sparkle. Why: The light catches its side. How: This draws a middling one.
	shaRecFun( '--mid-whi-col', 'M 142 78 Q 143 87 152 88 Q 143 89 142 98 Q 141 89 132 88 Q 141 87 142 78 Z' )  // What: Lower Sparkle. Why: The light catches its foot. How: This draws the smallest one.


];

const BAL_RAY_ARR : ShaRecTyp[] = [ burRecFun( '--mid-gol-col', 150, 66, 86 ) ]; // What: Ball Ray Array. Why: The ball lights up as it lands. How: This draws a ring of rays behind it.

const CLO_FAC_ARR : ShaRecTyp[] = [ // What: Clock Face Array. Why: A big lit clock counts down. How: These draw its legs, its rim, and its dark face.


	shaRecFun( '--mid-tos-col', 'M 52 170 H 66 V 900 H 52 Z M 134 170 H 148 V 900 H 134 Z' ), // What: Legs. Why: The clock stands on a roof behind the skyline. How: This runs two posts down out of sight.
	elpRecFun( '--mid-gol-col', 100, 100, 98, 98 ),                                           // What: Rim. Why: The bulbs are set in brass. How: This draws the clock's full round.
	elpRecFun( '--mid-tos-col', 100, 100, 92, 92 ),                                           // What: Bulb Channel. Why: The bulbs show up against the dark. How: This draws the ring they sit in.
	elpRecFun( '--mid-gol-col', 100, 100, 73, 73 ),                                           // What: Inner Rim. Why: The face has an edge. How: This draws it inside the bulbs.
	elpRecFun( '--mid-cel-col', 100, 100, 69, 69 )                                            // What: Face. Why: The number has to stand out. How: This draws the dark round it sits on.


];

const CLO_OFF_ARR : ShaRecTyp[] = Array.from( Array( 10 ).keys(), ( bulIndNum ) => elpRecFun( '--mid-buo-col', 100 + 82.5 * Math.sin( bulIndNum / 5 * Math.PI ), 100 - 82.5 * Math.cos( bulIndNum / 5 * Math.PI ), 7, 7 ) ); // What: Clock Off Array. Why: A bulb that has gone out still shows. How: This sets ten dark bulbs around the ring, clockwise from the top.
const CLO_ONB_ARR : ShaRecTyp[] = Array.from( Array( 10 ).keys(), ( bulIndNum ) => elpRecFun( '--mid-bul-col', 100 + 82.5 * Math.sin( bulIndNum / 5 * Math.PI ), 100 - 82.5 * Math.cos( bulIndNum / 5 * Math.PI ), 7, 7 ) ); // What: Clock On-Bulb Array. Why: One bulb goes out with each number. How: This sets ten lit bulbs over the dark ones, each its own shape.

const FAR_CIT_ARR : ShaRecTyp[] = [ rowRecFun( '--mid-far-col', FAR_BUI_ARR ), winRecFun( '--mid-wif-col', FAR_BUI_ARR, 24 ) ]; // What: Far City Array. Why: The city goes on into the distance. How: This draws the back row, then its windows.
const NEA_CIT_ARR : ShaRecTyp[] = [ rowRecFun( '--mid-nea-col', NEA_BUI_ARR ), winRecFun( '--mid-win-col', NEA_BUI_ARR, 48 ) ]; // What: Near City Array. Why: The nearer rooftops stand in front. How: This draws the front row, then its windows.

const GUE_ARM_ARR : ShaRecTyp[][] = [ // What: Guest Arm Array. Why: Each guest cheers. How: These are the four guests' raised arms, in the guests' order.


	armRecFun( 50, '--mid-pin-col', '--mid-ska-col' ),  // What: First Guest's Arms. Why: The guests cheer at midnight. How: This draws the far left guest's.
	armRecFun( 92, '--mid-tea-col', '--mid-skb-col' ),  // What: Second Guest's Arms. Why: The guests cheer at midnight. How: This draws the next one's.
	armRecFun( 208, '--mid-gol-col', '--mid-skc-col' ), // What: Third Guest's Arms. Why: The guests cheer at midnight. How: This draws the one right of the pole.
	armRecFun( 250, '--mid-bab-col', '--mid-ska-col' )  // What: Fourth Guest's Arms. Why: The guests cheer at midnight. How: This draws the far right guest's.


];

const GUE_BOD_ARR : ShaRecTyp[][] = [ // What: Guest Body Array. Why: Friends watch from the rooftop. How: These are the four guests, two on each side of the pole.


	gueRecFun( 50, '--mid-pin-col', '--mid-hab-col', '--mid-tea-col', '--mid-ska-col' ),  // What: First Guest. Why: Friends watch from the rooftop. How: This stands at the far left.
	gueRecFun( 92, '--mid-tea-col', '--mid-hak-col', '--mid-gol-col', '--mid-skb-col' ),  // What: Second Guest. Why: Friends watch from the rooftop. How: This stands left of the pole.
	gueRecFun( 208, '--mid-gol-col', '--mid-hak-col', '--mid-pin-col', '--mid-skc-col' ), // What: Third Guest. Why: Friends watch from the rooftop. How: This stands right of the pole.
	gueRecFun( 250, '--mid-bab-col', '--mid-hay-col', '--mid-pin-col', '--mid-ska-col' )  // What: Fourth Guest. Why: Friends watch from the rooftop. How: This stands at the far right.


];

const SIG_FRA_ARR : ShaRecTyp[] = [ // What: Sign Frame Array. Why: The rooftop sign names the year. How: These draw its brass frame, its dark board, and the four windows its digits roll in.


	shaRecFun( '--mid-gol-col', 'M 42 366 H 258 V 462 H 42 Z' ),                                                                                          // What: Frame. Why: The sign is framed in brass. How: This draws it across the tower's front.
	shaRecFun( '--mid-tos-col', 'M 48 372 H 252 V 456 H 48 Z' ),                                                                                          // What: Board. Why: The digit windows sit on something. How: This fills the frame.
	shaRecFun( '--mid-cel-col', 'M 56 380 H 100 V 448 H 56 Z M 104 380 H 148 V 448 H 104 Z M 152 380 H 196 V 448 H 152 Z M 200 380 H 244 V 448 H 200 Z' ) // What: Digit Windows. Why: Each digit rolls in its own. How: This cuts four of them side by side.


];

const STA_SHA_ARR : ShaRecTyp[] = Array.from( Array( 70 ).keys(), ( staIndNum ) => elpRecFun( '--mid-sta-col', staIndNum * 397 % 1600, staIndNum * 211 % 620 + 10, 1 + staIndNum % 3 * 0.5, 1 + staIndNum % 3 * 0.5 ) ); // What: Star Shapes Array. Why: It's a clear night. How: This scatters seventy small dots over the sky, in a fixed pattern.

const TOW_BAC_ARR : ShaRecTyp[] = [ // What: Tower Back Array. Why: The ball slides down a pole on the roof. How: These draw the pole, its finial, and the strings of lights, behind the guests.


	shaRecFun( '--mid-tos-col', 'M 150 34 Q 86 230 22 326 L 24 327 Q 89 231 151 36 Z M 150 34 Q 214 230 278 326 L 276 327 Q 211 231 149 36 Z' ), // What: Light Wires. Why: The lights hang from something. How: This runs a thin wire from the pole's top to each corner of the roof.
	...Array.from( Array( 14 ).keys(), ( bulIndNum ) => {                                                                                        // What: String Bulbs. Why: The roof is strung with lights. How: This sets seven bulbs along each wire, in three colors by turns.


		const shaValNum = ( Math.floor( bulIndNum / 2 ) + 1 ) / 8; // What: Share Value Number. Why: The bulbs are spread along the wire. How: This is how far down it the bulb hangs.
		const sidSigNum = bulIndNum % 2 === 0 ? -1 : 1;            // What: Side Sign Number. Why: The two wires mirror each other. How: This is -1 on the left and 1 on the right.



		return elpRecFun( [ '--mid-bul-col', '--mid-pin-col', '--mid-bab-col' ][ Math.floor( bulIndNum / 2 ) % 3 ], 150 + sidSigNum * ( 2 * ( 1 - shaValNum ) * shaValNum * 64 + shaValNum * shaValNum * 128 ), ( 1 - shaValNum ) * ( 1 - shaValNum ) * 34 + 2 * ( 1 - shaValNum ) * shaValNum * 230 + shaValNum * shaValNum * 326 + 4, 4, 4 ); // What: String Bulb Return. Why: Each bulb hangs just under the wire. How: This places it on the wire's curve, 4 units down.


	} ),
	shaRecFun( '--mid-pol-col', 'M 146 24 H 154 V 310 H 146 Z' ),     // What: Pole. Why: The ball slides down it. How: This stands it in the roof's middle.
	elpRecFun( '--mid-gol-col', 150, 18, 7, 7 ),                      // What: Finial. Why: The pole ends in brass. How: This caps it.
	shaRecFun( '--mid-tot-col', 'M 122 306 H 178 L 186 330 H 114 Z' ) // What: Landing. Why: The ball comes to rest on something. How: This draws the pole's stepped foot.


];

const TOW_FRO_ARR : ShaRecTyp[] = [ // What: Tower Front Array. Why: The party is on a tower's roof. How: These draw the tower and its roof's edge, in front of the guests' feet, down past the drawing's foot.


	shaRecFun( '--mid-tow-col', 'M 30 344 H 270 V 1200 H 30 Z' ),   // What: Wall. Why: The tower stands in front of the city. How: This draws its face.
	shaRecFun( '--mid-tos-col', 'M 270 344 H 284 V 1200 H 270 Z' ), // What: Side. Why: The tower has some depth. How: This draws a darker strip down its right.
	shaRecFun( '--mid-tot-col', 'M 18 324 H 288 V 346 H 18 Z' ),    // What: Roof Edge. Why: The guests stand behind a low wall. How: This draws it across the top, hiding their feet.
	shaRecFun( '--mid-win-col', Array.from( Array( 18 ).keys() ).filter( ( winIndNum ) => winIndNum * 5 % 7 < 4 ).map( ( winIndNum ) => `M ${ 50 + winIndNum % 6 * 36 } ${ 478 + Math.floor( winIndNum / 6 ) * 28 } h 20 v 18 h -20 Z` ).join( ' ' ) ) // What: Lit Windows. Why: People are still up. How: This lights about half of the three rows under the sign, leaving the tower's foot dark for the sign-off on an upright screen.


];

// #endregion Helpers



// #region Exports

export { BAL_FAC_ARR, BAL_GLI_ARR, BAL_RAY_ARR, CLO_FAC_ARR, CLO_OFF_ARR, CLO_ONB_ARR, FAR_CIT_ARR, GUE_ARM_ARR, GUE_BOD_ARR, NEA_CIT_ARR, SIG_FRA_ARR, STA_SHA_ARR, TOW_BAC_ARR, TOW_FRO_ARR }; // What: Named Exports. Why: The card paints each piece where it belongs and moves the ones that move. How: This exports the drawing's pieces.

// #endregion Exports


