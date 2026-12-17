


// #region Imports

import reaPluFun from '@vitejs/plugin-react'; // What: React Plugin Function. Why: Vite needs the React plugin to compile JSX. How: This is called first in the plugins array.


import { CAR_DAT_ARR  } from './src/ui/card-data.ts'; // What: Card Data Array. Why: Every card gets its own page carrying its title, description, and link preview. How: The card pages plugin writes one per row.
import { defineConfig } from 'vite';                  // What: Define Config. Why: Vite's config helper passes the config through with its types. How: This wraps VIT_CON_OBJ.
import { GAL_SIZ_STR  } from './src/ui/card-data.ts'; // What: Gallery Sizes String. Why: The Gallery's raw page preloads its first preview, which has to pick the same copy the page's own image does. How: This is the sizes the Gallery gives each tile's preview.
import { readFile     } from 'node:fs/promises';      // What: Read File. Why: The card pages are copies of the built page. How: This reads the built index.html, _redirects, and _headers.
import { resolve      } from 'node:path';             // What: Resolve. Why: The card pages are written beside the built index.html. How: This joins the build folder with each file name.
import { writeFile    } from 'node:fs/promises';      // What: Write File. Why: Each card's page, the rewrite rules, and the noindex header rules are files in the build. How: This writes them, and the site's summary for AI assistants.


import type { CarDatTyp } from './src/ui/card-data.ts'; // What: Card Data Type. Why: A card's page is written from its data. How: This types the card carTagFun reads.
import type { Plugin    } from 'vite';                  // What: Plugin. Why: The config's own plugins are Vite plugins. How: This types their returns, which types their hooks.
import type { Rollup    } from 'vite';                  // What: Rollup. Why: The raw pages load the files the build split out for them. How: This names the types of the bundle the build hands its plugins.

// #endregion Imports



