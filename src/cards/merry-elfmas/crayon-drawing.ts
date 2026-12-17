


/**
 * crayon-drawing.ts = Crayon Drawing
 *
 * @summary
 * The Merry Elfmas card's crayon drawing, as SVG path data: the scene of
 * Santa on his throne with a big elf leaning in to sniff him, the elf's face
 * that peeks up at the end, and the two speech bubbles. Every shape is
 * written as a rough outline of points, which the helpers here turn into a
 * slightly wobbly, smooth crayon line, the same wobble every time, and a
 * zigzag scribble that colors it in. Every number is a coordinate in its
 * drawing's own box, which scales with the SVG, so none sits on the design
 * scale.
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

type ParKinTyp = 'dot' | 'line' | 'shape'; // What: Part Kind Type. Why: A part is drawn one of three ways. How: A dot is filled with ink, a line is a bare stroke, and a shape is outlined and scribbled in.
type PoiValTyp = [ number, number ];        // What: Point Value Type. Why: Every shape is drawn through points. How: This names a point's coordinates across, then down.

type BubPatTyp = { bodStr : string, taiStr : string };                                              // What: Bubble Path Type. Why: A speech bubble is an oval body and a pointed tail. How: This names each one's path.
type ParRecTyp = { colStr : string | null, ideStr : string, kinStr : ParKinTyp, outStr : string, scrStr : string | null }; // What: Part Record Type. Why: The card draws each part's outline and colors it in. How: This names its fill color token, its ID, its kind, its outline's path, and its scribble's path.

// #endregion Types



// #region Helpers

// #region Drawing Tools

// #region seeRanFun

/**
 * seeRanFun = Seeded Random Function
 *
 * @summary
 * A random number source that gives the same numbers every time for the
 * same seed, so the drawing's wobble never changes between visits or
 * screenshots. It's the small, well-known mulberry32 generator.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param seeValNum - Seed Value Number: The number the sequence starts from.
 *
 * @returns A function that returns the sequence's next number, from 0 up to
 *          but not including 1.
 *
 * @example
 * ```ts
 * seeRanFun(42)() // => 0.601...
 * ```
 *
*/

const seeRanFun = ( seeValNum : number ) : ( () => number ) => { // What: Seeded Random Function. Why: The wobble has to be the same every time. How: This keeps a running state and scrambles it into the next number on each call.


	let staValNum = seeValNum; // What: State Value Number. Why: Each number comes from the one before. How: This holds the generator's state.



	return () => { // What: Next Number Return. Why: Each call gives the sequence's next number. How: This advances the state and mixes its bits into a fraction.


		staValNum = ( staValNum + 0x6D2B79F5 ) | 0; // What: State Step Assignment. Why: The state moves on by a fixed odd step. How: This adds mulberry32's constant, kept a 32-bit integer.


		let mixValNum = Math.imul( staValNum ^ ( staValNum >>> 15 ), 1 | staValNum ); // What: Mix Value Number. Why: The state's bits are scrambled into the output. How: This is mulberry32's first mixing step.


		mixValNum = ( mixValNum + Math.imul( mixValNum ^ ( mixValNum >>> 7 ), 61 | mixValNum ) ) ^ mixValNum; // What: Mix Step Assignment. Why: A second step spreads the bits further. How: This is mulberry32's second mixing step.



		return ( ( mixValNum ^ ( mixValNum >>> 14 ) ) >>> 0 ) / 4294967296; // What: Fraction Return. Why: The caller wants a number from 0 to 1. How: This folds the last bits in and divides by 2 to the 32nd power.


	};


};

// #endregion seeRanFun



const elpPoiFun = ( cenXcoNum : number, cenYcoNum : number, radXcoNum : number, radYcoNum : number ) : PoiValTyp[] => Array.from( Array( 12 ).keys(), ( poiIndNum ) : PoiValTyp => [ cenXcoNum + radXcoNum * Math.cos( poiIndNum * Math.PI / 6 ), cenYcoNum + radYcoNum * Math.sin( poiIndNum * Math.PI / 6 ) ] ); // What: Ellipse Points Function. Why: Heads, boots, and bubbles are ovals. How: This returns 12 points evenly around an oval of the given center and radii.
const rouValFun = ( valNum : number ) : number => Math.round( valNum * 10 ) / 10;                                                                                                                                                                          // What: Round Value Function. Why: The path data stays short. How: This rounds a coordinate to a tenth.
const seeStrFun = ( ideStr : string ) : number => Array.from( ideStr ).reduce( ( hasValNum, chaStr ) => Math.imul( hasValNum ^ chaStr.charCodeAt( 0 ), 16777619 ), 2166136261 );                                                                         // What: Seed String Function. Why: Each part wobbles its own way, the same every time. How: This hashes the part's ID into a seed with the FNV-1a hash.
const wobPoiFun = ( poiArr : PoiValTyp[], ranFun : () => number, ampValNum : number ) : PoiValTyp[] => poiArr.map( ( [ xcoNum, ycoNum ] ) : PoiValTyp => [ xcoNum + ( ranFun() - 0.5 ) * ampValNum, ycoNum + ( ranFun() - 0.5 ) * ampValNum ] );          // What: Wobble Points Function. Why: A crayon line never lands exactly where it was aimed. How: This nudges every point up to half the given amount either way.



