


/**
 * card-data.ts = Card Data
 *
 * @summary
 * The catalog of every greeting card the site offers, in the order the Gallery
 * shows them, as plain data, and the occasions and holidays they're grouped
 * by. It holds no components or images, so the build can read it too, writing
 * each card's own page from it with the card's title, description, and link
 * preview. ui/cards.ts adds each card's component and tile preview to make the
 * catalog the pages read.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type HolNamTyp = 'Christmas' | 'Festivus' | 'Fourth of July' | 'Halloween' | 'New Year' | 'Thanksgiving'; // What: Holiday Name Type. Why: A Holiday card also belongs to one holiday the Gallery can filter by. How: This lists the holiday names.
type OccNamTyp = 'Birthday' | 'Family' | 'Holiday' | 'Sports';                                            // What: Occasion Name Type. Why: Every card belongs to one occasion the Gallery can filter by. How: This lists the occasion names.

// #endregion Types



// #region Constants

type CarDatTyp = { // What: Card Data Type. Why: Every card is described the same way wherever it's shown or built. How: This names each field a card's data holds.


	altStr : string,           // What: Alternative String. Why: The card's images need a description for screen readers. How: Each tile's preview and the card's link preview read it as their alt text.
	cusBoo : boolean,          // What: Customizable Boolean. Why: Only some cards can show a recipient's name. How: The share dialog offers its name field when this is true, and adds the name to the card's link as ?name=.
	desStr : string,           // What: Description String. Why: A tile says what the card is like. How: The tile shows it under the title.
	froBoo : boolean,          // What: From Boolean. Why: Only some cards can be signed with the sender's name. How: The share dialog offers its sender field when this is true, and adds the name to the card's link as ?from=.
	holStr : HolNamTyp | null, // What: Holiday String. Why: A Holiday card also belongs to one holiday, which the Gallery can filter by on its own. How: This names the card's holiday, or is null for a card that isn't a Holiday card.
	lisBoo : boolean,          // What: Listed Boolean. Why: A card can live at its own address without being shown in the Gallery or on Home. How: Only cards with this true are listed.
	occStr : OccNamTyp,        // What: Occasion String. Why: The Gallery groups cards by occasion. How: This names the card's occasion.
	seaStr : string,           // What: Search String. Why: A card's own page needs a search and link preview description of 120 to 125 characters, which the tile's shorter description doesn't fill. How: The card's built page carries it, and the card's page swaps it into the description tag while it shows.
	sluStr : string,           // What: Slug String. Why: Every card has its own address. How: The card opens at this path, such as /happy-birthday.
	socStr : string,           // What: Social String. Why: A card's link preview image needs a fixed address, and a changed image needs a new name, since apps cache previews. How: This is the image's file name in public/social/, named after the card's address, its extension saying whether it's a PNG or a JPEG.
	titStr : string            // What: Title String. Why: Every card has a name. How: Tiles, the share dialog, the card's page title, and its link preview show it.


};

// #region CAR_DAT_ARR

/**
 * CAR_DAT_ARR = Card Data Array
 *
 * @summary
 * Every card the site offers, one row per card in the order the Gallery
 * lists them. Each row has the same fields, described one by one on
 * CarDatTyp above: altStr, cusBoo, desStr, froBoo, holStr, lisBoo, occStr,
 * seaStr, sluStr, socStr, and titStr. The Father's Day prank stays unlisted,
 * reachable only by its own address. Both Christmas cards play one
 * component: the listed one is the snowy scene alone, and the unlisted
 * prank, made for the maker's own family, plays the fake hack first.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const CAR_DAT_ARR : CarDatTyp[] = [ // What: Card Data Array. Why: Every page that shows or opens a card, and the build that writes each card's page, read the same catalog. How: Each row describes one card.


	{ // What: Happy Birthday Card Row. Why: The birthday card can greet its recipient by name. How: Its link takes the name as ?name=.


		cusBoo : true,
		froBoo : false,
		holStr : null,
		lisBoo : true,
		occStr : 'Birthday',
		sluStr : 'happy-birthday',
		socStr : 'happy-birthday-2.jpg',
		titStr : 'Happy Birthday',

		altStr : 'The Happy Birthday card, with its greeting over a festive scene.',
		desStr : 'An animated birthday card with confetti, balloons, and a message, made out to them by name.',
		seaStr : 'Send an animated Happy Birthday card with confetti, balloons, and their own name on it. Free to share with a single link.'


	},

	{ // What: Mother's Day Card Row. Why: The Mother's Day card celebrates mothers. How: Its page plays the card full screen.


		cusBoo : false,
		froBoo : false,
		holStr : null,
		lisBoo : true,
		occStr : 'Family',
		sluStr : 'mothers-day',
		socStr : 'mothers-day-2.jpg',
		titStr : 'Mother’s Day',

		altStr : 'The Mother’s Day card’s closing mosaic of family photos under its greeting.',
		desStr : 'A heartfelt thank-you to mothers, typed line by line, with family photos opening in hearts.',
		seaStr : 'Send an animated Mother’s Day card that thanks mom for everything, with heartfelt words and family photos. Free to share.'


	},

	{ // What: Father's Day Card Row. Why: The Father's Day card celebrates fathers. How: Its page plays the card full screen.


		cusBoo : false,
		froBoo : false,
		holStr : null,
		lisBoo : true,
		occStr : 'Family',
		sluStr : 'fathers-day',
		socStr : 'fathers-day-2.jpg',
		titStr : 'Father’s Day',

		altStr : 'The Father’s Day card’s closing mosaic of family photos under its greeting.',
		desStr : 'A heartfelt thank-you to fathers, typed line by line, with family photos opening in hearts.',
		seaStr : 'Send an animated Father’s Day card that thanks dad for everything, with heartfelt words and family photos. Free to share.'


	},

	{ // What: Up Past Midnight Card Row. Why: An owl who means to see the new year in can be made out to them and signed with the sender's name. How: Its link takes the names as ?name= and ?from=, and the card names the year from the visitor's clock.


		cusBoo : true,
		froBoo : true,
		holStr : 'New Year',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'up-past-midnight',
		socStr : 'up-past-midnight.png',
		titStr : 'Up Past Midnight',

		altStr : 'The Up Past Midnight card, an owl in a party hat on his couch, blowing a horn under its greeting.',
		desStr : 'A sleepy owl swears he’ll stay up till midnight, and almost does. Made out to them and signed by you.',
		seaStr : 'Send an animated New Year card: a sleepy owl in a party hat swears he’ll stay up till midnight. Made out to them and signed.'


	},

	{ // What: Midnight Countdown Card Row. Why: The year's last ten seconds can be made out to someone and signed with the sender's name. How: Its link takes the names as ?name= and ?from=, and the card names the year from the visitor's clock.


		cusBoo : true,
		froBoo : true,
		holStr : 'New Year',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'midnight-countdown',
		socStr : 'midnight-countdown.png',
		titStr : 'Midnight Countdown',

		altStr : 'The Midnight Countdown card, a lit ball on a city rooftop with fireworks behind its greeting.',
		desStr : 'The ball drops, the clock counts down from ten, and the year rolls over. Made out to them and signed by you.',
		seaStr : 'Send an animated New Year card: the clock counts down, the ball drops, and fireworks light the city. Add both of your names.'


	},

	{ // What: Champagne Toast Card Row. Why: A toast to the new year can be made out to someone and signed with the sender's name. How: Its link takes the names as ?name= and ?from=, and the card names the year from the visitor's clock.


		cusBoo : true,
		froBoo : true,
		holStr : 'New Year',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'champagne-toast',
		socStr : 'champagne-toast.jpg',
		titStr : 'Champagne Toast',

		altStr : 'The Champagne Toast card, two champagne glasses clinking under its greeting in gold script.',
		desStr : 'A cork pops, two glasses clink, and the bubbles spell out the year. Made out to them and signed by you.',
		seaStr : 'Send an animated New Year card: a cork pops, two glasses clink, and the bubbles spell out the year. Add both of your names.'


	},

	{ // What: Fourth Of July Card Row. Why: The Fourth of July card celebrates Independence Day. How: Its page plays the card full screen.


		cusBoo : false,
		froBoo : false,
		holStr : 'Fourth of July',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'fourth-of-july',
		socStr : 'fourth-of-july-2.png',
		titStr : 'Fourth of July',

		altStr : 'The Fourth of July card, with its greeting under a sky of fireworks.',
		desStr : 'An Independence Day celebration with fireworks and patriotic animations.',
		seaStr : 'Send an animated Fourth of July card with fireworks and patriotic flair to celebrate Independence Day. Free to share by link.'


	},

	{ // What: Happy Halloween Card Row. Why: The Halloween card brings a spooky greeting. How: Its page plays the card full screen.


		cusBoo : false,
		froBoo : false,
		holStr : 'Halloween',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'happy-halloween',
		socStr : 'happy-halloween-2.png',
		titStr : 'Happy Halloween',

		altStr : 'The Happy Halloween card, with its greeting in a spooky night scene.',
		desStr : 'A spooky Halloween card with eerie animations and effects.',
		seaStr : 'Send an animated Happy Halloween card with spooky effects and eerie animations to all your favorite ghouls. Free to share.'


	},

	{ // What: Happy Thanksgiving Card Row. Why: The Thanksgiving card brings a festive greeting. How: Its page plays the card full screen.


		cusBoo : false,
		froBoo : false,
		holStr : 'Thanksgiving',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'happy-thanksgiving',
		socStr : 'happy-thanksgiving-2.jpg',
		titStr : 'Happy Thanksgiving',

		altStr : 'The Happy Thanksgiving card, with its greeting in an autumn scene.',
		desStr : 'A festive Thanksgiving card with warm, autumn animations and effects.',
		seaStr : 'Send an animated Happy Thanksgiving card with warm autumn colors and festive animations. Free to share with a single link.'


	},

	{ // What: Turkeys Away Card Row. Why: A second Thanksgiving card plays a WKRP newscast, made out to the recipient by name. How: Its link takes the name as ?name=.


		cusBoo : true,
		froBoo : false,
		holStr : 'Thanksgiving',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'turkeys-away',
		socStr : 'turkeys-away-2.png',
		titStr : 'Turkeys Away',

		altStr : 'The Turkeys Away card, its station manager and a dazed turkey under a Merry Thanksgiving greeting.',
		desStr : 'A WKRP Thanksgiving newscast in pixel art: live turkeys dropped on the Pinedale mall, made out to them by name.',
		seaStr : 'Send an animated WKRP Turkeys Away card: live turkeys dropped on the Pinedale mall, made out to them by name. Free to share.'


	},

	{ // What: Merry Christmas Card Row. Why: The Christmas card's snowy scene is listed on its own, made out to them by name and signed with the sender's. How: Its link takes the names as ?name= and ?from=.


		cusBoo : true,
		froBoo : true,
		holStr : 'Christmas',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'merry-christmas',
		socStr : 'merry-christmas-3.jpg',
		titStr : 'Merry Christmas',

		altStr : 'The Merry Christmas card, with its greeting over a snowy cabin.',
		desStr : 'A snowy cabin with snow falling, wishing them a Merry Christmas by name and signed with yours.',
		seaStr : 'Send an animated Merry Christmas card with snow falling over a cozy cabin, made out to them and signed by you. Free to share.'


	},

	{ // What: Merry Ernest Christmas Card Row. Why: A Christmas card in tribute to Ernest Saves Christmas can be made out to them and signed with the sender's name. How: Its link takes the names as ?name= and ?from=.


		cusBoo : true,
		froBoo : true,
		holStr : 'Christmas',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'merry-ernest-christmas',
		socStr : 'merry-ernest-christmas.jpg',
		titStr : 'Merry Ernest Christmas',

		altStr : 'The Merry Ernest Christmas card, its greeting in string light colors over Ernest’s decorated house.',
		desStr : 'The house from Ernest Saves Christmas, all lit up, made out to them by name and signed with yours.',
		seaStr : 'Send an animated Merry Ernest Christmas card, his house all lit up and “Know what I mean, Vern?” Made out and signed by you.'


	},

	{ // What: Merry Elfmas Card Row. Why: A Christmas card in tribute to Elf can be made out to them and signed with the sender's name. How: Its link takes the names as ?name= and ?from=.


		cusBoo : true,
		froBoo : true,
		holStr : 'Christmas',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'merry-elfmas',
		socStr : 'merry-elfmas-2.png',
		titStr : 'Merry Elfmas',

		altStr : 'The Merry Elfmas card, a big elf in a pointy green hat sniffing Santa on his golden throne.',
		desStr : 'Santa on his throne and a big, suspicious elf sniffing him, made out to them and signed by you.',
		seaStr : 'Send an animated Merry Elfmas card: a big elf sniffs out Santa and tells him so. Made out to them by name and signed by you.'


	},

	{ // What: Merry Christmas Vacation Card Row. Why: A Christmas card in tribute to Christmas Vacation can be made out to them and signed with the sender's name. How: Its link takes the names as ?name= and ?from=.


		cusBoo : true,
		froBoo : true,
		holStr : 'Christmas',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'merry-christmas-vacation',
		socStr : 'merry-christmas-vacation.png',
		titStr : 'Merry Christmas Vacation',

		altStr : 'The Merry Christmas Vacation card, a guest in a bathrobe emptying an RV outside a lit-up window.',
		desStr : 'A silent winter’s morn, a bathrobe, and a full RV, made out to them and signed by you. Contains strong language.',
		seaStr : 'Send an animated Merry Christmas Vacation card: a winter’s morn, one bathrobe, and one full RV. Contains strong language.'


	},

	{ // What: Merry Christmas Story Card Row. Why: A Christmas card in tribute to A Christmas Story can be made out to them and signed with the sender's name. How: Its link takes the names as ?name= and ?from=.


		cusBoo : true,
		froBoo : true,
		holStr : 'Christmas',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'merry-christmas-story',
		socStr : 'merry-christmas-story.png',
		titStr : 'Merry Christmas Story',

		altStr : 'The Merry Christmas Story card, a frowning boy in a pink bunny suit by the Christmas tree.',
		desStr : 'Christmas morning, one pink bunny suit, and everyone’s opinion of it, made out to them and signed by you.',
		seaStr : 'Send an animated Merry Christmas Story card: a pink bunny suit on Christmas morning, and what the whole family thinks of it.'


	},

	{ // What: Merry Grumpmas Card Row. Why: A grump with a full planner can be made out to them and signed with the sender's name. How: Its link takes the names as ?name= and ?from=.


		cusBoo : true,
		froBoo : true,
		holStr : 'Christmas',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'merry-grumpmas',
		socStr : 'merry-grumpmas.png',
		titStr : 'Merry Grumpmas',

		altStr : 'The Merry Grumpmas card, a horned plum monster grinning over his planner in an armchair.',
		desStr : 'A grouchy monster, a very full planner, and room for one more plan, made out to them and signed by you.',
		seaStr : 'Send an animated Merry Grumpmas card: a grouchy monster reads out his very full planner, then finds room for Christmas cheer.'


	},

	{ // What: Happy Festivus Card Row. Why: A Festivus card in tribute to Seinfeld can be made out to them and signed with the sender's name. How: Its link takes the names as ?name= and ?from=.


		cusBoo : true,
		froBoo : true,
		holStr : 'Festivus',
		lisBoo : true,
		occStr : 'Holiday',
		sluStr : 'happy-festivus',
		socStr : 'happy-festivus.png',
		titStr : 'Happy Festivus',

		altStr : 'The Happy Festivus card, its green greeting over a meatloaf dinner and a bare pole.',
		desStr : 'An aluminum pole, a meatloaf dinner, and the airing of grievances, made out to them and signed by you.',
		seaStr : 'Send an animated Happy Festivus card: the aluminum pole, the meatloaf, and the airing of grievances. Made out and signed.'


	},

	{ // What: Border War 2026 Card Row. Why: A one-time card plays the 2026 Kansas and Missouri basketball game as a cartoon boxing match. How: Its page plays the card full screen.


		cusBoo : false,
		froBoo : false,
		holStr : null,
		lisBoo : true,
		occStr : 'Sports',
		sluStr : 'border-war-2026',
		socStr : 'border-war-2026.jpg',
		titStr : 'Border War 2026',

		altStr : 'The Border War 2026 card, a cartoon bird and tiger boxing in a ring under the final KU and MU score.',
		desStr : 'The 2026 KU vs. MU basketball game as a cartoon boxing match, with the score ticking up as the punches fly.',
		seaStr : 'Watch the 2026 Border War, KU vs. MU basketball, replayed as a cartoon boxing match, punch for punch with the score. Free.'


	},

	{ // What: Father's Day Special Card Row. Why: A playful second Father's Day card was never listed in TechGeek.support's gallery. How: It keeps its own address but stays out of the Gallery and Home.


		cusBoo : false,
		froBoo : false,
		holStr : null,
		lisBoo : false,
		occStr : 'Family',
		sluStr : 'fathers-day-prank',
		socStr : 'fathers-day-prank-2.jpg',
		titStr : 'Father’s Day Special',

		altStr : 'The special Father’s Day card, with its playful thank-you to fathers.',
		desStr : 'A playful Father’s Day card for a dad with a wild side.',
		seaStr : 'A playful animated Father’s Day card for a dad with a wild side, coded by hand and shared with a single link. Free to send.'


	},

	{ // What: Christmas Prank Card Row. Why: The full Christmas card, a fake hack before the snowy greeting, was made for the maker's own family, so it stays unlisted. How: It keeps its own address, and plays the Christmas card with its prank flag set.


		cusBoo : true,
		froBoo : true,
		holStr : 'Christmas',
		lisBoo : false,
		occStr : 'Holiday',
		sluStr : 'merry-christmas-prank',
		socStr : 'merry-christmas-prank-3.jpg',
		titStr : 'Christmas Prank',

		altStr : 'The Christmas Prank card, with its greeting over a snowy cabin.',
		desStr : 'A prank Christmas card: a fake hacked screen that glitches into a snowy cabin, made out to them by name.',
		seaStr : 'A prank Christmas card that opens on a fake hack and glitches into a snowy cabin greeting, coded by hand. Free to share.'


	}


];

// #endregion CAR_DAT_ARR



const GAL_SIZ_STR = '(max-width: 640px) calc(100vw - 53px), (max-width: 1024px) 43vw, (max-width: 1440px) 29vw, 418px'; // What: Gallery Sizes String. Why: The browser picks a preview's copy before it lays the page out, and the Gallery's raw page preloads its first preview with the same choice, so both read one string. How: This gives a Gallery tile's preview width at each screen width, as an image's sizes attribute reads it: the screen less the gutters and frame on a phone, 43% of the screen in two columns, 29% in three, and 418px above 1,440px, measured across the widths.

const HOL_NAM_ARR : HolNamTyp[] = [ 'New Year', 'Fourth of July', 'Halloween', 'Thanksgiving', 'Festivus', 'Christmas' ]; // What: Holiday Name Array. Why: The Gallery's filter offers every holiday too, in the order they fall in the year. How: The filter renders a button for each, after the occasions.
const OCC_NAM_ARR : OccNamTyp[] = [ 'Birthday', 'Family', 'Holiday', 'Sports' ];                                          // What: Occasion Name Array. Why: The Gallery's filter offers every occasion in a fixed order. How: The filter renders a button for each, after "All".

// #endregion Constants



// #region Exports

export { CAR_DAT_ARR, GAL_SIZ_STR, HOL_NAM_ARR, OCC_NAM_ARR, type CarDatTyp, type HolNamTyp, type OccNamTyp }; // What: Named Exports. Why: The site's code and its build read the card data and its types, such as the card catalog. How: This exports the data, the holiday and occasion lists, and their types.

// #endregion Exports