/**
 * vite.config.ts = Vite Config
 *
 * @summary
 * The build and dev server config. It compiles React, ships every asset as its
 * own file rather than inlining small ones as data: URIs, which the site's
 * Content-Security-Policy blocks, reads CSS module class names as camelCase
 * keys, and, for production builds only, compacts index.html, which Vite
 * processes but never minifies, so the page's comments and indentation stay
 * out of what visitors download. It also gives every card a page of its own, a
 * copy of index.html carrying the card's title, description, and link preview
 * tags, since link scrapers read only a page's raw HTML: the dev server serves
 * each card's address that way, and the build writes the copies with the
 * rewrite rules that serve them. Each card's page, and a copy of the page for
 * each site page that loads its code as a file of its own, also asks for that
 * page's files early, and the built page preloads the site's fonts. The build
 * and the dev server both serve llms.txt, the site's summary for AI
 * assistants, and every script ships with a source map, since the code is
 * public. The dev server's file watcher stays off
 * folders that hold no app code, such as the test output. Every other setting
 * stays at Vite's default, including copying the files in public/ (such as
 * the crawler files) into the build untouched.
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

const LIV_URL_STR = 'https://techgeek.cards/'; // What: Live URL String. Why: Link preview tags and the AI summary need absolute addresses. How: Each card's address and image are built on the live site's root.

const CAR_DIR_OBJ : Record< string, string > = { 'merry-christmas' : 'christmas', 'merry-christmas-prank' : 'christmas' };                           // What: Card Directory Object. Why: A card's page loads its card's code early, and both Christmas cards play one component from a folder named differently from their addresses. How: This maps each such address to its card's folder in src/cards, and any other card's folder is its address.
const CAR_FON_ARR : string[]                 = [ 'dm-mono-latin-500-normal', 'syne-latin-normal' ];                                                  // What: Card Font Array. Why: A card's page shows the site's design only in its floating bar, which uses two of the site's fonts. How: The raw pages plugin keeps only these names' preloads on a card's page.
const PRE_FON_ARR : string[]                 = [ 'dm-mono-latin-400-normal', 'dm-mono-latin-500-normal', 'lora-latin-italic', 'syne-latin-normal' ]; // What: Preload Font Array. Why: Only the site's own four fonts show on a page's first paint, while each card's fonts load with its card. How: The font preload plugin preloads the built files these names open.
const RAW_PAG_ARR : string[]                 = [ 'about', 'contact', 'gallery' ];                                                                    // What: Raw Page Array. Why: Each site page that loads its code as a file of its own gets a copy of the built page that asks for that file early. How: Each name is the page's address, its folder in src/pages, and its file there.



type PreImaTyp = { medStr? : string, sizStr? : string, souArr : string[] }; // What: Preload Image Type. Why: A page preloads its largest first image as one file or as a choice of copies, sometimes only on screens of one shape. How: This names the media query the preload applies under, if any, the sizes its copies are picked by, if it has several, and its source files, each a path from the project root, followed by its width descriptor when it's one of several copies.

// #region PRE_IMA_OBJ

/**
 * PRE_IMA_OBJ = Preload Image Object
 *
 * @summary
 * The image each raw page preloads, keyed by the page's address: the image
 * PageSpeed's phone test found to be the page's largest paint, which a
 * browser otherwise learns of only once the page's script has run. Each row
 * offers the same copies and sizes as the image in the page, so the browser
 * fetches one file for both: the Gallery's first tile preview, the listed
 * Christmas card's snowman, and each listed Family card's first scene photo,
 * its upright cut on an upright screen and its full copy on any other. A page
 * with no row preloads no image.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const PRE_IMA_OBJ : Record< string, PreImaTyp[] > = { // What: Preload Image Object. Why: A page's largest first image should start loading from its raw HTML. How: This maps each such page's address to its preload rows.


	'fathers-day'            : [ { medStr : '(max-aspect-ratio: 3/4)', souArr : [ 'src/cards/fathers-day/thank-you-portrait.webp' ] }, { medStr : 'not all and (max-aspect-ratio: 3/4)', souArr : [ 'src/cards/fathers-day/thank-you.webp' ] } ], // What: Father's Day Rows. Why: The first scene's photo is the card's largest first image. How: This preloads its upright cut on an upright screen and its full copy on any other, as the Family engine picks them.
	'gallery'                : [ { sizStr : GAL_SIZ_STR, souArr : [ 'src/assets/happy-birthday-card-preview-image-small.webp 400w', 'src/assets/happy-birthday-card-preview-image-phone.webp 640w', 'src/assets/happy-birthday-card-preview-image-medium.webp 800w', 'src/assets/happy-birthday-card-preview-image.webp 1200w' ] } ], // What: Gallery Row. Why: On a phone the first tile's preview is the Gallery's largest first image. How: This preloads the catalog's first listed card's preview, offering its four copies under the Gallery's sizes.
	'merry-christmas'        : [ { sizStr : 'max(59px, 6vw)', souArr : [ 'src/cards/christmas/snowman-small.webp 104w', 'src/cards/christmas/snowman.webp 180w' ] } ], // What: Merry Christmas Row. Why: The snowman is the snowy scene's largest first image. How: This preloads him, offering his two copies under his image's own sizes.
	'merry-ernest-christmas' : [ { medStr : '(max-aspect-ratio: 3/4)', souArr : [ 'src/cards/merry-ernest-christmas/ernests-house-portrait.webp' ] }, { medStr : 'not all and (max-aspect-ratio: 3/4)', sizStr : 'max(100vw, 186vh)', souArr : [ 'src/cards/merry-ernest-christmas/ernests-house-medium.webp 2008w', 'src/cards/merry-ernest-christmas/ernests-house.webp 2737w' ] } ], // What: Merry Ernest Christmas Rows. Why: Ernest's house is the card's largest first image. How: This preloads its upright cut on an upright screen, and on any other offers its 1,920px and full copies under the house's own sizes.
	'mothers-day'            : [ { medStr : '(max-aspect-ratio: 3/4)', souArr : [ 'src/cards/mothers-day/thank-you-portrait.webp' ] }, { medStr : 'not all and (max-aspect-ratio: 3/4)', souArr : [ 'src/cards/mothers-day/thank-you.webp' ] } ]  // What: Mother's Day Rows. Why: The first scene's photo is the card's largest first image. How: This preloads its upright cut on an upright screen and its full copy on any other, as the Family engine picks them.


};

// #endregion PRE_IMA_OBJ

// #endregion Constants



// #region Helpers

const htmEscFun = ( rawTexStr : string ) : string => rawTexStr.replace( /&/g, '&amp;' ).replace( /"/g, '&quot;' ).replace( /</g, '&lt;' ).replace( />/g, '&gt;' ); // What: HTML Escape Function. Why: A card's text goes into double-quoted attributes, and some holds apostrophes and could hold quotes. How: This escapes the characters that would break out of the attribute.



// #region carTagFun

/**
 * carTagFun = Card Tag Function
 *
 * @summary
 * Rewrites the Home page's head tags for one card: the title, the
 * description, and every Open Graph and Twitter tag that names the page,
 * its address, or its image. Each tag is found by its name or property,
 * whichever quotes it uses and whether or not the page has been compacted,
 * and replaced whole, so the result is the same in the dev server's page
 * and the built one. A card's link preview image is its own PNG or JPEG in
 * public/social/, named after its address. The canonical link and an
 * unlisted card's noindex stay with the card's page in React, and Netlify
 * keeps unlisted cards out of search with a header.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param htmTexStr - HTML Text String: The Home page's HTML.
 * @param carDatObj - Card Data Object: {@link CarDatTyp}
 *
 * @returns The page's HTML with the card's tags in place of the Home page's.
 *
 * @example
 * ```ts
 * carTagFun(htmTexStr, carDatObj) // => the card's page
 * ```
 *
*/

