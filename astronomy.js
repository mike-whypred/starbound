/**
 * STARBOUND — Astronomical Calculations
 * 
 * This module handles celestial coordinate transformations and
 * astronomical calculations for determining star positions
 * based on date, time, and observer location.
 */

const Astronomy = {
    // Constants
    DEG_TO_RAD: Math.PI / 180,
    RAD_TO_DEG: 180 / Math.PI,
    
    /**
     * Calculate Julian Date from a JavaScript Date object
     */
    dateToJulian(date) {
        const year = date.getUTCFullYear();
        const month = date.getUTCMonth() + 1;
        const day = date.getUTCDate();
        const hour = date.getUTCHours();
        const minute = date.getUTCMinutes();
        const second = date.getUTCSeconds();
        
        const dayFraction = (hour + minute / 60 + second / 3600) / 24;
        
        let y = year;
        let m = month;
        
        if (m <= 2) {
            y -= 1;
            m += 12;
        }
        
        const A = Math.floor(y / 100);
        const B = 2 - A + Math.floor(A / 4);
        
        const JD = Math.floor(365.25 * (y + 4716)) +
                   Math.floor(30.6001 * (m + 1)) +
                   day + dayFraction + B - 1524.5;
        
        return JD;
    },
    
    /**
     * Calculate Greenwich Mean Sidereal Time
     */
    calculateGMST(julianDate) {
        const T = (julianDate - 2451545.0) / 36525;
        
        let GMST = 280.46061837 +
                   360.98564736629 * (julianDate - 2451545.0) +
                   0.000387933 * T * T -
                   T * T * T / 38710000;
        
        // Normalize to 0-360
        GMST = ((GMST % 360) + 360) % 360;
        
        return GMST;
    },
    
    /**
     * Calculate Local Sidereal Time
     */
    calculateLST(julianDate, longitude) {
        const GMST = this.calculateGMST(julianDate);
        let LST = GMST + longitude;
        LST = ((LST % 360) + 360) % 360;
        return LST;
    },
    
    /**
     * Convert Right Ascension and Declination to Altitude and Azimuth
     * @param {number} ra - Right Ascension in degrees
     * @param {number} dec - Declination in degrees
     * @param {number} lat - Observer latitude in degrees
     * @param {number} lst - Local Sidereal Time in degrees
     * @returns {Object} {altitude, azimuth} in degrees
     */
    equatorialToHorizontal(ra, dec, lat, lst) {
        // Hour Angle
        let HA = lst - ra;
        HA = ((HA % 360) + 360) % 360;
        
        // Convert to radians
        const HArad = HA * this.DEG_TO_RAD;
        const decRad = dec * this.DEG_TO_RAD;
        const latRad = lat * this.DEG_TO_RAD;
        
        // Calculate altitude
        const sinAlt = Math.sin(decRad) * Math.sin(latRad) +
                       Math.cos(decRad) * Math.cos(latRad) * Math.cos(HArad);
        const altitude = Math.asin(sinAlt) * this.RAD_TO_DEG;
        
        // Calculate azimuth
        const cosAz = (Math.sin(decRad) - Math.sin(latRad) * sinAlt) /
                      (Math.cos(latRad) * Math.cos(Math.asin(sinAlt)));
        let azimuth = Math.acos(Math.max(-1, Math.min(1, cosAz))) * this.RAD_TO_DEG;
        
        if (Math.sin(HArad) > 0) {
            azimuth = 360 - azimuth;
        }
        
        return { altitude, azimuth };
    },
    
    /**
     * Calculate Moon Phase (0-1, where 0 = new moon, 0.5 = full moon)
     */
    calculateMoonPhase(julianDate) {
        // Simplified calculation based on synodic month
        const synodicMonth = 29.530588853;
        const knownNewMoon = 2451550.1; // Jan 6, 2000 (known new moon)
        
        const daysSinceNewMoon = julianDate - knownNewMoon;
        const phase = (daysSinceNewMoon % synodicMonth) / synodicMonth;
        
        return ((phase % 1) + 1) % 1;
    },
    
    /**
     * Get Moon Phase Name
     */
    getMoonPhaseName(phase) {
        if (phase < 0.0625) return 'New Moon';
        if (phase < 0.1875) return 'Waxing Crescent';
        if (phase < 0.3125) return 'First Quarter';
        if (phase < 0.4375) return 'Waxing Gibbous';
        if (phase < 0.5625) return 'Full Moon';
        if (phase < 0.6875) return 'Waning Gibbous';
        if (phase < 0.8125) return 'Last Quarter';
        if (phase < 0.9375) return 'Waning Crescent';
        return 'New Moon';
    },
    
    /**
     * Get Moon Phase Emoji
     */
    getMoonPhaseEmoji(phase) {
        if (phase < 0.0625) return '🌑';
        if (phase < 0.1875) return '🌒';
        if (phase < 0.3125) return '🌓';
        if (phase < 0.4375) return '🌔';
        if (phase < 0.5625) return '🌕';
        if (phase < 0.6875) return '🌖';
        if (phase < 0.8125) return '🌗';
        if (phase < 0.9375) return '🌘';
        return '🌑';
    },
    
    /**
     * Calculate Sun's ecliptic longitude (simplified)
     */
    calculateSunLongitude(julianDate) {
        const T = (julianDate - 2451545.0) / 36525;
        
        // Mean longitude of the Sun
        let L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
        L0 = ((L0 % 360) + 360) % 360;
        
        // Mean anomaly of the Sun
        let M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
        M = ((M % 360) + 360) % 360;
        const Mrad = M * this.DEG_TO_RAD;
        
        // Equation of center
        const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
                  (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
                  0.000289 * Math.sin(3 * Mrad);
        
        // Sun's true longitude
        let sunLong = L0 + C;
        sunLong = ((sunLong % 360) + 360) % 360;
        
        return sunLong;
    },
    
    /**
     * Get Zodiac Sign from ecliptic longitude
     */
    getZodiacSign(longitude) {
        const signs = [
            'Aries ♈', 'Taurus ♉', 'Gemini ♊', 'Cancer ♋',
            'Leo ♌', 'Virgo ♍', 'Libra ♎', 'Scorpio ♏',
            'Sagittarius ♐', 'Capricorn ♑', 'Aquarius ♒', 'Pisces ♓'
        ];
        
        const index = Math.floor(longitude / 30) % 12;
        return signs[index];
    },
    
    /**
     * Apply precession correction from J2000 epoch to given date
     */
    applyPrecession(ra, dec, julianDate) {
        const T = (julianDate - 2451545.0) / 36525;
        
        // Precession angles in degrees
        const zeta = (0.6406161 * T + 0.0000839 * T * T + 0.0000050 * T * T * T) * this.DEG_TO_RAD;
        const z = (0.6406161 * T + 0.0003041 * T * T + 0.0000051 * T * T * T) * this.DEG_TO_RAD;
        const theta = (0.5567530 * T - 0.0001185 * T * T - 0.0000116 * T * T * T) * this.DEG_TO_RAD;
        
        const raRad = ra * this.DEG_TO_RAD;
        const decRad = dec * this.DEG_TO_RAD;
        
        const A = Math.cos(decRad) * Math.sin(raRad + zeta);
        const B = Math.cos(theta) * Math.cos(decRad) * Math.cos(raRad + zeta) - Math.sin(theta) * Math.sin(decRad);
        const C = Math.sin(theta) * Math.cos(decRad) * Math.cos(raRad + zeta) + Math.cos(theta) * Math.sin(decRad);
        
        let newRa = Math.atan2(A, B) * this.RAD_TO_DEG + z * this.RAD_TO_DEG;
        newRa = ((newRa % 360) + 360) % 360;
        
        const newDec = Math.asin(C) * this.RAD_TO_DEG;
        
        return { ra: newRa, dec: newDec };
    },
    
    /**
     * Calculate atmospheric refraction (for objects near horizon)
     */
    atmosphericRefraction(altitude) {
        if (altitude < -1) return 0;
        
        // Simplified refraction formula
        const R = 1.02 / Math.tan((altitude + 10.3 / (altitude + 5.11)) * this.DEG_TO_RAD);
        return R / 60; // Convert arcminutes to degrees
    },
    
    /**
     * Calculate star positions for a given date/time/location
     */
    calculateStarPositions(stars, date, latitude, longitude) {
        const jd = this.dateToJulian(date);
        const lst = this.calculateLST(jd, longitude);
        
        return stars.map(star => {
            // Apply precession
            const precessed = this.applyPrecession(star.ra, star.dec, jd);
            
            // Convert to horizontal coordinates
            const horizontal = this.equatorialToHorizontal(
                precessed.ra,
                precessed.dec,
                latitude,
                lst
            );
            
            // Apply refraction for objects near horizon
            if (horizontal.altitude > -2 && horizontal.altitude < 15) {
                horizontal.altitude += this.atmosphericRefraction(horizontal.altitude);
            }
            
            return {
                ...star,
                altitude: horizontal.altitude,
                azimuth: horizontal.azimuth,
                visible: horizontal.altitude > 0
            };
        });
    },
    
    /**
     * Project altitude/azimuth to 2D canvas coordinates (stereographic projection)
     */
    projectToCanvas(altitude, azimuth, canvasWidth, canvasHeight, rotation = 0) {
        // Adjust azimuth by rotation
        azimuth = ((azimuth - rotation) % 360 + 360) % 360;
        
        // Convert to radians
        const altRad = altitude * this.DEG_TO_RAD;
        const azRad = (azimuth - 180) * this.DEG_TO_RAD; // Adjust so North is up
        
        // Stereographic projection
        const r = Math.cos(altRad) / (1 + Math.sin(altRad));
        
        // Scale to fit canvas (use 90% of the smaller dimension)
        const scale = Math.min(canvasWidth, canvasHeight) * 0.45;
        const centerX = canvasWidth / 2;
        const centerY = canvasHeight / 2;
        
        const x = centerX + r * Math.sin(azRad) * scale;
        const y = centerY - r * Math.cos(azRad) * scale;
        
        return { x, y, r };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Astronomy;
}

