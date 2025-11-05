# 🎯 Lead Management Dashboard

A simple dashboard that uses Google Places API (New) to find businesses in your area that need digital services (website, online presence, reputation management).

Perfect for digital marketing agencies, web developers, and anyone looking to find potential clients!

## ✨ Features

- 🔍 **Automatic Lead Discovery**: Searches Google Places for businesses in your target area
- 🎯 **Smart Lead Scoring**: Prioritizes businesses without websites, low ratings, or few reviews
- 📊 **Beautiful Dashboard**: Clean, modern interface to view and filter leads
- 🚀 **Easy Deployment**: Deploy to Vercel with one click
- 💰 **Export Ready**: All data stored in JSON format for easy export
- ⚡ **Uses Latest API**: Now uses Google Places API (New) for better results

## 🚀 Quick Start

### Step 1: Get Your Google API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select an existing one)
3. **Enable these APIs** (IMPORTANT - Enable the NEW versions):
   - **Places API (New)** - Look for the one labeled "(New)"
   - Google Maps Geocoding API
4. **Enable billing** (required by Google, but you get $200 free credit monthly)
5. Go to "Credentials" and create an API key
6. Copy your API key

### Step 2: Set Up the Project

1. **Clone or download this repository**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create your configuration file**:
   - Copy `.env.example` to `.env`
   - Open `.env` and add your API key:
   ```
   GOOGLE_PLACES_API_KEY=your_api_key_here
   SEARCH_LOCATION=New York, NY
   SEARCH_RADIUS=5000
   BUSINESS_TYPES=restaurant,cafe,gym,hair_care,beauty_salon
   ```

4. **Customize your search** (optional):
   - Change `SEARCH_LOCATION` to your target area
   - Change `SEARCH_RADIUS` (in meters, 5000 = 5km)
   - Add/remove business types you want to target

### Step 3: Fetch Leads

Run the lead fetching script:

```bash
npm run fetch-leads
```

This will:
- Search for businesses in your target area
- Analyze their digital presence
- Score them as leads
- Save results to `data/leads.json`

**Note**: This may take a few minutes depending on how many businesses are found.

### Step 4: View Your Dashboard

Start the development server:

```bash
npm run dev
```

Open your browser to: `http://localhost:3000`

You'll see your leads organized by priority with filtering options!

## 📊 Understanding Lead Scores

The system automatically scores leads (0-100) based on:

- **+50 points**: No website
- **+30 points**: Few online reviews (less than 10)
- **+20 points**: Low rating (below 3.5 stars)

**Lead Priority Levels**:
- 🔴 **High Priority** (70+): Best prospects, likely need immediate help
- 🟡 **Medium Priority** (40-69): Good prospects, moderate need
- 🟢 **Low Priority** (0-39): May not need services right now

## 🎨 Dashboard Features

- **Search**: Find specific businesses by name or address
- **Filter by Score**: Show only high-priority leads
- **Sort Options**: Sort by score, name, or rating
- **Lead Cards**: Each card shows:
  - Business name and address
  - Phone number
  - Website (or "No Website")
  - Rating and review count
  - Why they're a good lead

## 🚀 Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Add your environment variable**:
   - Go to your Vercel dashboard
   - Select your project
   - Go to Settings > Environment Variables
   - Add: `GOOGLE_PLACES_API_KEY`

4. **Important**: The dashboard will be empty until you run the fetch script locally and push the data. You have two options:

   **Option A**: Fetch locally and commit the data
   ```bash
   npm run fetch-leads
   git add data/leads.json
   git commit -m "Add leads data"
   git push
   ```

   **Option B**: Set up automatic fetching (requires a server or cron job to run the script periodically)

## 🔧 Customization

### Change Business Types

Edit `.env` and modify `BUSINESS_TYPES`:

```
BUSINESS_TYPES=dentist,lawyer,plumber,electrician,contractor
```

Common types:
- restaurant, cafe, bar
- gym, yoga_studio, spa
- hair_care, beauty_salon, nail_salon
- dentist, doctor, lawyer
- plumber, electrician, contractor
- real_estate_agency, insurance_agency

### Change Search Area

Edit `.env`:

```
SEARCH_LOCATION=Los Angeles, CA
SEARCH_RADIUS=10000
```

### Adjust Lead Scoring

Edit `scripts/fetch-leads.js` and modify the `calculateLeadScore` function.

## 📁 Project Structure

```
├── app/
│   ├── page.tsx          # Main dashboard page
│   ├── layout.tsx        # App layout
│   ├── globals.css       # Styles
│   └── api/
│       └── leads/
│           └── route.ts  # API endpoint to serve leads
├── scripts/
│   └── fetch-leads.js    # Script to fetch leads from Google
├── data/
│   └── leads.json        # Your leads (generated)
├── .env                  # Your configuration (create this)
├── .env.example          # Example configuration
└── package.json          # Dependencies
```

## 💡 Tips for Best Results

1. **Start Small**: Test with a small radius first (2000-5000m)
2. **Target Specific Types**: Focus on 3-5 business types at a time
3. **Regular Updates**: Re-run the script weekly to find new businesses
4. **Verify Leads**: Always verify business information before reaching out
5. **Respect API Limits**: Google Places API has usage limits - check your quotas

## 🆘 Troubleshooting

### "No leads found"

- Make sure you ran `npm run fetch-leads`
- Check that `data/leads.json` exists
- Verify your API key is correct in `.env`

### "API key not found"

- Create a `.env` file (copy from `.env.example`)
- Add your Google Places API key
- Make sure the file is in the root directory

### "Location not found"

- Check your `SEARCH_LOCATION` in `.env`
- Try a more specific address or city name

### API Quota Exceeded

- Check your [Google Cloud Console](https://console.cloud.google.com/)
- You may need to enable billing for higher limits
- Reduce your search radius or business types

## 📝 License

MIT License - feel free to use this for your business!

## 🤝 Support

Need help? Check:
- [Google Places API Documentation](https://developers.google.com/maps/documentation/places/web-service)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

**Happy Lead Hunting! 🎯**