const carTagFun = ( htmTexStr : string, carDatObj : CarDatTyp ) : string => { // What: Card Tag Function. Why: Each card's page has to name the card to link scrapers. How: This swaps each of the Home page's tags for the card's.


	const carDesStr = htmEscFun( carDatObj.seaStr );                                    // What: Card Description String. Why: The card's search description is its preview's summary too. How: This escapes it for an attribute.
	const carImaStr = `${ LIV_URL_STR }social/${ carDatObj.socStr }`;                   // What: Card Image String. Why: Each card's preview shows its own image. How: This is its image's absolute address.
	const carAltStr = htmEscFun( carDatObj.altStr );                                    // What: Card Alternative String. Why: The preview image needs a description. How: This escapes the card's alt text.
	const carTitStr = htmEscFun( `${ carDatObj.titStr } Card | TechGeek.cards` );       // What: Card Title String. Why: The page's title and preview title match the card page's own title. How: This builds and escapes it.
	const carTypStr = carDatObj.socStr.endsWith( '.png' ) ? 'image/png' : 'image/jpeg'; // What: Card Type String. Why: A flat-art card's image is a PNG and a photo-heavy one a JPEG, whichever stays under the size cap. How: This names the type its file name's extension gives.
	const carUrlStr = `${ LIV_URL_STR }${ carDatObj.sluStr }`;                          // What: Card URL String. Why: The preview links to the card's own address. How: This is its absolute address.

	const tagRowArr : [ string, string ][] = [ // What: Tag Row Array. Why: Every tag the card changes is found and replaced the same way. How: Each row pairs a tag's name or property with its card value.


		[ 'description', carDesStr ],         // What: Description Row. Why: Search listings and many previews read the plain description. How: This sets the card's.
		[ 'og:description', carDesStr ],      // What: Open Graph Description Row. Why: Most previews show this summary. How: This sets the card's.
		[ 'og:image', carImaStr ],            // What: Open Graph Image Row. Why: Most previews show this picture. How: This points at the card's own image.
		[ 'og:image:alt', carAltStr ],        // What: Open Graph Image Alt Row. Why: The picture needs a description. How: This sets the card's alt text.
		[ 'og:image:type', carTypStr ],       // What: Open Graph Image Type Row. Why: A card's image may be a PNG or a JPEG. How: This names its type.
		[ 'og:title', carTitStr ],            // What: Open Graph Title Row. Why: Most previews lead with this title. How: This sets the card's.
		[ 'og:url', carUrlStr ],              // What: Open Graph URL Row. Why: The preview points at the card's address. How: This sets it.
		[ 'twitter:description', carDesStr ], // What: Twitter Description Row. Why: X shows this summary. How: This sets the card's.
		[ 'twitter:image', carImaStr ],       // What: Twitter Image Row. Why: X shows this picture. How: This points at the card's own image.
		[ 'twitter:image:alt', carAltStr ],   // What: Twitter Image Alt Row. Why: X describes the picture with this. How: This sets the card's alt text.
		[ 'twitter:title', carTitStr ]        // What: Twitter Title Row. Why: X leads with this title. How: This sets the card's.


	];



	return tagRowArr.reduce( ( curHtmStr, [ tagKeyStr, tagValStr ] ) => curHtmStr.replace( new RegExp( `<meta\\s+(name|property)=['"]${ tagKeyStr.replace( /:/g, '\\:' ) }['"][^>]*>` ), `<meta $1="${ tagKeyStr }" content="${ tagValStr }" />` ), htmTexStr.replace( /<title>[^<]*<\/title>/, `<title>${ carTitStr }</title>` ) ); // What: Tagged Page Return. Why: The page's title and every listed tag carry the card's values. How: This replaces the title, then each tag in turn, keeping whether it used name or property.


};

// #endregion carTagFun



// #region fonPreFun

/**
 * fonPreFun = Font Preload Function
 *
 * @summary
 * Builds the Vite plugin that has the shipped page fetch the site's fonts
 * alongside its stylesheet. The fonts are named only inside the stylesheet,
 * so the browser otherwise finds them only once the stylesheet has arrived,
 * a step later, and the text waits on them. For production builds only, this
 * adds a preload of each font PRE_FON_ARR names to the page's head, in the
 * CORS mode a font face fetches in, so the preload is the copy the page uses.
 * The cards' own fonts are left out, since each loads only with its card.
 * The site pages' copies start from this page, so they carry the preloads
 * too, and a card's page keeps the two its floating bar shows.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * fonPreFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const fonPreFun = () : Plugin => ({ // What: Font Preload Function. Why: The text shouldn't wait for the stylesheet before its fonts start loading. How: This returns a build-only Vite plugin that preloads the site's fonts from the page itself.


	apply : 'build',        // What: Apply. Why: Only a build knows the fonts' hashed names. How: This runs the plugin only during a production build.
	name  : 'font-preload', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : ( htmTexStr, cotIndObj ) => ({ // What: Transform Index HTML Hook. Why: The preload belongs in the page's head. How: This keeps the page and adds a tag for each of the site's fonts in the bundle.


		html : htmTexStr, // What: HTML. Why: The page itself stays as it is. How: This hands it back unchanged.
		tags : Object.keys( cotIndObj.bundle ?? {} ).filter( ( bunFilStr ) => bunFilStr.endsWith( '.woff2' ) && PRE_FON_ARR.some( ( preFonStr ) => bunFilStr.startsWith( `assets/${ preFonStr }-` ) ) ).map( ( bunFilStr ) => ({ attrs : { as : 'font', crossorigin : '', href : `/${ bunFilStr }`, rel : 'preload', type : 'font/woff2' }, injectTo : 'head' as const, tag : 'link' }) ) // What: Tags. Why: Each font the first paint shows should start loading with the page. How: This adds a preload link for each built font file a listed name opens, in the anonymous CORS mode a font face uses. // What: Type Assertion Note. Why: Vite's tag type takes only its named spots. How: The as const keeps 'head' a literal.


	})


});

// #endregion fonPreFun



// #region imaTagFun

/**
 * imaTagFun = Image Tag Function
 *
 * @summary
 * Builds the tags that have a raw page fetch its largest first image while
 * the app's script is still loading, from the page's rows in PRE_IMA_OBJ.
 * Each source file is looked up in the bundle by its path in the project, so
 * the tag names the built file's fingerprinted address. A row with one file
 * preloads it by address, and a row with several offers them by width under
 * the row's sizes, as the image in the page does. The build stops if a file
 * a row names isn't in the bundle, so a renamed image can't quietly drop its
 * preload.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param bunOutObj - Bundle Output Object: The bundle the build wrote.
 * @param pagKeyStr - Page Key String: The page's address, without its slash.
 *
 * @returns The preload tags, one per line, each followed by a line break, or
 *          an empty string for a page with no rows.
 *
 * @example
 * ```ts
 * imaTagFun(bunOutObj, 'gallery') // => '<link rel=\'preload\' ...>\n'
 * ```
 *
*/

