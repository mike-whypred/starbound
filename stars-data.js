/**
 * STARBOUND — Star Catalog
 * 
 * Contains data for the brightest stars visible to the naked eye,
 * along with constellation information. Coordinates are in J2000 epoch.
 * 
 * RA (Right Ascension) is in degrees (0-360)
 * Dec (Declination) is in degrees (-90 to +90)
 * Magnitude is apparent visual magnitude (lower = brighter)
 */

const BRIGHT_STARS = [
    // Ursa Major (Big Dipper)
    { name: 'Dubhe', constellation: 'Ursa Major', ra: 165.932, dec: 61.751, mag: 1.79, color: '#FFE4C4' },
    { name: 'Merak', constellation: 'Ursa Major', ra: 165.460, dec: 56.382, mag: 2.37, color: '#FFFFFF' },
    { name: 'Phecda', constellation: 'Ursa Major', ra: 178.458, dec: 53.695, mag: 2.44, color: '#FFFFFF' },
    { name: 'Megrez', constellation: 'Ursa Major', ra: 183.856, dec: 57.033, mag: 3.31, color: '#FFFFFF' },
    { name: 'Alioth', constellation: 'Ursa Major', ra: 193.507, dec: 55.960, mag: 1.77, color: '#FFFFFF' },
    { name: 'Mizar', constellation: 'Ursa Major', ra: 200.981, dec: 54.925, mag: 2.27, color: '#FFFFFF' },
    { name: 'Alkaid', constellation: 'Ursa Major', ra: 206.885, dec: 49.313, mag: 1.86, color: '#B8D4FF' },
    
    // Orion
    { name: 'Betelgeuse', constellation: 'Orion', ra: 88.793, dec: 7.407, mag: 0.50, color: '#FFCC6F' },
    { name: 'Rigel', constellation: 'Orion', ra: 78.634, dec: -8.202, mag: 0.13, color: '#B8D4FF' },
    { name: 'Bellatrix', constellation: 'Orion', ra: 81.283, dec: 6.350, mag: 1.64, color: '#B8D4FF' },
    { name: 'Mintaka', constellation: 'Orion', ra: 83.002, dec: -0.299, mag: 2.23, color: '#B8D4FF' },
    { name: 'Alnilam', constellation: 'Orion', ra: 84.053, dec: -1.202, mag: 1.69, color: '#B8D4FF' },
    { name: 'Alnitak', constellation: 'Orion', ra: 85.190, dec: -1.943, mag: 1.77, color: '#B8D4FF' },
    { name: 'Saiph', constellation: 'Orion', ra: 86.939, dec: -9.670, mag: 2.06, color: '#B8D4FF' },
    
    // Scorpius
    { name: 'Antares', constellation: 'Scorpius', ra: 247.352, dec: -26.432, mag: 0.96, color: '#FF6B6B' },
    { name: 'Shaula', constellation: 'Scorpius', ra: 263.402, dec: -37.104, mag: 1.63, color: '#B8D4FF' },
    { name: 'Sargas', constellation: 'Scorpius', ra: 264.330, dec: -42.998, mag: 1.87, color: '#FFE4C4' },
    { name: 'Dschubba', constellation: 'Scorpius', ra: 240.083, dec: -22.622, mag: 2.32, color: '#B8D4FF' },
    { name: 'Girtab', constellation: 'Scorpius', ra: 265.622, dec: -39.030, mag: 2.41, color: '#B8D4FF' },
    
    // Leo
    { name: 'Regulus', constellation: 'Leo', ra: 152.093, dec: 11.967, mag: 1.35, color: '#B8D4FF' },
    { name: 'Denebola', constellation: 'Leo', ra: 177.265, dec: 14.572, mag: 2.14, color: '#FFFFFF' },
    { name: 'Algieba', constellation: 'Leo', ra: 146.462, dec: 19.842, mag: 2.08, color: '#FFE4C4' },
    { name: 'Zosma', constellation: 'Leo', ra: 168.527, dec: 20.524, mag: 2.56, color: '#FFFFFF' },
    
    // Taurus
    { name: 'Aldebaran', constellation: 'Taurus', ra: 68.980, dec: 16.509, mag: 0.85, color: '#FF9F6B' },
    { name: 'Elnath', constellation: 'Taurus', ra: 81.573, dec: 28.608, mag: 1.65, color: '#B8D4FF' },
    { name: 'Alcyone', constellation: 'Pleiades', ra: 56.871, dec: 24.105, mag: 2.87, color: '#B8D4FF' },
    
    // Gemini
    { name: 'Pollux', constellation: 'Gemini', ra: 116.329, dec: 28.026, mag: 1.14, color: '#FFE4C4' },
    { name: 'Castor', constellation: 'Gemini', ra: 113.650, dec: 31.889, mag: 1.58, color: '#FFFFFF' },
    { name: 'Alhena', constellation: 'Gemini', ra: 99.428, dec: 16.399, mag: 1.93, color: '#FFFFFF' },
    
    // Canis Major
    { name: 'Sirius', constellation: 'Canis Major', ra: 101.287, dec: -16.716, mag: -1.46, color: '#FFFFFF' },
    { name: 'Adhara', constellation: 'Canis Major', ra: 104.656, dec: -28.972, mag: 1.50, color: '#B8D4FF' },
    { name: 'Wezen', constellation: 'Canis Major', ra: 107.098, dec: -26.393, mag: 1.84, color: '#FFE4C4' },
    { name: 'Mirzam', constellation: 'Canis Major', ra: 95.675, dec: -17.956, mag: 1.98, color: '#B8D4FF' },
    
    // Canis Minor
    { name: 'Procyon', constellation: 'Canis Minor', ra: 114.825, dec: 5.225, mag: 0.34, color: '#FFF8E7' },
    { name: 'Gomeisa', constellation: 'Canis Minor', ra: 111.788, dec: 8.289, mag: 2.90, color: '#B8D4FF' },
    
    // Lyra
    { name: 'Vega', constellation: 'Lyra', ra: 279.235, dec: 38.784, mag: 0.03, color: '#FFFFFF' },
    { name: 'Sheliak', constellation: 'Lyra', ra: 282.520, dec: 33.363, mag: 3.45, color: '#FFFFFF' },
    { name: 'Sulafat', constellation: 'Lyra', ra: 284.736, dec: 32.690, mag: 3.24, color: '#B8D4FF' },
    
    // Cygnus
    { name: 'Deneb', constellation: 'Cygnus', ra: 310.358, dec: 45.280, mag: 1.25, color: '#FFFFFF' },
    { name: 'Sadr', constellation: 'Cygnus', ra: 305.557, dec: 40.257, mag: 2.20, color: '#FFE4C4' },
    { name: 'Albireo', constellation: 'Cygnus', ra: 292.680, dec: 27.960, mag: 3.08, color: '#FFE4C4' },
    { name: 'Gienah', constellation: 'Cygnus', ra: 305.253, dec: 33.970, mag: 2.46, color: '#FFE4C4' },
    
    // Aquila
    { name: 'Altair', constellation: 'Aquila', ra: 297.696, dec: 8.868, mag: 0.77, color: '#FFFFFF' },
    { name: 'Tarazed', constellation: 'Aquila', ra: 296.565, dec: 10.613, mag: 2.72, color: '#FFE4C4' },
    { name: 'Alshain', constellation: 'Aquila', ra: 298.828, dec: 6.407, mag: 3.71, color: '#FFF8E7' },
    
    // Centaurus
    { name: 'Alpha Centauri', constellation: 'Centaurus', ra: 219.902, dec: -60.834, mag: -0.27, color: '#FFF8E7' },
    { name: 'Hadar', constellation: 'Centaurus', ra: 210.956, dec: -60.373, mag: 0.61, color: '#B8D4FF' },
    { name: 'Menkent', constellation: 'Centaurus', ra: 211.671, dec: -36.370, mag: 2.06, color: '#FFE4C4' },
    
    // Crux (Southern Cross)
    { name: 'Acrux', constellation: 'Crux', ra: 186.650, dec: -63.099, mag: 0.76, color: '#B8D4FF' },
    { name: 'Gacrux', constellation: 'Crux', ra: 187.791, dec: -57.113, mag: 1.63, color: '#FF9F6B' },
    { name: 'Mimosa', constellation: 'Crux', ra: 191.930, dec: -59.689, mag: 1.25, color: '#B8D4FF' },
    { name: 'Imai', constellation: 'Crux', ra: 183.786, dec: -58.749, mag: 2.80, color: '#B8D4FF' },
    
    // Virgo
    { name: 'Spica', constellation: 'Virgo', ra: 201.298, dec: -11.161, mag: 0.97, color: '#B8D4FF' },
    { name: 'Porrima', constellation: 'Virgo', ra: 190.415, dec: -1.449, mag: 2.74, color: '#FFFFFF' },
    { name: 'Vindemiatrix', constellation: 'Virgo', ra: 195.544, dec: 10.959, mag: 2.83, color: '#FFF8E7' },
    
    // Boötes
    { name: 'Arcturus', constellation: 'Boötes', ra: 213.915, dec: 19.182, mag: -0.05, color: '#FF9F6B' },
    { name: 'Izar', constellation: 'Boötes', ra: 221.247, dec: 27.074, mag: 2.70, color: '#FFE4C4' },
    { name: 'Muphrid', constellation: 'Boötes', ra: 208.671, dec: 18.398, mag: 2.68, color: '#FFF8E7' },
    
    // Auriga
    { name: 'Capella', constellation: 'Auriga', ra: 79.172, dec: 45.998, mag: 0.08, color: '#FFF8E7' },
    { name: 'Menkalinan', constellation: 'Auriga', ra: 89.882, dec: 44.948, mag: 1.90, color: '#FFFFFF' },
    { name: 'Mahasim', constellation: 'Auriga', ra: 89.930, dec: 37.213, mag: 2.62, color: '#FFFFFF' },
    
    // Perseus
    { name: 'Mirfak', constellation: 'Perseus', ra: 51.081, dec: 49.861, mag: 1.79, color: '#FFF8E7' },
    { name: 'Algol', constellation: 'Perseus', ra: 47.042, dec: 40.956, mag: 2.12, color: '#B8D4FF' },
    
    // Cassiopeia
    { name: 'Schedar', constellation: 'Cassiopeia', ra: 10.127, dec: 56.537, mag: 2.23, color: '#FFE4C4' },
    { name: 'Caph', constellation: 'Cassiopeia', ra: 2.294, dec: 59.150, mag: 2.27, color: '#FFFFFF' },
    { name: 'Ruchbah', constellation: 'Cassiopeia', ra: 21.454, dec: 60.235, mag: 2.68, color: '#FFFFFF' },
    { name: 'Segin', constellation: 'Cassiopeia', ra: 28.599, dec: 63.670, mag: 3.37, color: '#B8D4FF' },
    { name: 'Navi', constellation: 'Cassiopeia', ra: 14.177, dec: 60.717, mag: 2.47, color: '#B8D4FF' },
    
    // Pegasus
    { name: 'Enif', constellation: 'Pegasus', ra: 326.046, dec: 9.875, mag: 2.39, color: '#FFE4C4' },
    { name: 'Scheat', constellation: 'Pegasus', ra: 345.944, dec: 28.083, mag: 2.42, color: '#FF9F6B' },
    { name: 'Markab', constellation: 'Pegasus', ra: 346.190, dec: 15.205, mag: 2.49, color: '#B8D4FF' },
    { name: 'Algenib', constellation: 'Pegasus', ra: 3.309, dec: 15.184, mag: 2.83, color: '#B8D4FF' },
    
    // Andromeda
    { name: 'Alpheratz', constellation: 'Andromeda', ra: 2.097, dec: 29.091, mag: 2.06, color: '#B8D4FF' },
    { name: 'Mirach', constellation: 'Andromeda', ra: 17.433, dec: 35.620, mag: 2.05, color: '#FF9F6B' },
    { name: 'Almach', constellation: 'Andromeda', ra: 30.975, dec: 42.330, mag: 2.17, color: '#FFE4C4' },
    
    // Pisces
    { name: 'Alpherg', constellation: 'Pisces', ra: 28.382, dec: 15.346, mag: 3.62, color: '#FFF8E7' },
    
    // Aries
    { name: 'Hamal', constellation: 'Aries', ra: 31.793, dec: 23.463, mag: 2.00, color: '#FFE4C4' },
    { name: 'Sheratan', constellation: 'Aries', ra: 28.660, dec: 20.808, mag: 2.64, color: '#FFFFFF' },
    
    // Libra
    { name: 'Zubeneschamali', constellation: 'Libra', ra: 229.252, dec: -9.383, mag: 2.61, color: '#B8D4FF' },
    { name: 'Zubenelgenubi', constellation: 'Libra', ra: 222.720, dec: -16.042, mag: 2.75, color: '#FFFFFF' },
    
    // Sagittarius
    { name: 'Kaus Australis', constellation: 'Sagittarius', ra: 276.043, dec: -34.384, mag: 1.85, color: '#B8D4FF' },
    { name: 'Nunki', constellation: 'Sagittarius', ra: 283.816, dec: -26.297, mag: 2.02, color: '#B8D4FF' },
    { name: 'Ascella', constellation: 'Sagittarius', ra: 285.653, dec: -29.880, mag: 2.59, color: '#FFFFFF' },
    { name: 'Kaus Media', constellation: 'Sagittarius', ra: 275.248, dec: -29.828, mag: 2.70, color: '#FFE4C4' },
    { name: 'Kaus Borealis', constellation: 'Sagittarius', ra: 271.452, dec: -25.422, mag: 2.81, color: '#FFE4C4' },
    
    // Capricornus
    { name: 'Deneb Algedi', constellation: 'Capricornus', ra: 326.760, dec: -16.127, mag: 2.87, color: '#FFFFFF' },
    { name: 'Dabih', constellation: 'Capricornus', ra: 305.253, dec: -14.781, mag: 3.08, color: '#FFE4C4' },
    
    // Aquarius
    { name: 'Sadalsuud', constellation: 'Aquarius', ra: 322.890, dec: -5.571, mag: 2.91, color: '#FFF8E7' },
    { name: 'Sadalmelik', constellation: 'Aquarius', ra: 331.446, dec: -0.320, mag: 2.96, color: '#FFF8E7' },
    
    // Carina
    { name: 'Canopus', constellation: 'Carina', ra: 95.988, dec: -52.696, mag: -0.74, color: '#FFF8E7' },
    { name: 'Miaplacidus', constellation: 'Carina', ra: 138.300, dec: -69.717, mag: 1.68, color: '#FFFFFF' },
    { name: 'Avior', constellation: 'Carina', ra: 125.628, dec: -59.509, mag: 1.86, color: '#FFE4C4' },
    
    // Eridanus
    { name: 'Achernar', constellation: 'Eridanus', ra: 24.429, dec: -57.237, mag: 0.46, color: '#B8D4FF' },
    { name: 'Cursa', constellation: 'Eridanus', ra: 76.962, dec: -5.086, mag: 2.79, color: '#FFFFFF' },
    
    // Pavo
    { name: 'Peacock', constellation: 'Pavo', ra: 306.412, dec: -56.735, mag: 1.94, color: '#B8D4FF' },
    
    // Grus
    { name: 'Alnair', constellation: 'Grus', ra: 332.058, dec: -46.961, mag: 1.74, color: '#B8D4FF' },
    
    // Phoenix
    { name: 'Ankaa', constellation: 'Phoenix', ra: 6.571, dec: -42.306, mag: 2.39, color: '#FFE4C4' },
    
    // Hydra
    { name: 'Alphard', constellation: 'Hydra', ra: 141.897, dec: -8.659, mag: 2.00, color: '#FFE4C4' },
    
    // Corvus
    { name: 'Gienah Corvi', constellation: 'Corvus', ra: 183.952, dec: -17.542, mag: 2.59, color: '#B8D4FF' },
    
    // Puppis
    { name: 'Naos', constellation: 'Puppis', ra: 120.896, dec: -40.003, mag: 2.25, color: '#B8D4FF' },
    
    // Vela
    { name: 'Suhail', constellation: 'Vela', ra: 136.999, dec: -43.433, mag: 2.21, color: '#FFE4C4' },
    
    // Corona Borealis
    { name: 'Alphecca', constellation: 'Corona Borealis', ra: 233.672, dec: 26.715, mag: 2.23, color: '#FFFFFF' },
    
    // Draco
    { name: 'Eltanin', constellation: 'Draco', ra: 269.152, dec: 51.489, mag: 2.23, color: '#FFE4C4' },
    { name: 'Rastaban', constellation: 'Draco', ra: 262.608, dec: 52.301, mag: 2.79, color: '#FFF8E7' },
    
    // Ursa Minor (Polaris region)
    { name: 'Polaris', constellation: 'Ursa Minor', ra: 37.954, dec: 89.264, mag: 2.02, color: '#FFF8E7' },
    { name: 'Kochab', constellation: 'Ursa Minor', ra: 222.677, dec: 74.155, mag: 2.08, color: '#FFE4C4' },
    
    // Cepheus
    { name: 'Alderamin', constellation: 'Cepheus', ra: 319.645, dec: 62.586, mag: 2.51, color: '#FFFFFF' },
    
    // Triangulum
    { name: 'Mothallah', constellation: 'Triangulum', ra: 28.270, dec: 29.579, mag: 3.41, color: '#FFFFFF' },
    
    // Cancer
    { name: 'Acubens', constellation: 'Cancer', ra: 134.622, dec: 11.858, mag: 4.25, color: '#FFFFFF' },
    { name: 'Tarf', constellation: 'Cancer', ra: 124.129, dec: 9.186, mag: 3.52, color: '#FFE4C4' },
    
    // Ophiuchus
    { name: 'Rasalhague', constellation: 'Ophiuchus', ra: 263.734, dec: 12.560, mag: 2.07, color: '#FFFFFF' },
    { name: 'Sabik', constellation: 'Ophiuchus', ra: 257.595, dec: -15.725, mag: 2.43, color: '#FFFFFF' },
    
    // Serpens
    { name: 'Unukalhai', constellation: 'Serpens', ra: 236.067, dec: 6.426, mag: 2.65, color: '#FFE4C4' },
    
    // Hercules
    { name: 'Kornephoros', constellation: 'Hercules', ra: 247.555, dec: 21.490, mag: 2.77, color: '#FFF8E7' },
    { name: 'Rasalgethi', constellation: 'Hercules', ra: 258.662, dec: 14.390, mag: 2.81, color: '#FF9F6B' },
];

