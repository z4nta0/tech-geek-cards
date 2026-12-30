


// #region Imports

import { cdnPowFun } from '../../utils/rhythm.ts'; // What: Core-Design-Number Power Function. Why: The fizz's strength and the bubbles' sway sit on the scale. How: This returns a power of the core design number.
import { durSecFun } from '../../utils/rhythm.ts'; // What: Duration Second Function. Why: The bubbles' flights are timed on the duration scale. How: This returns a step's length in seconds.
import { ranGenFun } from '../../utils/random.ts'; // What: Random Generator Function. Why: The bubbles have to pack into the same digits on every play and after every resize. How: This returns a seeded sequence of random numbers.

// #endregion Imports



/**
 * bubbles.ts = Bubbles
 *
 * @summary
 * The Champagne Toast card's bubbles, on one canvas. Each digit of the year
 * is a thick rounded line, and bubbles of several sizes are packed inside it,
 * the largest first, so the bubbles alone draw it. Once the glasses clink,
 * the bubbles rise from the two rims, drift up, and settle into their places,
 * where they keep bobbing, while a light fizz goes on rising from the
 * glasses. Where every bubble is depends only on the seconds since the clink,
 * so the finished year can also be drawn at once, as it is under reduced
 * motion.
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

type BubSysTyp = { // What: Bubble System Type. Why: The card starts the bubbles at the clink and stops them when it leaves. How: This names the functions staBubFun returns.


	finFun : () => void, // What: Finish Function. Why: Under reduced motion the year shows at once. How: This draws the finished year, still.
	risFun : () => void, // What: Rise Function. Why: The bubbles rise when the glasses clink. How: This starts the seconds counting.
	stoFun : () => void  // What: Stop Function. Why: The bubbles must not outlive the card. How: This cancels the next frame and stops measuring.


};



type PacBubTyp = { // What: Packed Bubble Type. Why: Each bubble keeps its place in the year and its own way of getting there. How: This names what its position is worked out from.


	delNum : number, // What: Delay Number. Why: The bubbles don't all leave at once. How: This is the seconds it waits after the clink.
	phaNum : number, // What: Phase Number. Why: The bubbles don't sway in step. How: This is where in its sway it starts, in radians.
	radNum : number, // What: Radius Number. Why: Bubbles come in all sizes. How: This is its radius, in the year's units.
	souNum : number, // What: Source Number. Why: Both glasses are fizzing. How: This is the index of the glass it rises from.
	sprNum : number, // What: Sprite Number. Why: The bubbles aren't all one gold. How: This is the index of the picture it's drawn with.
	xcoNum : number, // What: X-Coordinate Number. Why: The bubble settles into its digit. How: This is its middle, across the year.
	ycoNum : number  // What: Y-Coordinate Number. Why: The bubble settles into its digit. How: This is its middle, down the year.


};

// #endregion Types



// #region Constants

const DIG_ADV_NUM = 74;                                                                      // What: Digit Advance Number. Why: The digits stand side by side. How: This is the distance from one's left edge to the next one's, in the year's units.
const DIG_HEI_NUM = 100;                                                                     // What: Digit Height Number. Why: Every digit is drawn in the same box. How: This is its height, in the year's units.
const DIG_PAT_ARR = [ 'M 30 12 A 20 38 0 1 1 29.9 12 Z', 'M 14 30 L 34 12 V 88', 'M 11 32 A 19 20 0 0 1 49 32 C 49 52 14 66 11 88 H 50', 'M 11 24 C 18 8 48 8 48 29 C 48 44 38 48 28 48 C 40 48 50 55 50 69 C 50 92 18 94 10 77', 'M 43 88 V 12 L 10 64 H 53', 'M 47 12 H 17 L 14 46 C 28 36 50 42 50 64 C 50 92 18 94 10 78', 'M 42 13 C 22 24 11 44 11 66 A 19.5 22 0 1 0 50 66 A 19.5 21 0 0 0 12 60', 'M 10 12 H 50 L 24 88', 'M 30 47 A 17 17.5 0 1 1 30.1 47 Z M 30 47 A 20 20.5 0 1 1 29.9 47 Z', 'M 18 87 C 38 76 49 56 49 34 A 19.5 22 0 1 0 10 34 A 19.5 21 0 0 0 48 40' ]; // What: Digit Path Array. Why: The year can hold any digit. How: This is the middle line of each, from zero to nine, in a box 60 units wide.
const DIG_STR_NUM = 23;                                                                      // What: Digit Stroke Number. Why: A digit has to be wide enough to hold bubbles of several sizes. How: This is the thickness of its line, in the year's units.
const DIG_WID_NUM = 60;                                                                      // What: Digit Width Number. Why: Every digit is drawn in the same box. How: This is its width, in the year's units.
const FIZ_COU_NUM = 26;                                                                      // What: Fizz Count Number. Why: The glasses keep fizzing. How: This is how many small bubbles rise from the two rims at any time.
const FRA_MAX_NUM = 1 / 15;                                                                  // What: Frame Maximum Number. Why: A tab left in the background resumes after a long gap, which would skip the bubbles' flight. How: This caps one frame's step, in seconds.
const RAD_STE_ARR = [ [ 7, 300 ], [ 5.4, 900 ], [ 4, 1800 ], [ 2.8, 2600 ], [ 1.8, 3200 ] ]; // What: Radius Step Array. Why: Large bubbles have to find room before small ones fill the gaps. How: Each row is a radius, in the year's units, and how many spots are tried for it in each digit.
const RAN_SEE_NUM = 12;                                                                      // What: Random Seed Number. Why: The year packs the same way every time. How: This starts the sequence.
const SPR_SIZ_NUM = 64;                                                                      // What: Sprite Size Number. Why: Drawing a ready picture is far quicker than shading hundreds of bubbles each frame. How: This is the picture's width and height, in pixels.

// #endregion Constants



// #region Helpers

// #region bubSprFun

/**
 * bubSprFun = Bubble Sprite Function
 *
 * @summary
 * Paints one bubble on a canvas of its own: a ball shaded from its light
 * color to its deep one, with a bright glint at its upper left, so drawing a
 * bubble only takes copying it at the right size.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param ligColStr - Light Color String: The color it's lit with.
 * @param deeColStr - Deep Color String: The color of its shaded edge.
 * @param gliColStr - Glint Color String: The color of its glint.
 *
 * @returns The canvas holding the bubble.
 *
 * @example
 * ```ts
 * bubSprFun('#FFF0C2', '#C9962F', '#FFFFFF') // => HTMLCanvasElement
 * ```
 *
*/