const imaTagFun = ( bunOutObj : Rollup.OutputBundle, pagKeyStr : string ) : string => ( PRE_IMA_OBJ[ pagKeyStr ] ?? [] ).map( ( preImaObj ) => { // What: Image Tag Function. Why: A slow phone shouldn't wait for the app's script before fetching the page's largest first image. How: This builds one preload tag per row of the page's preload rows.


	const souUrlArr = preImaObj.souArr.map( ( souRowStr ) => { // What: Source URL Array. Why: The tag names built files, whose names carry hashes. How: This turns each source row into its built address, keeping its width descriptor.


		const [ souPatStr, widDesStr ] = souRowStr.split( ' ' ); // What: Source Path String. Why: The file is found in the bundle by its path. How: This is the row's part before its space. // What: Width Descriptor String. Why: A copy offered by width keeps its width. How: This is the row's part after its space, undefined for a lone file.

		const bunAssObj = Object.values( bunOutObj ).find( ( bunIteObj ) => bunIteObj.type === 'asset' && bunIteObj.originalFileNames.includes( souPatStr ) ); // What: Bundle Asset Object. Why: The built file's name carries a hash. How: This finds the asset built from the source file.


		if ( !bunAssObj ) throw new Error( `The build should hold the image ${ souPatStr }, which the page ${ pagKeyStr } preloads.` ); // What: Missing Image Guard. Why: A renamed or removed image would quietly drop its preload. How: This stops the build, naming the file and the page.



		return `/${ bunAssObj.fileName }${ widDesStr ? ` ${ widDesStr }` : '' }`; // What: Source URL Return. Why: The tag lists each copy as the page's image does. How: This returns the built address, with its width when it has one.


	} );

	const medAttStr = preImaObj.medStr ? ` media='${ preImaObj.medStr }'` : '';                                                                                                                              // What: Media Attribute String. Why: A row for one screen shape shouldn't be fetched on another. How: This writes the row's media query as an attribute, or nothing.
	const souAttStr = souUrlArr.length > 1 ? `href='${ souUrlArr[ souUrlArr.length - 1 ].split( ' ' )[ 0 ] }' imagesizes='${ preImaObj.sizStr ?? '' }' imagesrcset='${ souUrlArr.join( ', ' ) }'` : `href='${ souUrlArr[ 0 ] }'`; // What: Source Attribute String. Why: Several copies are offered by width, and a lone file by its address. How: This writes the copies as a source set with the row's sizes, falling back to the largest copy, or the one file's address.



	return `<link rel='preload' as='image' fetchpriority='high' ${ souAttStr }${ medAttStr }>\n`; // What: Tag Return. Why: The tag goes into the page's head. How: This builds the image preload, fetched at high priority as the image in the page is.


} ).join( '' );

// #endregion imaTagFun



// #region llmTexFun

/**
 * llmTexFun = Large-Language-Model Text Function
 *
 * @summary
 * Builds the site's llms.txt, a Markdown summary of the site for AI
 * assistants, which can read it to learn what a site holds before they read
 * its pages. It opens with the site's name and a one-line summary, then links
 * each of the main pages with a line on what it holds, then each listed card
 * with its own search description. The cards come from the card data, so the
 * list never falls behind them, and the unlisted cards stay out.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The file's text.
 *
 * @example
 * ```ts
 * llmTexFun() // => '# TechGeek.cards\n\n> Free animated greeting ...'
 * ```
 *
*/

