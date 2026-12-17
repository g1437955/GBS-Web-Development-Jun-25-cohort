# Discover Dhaka - Student Website Project

## Files
- Six HTML pages: index, attractions, details, favourites, about, contact
- One shared stylesheet: css/style.css
- Separate vanilla JavaScript ES modules in the js/ folder (see list below)
- assets/images and assets/videos folders for your own media

## Run the website
Open the folder in Visual Studio Code. For a simple local preview, open index.html in a browser. You can also use Visual Studio Code's built-in HTML preview if available. No framework, backend, package installation or external JavaScript library is required.

## Important JavaScript features
- Favourites are saved with localStorage in the visitor's browser.
- Category filter and keyword search work on the attractions page.
- Details page reads the attraction id from the URL, e.g. details.html?id=lalbagh.
- Contact form validates fields in the browser only. It does not send an email or save an enquiry.
- Mobile navigation opens and closes with a DOM event.

## Customising images
The example image links are remote demonstration images. Replace each image's `src` in the HTML or the matching `image` property in `js/data.js` with your own local file, for example:
`assets/images/lalbagh-fort.jpg`
Keep meaningful alt text describing each image. Use images you own or have permission to use.

## Adding your video
Put an MP4 video in `assets/videos/` and name it `dhaka-intro.mp4`, or change the `<source src>` in index.html to match your filename.

## Important
Opening the website on a different browser/device will have a separate favourites list because localStorage is browser-specific. A real contact submission system would require a backend, which is outside this project's requirements.

JavaScript files are separated by responsibility in js/: data.js, favourites.js, addItems.js, deleteItems.js, filterItems.js, searchItems.js, renderItems.js, details.js, contact.js, navigation.js and main.js. Each HTML page loads js/main.js as an ES module. Run the site using a local development server (for example VS Code Live Server) so JavaScript modules load correctly.
