


// #region Imports

import { elpRecFun } from '../../ui/shape-record.ts'; // What: Ellipse Record Function. Why: Faces, bells, and bubbles are round. How: This draws an ellipse as a shape record.
import { shaRecFun } from '../../ui/shape-record.ts'; // What: Shape Record Function. Why: Every piece is painted from flat shapes. How: This pairs a color token with a path.


import type { ShaRecTyp } from '../../ui/shape-record.ts'; // What: Shape Record Type. Why: Each piece is a list of shapes. How: This types them.

// #endregion Imports



/**
 * elf-drawing.ts = Elf Drawing
 *
 * @summary
 * The Merry Elfmas card's drawing, as SVG path data: Santa on his throne with
 * a big elf leaning in to sniff him, the smell between them, the elf's face
 * that peeks up at the end, and the two speech bubbles. Each piece is a list
 * of flat shapes, painted in order, each with its own color token. Every
 * number is a coordinate in its drawing's own box, which scales with the SVG,
 * so none sits on the design scale.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

const ELF_SHA_ARR : ShaRecTyp[] = [ // What: Elf Shapes Array. Why: A big elf leans in to sniff Santa. How: These draw him over Santa's side, from his stockings to his hat.


	shaRecFun( '--elf-red-col', 'M 518 540 H 558 V 694 H 518 Z M 576 540 H 616 V 694 H 576 Z' ),                                         // What: Stockings. Why: The elf wears long stockings. How: This draws both legs in red.
	shaRecFun( '--elf-whi-col', 'M 518 586 H 558 V 604 H 518 Z M 518 622 H 558 V 640 H 518 Z M 518 658 H 558 V 676 H 518 Z M 576 586 H 616 V 604 H 576 Z M 576 622 H 616 V 640 H 576 Z M 576 658 H 616 V 676 H 576 Z' ), // What: Stocking Stripes. Why: The stockings are striped. How: This bands each leg in white.
	shaRecFun( '--elf-brd-col', 'M 560 712 H 496 C 476 712 466 698 474 682 C 478 692 486 694 498 692 C 510 690 516 684 522 678 H 556 C 562 688 563 700 560 712 Z M 576 712 H 638 C 658 712 666 698 658 682 C 654 692 646 694 636 692 C 624 690 618 684 612 678 H 580 C 574 688 573 700 576 712 Z' ), // What: Shoes. Why: An elf's toes curl. How: This draws both shoes, each toe turned up.
	elpRecFun( '--elf-gol-col', 474, 680, 7, 7 ),                                                                                        // What: Near Shoe Bell. Why: An elf's shoes jingle. How: This hangs a bell on the near toe.
	elpRecFun( '--elf-gol-col', 658, 680, 7, 7 ),                                                                                        // What: Far Shoe Bell. Why: An elf's shoes jingle. How: This hangs a bell on the far toe.
	shaRecFun( '--elf-grd-col', 'M 604 350 C 634 362 654 408 658 452 L 630 462 C 622 420 610 392 592 378 Z' ),                           // What: Far Arm. Why: His far arm hangs behind him. How: This draws it a shade deeper than his coat.
	elpRecFun( '--elf-ski-col', 645, 466, 16, 16 ),                                                                                      // What: Far Hand. Why: The arm needs a hand. How: This ends it.
	shaRecFun( '--elf-gre-col', 'M 478 352 C 500 332 584 330 608 350 C 634 410 648 488 654 560 H 472 C 470 486 468 414 478 352 Z' ),     // What: Coat. Why: The elf wears a long green coat. How: This draws it leaning in toward Santa.
	shaRecFun( '--elf-whi-col', 'M 466 548 H 658 C 668 548 668 574 658 574 H 466 C 456 574 456 548 466 548 Z' ),                         // What: Coat Hem. Why: The coat is trimmed in fluff. How: This rounds off its bottom edge.
	shaRecFun( '--elf-ink-col', 'M 469 470 H 641 L 645 500 H 468 Z' ),                                                                   // What: Belt. Why: The coat is belted. How: This wraps it at the waist.
	shaRecFun( '--elf-gol-col', 'M 534 464 H 572 V 506 H 534 Z M 542 472 V 498 H 564 V 472 Z' ),                                         // What: Buckle. Why: The belt has a big buckle. How: This draws its gold frame, the belt showing through.
	shaRecFun( '--elf-grd-col', 'M 480 350 C 506 356 512 378 504 402 C 498 428 490 450 482 472 L 450 462 C 452 424 460 382 480 350 Z' ), // What: Near Arm. Why: His near arm hangs toward the throne. How: This draws it over his coat, a shade deeper.
	elpRecFun( '--elf-ski-col', 464, 478, 17, 17 ),                                                                                      // What: Near Hand. Why: The arm needs a hand. How: This ends it.
	shaRecFun( '--elf-red-col', 'M 462 336 C 498 318 580 322 616 350 L 606 374 L 588 358 L 572 378 L 552 358 L 534 378 L 514 358 L 496 374 L 484 354 L 468 362 Z' ), // What: Collar. Why: The elf has a collar of his own. How: This cuts it in red points around his neck.
	elpRecFun( '--elf-ski-col', 506, 292, 49, 54 ),                                                                                      // What: Head. Why: The elf leans his face in. How: This draws it in profile over the collar.
	shaRecFun( '--elf-hai-col', 'M 510 246 C 542 240 562 258 562 286 C 560 306 552 318 542 326 C 544 306 536 292 526 284 C 530 272 522 260 510 260 Z' ), // What: Hair. Why: The elf is a redhead. How: This tucks ginger hair behind his cheek, under his hat.
	shaRecFun( '--elf-ski-col', 'M 530 304 C 526 286 538 276 552 278 C 564 278 580 272 592 262 C 592 286 576 310 554 320 C 542 324 532 316 530 304 Z' ), // What: Ear. Why: Elves have pointed ears. How: This points the one we can see back from his cheek, over his hair and under his hat.
	shaRecFun( '--elf-pin-col', 'M 539 304 C 537 294 544 287 554 288 C 564 288 572 285 579 280 C 575 294 566 304 552 310 C 545 312 540 310 539 304 Z' ), // What: Ear Lining. Why: The ear is pinker inside, like the finale's. How: This lines it.
	elpRecFun( '--elf-pin-col', 506, 312, 12, 8 ),                                                                                       // What: Cheek. Why: The elf is rosy. How: This blushes the cheek nearest us.
	elpRecFun( '--elf-sks-col', 459, 300, 12, 10 ),                                                                                      // What: Nose. Why: He's sniffing. How: This points his nose at Santa.
	shaRecFun( '--elf-ink-col', 'M 470 284 Q 480 298 492 284 L 494 287 Q 480 304 468 287 Z M 504 282 Q 514 296 526 282 L 528 285 Q 514 302 502 285 Z' ), // What: Closed Eyes. Why: He's concentrating on the smell. How: This shuts both eyes in a curve.
	shaRecFun( '--elf-ink-col', 'M 474 320 Q 486 332 500 318 L 502 321 Q 486 338 472 323 Z' ),                                           // What: Mouth. Why: He's pleased with himself. How: This curls a small smile.
	shaRecFun( '--elf-gre-col', 'M 454 266 C 466 224 522 176 576 164 C 608 156 636 150 652 148 C 642 178 616 224 564 260 C 526 250 486 254 454 266 Z' ), // What: Hat. Why: The elf has a pointy green hat. How: This sweeps it back from his forehead.
	shaRecFun( '--elf-red-col', 'M 448 264 C 480 244 530 240 566 252 C 574 256 570 274 562 272 C 526 260 486 262 456 280 C 446 282 442 268 448 264 Z' ), // What: Hat Band. Why: The hat matches his collar. How: This wraps its edge in red.
	elpRecFun( '--elf-gol-col', 652, 148, 13, 13 )                                                                                       // What: Hat Bell. Why: The hat jingles too. How: This hangs a bell on its tip.


];

// #region facBubFun

/**
 * facBubFun = Face Bubble Function
 *
 * @summary
 * The finale's speech bubble, in a 400 by 200 box, with its pointer wherever
 * the layout needs it: a flat shadow of the pointer and the body, a few
 * units lower, then both again in white. The pointer comes before the body
 * each time, so the body covers its base and the two read as one shape.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param poiPatStr - Pointer Path String: The pointer's path.
 * @param shaPatStr - Shadow Path String: The same path, 5 units lower.
 *
 * @returns The bubble's shapes, from the back to the front.
 *
 * @example
 * ```ts
 * facBubFun('M 92 128 ... Z', 'M 92 133 ... Z') // => [ { colStr, ... }, ... ]
 * ```
 *
*/