const bubSprFun = ( ligColStr : string, deeColStr : string, gliColStr : string ) : HTMLCanvasElement => { // What: Bubble Sprite Function. Why: Hundreds of bubbles are drawn every frame. How: This paints one ahead of time.


	const sprCanEle = document.createElement( 'canvas' ); // What: Sprite Canvas Element. Why: The picture needs a surface of its own. How: This creates it, outside the page.


	sprCanEle.height = SPR_SIZ_NUM; // What: Sprite Height Assignment. Why: The picture is square. How: This sets its height.
	sprCanEle.width  = SPR_SIZ_NUM; // What: Sprite Width Assignment. Why: The picture is square. How: This sets its width.


	const halSizNum = SPR_SIZ_NUM / 2;               // What: Half Size Number. Why: The ball fills the picture. How: This is its middle and its radius.
	const sprCotObj = sprCanEle.getContext( '2d' )!; // What: Sprite Context Object. Why: The ball is painted with the canvas's 2D tools. How: This gets its drawing context. // What: Non-Null Note. Why: TypeScript can't see that a 2D context is always available. How: A new canvas always returns one.

	const balGraObj = sprCotObj.createRadialGradient( halSizNum * 0.7, halSizNum * 0.65, 0, halSizNum, halSizNum, halSizNum ); // What: Ball Gradient Object. Why: Shading makes the circle a ball. How: This spreads from a point up and to the left out to the edge.



	balGraObj.addColorStop( 0, ligColStr );    // What: Light Stop Call. Why: The ball is lit from the upper left. How: This starts on the light color.
	balGraObj.addColorStop( 0.45, ligColStr ); // What: Held Light Stop Call. Why: A small bubble still has to look bright. How: This holds the light color almost halfway out.
	balGraObj.addColorStop( 1, deeColStr );    // What: Deep Stop Call. Why: The edge falls into shade. How: This ends on the deep color.

	sprCotObj.fillStyle = balGraObj; // What: Ball Fill Assignment. Why: The ball is painted with its shading. How: This sets the gradient.

	sprCotObj.beginPath();                                                // What: Ball Path Call. Why: The ball is a shape of its own. How: This starts it.
	sprCotObj.arc( halSizNum, halSizNum, halSizNum - 1, 0, Math.PI * 2 ); // What: Ball Arc Call. Why: The ball is round. How: This traces a circle a pixel inside the picture's edge.
	sprCotObj.fill();                                                     // What: Ball Fill Call. Why: The ball is solid. How: This fills it.

	sprCotObj.fillStyle = gliColStr; // What: Glint Fill Assignment. Why: The glint is nearly white. How: This sets its color.

	sprCotObj.beginPath();                                                                                             // What: Glint Path Call. Why: The glint is a shape of its own. How: This starts it.
	sprCotObj.ellipse( halSizNum * 0.62, halSizNum * 0.56, halSizNum * 0.22, halSizNum * 0.13, -0.7, 0, Math.PI * 2 ); // What: Glint Ellipse Call. Why: A bubble reflects the light. How: This traces a small slanted oval at the upper left.
	sprCotObj.fill();                                                                                                  // What: Glint Fill Call. Why: The glint is solid. How: This fills it.



	return sprCanEle; // What: Sprite Return. Why: The frame loop copies from it. How: This hands back the canvas.


};

