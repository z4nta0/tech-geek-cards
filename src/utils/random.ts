


/**
 * random.ts = Random
 *
 * @summary
 * The random number helpers several cards' animations share. One picks a
 * value between two bounds, such as a confetti piece's speed, so no two plays
 * of a card look quite alike, and the other returns a seeded sequence, for a
 * scene that has to come out the same every time.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region ranGenFun

/**
 * ranGenFun = Random Generator Function
 *
 * @summary
 * Returns a seeded random number generator, Mulberry32, whose every call
 * gives the next number from 0 up to 1. The same seed always gives the same
 * numbers, so a scene built from them can be rebuilt or replayed exactly.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param seeValNum - Seed Value Number: The number the sequence starts from.
 *
 * @returns The generator, a function returning the next number.
 *
 * @example
 * ```ts
 * ranGenFun(7)() // => the same number between 0 and 1 every time
 * ```
 *
*/

function ranGenFun ( seeValNum : number ) : () => number {


	let staValNum = seeValNum; // What: State Value Number. Why: Each number follows from the last. How: This holds the generator's state, starting at the seed.



	return () => { // What: Next Number Return. Why: The caller draws numbers one at a time. How: This returns the function that advances the state and scrambles it into a number from 0 up to 1.


		staValNum = ( staValNum + 0x6D2B79F5 ) | 0; // What: State Advance Assignment. Why: Each call moves the sequence on. How: This adds Mulberry32's constant, kept to 32 bits.


		let mixValNum = Math.imul( staValNum ^ ( staValNum >>> 15 ), 1 | staValNum ); // What: Mix Value Number. Why: The state is scrambled so nearby states give unrelated numbers. How: This is Mulberry32's first mixing step.


		mixValNum = ( mixValNum + Math.imul( mixValNum ^ ( mixValNum >>> 7 ), 61 | mixValNum ) ) ^ mixValNum; // What: Second Mix Assignment. Why: One step leaves patterns. How: This is Mulberry32's second mixing step.



		return ( ( mixValNum ^ ( mixValNum >>> 14 ) ) >>> 0 ) / 4294967296; // What: Fraction Return. Why: The caller wants a number from 0 up to 1. How: This finishes the mix and divides by 2 to the 32nd.


	};


}

// #endregion ranGenFun



// #region ranValFun

/**
 * ranValFun = Random Value Function
 *
 * @summary
 * A random number between two bounds, any fraction included, drawn evenly
 * from the whole range. The upper bound itself is never returned, since
 * Math.random never returns 1.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param minValNum - Minimum Value Number: The lowest value it can return.
 * @param maxValNum - Maximum Value Number: The bound it stays below.
 *
 * @returns The random number.
 *
 * @example
 * ```ts
 * ranValFun(2, 5) // => a number from 2 up to 5
 * ```
 *
*/

const ranValFun = ( minValNum : number, maxValNum : number ) : number => minValNum + Math.random() * ( maxValNum - minValNum ); // What: Random Value Function. Why: Cards that scatter pieces, such as falling leaves, pick their sizes, speeds, and places at random within set bounds. How: This scales a random fraction across the range and adds the minimum.

// #endregion ranValFun

// #endregion Helpers



// #region Exports

export { ranGenFun, ranValFun }; // What: Named Exports. Why: Cards draw their random values with these. How: This exports both helpers by name.

// #endregion Exports