const facBubFun = ( poiPatStr : string, shaPatStr : string ) : ShaRecTyp[] => [ // What: Face Bubble Function. Why: The bubble sits above the face on a wide screen and beside it on any other, so its pointer differs. How: This draws the same body around either pointer.


	shaRecFun( '--elf-sha-col', shaPatStr ),        // What: Face Bubble Pointer Shadow. Why: A white bubble would fade into the pale wall. How: This repeats the pointer a few units lower, in a shade of the wall.
	elpRecFun( '--elf-sha-col', 220, 93, 170, 78 ), // What: Face Bubble Body Shadow. Why: A white bubble would fade into the pale wall. How: This repeats the body a few units lower, in a shade of the wall.
	shaRecFun( '--elf-whi-col', poiPatStr ),        // What: Face Bubble Pointer. Why: The bubble belongs to the face. How: This draws the pointer it's given.
	elpRecFun( '--elf-whi-col', 220, 88, 170, 78 )  // What: Face Bubble Body. Why: The line needs room. How: This draws a wide oval.


];

// #endregion facBubFun



const FAC_ABO_ARR = facBubFun( 'M 106 138 L 58 246 L 160 156 Z', 'M 106 143 L 58 251 L 160 161 Z' ); // What: Face Above Array. Why: On a wide screen the bubble sits above the face. How: This points it down at his hat.
const FAC_BES_ARR = facBubFun( 'M 92 128 L 20 196 L 132 152 Z', 'M 92 133 L 20 201 L 132 157 Z' );   // What: Face Beside Array. Why: On an upright or short screen the bubble sits beside the face. How: This points it down and left at him.