// #region smoPatFun

/**
 * smoPatFun = Smooth Path Function
 *
 * @summary
 * A closed, smooth path through the points, in order, as a Catmull-Rom
 * spline turned into cubic Bézier curves, so a rough outline of a few
 * points reads as one hand-drawn line.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param poiArr - Point Array: The outline's points, in order around it.
 *
 * @returns The path's data, as an SVG path reads it.
 *
 * @example
 * ```ts
 * smoPatFun([[0, 0], [10, 0], [10, 10]]) // => 'M 0 0 C ... Z'
 * ```
 *
*/

const smoPatFun = ( poiArr : PoiValTyp[] ) : string => { // What: Smooth Path Function. Why: A crayon outline curves rather than turning sharp corners. How: This draws a Bézier curve between each pair of neighboring points.


	const poiAtrFun = ( poiIndNum : number ) : PoiValTyp => poiArr[ ( poiIndNum + poiArr.length ) % poiArr.length ]; // What: Point At-Index Function. Why: The path is closed, so the points wrap around. How: This returns the point at an index, wrapped to the outline's length.



	const segStrArr = poiArr.map( ( [ xcoNum, ycoNum ], poiIndNum ) => { // What: Segment String Array. Why: Each curve runs from one point to the next. How: This builds each curve's control points from the points on either side.


		const [ aftXcoNum, aftYcoNum ] = poiAtrFun( poiIndNum + 2 ); // What: After X-Coordinate Number. Why: The curve arrives at the next point heading toward the one after. How: This is that point's position across. // What: After Y-Coordinate Number. Why: The curve arrives at the next point heading toward the one after. How: This is that point's position down.
		const [ nexXcoNum, nexYcoNum ] = poiAtrFun( poiIndNum + 1 ); // What: Next X-Coordinate Number. Why: The curve ends at the next point. How: This is that point's position across. // What: Next Y-Coordinate Number. Why: The curve ends at the next point. How: This is that point's position down.
		const [ preXcoNum, preYcoNum ] = poiAtrFun( poiIndNum - 1 ); // What: Previous X-Coordinate Number. Why: The curve leaves its point heading away from the one before. How: This is that point's position across. // What: Previous Y-Coordinate Number. Why: The curve leaves its point heading away from the one before. How: This is that point's position down.



		return `C ${ rouValFun( xcoNum + ( nexXcoNum - preXcoNum ) / 6 ) } ${ rouValFun( ycoNum + ( nexYcoNum - preYcoNum ) / 6 ) } ${ rouValFun( nexXcoNum - ( aftXcoNum - xcoNum ) / 6 ) } ${ rouValFun( nexYcoNum - ( aftYcoNum - ycoNum ) / 6 ) } ${ rouValFun( nexXcoNum ) } ${ rouValFun( nexYcoNum ) }`; // What: Curve Return. Why: A Catmull-Rom spline's curve between two points has known Bézier controls. How: This places each a sixth of the neighbors' gap from its point.


	} );



	return `M ${ rouValFun( poiArr[ 0 ][ 0 ] ) } ${ rouValFun( poiArr[ 0 ][ 1 ] ) } ${ segStrArr.join( ' ' ) } Z`; // What: Path Return. Why: The outline starts at its first point and closes. How: This joins a move to the first point, every curve, and a close.


};

// #endregion smoPatFun



// #region scrPatFun

/**
 * scrPatFun = Scribble Path Function
 *
 * @summary
 * A zigzag scribble covering the outline's bounding box, the way a child
 * colors a shape in, back and forth along its longer side. The box takes in
 * every curve control point smoPatFun gives the outline, since its smooth
 * curve bulges past the points it runs through and a curve never leaves its
 * control points' hull. The card clips the scribble to the outline, so only
 * the part inside shows. Its turns land a few units short of or past each
 * edge, at slightly uneven steps, so it looks hand drawn.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param poiArr - Point Array: The outline's points.
 * @param ranFun - Random Function: The part's seeded random source.
 *
 * @returns The scribble's path data, as an SVG path reads it.
 *
 * @example
 * ```ts
 * scrPatFun(poiArr, ranFun) // => 'M 100 200 L 108 260 ...'
 * ```
 *
*/