// #endregion bubSprFun



// #region pacYeaFun

/**
 * pacYeaFun = Pack Year Function
 *
 * @summary
 * Packs bubbles into a year's digits. For each digit it tries random spots
 * for the largest bubbles first, then for each smaller size, keeping a spot
 * when the whole bubble fits inside the digit's line and touches no bubble
 * already there. The tries follow a fixed seed, so a year always packs the
 * same way.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param yeaValStr - Year Value String: The year, as text.
 *
 * @returns The bubbles, in the year's units, each with its own delay, sway,
 *          source, and color.
 *
 * @example
 * ```ts
 * pacYeaFun('2027') // => PacBubTyp[]
 * ```
 *
*/

const pacYeaFun = ( yeaValStr : string ) : PacBubTyp[] => { // What: Pack Year Function. Why: The bubbles alone draw the year. How: This fills each digit's line with bubbles of several sizes.


	const pacCotObj = document.createElement( 'canvas' ).getContext( '2d' )!; // What: Pack Context Object. Why: The canvas can tell whether a point is inside a thick line. How: This creates one just to ask, outside the page. // What: Non-Null Note. Why: TypeScript can't see that a 2D context is always available. How: A new canvas always returns one.
	const risSpaNum = durSecFun( 'p10' );                                     // What: Rise Span Number. Why: The bubbles leave over a stretch of time. How: This is how long after the clink the last one waits. // Duration Animation Base Plus 10 ~= 2,626.0ms
	const seeRanFun = ranGenFun( RAN_SEE_NUM );                               // What: Seeded Random Function. Why: The year packs the same way every time. How: This starts the sequence.

	const pacBubArr : PacBubTyp[] = []; // What: Packed Bubble Array. Why: Every bubble is drawn each frame. How: The digits add theirs to it.



	pacCotObj.lineCap  = 'round'; // What: Line Cap Assignment. Why: The digits have soft ends. How: This rounds the line's ends.
	pacCotObj.lineJoin = 'round'; // What: Line Join Assignment. Why: The digits have soft corners. How: This rounds its corners.



	Array.from( yeaValStr ).forEach( ( digValStr, digIndNum ) => { // What: Digit Loop. Why: Each digit is packed on its own. How: This fills one digit's line, then moves on to the next.


		const digBubArr : PacBubTyp[] = [];                                 // What: Digit Bubble Array. Why: A bubble only has to clear the others in its own digit. How: This gathers them.
		const digPatObj = new Path2D( DIG_PAT_ARR[ Number( digValStr ) ] ); // What: Digit Path Object. Why: The canvas checks points against a path. How: This reads the digit's middle line.



		for ( const [ radValNum, tryCouNum ] of RAD_STE_ARR ) { // What: Radius Loop. Why: The largest bubbles need the most room. How: This places every size in turn, from large to small.


			pacCotObj.lineWidth = DIG_STR_NUM - radValNum * 2; // What: Line Width Assignment. Why: The whole bubble has to stay inside the line, not just its middle. How: This narrows the line by the bubble's width.



			for ( let tryIndNum = 0; tryIndNum < tryCouNum; tryIndNum++ ) { // What: Try Loop. Why: Most spots are taken or outside the digit. How: This tries one random spot at a time.


				const xcoValNum = seeRanFun() * DIG_WID_NUM; // What: X-Coordinate Value Number. Why: The spot can be anywhere in the digit's box. How: This picks how far across it is.
				const ycoValNum = seeRanFun() * DIG_HEI_NUM; // What: Y-Coordinate Value Number. Why: The spot can be anywhere in the digit's box. How: This picks how far down it is.


				const insLinBoo = pacCotObj.isPointInStroke( digPatObj, xcoValNum, ycoValNum ); // What: Inside Line Boolean. Why: The bubbles have to keep the digit's shape. How: This asks the canvas whether the spot is within the narrowed line.


				if ( !insLinBoo || digBubArr.some( ( digBubObj ) => Math.hypot( digBubObj.xcoNum - xcoValNum, digBubObj.ycoNum - ycoValNum ) < digBubObj.radNum + radValNum + 0.4 ) ) continue; // What: No Room Guard. Why: Bubbles sit side by side, never over each other. How: This skips a spot outside the line or too close to a bubble already there.



				digBubArr.push({ // What: Bubble Push Call. Why: The spot is free. How: This keeps the bubble, with its own delay, sway, source, and color.


					delNum : seeRanFun() * risSpaNum,                                                // What: Delay Number. Why: The bubbles leave a few at a time. How: This picks a moment within the span.
					phaNum : seeRanFun() * Math.PI * 2,                                              // What: Phase Number. Why: The bubbles don't sway in step. How: This picks an angle.
					radNum : radValNum,                                                              // What: Radius Number. Why: The bubble keeps its size. How: This is the size being placed.
					souNum : ( digIndNum + xcoValNum / DIG_WID_NUM ) * 2 < yeaValStr.length ? 0 : 1, // What: Source Number. Why: Crossing paths would tangle. How: The year's left half rises from the left glass, and the right half from the right one.
					sprNum : Math.floor( seeRanFun() * 3 ),                                          // What: Sprite Number. Why: The bubbles aren't all one gold. How: This picks one of the three pictures.
					xcoNum : xcoValNum,                                                              // What: X-Coordinate Number. Why: The next tries check against it. How: This is its middle across the digit, moved to the year's own units below.
					ycoNum : ycoValNum                                                               // What: Y-Coordinate Number. Why: The bubble settles there. How: This is its middle, down the digit.


				});


			}


		}



		for ( const digBubObj of digBubArr ) pacBubArr.push( { ...digBubObj, xcoNum : digBubObj.xcoNum + digIndNum * DIG_ADV_NUM } ); // What: Digit Place Loop. Why: The digits stand side by side. How: This moves each bubble over by its digit's place.


	} );



	return pacBubArr; // What: Packed Bubble Return. Why: The frame loop moves and draws them. How: This hands back every digit's bubbles.


};

