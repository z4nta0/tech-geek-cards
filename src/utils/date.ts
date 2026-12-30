


/**
 * date.ts = Date
 *
 * @summary
 * A date helper the New Year cards share: which year a New Year greeting
 * names, worked out from the visitor's own clock so a card can be sent every
 * year without changing. From the day after Christmas on, the greeting looks
 * ahead to the coming year, and the rest of the time it names the year
 * already under way.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const YEA_TUR_NUM = 26; // What: Year Turn Number. Why: A card sent in the last days of December is about the year just ahead. How: This is the day of December from which the greeting names the coming year.

// #endregion Constants



// #region Helpers

// #region newYeaFun

/**
 * newYeaFun = New Year Function
 *
 * @summary
 * The year a New Year greeting names on a given day: the coming year from
 * December 26 through December 31, and the current year on every other day,
 * by the date the visitor's own clock shows.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curDatObj - Current Date Object: The day to work it out for,
 *                    defaulting to now.
 *
 * @returns The year, as a number.
 *
 * @example
 * ```ts
 * newYeaFun(new Date(2026, 11, 30)) // => 2027
 * ```
 *
*/

const newYeaFun = ( curDatObj : Date = new Date() ) : number => { // What: New Year Function. Why: Every New Year card shows the same year on the same day. How: This adds one to the year in the last days of December.


	const isaEndBoo = curDatObj.getMonth() === 11 && curDatObj.getDate() >= YEA_TUR_NUM; // What: Is-An End Boolean. Why: Only the last days of December look ahead. How: This is true in December, month 11, from the turn day on.



	return curDatObj.getFullYear() + ( isaEndBoo ? 1 : 0 ); // What: Year Return. Why: The greeting names one year. How: This is the clock's year, plus one at the year's end.


};

// #endregion newYeaFun

// #endregion Helpers



// #region Exports

export { newYeaFun }; // What: Named Export. Why: The New Year cards name the year with it. How: This exports newYeaFun by name.

// #endregion Exports


