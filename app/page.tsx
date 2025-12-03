"use client"

import type React from "react"
import { useState } from "react"
import { Leaf, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import PredictionResults from "@/components/prediction-results"
import { LanguageSwitcher } from "@/components/language-switcher"
import { translations } from "@/lib/translations"
import { useLanguage } from "@/lib/language-context"

export default function Home() {
  const [formData, setFormData] = useState({
    cropType: "rice",
    fieldSize: "10",
    soilMoisture: "60",
    rainfall: "600",
    temperature: "28",
  })
  const [prediction, setPrediction] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [selectedSample, setSelectedSample] = useState<number | null>(null)

  const { language } = useLanguage()
  const t = translations[language]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      setPrediction(data)
      setSelectedSample(null)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSampleClick = async (type: number) => {
    setLoading(true)
    setSelectedSample(type)
    try {
      const response = await fetch(`/api/generate-sample-image?type=${type}`)
      const data = await response.json()
      setPrediction({
        ...data.prediction,
        image: data.image,
      })
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  const samples = [
    { name: t.samples.healthy, icon: "🌾" },
    { name: t.samples.stressed, icon: "⚠️" },
    { name: t.samples.mixed, icon: "📊" },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b border-emerald-200/30 dark:border-emerald-800/30 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.header.title}</h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">{t.header.subtitle}</p>
              </div>
            </div>
            {/* Language Switcher */}
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Form */}
          <div>
            <Card className="border-emerald-200/50 dark:border-emerald-800/50 bg-white dark:bg-slate-900 p-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{t.form.title}</h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Crop Type */}
                <div className="space-y-2">
                  <Label htmlFor="crop" className="text-slate-700 dark:text-slate-300 font-semibold">
                    {t.form.cropType}
                  </Label>
                  <Select
                    value={formData.cropType}
                    onValueChange={(value) => setFormData({ ...formData, cropType: value })}
                  >
                    <SelectTrigger id="crop" className="border-emerald-200 dark:border-emerald-800">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rice">{t.crops.rice}</SelectItem>
                      <SelectItem value="wheat">{t.crops.wheat}</SelectItem>
                      <SelectItem value="corn">{t.crops.corn}</SelectItem>
                      <SelectItem value="soybeans">{t.crops.soybeans}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Field Size */}
                <div className="space-y-2">
                  <Label htmlFor="size" className="text-slate-700 dark:text-slate-300 font-semibold">
                    {t.form.fieldSize}
                  </Label>
                  <Input
                    id="size"
                    type="number"
                    value={formData.fieldSize}
                    onChange={(e) => setFormData({ ...formData, fieldSize: e.target.value })}
                    className="border-emerald-200 dark:border-emerald-800"
                    placeholder="10"
                  />
                </div>

                {/* Soil Moisture */}
                <div className="space-y-2">
                  <Label htmlFor="moisture" className="text-slate-700 dark:text-slate-300 font-semibold">
                    {t.form.soilMoisture}
                  </Label>
                  <div className="flex items-center gap-3">
                    <Input
                      id="moisture"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.soilMoisture}
                      onChange={(e) => setFormData({ ...formData, soilMoisture: e.target.value })}
                      className="border-emerald-200 dark:border-emerald-800"
                    />
                    <span className="text-sm text-slate-600 dark:text-slate-400">%</span>
                  </div>
                </div>

                {/* Rainfall */}
                <div className="space-y-2">
                  <Label htmlFor="rainfall" className="text-slate-700 dark:text-slate-300 font-semibold">
                    {t.form.rainfall}
                  </Label>
                  <Input
                    id="rainfall"
                    type="number"
                    value={formData.rainfall}
                    onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
                    className="border-emerald-200 dark:border-emerald-800"
                    placeholder="600"
                  />
                </div>

                {/* Temperature */}
                <div className="space-y-2">
                  <Label htmlFor="temp" className="text-slate-700 dark:text-slate-300 font-semibold">
                    {t.form.temperature}
                  </Label>
                  <Input
                    id="temp"
                    type="number"
                    value={formData.temperature}
                    onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                    className="border-emerald-200 dark:border-emerald-800"
                    placeholder="28"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold h-11 mt-2"
                >
                  {loading ? t.form.predicting : t.form.predict}
                </Button>
              </form>

              {/* Sample Images */}
              <div className="mt-8 pt-6 border-t border-emerald-200/50 dark:border-emerald-800/50">
                <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  {t.form.samples}
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {samples.map((sample, idx) => (
                    <Button
                      key={idx}
                      onClick={() => handleSampleClick(idx)}
                      disabled={loading}
                      variant="outline"
                      className="text-xs h-20 flex flex-col items-center justify-center gap-2 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                    >
                      <span className="text-xl">{sample.icon}</span>
                      <span className="text-xs">{sample.name}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right - Results */}
          <div>
            {loading ? (
              <Card className="border-emerald-200/50 dark:border-emerald-800/50 bg-white dark:bg-slate-900 p-8 flex flex-col items-center justify-center h-full min-h-96">
                <div className="w-12 h-12 border-4 border-emerald-200 dark:border-emerald-700 border-t-emerald-600 rounded-full animate-spin mb-4" />
                <p className="text-slate-600 dark:text-slate-400 font-medium">{t.results.analyzing}</p>
              </Card>
            ) : prediction ? (
              <PredictionResults prediction={prediction} />
            ) : (
              <Card className="border-emerald-200/50 dark:border-emerald-800/50 bg-white dark:bg-slate-900 p-8 flex flex-col items-center justify-center h-full min-h-96">
                <Leaf className="w-16 h-16 text-emerald-200 dark:text-emerald-800 mb-4" />
                <p className="text-center text-slate-600 dark:text-slate-400">{t.results.placeholder}</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
