# 🚀 Simple Setup Guide

Follow these steps exactly - don't worry, it's easier than it looks!

## Step 1: Install Node.js (if you haven't already)

1. Go to https://nodejs.org/
2. Download the LTS version
3. Install it (just click Next through the installer)
4. Open Terminal (Mac) or Command Prompt (Windows)
5. Type: `node --version` - you should see a version number

## Step 2: Get Your Google API Key

### 2.1 Create a Google Cloud Project

1. Go to https://console.cloud.google.com/
2. Sign in with your Google account
3. Click "Select a project" at the top
4. Click "New Project"
5. Name it "Lead Finder" (or anything you like)
6. Click "Create"

### 2.2 Enable the Required APIs

1. In the search bar at the top, type "Places API"
2. Click on "Places API"
3. Click "Enable"
4. Wait for it to enable
5. Go back to the search bar, type "Geocoding API"
6. Click on "Geocoding API"
7. Click "Enable"

### 2.3 Create Your API Key

1. Click on the menu (☰) in the top left
2. Go to "APIs & Services" > "Credentials"
3. Click "Create Credentials" at the top
4. Select "API Key"
5. **COPY YOUR API KEY** - you'll need it in the next step!
6. (Optional but recommended) Click "Restrict Key" and limit it to only Places API and Geocoding API

## Step 3: Set Up Your Project

1. Open Terminal/Command Prompt
2. Navigate to this project folder:
   ```bash
   cd path/to/CLAUDE250TEST
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   (This will take 1-2 minutes)

4. Create your configuration file:
   - Open the `.env.example` file
   - Save it as `.env` (remove the .example part)
   - Open `.env` in any text editor
   - Paste your API key where it says `your_api_key_here`
   - Change the location and business types if you want

Example `.env` file:
```
GOOGLE_PLACES_API_KEY=AIzaSyC4n8xxxxxxxxxxxxxxxxxxx
SEARCH_LOCATION=Miami, FL
SEARCH_RADIUS=5000
BUSINESS_TYPES=restaurant,cafe,gym
```

## Step 4: Find Your Leads!

Run the lead finder script:

```bash
npm run fetch-leads
```

You'll see:
- ✅ Messages showing it's finding businesses
- 📊 A summary of how many leads were found
- 🎯 A preview of your top leads

**This might take 5-10 minutes** depending on how many businesses are in your area.

## Step 5: View Your Dashboard

Start the dashboard:

```bash
npm run dev
```

Then open your web browser and go to:
```
http://localhost:3000
```

🎉 **You should see your dashboard with all your leads!**

## Step 6: Deploy to the Internet (Vercel)

### 6.1 Install Vercel

```bash
npm install -g vercel
```

### 6.2 Deploy

```bash
vercel
```

Follow the prompts:
- "Set up and deploy?" → Yes
- "Which scope?" → Your account
- "Link to existing project?" → No
- "What's your project's name?" → lead-management-dashboard (or anything)
- "In which directory is your code located?" → ./ (just press Enter)

### 6.3 Add Your API Key to Vercel

1. Go to https://vercel.com/dashboard
2. Click on your project
3. Click "Settings"
4. Click "Environment Variables"
5. Add a new variable:
   - Name: `GOOGLE_PLACES_API_KEY`
   - Value: (paste your API key)
6. Click "Save"

### 6.4 Push Your Leads Data

Before your dashboard will work online, you need to commit your leads:

```bash
git add data/leads.json
git commit -m "Add leads data"
git push
```

Then run `vercel` again to redeploy.

## 🎯 You're Done!

Your dashboard is now live on the internet!

## Need to Update Your Leads?

Just run these commands again:

```bash
npm run fetch-leads
git add data/leads.json
git commit -m "Update leads"
git push
vercel
```

## Common Issues

### "Command not found: npm"
- You need to install Node.js (see Step 1)

### "API key not found"
- Make sure your `.env` file exists (not `.env.example`)
- Make sure your API key is correct (no extra spaces)

### "No leads found"
- Try a different location
- Try different business types
- Make sure your API key is valid

### "Quota exceeded"
- You've hit Google's free limit
- Wait 24 hours or enable billing in Google Cloud Console

---

**Need Help?** Check the main README.md file for more details!
