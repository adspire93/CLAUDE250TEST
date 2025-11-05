/**
 * Lead Fetching Script
 * This script uses Google Places API to find businesses that might need digital presence
 */

const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config();

const API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const SEARCH_LOCATION = process.env.SEARCH_LOCATION || 'New York, NY';
const SEARCH_RADIUS = process.env.SEARCH_RADIUS || 5000;
const BUSINESS_TYPES = (process.env.BUSINESS_TYPES || 'restaurant,cafe,gym').split(',');

// Ensure data directory exists
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

/**
 * Get coordinates for a location
 */
async function getCoordinates(location) {
  try {
    console.log(`📍 Getting coordinates for: ${location}`);
    const response = await axios.get('https://maps.googleapis.com/maps/api/geocode/json', {
      params: {
        address: location,
        key: API_KEY
      }
    });

    if (response.data.results.length === 0) {
      throw new Error('Location not found');
    }

    const coords = response.data.results[0].geometry.location;
    console.log(`✅ Found coordinates: ${coords.lat}, ${coords.lng}`);
    return coords;
  } catch (error) {
    console.error('❌ Error getting coordinates:', error.message);
    throw error;
  }
}

/**
 * Search for businesses near a location
 */
async function searchBusinesses(lat, lng, type) {
  try {
    console.log(`🔍 Searching for ${type} businesses...`);
    const response = await axios.get('https://maps.googleapis.com/maps/api/place/nearbysearch/json', {
      params: {
        location: `${lat},${lng}`,
        radius: SEARCH_RADIUS,
        type: type,
        key: API_KEY
      }
    });

    return response.data.results || [];
  } catch (error) {
    console.error(`❌ Error searching for ${type}:`, error.message);
    return [];
  }
}

/**
 * Get detailed information about a place
 */
async function getPlaceDetails(placeId) {
  try {
    const response = await axios.get('https://maps.googleapis.com/maps/api/place/details/json', {
      params: {
        place_id: placeId,
        fields: 'name,formatted_address,formatted_phone_number,website,rating,user_ratings_total,opening_hours,types',
        key: API_KEY
      }
    });

    return response.data.result;
  } catch (error) {
    console.error(`❌ Error getting details for ${placeId}:`, error.message);
    return null;
  }
}

/**
 * Calculate lead score based on digital presence
 * Higher score = better lead (more likely to need digital services)
 */
function calculateLeadScore(business) {
  let score = 0;
  let reasons = [];

  // No website is a big indicator
  if (!business.website) {
    score += 50;
    reasons.push('No website');
  }

  // Low rating might indicate they need help
  if (business.rating && business.rating < 3.5) {
    score += 20;
    reasons.push('Low rating (needs reputation management)');
  }

  // Few reviews means low online presence
  if (!business.user_ratings_total || business.user_ratings_total < 10) {
    score += 30;
    reasons.push('Few online reviews');
  }

  return { score, reasons };
}

/**
 * Main function to fetch all leads
 */
async function fetchLeads() {
  console.log('🚀 Starting lead generation...\n');
  console.log(`Location: ${SEARCH_LOCATION}`);
  console.log(`Radius: ${SEARCH_RADIUS}m`);
  console.log(`Business Types: ${BUSINESS_TYPES.join(', ')}\n`);

  if (!API_KEY) {
    console.error('❌ ERROR: GOOGLE_PLACES_API_KEY not found in .env file');
    console.error('Please create a .env file and add your API key');
    process.exit(1);
  }

  try {
    // Get coordinates for the location
    const coords = await getCoordinates(SEARCH_LOCATION);

    // Search for all business types
    let allBusinesses = [];
    for (const type of BUSINESS_TYPES) {
      const businesses = await searchBusinesses(coords.lat, coords.lng, type.trim());
      allBusinesses = allBusinesses.concat(businesses);
      // Add delay to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log(`\n📊 Found ${allBusinesses.length} total businesses`);

    // Remove duplicates based on place_id
    const uniqueBusinesses = Array.from(
      new Map(allBusinesses.map(b => [b.place_id, b])).values()
    );

    console.log(`📊 ${uniqueBusinesses.length} unique businesses after removing duplicates\n`);

    // Get detailed information and calculate lead scores
    const leads = [];
    console.log('📝 Analyzing businesses...\n');

    for (let i = 0; i < uniqueBusinesses.length; i++) {
      const business = uniqueBusinesses[i];
      console.log(`[${i + 1}/${uniqueBusinesses.length}] ${business.name}`);

      const details = await getPlaceDetails(business.place_id);
      if (details) {
        const { score, reasons } = calculateLeadScore(details);

        leads.push({
          id: business.place_id,
          name: details.name,
          address: details.formatted_address,
          phone: details.formatted_phone_number || 'N/A',
          website: details.website || 'None',
          rating: details.rating || 'N/A',
          totalReviews: details.user_ratings_total || 0,
          types: details.types || [],
          leadScore: score,
          leadReasons: reasons,
          fetchedAt: new Date().toISOString()
        });
      }

      // Add delay to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    // Sort by lead score (highest first)
    leads.sort((a, b) => b.leadScore - a.leadScore);

    // Save to file
    const outputPath = path.join(dataDir, 'leads.json');
    fs.writeFileSync(outputPath, JSON.stringify(leads, null, 2));

    console.log(`\n✅ SUCCESS!`);
    console.log(`📁 Saved ${leads.length} leads to: ${outputPath}`);
    console.log(`\n🎯 Top leads (score > 50):`);

    const topLeads = leads.filter(l => l.leadScore > 50);
    topLeads.slice(0, 10).forEach((lead, i) => {
      console.log(`\n${i + 1}. ${lead.name} (Score: ${lead.leadScore})`);
      console.log(`   ${lead.address}`);
      console.log(`   Reasons: ${lead.leadReasons.join(', ')}`);
    });

    console.log(`\n📊 Summary:`);
    console.log(`   Total leads: ${leads.length}`);
    console.log(`   High priority (score > 50): ${topLeads.length}`);
    console.log(`   Medium priority (score 20-50): ${leads.filter(l => l.leadScore >= 20 && l.leadScore <= 50).length}`);

  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    process.exit(1);
  }
}

// Run the script
fetchLeads();
