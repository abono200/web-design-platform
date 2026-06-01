export const sessionsData = [
  {
    num: "Session 1",
    title: "Building the Blueprint",
    subtitle: "Intro to Web & HTML Structure",
    objectives: "Define the client-server relationship, configure a local VS Code environment, and write a valid HTML5 skeleton with headings and paragraphs.",
    topics: "Clients, Servers, DNS, VS Code editor setup, HTML skeleton tags (doctype, html, head, body, title), headings (h1-h6), paragraphs (p).",
    notes: "HTML is the blueprint/skeleton of a house. Visual block layouts are structured by tags. Emphasize that tags must be closed.",
    activities: "Internet Client-Server Roleplay; VS Code installation and workspace directory mapping.",
    lecture: "Welcome to EdgeStrides Web Design! Today we are learning how the internet actually works. When you open your browser and type a web address, your computer acts as a 'client', sending a request across the web to a remote 'server'. The server replies by sending back text files containing code. The browser reads these files and draws (renders) the page. HTML (HyperText Markup Language) is the blueprint of a webpage. Think of it like a house structure: HTML is the wooden framing and concrete foundation. We write HTML tags in pairs: opening tags look like <tagname> and closing tags look like </tagname>. We will use meta configurations to set character sets, viewport scaling, and SEO description blocks. We will also learn spacing controls: the <br> line break and the <hr> divider rule.",
    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Webpage</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <h3>Welcome to my EdgeStrides page.</h3>
    <p>This is my very first paragraph structured in VS Code.</p>
</body>
</html>`,
    lab: `Lab Part A: Workspace Environment Configurations (20 Mins)
1. Install VS Code and launch the text editor.
2. Create a folder named 'edgestrides-web' inside your local documents and open it inside VS Code.
3. Initialize a file named 'index.html' in the folder root.

Lab Part B: The HTML Skeleton Structure (20 Mins)
1. Write the base HTML5 structure (<!DOCTYPE html>, <html>, <head>, <title>, and <body>).
2. Configure the charset meta tag and set the page title to 'Personal Profile Page'.

Lab Part C: The Profile Landing Copy (20 Mins)
1. Inside the <body> container, write an <h1> with your full name.
2. Add an <h3> subtitle indicating your career aspirations (e.g., 'Future Software Developer').
3. Write a <p> element describing your favorite hobbies and computer skills. Open the file in Chrome to verify.`,
    challenge: "Spot the Broken Skeleton: The browser is displaying heading text in a small font. Why? Spot the unclosed <h1> tag and fix it.",
    homework: "Choose two favorite websites, inspect their homepages, and write down a list of headings and paragraph structures you can visually detect.",
    outcome: "A student-authored index.html file rendering structured headings and paragraphs in Chrome."
  },
  {
    num: "Session 2",
    title: "Organizing Information",
    subtitle: "Lists & Text Styling",
    objectives: "Construct ordered and unordered lists, nesting multi-level lists, and applying formatting elements for inline text emphasis.",
    topics: "Unordered lists (ul), ordered lists (ol), list items (li), nested lists, text styling tags (strong, em, br, hr).",
    notes: "Metaphor: Grocery shopping list (unordered) vs. Recipe steps (ordered). Nested lists must be placed inside list items (li) to remain semantic.",
    activities: "Whiteboard List Match-Up categorizations; nested list indentation formatting drills.",
    lecture: "Now that we know how to write text content and meta headers, we need to organize our ideas. HTML lists are the perfect tool. We have two main types of lists: Unordered lists (bulleted lists using <ul>) and Ordered lists (numbered lists using <ol>). Inside both, each point must be wrapped in a List Item tag (<li>). We can also nest lists: a nested list is placed *inside* an <li> tag of a parent list. This is useful for building sitemaps and directories. To style text inline, we use tags like <strong> (important bold) and <em> (emphasis italics). We can also use advanced inline text elements: <code> for code variables, <mark> for highlights, <del> for strikethroughs, <sub> for subscripts, and <sup> for superscripts. We can use the <pre> tag to render text spaces exactly as typed in the editor.",
    code: `<h3>My Daily Activities</h3>
<ul>
    <li>Coding Projects
        <ol>
            <li>HTML Structure</li>
            <li>CSS Style Reset</li>
        </ol>
    </li>
    <li>Sports & Recreation</li>
</ul>
<p>Ensure that you write <strong>clean</strong> and <em>semantic</em> elements!</p>`,
    lab: `Lab Part A: The Unordered Interests List (20 Mins)
1. Open your favorites.html file and write a complete HTML skeleton.
2. Create an <h2> section titled 'My Top Interests' and build an unordered list (<ul>) containing three items (e.g., Coding, Sports, Music).

Lab Part B: The Ordered Recipe Sequence (20 Mins)
1. Add an <h2> titled 'How to Code a Webpage' and construct an ordered list (<ol>).
2. Detail the step-by-step recipe sequence (Step 1: Plan, Step 2: Code, Step 3: Test). Use <strong> elements to emphasize action verbs.

Lab Part C: Nested List Indentation (20 Mins)
1. Inside your Interests list, nest a secondary ordered list outlining sub-categories under 'Coding' (e.g., HTML, CSS).
2. Insert a horizontal line (<hr>) and a line break (<br>) to separate sections cleanly, checking results locally.`,
    challenge: "The Nesting Maze: Create a nested list displaying 2 continents, 2 countries inside each, and 2 cities inside each country within 8 minutes.",
    homework: "Add a section 'My Weekend Schedule' using ordered lists, with nested unordered lists describing specific activities for each block.",
    outcome: "A standalone favorites.html webpage displaying organized, correctly nested lists and styled text elements."
  },
  {
    num: "Session 3",
    title: "Connecting the Nodes",
    subtitle: "Links, Images, & Media Paths",
    objectives: "Insert relative and absolute hyperlinks, embed images, and configure accessibility alt text attributes.",
    topics: "Anchor tags (a), href and target attributes, relative paths vs. absolute URLs, image embedding (img), alt text descriptions.",
    notes: "Web as a web of connected pages. Relative paths (local directions) vs. absolute paths (full postal address). alt text is mandatory for screen readers.",
    activities: "Directory Tree Navigation game on whiteboard; accessibility screen-reader simulations.",
    lecture: "The World Wide Web is connected by links! Today we learn the anchor tag <a>. The anchor tag needs a parameter (attribute) named 'href' which specifies where the link goes. To link to external websites, we use absolute URLs (e.g. href='https://google.com'). To connect pages we created, we use relative paths (e.g. href='favorites.html'). Folder structures are essential for managing files. If files are in the same folder, we link using the filename. If a file is in a subfolder, we include the folder name (e.g. href='css/style.css'). If we need to go up one folder level, we use '../'. We will also learn about email and phone protocols using 'mailto:' and 'tel:'. Anchor tags can also link to specific sections on a page using the target element's id attribute (e.g. href='#footer'). We will also add images using the <img> tag. It is a self-closing tag and requires 'src' (source path) and 'alt' (alternate descriptive text for accessibility). Screen readers read 'alt' text aloud for visually impaired users, making it extremely important for web accessibility. Never leave the alt tag blank unless the image is purely decorative, in which case use an empty alt='' so screen readers know to skip it. We can also specify 'width' and 'height' attributes on images to ensure the browser reserves space for them during page loading, preventing layout shifts.",
    code: `<!-- Absolute external link -->
<p>Visit <a href="https://google.com" target="_blank">Google</a> for resources.</p>

<!-- Relative local image and link -->
<nav>
    <a href="index.html">Go to Home</a>
</nav>
<img src="images/profile-pic.jpg" alt="Profile avatar portrait" width="300">`,
    lab: `Lab Part A: Relative Page Navigation (20 Mins)
1. Create a page named 'school.html' in your project root.
2. Add an anchor link inside index.html routing to school.html, and a return link in school.html routing to index.html.
3. Set target='_blank' on an external link pointing to EdgeStrides.com.

Lab Part B: The Local Image Folder System (20 Mins)
1. Create a folder named 'images/' inside your workspace. Download an educational graphic, renaming it 'school-icon.png'.
2. Use an <img> tag to display the image using relative pathing: src='images/school-icon.png'.

Lab Part C: Accessibility Audits (20 Mins)
1. Add custom descriptive 'alt' properties to all embedded images.
2. Verify image loading behavior by temporarily corrupting the filename to see the alt description placeholder display, confirming accessible alignment.`,
    challenge: "Unbreak the Path: An image fails to render because the developer wrote src='School.jpg' but the file is inside the images directory named school.jpg. Fix the path.",
    homework: "Select 4 gallery images for your capstone project, save them inside the images/ folder using lowercase-dashed naming, and draft alt text descriptions.",
    outcome: "A functioning multi-page setup featuring external/internal navigation links and correctly displayed local images."
  },
  {
    num: "Session 4",
    title: "Grids & Structure",
    subtitle: "Tables & Semantic HTML",
    objectives: "Construct data tables, partition sections using HTML5 semantic elements, and understand layout hierarchy.",
    topics: "Tables (table, tr, td, th), table caption, semantic page layouts (header, nav, main, section, article, footer, figure, figcaption).",
    notes: "Tables are for structured rows/columns of data, not page layouts. Semantic HTML helps search engines (SEO) and screen readers read layout nodes.",
    activities: "Printout Wireframe Labeling challenge; schedule table drafting on paper.",
    lecture: "We often need to present structured data. In HTML, we do this using Tables. A table container begins with <table>. Rows are designated with <tr>. Inside a row, we use <th> for table headers (bold and centered by default) and <td> for standard cells. We will also learn how to group rows structurally using <thead>, <tbody>, and <tfoot>, and how to span columns or rows using the colspan and rowspan attributes to build complex timetables and scorecards. We will also introduce Semantic HTML5 tags. Older sites used <div> for everything, creating a 'div soup' that is difficult for screen readers and search engines to parse. Modern sites use semantic tags like <header>, <nav>, <main>, <section>, <article>, <aside>, and <footer>. These tags do not change the layout automatically on their own, but they tell browsers and crawlers exactly what parts of your page contain global headers, site navigation, primary content, self-contained sections, individual blog articles, sidebars, or footer copyrights. We will also introduce semantic figure tags: wrapping images inside <figure> and captions inside <figcaption> to bind them together.",
    code: `<header>
    <nav>
        <a href="index.html">Home</a>
    </nav>
</header>
<main>
    <section>
        <h2>Project Metadata</h2>
        <table>
            <caption>Course Progress</caption>
            <tr>
                <th>Week</th>
                <th>Topic</th>
            </tr>
            <tr>
                <td>Week 1</td>
                <td>HTML Structure</td>
            </tr>
        </table>
    </section>
</main>
<footer>
    <p>&copy; 2026 EdgeStrides</p>
</footer>`,
    lab: `Lab Part A: Semantic Page Outlines (20 Mins)
1. Create a page named 'gallery.html' with a valid skeleton structure.
2. Partition the body node using HTML5 semantic sections: <header>, <nav>, <main>, and <footer>.

Lab Part B: Data Table Construction (20 Mins)
1. Inside the <main> block, create a schedule table (<table>) mapping days, topics, and hours.
2. Use <th> for headers and <tr> / <td> for rows and data columns, adding a <caption> element.

Lab Part C: Captioned Media Elements (20 Mins)
1. Below the table, embed one gallery image inside a semantic <figure> container.
2. Write a detailed caption explaining the image inside a nested <figcaption> block. Check rendering layout.`,
    challenge: "Table Balance Audit: Adjust code for a table where rows contain mismatched data columns, restoring symmetry in Chrome.",
    homework: "Sketch a contact form on paper, listing all input fields (e.g. text boxes, choice buttons, text area inputs) you will build.",
    outcome: "A semantically organized webpage featuring structured data columns and captioned image grids."
  },
  {
    num: "Session 5",
    title: "Capturing User Input",
    subtitle: "HTML Forms",
    objectives: "Assemble interactive form containers, configure diverse input types, and set client-side validations.",
    topics: "Forms (form, action), inputs (text, email, radio, checkbox, textarea, button), label elements (for, id), validation attributes (required, placeholder).",
    notes: "Forms are mailboxes. We must link labels to inputs using matching 'for' and 'id' parameters to expand touch zones on mobile devices.",
    activities: "Classroom Form Schema brainstorming; interactive ID mapping drills.",
    lecture: "Today, we learn how to capture user input using HTML Forms! Forms begin with the <form> tag. Inside, we place <input> fields. We can change the input type by configuring 'type'. For simple text, use type='text'. For validation checks, use type='email'. For selecting single choices, use type='radio' (all radio buttons in a group must share the same 'name'). For checklists, use type='checkbox'. For larger messages, use the <textarea> tag. Always wrap labels in <label> tags and link them to inputs using 'for' matching the input's 'id'. Adding 'required' forces the browser to validate that the field isn't empty on submit.",
    code: `<form action="#" method="POST">
    <p>
        <label for="user-email">Email Address:</label>
        <input type="email" id="user-email" required placeholder="name@email.com">
    </p>
    <p>
        <label for="user-msg">Message:</label>
        <textarea id="user-msg" required></textarea>
    </p>
    <button type="submit">Send Message</button>
</form>`,
    lab: `Lab Part A: Form Skeleton setup (20 Mins)
1. Initialize 'contact.html' using semantic sections.
2. Build a container form block (<form action='#' method='POST'>) inside the main panel.

Lab Part B: Semantic Label Mapping (20 Mins)
1. Create text inputs for 'Full Name' and 'Email Address' using appropriate input types.
2. Write <label> tags for each input, linking the label's 'for' attribute to the input's 'id' exactly.

Lab Part C: Validations & Input Types (20 Mins)
1. Add a radio-button group for 'Age Bracket' and checkbox options for 'Interests'.
2. Integrate a multi-line <textarea> for comments, add the 'required' and 'placeholder' properties, and create a submit <button>.`,
    challenge: "Label Connector Repair: Fix a form where clicking labels does not select their input targets due to ID spelling mismatches.",
    homework: "Submit all your HTML files to the official W3C Markup Validation service (validator.w3.org) and fix any nesting warnings.",
    outcome: "An accessible HTML form that performs basic validations on user inputs before submitting."
  },
  {
    num: "Session 6",
    title: "Styling the Skeleton",
    subtitle: "CSS Basics & The Box Model",
    objectives: "Link external stylesheets, build selectors, and apply CSS box model paddings, margins, borders, and width properties.",
    topics: "CSS rulesets, external stylesheets (link rel), selectors (tag, class, id), CSS Box Model (content, padding, border, margin).",
    notes: "The CSS box model is like a framed painting: Content (art), Padding (matboard), Border (frame), Margin (wall spacing around frame).",
    activities: "3D Paper Box Model assembly; Chrome DevTools layout inspections.",
    lecture: "It's time to paint our house! We are starting CSS (Cascading Style Sheets). CSS defines how HTML looks. We write CSS rules using selectors, properties, and values. To write clean, maintainable code, we place CSS in an external stylesheet (e.g. style.css) and link it in the <head> of our HTML pages using the <link> element. We can select elements by Tag (e.g. h1), Class (prefixed with a dot, e.g. .card), or ID (prefixed with #). Class selectors are highly reusable, whereas IDs must be unique to a single element. The most important layout concept in CSS is the Box Model. Every HTML element is treated as a rectangular box. The box has four key components: Content (text/images), Padding (empty space inside the box boundary separating content from the border), Border (the outline frame surrounding padding and content), and Margin (space outside the border separating the element from neighboring elements). We will also learn about box-sizing: border-box, which alters how widths are calculated so that borders and paddings are included inside the width calculation, preventing boxes from overflowing unexpectedly.",
    code: `/* CSS ruleset mapping */
body {
    background-color: #f8fafc;
}

/* Class Selector */
.card-container {
    width: 350px;
    margin: 20px auto;
    padding: 15px;
    border: 3px solid #008080;
    background-color: #ffffff;
}

/* ID Selector */
#special-title {
    color: #e11d48;
}`,
    lab: `Lab Part A: Linking Stylesheets (20 Mins)
1. Create a subdirectory 'css/' in your project root, creating a stylesheet named 'style.css'.
2. Link style.css inside index.html's head: <link rel="stylesheet" href="css/style.css">.

Lab Part B: Selectors & Base Coloring (20 Mins)
1. Code class selectors (.card-profile) and ID selectors (#header-main) to override body styles.
2. Apply solid borders, background-colors, and width values to target divs.

Lab Part C: Box Model Layout Adjustments (20 Mins)
1. Add 20px padding to prevent content from touching container borders.
2. Set 'margin: auto' to center blocks, and add margins between text nodes to prevent collision overlays.`,
    challenge: "CSS Selector & Box Overlap Debug: Fix selector styling errors. Mismatch: h1 { color = blue; margin 10px }. Correct to color: blue; margin: 10px;. Solve a layout issue where padding adds to total width causing a box to overflow its wrapper. Fix it by applying box-sizing: border-box; to the universal selector.",
    homework: "Apply padding, borders, and margins to the hobby items and taxonomy lists on favorites.html to group them into readable visual cards. Sketch a card layout showing how the content, padding, border, and margin sit relative to each other.",
    outcome: "An HTML page styled externally with custom margins, padding, borders, and width constraints."
  },
  {
    num: "Session 7",
    title: "Visual Polish",
    subtitle: "Typography, Colors, & Backgrounds",
    objectives: "Import Google Fonts, define color rules (Hex, RGB, HSL), audit color contrasts, and style background properties.",
    topics: "font-family, google fonts importing, Hex/RGB/HSL color systems, background gradients, accessibility contrast ratios.",
    notes: "Avoid default primary colors (red, blue). Choose modern HSL/Hex coordinate palettes. Check readability contrasts using DevTools.",
    activities: "Harmonious color palette design challenge; Google typography pairing setups.",
    lecture: "Let's make our designs look professional. We will customize fonts using Google Fonts. Avoid default browser fonts; use the 'font-family' property to pair modern body fonts (like 'Open Sans' or 'Inter') with clean heading fonts (like 'Montserrat' or 'Outfit'). We will learn how to load font files using @import rules at the top of our CSS. Colors can be set in CSS using multiple formats: Names, Hexadecimal codes (e.g. #003366), RGB coordinates (e.g. rgb(0, 51, 102)), or HSL values (Hue, Saturation, Lightness). HSL is particularly useful for establishing cohesive color variations. We can also add transparency using RGBA and HSLA declarations. We can set custom page background colors or background images. Images are customized using background-image: url(), positioned using background-position: center;, and sized using background-size: cover; to scale fluidly without stretching. We will also learn how to create linear gradient backgrounds. Always check color contrast: dark text on a dark background is unreadable and violates WCAG (Web Content Accessibility Guidelines) AA accessibility standards. We must maintain a contrast ratio of at least 4.5:1 for standard text.",
    code: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

body {
    font-family: 'Inter', sans-serif;
    color: #1e293b; /* High-contrast gray */
    background: linear-gradient(135deg, #003366, #008080);
}`,
    lab: `Lab Part A: Google Fonts Pairing Integration (20 Mins)
1. Open Google Fonts (fonts.google.com). Select a clean heading font (e.g. Montserrat or Outfit) and a readable body font (e.g. Open Sans or Inter).
2. Copy the @import CSS code. Place it at the very top of your css/style.css file.
3. Apply the headings font family to h1, h2, h3, h4 selectors, and the body font family to body, p, li, td, label selectors. Configure line-height: 1.6 globally.

Lab Part B: The Horizontal Navigation Menu (20 Mins)
1. In index.html, modify your horizontal text menu by wrapping it inside semantic navigation tags: <nav><ul><li><a href="index.html">Home</a></li>...</ul></nav>. Update other HTML pages with this same structure.
2. In css/style.css, remove default list bullets using list-style-type: none; on nav ul.
3. Make list items flow horizontally by setting display: inline-block; on nav ul li. Add horizontal margin space (e.g. margin-right: 20px;).
4. Style links inside the nav menu: set text-decoration: none; to remove underlines, and configure colors to contrast high against the header background. Add a transition property: transition: color 0.3s ease;.
5. Add a hover selector: nav ul li a:hover { color: #008080; text-decoration: underline; } to create an interactive hover swap effect.

Lab Part C: The Visual Background Gradient (20 Mins)
1. Apply a CSS gradient to the body of your website. Configure a linear gradient using background: linear-gradient(135deg, #eef2f3, #8e9eab); or select cohesive HSL codes.
2. Group your cards (profile-card, sitemap lists, hobby elements) and set their backgrounds to #ffffff (white) so they contrast clearly against the new gradient backdrop. Add a subtle shadow using box-shadow: 0 4px 10px rgba(0,0,0,0.05);.
3. Save all files and open them in Chrome to inspect visual changes, testing accessibility color contrasts using Developer Tools.`,
    challenge: "WCAG Accessibility Contrast Rescue: A page has white text (#ffffff) on a bright yellow background (#ffd700). Explain why this fails accessibility checks. Recode the CSS ruleset to use a high-contrast dark gray text (#333333) on the yellow backdrop, or switch the background color to a deep navy blue (#003366) to meet WCAG AA standards.",
    homework: "Select a cohesive color palette of 3 colors (primary, secondary, accent background). Apply them uniformly across all titles, backgrounds, and links in your website. Document the hexadecimal and HSL codes in your notebook.",
    outcome: "A website with a standardized typographic system, high-contrast colors, and interactive menu links."
  },
  {
    num: "Session 8",
    title: "Space & Alignment",
    subtitle: "Intro to Flexbox",
    objectives: "Initialize flex containers and flex items, align boxes along main and cross axes, and build responsive grids.",
    topics: "display: flex, main axis (justify-content), cross axis (align-items), flex-direction, flex-wrap, gap spacing.",
    notes: "Flexbox is a magnetic clothesline. Items sit on axes. Spacing and wrap behaviors adapt containers dynamically.",
    activities: "Human Flexbox physical alignment activity; interactive Flexbox Froggy training sessions.",
    lecture: "How do we arrange boxes side-by-side? In the past, layout styling was difficult. Now we use CSS Flexbox. By setting display: flex on a parent container, we turn it into a flex container, and all its children become flex items. We can control how they align: justify-content: aligns items horizontally (along the main axis) using space-between, space-around, center, etc. align-items: aligns items vertically (cross axis). flex-wrap: wrap forces wrapping if the screen is too narrow. Flexbox is ideal for layout card grids, headers, and navigation menus.",
    code: `/* Flex container styling rules */
.nav-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
}
.gallery-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}
.gallery-card {
    flex: 1 1 250px;
}`,
    lab: `Lab Part A: The Flexbox Row Header Layout (20 Mins)
1. Target your website's header elements. Declare display: flex inside the header class selector.
2. Set justify-content: space-between and align-items: center to distribute the title and nav elements.

Lab Part B: The Flexbox Card Grid (20 Mins)
1. Structure card nodes in gallery.html. Declare display: flex and flex-wrap: wrap on the grid.
2. Add a 'gap: 20px' property to create predictable margins between elements.

Lab Part C: Side-by-Side Flex Columns (20 Mins)
1. Edit school.html. Wrap text content blocks and images inside a flex wrapper.
2. Style flex-direction: row, adjusting flex-basis values to distribute content areas 60% text / 40% graphic.`,
    challenge: "Perfect Center: Center a square container vertically and horizontally using exactly three CSS flex rules. (display: flex, justify-content: center, align-items: center)",
    homework: "Convert favorites.html lists to align side-by-side using flex boxes, and draw a layout axis sketch in your notebook.",
    outcome: "A structured card gallery layout that dynamically aligns itself using CSS Flexbox rules."
  },
  {
    num: "Session 9",
    title: "Designing for All Screens",
    subtitle: "Media Queries & Breakpoints",
    objectives: "Verify viewport meta tags, construct fluid grids, and write CSS media queries targeting mobile layout adjustments.",
    topics: "Viewport meta tag config, mobile-first design, media queries (@media), layout breakpoints (768px, 600px), fluid media scaling.",
    notes: "Websites are fluid like water. Mobile-first: style default elements for phone widths, adding larger overrides with @media queries.",
    activities: "Chrome DevTools screen-resizing responsive reviews; breakpoint layout wireframing.",
    lecture: "A web designer must make pages display beautifully on desktop screens, tablets, and mobile phones. This is called Responsive Design. First, you must ensure the viewport meta tag exists in your HTML <head>. Then, we use Media Queries (@media) in CSS to apply styles only when the screen size is within specific boundaries. We design mobile-first: style the default layout for phones, then use media queries to modify elements for larger monitors. Keep widths flexible using percentages or max-width: 100% on images.",
    code: `/* Default mobile-first layout (Phone scale) */
.col-container {
    display: flex;
    flex-direction: column;
}
img {
    max-width: 100%;
    height: auto; /* Fluid media rule */
}

/* Tablet & Desktop viewport override */
@media (min-width: 768px) {
    .col-container {
        flex-direction: row;
    }
}`,
    lab: `Lab Part A: The Mobile Viewport Audit (20 Mins)
1. Open index.html. Verify the viewport meta tag exists in your head block.
2. Launch Chrome inspector, enable device layout toggles, and audit layout dimensions.

Lab Part B: Responsive Menus & Mobile Grids (20 Mins)
1. Write a media query: @media (max-width: 600px) inside style.css.
2. Inside this block, configure navigation links to stack vertically as blocks, and expand card widths to 100%.

Lab Part C: Fluid Images & Fluid Cards Layouts (20 Mins)
1. Add max-width: 100% and height: auto to images to prevent content clipping.
2. Modify contact form input widths to fill viewport blocks on devices smaller than 480px.`,
    challenge: "Layout Overflow Hunt: Resolve a bug where an absolute 800px table creates horizontal scrolling on mobile viewports.",
    homework: "Format your contact form submit buttons and fields with responsive media queries for screens under 480px, optimizing paddings.",
    outcome: "A fully responsive website structure transitioning fluidly from multi-column desktop layouts to single-column phone screens."
  },
  {
    num: "Session 10",
    title: "Structural Synthesis",
    subtitle: "Cohesive Multi-page Project",
    objectives: "Assemble directory paths, link global stylesheets, set up structural templates, and configure wildcard styles resets.",
    topics: "Multi-page routing paths, relative route syntax (../), global stylesheets, universal resets (*), template header/footer blocks.",
    notes: "Consolidate files into organized project directories. Apply universal wildcard box sizing resets to align default rendering boxes.",
    activities: "Asset Tree Mapping game; layout routing link inspections.",
    lecture: "It's time to build our Capstone project! A professional website is not just a single file. It is a cohesive collection of pages linked together in a folder structure. To maintain design consistency across multiple pages, we link all pages to a single global stylesheet (e.g. css/global.css) containing shared rules. We also need a global style reset. Browsers add default padding, margins, and border behaviors to body headers, paragraphs, and list elements, which vary across browsers. Adding a universal border-box reset using the wildcard selector (*) ensures that all layout boxes are measured uniformly. A key challenge in multi-page projects is folder organization. We must keep our assets (images, stylesheets, files) organized inside clean subfolders and verify relative path pointers. When linking pages, absolute references are used for external domains, while relative path traversals are crucial for routing internally, including folder traversal operators like stepping out (../) of subdirectories to link global styles or headers.",
    code: `/* global.css style reset and globals */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
body {
    font-family: Arial, sans-serif;
    background-color: #f8fafc;
}
.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1100px;
    margin: 0 auto;
}`,
    lab: `Lab Part A: The Capstone Workspace Mapping (20 Mins)
1. Select your capstone track: Personal Portfolio or Small Business.
2. Map out and create the 5 required HTML files in your root: index.html, about.html, services.html, gallery.html, and contact.html.
3. Configure identical metadata tags and viewport scopes.

Lab Part B: The Shared Global Stylesheet (20 Mins)
1. Create a global.css file inside a 'css/' folder. Link global.css inside all 5 HTML header blocks.
2. Write a wildcard border-box reset ruleset at the top of global.css to standardize layouts.

Lab Part C: The Global Header and Footer Layout Template (20 Mins)
1. Code semantic header, navigation, and footer blocks, adding copyright symbols.
2. Insert identical layout templates into all 5 documents, and test routing link paths.`,
    challenge: "Relative Path Debugging: Explain why a stylesheet path href='css/global.css' fails for an HTML file placed inside pages/ subdirectory. Recode to ../css/global.css.",
    homework: "Draft text headings and content copy for pages 2 and 3 of the capstone project. Organize asset images inside images/ folder.",
    outcome: "A cohesive, connected multi-page site prototype sharing a global stylesheet layout and layout reset."
  },
  {
    num: "Session 11",
    title: "Polish & Test",
    subtitle: "Debugging & Code Validations",
    objectives: "Audit elements panel configurations inside DevTools, validation markup tags via W3C checkers, and audit form input accessibility.",
    topics: "Chrome DevTools inspection panel, visual box model audits, W3C markup validator sweeps, CSS validators, accessibility standards.",
    notes: "Debugging is an detective investigation. Look for crossed-out overrides in the inspector panel to track specificity overrides.",
    activities: "Pair programming bug swap debugging game; validator report audits.",
    lecture: "Before deploying websites, we must conduct comprehensive testing. Today we focus on three pillars of quality assurance: layout debugging, accessibility (a11y) auditing, and markup validation. Chrome DevTools is our primary tool. Using the Elements tab, we can inspect HTML structures, view active styling boxes in the box model sub-pane, and edit values live to troubleshoot alignment issues. Specificity overrides can cause rules to be ignored; DevTools displays these as crossed-out styling lines. Next, we validate code using W3C markup services to catch unclosed tags, syntax warnings, and obsolete properties. Finally, we audit accessibility to ensure text matches standard contrast margins (minimum 4.5:1 ratio), images have descriptive alt texts, and forms utilize semantic labels linked directly to inputs using the matching 'for' and 'id' attributes.",
    code: `/* Debugging wireframe overrides class */
.debug-wireframe {
    outline: 2px dashed #e11d48 !important;
}

/* Accessibility focus indicators */
input:focus, textarea:focus {
    outline: 3px solid #008080;
    outline-offset: 2px;
}`,
    lab: `Lab Part A: Chrome DevTools Audits (20 Mins)
1. Open the project homepage in Chrome. Open Elements DevTools.
2. Inspect layout padding elements using the box model sub-pane.
3. Edit flex properties live to debug alignment bottlenecks.

Lab Part B: W3C Validator Checks (20 Mins)
1. Open the W3C markup validation service. Validate all 5 HTML pages.
2. Repair unclosed tags, duplicate class IDs, and missing attributes.
3. Validate css/global.css via the W3C CSS Validator.

Lab Part C: Capstone Bug Sweep (20 Mins)
1. Check contact.html form label maps. Confirm for and id attribute spellings match.
2. Verify visual color contrast thresholds using DevTools contrast checkers.
3. Validate relative linking pathways across all files.`,
    challenge: "The Specificity Puzzle: Text on <p class='highlight'> is grey instead of white because of a general p CSS rule. Find the override in DevTools Styles and fix it.",
    homework: "Outline a 2-minute presentation cue card listing your site's goal, visual style guidelines, layout reset rules, and proudest custom component.",
    outcome: "A fully validated, semantic, responsive, and accessible 5-page capstone site with zero layout bugs or broken relative links."
  },
  {
    num: "Session 12",
    title: "The Grand Showcase",
    subtitle: "Presentation & Graduation",
    objectives: "Present a design solution, explain codebase choices, conduct constructive critiques using the I Like / I Wonder model, and map self-directed growth steps.",
    topics: "Static web hosting (Netlify, GitHub Pages), public URL routing, tech presentation delivery, constructive feedback models (I Like / I Wonder), self-study paths.",
    notes: "Structure critiques with positive phrasing. Guide students on how folder structures map to public hosting environments. Distribute graduation certificates.",
    activities: "The Showcase Gallery walk review session; classmate website critiques.",
    lecture: "Congratulations on building your first responsive multi-page website! Today is our graduation and presentation showcase. In the software industry, launching a site is only half the battle. Developers must present their work, explain architectural and styling decisions to stakeholders, and conduct peer code reviews to gather design feedback. We will discuss web hosting basics, exploring how static file hosters like Netlify or GitHub Pages upload your root folder assets to map them to public URLs. We will practice the 'I Like / I Wonder' feedback framework, which structures evaluations positively by offering compliments alongside constructive recommendations. Finally, we will outline future self-study paths, comparing Flexbox's layout style with advanced CSS Grid and JavaScript functionalities.",
    code: `/* Showcase celebration gradient banner */
.celebration-banner {
    background: linear-gradient(135deg, #008080, #003366);
    color: #ffffff;
    text-align: center;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.15);
}`,
    lab: `Lab Part A: Final Presentation Deck Prep (20 Mins)
1. Run a final project test sweep in Chrome. Check image scales and responsiveness.
2. Confirm nav links, buttons, and form validations load correctly.
3. Re-read notebook cues to prepare for the live showcase.

Lab Part B: Peer Audit Workshop (20 Mins)
1. Exchange seats with a partner and review their site layout.
2. Write one layout compliment and one suggestion on their review sheets using the 'I Like / I Wonder' model.

Lab Part C: Live Showcase Session (20 Mins)
1. Present your 5-page capstone website live, resizing browser screens.
2. Describe your global CSS reset and styling class rules.
3. Receive your graduation certificate and celebrate program graduation!`,
    challenge: "Constructive Critique: Formulate one visual style compliment and one layout improvement recommendation for a peer's project.",
    homework: "Share your capstone code folder with your family. Look up basic CSS Grid layouts tutorials as your next step.",
    outcome: "Successful live deployment audit, technical walkthrough, and peer review of a responsive multi-page capstone website."
  }
];
