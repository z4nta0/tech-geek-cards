


// #region Imports

import type { JSX       } from 'react';             // What: JSX. Why: Components declare what they return. How: This types it.
import type { ShaRecTyp } from './shape-record.ts'; // What: Shape Record Type. Why: The list takes a drawing's records. How: This types them.

// #endregion Imports



/**
 * shape-list.tsx = Shape List
 *
 * @summary
 * Paints a drawing kept as plain shape records, for cards whose scenes are
 * flat SVG shapes. Moved here from the Happy Festivus card once a second
 * card drew its scene the same way.
 *
 * Sections:
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Components

type SlcProTyp = { shaRecArr : ShaRecTyp[] }; // What: Shape List Component Props Type. Why: The shape list is told what to paint. How: This names its one prop.

// #region ShaLisCom

/**
 * ShaLisCom = Shape List Component
 *
 * @summary
 * Paints a list of flat shapes, in order, each in its own color token, for
 * the SVG or group it's placed in.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.shaRecArr - Shape Record Array: The shapes to paint, from the
 *                          back to the front.
 *
 * @returns One path per shape.
 *
 * @example
 * ```tsx
 * ShaLisCom({ shaRecArr }) // => <ShaLisCom />
 * ```
 *
*/

function ShaLisCom ( { shaRecArr } : SlcProTyp ) : JSX.Element {


	return (


		<>{ /* What: Shape List Fragment. Why: The shapes belong to whatever SVG or group holds them. How: This adds no element of its own. */ }


			{ shaRecArr.map( ( shaRecObj, shaIndNum ) => ( // What: Shape Loop. Why: A drawing is many shapes. How: This renders each as a path.


				<path
					key={ shaIndNum }

					style={{ fill : `var( ${ shaRecObj.colStr } )` }}

					d={ shaRecObj.patStr }
				/> // What: Shape Path Element. Why: Each shape is one flat color. How: This fills its outline with its color token.


			))}


		</>


	);


}

// #endregion ShaLisCom

// #endregion Components



// #region Exports

export { ShaLisCom }; // What: Named Export. Why: A card's scene is painted through it. How: This exports the component by name.

// #endregion Exports


