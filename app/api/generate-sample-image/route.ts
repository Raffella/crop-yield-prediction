import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type") || "0"
  const typeIndex = Number.parseInt(type)

  const image = generateSyntheticImage(typeIndex)
  const prediction = getSamplePrediction(typeIndex)

  return NextResponse.json({ image, prediction })
}

function generateSyntheticImage(type: number): string {
  const colors = getColorPaletteForType(type)

  const svgImage = `
    <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" />
          <feDisplacementMap in="SourceGraphic" scale="15" />
        </filter>
      </defs>
      ${generateFieldPattern(type, 400, 400, colors)}
    </svg>
  `

  return `data:image/svg+xml;base64,${Buffer.from(svgImage).toString("base64")}`
}

function getColorPaletteForType(type: number) {
  const palettes = [
    { name: "Healthy", colors: ["#22c55e", "#16a34a", "#15803d", "#166534"] },
    { name: "Stressed", colors: ["#eab308", "#ca8a04", "#a16207", "#854d0e"] },
    { name: "Mixed", colors: ["#3b82f6", "#0ea5e9", "#06b6d4", "#0891b2"] },
  ]
  return palettes[type % palettes.length]
}

function generateFieldPattern(type: number, width: number, height: number, colors: any): string {
  const cellSize = 40
  let pattern = ""

  for (let y = 0; y < height; y += cellSize) {
    for (let x = 0; x < width; x += cellSize) {
      const colorIndex = Math.floor((x + y) / cellSize) % colors.colors.length
      const opacity = 0.7 + Math.sin((x + y) / 100) * 0.3

      pattern += `
        <rect 
          x="${x}" y="${y}" 
          width="${cellSize}" height="${cellSize}" 
          fill="${colors.colors[colorIndex]}" 
          opacity="${opacity}"
        />
      `
    }
  }

  return pattern
}

function getSamplePrediction(type: number) {
  const predictions = [
    {
      // Healthy Field
      yield_tons_per_ha: 8.2,
      health_score: 89,
      ndvi: 0.72,
      confidence: 91,
      trend: 2.5,
      recommendation: "Excellent field conditions! Expect strong yields. Continue current practices.",
    },
    {
      // Stressed Crop
      yield_tons_per_ha: 4.5,
      health_score: 52,
      ndvi: 0.35,
      confidence: 85,
      trend: -1.8,
      recommendation: "Significant stress detected. Water and nutrient supplementation recommended.",
    },
    {
      // Mixed Growth
      yield_tons_per_ha: 6.1,
      health_score: 68,
      ndvi: 0.54,
      confidence: 78,
      trend: 0.5,
      recommendation: "Variable vegetation coverage. Investigate soil conditions in lower-performing areas.",
    },
  ]

  return predictions[type % predictions.length]
}
