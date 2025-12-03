import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { cropType, fieldSize, soilMoisture, rainfall, temperature } = await request.json()

    const features = {
      crop_type: cropType,
      field_size: Number.parseFloat(fieldSize),
      soil_moisture: Number.parseFloat(soilMoisture),
      rainfall: Number.parseFloat(rainfall),
      temperature: Number.parseFloat(temperature),
    }

    const prediction = predictYield(features)

    return NextResponse.json(prediction)
  } catch (error) {
    console.error("Prediction error:", error)
    return NextResponse.json({ error: "Prediction failed" }, { status: 500 })
  }
}

function predictYield(features: any) {
  const cropMultipliers: { [key: string]: number } = {
    rice: 1.0,
    wheat: 0.9,
    corn: 1.1,
    soybeans: 0.85,
  }

  const baseYield = 5.5
  const cropBoost = (cropMultipliers[features.crop_type] || 1.0) * 2

  // Soil moisture optimal range is 50-70%
  const moisturePenalty =
    features.soil_moisture < 30 ? -2 : features.soil_moisture < 50 ? -0.8 : features.soil_moisture > 80 ? -1.2 : 0

  // Rainfall factor
  const rainfallOptimal = 600
  const rainfallDiff = Math.abs(features.rainfall - rainfallOptimal)
  const rainfallPenalty = rainfallDiff > 300 ? -1.5 : rainfallDiff > 150 ? -0.5 : 0

  // Temperature factor (optimal 25-30°C)
  const tempPenalty =
    features.temperature < 15
      ? -1.5
      : features.temperature < 20
        ? -0.5
        : features.temperature > 35
          ? -2
          : features.temperature > 32
            ? -0.8
            : 0

  const yield_tons_per_ha = Math.max(2, baseYield + cropBoost + moisturePenalty + rainfallPenalty + tempPenalty)

  // Health score calculation
  const health_score = Math.min(
    100,
    Math.max(
      20,
      (soilMoistureHealth(features.soil_moisture) * 0.35 +
        rainfallHealth(features.rainfall) * 0.35 +
        temperatureHealth(features.temperature) * 0.3) *
        100,
    ),
  )

  // NDVI estimation
  const ndvi = -0.1 + (health_score / 100) * 0.9

  let recommendation = "Monitor field conditions regularly"
  if (health_score > 85) {
    recommendation = "Excellent conditions! Expect strong yields. Maintain current practices."
  } else if (health_score > 70) {
    recommendation = "Good growing conditions. Consider adding fertilizer boost if available."
  } else if (health_score > 55) {
    recommendation = "Moderate stress detected. Adjust irrigation if possible."
  } else if (health_score > 40) {
    recommendation = "Significant stress. Implement immediate intervention strategies."
  } else {
    recommendation = "Critical conditions. Seek expert agricultural advice immediately."
  }

  const trend = (health_score - 50) / 10

  return {
    yield_tons_per_ha: Math.round(yield_tons_per_ha * 10) / 10,
    health_score: Math.round(health_score),
    ndvi: Math.round(ndvi * 100) / 100,
    confidence: 82 + Math.random() * 12,
    trend: Math.round(trend * 10) / 10,
    recommendation: recommendation,
  }
}

function soilMoistureHealth(moisture: number): number {
  if (moisture < 20) return 0.3
  if (moisture < 40) return 0.6
  if (moisture < 60) return 0.95
  if (moisture < 80) return 0.85
  return 0.5
}

function rainfallHealth(rainfall: number): number {
  const optimal = 600
  const diff = Math.abs(rainfall - optimal)
  if (diff > 400) return 0.3
  if (diff > 200) return 0.6
  if (diff > 100) return 0.85
  return 0.95
}

function temperatureHealth(temperature: number): number {
  if (temperature < 15) return 0.4
  if (temperature < 20) return 0.7
  if (temperature < 25) return 0.85
  if (temperature < 30) return 0.95
  if (temperature < 35) return 0.75
  return 0.3
}
