"use client"
import { Button } from "@/components/ui/button"

interface SampleImagesProps {
  onPredict: (imageData: string) => void
  loading: boolean
}

export default function SampleImages({ onPredict, loading }: SampleImagesProps) {
  const samples = [
    {
      name: "Healthy Field",
      description: "Optimal growth conditions",
      color: "from-green-400 to-emerald-600",
    },
    {
      name: "Stressed Crop",
      description: "Water & nutrient stress detected",
      color: "from-yellow-400 to-orange-600",
    },
    {
      name: "Mixed Growth",
      description: "Variable vegetation coverage",
      color: "from-blue-400 to-teal-600",
    },
  ]

  const handleSampleClick = async (index: number) => {
    try {
      const response = await fetch(`/api/generate-sample-image?type=${index}`)
      const data = await response.json()
      onPredict(data.image)
    } catch (error) {
      console.error("Error generating sample:", error)
    }
  }

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {samples.map((sample, idx) => (
        <div key={idx} className="space-y-3">
          <div className={`h-32 bg-gradient-to-br ${sample.color} rounded-lg shadow-md`} />
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{sample.name}</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">{sample.description}</p>
          </div>
          <Button
            onClick={() => handleSampleClick(idx)}
            disabled={loading}
            variant="outline"
            size="sm"
            className="w-full border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
          >
            Test This
          </Button>
        </div>
      ))}
    </div>
  )
}