const FAC_SHA_ARR : ShaRecTyp[] = [ // What: Face Shapes Array. Why: The elf's big grinning face peeks up at the end. How: These draw it without its mouth and hat, which move on their own, in a 300 by 330 box.


	shaRecFun( '--elf-gre-col', 'M 24 334 C 30 296 70 270 150 270 C 230 270 270 296 276 334 Z' ),                                              // What: Shoulders. Why: The face needs something under it. How: This draws the top of his green coat.
	shaRecFun( '--elf-red-col', 'M 74 284 C 110 266 190 266 226 284 L 218 316 L 196 296 L 174 322 L 150 298 L 126 322 L 104 296 L 82 316 Z' ), // What: Face Collar. Why: He wears the same collar as in the scene. How: This cuts its red points under his chin.
	shaRecFun( '--elf-ski-col', 'M 78 176 C 56 160 36 150 20 146 C 26 182 46 214 76 226 Z M 222 176 C 244 160 264 150 280 146 C 274 182 254 214 224 226 Z' ), // What: Ears. Why: Elves have pointed ears. How: This points one out on each side.
	shaRecFun( '--elf-pin-col', 'M 72 184 C 58 172 46 166 36 162 C 42 184 54 202 72 210 Z M 228 184 C 242 172 254 166 264 162 C 258 184 246 202 228 210 Z' ), // What: Ear Linings. Why: The ears are pinker inside. How: This lines both.
	elpRecFun( '--elf-ski-col', 150, 195, 90, 98 ),                                                                                            // What: Face. Why: The face is round and cheerful. How: This fills it with skin.
	shaRecFun( '--elf-hai-col', 'M 60 196 C 54 140 88 102 150 102 C 212 102 246 140 240 196 C 232 180 226 162 216 148 C 176 158 124 158 84 148 C 74 162 68 180 60 196 Z' ), // What: Face Hair. Why: He's a redhead here too. How: This frames his forehead under the hat.
	elpRecFun( '--elf-whi-col', 115, 188, 18, 21 ),                                                                                            // What: Left Eye. Why: His eyes are wide open. How: This draws the left one's white.
	elpRecFun( '--elf-whi-col', 185, 188, 18, 21 ),                                                                                            // What: Right Eye. Why: His eyes are wide open. How: This draws the right one's white.
	elpRecFun( '--elf-ink-col', 118, 190, 8, 9 ),                                                                                              // What: Left Pupil. Why: He's looking right at you. How: This sets the left pupil.
	elpRecFun( '--elf-ink-col', 182, 190, 8, 9 ),                                                                                              // What: Right Pupil. Why: He's looking right at you. How: This sets the right pupil.
	shaRecFun( '--elf-hai-col', 'M 96 160 Q 115 144 134 158 L 132 164 Q 115 152 99 166 Z M 166 158 Q 185 144 204 160 L 201 166 Q 185 152 168 164 Z' ), // What: Eyebrows. Why: He's delighted. How: This raises both.
	elpRecFun( '--elf-pin-col', 88, 232, 17, 12 ),                                                                                             // What: Left Cheek. Why: He's rosy. How: This blushes the left cheek.
	elpRecFun( '--elf-pin-col', 212, 232, 17, 12 ),                                                                                            // What: Right Cheek. Why: He's rosy. How: This blushes the right cheek.
	elpRecFun( '--elf-sks-col', 150, 215, 14, 11 ),                                                                                            // What: Face Nose. Why: The face needs a nose. How: This draws a small round one.
	shaRecFun( '--elf-hai-col', 'M 78 214 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0 Z M 92 210 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0 Z M 203 210 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0 Z M 217 214 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0 Z' ) // What: Freckles. Why: Redheads freckle. How: This dots two over each cheek.


];