const llmTexFun = () : string => { // What: Large-Language-Model Text Function. Why: AI assistants look for llms.txt to learn what a site holds. How: This writes the site's summary and links as Markdown.


	const carLinArr = CAR_DAT_ARR.filter( ( carDatObj ) => carDatObj.lisBoo ).map( ( carDatObj ) => `- [${ carDatObj.titStr }](${ LIV_URL_STR }${ carDatObj.sluStr }): ${ carDatObj.seaStr }` ); // What: Card Line Array. Why: Each listed card has a page of its own worth opening. How: This links each one with its search description.

	const pagLinArr = [ // What: Page Line Array. Why: Each main page gets a line saying what it holds. How: Each row is a Markdown link and its description.


		`- [Home](${ LIV_URL_STR }): What the site is, a few cards picked at random, and how sending a card works.`,              // What: Home Line. Why: Home introduces the site. How: This links it.
		`- [Gallery](${ LIV_URL_STR }gallery): Every listed card, with a search and a filter by occasion and holiday.`,           // What: Gallery Line. Why: The Gallery is the way into every listed card. How: This links it.
		`- [About](${ LIV_URL_STR }about): Who makes the cards, how they're made, and the TechGeek sister sites.`,                // What: About Line. Why: A reader may want to know who's behind the cards. How: This links it.
		`- [Contact](${ LIV_URL_STR }contact): The form and email address for questions, card ideas, and anything that's broken.` // What: Contact Line. Why: A reader may want to get in touch. How: This links it.


	];



	return `${ [ // What: Text Return. Why: The file reads as one Markdown document. How: This joins the title, the summary, and both lists with blank lines between them, and ends with a newline.


		'# TechGeek.cards', // What: Title Line. Why: The llms.txt format opens with the site's name as its one top heading. How: This names the site.
		'> Free animated digital greeting cards, coded by hand by z4nta0, that open in a browser and are shared by link.',                                                                  // What: Summary Line. Why: The format follows the title with a short summary in a quote. How: This sums the site up.
		"Each card plays at its own address. Some show the recipient's name, given as ?name= in the link, and some also show the sender's, given as ?from=. Every card is free to send.", // What: Detail Line. Why: An assistant should know how a card is sent and made out to someone. How: This says so in a few sentences.
		`## Pages\n\n${ pagLinArr.join( '\n' ) }`,                                                                                                                                              // What: Pages Section. Why: The main pages come first. How: This lists them under their own heading.
		`## Cards\n\n${ carLinArr.join( '\n' ) }`                                                                                                                                               // What: Cards Section. Why: The cards are most of what the site holds. How: This lists them under their own heading.


	].join( '\n\n' ) }\n`;


};

// #endregion llmTexFun



// #region minHtmFun

/**
 * minHtmFun = Minify HTML Function
 *
 * @summary
 * Builds the Vite plugin that compacts the shipped index.html. Vite injects
 * the bundle's script and stylesheet tags into the page but otherwise ships
 * it as written, with every comment and indentation level the formatting
 * rules give it. For production builds only, this re-serializes any JSON-LD
 * the page holds on one line, which also fails the build if that JSON is ever
 * invalid, strips the page's HTML comments and the comment inside its
 * external script tag, trims every line, and drops blank lines. The newlines
 * between lines are kept, so text wrapped across lines keeps the space
 * between its words. It runs after Vite's own transforms, so the tags Vite
 * injects are compacted too. The dev server serves the page as written.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * minHtmFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const minHtmFun = () : Plugin => ({ // What: Minify HTML Function. Why: index.html ships as written unless something minifies it. How: This returns a build-only Vite plugin that does.


	apply : 'build',               // What: Apply. Why: The dev server should serve the page as written. How: This runs the plugin only during npm run build.
	name  : 'minify-shipped-page', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : { // What: Transform Index HTML Hook. Why: Vite processes index.html but doesn't minify it. How: This compacts the page after Vite's own changes.


		order : 'post', // What: Order. Why: The page should be compacted only after Vite has injected the bundle's script and stylesheet tags. How: This runs after Vite's own transforms.

		handler : ( htmTexStr ) => { // What: Handler. Why: This is the plugin's actual work. How: This compacts any structured data, strips comments, then drops indentation and blank lines.


			return htmTexStr                                                                               // What: Compacted Page Return. Why: Vite writes whatever this returns as the shipped page. How: This chains each compaction over the page's text.
				.replace( /(?<=<script type='application\/ld\+json'>)[\s\S]*?(?=<\/script>)/g, ( jsoTexStr ) => JSON.stringify( JSON.parse( jsoTexStr ) ) ) // What: JSON-LD Compaction. Why: Structured data reads the same without its indentation, and invalid JSON should stop the build rather than ship. How: This parses each JSON-LD script's contents and writes them back on one line.
				.replace( /(<script\b[^>]*\bsrc=[^>]*>)\s*(?:\/\*[\s\S]*?\*\/\s*)+(<\/script>)/g, '$1$2' ) // What: External Script Comment Strip. Why: An external script's only content is its comment. How: This empties the tag.
				.replace( /<!--[\s\S]*?-->/g, '' )                                                         // What: HTML Comment Strip. Why: Comments mean nothing to the browser. How: This removes every HTML comment.
				.split( '\n' )                                                                             // What: Line Split. Why: Indentation and blank lines are dropped line by line. How: This splits the page into lines.
				.map( ( linTexStr ) => linTexStr.trim() )                                                  // What: Indentation Trim. Why: Indentation means nothing to the browser. How: This trims each line.
				.filter( Boolean )                                                                         // What: Blank Line Filter. Why: Blank lines mean nothing to the browser. How: This drops every empty line.
				.join( '\n' );                                                                             // What: Line Join. Why: The page has to be one string again. How: This rejoins the remaining lines with newlines, which keep the spaces between words in wrapped text.


		}


	}


});

// #endregion minHtmFun



// #region modTagFun

/**
 * modTagFun = Module Tag Function
 *
 * @summary
 * Builds the tags that have a raw page fetch the scripts and stylesheets its
 * page needs while the app's own script is still loading: the page's code,
 * and a card's on a card's page, each split out by the build, and the shared
 * code they import. What the built page already loads, the app's own script,
 * what it imports, and their stylesheets, is left out. A stylesheet is only
 * fetched early here, not applied, so it never holds up the first paint, and
 * the app applies it when it loads the page. The build stops if a module it's
 * given has no script of its own, so a renamed file can't quietly drop its
 * tags.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param bunOutObj - Bundle Output Object: The bundle the build wrote.
 * @param modEndArr - Module End Array: The source files the page loads, each
 *                    as the end of its path.
 *
 * @returns The preload tags, one per line.
 *
 * @example
 * ```ts
 * modTagFun(bunOutObj, ['/src/pages/about/about.tsx']) // => '<link ...>'
 * ```
 *
*/

const modTagFun = ( bunOutObj : Rollup.OutputBundle, modEndArr : string[] ) : string => { // What: Module Tag Function. Why: A slow phone shouldn't wait for the app's script before fetching the page's own. How: This lists the page's scripts and stylesheets as preload tags.


	const chuOutArr = Object.values( bunOutObj ).filter( ( bunIteObj ) => bunIteObj.type === 'chunk' );                                                                                   // What: Chunk Output Array. Why: Only the bundle's scripts are walked. How: This keeps its chunks, each of which lists its own stylesheets.
	const entChuObj = chuOutArr.find( ( chuIteObj ) => chuIteObj.isEntry );                                                                                                               // What: Entry Chunk Object. Why: The built page already loads the app's own script. How: This finds it.
	const fouFilSet = new Set< string >( [ entChuObj?.fileName ?? '', ...entChuObj?.imports ?? [] ] );                                                                                    // What: Found File Set. Why: A script the page already loads, or one already listed, isn't listed again. How: This starts with the app's script and its imports.
	const appStySet = new Set( chuOutArr.flatMap( ( chuIteObj ) => fouFilSet.has( chuIteObj.fileName ) ? [ ...chuIteObj.viteMetadata?.importedCss ?? [] ] : [] ) );                       // What: App Style Set. Why: The built page already loads the app's own stylesheets. How: This gathers those of the app's script and its imports.
	const pagFilArr = chuOutArr.filter( ( chuIteObj ) => modEndArr.some( ( modEndStr ) => chuIteObj.facadeModuleId?.endsWith( modEndStr ) ) ).map( ( chuIteObj ) => chuIteObj.fileName ); // What: Page File Array. Why: The page's own files are where the walk starts. How: This finds the script built from each module.
	const styFilSet = new Set< string >();                                                                                                                                                // What: Style File Set. Why: Two scripts can share a stylesheet, which needs one tag. How: This gathers the page's stylesheets once each.

	const tagFilArr : string[] = []; // What: Tag File Array. Why: Each script the page needs gets one tag. How: This gathers their names.



	if ( pagFilArr.length !== modEndArr.length ) throw new Error( `The build should have a script of its own for each of ${ modEndArr.join( ', ' ) }, and has ${ pagFilArr.length }.` ); // What: Missing Script Guard. Why: A renamed page or card, or a changed split, would quietly drop the preloads. How: This stops the build, naming the modules.



	while ( pagFilArr.length > 0 ) { // What: Import Walk Loop. Why: A split-out script may import shared code split out beside it. How: This takes each script in turn, lists it, and queues what it imports.


		const chuFilStr = pagFilArr.pop()!; // What: Chunk File String. Why: Each script is handled once. How: This takes the next one. // What: Non-Null Note. Why: pop() allows undefined for an empty array. How: The loop runs only while the list holds a name.


		if ( fouFilSet.has( chuFilStr ) ) continue; // What: Seen Guard. Why: A script is listed once, and the app's own aren't listed. How: This skips one already found.



		const chuCurObj = chuOutArr.find( ( chuIteObj ) => chuIteObj.fileName === chuFilStr ); // What: Chunk Current Object. Why: The script's imports and stylesheets are needed too. How: This finds its chunk by its file name.


		fouFilSet.add( chuFilStr ); // What: Found Add Call. Why: The script shouldn't be listed twice. How: This marks it found.

		tagFilArr.push( chuFilStr );                   // What: Tag File Push. Why: The script gets a tag. How: This lists it.
		pagFilArr.push( ...chuCurObj?.imports ?? [] ); // What: Imports Push. Why: What the script imports is needed too. How: This queues its imports.


		for ( const styFilStr of chuCurObj?.viteMetadata?.importedCss ?? [] ) if ( !appStySet.has( styFilStr ) ) styFilSet.add( styFilStr ); // What: Style File Loop. Why: The page can't show until its stylesheets load too. How: This lists each one the app's own page doesn't already load.


	}



	return [ // What: Tags Return. Why: The tags go into the page's head. How: This builds a tag for each stylesheet and each script, in the CORS mode the app loads both in, so it reuses them, and joins them one per line.


		...Array.from( styFilSet, ( styFilStr ) => `<link rel='preload' as='style' crossorigin href='/${ styFilStr }'>` ), // What: Style Tags Spread. Why: Each stylesheet is fetched early. How: This builds a preload tag for each.
		...tagFilArr.map( ( tagFilStr ) => `<link rel='modulepreload' crossorigin href='/${ tagFilStr }'>` )               // What: Script Tags Spread. Why: Each script is fetched early. How: This builds a modulepreload tag for each.


	].join( '\n' );


};

// #endregion modTagFun



// #region rawPagFun

/**
 * rawPagFun = Raw Pages Function
 *
 * @summary
 * Builds the Vite plugin that gives every card, and every site page that
 * loads its code as a file of its own, a page of its own. On the dev server
 * it rewrites the page it serves for a card's address, so during development
 * a card's page carries its own tags, as the built site does, and it serves
 * llms.txt from llmTexFun. After a production build it writes one copy of the
 * built index.html per card, as <address>.html, through carTagFun, with
 * modTagFun's tags for the card page's code and the card's own, and one copy
 * per name in RAW_PAG_ARR, which keeps the Home page's tags and adds
 * modTagFun's for that page's code. It puts a rewrite rule for each of those
 * addresses ahead of the site's other rules in _redirects, so Netlify serves
 * each one's own page, while every other path still loads index.html. It
 * also adds a noindex header rule for each unlisted card to _headers, for
 * crawlers that never run the page's script, and writes llms.txt.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * rawPagFun() // => the plugin object
 * ```
 *