// #endregion pacYeaFun



// #region staBubFun

/**
 * staBubFun = Start Bubble Function
 *
 * @summary
 * Readies the card's canvas for its bubbles: it packs the year, paints the
 * bubble pictures from the card's color tokens, and measures where the year
 * and the glasses' rims are, again whenever the canvas or the year's box
 * changes size. Nothing shows until risFun starts the bubbles rising or
 * finFun draws them already settled.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param bubCanEle - Bubble Canvas Element: The canvas they're drawn on.
 * @param yeaDivEle - Year Div Element: The empty box the year fills.
 * @param rimEleArr - Rim Element Array: The left glass's rim, then the right
 *                    one's.
 * @param yeaValStr - Year Value String: The year, as text.
 *
 * @returns The functions that start the bubbles, draw them finished, and
 *          stop them.
 *
 * @example
 * ```ts
 * staBubFun(bubCanEle, yeaDivEle, rimEleArr, '2027') // => { finFun, ... }
 * ```
 *
*/

const staBubFun = ( bubCanEle : HTMLCanvasElement, yeaDivEle : HTMLElement, rimEleArr : Element[], yeaValStr : string ) : BubSysTyp => { // What: Start Bubble Function. Why: The year is drawn in bubbles from the toast. How: This readies the canvas and returns the functions that run it.


	const bubStyObj = getComputedStyle( bubCanEle ); // What: Bubble Style Object. Why: The golds are tokens set on the card, which the canvas inherits. How: This reads the canvas's computed style once.
	const canCotObj = bubCanEle.getContext( '2d' )!; // What: Canvas Context Object. Why: The bubbles are drawn with the canvas's 2D tools. How: This gets its drawing context. // What: Non-Null Note. Why: TypeScript can't see that a 2D context is always available. How: A canvas element that hasn't handed out another kind of context always returns one.
	const fizRanFun = ranGenFun( RAN_SEE_NUM );      // What: Fizz Random Function. Why: The fizz has to look scattered, yet draw the same each time under reduced motion. How: This starts a seeded sequence for it.
	const fliSecNum = durSecFun( 'p09' );            // What: Flight Seconds Number. Why: A bubble drifts up rather than darting. How: This is how long each one's rise takes. // Duration Animation Base Plus 9 ~= 1,983.0ms
	const pacBubArr = pacYeaFun( yeaValStr );        // What: Packed Bubble Array. Why: The year is worked out once. How: This holds every bubble and where it settles.
	const sprCanArr = [ [ '--cha-bua-col', '--cha-bub-col' ], [ '--cha-buc-col', '--cha-bub-col' ], [ '--cha-spa-col', '--cha-bub-col' ] ].map( ( tokPaiArr ) => { const [ ligColStr, deeColStr ] = tokPaiArr.map( ( tokNamStr ) => bubStyObj.getPropertyValue( tokNamStr ).trim() ); return bubSprFun( ligColStr, deeColStr, bubStyObj.getPropertyValue( '--cha-spa-col' ).trim() ); } ); // What: Sprite Canvas Array. Why: The canvas can't read a token, and the bubbles come in three golds. How: This reads each pair of tokens and paints a bubble in it.

	const fizRanArr = Array.from( Array( FIZ_COU_NUM ), () => [ fizRanFun(), fizRanFun() ] ); // What: Fizz Random Array. Why: Each small bubble keeps its own start and spot. How: This picks both for each, as fractions.



	// #region Canvas Measuring

	let canHeiNum = 0;                      // What: Canvas Height Number. Why: Each frame clears the whole canvas. How: This holds its height in CSS pixels.
	let canWidNum = 0;                      // What: Canvas Width Number. Why: Each frame clears the whole canvas. How: This holds its width in CSS pixels.
	let rimPoiArr = [ [ 0, 0 ], [ 0, 0 ] ]; // What: Rim Point Array. Why: The bubbles rise out of the glasses. How: This holds the middle of each rim, across and down the canvas.
	let uniPixNum = 0;                      // What: Unit Pixel Number. Why: The year is packed in units of its own. How: This holds how many CSS pixels one of them is.
	let yeaPoiArr = [ 0, 0 ];               // What: Year Point Array. Why: The year sits in its box. How: This holds the year's top left corner, across and down the canvas.


	const meaCanFun = () : void => { // What: Measure Canvas Function. Why: The bubbles have to follow the layout when the screen changes. How: This sizes the drawing surface to the screen's density, fits the year into its box, and finds the rims.


		const canRecObj = bubCanEle.getBoundingClientRect(); // What: Canvas Rect Object. Why: Everything is placed on the canvas. How: This measures it.
		const pixRatNum = window.devicePixelRatio || 1;      // What: Pixel Ratio Number. Why: A dense screen has more device pixels than CSS pixels. How: This reads the ratio, 1 if the browser doesn't say.
		const yeaRecObj = yeaDivEle.getBoundingClientRect(); // What: Year Rect Object. Why: The year fills its box. How: This measures it.


		const yeaWidNum = DIG_ADV_NUM * ( yeaValStr.length - 1 ) + DIG_WID_NUM; // What: Year Width Number. Why: The year is as wide as its digits. How: This adds them up, in the year's units.


		canHeiNum = canRecObj.height;                                                        // What: Height Remeasure. Why: The canvas may have changed. How: This keeps its height.
		canWidNum = canRecObj.width;                                                         // What: Width Remeasure. Why: The canvas may have changed. How: This keeps its width.
		uniPixNum = Math.min( yeaRecObj.width / yeaWidNum, yeaRecObj.height / DIG_HEI_NUM ); // What: Unit Remeasure. Why: The whole year has to fit in its box. How: This takes the tighter of its width and its height.

		yeaPoiArr = [ yeaRecObj.left - canRecObj.left + ( yeaRecObj.width - yeaWidNum * uniPixNum ) / 2, yeaRecObj.top - canRecObj.top + ( yeaRecObj.height - DIG_HEI_NUM * uniPixNum ) / 2 ]; // What: Year Point Assignment. Why: The year is centered in its box. How: This halves the room left over on each axis.

		rimPoiArr = rimEleArr.map( ( rimEleEle ) => { const rimRecObj = rimEleEle.getBoundingClientRect(); return [ rimRecObj.left + rimRecObj.width / 2 - canRecObj.left, rimRecObj.top + rimRecObj.height / 2 - canRecObj.top ]; } ); // What: Rim Point Assignment. Why: The glasses move with the layout. How: This finds the middle of each rim.

		bubCanEle.height = Math.round( canHeiNum * pixRatNum ); // What: Surface Height Assignment. Why: The drawing surface should have a device pixel for every one on screen. How: This sets it to the box's height at the ratio.
		bubCanEle.width  = Math.round( canWidNum * pixRatNum ); // What: Surface Width Assignment. Why: The drawing surface should have a device pixel for every one on screen. How: This sets it to the box's width at the ratio.

		canCotObj.setTransform( pixRatNum, 0, 0, pixRatNum, 0, 0 ); // What: Scale Transform Call. Why: The bubbles are placed in CSS pixels. How: This scales every drawing by the ratio, resizing having reset it.


	};

	// #endregion Canvas Measuring



	// #region draFraFun

	/**
	 * draFraFun = Draw Frame Function
	 *
	 * @summary
	 * Draws every bubble where it is a number of seconds after the clink. A
	 * bubble grows out of its glass's rim, sways as it rises, and slows into
	 * its place in the year, where it bobs by a fraction of its size. The
	 * fizz's small bubbles rise a little way from the rims and fade, over and
	 * over.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	 * @param secValNum - Second Value Number: The seconds since the
	 *                    clink.
	 *
	 * @returns This function does not return anything.
	 *
	 * @example
	 * ```ts
	 * draFraFun(1.5) // => void
	 * ```
	 *
	*/

	const draFraFun = ( secValNum : number ) : void => { // What: Draw Frame Function. Why: The bubbles' places depend only on the time. How: This clears the canvas and draws the fizz, then the year's bubbles.


		canCotObj.clearRect( 0, 0, canWidNum, canHeiNum ); // What: Clear Call. Why: The last frame's bubbles have moved. How: This wipes the canvas.



		for ( let fizIndNum = 0; fizIndNum < FIZ_COU_NUM; fizIndNum++ ) { // What: Fizz Loop. Why: The glasses keep fizzing. How: This draws each small bubble partway up its short rise.


			const risFraNum = ( secValNum / durSecFun( 'p10' ) + fizRanArr[ fizIndNum ][ 0 ] ) % 1; // What: Rise Fraction Number. Why: Each bubble rises, fades, and starts over. How: This is how far along its rise it is, starting from a moment of its own. // Duration Animation Base Plus 10 ~= 2,626.0ms
			const [ rimXcoNum, rimYcoNum ] = rimPoiArr[ fizIndNum % 2 ];                            // What: Rim Coordinates. Why: Both glasses fizz. How: This takes turns between them. // What: Rim Y-Coordinate Number. Why: The bubble starts at the rim. How: This is its height on the canvas.


			const fizRadNum = uniPixNum * ( 1 + fizIndNum % 3 * 0.6 );                                                                                    // What: Fizz Radius Number. Why: The fizz is finer than the year's bubbles. How: This is one of three small sizes.
			const fizXcoNum = rimXcoNum + ( fizRanArr[ fizIndNum ][ 1 ] - 0.5 ) * uniPixNum * 34 + Math.sin( secValNum * 2 + fizIndNum ) * uniPixNum * 2; // What: Fizz X-Coordinate Number. Why: The fizz spreads across the rim and wavers. How: This gives each a spot of its own and sways it.


			canCotObj.globalAlpha = Math.min( 1, secValNum ) * Math.sin( risFraNum * Math.PI ) * cdnPowFun( -1 ); // What: Fizz Alpha Assignment. Why: The fizz comes and goes softly. How: This fades it in and out along its rise, up to about three quarters. // Core-Design-Number to the Power of -1 ~= 0.755

			canCotObj.drawImage( sprCanArr[ fizIndNum % 3 ], fizXcoNum - fizRadNum, rimYcoNum - risFraNum * uniPixNum * 26 - fizRadNum, fizRadNum * 2, fizRadNum * 2 ); // What: Fizz Draw Call. Why: The bubble shows on the canvas. How: This copies its picture at its size and place.


		}



		canCotObj.globalAlpha = 1; // What: Full Alpha Assignment. Why: The year is solid. How: This ends the fizz's fade.



		for ( const pacBubObj of pacBubArr ) { // What: Year Bubble Loop. Why: The bubbles draw the year. How: This places each one between its rim and its digit.


			const fliFraNum = Math.min( 1, ( secValNum - pacBubObj.delNum ) / fliSecNum ); // What: Flight Fraction Number. Why: A bubble's place depends on how far along it is. How: This is 0 as it leaves and 1 once it has settled.


			if ( fliFraNum <= 0 ) continue; // What: Waiting Guard. Why: A bubble that hasn't left yet doesn't show. How: This skips it.



			const easFraNum = fliFraNum * fliFraNum * ( 3 - 2 * fliFraNum );                              // What: Eased Fraction Number. Why: A bubble drifts off and settles gently. How: This eases the fraction at both ends.
			const [ rimXcoNum, rimYcoNum ] = rimPoiArr[ pacBubObj.souNum ];                               // What: Rim Coordinates. Why: The bubble rises from its glass. How: This is the middle of that glass's rim, across. // What: Rim Y-Coordinate Number. Why: The bubble starts at the rim. How: This is the rim's height on the canvas.
			const swaValNum = Math.sin( fliFraNum * Math.PI * 3 + pacBubObj.phaNum ) * ( 1 - easFraNum ); // What: Sway Value Number. Why: A bubble wavers as it rises. How: This swings it from side to side, less and less as it nears its place.


			const bobValNum = Math.sin( secValNum * cdnPowFun( 2 ) + pacBubObj.phaNum ) * easFraNum;                                                           // What: Bob Value Number. Why: The finished year is still alive. How: This lifts and lowers the bubble slowly once it's in place. // Core-Design-Number to the Power of 2 ~= 1.755
			const radPixNum = pacBubObj.radNum * uniPixNum * ( 0.3 + 0.7 * easFraNum );                                                                        // What: Radius Pixel Number. Why: Bubbles grow as they rise. How: This grows it from under a third of its size.
			const xcoValNum = rimXcoNum + ( yeaPoiArr[ 0 ] + pacBubObj.xcoNum * uniPixNum - rimXcoNum ) * easFraNum + swaValNum * uniPixNum * 14;              // What: X-Coordinate Value Number. Why: The bubble moves from its rim to its digit. How: This blends the two and adds the sway.
			const ycoValNum = rimYcoNum + ( yeaPoiArr[ 1 ] + pacBubObj.ycoNum * uniPixNum - rimYcoNum ) * easFraNum + bobValNum * uniPixNum * cdnPowFun( -1 ); // What: Y-Coordinate Value Number. Why: The bubble rises to its digit. How: This blends the two and adds the bob, under a unit either way. // Core-Design-Number to the Power of -1 ~= 0.755


			canCotObj.drawImage( sprCanArr[ pacBubObj.sprNum ], xcoValNum - radPixNum, ycoValNum - radPixNum, radPixNum * 2, radPixNum * 2 ); // What: Bubble Draw Call. Why: The bubble shows on the canvas. How: This copies its picture at its size and place.


		}


	};

	// #endregion draFraFun



	// #region Frame Loop

	let aniFraNum = 0; // What: Animation Frame Number. Why: Stopping the bubbles has to cancel the next frame. How: This holds the pending frame's ID.
	let preTimNum = 0; // What: Previous Time Number. Why: The seconds count up by each frame's length. How: This holds the last frame's timestamp, 0 before the first.
	let secCouNum = 0; // What: Second Count Number. Why: Every bubble's place depends on it. How: This is how long ago the glasses clinked, 0 until they do.


	const steFraFun = ( curTimNum : number ) : void => { // What: Step Frame Function. Why: The bubbles move once per frame. How: This adds the frame's length to the count, draws the bubbles there, and asks for the next frame.


		if ( preTimNum ) secCouNum += Math.min( FRA_MAX_NUM, ( curTimNum - preTimNum ) / 1000 ); // What: Count Increase. Why: The first frame has nothing to measure from. How: This adds the seconds since the last frame, capped so a background tab doesn't jump.



		preTimNum = curTimNum; // What: Previous Time Assignment. Why: The next frame measures from this one. How: This keeps its timestamp.

		draFraFun( secCouNum ); // What: Draw Call. Why: The bubbles have moved. How: This draws them where they are now.

		aniFraNum = requestAnimationFrame( steFraFun ); // What: Next Frame Request. Why: The year keeps bobbing. How: This asks for the next frame and keeps its ID.


	};

	// #endregion Frame Loop



	const resObsObj = new ResizeObserver( () => { // What: Resize Observer Object. Why: The year has to follow its box when a phone is turned. How: This measures everything again and redraws the bubbles that are out, since resizing clears the canvas.


		meaCanFun(); // What: Remeasure Call. Why: The boxes have changed. How: This reads them again.


		if ( secCouNum > 0 ) draFraFun( secCouNum ); // What: Redraw Check. Why: Before the clink there's nothing to draw. How: This draws the bubbles at the current count.


	} );



	resObsObj.observe( bubCanEle );                // What: Canvas Observe Call. Why: The canvas follows the screen's size. How: This starts watching it.
	resObsObj.observe( yeaDivEle.parentElement! ); // What: Lettering Observe Call. Why: The year's box moves without changing size when the greeting under it wraps, as when its font arrives. How: This watches the block holding both, whose height changes with it. // What: Non-Null Note. Why: TypeScript can't see that the box has a parent. How: The card always renders it inside the lettering's block.



	return { // What: Bubble System Return. Why: The card decides when the bubbles rise and stop. How: This hands back the three functions.


		finFun : () => { // What: Finish Function. Why: Under reduced motion the year shows at once. How: This sets the count past the last bubble's flight and draws that moment.


			secCouNum = durSecFun( 'p10' ) + fliSecNum; // What: Finished Count Assignment. Why: The last bubble leaves after the longest delay and then flies. How: This is that moment. // Duration Animation Base Plus 10 ~= 2,626.0ms

			meaCanFun(); // What: Finish Measure Call. Why: The drawing can come before the observer's first report. How: This measures everything right away.

			draFraFun( secCouNum ); // What: Finish Draw Call. Why: The year is complete. How: This draws it once.


		},

		risFun : () => { // What: Rise Function. Why: The glasses have clinked. How: This measures where the rims came to rest and starts the frames.


			meaCanFun(); // What: Rise Measure Call. Why: The glasses glided in after the first measure. How: This finds their rims again.

			aniFraNum = requestAnimationFrame( steFraFun ); // What: First Frame Request. Why: The bubbles start rising. How: This asks for the first frame and keeps its ID.


		},

		stoFun : () => { // What: Stop Function. Why: The bubbles must not outlive the card. How: This cancels the pending frame and stops measuring.


			cancelAnimationFrame( aniFraNum ); // What: Frame Cancel Call. Why: The loop must not run after the card is gone. How: This cancels the next frame.

			resObsObj.disconnect(); // What: Observer Disconnect Call. Why: Nothing needs measuring any longer. How: This stops watching both boxes.


		}


	};


};

// #endregion staBubFun

// #endregion Helpers



// #region Exports

export { staBubFun }; // What: Named Export. Why: The card starts its bubbles with it. How: This exports the function by name.

// #endregion Exports


