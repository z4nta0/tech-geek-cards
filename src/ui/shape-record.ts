


/**
 * shape-record.ts = Shape Record
 *
 * @summary
 * The flat shapes a card's drawing is written as: a color token paired with an
 * SVG path, kept as plain data so a drawing can live apart from the component
 * that paints it, and helpers for the round pieces and the firework bursts
 * such drawings share. Moved here from the Happy Festivus card once a second
 * card drew its scene the same way.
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

type ShaRecTyp = { colStr : string, patStr : string }; // What: Shape Record Type. Why: Every piece of a drawing is painted from flat shapes. How: This names a shape's color token and its path.

// #endregion Types



// #region Helpers

const shaRecFun = ( colStr : string, patStr : string ) : ShaRecTyp => ( { colStr, patStr } ); // What: Shape Record Function. Why: A shape reads as one short row. How: This pairs a color token with a path.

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

// #endregion Helpers



// #region Exports

export { burRecFun, elpRecFun, shaRecFun, type ShaRecTyp }; // What: Named Exports. Why: A card's drawing builds its shapes from these. How: This exports the helpers and the shape's type.

// #endregion Exports


