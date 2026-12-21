# Travel Explorer

Travel Explorer is a responsive travel website where visitors can discover destinations in India through photos, videos and maps. It is a front-end mini project built with plain HTML, CSS and JavaScript: no frameworks, no libraries and no build step.

## Pages

- **Home** (`index.html`): hero section, featured destinations as cards that stack as you scroll, and a summary of what the site offers
- **Explore** (`explore.html`): live search and category filters for every destination
- **Destination** (`destination.html?id=jaipur`): back button, overview, photos with a lightbox, video guide and map
- **Gallery** (`gallery.html`): every photo from the data with destination filters, plus a travel videos section
- **About** (`about.html`): what the project is and how it is built
- **Contact** (`contact.html`): a form with client-side validation (there is no backend, so nothing is sent)

## Project structure

```
index.html, explore.html, destination.html, gallery.html, about.html, contact.html
css/style.css          all styles
js/destinations.js     the destination data (one global array)
js/script.js           navigation, filters, lightbox, destination page and form logic
images/  videos/
```

## Running it

Open `index.html` in a browser, or use a static server such as the VS Code Live Server extension. Everything works from the file system except YouTube embeds, which need the page to be served over `http://` (YouTube rejects embeds that have no referrer, and `file://` pages send none).

## Built with

- HTML5 (semantic elements, `<video>`, `<iframe>`, `<dialog>`, forms)
- CSS3 (custom properties, flexbox, grid, `clamp()`, `prefers-reduced-motion`)
- JavaScript (ES6, no dependencies)

## Adding your media

All media lives in `js/destinations.js`. Each destination has these media fields. Jaipur already has photos and a video guide; the rest start empty:

| Field | What to put in it | Example |
| --- | --- | --- |
| `images` | An array of objects with `src` and `alt` | `[{ src: "images/jaipur/1.jpg", alt: "Hawa Mahal facade at sunrise" }]` |
| `youtubeId` | Only the YouTube video ID | `"abcDEF12345"` |
| `video` | Path to a video file (`.mp4` or `.webm`) | `"videos/jaipur.mp4"` |
| `mapEmbed` | The `src` of a Google Maps embed | `"https://www.google.com/maps/embed?pb=..."` |

While a field is empty, the site shows a "coming soon" panel in its place. An empty `mapEmbed` still shows a working map built from the destination name and region, and a destination with no `video` is simply left out of the gallery's travel videos section.

### Folder convention

Name files after the destination `id`:

```
images/jaipur/1.jpg
images/jaipur/2.jpg
videos/jaipur.mp4
```

Images can also carry `credit`, `license` and `source` fields, for example `{ src, alt, credit: "Jane Doe", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:..." }`. When they are present, the lightbox shows the credit under the photo, which is how the Creative Commons licences of the Wikimedia photos are honoured. Only use photos you took yourself or that carry a licence allowing reuse, such as the Creative Commons photos on Wikimedia Commons; most results on Google Images are copyrighted.

The first image in `images` is used as the cover on the destination cards. Write an `alt` that describes what the photo shows, for example "Boats on Lake Pichola with the City Palace behind".

### Finding a YouTube video ID

The ID is the 11 characters after `v=` in a YouTube address. In `https://www.youtube.com/watch?v=abcDEF12345&list=...` the ID is `abcDEF12345`. In a short link such as `https://youtu.be/abcDEF12345` it is the part after the slash. Paste only the ID, without `list=` or any other parameters. Some channels turn off embedding, and those videos show "Video unavailable" on the site. To check a video, open `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json` in a browser: a page of JSON means it can be embedded, and "Unauthorized" means it cannot. Videos play through `youtube-nocookie.com`, YouTube's privacy-enhanced mode.

### Copying a Google Maps embed src

1. Open Google Maps and search for the place.
2. Click **Share**, then the **Embed a map** tab.
3. Click **Copy HTML**. You get a snippet that starts with `<iframe src="https://www.google.com/maps/embed?pb=...`.
4. Paste only the address between the quotes after `src=` into `mapEmbed`.

### Adding a new destination

Copy one of the existing objects in `js/destinations.js`, paste it at the end of the array (mind the comma between objects) and change every field:

- `id`: a unique lowercase slug with no spaces, for example `"rishikesh"`. It appears in the page address: `destination.html?id=rishikesh`.
- `category`: one of `Heritage`, `Beach`, `Mountains`, `Nature` or `Spiritual`, so it works with the Explore filters.
- `description`: a short paragraph of 60 to 90 words.

The new destination then appears on Explore, in the contact form dropdown, and in the gallery once it has images. The first three destinations in the array are the ones featured on the home page.

## Project status

In progress. This is a mini project for learning and practice.