const scrPatFun = ( poiArr : PoiValTyp[], ranFun : () => number ) : string => { // What: Scribble Path Function. Why: Each shape is colored in by scribbling. How: This zigzags across the bounding box of its curves, 7 units further along at each turn.


	const hulPoiArr = poiArr.flatMap( ( [ xcoNum, ycoNum ], poiIndNum ) => { // What: Hull Point Array. Why: The smooth outline can bulge past its points, but never past its curves' control points. How: This lists each point with the two control points smoPatFun sets on either side of it, a sixth of its neighbors' gap away.


		const [ nexXcoNum, nexYcoNum ] = poiArr[ ( poiIndNum + 1 ) % poiArr.length ];                 // What: Next X-Coordinate Number. Why: A point's control points follow the line between its neighbors. How: This is the next point's position across. // What: Next Y-Coordinate Number. Why: A point's control points follow the line between its neighbors. How: This is the next point's position down.
		const [ preXcoNum, preYcoNum ] = poiArr[ ( poiIndNum - 1 + poiArr.length ) % poiArr.length ]; // What: Previous X-Coordinate Number. Why: A point's control points follow the line between its neighbors. How: This is the previous point's position across, wrapped around the closed outline. // What: Previous Y-Coordinate Number. Why: A point's control points follow the line between its neighbors. How: This is the previous point's position down.

		const offXcoNum = ( nexXcoNum - preXcoNum ) / 6; // What: Offset X-Coordinate Number. Why: Each control point sits a sixth of the neighbors' gap from its point. How: This is that offset across.
		const offYcoNum = ( nexYcoNum - preYcoNum ) / 6; // What: Offset Y-Coordinate Number. Why: Each control point sits a sixth of the neighbors' gap from its point. How: This is that offset down.



		return [ [ xcoNum, ycoNum ], [ xcoNum + offXcoNum, ycoNum + offYcoNum ], [ xcoNum - offXcoNum, ycoNum - offYcoNum ] ]; // What: Hull Return. Why: The box has to take in the point and both its control points. How: This returns all three.


	} );


	const maxXcoNum = Math.max( ...hulPoiArr.map( ( poiValArr ) => poiValArr[ 0 ] ) ) + 6; // What: Maximum X-Coordinate Number. Why: The scribble covers the shape with a little to spare. How: This is the hull's right edge plus 6 units.
	const maxYcoNum = Math.max( ...hulPoiArr.map( ( poiValArr ) => poiValArr[ 1 ] ) ) + 6; // What: Maximum Y-Coordinate Number. Why: The scribble covers the shape with a little to spare. How: This is the hull's bottom edge plus 6 units.
	const minXcoNum = Math.min( ...hulPoiArr.map( ( poiValArr ) => poiValArr[ 0 ] ) ) - 6; // What: Minimum X-Coordinate Number. Why: The scribble covers the shape with a little to spare. How: This is the hull's left edge less 6 units.
	const minYcoNum = Math.min( ...hulPoiArr.map( ( poiValArr ) => poiValArr[ 1 ] ) ) - 6; // What: Minimum Y-Coordinate Number. Why: The scribble covers the shape with a little to spare. How: This is the hull's top edge less 6 units.


	const isaWidBoo = maxXcoNum - minXcoNum >= maxYcoNum - minYcoNum; // What: Is-A Wide Boolean. Why: The scribble runs along the shape's longer side. How: This is true when the shape is at least as wide as it's tall.


	const lonLenNum = isaWidBoo ? maxXcoNum - minXcoNum : maxYcoNum - minYcoNum; // What: Long Length Number. Why: The zigzag advances along the longer side. How: This is that side's length.
	const shoLenNum = isaWidBoo ? maxYcoNum - minYcoNum : maxXcoNum - minXcoNum; // What: Short Length Number. Why: Each stroke crosses the shorter side. How: This is that side's length.


	const poiStrArr = Array.from( Array( Math.ceil( lonLenNum / 7 ) + 1 ).keys(), ( turIndNum ) => { // What: Point String Array. Why: The zigzag bounces between the box's two long edges. How: This places each turn 7 units on from the last, on the opposite edge.


		const acrValNum = turIndNum % 2 === 0 ? ranFun() * 4 : shoLenNum - ranFun() * 4;   // What: Across Value Number. Why: The turns alternate between the two long edges, landing a little inside them. How: This is up to 4 units in from the near edge for even turns and the far edge for odd ones.
		const aloValNum = Math.min( lonLenNum, turIndNum * 7 + ( ranFun() - 0.5 ) * 3 ); // What: Along Value Number. Why: Each turn moves on along the longer side, a little unevenly. How: This is the turn's distance along it, nudged up to 1.5 units.


		const xcoNum = minXcoNum + ( isaWidBoo ? aloValNum : acrValNum ); // What: X-Coordinate Number. Why: The turn sits along the long side or across the short one. How: This is its position across, by the shape's direction.
		const ycoNum = minYcoNum + ( isaWidBoo ? acrValNum : aloValNum ); // What: Y-Coordinate Number. Why: The turn sits along the long side or across the short one. How: This is its position down, by the shape's direction.



		return `${ Math.round( xcoNum ) } ${ Math.round( ycoNum ) }`; // What: Point Return. Why: The path lists its turns. How: This writes the turn's coordinates, rounded to whole units.


	} );



	return `M ${ poiStrArr.join( ' L ' ) }`; // What: Path Return. Why: The scribble is one unbroken stroke. How: This joins the turns with straight lines.


};

// #endregion scrPatFun



// #region shaParFun