*/

const rawPagFun = () : Plugin => { // What: Raw Pages Function. Why: Link scrapers read only a page's raw HTML, and a browser can only start early on the files it names. How: This returns a plugin that serves and writes a page per card and per split-out site page.


	let rooDirStr = ''; // What: Root Directory String. Why: The build's output folder is resolved from the project's root. How: This holds the root once Vite has resolved its config.

	let bunRecObj : { bunOutObj : Rollup.OutputBundle, outStr : string } | undefined; // What: Bundle Record Object. Why: The pages are written only after a production build, into its output folder, and load files whose built names carry hashes. How: This holds the build's bundle and output folder once a build has made them, and stays undefined on the dev server.



	return { // What: Plugin Return. Why: Vite runs each hook at its own stage. How: This returns the plugin's hooks.


		name : 'raw-pages', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

		closeBundle : async () => { // What: Close Bundle Hook. Why: The pages copy the built page, which exists only once the build is written. How: This writes each card's page, each split-out site page's, the AI summary, the rewrite rules, and the noindex header rules after the build.


			const bunCurObj = bunRecObj; // What: Bundle Current Object. Why: The pages are written inside callbacks, where TypeScript can't see the build guard still holds. How: This keeps the record as it is now.


			if ( !bunCurObj ) return; // What: Build Guard. Why: The dev server writes nothing, and nor does a build that failed before making its bundle. How: This returns early without one.



			const indHtmStr = await readFile( resolve( bunCurObj.outStr, 'index.html' ), 'utf8' );                                                           // What: Index HTML String. Why: Every page starts from the built page, bundle tags and all. How: This reads it.
			const carHtmStr = indHtmStr.replace( /<link as="font"[^>]*>\n?/g, ( preTagStr ) => CAR_FON_ARR.some( ( carFonStr ) => preTagStr.includes( `/${ carFonStr }-` ) ) ? preTagStr : '' ); // What: Card HTML String. Why: A card's page shows only its floating bar from the site's design, so preloading the site's other fonts there would download fonts the page never shows. How: This is the built page with only the bar's fonts' preloads left.
			const redPatStr = resolve( bunCurObj.outStr, '_redirects' );                                                                                     // What: Redirects Path String. Why: The rewrite rules go into the built copy of _redirects. How: This is its path.
			const redTexStr = await readFile( redPatStr, 'utf8' );                                                                                           // What: Redirects Text String. Why: The page rules go ahead of the site's existing rules. How: This reads the built copy.
			const carRulStr = CAR_DAT_ARR.map( ( carDatObj ) => `/${ carDatObj.sluStr }    /${ carDatObj.sluStr }.html    200` ).sort().join( '\n' );        // What: Card Rules String. Why: Each card's address has to serve its own page rather than index.html. How: This writes a rewrite rule per card, sorted by address, since each matches only its own.
			const pagRulStr = RAW_PAG_ARR.map( ( rawPagStr ) => `/${ rawPagStr }    /${ rawPagStr }.html    200` ).join( '\n' );                             // What: Page Rules String. Why: Each split-out site page's address has to serve its own copy rather than index.html. How: This writes a rewrite rule per page.
			const heaPatStr = resolve( bunCurObj.outStr, '_headers' );                                                                                       // What: Headers Path String. Why: The unlisted cards' rules go into the built copy of _headers. How: This is its path.
			const heaTexStr = await readFile( heaPatStr, 'utf8' );                                                                                           // What: Headers Text String. Why: The card rules follow the site's existing rules. How: This reads the built copy.
			const unlRulStr = CAR_DAT_ARR.filter( ( carDatObj ) => !carDatObj.lisBoo ).flatMap( ( carDatObj ) => [ `/${ carDatObj.sluStr }`, `/${ carDatObj.sluStr }.html` ] ).map( ( pagPatStr ) => `${ pagPatStr }\n\tX-Robots-Tag: noindex` ).sort().join( '\n' ); // What: Unlisted Rules String. Why: An unlisted card stays out of search even for crawlers that never run its script, which never see the card page's noindex tag. How: This writes a noindex header rule for each unlisted card's address and file name, sorted by address.


			await Promise.all( CAR_DAT_ARR.map( ( carDatObj ) => writeFile( resolve( bunCurObj.outStr, `${ carDatObj.sluStr }.html` ), carTagFun( carHtmStr, carDatObj ).replace( '</head>', `${ imaTagFun( bunCurObj.bunOutObj, carDatObj.sluStr ) }${ modTagFun( bunCurObj.bunOutObj, [ '/src/pages/card/card.tsx', `/src/cards/${ CAR_DIR_OBJ[ carDatObj.sluStr ] ?? carDatObj.sluStr }/${ CAR_DIR_OBJ[ carDatObj.sluStr ] ?? carDatObj.sluStr }-card.tsx` ] ) }\n</head>` ) ) ) ); // What: Card Pages Write. Why: Each card needs its own page, which fetches the card page's code and the card's own early. How: This writes one tagged copy of the built page per card, preloading only the bar's fonts and with the tags for its files at the end of its head.
			await Promise.all( RAW_PAG_ARR.map( ( rawPagStr ) => writeFile( resolve( bunCurObj.outStr, `${ rawPagStr }.html` ), indHtmStr.replace( '</head>', `${ imaTagFun( bunCurObj.bunOutObj, rawPagStr ) }${ modTagFun( bunCurObj.bunOutObj, [ `/src/pages/${ rawPagStr }/${ rawPagStr }.tsx` ] ) }\n</head>` ) ) ) );                                                                                                                                         // What: Site Pages Write. Why: A split-out site page's code would otherwise wait for the app's script. How: This writes each one a copy of the built page that fetches its files early.

			await writeFile( resolve( bunCurObj.outStr, 'llms.txt' ), llmTexFun() ); // What: AI Summary Write. Why: AI assistants look for llms.txt at the site's root. How: This writes the site's summary into the build.
			await writeFile( heaPatStr, `${ heaTexStr }\n\n\n# What: Unlisted Card Rules. Why: An unlisted card is made for one person and should stay out of search. How: These send a noindex header with each unlisted card's page.\n${ unlRulStr }\n` ); // What: Headers Write. Why: The unlisted cards' noindex rules join the site's headers. How: This appends them.
			await writeFile( redPatStr, `# What: Card Page Rules. Why: Each card's address serves its own page, which carries its link preview and fetches its files early. How: These rewrite each card's address to its page, ahead of the catch-all.\n${ carRulStr }\n\n\n\n# What: Site Page Rules. Why: Each site page that loads its code as a file of its own has a copy of the page that fetches that file early. How: These rewrite each one's address to its copy, ahead of the catch-all.\n${ pagRulStr }\n\n\n\n${ redTexStr }` ); // What: Redirects Write. Why: The pages' rules must come before the catch-all, which would otherwise answer their addresses. How: This writes them ahead of the existing rules.


		},

		configResolved : ( conResObj ) => { // What: Config Resolved Hook. Why: The build's output folder is resolved from the project's root. How: This records the root once Vite has resolved its config.


			rooDirStr = conResObj.root; // What: Root Directory Assignment. Why: generateBundle needs it. How: This stores the project's root.


		},

		configureServer : ( serInsObj ) => { // What: Configure Server Hook. Why: The dev server should serve the llms.txt the build writes, so it matches what ships. How: This answers its address itself, ahead of Vite's own file serving.


			serInsObj.middlewares.use( ( reqInsObj, resInsObj, nexMidFun ) => { // What: AI Summary Middleware. Why: No llms.txt file exists in public/, since it's built from the card data. How: This answers its address with the summary, as text, and passes every other request on.


				if ( reqInsObj.url !== '/llms.txt' ) return nexMidFun(); // What: Other Request Guard. Why: Only llms.txt is answered here. How: This hands any other request on.



				resInsObj.setHeader( 'Content-Type', 'text/plain; charset=utf-8' ); // What: Content Type Header. Why: The file is plain text, as Netlify serves it. How: This marks the reply.

				resInsObj.end( llmTexFun() ); // What: AI Summary Reply. Why: The reply carries every page and listed card. How: This sends the summary.


			} );


		},

		generateBundle : ( outOptObj, genBunObj ) => { // What: Generate Bundle Hook. Why: The pages load files the build names, and are written into its output folder. How: This keeps the bundle and the folder for closeBundle.


			bunRecObj = { bunOutObj : genBunObj, outStr : resolve( rooDirStr, outOptObj.dir ?? 'dist' ) }; // What: Bundle Record Assignment. Why: closeBundle needs both. How: This stores the bundle and the build's output folder. // What: Bundle Output Object. Why: Each page's files are found in it. How: This is the bundle the build made. // What: Output String. Why: The pages sit beside the built index.html. How: This is the build's folder, as a full path.


		},

		transformIndexHtml : ( htmTexStr, cotIndObj ) => { // What: Transform Index HTML Hook. Why: On the dev server, a card's address should serve the card's own tags, as the built site does. How: This rewrites the page for a card's address and leaves every other page alone.


			const reqSluStr = new URL( cotIndObj.originalUrl ?? '/', LIV_URL_STR ).pathname.slice( 1 ); // What: Requested Slug String. Why: The requested address names the card, if any. How: This reads the path without its slash or query.
			const carDatObj = CAR_DAT_ARR.find( ( carCurObj ) => carCurObj.sluStr === reqSluStr );      // What: Card Data Object. Why: Only a card's address gets a card's tags. How: This finds the card, if the address names one.



			return carDatObj ? carTagFun( htmTexStr, carDatObj ) : htmTexStr; // What: Page Return. Why: Every other page keeps the Home page's tags. How: This returns the card's page or the page as it was.


		}


	};


};

