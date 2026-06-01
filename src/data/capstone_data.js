export const capstoneData = {
  portfolio: {
    title: "Personal Portfolio Website",
    desc: "A custom web portfolio focused on personal identity, hobbies, school projects, and future career goals.",
    pages: [
      {
        name: "index.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio | Home</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">Alex's Space</span>
            <nav class="nav-menu">
                <a href="index.html" class="active">Home</a>
                <a href="about.html">About</a>
                <a href="hobbies.html">Hobbies</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html">Contact</a>
            </nav>
        </div>
    </header>

    <main class="hero-section">
        <div class="hero-content">
            <h1>Hi, I'm Alex Johnson</h1>
            <h3>Aspiring Front-End Developer & Tech Enthusiast</h3>
            <p>Welcome to my online space! I am a student passionate about crafting clean user interfaces, structuring responsive grid boxes, and learning how the web works behind the scenes.</p>
            <div class="cta-buttons">
                <a href="about.html" class="btn btn-primary">Learn About Me</a>
                <a href="contact.html" class="btn btn-secondary">Get In Touch</a>
            </div>
        </div>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Alex Johnson. Built with HTML5 &amp; CSS3 for the EdgeStrides Web Design Showcase.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "about.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Me | My Portfolio</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">Alex's Space</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html" class="active">About</a>
                <a href="hobbies.html">Hobbies</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html">Contact</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <section class="profile-card-layout">
            <div class="profile-text">
                <h2>About Myself</h2>
                <p>Hello! I am Alex, a student currently enrolled in the EdgeStrides Web Design course. I enjoy solving visual puzzles, designing layout systems, and mapping out user flows. My goals are to master CSS Grid layouts and delve into JavaScript programming to build interactive web platforms.</p>
                
                <h3>Education & Achievements</h3>
                <ul>
                    <li><strong>EdgeStrides Coding Certificate</strong> - Completed intensive HTML &amp; CSS modules (2026)</li>
                    <li><strong>High School Technology Club</strong> - Active Member (2025 - Present)</li>
                    <li><strong>School Math Olympiad</strong> - Third Place Individual (2025)</li>
                </ul>
            </div>
            <div class="profile-sidebar">
                <h3>My Skills</h3>
                <div class="skill-tag">HTML5 Markup</div>
                <div class="skill-tag">CSS3 Styling</div>
                <div class="skill-tag">Responsive Design</div>
                <div class="skill-tag">Flexbox Alignments</div>
                <div class="skill-tag">W3C Validation</div>
            </div>
        </section>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Alex Johnson. Built with HTML5 &amp; CSS3 for the EdgeStrides Web Design Showcase.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "hobbies.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hobbies | My Portfolio</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">Alex's Space</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html">About</a>
                <a href="hobbies.html" class="active">Hobbies</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html">Contact</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <h2>My Hobbies &amp; Interests</h2>
        <p>Outside of coding, I participate in a variety of recreational and sports activities that keep me active and inspired.</p>
        
        <section class="hobbies-grid">
            <div class="hobby-card">
                <h3>Chess &amp; Strategy</h3>
                <p>I enjoy playing tactical strategy games. Chess teaches me to think steps ahead, plan layout positions, and analyze system scenarios - concepts that help when debugging unclosed elements in my stylesheets.</p>
            </div>
            <div class="hobby-card">
                <h3>Photography</h3>
                <p>Capturing structural angles, light levels, and details helps my design eye. I use my own photographs inside my gallery, ensuring that all graphics scale fluidly across device viewports.</p>
            </div>
            <div class="hobby-card">
                <h3>Hiking &amp; Outdoors</h3>
                <p>Exploring nature trails keeps me refreshed. Nature's color palettes inspire the background gradients and high-contrast styling variables I use in my stylesheets.</p>
            </div>
        </section>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Alex Johnson. Built with HTML5 &amp; CSS3 for the EdgeStrides Web Design Showcase.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "gallery.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gallery | My Portfolio</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">Alex's Space</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html">About</a>
                <a href="hobbies.html">Hobbies</a>
                <a href="gallery.html" class="active">Gallery</a>
                <a href="contact.html">Contact</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <h2>My Capture Gallery</h2>
        <p>A collection of structural angles, textures, and nature shots styled using Flexbox wrap margins.</p>
        
        <section class="photo-gallery">
            <figure class="gallery-item">
                <div class="img-placeholder" style="height: 200px; background: linear-gradient(135deg, #3b82f6, #1d4ed8);"></div>
                <figcaption><strong>Urban Lines</strong> - Capturing architectural grid alignments inside city corridors.</figcaption>
            </figure>
            <figure class="gallery-item">
                <div class="img-placeholder" style="height: 200px; background: linear-gradient(135deg, #10b981, #047857);"></div>
                <figcaption><strong>Forest Path</strong> - Exploring natural organic color systems and lighting ratios.</figcaption>
            </figure>
            <figure class="gallery-item">
                <div class="img-placeholder" style="height: 200px; background: linear-gradient(135deg, #f59e0b, #b45309);"></div>
                <figcaption><strong>Sunset Gradients</strong> - Curating background color palettes from natural light cycles.</figcaption>
            </figure>
        </section>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Alex Johnson. Built with HTML5 &amp; CSS3 for the EdgeStrides Web Design Showcase.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "contact.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact | My Portfolio</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">Alex's Space</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html">About</a>
                <a href="hobbies.html">Hobbies</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html" class="active">Contact</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <h2>Get In Touch</h2>
        <p>Have questions or want to collaborate? Fill out the validated message form below to reach me!</p>
        
        <section class="form-container">
            <form action="#" method="POST" class="styled-form">
                <div class="form-group">
                    <label for="name">Full Name:</label>
                    <input type="text" id="name" name="name" placeholder="John Doe" required>
                </div>
                
                <div class="form-group">
                    <label for="email">Email Address:</label>
                    <input type="email" id="email" name="email" placeholder="john@domain.com" required>
                </div>
                
                <div class="form-group">
                    <label for="subject">Topic Category:</label>
                    <select id="subject" name="subject">
                        <option value="collaboration">Project Collaboration</option>
                        <option value="feedback">Design Feedback</option>
                        <option value="other">General Inquiry</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="message">Your Message:</label>
                    <textarea id="message" name="message" rows="6" placeholder="Type your comments here..." required></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary">Send Message</button>
            </form>
        </section>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Alex Johnson. Built with HTML5 &amp; CSS3 for the EdgeStrides Web Design Showcase.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "css/global.css",
        type: "css",
        code: `/* ==============================================================================
   Alex's Portfolio - Global Stylesheet & Reset
   ============================================================================== */

/* 1. Wildcard border-box Reset */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* 2. Style Variables and Resets */
body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, Arial, sans-serif;
    color: #334155;
    background-color: #f8fafc;
    line-height: 1.6;
}

/* 3. Global Navigation Header */
#main-header {
    background-color: #0f172a;
    color: #ffffff;
    padding: 15px 0;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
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
    color: #38bdf8;
}
.nav-menu a {
    color: #94a3b8;
    text-decoration: none;
    margin-left: 20px;
    font-weight: 600;
    transition: color 0.3s;
}
.nav-menu a:hover, .nav-menu a.active {
    color: #ffffff;
}

/* 4. Global Footer */
#main-footer {
    background-color: #0f172a;
    color: #94a3b8;
    text-align: center;
    padding: 20px 0;
    font-size: 0.9rem;
    margin-top: 40px;
}

/* 5. Layout Containers */
.content-container {
    max-width: 900px;
    margin: 40px auto;
    padding: 0 20px;
}
.content-container h2 {
    color: #0f172a;
    margin-bottom: 10px;
    border-bottom: 2px solid #e2e8f0;
    padding-bottom: 10px;
}
.content-container p {
    margin-bottom: 20px;
}

/* 6. Home Hero Section */
.hero-section {
    max-width: 1100px;
    margin: 60px auto;
    padding: 40px 20px;
    text-align: center;
}
.hero-content h1 {
    font-size: 3rem;
    color: #0f172a;
    margin-bottom: 15px;
}
.hero-content h3 {
    font-size: 1.5rem;
    color: #0284c7;
    margin-bottom: 20px;
}
.hero-content p {
    font-size: 1.15rem;
    max-width: 700px;
    margin: 0 auto 30px auto;
}

/* 7. Interactive Buttons */
.btn {
    display: inline-block;
    padding: 10px 20px;
    text-decoration: none;
    border-radius: 6px;
    font-weight: 600;
    transition: background-color 0.3s;
}
.btn-primary {
    background-color: #0284c7;
    color: #ffffff;
    margin-right: 15px;
}
.btn-primary:hover {
    background-color: #0369a1;
}
.btn-secondary {
    background-color: #e2e8f0;
    color: #0f172a;
}
.btn-secondary:hover {
    background-color: #cbd5e1;
}

/* 8. About Grid Layouts */
.profile-card-layout {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    margin-top: 30px;
}
.profile-text {
    flex: 2 1 400px;
}
.profile-sidebar {
    flex: 1 1 250px;
    background-color: #ffffff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    align-self: flex-start;
}
.skill-tag {
    display: inline-block;
    background-color: #f1f5f9;
    color: #0f172a;
    padding: 5px 12px;
    border-radius: 20px;
    margin: 5px;
    font-size: 0.85rem;
    font-weight: 600;
}

/* 9. Hobbies Flex Grid */
.hobbies-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 30px;
}
.hobby-card {
    flex: 1 1 250px;
    background-color: #ffffff;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    border-top: 4px solid #0284c7;
}
.hobby-card h3 {
    margin-bottom: 10px;
}

/* 10. Photo Gallery Items */
.photo-gallery {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 30px;
}
.gallery-item {
    flex: 1 1 250px;
    background-color: #ffffff;
    padding: 10px;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}
.img-placeholder {
    border-radius: 4px;
    margin-bottom: 10px;
}
.gallery-item figcaption {
    font-size: 0.9rem;
    color: #475569;
}

/* 11. Form Container and inputs */
.form-container {
    background-color: #ffffff;
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    margin-top: 30px;
}
.styled-form .form-group {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
}
.styled-form label {
    font-weight: 600;
    margin-bottom: 8px;
}
.styled-form input, .styled-form textarea, .styled-form select {
    padding: 10px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    font-family: inherit;
    font-size: 1rem;
}
.styled-form input:focus, .styled-form textarea:focus, .styled-form select:focus {
    outline: 2px solid #0284c7;
}

/* 12. Media Queries (Mobile Viewports) */
@media (max-width: 768px) {
    .hero-content h1 {
        font-size: 2.2rem;
    }
    .hero-content h3 {
        font-size: 1.25rem;
    }
    .header-container {
        flex-direction: column;
        gap: 15px;
    }
    .nav-menu a {
        margin: 0 10px;
    }
}`
      }
    ]
  },
  business: {
    title: "Sweet Delights Bakery Website",
    desc: "A professional landing page layout designed for a local simulated bakery showcasing services, catalogs, and bookings.",
    pages: [
      {
        name: "index.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sweet Delights | Home</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">🎂 Sweet Delights</span>
            <nav class="nav-menu">
                <a href="index.html" class="active">Home</a>
                <a href="about.html">Our Story</a>
                <a href="services.html">Menu</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html">Order</a>
            </nav>
        </div>
    </header>

    <main class="hero-banner">
        <div class="hero-overlay">
            <h1>Freshly Baked Daily With Love</h1>
            <p>Indulge in our selection of organic pastries, customized birthday cakes, and freshly brewed local coffee.</p>
            <div class="cta-actions">
                <a href="services.html" class="btn btn-gold">Explore Our Menu</a>
                <a href="contact.html" class="btn btn-white">Place an Order</a>
            </div>
        </div>
    </main>

    <section class="info-strip">
        <div class="info-box">
            <h4>Hours of Operation</h4>
            <p>Mon - Fri: 7 AM - 6 PM | Sat - Sun: 8 AM - 4 PM</p>
        </div>
    </section>

    <footer id="main-footer">
        <p>&copy; 2026 Sweet Delights Bakery. Coheded with EdgeStrides Web Design Program templates.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "about.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Our Story | Sweet Delights</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">🎂 Sweet Delights</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html" class="active">Our Story</a>
                <a href="services.html">Menu</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html">Order</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <h2>Our Bakery Story</h2>
        
        <section class="about-flex">
            <div class="about-text">
                <p>Founded in 2018, Sweet Delights began as a small home kitchen project. Our mission has always been to use organic, local ingredients to craft delicious memories. Every croissant, roll, and pastry is rolled, cut, and baked fresh every single morning by our dedicated bakers.</p>
                <p>We pride ourselves on community engagement, sourcing our grains from regional farms, and designing customizable recipes that cater to gluten-free and vegan preferences.</p>
                
                <h3>Our Core Values</h3>
                <ul>
                    <li><strong>Organic Selection:</strong> Zero artificial preservatives or flavorings.</li>
                    <li><strong>Community First:</strong> Supporting local farming cooperatives.</li>
                    <li><strong>Design Craft:</strong> Transforming pastry-making into an art form.</li>
                </ul>
            </div>
            <div class="about-card">
                <h3>Our Location</h3>
                <p>123 Bakers Street,<br>Flourtown, FT 54321</p>
                <p><strong>Phone:</strong> (555) 123-4567</p>
                <p><strong>Email:</strong> contact@sweetdelights.com</p>
            </div>
        </section>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Sweet Delights Bakery. Coheded with EdgeStrides Web Design Program templates.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "services.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Menu | Sweet Delights</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">🎂 Sweet Delights</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html">Our Story</a>
                <a href="services.html" class="active">Menu</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html">Order</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <h2>Our Menu &amp; Pricing</h2>
        <p>Choose from our daily bakes. We offer custom batch sizing for birthday events and business catering.</p>
        
        <table class="menu-table">
            <caption>Sweet Delights Daily Menu</caption>
            <thead>
                <tr>
                    <th>Pastry &amp; Cakes</th>
                    <th>Description</th>
                    <th>Price</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Butter Croissant</strong></td>
                    <td>Light, flaky, and rolled with French grass-fed butter.</td>
                    <td>$3.50</td>
                </tr>
                <tr>
                    <td><strong>Custom Cupcake</strong></td>
                    <td>Vanilla or chocolate sponge with buttercream and customized designs.</td>
                    <td>$4.00</td>
                </tr>
                <tr>
                    <td><strong>Sourdough Loaf</strong></td>
                    <td>Slow-fermented artisan loaf with wild crusty finish.</td>
                    <td>$6.50</td>
                </tr>
                <tr>
                    <td><strong>Custom Birthday Cake</strong></td>
                    <td>Double-tier cake designed for celebrations (requires booking).</td>
                    <td>$45.00+</td>
                </tr>
            </tbody>
        </table>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Sweet Delights Bakery. Coheded with EdgeStrides Web Design Program templates.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "gallery.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gallery | Sweet Delights</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">🎂 Sweet Delights</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html">Our Story</a>
                <a href="services.html">Menu</a>
                <a href="gallery.html" class="active">Gallery</a>
                <a href="contact.html">Order</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <h2>Visual Inventory Gallery</h2>
        <p>A peek inside our ovens. Take a look at our daily creations and customizable bakes.</p>
        
        <section class="bakery-gallery">
            <figure class="gallery-item">
                <div class="img-box" style="height: 180px; background: linear-gradient(135deg, #fbcfe8, #f472b6);"></div>
                <figcaption><strong>Custom Celebrations</strong> - Vibrant colorful icing and layered birthday designs.</figcaption>
            </figure>
            <figure class="gallery-item">
                <div class="img-box" style="height: 180px; background: linear-gradient(135deg, #ffedd5, #fdba74);"></div>
                <figcaption><strong>Golden Croissants</strong> - Freshly baked croissants fresh out of the ovens.</figcaption>
            </figure>
            <figure class="gallery-item">
                <div class="img-box" style="height: 180px; background: linear-gradient(135deg, #fef3c7, #fde047);"></div>
                <figcaption><strong>Artisan Cookies</strong> - Traditional chocolate-chip recipe rolled with organic brown sugars.</figcaption>
            </figure>
        </section>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Sweet Delights Bakery. Coheded with EdgeStrides Web Design Program templates.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "contact.html",
        type: "html",
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Place Order | Sweet Delights</title>
    <link rel="stylesheet" href="css/global.css">
</head>
<body>
    <header id="main-header">
        <div class="header-container">
            <span class="logo-text">🎂 Sweet Delights</span>
            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="about.html">Our Story</a>
                <a href="services.html">Menu</a>
                <a href="gallery.html">Gallery</a>
                <a href="contact.html" class="active">Order</a>
            </nav>
        </div>
    </header>

    <main class="content-container">
        <h2>Place an Order / Request Booking</h2>
        <p>Submit your order specifications below. Our cake designers will respond within 24 hours.</p>
        
        <section class="order-form-box">
            <form action="#" method="POST" class="order-form">
                <div class="form-group">
                    <label for="username">Your Name:</label>
                    <input type="text" id="username" placeholder="Jane Smith" required>
                </div>
                <div class="form-group">
                    <label for="useremail">Email Address:</label>
                    <input type="email" id="useremail" placeholder="jane@smith.com" required>
                </div>
                <div class="form-group">
                    <label for="pickup-date">Pickup Date:</label>
                    <input type="date" id="pickup-date" required>
                </div>
                <div class="form-group">
                    <label for="order-details">Order Details &amp; Pastry Selection:</label>
                    <textarea id="order-details" rows="5" placeholder="e.g. 1 dozen cupcakes, 2 butter croissants..." required></textarea>
                </div>
                <button type="submit" class="btn btn-gold">Submit Order Request</button>
            </form>
        </section>
    </main>

    <footer id="main-footer">
        <p>&copy; 2026 Sweet Delights Bakery. Coheded with EdgeStrides Web Design Program templates.</p>
    </footer>
</body>
</html>`
      },
      {
        name: "css/global.css",
        type: "css",
        code: `/* ==============================================================================
   Sweet Delights Bakery - Global CSS & Resets
   ============================================================================== */

/* 1. Global Box Sizing Reset */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* 2. Global Styling Variables */
body {
    font-family: 'Georgia', 'Times New Roman', serif;
    background-color: #fafaf9;
    color: #44403c;
    line-height: 1.6;
}

/* 3. Global Nav Header */
#main-header {
    background-color: #78716c;
    color: #ffffff;
    padding: 20px 0;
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
    font-size: 1.6rem;
    font-weight: bold;
    color: #fef08a; /* Soft Gold */
}
.nav-menu a {
    color: #e7e5e4;
    text-decoration: none;
    margin-left: 20px;
    font-weight: bold;
    transition: color 0.3s;
}
.nav-menu a:hover, .nav-menu a.active {
    color: #fef08a;
}

/* 4. Global Footer */
#main-footer {
    background-color: #44403c;
    color: #d6d3d1;
    text-align: center;
    padding: 25px 0;
    margin-top: 50px;
    font-size: 0.85rem;
}

/* 5. Layout Structures */
.content-container {
    max-width: 900px;
    margin: 40px auto;
    padding: 0 20px;
}
.content-container h2 {
    color: #44403c;
    border-bottom: 2px solid #e7e5e4;
    padding-bottom: 10px;
    margin-bottom: 20px;
    font-family: inherit;
}

/* 6. Home Hero Section */
.hero-banner {
    background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), linear-gradient(135deg, #d97706, #78350f);
    height: 450px;
    color: #ffffff;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0 20px;
}
.hero-overlay h1 {
    font-size: 3rem;
    margin-bottom: 15px;
    font-family: inherit;
}
.hero-overlay p {
    font-size: 1.25rem;
    max-width: 600px;
    margin: 0 auto 30px auto;
}

/* 7. Strip Section */
.info-strip {
    background-color: #e7e5e4;
    text-align: center;
    padding: 20px;
}
.info-box h4 {
    margin-bottom: 5px;
    color: #44403c;
}

/* 8. Interactive Buttons */
.btn {
    display: inline-block;
    padding: 12px 24px;
    text-decoration: none;
    border-radius: 30px;
    font-weight: bold;
    font-family: sans-serif;
    font-size: 0.95rem;
    transition: background-color 0.3s, color 0.3s;
}
.btn-gold {
    background-color: #d97706;
    color: #ffffff;
    margin-right: 15px;
}
.btn-gold:hover {
    background-color: #b45309;
}
.btn-white {
    background-color: #ffffff;
    color: #44403c;
}
.btn-white:hover {
    background-color: #e7e5e4;
}

/* 9. About Page layout */
.about-flex {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
}
.about-text {
    flex: 2 1 450px;
}
.about-text p {
    margin-bottom: 15px;
}
.about-card {
    flex: 1 1 250px;
    background-color: #e7e5e4;
    padding: 20px;
    border-radius: 8px;
    align-self: flex-start;
}
.about-card h3 {
    margin-bottom: 10px;
}
.about-card p {
    margin-bottom: 10px;
    font-size: 0.95rem;
}

/* 10. Table styling details */
.menu-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background-color: #ffffff;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.menu-table caption {
    padding: 10px;
    font-weight: bold;
    font-style: italic;
    color: #78716c;
}
.menu-table th, .menu-table td {
    padding: 12px 15px;
    border: 1px solid #e7e5e4;
    text-align: left;
}
.menu-table th {
    background-color: #78716c;
    color: #ffffff;
}
.menu-table tr:nth-child(even) {
    background-color: #fafaf9;
}

/* 11. Gallery Structures */
.bakery-gallery {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 30px;
}
.gallery-item {
    flex: 1 1 250px;
    background-color: #ffffff;
    padding: 10px;
    border: 1px solid #e7e5e4;
    border-radius: 6px;
}
.img-box {
    border-radius: 4px;
    margin-bottom: 10px;
}
.gallery-item figcaption {
    font-size: 0.9rem;
    color: #78716c;
}

/* 12. Form Styles */
.order-form-box {
    background-color: #ffffff;
    padding: 30px;
    border-radius: 8px;
    border: 1px solid #e7e5e4;
    margin-top: 30px;
}
.order-form .form-group {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
}
.order-form label {
    font-weight: bold;
    margin-bottom: 8px;
}
.order-form input, .order-form textarea {
    padding: 10px;
    border: 1px solid #d6d3d1;
    border-radius: 6px;
    font-family: inherit;
    font-size: 1rem;
}
.order-form input:focus, .order-form textarea:focus {
    outline: 2px solid #d97706;
}

/* 13. Responsive Media Breakpoints */
@media (max-width: 768px) {
    .hero-banner h1 {
        font-size: 2.2rem;
    }
    .header-container {
        flex-direction: column;
        gap: 15px;
    }
    .nav-menu a {
        margin: 0 10px;
    }
}`
      }
    ]
  }
};