/**
 * shaParFun = Shape Part Function
 *
 * @summary
 * One colored shape of the drawing: its wobbly crayon outline and the
 * scribble that colors it in, both from the same rough points, wobbling the
 * same way every time for the same ID.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param ideStr - Identifier String: The part's name, which also seeds its
 *                 wobble.
 * @param colStr - Color String: The color token its scribble is drawn in.
 * @param poiArr - Point Array: The shape's rough outline, in order around
 *                 it.
 *
 * @returns The part's record.
 *
 * @example
 * ```ts
 * shaParFun('santa-body', '--elf-red-col', poiArr) // => { colStr, ... }
 * ```
 *
*/

const shaParFun = ( ideStr : string, colStr : string, poiArr : PoiValTyp[] ) : ParRecTyp => { // What: Shape Part Function. Why: Every colored shape is drawn the same way. How: This wobbles its points once and builds both its outline and its scribble from them.


	const ranFun = seeRanFun( seeStrFun( ideStr ) ); // What: Random Function. Why: The part wobbles the same way every time. How: This seeds a random source from its ID.
	const wobArr = wobPoiFun( poiArr, ranFun, 5 );    // What: Wobble Array. Why: The outline and scribble follow the same wobbled shape. How: This nudges the points up to 2.5 units once.



	return { colStr, ideStr, kinStr : 'shape', outStr : smoPatFun( wobArr ), scrStr : scrPatFun( wobArr, ranFun ) }; // What: Shape Part Return. Why: The card draws the outline and colors it in. How: This returns the part's color, its smooth outline, and its scribble.


};

// #endregion shaParFun



const dotParFun = ( ideStr : string, cenXcoNum : number, cenYcoNum : number, radXcoNum : number, radYcoNum : number ) : ParRecTyp => ( { colStr : null, ideStr, kinStr : 'dot', outStr : smoPatFun( wobPoiFun( elpPoiFun( cenXcoNum, cenYcoNum, radXcoNum, radYcoNum ), seeRanFun( seeStrFun( ideStr ) ), 1.5 ) ), scrStr : null } ); // What: Dot Part Function. Why: Eyes and pupils are small enough to fill solid. How: This returns an oval part, wobbling less than a shape, filled with ink and with no scribble.
const elpParFun = ( ideStr : string, colStr : string, cenXcoNum : number, cenYcoNum : number, radXcoNum : number, radYcoNum : number ) : ParRecTyp => shaParFun( ideStr, colStr, elpPoiFun( cenXcoNum, cenYcoNum, radXcoNum, radYcoNum ) );                                                        // What: Ellipse Part Function. Why: Many parts are ovals. How: This builds an oval's points and hands them to shaParFun.
const linParFun = ( ideStr : string, outStr : string ) : ParRecTyp => ( { colStr : null, ideStr, kinStr : 'line', outStr, scrStr : null } );                                                                                                                                                    // What: Line Part Function. Why: Some parts are lines alone, such as a closed eye. How: This returns a part with the given path and no fill.
const taiPatFun = ( ideStr : string, poiArr : PoiValTyp[] ) : string => `M ${ wobPoiFun( poiArr, seeRanFun( seeStrFun( ideStr ) ), 5 ).map( ( [ xcoNum, ycoNum ] ) => `${ Math.round( xcoNum ) } ${ Math.round( ycoNum ) }` ).join( ' L ' ) } Z`;                                                      // What: Tail Path Function. Why: A speech bubble's tail keeps its sharp point. How: This joins its wobbled points with straight lines and closes them.

// #endregion Drawing Tools



// #region Drawing Parts

