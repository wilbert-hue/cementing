const fs = require('fs');
const path = require('path');

// Years: 2021-2033
const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

// Geographies with their region grouping
const regions = {
  "North America": ["U.S.", "Canada"],
  "Europe": ["U.K.", "Germany", "France", "Italy", "Spain", "Russia", "Rest of Europe"],
  "Asia Pacific": ["China", "India", "Japan", "South Korea", "ASEAN", "Australia", "Rest of Asia Pacific"],
  "Latin America": ["Brazil", "Argentina", "Mexico", "Rest of Latin America"],
  "Middle East & Africa": ["GCC", "Nigeria", "Angola", "Egypt", "Algeria", "South Africa", "Rest of Middle East & Africa"]
};

// New segment definitions with market share splits (proportions within each segment type)
const segmentTypes = {
  "By Service Type": {
    "Primary Cementing Services": 0.42,
    "Squeeze Cementing Services": 0.14,
    "Casing Leak Repair Cementing Services": 0.10,
    "Water Shutoff Cementing Services": 0.08,
    "Gas Shutoff Cementing Services": 0.06,
    "Plugging and Abandonment Cementing Services": 0.13,
    "Other Remedial Cementing Services (Micro-annulus Repair, Channel Repair, Cement Top-up, Annular Integrity Restoration, Lost-circulation Repair Cementing)": 0.07
  },
  "By Well Type": {
    "Oil Wells": 0.62,
    "Gas Wells": 0.30,
    "Geothermal Wells": 0.08
  },
  "By Well Location": {
    "Onshore Wells": 0.68,
    "Offshore Wells": 0.32
  },
  "By Well Lifecycle Stage": {
    "Well Construction": 0.55,
    "Well Repair and Intervention": 0.28,
    "Well Abandonment and Decommissioning": 0.17
  },
  "By End User": {
    "National Oil Companies": 0.34,
    "International Oil Companies": 0.28,
    "Independent Exploration and Production Companies": 0.24,
    "Geothermal Project Developers": 0.08,
    "Carbon Capture and Storage Project Operators": 0.06
  }
};

// Regional base values (USD Million) for 2021 - total market per region
// Global Well Cementing Services market ~$9.5B in 2021
const regionBaseValues = {
  "North America": 3200,
  "Europe": 1400,
  "Asia Pacific": 2200,
  "Latin America": 900,
  "Middle East & Africa": 1800
};

// Country share within region (must sum to ~1.0)
const countryShares = {
  "North America": { "U.S.": 0.78, "Canada": 0.22 },
  "Europe": { "U.K.": 0.16, "Germany": 0.14, "France": 0.12, "Italy": 0.10, "Spain": 0.09, "Russia": 0.20, "Rest of Europe": 0.19 },
  "Asia Pacific": { "China": 0.30, "India": 0.16, "Japan": 0.10, "South Korea": 0.08, "ASEAN": 0.16, "Australia": 0.12, "Rest of Asia Pacific": 0.08 },
  "Latin America": { "Brazil": 0.42, "Argentina": 0.16, "Mexico": 0.28, "Rest of Latin America": 0.14 },
  "Middle East & Africa": { "GCC": 0.38, "Nigeria": 0.14, "Angola": 0.10, "Egypt": 0.10, "Algeria": 0.09, "South Africa": 0.08, "Rest of Middle East & Africa": 0.11 }
};

// Growth rates (CAGR) per region - slightly different for variety
const regionGrowthRates = {
  "North America": 0.038,
  "Europe": 0.032,
  "Asia Pacific": 0.052,
  "Latin America": 0.045,
  "Middle East & Africa": 0.048
};

// Segment-specific growth multipliers (relative to regional base CAGR)
const segmentGrowthMultipliers = {
  "By Service Type": {
    "Primary Cementing Services": 0.95,
    "Squeeze Cementing Services": 1.05,
    "Casing Leak Repair Cementing Services": 1.08,
    "Water Shutoff Cementing Services": 1.02,
    "Gas Shutoff Cementing Services": 1.00,
    "Plugging and Abandonment Cementing Services": 1.25,
    "Other Remedial Cementing Services (Micro-annulus Repair, Channel Repair, Cement Top-up, Annular Integrity Restoration, Lost-circulation Repair Cementing)": 1.10
  },
  "By Well Type": {
    "Oil Wells": 0.92,
    "Gas Wells": 1.05,
    "Geothermal Wells": 1.45
  },
  "By Well Location": {
    "Onshore Wells": 0.95,
    "Offshore Wells": 1.12
  },
  "By Well Lifecycle Stage": {
    "Well Construction": 0.90,
    "Well Repair and Intervention": 1.08,
    "Well Abandonment and Decommissioning": 1.30
  },
  "By End User": {
    "National Oil Companies": 0.95,
    "International Oil Companies": 0.90,
    "Independent Exploration and Production Companies": 1.05,
    "Geothermal Project Developers": 1.40,
    "Carbon Capture and Storage Project Operators": 1.60
  }
};