const HAT_SHA_ARR : ShaRecTyp[] = [ // What: Hat Shapes Array. Why: The face's hat bobs on its own. How: These draw it, its band, and its bell.


	shaRecFun( '--elf-gre-col', 'M 56 132 C 74 88 130 56 200 48 C 236 42 264 32 286 20 C 282 58 268 94 244 122 C 180 108 112 112 56 132 Z' ),      // What: Face Hat. Why: The hat flops to one side. How: This sweeps it up to its tip at the right.
	shaRecFun( '--elf-red-col', 'M 54 120 C 114 100 186 96 248 106 C 258 108 258 132 248 132 C 186 122 116 126 58 146 C 46 148 44 124 54 120 Z' ), // What: Face Hat Band. Why: The hat matches his collar. How: This wraps its edge in red.
	elpRecFun( '--elf-gol-col', 286, 22, 15, 15 )                                                                                                  // What: Face Hat Bell. Why: The hat jingles. How: This hangs a bell on its tip.


];

const MOU_SHA_ARR : ShaRecTyp[] = [ // What: Mouth Shapes Array. Why: The face's grin widens on its own. How: These draw the open mouth and its teeth.


	shaRecFun( '--elf-crm-col', 'M 98 244 Q 150 256 202 244 C 198 272 176 286 150 286 C 124 286 102 272 98 244 Z' ),                    // What: Grin. Why: He's smiling as wide as he can. How: This opens the mouth in a deep curve.
	shaRecFun( '--elf-whi-col', 'M 104 247 Q 150 257 196 247 C 194 256 192 260 188 264 Q 150 270 112 264 C 108 260 106 256 104 247 Z' ) // What: Teeth. Why: A grin that wide shows teeth. How: This fills its top.


];

