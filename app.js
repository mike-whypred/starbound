/**
 * STARBOUND — Main Application
 * 
 * Handles user interaction, star visualization, and animations.
 */

class Starbound {
    constructor() {
        // DOM Elements
        this.inputScreen = document.getElementById('input-screen');
        this.skyScreen = document.getElementById('sky-screen');
        this.form = document.getElementById('birth-form');
        this.backBtn = document.getElementById('back-btn');
        this.starfieldCanvas = document.getElementById('starfield');
        this.skyCanvas = document.getElementById('sky-canvas');
        
        // Form inputs
        this.birthdateInput = document.getElementById('birthdate');
        this.birthtimeInput = document.getElementById('birthtime');
        this.locationInput = document.getElementById('location');
        this.latInput = document.getElementById('latitude');
        this.lonInput = document.getElementById('longitude');
        this.suggestionsBox = document.getElementById('location-suggestions');
        
        // Display elements
        this.displayDate = document.getElementById('display-date');
        this.displayLocation = document.getElementById('display-location');
        this.moonPhaseGlow = document.getElementById('moon-phase-glow');
        this.moonPhaseIndicator = document.getElementById('moon-phase-indicator');
        this.indicatorMoon = document.getElementById('indicator-moon');
        this.moonPhaseName = document.getElementById('moon-phase-name');
        this.moonPhasePercent = document.getElementById('moon-phase-percent');
        this.moonIcons = document.querySelectorAll('.moon-icon');
        this.sunSign = document.getElementById('sun-sign');
        this.starCount = document.getElementById('star-count');
        this.starInfo = document.getElementById('star-info');
        this.starName = document.getElementById('star-name');
        this.starConstellation = document.getElementById('star-constellation');
        this.starMagnitude = document.getElementById('star-magnitude');
        
        // Astrology modal elements
        this.zodiacTrigger = document.getElementById('zodiac-trigger');
        this.astroModal = document.getElementById('astro-modal');
        this.astroClose = document.getElementById('astro-close');
        this.astroSymbol = document.getElementById('astro-symbol');
        this.astroSignName = document.getElementById('astro-sign-name');
        this.astroDates = document.getElementById('astro-dates');
        this.astroElement = document.getElementById('astro-element');
        this.astroTraits = document.getElementById('astro-traits');
        this.astroDescription = document.getElementById('astro-description');
        this.astroGuidance = document.getElementById('astro-guidance');
        
        // State
        this.birthData = null;
        this.calculatedStars = [];
        this.rotation = 0;
        this.isDragging = false;
        this.lastMouseX = 0;
        this.animationId = null;
        this.hoveredStar = null;
        this.currentZodiac = null;
        this.shootingStars = [];
        
        // Initialize
        this.init();
    }
    
    init() {
        this.setupBackgroundStarfield();
        this.setupEventListeners();
        this.setupLocationAutocomplete();
        this.setDefaultDate();
    }
    
    setDefaultDate() {
        // Set a reasonable default date (30 years ago)
        const today = new Date();
        const defaultDate = new Date(today.getFullYear() - 30, today.getMonth(), today.getDate());
        this.birthdateInput.value = defaultDate.toISOString().split('T')[0];
        this.birthtimeInput.value = '12:00';
    }
    
    // ============================================
    // BACKGROUND STARFIELD (ambient animation)
    // ============================================
    
