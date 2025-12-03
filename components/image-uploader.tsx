"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageUploaderProps {
  onPredict: (imageData: string) => void
  loading: boolean
}

export default function ImageUploader({ onPredict, loading }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const imageData = e.target?.result as string
      onPredict(imageData)
    }
    reader.readAsDataURL(file)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className="text-center space-y-4"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        className="hidden"
      />
      <div className={`transition-all ${dragActive ? "scale-105" : "scale-100"}`}>
        <div className="w-16 h-16 bg-emerald-200 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-4">
          <Upload className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-slate-900 dark:text-white">Upload Satellite Image</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">PNG, JPG up to 5MB</p>
      </div>
      <Button
        onClick={() => fileInputRef.current?.click()}
        disabled={loading}
        className="bg-emerald-600 hover:bg-emerald-700 text-white"
      >
        Choose File
      </Button>
    </div>
  )
}