/**
 * SAN_PAR_ARR = Santa Parts Array
 *
 * @summary
 * The first half of the scene, in an 800 by 760 box, one part per row in
 * the order a child would draw it: the floor, Santa's gold throne and red
 * cushion, then Santa himself, his coat, pants, boots, belt, sleeves,
 * mittens, head, beard, face, and floppy hat. Later rows draw over earlier
 * ones.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const SAN_PAR_ARR : ParRecTyp[] = [ // What: Santa Parts Array. Why: Santa and his throne draw themselves first. How: Each row is one part, in drawing order.


	linParFun( 'floor', 'M 20 714 Q 200 706 400 716 T 780 712' ), // What: Floor Line Part. Why: Santa and the elf stand on something. How: This draws a wavy line along the bottom.

	shaParFun( 'throne-back', '--elf-gol-col', [ [ 150, 630 ], [ 150, 330 ], [ 170, 282 ], [ 220, 256 ], [ 300, 246 ], [ 380, 256 ], [ 430, 282 ], [ 450, 330 ], [ 450, 630 ] ] ), // What: Throne Back Part. Why: Santa sits on a golden throne. How: This draws its tall, arched back.
	shaParFun( 'throne-leg-left', '--elf-bro-col', [ [ 152, 605 ], [ 185, 605 ], [ 183, 710 ], [ 154, 710 ] ] ),                                                                // What: Throne Leg Left Part. Why: The throne stands on legs. How: This draws its left leg.
	shaParFun( 'throne-leg-right', '--elf-bro-col', [ [ 415, 605 ], [ 448, 605 ], [ 446, 710 ], [ 417, 710 ] ] ),                                                               // What: Throne Leg Right Part. Why: The throne stands on legs. How: This draws its right leg.
	shaParFun( 'throne-cushion', '--elf-crm-col', [ [ 128, 545 ], [ 472, 545 ], [ 476, 605 ], [ 124, 605 ] ] ),                                                                 // What: Throne Cushion Part. Why: Santa sits on a deep red cushion. How: This draws it across the seat.
	shaParFun( 'throne-arm-left', '--elf-gol-col', [ [ 112, 470 ], [ 188, 468 ], [ 190, 545 ], [ 114, 545 ] ] ),                                                                // What: Throne Arm Left Part. Why: The throne has armrests. How: This draws its left one.
	shaParFun( 'throne-arm-right', '--elf-gol-col', [ [ 412, 468 ], [ 488, 470 ], [ 486, 545 ], [ 410, 545 ] ] ),                                                               // What: Throne Arm Right Part. Why: The throne has armrests. How: This draws its right one.

	elpParFun( 'santa-body', '--elf-red-col', 300, 490, 115, 120 ),                                             // What: Santa Body Part. Why: Santa's round belly fills the throne. How: This draws his red coat as an oval.
	shaParFun( 'santa-leg-left', '--elf-red-col', [ [ 212, 585 ], [ 278, 585 ], [ 276, 680 ], [ 214, 680 ] ] ),  // What: Santa Leg Left Part. Why: Santa's legs hang over the cushion. How: This draws his left pant leg.
	shaParFun( 'santa-leg-right', '--elf-red-col', [ [ 322, 585 ], [ 388, 585 ], [ 386, 680 ], [ 324, 680 ] ] ), // What: Santa Leg Right Part. Why: Santa's legs hang over the cushion. How: This draws his right pant leg.
	elpParFun( 'santa-boot-left', '--elf-ink-col', 240, 695, 48, 22 ),                                          // What: Santa Boot Left Part. Why: Santa wears black boots. How: This draws his left boot as an oval.
	elpParFun( 'santa-boot-right', '--elf-ink-col', 360, 695, 48, 22 ),                                         // What: Santa Boot Right Part. Why: Santa wears black boots. How: This draws his right boot as an oval.
	shaParFun( 'santa-trim', '--elf-whi-col', [ [ 290, 380 ], [ 310, 380 ], [ 310, 500 ], [ 290, 500 ] ] ),      // What: Santa Trim Part. Why: Santa's coat has white trim down its front. How: This draws the strip above his belt.
	shaParFun( 'santa-belt', '--elf-ink-col', [ [ 186, 500 ], [ 414, 500 ], [ 414, 532 ], [ 186, 532 ] ] ),      // What: Santa Belt Part. Why: Santa wears a black belt. How: This draws it across his belly.
	shaParFun( 'santa-buckle', '--elf-gol-col', [ [ 283, 494 ], [ 317, 494 ], [ 317, 538 ], [ 283, 538 ] ] ),    // What: Santa Buckle Part. Why: His belt has a gold buckle. How: This draws it in the belt's middle.
	elpParFun( 'santa-sleeve-left', '--elf-red-col', 192, 478, 32, 62 ),                                        // What: Santa Sleeve Left Part. Why: Santa's arms rest on the throne. How: This draws his left sleeve as an oval.
	elpParFun( 'santa-sleeve-right', '--elf-red-col', 408, 478, 32, 62 ),                                       // What: Santa Sleeve Right Part. Why: Santa's arms rest on the throne. How: This draws his right sleeve as an oval.
	elpParFun( 'santa-mitten-left', '--elf-ink-col', 192, 545, 22, 20 ),                                        // What: Santa Mitten Left Part. Why: Santa wears black mittens. How: This draws his left one.
	elpParFun( 'santa-mitten-right', '--elf-ink-col', 408, 545, 22, 20 ),                                       // What: Santa Mitten Right Part. Why: Santa wears black mittens. How: This draws his right one.
	elpParFun( 'santa-head', '--elf-ski-col', 300, 340, 55, 58 ),                                               // What: Santa Head Part. Why: Santa's face sits above his beard. How: This draws his head as an oval.

	shaParFun( 'santa-beard', '--elf-whi-col', [ [ 238, 335 ], [ 232, 380 ], [ 250, 420 ], [ 275, 450 ], [ 300, 462 ], [ 325, 450 ], [ 350, 420 ], [ 368, 380 ], [ 362, 335 ], [ 330, 360 ], [ 300, 368 ], [ 270, 360 ] ] ), // What: Santa Beard Part. Why: Santa has a big white beard. How: This draws it from cheek to cheek, down over his chest.
	shaParFun( 'santa-mustache', '--elf-whi-col', [ [ 268, 366 ], [ 300, 354 ], [ 332, 366 ], [ 316, 380 ], [ 300, 372 ], [ 284, 380 ] ] ),                                                                                     // What: Santa Mustache Part. Why: Santa has a white mustache. How: This draws it under his nose.

	elpParFun( 'santa-nose', '--elf-pin-col', 300, 350, 10, 9 ), // What: Santa Nose Part. Why: Santa has a rosy nose. How: This draws it as a small pink oval.
	dotParFun( 'santa-eye-left', 282, 328, 5, 5 ),               // What: Santa Eye Left Part. Why: Santa has dot eyes, as a child draws them. How: This draws his left eye as a filled dot.
	dotParFun( 'santa-eye-right', 318, 328, 5, 5 ),              // What: Santa Eye Right Part. Why: Santa has dot eyes, as a child draws them. How: This draws his right eye as a filled dot.

	shaParFun( 'santa-hat', '--elf-red-col', [ [ 244, 294 ], [ 356, 290 ], [ 345, 262 ], [ 310, 244 ], [ 268, 244 ], [ 232, 256 ], [ 210, 270 ], [ 228, 280 ] ] ), // What: Santa Hat Part. Why: Santa wears his red hat, flopping to the side. How: This draws it over his head, its tip falling left.
	shaParFun( 'santa-hat-brim', '--elf-whi-col', [ [ 238, 292 ], [ 362, 288 ], [ 364, 316 ], [ 236, 318 ] ] ),                                                     // What: Santa Hat Brim Part. Why: Santa's hat has a white brim. How: This draws it across his forehead.
	elpParFun( 'santa-hat-pom', '--elf-whi-col', 206, 272, 15, 15 )                                                                                                  // What: Santa Hat Pom Part. Why: Santa's hat ends in a white pom-pom. How: This draws it at the hat's tip.


];



/**
 * ELF_PAR_ARR = Elf Parts Array
 *
 * @summary
 * The second half of the scene, in the same 800 by 760 box, drawn after
 * Santa: the big elf leaning in on Santa's right to sniff him, his tights,
 * shoes, coat, belt, arms, head, hair, nose, closed eyes, and pointy green
 * hat, then the two wavy smell lines between Santa's face and the elf's
 * nose.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const ELF_PAR_ARR : ParRecTyp[] = [ // What: Elf Parts Array. Why: The elf draws himself after Santa. How: Each row is one part, in drawing order.


	shaParFun( 'elf-leg-left', '--elf-yel-col', [ [ 520, 540 ], [ 556, 540 ], [ 554, 690 ], [ 522, 690 ] ] ),                       // What: Elf Leg Left Part. Why: The elf wears yellow tights. How: This draws his left leg.
	shaParFun( 'elf-leg-right', '--elf-yel-col', [ [ 578, 540 ], [ 614, 540 ], [ 612, 690 ], [ 580, 690 ] ] ),                      // What: Elf Leg Right Part. Why: The elf wears yellow tights. How: This draws his right leg.
	shaParFun( 'elf-shoe-left', '--elf-bro-col', [ [ 500, 688 ], [ 558, 686 ], [ 560, 712 ], [ 498, 712 ], [ 482, 700 ] ] ),        // What: Elf Shoe Left Part. Why: The elf wears pointed brown shoes. How: This draws his left shoe, pointing left.
	shaParFun( 'elf-shoe-right', '--elf-bro-col', [ [ 576, 686 ], [ 632, 688 ], [ 648, 698 ], [ 634, 712 ], [ 576, 712 ] ] ),       // What: Elf Shoe Right Part. Why: The elf wears pointed brown shoes. How: This draws his right shoe, pointing right.
	shaParFun( 'elf-coat', '--elf-gre-col', [ [ 472, 345 ], [ 608, 350 ], [ 650, 560 ], [ 476, 560 ] ] ),                           // What: Elf Coat Part. Why: The elf wears a green coat, leaning toward Santa. How: This draws it from his shoulders to his knees.
	shaParFun( 'elf-hem', '--elf-whi-col', [ [ 474, 545 ], [ 652, 545 ], [ 654, 572 ], [ 472, 572 ] ] ),                            // What: Elf Hem Part. Why: The elf's coat has white trim at its hem. How: This draws it along the bottom.
	shaParFun( 'elf-belt', '--elf-ink-col', [ [ 468, 470 ], [ 630, 472 ], [ 634, 500 ], [ 470, 500 ] ] ),                           // What: Elf Belt Part. Why: The elf wears a black belt. How: This draws it across his coat.
	shaParFun( 'elf-buckle', '--elf-gol-col', [ [ 536, 466 ], [ 568, 466 ], [ 568, 504 ], [ 536, 504 ] ] ),                         // What: Elf Buckle Part. Why: His belt has a gold buckle. How: This draws it on the belt.
	shaParFun( 'elf-arm-left', '--elf-gre-col', [ [ 480, 352 ], [ 500, 370 ], [ 478, 470 ], [ 452, 462 ] ] ),                       // What: Elf Arm Left Part. Why: The elf's arms hang at his sides. How: This draws his left sleeve.
	shaParFun( 'elf-arm-right', '--elf-gre-col', [ [ 604, 354 ], [ 626, 360 ], [ 652, 450 ], [ 632, 458 ] ] ),                      // What: Elf Arm Right Part. Why: The elf's arms hang at his sides. How: This draws his right sleeve.
	elpParFun( 'elf-hand-left', '--elf-ski-col', 462, 478, 15, 15 ),                                                                 // What: Elf Hand Left Part. Why: The elf's hands show below his sleeves. How: This draws his left hand.
	elpParFun( 'elf-hand-right', '--elf-ski-col', 642, 466, 15, 15 ),                                                                // What: Elf Hand Right Part. Why: The elf's hands show below his sleeves. How: This draws his right hand.
	elpParFun( 'elf-head', '--elf-ski-col', 470, 290, 48, 54 ),                                                                      // What: Elf Head Part. Why: The elf leans his face toward Santa. How: This draws his head as an oval.
	shaParFun( 'elf-hair', '--elf-bro-col', [ [ 424, 276 ], [ 440, 252 ], [ 475, 242 ], [ 512, 250 ], [ 518, 272 ], [ 470, 262 ] ] ), // What: Elf Hair Part. Why: The elf's brown hair shows under his hat. How: This draws it across his forehead.
	elpParFun( 'elf-nose', '--elf-pin-col', 424, 300, 9, 8 ),                                                                        // What: Elf Nose Part. Why: The elf's nose points at Santa, sniffing. How: This draws it on the left of his face.

	linParFun( 'elf-eye-left', 'M 438 288 Q 446 296 454 288' ),  // What: Elf Eye Left Part. Why: The elf closes his eyes as he sniffs. How: This draws his left eye as a curve.
	linParFun( 'elf-eye-right', 'M 468 286 Q 476 294 484 286' ), // What: Elf Eye Right Part. Why: The elf closes his eyes as he sniffs. How: This draws his right eye as a curve.
	linParFun( 'elf-mouth', 'M 440 320 Q 450 328 462 318' ),     // What: Elf Mouth Part. Why: The elf smiles a little as he sniffs. How: This draws his mouth as a curve.

	shaParFun( 'elf-hat', '--elf-gre-col', [ [ 420, 272 ], [ 470, 258 ], [ 522, 262 ], [ 566, 214 ], [ 612, 150 ], [ 540, 186 ], [ 468, 232 ] ] ), // What: Elf Hat Part. Why: The elf wears his pointy green hat. How: This draws it over his head, its tip reaching up and right.

	linParFun( 'smell-line-top', 'M 364 292 Q 372 282 380 292 T 396 292 T 412 292' ),   // What: Smell Line Top Part. Why: Wavy lines show the elf smelling Santa. How: This draws the upper one, between Santa's face and the elf's nose.
	linParFun( 'smell-line-bottom', 'M 366 312 Q 374 302 382 312 T 398 312 T 414 312' ) // What: Smell Line Bottom Part. Why: Wavy lines show the elf smelling Santa. How: This draws the lower one, under the upper.


];



/**
 * FAC_PAR_ARR = Face Parts Array
 *
 * @summary
 * The elf's big grinning face that peeks up at the end, in a 300 by 330
 * box, without its mouth and hat, which move on their own: his shoulders,
 * pointed ears, face, hair, wide eyes, eyebrows, rosy cheeks, and nose.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const FAC_PAR_ARR : ParRecTyp[] = [ // What: Face Parts Array. Why: The finale's face is drawn in the same crayon as the scene. How: Each row is one part, in drawing order.


	shaParFun( 'face-shoulders', '--elf-gre-col', [ [ 30, 334 ], [ 50, 290 ], [ 110, 272 ], [ 190, 272 ], [ 250, 290 ], [ 270, 334 ] ] ),                     // What: Face Shoulders Part. Why: The face rises on the elf's green shoulders. How: This draws them along the box's bottom.
	shaParFun( 'face-ear-left', '--elf-ski-col', [ [ 76, 182 ], [ 30, 150 ], [ 44, 200 ], [ 70, 226 ] ] ),                                                     // What: Face Ear Left Part. Why: An elf's ears are pointed. How: This draws his left ear, pointing up and out.
	shaParFun( 'face-ear-right', '--elf-ski-col', [ [ 224, 182 ], [ 270, 150 ], [ 256, 200 ], [ 230, 226 ] ] ),                                                // What: Face Ear Right Part. Why: An elf's ears are pointed. How: This draws his right ear, pointing up and out.
	elpParFun( 'face-head', '--elf-ski-col', 150, 195, 90, 98 ),                                                                                               // What: Face Head Part. Why: The face fills the finale. How: This draws his head as a big oval.
	shaParFun( 'face-hair', '--elf-bro-col', [ [ 62, 150 ], [ 90, 118 ], [ 150, 108 ], [ 210, 118 ], [ 238, 150 ], [ 200, 135 ], [ 150, 130 ], [ 100, 135 ] ] ), // What: Face Hair Part. Why: His brown hair shows under his hat. How: This draws it across his forehead.
	elpParFun( 'face-eye-left', '--elf-whi-col', 115, 185, 17, 20 ),                                                                                           // What: Face Eye Left Part. Why: His eyes are wide with delight. How: This draws his left eye's white.
	elpParFun( 'face-eye-right', '--elf-whi-col', 185, 185, 17, 20 ),                                                                                          // What: Face Eye Right Part. Why: His eyes are wide with delight. How: This draws his right eye's white.
	dotParFun( 'face-pupil-left', 118, 188, 7, 8 ),                                                                                                            // What: Face Pupil Left Part. Why: His eyes look out at the visitor. How: This draws his left pupil as a filled dot.
	dotParFun( 'face-pupil-right', 182, 188, 7, 8 ),                                                                                                           // What: Face Pupil Right Part. Why: His eyes look out at the visitor. How: This draws his right pupil as a filled dot.
	linParFun( 'face-brow-left', 'M 98 158 Q 115 148 132 158' ),                                                                                              // What: Face Brow Left Part. Why: Raised eyebrows make him look eager. How: This draws his left brow as an arch.
	linParFun( 'face-brow-right', 'M 168 158 Q 185 148 202 158' ),                                                                                            // What: Face Brow Right Part. Why: Raised eyebrows make him look eager. How: This draws his right brow as an arch.
	elpParFun( 'face-cheek-left', '--elf-pin-col', 92, 232, 16, 11 ),                                                                                          // What: Face Cheek Left Part. Why: His cheeks are rosy from smiling. How: This draws his left cheek.
	elpParFun( 'face-cheek-right', '--elf-pin-col', 208, 232, 16, 11 ),                                                                                        // What: Face Cheek Right Part. Why: His cheeks are rosy from smiling. How: This draws his right cheek.
	elpParFun( 'face-nose', '--elf-ski-col', 150, 215, 12, 10 )                                                                                                // What: Face Nose Part. Why: His face needs a nose. How: This draws it as a small oval.


];



const MOU_PAR_ARR : ParRecTyp[] = [ // What: Mouth Parts Array. Why: His grin widens on its own once his face is up. How: These are the mouth and teeth, drawn in a group the card stretches.


	shaParFun( 'face-mouth', '--elf-crm-col', [ [ 100, 245 ], [ 200, 245 ], [ 185, 272 ], [ 150, 284 ], [ 115, 272 ] ] ), // What: Face Mouth Part. Why: He grins from ear to ear. How: This draws his open mouth.
	shaParFun( 'face-teeth', '--elf-whi-col', [ [ 108, 247 ], [ 192, 247 ], [ 186, 258 ], [ 114, 258 ] ] )                // What: Face Teeth Part. Why: A big grin shows his teeth. How: This draws a white strip along the mouth's top.


];



const HAT_PAR_ARR : ParRecTyp[] = [ // What: Hat Parts Array. Why: His hat's tip keeps bobbing once he's up. How: These are the hat, its band, and its pom-pom, drawn in a group the card rocks.


	shaParFun( 'face-hat', '--elf-gre-col', [ [ 55, 130 ], [ 150, 108 ], [ 245, 115 ], [ 262, 70 ], [ 285, 22 ], [ 232, 48 ], [ 150, 70 ], [ 90, 95 ] ] ), // What: Face Hat Part. Why: The elf wears his signature pointy green hat. How: This draws it over his head, its tip reaching up and right.
	shaParFun( 'face-hat-band', '--elf-gol-col', [ [ 52, 122 ], [ 248, 106 ], [ 250, 128 ], [ 54, 145 ] ] ),                                                 // What: Face Hat Band Part. Why: His hat has a gold band. How: This draws it across his forehead.
	elpParFun( 'face-hat-pom', '--elf-whi-col', 286, 22, 14, 14 )                                                                                              // What: Face Hat Pom Part. Why: His hat ends in a pom-pom that bobs. How: This draws it at the hat's tip.


];



const SCE_BUB_OBJ : BubPatTyp = { bodStr : smoPatFun( wobPoiFun( elpPoiFun( 258, 108, 243, 95 ), seeRanFun( seeStrFun( 'scene-bubble' ) ), 5 ) ), taiStr : taiPatFun( 'scene-tail', [ [ 352, 186 ], [ 420, 252 ], [ 392, 180 ] ] ) }; // What: Scene Bubble Object. Why: The elf tells Santa off in a bubble above them. How: This is an oval in the scene's upper left and a tail pointing down at the elf's forehead, in the scene's box.
const FAC_BUB_OBJ : BubPatTyp = { bodStr : smoPatFun( wobPoiFun( elpPoiFun( 220, 88, 170, 78 ), seeRanFun( seeStrFun( 'face-bubble' ) ), 5 ) ), taiStr : taiPatFun( 'face-tail', [ [ 92, 128 ], [ 20, 196 ], [ 122, 148 ] ] ) };     // What: Face Bubble Object. Why: The face says its line in a bubble of its own. How: This is an oval in a 400 by 200 box and a tail pointing down and left, at the face.

// #endregion Drawing Parts

// #endregion Helpers



// #region Exports

export { type BubPatTyp, ELF_PAR_ARR, FAC_BUB_OBJ, FAC_PAR_ARR, HAT_PAR_ARR, MOU_PAR_ARR, type ParRecTyp, SAN_PAR_ARR, SCE_BUB_OBJ }; // What: Named Exports. Why: The card draws the scene, the face, and the bubbles. How: This exports each set of parts, both bubbles, and the types of a bubble and a part.

// #endregion Exports


