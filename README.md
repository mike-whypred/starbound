# ✧ Starbound — Your Birth Sky

Discover the celestial tapestry that witnessed your first breath. Starbound visualizes the night sky as it appeared at the moment and place of your birth, showing the stars, constellations, and cosmic details that marked your arrival.

## Features

- **Accurate Star Positions** — Uses astronomical calculations to determine the exact positions of 100+ bright stars based on your birth date, time, and location
- **Constellation Lines** — Visualizes classic constellation patterns connecting major stars
- **Interactive Sky** — Drag to rotate and explore the celestial hemisphere
- **Celestial Data** — Displays moon phase, zodiac sign, and visible star count
- **Star Information** — Hover over stars to see their names, constellations, and magnitudes
- **Beautiful Design** — Ethereal cosmic aesthetic with glowing stars and subtle nebula effects

## How to Use

1. Open `index.html` in a web browser (or serve via local server)
2. Enter your birth date, time, and location
3. Click "Reveal My Sky" to view your birth sky
4. Drag the sky to rotate and explore
5. Hover over stars to see their details

## Running Locally

Simply open `index.html` directly in a browser, or serve it via a local server:

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js
npx serve
```

Then visit `http://localhost:8080`

## Technical Details

### Astronomical Calculations

The app performs real astronomical calculations including:

- **Julian Date conversion** — Converts dates to Julian Day Numbers for astronomical calculations
- **Sidereal Time** — Calculates Local Sidereal Time based on location and date
- **Coordinate transformation** — Converts star positions from equatorial (RA/Dec) to horizontal (Alt/Az) coordinates
- **Precession correction** — Adjusts star positions from J2000 epoch to the birth date
- **Atmospheric refraction** — Accounts for light bending near the horizon

### Star Catalog

Includes 100+ of the brightest stars visible to the naked eye, with:
- Right Ascension and Declination (J2000 epoch)
- Apparent visual magnitude
- Spectral color
- Constellation membership

### Constellation Lines

Visualizes major constellation patterns including:
- Ursa Major (Big Dipper)
- Orion
- Scorpius
- Leo
- Cygnus
- Cassiopeia
- And many more

## Files

- `index.html` — Main HTML structure
- `styles.css` — Cosmic-themed styling
- `app.js` — Main application logic and canvas rendering
- `astronomy.js` — Astronomical calculation functions
- `stars-data.js` — Star catalog and city coordinates

## Browser Support

Works best in modern browsers (Chrome, Firefox, Safari, Edge) with HTML5 Canvas support.

## Credits

Star data based on the Yale Bright Star Catalogue and Hipparcos Catalogue.

---

*The stars remember* ✧