// Constellation lines data (pairs of star names that should be connected)
const CONSTELLATION_LINES = {
    'Ursa Major': [
        ['Dubhe', 'Merak'],
        ['Merak', 'Phecda'],
        ['Phecda', 'Megrez'],
        ['Megrez', 'Dubhe'],
        ['Megrez', 'Alioth'],
        ['Alioth', 'Mizar'],
        ['Mizar', 'Alkaid']
    ],
    'Orion': [
        ['Betelgeuse', 'Bellatrix'],
        ['Bellatrix', 'Mintaka'],
        ['Mintaka', 'Alnilam'],
        ['Alnilam', 'Alnitak'],
        ['Alnitak', 'Saiph'],
        ['Saiph', 'Rigel'],
        ['Rigel', 'Mintaka'],
        ['Betelgeuse', 'Alnitak']
    ],
    'Scorpius': [
        ['Antares', 'Dschubba'],
        ['Antares', 'Shaula'],
        ['Shaula', 'Sargas'],
        ['Sargas', 'Girtab']
    ],
    'Leo': [
        ['Regulus', 'Algieba'],
        ['Algieba', 'Zosma'],
        ['Zosma', 'Denebola'],
        ['Regulus', 'Denebola']
    ],
    'Gemini': [
        ['Castor', 'Pollux'],
        ['Pollux', 'Alhena'],
        ['Castor', 'Alhena']
    ],
    'Cygnus': [
        ['Deneb', 'Sadr'],
        ['Sadr', 'Gienah'],
        ['Sadr', 'Albireo']
    ],
    'Lyra': [
        ['Vega', 'Sheliak'],
        ['Sheliak', 'Sulafat'],
        ['Sulafat', 'Vega']
    ],
    'Aquila': [
        ['Altair', 'Tarazed'],
        ['Altair', 'Alshain']
    ],
    'Cassiopeia': [
        ['Caph', 'Schedar'],
        ['Schedar', 'Navi'],
        ['Navi', 'Ruchbah'],
        ['Ruchbah', 'Segin']
    ],
    'Crux': [
        ['Acrux', 'Gacrux'],
        ['Mimosa', 'Imai']
    ],
    'Canis Major': [
        ['Sirius', 'Mirzam'],
        ['Sirius', 'Adhara'],
        ['Adhara', 'Wezen'],
        ['Wezen', 'Sirius']
    ],
    'Boötes': [
        ['Arcturus', 'Izar'],
        ['Arcturus', 'Muphrid']
    ],
    'Centaurus': [
        ['Alpha Centauri', 'Hadar'],
        ['Hadar', 'Menkent']
    ],
    'Pegasus': [
        ['Markab', 'Scheat'],
        ['Scheat', 'Alpheratz'],
        ['Alpheratz', 'Algenib'],
        ['Algenib', 'Markab']
    ],
    'Andromeda': [
        ['Alpheratz', 'Mirach'],
        ['Mirach', 'Almach']
    ],
    'Sagittarius': [
        ['Kaus Australis', 'Kaus Media'],
        ['Kaus Media', 'Kaus Borealis'],
        ['Kaus Australis', 'Ascella'],
        ['Ascella', 'Nunki']
    ],
    'Virgo': [
        ['Spica', 'Porrima'],
        ['Porrima', 'Vindemiatrix']
    ],
    'Auriga': [
        ['Capella', 'Menkalinan'],
        ['Menkalinan', 'Mahasim']
    ],
    'Taurus': [
        ['Aldebaran', 'Elnath']
    ],
    'Draco': [
        ['Eltanin', 'Rastaban']
    ],
    'Ursa Minor': [
        ['Polaris', 'Kochab']
    ],
    'Perseus': [
        ['Mirfak', 'Algol']
    ],
    'Aries': [
        ['Hamal', 'Sheratan']
    ],
    'Libra': [
        ['Zubeneschamali', 'Zubenelgenubi']
    ],
    'Corona Borealis': [],
    'Ophiuchus': [
        ['Rasalhague', 'Sabik']
    ],
    'Hercules': [
        ['Kornephoros', 'Rasalgethi']
    ]
};

