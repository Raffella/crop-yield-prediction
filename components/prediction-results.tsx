"use client"

import { Card } from "@/components/ui/card"
import { Leaf, Droplets, Thermometer, TrendingUp } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

interface PredictionResultsProps {
  prediction: any
}

export default function PredictionResults({ prediction }: PredictionResultsProps) {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <Card className="border-emerald-200/50 dark:border-emerald-800/50 bg-white dark:bg-slate-900 p-6 h-full space-y-6">
      {/* Main Yield Result */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 rounded-lg p-6 border border-emerald-200 dark:border-emerald-800 text-center">
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
          {t.results.prediction}
        </p>
        <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
          {prediction.yield_tons_per_ha?.toFixed(1) || "N/A"}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">tons per hectare</p>
      </div>

      {/* Satellite Image */}
      {prediction.image && (
        <div className="rounded-lg overflow-hidden border border-emerald-200/50 dark:border-emerald-800/50">
          <img
            src={prediction.image || "/placeholder.svg"}
            alt="Field satellite"
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {/* Key Metrics */}
      <div className="space-y-3">
        <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{t.results.health}</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <p className="text-xs text-slate-600 dark:text-slate-400">Health Score</p>
            </div>
            <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {prediction.health_score?.toFixed(0) || "N/A"}%
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <p className="text-xs text-slate-600 dark:text-slate-400">{t.results.ndvi}</p>
            </div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {prediction.ndvi?.toFixed(2) || "N/A"}
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <Thermometer className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <p className="text-xs text-slate-600 dark:text-slate-400">Confidence</p>
            </div>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {prediction.confidence?.toFixed(0) || "85"}%
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <p className="text-xs text-slate-600 dark:text-slate-400">Trend</p>
            </div>
            <p className="text-2xl font-bold text-teal-600 dark:text-teal-400">
              {prediction.trend?.toFixed(1) || "+5"}%
            </p>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      {prediction.recommendation && (
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4">
          <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200 uppercase">
            {t.results.recommendations}
          </p>
          <p className="text-sm text-emerald-800 dark:text-emerald-300 mt-2">{prediction.recommendation}</p>
        </div>
      )}
    </Card>
  )
}