    setupBackgroundStarfield() {
        const canvas = this.starfieldCanvas;
        const ctx = canvas.getContext('2d');
        
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resize();
        window.addEventListener('resize', resize);
        
        // Generate random ambient stars
        const stars = [];
        const numStars = 200;
        
        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.8 + 0.2,
                twinkleSpeed: Math.random() * 0.02 + 0.01,
                twinkleOffset: Math.random() * Math.PI * 2
            });
        }
        
        const animate = (time) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            stars.forEach(star => {
                const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7;
                const opacity = star.opacity * twinkle;
                
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
                ctx.fill();
                
                // Add subtle glow to some stars
                if (star.size > 1) {
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                    const gradient = ctx.createRadialGradient(
                        star.x, star.y, 0,
                        star.x, star.y, star.size * 3
                    );
                    gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity * 0.3})`);
                    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
                    ctx.fillStyle = gradient;
                    ctx.fill();
                }
            });
            
            requestAnimationFrame(animate);
        };
        
        requestAnimationFrame(animate);
    }
    
    // ============================================
    // EVENT LISTENERS
    // ============================================
    
    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
        
        // Back button
        this.backBtn.addEventListener('click', () => {
            this.showInputScreen();
        });
        
        // Sky canvas interactions
        this.skyCanvas.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.lastMouseX = e.clientX;
            this.skyCanvas.style.cursor = 'grabbing';
        });
        
        this.skyCanvas.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                const deltaX = e.clientX - this.lastMouseX;
                this.rotation += deltaX * 0.3;
                this.lastMouseX = e.clientX;
                this.renderSky();
            } else {
                this.handleStarHover(e);
            }
        });
        
        this.skyCanvas.addEventListener('mouseup', () => {
            this.isDragging = false;
            this.skyCanvas.style.cursor = 'grab';
        });
        
        this.skyCanvas.addEventListener('mouseleave', () => {
            this.isDragging = false;
            this.skyCanvas.style.cursor = 'grab';
            this.hideStarInfo();
        });
        
        // Touch events for mobile
        this.skyCanvas.addEventListener('touchstart', (e) => {
            this.isDragging = true;
            this.lastMouseX = e.touches[0].clientX;
        });
        
        this.skyCanvas.addEventListener('touchmove', (e) => {
            if (this.isDragging) {
                const deltaX = e.touches[0].clientX - this.lastMouseX;
                this.rotation += deltaX * 0.3;
                this.lastMouseX = e.touches[0].clientX;
                this.renderSky();
            }
        });
        
        this.skyCanvas.addEventListener('touchend', () => {
            this.isDragging = false;
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            if (this.skyScreen.classList.contains('active')) {
                this.setupSkyCanvas();
                this.renderSky();
            }
        });
        
        // Zodiac modal
        this.zodiacTrigger.addEventListener('click', () => {
            this.showAstroModal();
        });
        
        this.astroClose.addEventListener('click', () => {
            this.hideAstroModal();
        });
        
        this.astroModal.addEventListener('click', (e) => {
            if (e.target === this.astroModal) {
                this.hideAstroModal();
            }
        });
    }
    
    showAstroModal() {
        if (!this.currentZodiac) return;
        
        const signName = this.currentZodiac.split(' ')[0]; // Remove emoji
        const data = ZODIAC_DATA[signName];
        
        if (!data) return;
        
        this.astroSymbol.textContent = data.symbol;
        this.astroSignName.textContent = signName;
        this.astroDates.textContent = data.dates;
        this.astroElement.textContent = data.element;
        this.astroTraits.textContent = data.traits;
        this.astroDescription.textContent = data.description;
        this.astroGuidance.textContent = data.guidance;
        
        this.astroModal.classList.remove('hidden');
    }
    
    hideAstroModal() {
        this.astroModal.classList.add('hidden');
    }
    
    updateMoonPhaseBar(phase, phaseName) {
        // Position indicator along the bar (0% to 100%)
        const position = phase * 100;
        
        // Update indicator position
        this.moonPhaseIndicator.style.left = `${position}%`;
        this.moonPhaseGlow.style.left = `${position}%`;
        
        // Update the large indicator moon emoji
        const moonEmoji = Astronomy.getMoonPhaseEmoji(phase);
        this.indicatorMoon.textContent = moonEmoji;
        
        // Update phase name
        this.moonPhaseName.textContent = phaseName;
        
        // Calculate illumination percentage
        let illumination;
        if (phase <= 0.5) {
            illumination = phase * 2 * 100;
        } else {
            illumination = (1 - phase) * 2 * 100;
        }
        this.moonPhasePercent.textContent = `${Math.round(illumination)}% illuminated`;
        
        // Highlight moon icons based on proximity
        this.moonIcons.forEach(icon => {
            const iconPhase = parseFloat(icon.dataset.phase);
            let distance = Math.abs(phase - iconPhase);
            
            // Consider wrap-around for phases near 0/1
            if (distance > 0.5) {
                distance = 1 - distance;
            }
            
            // Remove all classes first
            icon.classList.remove('active', 'nearby');
            
            // Active = exact match (hide it since we show the big one)
            if (distance < 0.065) {
                icon.classList.add('active');
            }
            // Nearby = close phases get slightly highlighted
            else if (distance < 0.15) {
                icon.classList.add('nearby');
            }
        });
    }
    
    // ============================================
    // LOCATION AUTOCOMPLETE
    // ============================================
    
    setupLocationAutocomplete() {
        // Debounce timer for API calls
        let debounceTimer = null;
        
        this.locationInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            
            // Clear stored coordinates when user types - force re-validation
            this.latInput.value = '';
            this.lonInput.value = '';
            
            if (query.length < 2) {
                this.suggestionsBox.classList.remove('active');
                return;
            }
            
            // Debounce API calls (wait 300ms after user stops typing)
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                this.searchLocation(query);
            }, 300);
        });
        
        // Close suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.locationInput.contains(e.target) && !this.suggestionsBox.contains(e.target)) {
                this.suggestionsBox.classList.remove('active');
            }
        });
    }
    
    async searchLocation(query) {
        try {
            // Use OpenStreetMap Nominatim API for geocoding
            const url = `https://nominatim.openstreetmap.org/search?` + new URLSearchParams({
                q: query,
                format: 'json',
                limit: 6,
                addressdetails: 1,
                'accept-language': 'en'
            });
            
            const response = await fetch(url, {
                headers: {
                    'User-Agent': 'Starbound Birth Sky App'
                }
            });
            
            if (!response.ok) throw new Error('Geocoding failed');
            
            const results = await response.json();
            
            if (results.length > 0) {
                this.suggestionsBox.innerHTML = results.map(place => {
                    // Format the display name nicely
                    const displayName = this.formatPlaceName(place);
                    return `<div class="suggestion-item" data-lat="${place.lat}" data-lon="${place.lon}">${displayName}</div>`;
                }).join('');
                this.suggestionsBox.classList.add('active');
                
                // Add click handlers
                this.suggestionsBox.querySelectorAll('.suggestion-item').forEach(item => {
                    item.addEventListener('click', () => {
                        this.locationInput.value = item.textContent;
                        this.latInput.value = item.dataset.lat;
                        this.lonInput.value = item.dataset.lon;
                        this.suggestionsBox.classList.remove('active');
                    });
                });
            } else {
                // Fallback to local cities if API returns nothing
                this.searchLocalCities(query);
            }
        } catch (error) {
            console.warn('Geocoding API error, falling back to local data:', error);
            this.searchLocalCities(query);
        }
    }
    
    formatPlaceName(place) {
        const address = place.address || {};
        const parts = [];
        
        // Get the main place name
        const name = address.city || address.town || address.village || 
                     address.municipality || address.county || place.name.split(',')[0];
        parts.push(name);
        
        // Add state/region for context (especially for US cities)
        if (address.state && address.country_code === 'us') {
            parts.push(address.state);
        }
        
        // Add country
        if (address.country) {
            parts.push(address.country);
        }
        
        return parts.join(', ');
    }
    
    searchLocalCities(query) {
        const queryLower = query.toLowerCase();
        const matches = MAJOR_CITIES.filter(city => 
            city.name.toLowerCase().includes(queryLower)
        ).slice(0, 5);
        
        if (matches.length > 0) {
            this.suggestionsBox.innerHTML = matches.map(city => 
                `<div class="suggestion-item" data-lat="${city.lat}" data-lon="${city.lon}">${city.name}</div>`
            ).join('');
            this.suggestionsBox.classList.add('active');
            
            this.suggestionsBox.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('click', () => {
                    this.locationInput.value = item.textContent;
                    this.latInput.value = item.dataset.lat;
                    this.lonInput.value = item.dataset.lon;
                    this.suggestionsBox.classList.remove('active');
                });
            });
        } else {
            this.suggestionsBox.classList.remove('active');
        }
    }
    
    // ============================================
    // FORM HANDLING
    // ============================================
    
    async handleSubmit() {
        const birthdate = this.birthdateInput.value;
        const birthtime = this.birthtimeInput.value || '00:00';
        let location = this.locationInput.value.trim();
        let latitude = parseFloat(this.latInput.value);
        let longitude = parseFloat(this.lonInput.value);
        
        if (!birthdate || !location) {
            alert('Please enter your birth date and location.');
            return;
        }
        
        // Try to find location by name if coordinates not set or invalid
        if (isNaN(latitude) || isNaN(longitude)) {
            // First try local fallback
            const matchedCity = MAJOR_CITIES.find(city => 
                city.name.toLowerCase().includes(location.toLowerCase()) ||
                location.toLowerCase().includes(city.name.split(',')[0].toLowerCase())
            );
            
            if (matchedCity) {
                latitude = matchedCity.lat;
                longitude = matchedCity.lon;
                location = matchedCity.name;
            } else {
                // Try geocoding API
                try {
                    const result = await this.geocodeLocation(location);
                    if (result) {
                        latitude = result.lat;
                        longitude = result.lon;
                        location = result.name;
                    } else {
                        alert('Could not find that location. Please select from the suggestions.');
                        return;
                    }
                } catch (error) {
                    alert('Could not find that location. Please select from the suggestions.');
                    return;
                }
            }
            
            this.locationInput.value = location;
            this.latInput.value = latitude;
            this.lonInput.value = longitude;
        }
        
        // Parse date and time
        const [year, month, day] = birthdate.split('-').map(Number);
        const [hour, minute] = birthtime.split(':').map(Number);
        
        const date = new Date(Date.UTC(year, month - 1, day, hour, minute));
        
        this.birthData = {
            date,
            location,
            latitude,
            longitude
        };
        
        this.showSkyScreen();
    }
    
    async geocodeLocation(query) {
        const url = `https://nominatim.openstreetmap.org/search?` + new URLSearchParams({
            q: query,
            format: 'json',
            limit: 1,
            addressdetails: 1,
            'accept-language': 'en'
        });
        
        const response = await fetch(url, {
            headers: { 'User-Agent': 'Starbound Birth Sky App' }
        });
        
        if (!response.ok) return null;
        
        const results = await response.json();
        if (results.length === 0) return null;
        
        const place = results[0];
        return {
            lat: parseFloat(place.lat),
            lon: parseFloat(place.lon),
            name: this.formatPlaceName(place)
        };
    }
    
    // ============================================
    // SCREEN TRANSITIONS
    // ============================================
    
    showSkyScreen() {
        this.inputScreen.classList.remove('active');
        
        setTimeout(() => {
            this.skyScreen.classList.add('active');
            this.setupSkyCanvas();
            this.calculateAndRender();
        }, 400);
    }
    
    showInputScreen() {
        this.skyScreen.classList.remove('active');
        
        setTimeout(() => {
            this.inputScreen.classList.add('active');
        }, 400);
    }
    
    // ============================================
    // SKY CALCULATION & RENDERING
    // ============================================
    
    setupSkyCanvas() {
        this.skyCanvas.width = window.innerWidth;
        this.skyCanvas.height = window.innerHeight;
        this.ctx = this.skyCanvas.getContext('2d');
    }
    
    calculateAndRender() {
        const { date, location, latitude, longitude } = this.birthData;
        
        // Update display
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        this.displayDate.textContent = date.toLocaleDateString('en-US', options);
        this.displayLocation.textContent = location;
        
        // Calculate Julian Date
        const jd = Astronomy.dateToJulian(date);
        
        // Moon phase
        const moonPhase = Astronomy.calculateMoonPhase(jd);
        const moonName = Astronomy.getMoonPhaseName(moonPhase);
        this.updateMoonPhaseBar(moonPhase, moonName);
        
        // Sun sign (zodiac)
        const sunLong = Astronomy.calculateSunLongitude(jd);
        const zodiac = Astronomy.getZodiacSign(sunLong);
        this.currentZodiac = zodiac;
        this.sunSign.textContent = zodiac;
        
        // Calculate star positions
        this.calculatedStars = Astronomy.calculateStarPositions(
            BRIGHT_STARS,
            date,
            latitude,
            longitude
        );
        
        // Count visible stars
        const visibleCount = this.calculatedStars.filter(s => s.visible).length;
        this.starCount.textContent = visibleCount.toString();
        
        // Initial render
        this.renderSky();
        
        // Start subtle animation
        this.startSkyAnimation();
    }
    
    renderSky() {
        const { ctx, skyCanvas } = this;
        const width = skyCanvas.width;
        const height = skyCanvas.height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw background gradient
        const bgGradient = ctx.createRadialGradient(
            width / 2, height / 2, 0,
            width / 2, height / 2, Math.max(width, height) * 0.7
        );
        bgGradient.addColorStop(0, '#0d1321');
        bgGradient.addColorStop(0.5, '#0a0a0f');
        bgGradient.addColorStop(1, '#050508');
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, width, height);
        
        // Draw subtle nebula effects
        this.drawNebula(ctx, width, height);
        
        // Draw horizon line
        this.drawHorizon(ctx, width, height);
        
        // Project and draw constellation lines first
        this.drawConstellationLines(ctx, width, height);
        
        // Draw stars
        this.drawStars(ctx, width, height);
        
        // Draw cardinal directions
        this.drawCardinals(ctx, width, height);
    }
    
    drawNebula(ctx, width, height) {
        // Subtle nebula clouds
        const nebulaPoints = [
            { x: width * 0.3, y: height * 0.2, r: 200, color: 'rgba(100, 149, 237, 0.03)' },
            { x: width * 0.7, y: height * 0.6, r: 250, color: 'rgba(231, 111, 81, 0.02)' },
            { x: width * 0.5, y: height * 0.4, r: 180, color: 'rgba(147, 112, 219, 0.02)' },
        ];
        
        nebulaPoints.forEach(nebula => {
            const gradient = ctx.createRadialGradient(
                nebula.x, nebula.y, 0,
                nebula.x, nebula.y, nebula.r
            );
            gradient.addColorStop(0, nebula.color);
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
        });
    }
    
    drawHorizon(ctx, width, height) {
        // Draw a subtle horizon glow
        const horizonY = height * 0.85;
        
        const horizonGradient = ctx.createLinearGradient(0, horizonY - 50, 0, height);
        horizonGradient.addColorStop(0, 'transparent');
        horizonGradient.addColorStop(0.5, 'rgba(232, 213, 183, 0.05)');
        horizonGradient.addColorStop(1, 'rgba(232, 213, 183, 0.1)');
        
        ctx.fillStyle = horizonGradient;
        ctx.fillRect(0, horizonY - 50, width, height - horizonY + 50);
        
        // Horizon line
        ctx.strokeStyle = 'rgba(232, 213, 183, 0.2)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        ctx.lineTo(width, horizonY);
        ctx.stroke();
    }
    
    drawConstellationLines(ctx, width, height) {
        // Group stars by constellation
        const starsByConstellation = {};
        this.calculatedStars.forEach(star => {
            if (!starsByConstellation[star.constellation]) {
                starsByConstellation[star.constellation] = {};
            }
            starsByConstellation[star.constellation][star.name] = star;
        });
        
        // Track constellation centers for labels
        const constellationCenters = {};
        
        // Draw lines for each constellation with enhanced glow
        Object.entries(CONSTELLATION_LINES).forEach(([constellation, lines]) => {
            const constellationStars = starsByConstellation[constellation];
            if (!constellationStars) return;
            
            const visiblePositions = [];
            
            lines.forEach(([starA, starB]) => {
                const a = constellationStars[starA];
                const b = constellationStars[starB];
                
                if (!a || !b || !a.visible || !b.visible) return;
                
                const posA = Astronomy.projectToCanvas(a.altitude, a.azimuth, width, height, this.rotation);
                const posB = Astronomy.projectToCanvas(b.altitude, b.azimuth, width, height, this.rotation);
                
                // Only draw if both points are within canvas bounds
                if (posA.r < 1.5 && posB.r < 1.5) {
                    visiblePositions.push(posA, posB);
                    
                    // Draw glowing constellation line
                    // Outer glow
                    ctx.strokeStyle = 'rgba(232, 213, 183, 0.08)';
                    ctx.lineWidth = 6;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    ctx.moveTo(posA.x, posA.y);
                    ctx.lineTo(posB.x, posB.y);
                    ctx.stroke();
                    
                    // Middle glow
                    ctx.strokeStyle = 'rgba(232, 213, 183, 0.15)';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(posA.x, posA.y);
                    ctx.lineTo(posB.x, posB.y);
                    ctx.stroke();
                    
                    // Core line
                    ctx.strokeStyle = 'rgba(232, 213, 183, 0.35)';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(posA.x, posA.y);
                    ctx.lineTo(posB.x, posB.y);
                    ctx.stroke();
                }
            });
            
            // Calculate constellation center for label
            if (visiblePositions.length >= 2) {
                const centerX = visiblePositions.reduce((sum, p) => sum + p.x, 0) / visiblePositions.length;
                const centerY = visiblePositions.reduce((sum, p) => sum + p.y, 0) / visiblePositions.length;
                constellationCenters[constellation] = { x: centerX, y: centerY };
            }
        });
        
        // Draw constellation labels
        this.drawConstellationLabels(ctx, constellationCenters);
    }
    
    drawConstellationLabels(ctx, centers) {
        ctx.font = '11px "Questrial", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        Object.entries(centers).forEach(([name, pos]) => {
            // Don't draw labels too close to edges
            if (pos.x < 80 || pos.x > ctx.canvas.width - 80) return;
            if (pos.y < 60 || pos.y > ctx.canvas.height - 120) return;
            
            // Draw label with glow effect
            ctx.fillStyle = 'rgba(232, 213, 183, 0.15)';
            ctx.fillText(name.toUpperCase(), pos.x, pos.y - 25);
            ctx.fillText(name.toUpperCase(), pos.x + 1, pos.y - 25);
            
            ctx.fillStyle = 'rgba(232, 213, 183, 0.5)';
            ctx.fillText(name.toUpperCase(), pos.x, pos.y - 25);
        });
    }
    
    drawStars(ctx, width, height) {
        const time = this.animationTime || 0;
        
        // Sort by magnitude (dimmer first, so brighter stars are drawn on top)
        const sortedStars = [...this.calculatedStars].sort((a, b) => b.mag - a.mag);
        
        sortedStars.forEach((star, index) => {
            if (!star.visible) return;
            
            const pos = Astronomy.projectToCanvas(star.altitude, star.azimuth, width, height, this.rotation);
            
            // Only draw if within projection bounds
            if (pos.r > 1.5) return;
            
            // Calculate star size based on magnitude
            const minMag = -1.5;
            const maxMag = 4.5;
            const normalizedMag = (star.mag - minMag) / (maxMag - minMag);
            let baseSize = (1 - normalizedMag) * 4 + 1.5;
            
            // Twinkling effect - each star has unique phase
            const twinklePhase = (index * 0.7) + time * 0.002;
            const twinkle = 0.85 + Math.sin(twinklePhase) * 0.15;
            const size = baseSize * twinkle;
            
            // Calculate opacity based on altitude and twinkling
            const altitudeFactor = Math.min(1, star.altitude / 30);
            let opacity = (0.6 + altitudeFactor * 0.4) * twinkle;
            
            // Extra sparkle for bright stars
            if (star.mag < 1.5) {
                const sparkle = Math.sin(time * 0.005 + index) * 0.2 + 0.8;
                opacity *= sparkle;
            }
            
            // Draw outer glow (larger, softer)
            const outerGlowSize = size * 8;
            const outerGlow = ctx.createRadialGradient(
                pos.x, pos.y, 0,
                pos.x, pos.y, outerGlowSize
            );
            outerGlow.addColorStop(0, this.hexToRgba(star.color, opacity * 0.15));
            outerGlow.addColorStop(0.4, this.hexToRgba(star.color, opacity * 0.05));
            outerGlow.addColorStop(1, 'transparent');
            
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, outerGlowSize, 0, Math.PI * 2);
            ctx.fillStyle = outerGlow;
            ctx.fill();
            
            // Draw inner glow
            const glowSize = size * 4;
            const glowGradient = ctx.createRadialGradient(
                pos.x, pos.y, 0,
                pos.x, pos.y, glowSize
            );
            glowGradient.addColorStop(0, this.hexToRgba(star.color, opacity * 0.6));
            glowGradient.addColorStop(0.3, this.hexToRgba(star.color, opacity * 0.25));
            glowGradient.addColorStop(1, 'transparent');
            
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, glowSize, 0, Math.PI * 2);
            ctx.fillStyle = glowGradient;
            ctx.fill();
            
            // Draw star core with bright center
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
            ctx.fillStyle = this.hexToRgba(star.color, opacity);
            ctx.fill();
            
            // White-hot center for bright stars
            if (star.mag < 2) {
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, size * 0.4, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.8})`;
                ctx.fill();
            }
            
            // Diffraction spikes for very bright stars
            if (star.mag < 1) {
                this.drawDiffractionSpikes(ctx, pos.x, pos.y, size, star.color, opacity, time);
            }
            
            // Store projected position for hover detection
            star.screenX = pos.x;
            star.screenY = pos.y;
            star.screenSize = size + 15;
        });
        
        // Draw shooting stars occasionally
        this.drawShootingStars(ctx, width, height, time);
    }
    
    drawDiffractionSpikes(ctx, x, y, size, color, opacity, time) {
        const spikeLength = size * 6;
        const rotation = time * 0.0003;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // Draw 4 spikes with gradient
        for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2);
            
            const gradient = ctx.createLinearGradient(0, 0, spikeLength, 0);
            gradient.addColorStop(0, this.hexToRgba(color, opacity * 0.6));
            gradient.addColorStop(0.3, this.hexToRgba(color, opacity * 0.2));
            gradient.addColorStop(1, 'transparent');
            
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(spikeLength, -1);
            ctx.lineTo(spikeLength, 1);
            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    drawShootingStars(ctx, width, height, time) {
        // Initialize shooting stars array if needed
        if (!this.shootingStars) {
            this.shootingStars = [];
        }
        
        // Randomly spawn new shooting star (rare)
        if (Math.random() < 0.002 && this.shootingStars.length < 2) {
            this.shootingStars.push({
                x: Math.random() * width * 0.6 + width * 0.2,
                y: Math.random() * height * 0.3 + 50,
                vx: (Math.random() - 0.3) * 15,
                vy: Math.random() * 8 + 4,
                life: 1,
                length: Math.random() * 80 + 40
            });
        }
        
        // Update and draw shooting stars
        this.shootingStars = this.shootingStars.filter(star => {
            star.x += star.vx;
            star.y += star.vy;
            star.life -= 0.02;
            
            if (star.life <= 0) return false;
            
            // Draw shooting star trail
            const gradient = ctx.createLinearGradient(
                star.x, star.y,
                star.x - star.vx * (star.length / 15),
                star.y - star.vy * (star.length / 15)
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${star.life * 0.9})`);
            gradient.addColorStop(0.3, `rgba(200, 220, 255, ${star.life * 0.5})`);
            gradient.addColorStop(1, 'transparent');
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(star.x, star.y);
            ctx.lineTo(
                star.x - star.vx * (star.length / 15),
                star.y - star.vy * (star.length / 15)
            );
            ctx.stroke();
            
            // Bright head
            ctx.beginPath();
            ctx.arc(star.x, star.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.life})`;
            ctx.fill();
            
            return true;
        });
    }
    
    drawCardinals(ctx, width, height) {
        const directions = ['N', 'E', 'S', 'W'];
        const angles = [0, 90, 180, 270];
        
        ctx.font = '14px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        directions.forEach((dir, i) => {
            // Calculate position on horizon
            let azimuth = (angles[i] - this.rotation + 360) % 360;
            
            // Project to canvas edge
            const pos = Astronomy.projectToCanvas(5, azimuth, width, height, this.rotation);
            
            // Only show if roughly in view
            if (pos.x > 50 && pos.x < width - 50) {
                ctx.fillStyle = 'rgba(232, 213, 183, 0.5)';
                ctx.fillText(dir, pos.x, height * 0.82);
            }
        });
    }
    
    handleStarHover(e) {
        const rect = this.skyCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        let foundStar = null;
        
        for (const star of this.calculatedStars) {
            if (!star.visible || star.screenX === undefined) continue;
            
            const dx = x - star.screenX;
            const dy = y - star.screenY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < star.screenSize) {
                foundStar = star;
                break;
            }
        }
        
        if (foundStar) {
            this.showStarInfo(foundStar, e.clientX, e.clientY);
        } else {
            this.hideStarInfo();
        }
    }
    
    showStarInfo(star, x, y) {
        this.starName.textContent = star.name;
        this.starConstellation.textContent = `Constellation: ${star.constellation}`;
        this.starMagnitude.textContent = `Magnitude: ${star.mag.toFixed(2)}`;
        
        // Position tooltip
        const padding = 20;
        let left = x + padding;
        let top = y + padding;
        
        // Keep within viewport
        const rect = this.starInfo.getBoundingClientRect();
        if (left + 200 > window.innerWidth) {
            left = x - 200 - padding;
        }
        if (top + 100 > window.innerHeight) {
            top = y - 100 - padding;
        }
        
        this.starInfo.style.left = `${left}px`;
        this.starInfo.style.top = `${top}px`;
        this.starInfo.classList.remove('hidden');
    }
    
    hideStarInfo() {
        this.starInfo.classList.add('hidden');
    }
    
    startSkyAnimation() {
        this.animationTime = 0;
        
        const animate = (time) => {
            this.animationTime = time;
            
            // Re-render the sky with updated animations
            if (!this.isDragging) {
                this.renderSky();
            }
            
            this.animationId = requestAnimationFrame(animate);
        };
        
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        requestAnimationFrame(animate);
    }
    
    stopSkyAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }
    
    // ============================================
    // UTILITIES
    // ============================================
    
    hexToRgba(hex, alpha) {
        // Remove # if present
        hex = hex.replace('#', '');
        
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
}

// Astrological Reading Data
const ZODIAC_DATA = {
    'Aries': {
        symbol: '♈',
        dates: 'March 21 - April 19',
        element: 'Fire · Cardinal',
        traits: 'Bold, ambitious, confident, enthusiastic, honest, passionate',
        description: 'As the first sign of the zodiac, Aries represents the spark of creation itself. Those born under this sign carry the fire of new beginnings within them—pioneers who forge ahead where others hesitate. Your spirit is that of the warrior and the trailblazer, driven by an innate courage that refuses to be dimmed.',
        guidance: 'The stars that witnessed your birth speak of a destiny shaped by action and initiative. Trust your instincts, for they are sharper than most. Your path is one of leadership, but remember: the greatest warriors know when to temper their fire with wisdom. Let your passion illuminate the way for others.'
    },
    'Taurus': {
        symbol: '♉',
        dates: 'April 20 - May 20',
        element: 'Earth · Fixed',
        traits: 'Reliable, patient, practical, devoted, responsible, stable',
        description: 'Taurus embodies the enduring strength of the earth itself. Those born under this sign possess an unshakeable foundation—a deep connection to the material world and its pleasures. You are the builder, the preserver, the one who transforms dreams into tangible reality through patience and determination.',
        guidance: 'The celestial pattern at your birth reveals a soul destined for abundance and beauty. Your power lies in persistence—the steady force that shapes mountains. Cultivate what brings you joy, for your appreciation of life\'s pleasures is a gift. Remember that flexibility, like the willow, can be its own form of strength.'
    },
    'Gemini': {
        symbol: '♊',
        dates: 'May 21 - June 20',
        element: 'Air · Mutable',
        traits: 'Adaptable, curious, affectionate, quick-witted, expressive, versatile',
        description: 'Gemini represents the eternal dance of duality—the ability to see all sides, to communicate across divides, to embrace change as naturally as breathing. Those born under the Twins carry within them a quicksilver mind, endlessly curious, forever seeking new connections and understanding.',
        guidance: 'Your birth sky reveals a messenger spirit, blessed with the gift of communication and connection. Ideas flow through you like wind through leaves—embrace this fluidity. Your versatility is not inconsistency; it is the mark of a mind vast enough to contain multitudes. Share your insights, for they illuminate paths others cannot see.'
    },
    'Cancer': {
        symbol: '♋',
        dates: 'June 21 - July 22',
        element: 'Water · Cardinal',
        traits: 'Intuitive, protective, compassionate, tenacious, nurturing, loyal',
        description: 'Cancer holds the mysteries of the Moon—the keeper of memories, emotions, and the sacred bonds of home and family. Those born under this sign carry deep wells of feeling and an instinctive understanding of what others need. You are the guardian, the nurturer, the one who creates sanctuary.',
        guidance: 'The lunar influence at your birth speaks of profound emotional wisdom. Your sensitivity is not weakness—it is the source of your greatest strength. Trust the tides of your intuition; they connect you to ancient rhythms. Create spaces of safety and love, for in nurturing others, you fulfill your highest purpose.'
    },
    'Leo': {
        symbol: '♌',
        dates: 'July 23 - August 22',
        element: 'Fire · Fixed',
        traits: 'Creative, passionate, generous, warm-hearted, cheerful, dramatic',
        description: 'Leo carries the radiance of the Sun itself—the heart of our solar system, the source of all light and life. Those born under this sign possess an inner fire that naturally draws others into their orbit. You are the sovereign, the performer, the one whose presence commands attention and inspires devotion.',
        guidance: 'Your birth chart blazes with solar fire—you were born to shine. Leadership comes naturally to you, but true royalty lies in lifting others up. Your generosity of spirit is your crown; your creativity, your scepter. Let your light illuminate the world, but remember: even the Sun must share the sky with stars.'
    },
    'Virgo': {
        symbol: '♍',
        dates: 'August 23 - September 22',
        element: 'Earth · Mutable',
        traits: 'Analytical, practical, diligent, modest, reliable, perfectionist',
        description: 'Virgo embodies the sacred art of refinement—the ability to perceive what others miss, to transform chaos into order, to serve with quiet dedication. Those born under this sign possess minds of extraordinary precision and hearts devoted to improvement and healing.',
        guidance: 'The stars at your birth aligned to create a soul of discernment and service. Your eye for detail is a gift—use it to heal, to improve, to perfect. But remember: imperfection is part of nature\'s design. The pursuit of excellence should never eclipse self-compassion. In serving others, do not forget to tend your own garden.'
    },
    'Libra': {
        symbol: '♎',
        dates: 'September 23 - October 22',
        element: 'Air · Cardinal',
        traits: 'Diplomatic, gracious, fair-minded, social, idealistic, cooperative',
        description: 'Libra holds the scales of cosmic balance—the eternal quest for harmony, beauty, and justice. Those born under this sign are natural mediators, blessed with an innate understanding of relationships and an eye for aesthetic truth. You are the peacemaker, the artist, the one who seeks equilibrium in all things.',
        guidance: 'Your birth sky reveals a soul attuned to harmony and beauty. You are meant to bring balance to a world often tilted toward extremes. Trust your sense of fairness—it is finely calibrated. But remember: sometimes true balance requires taking a stand. Your voice for justice is needed; do not let diplomacy silence your convictions.'
    },
    'Scorpio': {
        symbol: '♏',
        dates: 'October 23 - November 21',
        element: 'Water · Fixed',
        traits: 'Passionate, resourceful, brave, focused, intuitive, magnetic',
        description: 'Scorpio plumbs the depths where others fear to dive—the realm of transformation, secrets, and rebirth. Those born under this sign possess an intensity that can move mountains and an intuition that pierces all masks. You are the alchemist, the phoenix, the one who finds treasure in darkness.',
        guidance: 'The celestial forces at your birth imbued you with profound power—the ability to transform yourself and others. Your intensity is your greatest asset; channel it wisely. You are drawn to life\'s mysteries, to what lies beneath surfaces. Trust your intuition—it reaches into realms others cannot access. Through each death, you are reborn stronger.'
    },
    'Sagittarius': {
        symbol: '♐',
        dates: 'November 22 - December 21',
        element: 'Fire · Mutable',
        traits: 'Optimistic, adventurous, philosophical, honest, generous, idealistic',
        description: 'Sagittarius aims its arrow at the infinite horizon—the eternal seeker of truth, wisdom, and meaning. Those born under this sign carry within them an unquenchable thirst for knowledge and adventure. You are the philosopher, the explorer, the one who sees beyond boundaries.',
        guidance: 'Your birth chart speaks of a spirit that cannot be contained—a soul meant for great journeys, both physical and philosophical. Your optimism is a torch that lights the way for others. Seek your truths across all horizons, but remember: sometimes the greatest adventures are found in depth, not just distance. Share your wisdom—it is meant for many.'
    },
    'Capricorn': {
        symbol: '♑',
        dates: 'December 22 - January 19',
        element: 'Earth · Cardinal',
        traits: 'Disciplined, responsible, ambitious, patient, strategic, wise',
        description: 'Capricorn embodies the mountain\'s patience—the slow, steady climb toward mastery and achievement. Those born under this sign possess an ancient wisdom, an understanding that great things are built through time and dedication. You are the architect, the elder, the one who builds legacies.',
        guidance: 'The stars at your birth carved a path of achievement and mastery. Your ambition is not mere desire—it is destiny calling. The mountain you climb is your own, and no one can take the view from you. But remember: the summit is not the only sacred space. Find joy in the journey, and let your success become a staircase for others.'
    },
    'Aquarius': {
        symbol: '♒',
        dates: 'January 20 - February 18',
        element: 'Air · Fixed',
        traits: 'Progressive, original, independent, humanitarian, intellectual, inventive',
        description: 'Aquarius carries the waters of collective consciousness—the visionary who sees humanity\'s potential and works to manifest it. Those born under this sign are the innovators, the revolutionaries, the ones who dream of better worlds and dare to build them.',
        guidance: 'Your birth sky reveals a soul ahead of its time—a consciousness connected to humanity\'s highest possibilities. Your uniqueness is not eccentricity; it is evolution. The visions that visit you are glimpses of futures that need your help to exist. Embrace your role as an agent of change, but remember: even revolutionaries need community.'
    },
    'Pisces': {
        symbol: '♓',
        dates: 'February 19 - March 20',
        element: 'Water · Mutable',
        traits: 'Compassionate, artistic, intuitive, gentle, wise, musical',
        description: 'Pisces swims in the cosmic ocean where all boundaries dissolve—the realm of dreams, compassion, and transcendence. Those born under this sign are conduits for something greater, blessed with artistic vision and spiritual sensitivity. You are the mystic, the artist, the one who touches the infinite.',
        guidance: 'The celestial waters at your birth run deep and wide. You feel what others merely think; you dream what others cannot imagine. This sensitivity is sacred—protect it, but do not hide it. Your creativity and compassion are gifts meant to heal a world that has forgotten how to feel. Trust your visions; they come from a place beyond.'
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.starbound = new Starbound();
});

