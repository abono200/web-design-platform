export const solutionsData = {
  0: { // Session 1
    files: [
      {
        name: "Lab A: Workspace Setup",
        noCode: true,
        instructions: [
          "Install VS Code on your desktop.",
          "Create a project folder named 'edgestrides-web' inside your local documents folder.",
          "Open the 'edgestrides-web' folder inside VS Code to initialize your workspace.",
          "Create a file named 'index.html' in the folder root."
        ]
      },
      {
        name: "Lab B: Skeleton (index.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Personal Profile Page</title>
</head>
<body>
    <!-- Lab B: Valid skeleton loaded -->
</body>
</html>`
      },
      {
        name: "Lab C: Content (index.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Personal Profile Page</title>
</head>
<body>
    <h1>Alex Johnson</h1>
    <h3>Future Software Developer</h3>
    <p>I am a student currently learning web design. I enjoy coding, playing soccer, and solving math puzzles. I am excited to learn how browsers render structural HTML elements.</p>
</body>
</html>`
      }
    ]
  },
  1: { // Session 2
    files: [
      {
        name: "Lab A: Unordered (favorites.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Favorites</title>
</head>
<body>
    <h1>My Favorite Things</h1>
    
    <h2>My Top Interests</h2>
    <ul>
        <li>Coding Projects</li>
        <li>Playing Soccer</li>
        <li>Board Games</li>
    </ul>
</body>
</html>`
      },
      {
        name: "Lab B: Ordered (favorites.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Favorites</title>
</head>
<body>
    <h1>My Favorite Things</h1>
    
    <h2>My Top Interests</h2>
    <ul>
        <li>Coding Projects</li>
        <li>Playing Soccer</li>
        <li>Board Games</li>
    </ul>

    <hr>

    <h2>Top 5 Favorite Movies</h2>
    <ol>
        <li><strong>Inception</strong> - <em>Amazing sci-fi strategy story.</em></li>
        <li><strong>The Matrix</strong> - <em>Classic coding cyberpunk film.</em></li>
        <li><strong>Interstellar</strong> - <em>Beautiful spatial visual rendering.</em></li>
        <li><strong>Spirited Away</strong> - <em>Fantastic creative animation.</em></li>
        <li><strong>Ratatouille</strong> - <em>Inspiring cooking comedy.</em></li>
    </ol>
</body>
</html>`
      },
      {
        name: "Lab C: Nested List (favorites.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Favorites</title>
</head>
<body>
    <h1>My Favorite Things</h1>
    
    <h2>My Top Interests</h2>
    <ul>
        <li>Coding Projects
            <ol>
                <li>HTML Skeleton Layouts</li>
                <li>Inline Formatting Tags</li>
            </ol>
        </li>
        <li>Playing Soccer</li>
        <li>Board Games</li>
    </ul>

    <hr>

    <h2>Top 5 Favorite Movies</h2>
    <ol>
        <li><strong>Inception</strong> - <em>Amazing sci-fi strategy story.</em></li>
        <li><strong>The Matrix</strong> - <em>Classic coding cyberpunk film.</em></li>
        <li><strong>Interstellar</strong> - <em>Beautiful spatial visual rendering.</em></li>
        <li><strong>Spirited Away</strong> - <em>Fantastic creative animation.</em></li>
        <li><strong>Ratatouille</strong> - <em>Inspiring cooking comedy.</em></li>
    </ol>
</body>
</html>`
      }
    ]
  },
  2: { // Session 3
    files: [
      {
        name: "Lab A: Navigation (school.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My School Info</title>
</head>
<body>
    <h1>Welcome to My School</h1>
    
    <nav>
        <a href="index.html">Go to Homepage</a> | 
        <a href="favorites.html">Go to Favorites</a>
    </nav>

    <p>Visit the official <a href="https://edgestrides.com" target="_blank">EdgeStrides Portal</a> to check student resources.</p>
</body>
</html>`
      },
      {
        name: "Lab B: Image Folder (school.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My School Info</title>
</head>
<body>
    <h1>Welcome to My School</h1>
    
    <nav>
        <a href="index.html">Go to Homepage</a> | 
        <a href="favorites.html">Go to Favorites</a>
    </nav>

    <p>Visit the official <a href="https://edgestrides.com" target="_blank">EdgeStrides Portal</a> to check student resources.</p>

    <!-- Relative local image -->
    <p>Here is our classroom computer lab icon:</p>
    <img src="images/school-icon.png" width="350">
</body>
</html>`
      },
      {
        name: "Lab C: Accessible Assets (school.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My School Info</title>
</head>
<body>
    <h1>Welcome to My School</h1>
    
    <nav>
        <a href="index.html">Go to Homepage</a> | 
        <a href="favorites.html">Go to Favorites</a>
    </nav>

    <p>Visit the official <a href="https://edgestrides.com" target="_blank">EdgeStrides Portal</a> to check student resources.</p>

    <!-- Relative local image with description alternative -->
    <p>Here is our classroom computer lab icon:</p>
    <img src="images/school-icon.png" alt="Classroom computer desk layout illustration" width="350">
</body>
</html>`
      }
    ]
  },
  3: { // Session 4
    files: [
      {
        name: "Lab A: Semantics (gallery.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Photo Gallery</title>
</head>
<body>
    <header>
        <h1>Alex's Media Gallery</h1>
        <nav>
            <a href="index.html">Home</a> | 
            <a href="school.html">School</a> | 
            <a href="gallery.html">Gallery</a>
        </nav>
    </header>

    <main>
        <!-- main panel contents go here -->
    </main>

    <footer>
        <p>&copy; 2026 Alex Johnson. Built for EdgeStrides Web Design.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "Lab B: Timetable (gallery.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Photo Gallery</title>
</head>
<body>
    <header>
        <h1>Alex's Media Gallery</h1>
        <nav>
            <a href="index.html">Home</a> | 
            <a href="school.html">School</a> | 
            <a href="gallery.html">Gallery</a>
        </nav>
    </header>

    <main>
        <section>
            <h2>TIMETABLE: Class Schedule</h2>
            <table border="1">
                <caption>Weekly Course Schedule</caption>
                <thead>
                    <tr>
                        <th>Day</th>
                        <th>Course Topic</th>
                        <th>Duration</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Monday</td>
                        <td>HTML Basics &amp; Layout Structures</td>
                        <td>2 Hours</td>
                    </tr>
                    <tr>
                        <td>Wednesday</td>
                        <td>Inline Nested List Formatting</td>
                        <td>2 Hours</td>
                    </tr>
                </tbody>
            </table>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 Alex Johnson. Built for EdgeStrides Web Design.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "Lab C: Captioned Media (gallery.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Photo Gallery</title>
</head>
<body>
    <header>
        <h1>Alex's Media Gallery</h1>
        <nav>
            <a href="index.html">Home</a> | 
            <a href="school.html">School</a> | 
            <a href="gallery.html">Gallery</a>
        </nav>
    </header>

    <main>
        <section>
            <h2>TIMETABLE: Class Schedule</h2>
            <table border="1">
                <caption>Weekly Course Schedule</caption>
                <thead>
                    <tr>
                        <th>Day</th>
                        <th>Course Topic</th>
                        <th>Duration</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Monday</td>
                        <td>HTML Basics &amp; Layout Structures</td>
                        <td>2 Hours</td>
                    </tr>
                    <tr>
                        <td>Wednesday</td>
                        <td>Inline Nested List Formatting</td>
                        <td>2 Hours</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>My Images Collection</h2>
            <figure>
                <div style="width: 300px; height: 180px; background: linear-gradient(135deg, #008080, #003366); border-radius: 4px;"></div>
                <figcaption><strong>Urban Lines</strong> - Capturing architectural grid alignments inside city corridors.</figcaption>
            </figure>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 Alex Johnson. Built for EdgeStrides Web Design.</p>
    </footer>
</body>
</html>`
      }
    ]
  },
  5: { // Session 5
    files: [
      {
        name: "Lab A: Form Setup (contact.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form</title>
</head>
<body>
    <header>
        <h1>Contact Alex</h1>
        <nav>
            <a href="index.html">Home</a> | 
            <a href="contact.html">Contact</a>
        </nav>
    </header>

    <main>
        <h2>Get in Touch</h2>
        <form action="#" method="POST">
            <!-- Form body elements -->
        </form>
    </main>

    <footer>
        <p>&copy; 2026 Alex Johnson. Built for EdgeStrides Web Design.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "Lab B: Input Labels (contact.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form</title>
</head>
<body>
    <header>
        <h1>Contact Alex</h1>
        <nav>
            <a href="index.html">Home</a> | 
            <a href="contact.html">Contact</a>
        </nav>
    </header>

    <main>
        <h2>Get in Touch</h2>
        <form action="#" method="POST">
            <p>
                <label for="full-name">Full Name:</label>
                <input type="text" id="full-name" placeholder="John Doe">
            </p>
            <p>
                <label for="email-address">Email Address:</label>
                <input type="email" id="email-address" placeholder="name@domain.com">
            </p>
        </form>
    </main>

    <footer>
        <p>&copy; 2026 Alex Johnson. Built for EdgeStrides Web Design.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "Lab C: Complete Form (contact.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form</title>
</head>
<body>
    <header>
        <h1>Contact Alex</h1>
        <nav>
            <a href="index.html">Home</a> | 
            <a href="contact.html">Contact</a>
        </nav>
    </header>

    <main>
        <h2>Get in Touch</h2>
        <form action="#" method="POST">
            <p>
                <label for="full-name">Full Name:</label>
                <input type="text" id="full-name" placeholder="John Doe" required>
            </p>
            <p>
                <label for="email-address">Email Address:</label>
                <input type="email" id="email-address" placeholder="name@domain.com" required>
            </p>
            <fieldset>
                <legend>Age Group Select</legend>
                <input type="radio" id="age-teen" name="age-group" value="teen" checked>
                <label for="age-teen">11 - 16 Years</label><br>
                <input type="radio" id="age-adult" name="age-group" value="adult">
                <label for="age-adult">17+ Years</label>
            </fieldset>
            <p>
                <label for="comments">Message Comments:</label><br>
                <textarea id="comments" rows="5" placeholder="Type comments here..." required></textarea>
            </p>
            <button type="submit">Submit Message</button>
        </form>
    </main>

    <footer>
        <p>&copy; 2026 Alex Johnson. Built for EdgeStrides Web Design.</p>
    </footer>
</body>
</html>`
      }
    ]
  },
  6: { // Session 6
    files: [
      {
        name: "Lab A: Link Stylesheet",
        noCode: true,
        instructions: [
          "Create a folder named 'css/' in your project root.",
          "Inside the 'css/' folder, create a blank file named 'style.css'.",
          "Link the stylesheet inside index.html using: <link rel=\"stylesheet\" href=\"css/style.css\"> inside the head tags."
        ]
      },
      {
        name: "Lab B: Selectors (css/style.css)",
        code: `/* ==============================================================================
   Session 6 - CSS Box Model Solution Styles (Lab B: Selectors)
   ============================================================================== */

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    background-color: #f5f5f5;
    font-family: sans-serif;
}

.profile-card {
    background-color: #ffffff;
    border: 2px solid #003366;
    border-radius: 8px;
}`
      },
      {
        name: "Lab C: Spacings (css/style.css)",
        code: `/* ==============================================================================
   Session 6 - CSS Box Model Solution Styles (Lab C: Complete Box Layout)
   ============================================================================== */

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    background-color: #f5f5f5;
    font-family: sans-serif;
    padding: 40px;
}

/* Profile Card layouts */
.profile-card {
    width: 350px;
    background-color: #ffffff;
    border: 2px solid #003366;
    border-radius: 8px;
    padding: 20px;
    margin: 30px auto;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

h1, h2, h3 {
    color: #003366;
    margin-bottom: 10px;
}

p {
    color: #444444;
    line-height: 1.5;
}`
      }
    ]
  },
  7: { // Session 7
    files: [
      {
        name: "Lab A: Fonts (css/style.css)",
        code: `/* ==============================================================================
   Session 7 - Google Fonts & Typography Colors (Lab A: Fonts Setup)
   ============================================================================== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Open Sans', sans-serif;
    color: #333333;
    line-height: 1.6;
}

h1, h2, h3 {
    font-family: 'Montserrat', sans-serif;
    color: #003366;
}`
      },
      {
        name: "Lab B: Nav Styling (css/style.css)",
        code: `/* ==============================================================================
   Session 7 - Google Fonts & Navigation menu (Lab B: Horizontal Nav Menu)
   ============================================================================== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Open Sans', sans-serif;
    color: #333333;
}

h1, h2, h3 {
    font-family: 'Montserrat', sans-serif;
    color: #003366;
}

/* Horizontal navigation rules */
nav ul {
    list-style-type: none;
    background-color: #003366;
    padding: 10px;
    border-radius: 4px;
}
nav ul li {
    display: inline-block;
    margin-right: 15px;
}
nav ul li a {
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.3s ease;
}
nav ul li a:hover {
    color: #008080;
    text-decoration: underline;
}`
      },
      {
        name: "Lab C: Complete Polish (css/style.css)",
        code: `/* ==============================================================================
   Session 7 - Google Fonts & Gradient backdrops (Lab C: Gradient Polish)
   ============================================================================== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Open Sans', sans-serif;
    color: #333333;
    background: linear-gradient(135deg, hsl(210, 30%, 95%), hsl(210, 30%, 85%));
    line-height: 1.6;
    padding: 20px;
}

h1, h2, h3 {
    font-family: 'Montserrat', sans-serif;
    color: #003366;
}

/* Horizontal navigation rules */
nav ul {
    list-style-type: none;
    background-color: #003366;
    padding: 10px;
    border-radius: 4px;
}
nav ul li {
    display: inline-block;
    margin-right: 15px;
}
nav ul li a {
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.3s ease;
}
nav ul li a:hover {
    color: #008080;
    text-decoration: underline;
}

.profile-card {
    background-color: #ffffff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    margin-top: 20px;
}`
      }
    ]
  },
  7: { // Session 8
    files: [
      {
        name: "Lab A: Flex Header (css/style.css)",
        code: `/* ==============================================================================
   Session 8 - Flexbox Row Headers (Lab A: Flex alignment row)
   ============================================================================== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Open Sans', sans-serif;
    background-color: #f1f5f9;
}

/* Flexbox Header alignment row */
.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #003366;
    padding: 15px 30px;
    color: #ffffff;
}

.nav-menu {
    display: flex;
    list-style-type: none;
    gap: 20px;
}
.nav-menu a {
    color: #ffffff;
    text-decoration: none;
}`
      },
      {
        name: "Lab B: Card Grid (css/style.css)",
        code: `/* ==============================================================================
   Session 8 - Flexbox Grid Cards (Lab B: Flex Card layout wrap)
   ============================================================================== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Open Sans', sans-serif;
    background-color: #f1f5f9;
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #003366;
    padding: 15px 30px;
    color: #ffffff;
}

.nav-menu {
    display: flex;
    list-style-type: none;
    gap: 20px;
}
.nav-menu a {
    color: #ffffff;
    text-decoration: none;
}

/* Flexbox Grid Cards spacing wrapper */
.gallery-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    padding: 30px;
}
.gallery-card {
    flex: 1 1 250px;
    background: white;
    padding: 15px;
    border-radius: 6px;
}`
      },
      {
        name: "Lab C: Flex Columns (css/style.css)",
        code: `/* ==============================================================================
   Session 8 - Flex Columns (Lab C: Complete Column Grid)
   ============================================================================== */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Open Sans', sans-serif;
    background-color: #f1f5f9;
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #003366;
    padding: 15px 30px;
    color: #ffffff;
}

.nav-menu {
    display: flex;
    list-style-type: none;
    gap: 20px;
}
.nav-menu a {
    color: #ffffff;
    text-decoration: none;
}

/* Flexbox Grid Cards spacing wrapper */
.gallery-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    padding: 30px;
}
.gallery-card {
    flex: 1 1 250px;
    background: white;
    padding: 15px;
    border-radius: 6px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}`
      }
    ]
  },
  8: { // Session 9
    files: [
      {
        name: "Lab A: Mobile Viewport Audit",
        noCode: true,
        instructions: [
          "Open index.html inside the Google Chrome browser.",
          "Press F12 (or right-click and choose 'Inspect') to load Chrome DevTools.",
          "Activate the Device Toolbar toggle (Cmd+Shift+M or Ctrl+Shift+M).",
          "Test responsive scales by resizing width boundaries down to 320px (mobile width) and look for layout break points."
        ]
      },
      {
        name: "Lab B: Mobile Menus (css/style.css)",
        code: `/* ==============================================================================
   Session 9 - Responsive Menus (Lab B: Stacking layouts on mobile)
   ============================================================================== */

/* Default mobile scale layout */
.header-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    padding: 20px;
    background-color: #003366;
}
.nav-menu {
    display: flex;
    flex-direction: column;
    width: 100%;
    text-align: center;
    gap: 10px;
}

/* Responsive Breakpoint Overrides */
@media (min-width: 768px) {
    .header-container {
        flex-direction: row;
        justify-content: space-between;
    }
    .nav-menu {
        flex-direction: row;
        width: auto;
        gap: 25px;
    }
}`
      },
      {
        name: "Lab C: Fluid Graphics (css/style.css)",
        code: `/* ==============================================================================
   Session 9 - Fluid Images (Lab C: fluid image constraints)
   ============================================================================== */

/* Default mobile scale layout */
.header-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 15px;
    padding: 20px;
    background-color: #003366;
}
.nav-menu {
    display: flex;
    flex-direction: column;
    width: 100%;
    text-align: center;
    gap: 10px;
}
img {
    max-width: 100%;
    height: auto;
}

/* Responsive Breakpoint Overrides */
@media (min-width: 768px) {
    .header-container {
        flex-direction: row;
        justify-content: space-between;
    }
    .nav-menu {
        flex-direction: row;
        width: auto;
        gap: 25px;
    }
}`
      }
    ]
  },
  9: { // Session 10
    files: [
      {
        name: "Lab A: Capstone File Map (index.html)",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Capstone Workspace Root</title>
</head>
<body>
    <h1>Portfolio Landing Root File</h1>
    <p>File structures ready for multi-page templates.</p>
</body>
</html>`
      },
      {
        name: "Lab B: Global Reset (css/global.css)",
        code: `/* ==============================================================================
   Session 10 - Global Reset (Lab B: Wildcard selector borderbox resets)
   ============================================================================== */

*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
body {
    font-family: 'Open Sans', Arial, sans-serif;
    color: #333333;
    background-color: #f8fafc;
    line-height: 1.5;
}`
      },
      {
        name: "Lab C: Shared Header (css/global.css)",
        code: `/* ==============================================================================
   Session 10 - Global Layout (Lab C: Global Shared Nav Header & Footer)
   ============================================================================== */

*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
body {
    font-family: 'Open Sans', Arial, sans-serif;
    color: #333333;
    background-color: #f8fafc;
    line-height: 1.5;
}

#main-header {
    background-color: #003366;
    color: #ffffff;
    padding: 15px 0;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
.header-container {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.logo-text {
    font-size: 1.5rem;
    font-weight: bold;
}
.nav-menu a {
    color: #ffffff;
    text-decoration: none;
    margin-left: 20px;
    font-weight: 600;
}
.nav-menu a:hover {
    color: #008080;
}

#main-footer {
    background-color: #003366;
    color: #ffffff;
    text-align: center;
    padding: 20px 0;
    margin-top: 40px;
}`
      }
    ]
  },
  10: { // Session 11
    files: [
      {
        name: "Lab A: DevTools Inspections",
        noCode: true,
        instructions: [
          "Open your capstone site in Google Chrome.",
          "Right-click on your layout cards and choose 'Inspect' to open the Elements pane.",
          "Check the Computed sub-tab to inspect active margins, padding, and border bounding boxes.",
          "Adjust styles live inside the style rule listings to debug container overflows."
        ]
      },
      {
        name: "Lab B: W3C Validation Checks",
        noCode: true,
        instructions: [
          "Launch the official W3C Markup Validation service (validator.w3.org) inside Chrome.",
          "Upload your HTML documents one-by-one to validate code conformance.",
          "Check and repair any unclosed tag structures, nested headings, or duplicate element IDs.",
          "Submit css/global.css to the CSS Validator (jigsaw.w3.org/css-validator) to locate syntax warnings."
        ]
      },
      {
        name: "Lab C: Accessible Focus CSS (css/global.css)",
        code: `/* Accessible border outlines on focus */
input:focus, textarea:focus {
    outline: 3px solid #008080;
    outline-offset: 2px;
}
.debug-wireframe {
    outline: 2px dashed #e11d48 !important;
}`
      }
    ]
  },
  11: { // Session 12
    files: [
      {
        name: "Lab A: Final Showcase Audit",
        noCode: true,
        instructions: [
          "Launch a final locally-hosted testing sweep of all pages of your Capstone site.",
          "Verify form input required tags restrict blank entries correctly on click.",
          "Confirm layout anchors route properly across all 5 pages without broken pointers.",
          "Prepare your 2-minute presentation cue card listing project highlights."
        ]
      },
      {
        name: "Lab B: Peer Critique Workshop",
        noCode: true,
        instructions: [
          "Swap desk chairs with a classmate to conduct a constructive peer review.",
          "Interact with their project site menu layouts and form elements.",
          "Formulate feedback using the 'I Like / I Wonder' constructive critique model.",
          "Record one visual layout highlight and one suggestion on their review card."
        ]
      },
      {
        name: "Lab C: Grad Showcase CSS (celebration.css)",
        code: `/* Celebration banner styled gradient */
.celebration-banner {
    background: linear-gradient(135deg, #008080, #003366);
    color: #ffffff;
    text-align: center;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.15);
}`
      }
    ]
  }
};