// Volume multiplier: number of cementing jobs per USD Million (~1 job per $300K)
const volumePerMillionUSD = 3.3;

// Seeded pseudo-random for reproducibility
let seed = 42;
function seededRandom() {
  seed = (seed * 16807 + 0) % 2147483647;
  return (seed - 1) / 2147483646;
}

function addNoise(value, noiseLevel = 0.03) {
  return value * (1 + (seededRandom() - 0.5) * 2 * noiseLevel);
}

function roundTo1(val) {
  return Math.round(val * 10) / 10;
}

function roundToInt(val) {
  return Math.round(val);
}

function generateTimeSeries(baseValue, growthRate, roundFn) {
  const series = {};
  for (let i = 0; i < years.length; i++) {
    const year = years[i];
    const rawValue = baseValue * Math.pow(1 + growthRate, i);
    series[year] = roundFn(addNoise(rawValue));
  }
  return series;
}

function generateData(isVolume) {
  const data = {};
  const roundFn = isVolume ? roundToInt : roundTo1;
  const multiplier = isVolume ? volumePerMillionUSD : 1;

  // Generate data for each region and country
  for (const [regionName, countries] of Object.entries(regions)) {
    const regionBase = regionBaseValues[regionName] * multiplier;
    const regionGrowth = regionGrowthRates[regionName];

    // Region-level data
    data[regionName] = {};
    for (const [segType, segments] of Object.entries(segmentTypes)) {
      data[regionName][segType] = {};
      for (const [segName, share] of Object.entries(segments)) {
        const segGrowth = regionGrowth * segmentGrowthMultipliers[segType][segName];
        const segBase = regionBase * share;
        data[regionName][segType][segName] = generateTimeSeries(segBase, segGrowth, roundFn);
      }
    }

    // Add "By Country" for each region
    data[regionName]["By Country"] = {};
    for (const country of countries) {
      const cShare = countryShares[regionName][country];
      // Use a slight variation of region growth per country
      const countryGrowthVariation = 1 + (seededRandom() - 0.5) * 0.06;
      const countryBase = regionBase * cShare;
      const countryGrowth = regionGrowth * countryGrowthVariation;
      data[regionName]["By Country"][country] = generateTimeSeries(countryBase, countryGrowth, roundFn);
    }

    // Country-level data
    for (const country of countries) {
      const cShare = countryShares[regionName][country];
      const countryBase = regionBase * cShare;
      const countryGrowthVariation = 1 + (seededRandom() - 0.5) * 0.04;
      const countryGrowth = regionGrowth * countryGrowthVariation;

      data[country] = {};
      for (const [segType, segments] of Object.entries(segmentTypes)) {
        data[country][segType] = {};
        for (const [segName, share] of Object.entries(segments)) {
          const segGrowth = countryGrowth * segmentGrowthMultipliers[segType][segName];
          const segBase = countryBase * share;
          // Add slight country-specific variation to segment share
          const shareVariation = 1 + (seededRandom() - 0.5) * 0.1;
          data[country][segType][segName] = generateTimeSeries(segBase * shareVariation, segGrowth, roundFn);
        }
      }
    }
  }

  return data;
}

// Generate both datasets
seed = 42;
const valueData = generateData(false);
seed = 7777;
const volumeData = generateData(true);

// Write files
const outDir = path.join(__dirname, 'public', 'data');
fs.writeFileSync(path.join(outDir, 'value.json'), JSON.stringify(valueData, null, 2));
fs.writeFileSync(path.join(outDir, 'volume.json'), JSON.stringify(volumeData, null, 2));

console.log('Generated value.json and volume.json successfully');
console.log('Value geographies:', Object.keys(valueData).length);
console.log('Volume geographies:', Object.keys(volumeData).length);
console.log('Segment types:', Object.keys(valueData['North America']));
console.log('Sample - North America, By Service Type:', JSON.stringify(valueData['North America']['By Service Type'], null, 2));