const SAN_SHA_ARR : ShaRecTyp[] = [ // What: Santa Shapes Array. Why: Santa sits on a gold throne. How: These draw the rug, the throne, then Santa from his suit to his hat, later shapes over earlier ones, in an 800 by 760 box.


	elpRecFun( '--elf-rug-col', 400, 712, 400, 34 ),                                                                                             // What: Rug. Why: The throne and the elf share a rug. How: This lays it under both.
	elpRecFun( '--elf-rul-col', 400, 711, 356, 26 ),                                                                                             // What: Rug Middle. Why: The rug has a border. How: This fills its paler middle.
	shaRecFun( '--elf-god-col', 'M 136 630 V 330 C 136 264 210 236 300 234 C 390 236 464 264 464 330 V 630 Z' ),                                 // What: Throne Frame. Why: The throne is gold. How: This draws its tall, rounded back.
	shaRecFun( '--elf-crm-col', 'M 160 620 V 338 C 160 286 226 262 300 260 C 374 262 440 286 440 338 V 620 Z' ),                                 // What: Throne Cushion Back. Why: The back is padded. How: This fills it with crimson inside the frame.
	elpRecFun( '--elf-gol-col', 136, 318, 15, 15 ),                                                                                              // What: Throne Knob. Why: The throne is showy. How: This sets a gold knob on its left shoulder; the elf stands over the right one, so it isn't drawn.
	shaRecFun( '--elf-god-col', 'M 146 600 H 190 L 184 712 H 152 Z M 410 600 H 454 L 448 712 H 416 Z' ),                                         // What: Throne Legs. Why: The throne stands on two legs in front. How: This draws both.
	shaRecFun( '--elf-crm-col', 'M 136 548 H 464 C 484 548 484 608 464 608 H 136 C 116 608 116 548 136 548 Z' ),                                 // What: Throne Seat. Why: Santa needs somewhere to sit. How: This draws its cushion.
	shaRecFun( '--elf-gol-col', 'M 122 462 H 182 C 196 462 200 474 198 486 V 552 H 112 V 486 C 108 474 112 462 122 462 Z M 418 462 H 478 C 488 462 492 474 488 486 V 552 H 402 V 486 C 400 474 404 462 418 462 Z' ), // What: Throne Arms. Why: The throne has arms. How: This draws both, in front of its back.
	shaRecFun( '--elf-red-col', 'M 300 372 C 372 372 412 430 416 520 C 418 566 396 604 300 608 C 204 604 182 566 184 520 C 188 430 228 372 300 372 Z' ), // What: Suit. Why: Santa's suit is red. How: This draws his round middle.
	shaRecFun( '--elf-red-col', 'M 206 586 C 206 576 282 576 284 590 L 278 684 H 214 Z M 316 590 C 318 576 394 576 394 586 L 386 684 H 322 Z' ), // What: Suit Legs. Why: Santa sits with his knees apart. How: This drops both legs from the seat.
	shaRecFun( '--elf-red-col', 'M 282 600 H 318 V 640 H 282 Z' ),                                                                               // What: Suit Lap. Why: The legs join at his lap. How: This fills the gap between them.
	shaRecFun( '--elf-rdd-col', 'M 296 608 H 304 L 318 684 H 282 Z' ),                                                                           // What: Suit Leg Shadow. Why: The gap between the legs is in shade. How: This darkens it.
	shaRecFun( '--elf-whi-col', 'M 210 664 H 282 C 290 664 290 684 282 684 H 210 C 202 684 202 664 210 664 Z M 318 664 H 390 C 398 664 398 684 390 684 H 318 C 310 684 310 664 318 664 Z' ), // What: Leg Cuffs. Why: The suit is trimmed in fluff. How: This cuffs both legs.
	shaRecFun( '--elf-ink-col', 'M 276 682 V 714 H 196 C 190 694 206 684 222 682 Z M 324 682 V 714 H 404 C 410 694 394 684 378 682 Z' ),         // What: Boots. Why: Santa wears black boots. How: This draws both, toes out.
	shaRecFun( '--elf-whi-col', 'M 288 400 H 312 V 600 H 288 Z' ),                                                                               // What: Suit Trim. Why: The suit closes with a fluffy edge. How: This runs it down his front.
	shaRecFun( '--elf-ink-col', 'M 186 500 C 260 516 340 516 414 500 L 416 534 C 340 550 260 550 184 534 Z' ),                                   // What: Santa Belt. Why: Santa's belt strains a little. How: This curves it around his middle.
	shaRecFun( '--elf-gol-col', 'M 278 500 H 322 V 550 H 278 Z M 288 510 V 540 H 312 V 510 Z' ),                                                 // What: Santa Buckle. Why: The belt has a gold buckle. How: This draws its frame, the belt showing through.
	shaRecFun( '--elf-rdd-col', 'M 226 408 C 188 410 164 456 160 524 L 206 532 C 212 492 226 464 244 446 Z M 374 408 C 412 410 436 456 440 524 L 394 532 C 388 492 374 464 356 446 Z' ), // What: Sleeves. Why: Santa rests his arms on the throne. How: This draws both, a shade deeper than his suit.
	shaRecFun( '--elf-whi-col', 'M 156 514 L 210 522 C 218 524 216 544 208 542 L 154 534 C 146 532 148 512 156 514 Z M 444 514 L 390 522 C 382 524 384 544 392 542 L 446 534 C 454 532 452 512 444 514 Z' ), // What: Sleeve Cuffs. Why: The sleeves are trimmed too. How: This cuffs both.
	elpRecFun( '--elf-ink-col', 184, 554, 25, 20 ),                                                                                              // What: Left Mitten. Why: Santa wears black mittens. How: This ends his left arm.
	elpRecFun( '--elf-ink-col', 416, 554, 25, 20 ),                                                                                              // What: Right Mitten. Why: Santa wears black mittens. How: This ends his right arm.
	elpRecFun( '--elf-ski-col', 300, 340, 57, 58 ),                                                                                              // What: Santa Face. Why: Santa's face shows over his beard. How: This fills it with skin.
	shaRecFun( '--elf-whi-col', 'M 238 326 C 226 384 238 448 300 474 C 362 448 374 384 362 326 C 354 346 336 356 300 356 C 264 356 246 346 238 326 Z' ), // What: Beard. Why: Santa has a full white beard. How: This hangs it from ear to ear.
	shaRecFun( '--elf-crm-col', 'M 284 384 Q 300 396 316 384 Q 312 400 300 400 Q 288 400 284 384 Z' ),                                           // What: Santa Mouth. Why: Santa is caught off guard. How: This opens a small mouth in the beard.
	shaRecFun( '--elf-trm-col', 'M 300 362 C 284 352 262 358 250 376 C 268 388 290 386 300 374 C 310 386 332 388 350 376 C 338 358 316 352 300 362 Z' ), // What: Mustache. Why: Santa has a mustache to match. How: This curls it over his mouth, a shade off white.
	elpRecFun( '--elf-pin-col', 262, 344, 11, 8 ),                                                                                               // What: Santa Left Cheek. Why: Santa is rosy. How: This blushes his left cheek.
	elpRecFun( '--elf-pin-col', 338, 344, 11, 8 ),                                                                                               // What: Santa Right Cheek. Why: Santa is rosy. How: This blushes his right cheek.
	elpRecFun( '--elf-sks-col', 300, 350, 12, 10 ),                                                                                              // What: Santa Nose. Why: Santa has a round nose. How: This sets it over the mustache.
	elpRecFun( '--elf-ink-col', 282, 330, 5.5, 6.5 ),                                                                                            // What: Santa Left Eye. Why: Santa isn't sure about this. How: This dots his left eye.
	elpRecFun( '--elf-ink-col', 322, 330, 5.5, 6.5 ),                                                                                            // What: Santa Right Eye. Why: He's looking toward the elf. How: This dots his right eye, a little off center.
	shaRecFun( '--elf-red-col', 'M 240 300 C 240 252 282 230 322 236 C 348 242 362 270 362 300 Z M 218 286 L 200 280 C 206 250 236 236 285 240 L 285 276 L 254 265 C 240 262 222 268 218 286 Z' ), // What: Santa Hat. Why: Santa wears his hat. How: This draws it with its tip flopped to the left.
	shaRecFun( '--elf-whi-col', 'M 240 290 H 360 C 374 290 374 318 360 318 H 240 C 226 318 226 290 240 290 Z' ),                                 // What: Santa Hat Brim. Why: The hat is trimmed in fluff. How: This wraps its edge.
	elpRecFun( '--elf-whi-col', 207, 286, 17, 17 )                                                                                               // What: Santa Hat Pompom. Why: The hat ends in a pompom. How: This hangs it from the tip.


];