// Major cities with coordinates for location suggestions
const MAJOR_CITIES = [
    { name: 'New York, USA', lat: 40.7128, lon: -74.0060 },
    { name: 'Los Angeles, USA', lat: 34.0522, lon: -118.2437 },
    { name: 'Chicago, USA', lat: 41.8781, lon: -87.6298 },
    { name: 'Houston, USA', lat: 29.7604, lon: -95.3698 },
    { name: 'Phoenix, USA', lat: 33.4484, lon: -112.0740 },
    { name: 'San Francisco, USA', lat: 37.7749, lon: -122.4194 },
    { name: 'Seattle, USA', lat: 47.6062, lon: -122.3321 },
    { name: 'Miami, USA', lat: 25.7617, lon: -80.1918 },
    { name: 'Boston, USA', lat: 42.3601, lon: -71.0589 },
    { name: 'Denver, USA', lat: 39.7392, lon: -104.9903 },
    { name: 'London, UK', lat: 51.5074, lon: -0.1278 },
    { name: 'Paris, France', lat: 48.8566, lon: 2.3522 },
    { name: 'Berlin, Germany', lat: 52.5200, lon: 13.4050 },
    { name: 'Rome, Italy', lat: 41.9028, lon: 12.4964 },
    { name: 'Madrid, Spain', lat: 40.4168, lon: -3.7038 },
    { name: 'Amsterdam, Netherlands', lat: 52.3676, lon: 4.9041 },
    { name: 'Vienna, Austria', lat: 48.2082, lon: 16.3738 },
    { name: 'Stockholm, Sweden', lat: 59.3293, lon: 18.0686 },
    { name: 'Oslo, Norway', lat: 59.9139, lon: 10.7522 },
    { name: 'Copenhagen, Denmark', lat: 55.6761, lon: 12.5683 },
    { name: 'Dublin, Ireland', lat: 53.3498, lon: -6.2603 },
    { name: 'Edinburgh, UK', lat: 55.9533, lon: -3.1883 },
    { name: 'Brussels, Belgium', lat: 50.8503, lon: 4.3517 },
    { name: 'Zurich, Switzerland', lat: 47.3769, lon: 8.5417 },
    { name: 'Prague, Czech Republic', lat: 50.0755, lon: 14.4378 },
    { name: 'Warsaw, Poland', lat: 52.2297, lon: 21.0122 },
    { name: 'Budapest, Hungary', lat: 47.4979, lon: 19.0402 },
    { name: 'Athens, Greece', lat: 37.9838, lon: 23.7275 },
    { name: 'Moscow, Russia', lat: 55.7558, lon: 37.6173 },
    { name: 'Istanbul, Turkey', lat: 41.0082, lon: 28.9784 },
    { name: 'Tokyo, Japan', lat: 35.6762, lon: 139.6503 },
    { name: 'Osaka, Japan', lat: 34.6937, lon: 135.5023 },
    { name: 'Seoul, South Korea', lat: 37.5665, lon: 126.9780 },
    { name: 'Beijing, China', lat: 39.9042, lon: 116.4074 },
    { name: 'Shanghai, China', lat: 31.2304, lon: 121.4737 },
    { name: 'Hong Kong', lat: 22.3193, lon: 114.1694 },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198 },
    { name: 'Bangkok, Thailand', lat: 13.7563, lon: 100.5018 },
    { name: 'Mumbai, India', lat: 19.0760, lon: 72.8777 },
    { name: 'Delhi, India', lat: 28.6139, lon: 77.2090 },
    { name: 'Bangalore, India', lat: 12.9716, lon: 77.5946 },
    { name: 'Sydney, Australia', lat: -33.8688, lon: 151.2093 },
    { name: 'Melbourne, Australia', lat: -37.8136, lon: 144.9631 },
    { name: 'Brisbane, Australia', lat: -27.4698, lon: 153.0251 },
    { name: 'Auckland, New Zealand', lat: -36.8509, lon: 174.7645 },
    { name: 'Wellington, New Zealand', lat: -41.2866, lon: 174.7756 },
    { name: 'Cairo, Egypt', lat: 30.0444, lon: 31.2357 },
    { name: 'Cape Town, South Africa', lat: -33.9249, lon: 18.4241 },
    { name: 'Johannesburg, South Africa', lat: -26.2041, lon: 28.0473 },
    { name: 'Lagos, Nigeria', lat: 6.5244, lon: 3.3792 },
    { name: 'Nairobi, Kenya', lat: -1.2921, lon: 36.8219 },
    { name: 'Dubai, UAE', lat: 25.2048, lon: 55.2708 },
    { name: 'Tel Aviv, Israel', lat: 32.0853, lon: 34.7818 },
    { name: 'São Paulo, Brazil', lat: -23.5505, lon: -46.6333 },
    { name: 'Rio de Janeiro, Brazil', lat: -22.9068, lon: -43.1729 },
    { name: 'Buenos Aires, Argentina', lat: -34.6037, lon: -58.3816 },
    { name: 'Santiago, Chile', lat: -33.4489, lon: -70.6693 },
    { name: 'Lima, Peru', lat: -12.0464, lon: -77.0428 },
    { name: 'Mexico City, Mexico', lat: 19.4326, lon: -99.1332 },
    { name: 'Toronto, Canada', lat: 43.6532, lon: -79.3832 },
    { name: 'Vancouver, Canada', lat: 49.2827, lon: -123.1207 },
    { name: 'Montreal, Canada', lat: 45.5017, lon: -73.5673 },
    { name: 'Lisbon, Portugal', lat: 38.7223, lon: -9.1393 },
    { name: 'Barcelona, Spain', lat: 41.3851, lon: 2.1734 },
    { name: 'Munich, Germany', lat: 48.1351, lon: 11.5820 },
    { name: 'Milan, Italy', lat: 45.4642, lon: 9.1900 },
    { name: 'Manila, Philippines', lat: 14.5995, lon: 120.9842 },
    { name: 'Jakarta, Indonesia', lat: -6.2088, lon: 106.8456 },
    { name: 'Kuala Lumpur, Malaysia', lat: 3.1390, lon: 101.6869 },
    { name: 'Hanoi, Vietnam', lat: 21.0285, lon: 105.8542 },
    { name: 'Ho Chi Minh City, Vietnam', lat: 10.8231, lon: 106.6297 },
];

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BRIGHT_STARS, CONSTELLATION_LINES, MAJOR_CITIES };
}