// #endregion rawPagFun



const VIT_CON_OBJ = defineConfig({ // What: Vite Config Object. Why: Vite reads its whole configuration from this file's default export. How: This builds the config, including the plugins above.


	build   : { assetsInlineLimit : 0, sourcemap : true },                                                                  // What: Build. Why: Vite inlines any asset under 4 KB as a data: URI, which the Content-Security-Policy blocks as an image from another origin, hiding the bar's mark and the Family cards' heart mask, and a live error is easier to trace in readable source, which is public on GitHub already. How: This turns inlining off, so every asset ships as its own file on the site's own origin, and writes a source map beside each script, which browsers fetch only for their developer tools.
	css     : { modules : { localsConvention : 'camelCaseOnly' } },                                                         // What: CSS. Why: CSS modules expose each class name as a camelCase key only, so every module reads the same way, per the CSS modules rules. How: This sets the locals convention.
	plugins : [ reaPluFun(), fonPreFun(), minHtmFun(), rawPagFun() ],                                                       // What: Plugins. Why: Vite builds the site through these plugins, in this order. How: This lists React, the font preload, the page minifier, and the raw pages, which copy the page after the minifier has compacted it.
	server  : { watch : { ignored : [ '**/*.log', '**/design/images/originals/**', '**/dist/**', '**/tests/output/**' ] } } // What: Server. Why: A test run writes thousands of trace frames into the test output, which kept every dev server watching the project busy for hours (measured 2026-11-13), and none of these folders hold app code. How: This keeps the file watcher off logs, the image originals, the build, and the test output.


});

// #endregion Helpers



// #region Exports

export default VIT_CON_OBJ; // What: Default Export. Why: Vite reads its config from this file's default export. How: This exports VIT_CON_OBJ.

// #endregion Exports


