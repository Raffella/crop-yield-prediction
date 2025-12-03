# Crop Yield Prediction App

An AI-powered agricultural analytics application that predicts crop yields using satellite imagery and machine learning.

## Features

- 🌾 **Crop Yield Prediction**: Predict crop yields based on field conditions
- 📊 **Field Health Analysis**: Get health scores and vegetation indices (NDVI)
- 🌍 **Multi-language Support**: Available in English, Spanish, Hindi, Portuguese, French, and Tamil
- 🎨 **Modern UI**: Beautiful, responsive design with dark mode support
- 📡 **Sample Data**: Try predictions with sample field images

## Tech Stack

- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Language**: TypeScript
- **Analytics**: Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Raffella/crop-yield-prediction.git
cd crop-yield-prediction
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # UI component library
│   └── ...               # Feature components
├── lib/                   # Utilities and contexts
└── public/                # Static assets
```

## API Endpoints

### POST `/api/predict`
Predict crop yield based on field parameters.

**Request Body:**
```json
{
  "cropType": "rice",
  "fieldSize": "10",
  "soilMoisture": "60",
  "rainfall": "600",
  "temperature": "28"
}
```

### GET `/api/generate-sample-image?type={0|1|2}`
Generate sample field images for testing.

## License

MIT

## Author

[Raffella](https://github.com/Raffella)

