


/**
 * shape-record.ts = Shape Record
 *
 * @summary
 * The flat shapes a card's drawing is written as: a color token paired with
 * an SVG path, kept as plain data so a drawing can live apart from the
 * component that paints it, and a helper for the ellipses such drawings are
 * full of. Moved here from the Happy Festivus card once a second card drew
 * its scene the same way.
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

export { elpRecFun, shaRecFun, type ShaRecTyp }; // What: Named Exports. Why: A card's drawing builds its shapes from these. How: This exports both helpers and the shape's type.

// #endregion Exports