const SCE_BUB_ARR : ShaRecTyp[] = [ // What: Scene Bubble Array. Why: The elf tells Santa off in a bubble. How: These draw its flat shadow, then its pointer, down at the elf, and its round body, in the scene's own box.


	shaRecFun( '--elf-sha-col', 'M 350 187 L 448 253 L 410 175 Z' ), // What: Scene Bubble Pointer Shadow. Why: A white bubble would fade into the pale wall. How: This repeats the pointer a few units lower, in a shade of the wall.
	elpRecFun( '--elf-sha-col', 258, 115, 243, 95 ),                 // What: Scene Bubble Body Shadow. Why: A white bubble would fade into the pale wall. How: This repeats the body a few units lower, in a shade of the wall.
	shaRecFun( '--elf-whi-col', 'M 350 180 L 448 246 L 410 168 Z' ), // What: Scene Bubble Pointer. Why: The bubble belongs to the elf. How: This points down and right at him.
	elpRecFun( '--elf-whi-col', 258, 108, 243, 95 )                  // What: Scene Bubble Body. Why: The line needs room. How: This draws a wide oval.


];

const SME_SHA_ARR : ShaRecTyp[] = [ // What: Smell Shapes Array. Why: Something smells of lunch, and each line of it drifts on its own. How: These draw two wavy lines between Santa and the elf's nose.


	shaRecFun( '--elf-sme-col', 'M 382 290 Q 390 278 398 290 T 414 290 T 428 290 L 428 295 Q 421 283 414 295 T 398 295 T 382 295 Z' ), // What: Upper Smell Line. Why: The elf is following a smell. How: This waves over the lower one.
	shaRecFun( '--elf-sme-col', 'M 384 310 Q 392 298 400 310 T 416 310 T 430 310 L 430 315 Q 423 303 416 315 T 400 315 T 384 315 Z' )  // What: Lower Smell Line. Why: One line alone would read as a stray mark. How: This waves just under the first.


];

// #endregion Helpers



// #region Exports

export { ELF_SHA_ARR, FAC_ABO_ARR, FAC_BES_ARR, FAC_SHA_ARR, HAT_SHA_ARR, MOU_SHA_ARR, SAN_SHA_ARR, SCE_BUB_ARR, SME_SHA_ARR }; // What: Named Exports. Why: The card paints the scene and the face from these. How: This exports every piece's shapes.

// #endregion Exports


