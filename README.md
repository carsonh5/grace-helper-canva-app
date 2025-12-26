# Grace Helper Canva App

Import AI-generated social media content from Grace Helper directly into Canva for editing.

## Features

- Connect to your Grace Helper account
- Browse your AI-generated carousels and posts
- One-click import into Canva with fully editable elements
- Preserves brand colors and formatting
- Caption and hashtags included

## How It Works

1. **Grace Helper** creates AI-powered content (carousels, posts, captions)
2. **This Canva App** imports that content into Canva
3. **User edits** in Canva's familiar interface
4. **Export/schedule** using Canva's tools

## Setup for Development

### Prerequisites
- Node.js 18 or 20.10.0+
- A Canva Developer account
- A Grace Helper account

### Installation

```bash
# Clone the repo
git clone https://github.com/carsonh5/grace-helper-canva-app.git
cd grace-helper-canva-app

# Install dependencies
npm install

# Start development server
npm start
```

### Canva Developer Portal Setup

1. Go to [Canva Developer Portal](https://www.canva.dev)
2. Create a new app
3. Set the development URL to `http://localhost:8080`
4. Copy your App ID to `.env`
5. Click "Preview" to test in Canva

## Configuration

Edit `.env`:

```
CANVA_FRONTEND_PORT=8080
CANVA_BACKEND_HOST=https://grace-helper-app.onrender.com
CANVA_APP_ID=your_app_id_here
CANVA_HMR_ENABLED=TRUE
```

## Usage

1. Open Canva and start a new design
2. Find "Grace Helper" in the Apps panel
3. Connect with your Grace Helper API token
4. Browse your generated content
5. Click "Import to Canva"
6. Edit and export!

## API Integration

The app connects to Grace Helper's API endpoint:

```
GET /api/canva/designs
Authorization: Bearer <token>
```

Returns:
```json
{
  "designs": [{
    "id": "123",
    "title": "5 Tips for Better Sleep",
    "brand": { "name": "Brand Name", "primaryColor": "#D4A574" },
    "content": {
      "slideCount": 5,
      "slides": [{ "headline": "...", "body": "..." }],
      "caption": "...",
      "hashtags": ["#wellness"]
    }
  }]
}
```

## Related Projects

- [Grace Helper App](https://github.com/carsonh5/grace-helper-app) - Main application
- [Grace Helper Web](https://grace-helper-app.vercel.app) - Live web app

## License

MIT

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your `grace-helper-canva-app` repo
4. Deploy (uses `vercel.json` config automatically)
5. Copy your Vercel URL (e.g., `https://grace-helper-canva-app.vercel.app`)

### Configure in Canva Developer Portal

1. Go to your app settings
2. Set **App source** to **Hosted app**
3. Enter your Vercel URL + `/app.js`:
   ```
   https://grace-helper-canva-app.vercel.app/app.js
   ```
4. Save and test!

### For Local Development

```bash
npm start
# Then use http://localhost:8080 in Canva Developer Portal
```
