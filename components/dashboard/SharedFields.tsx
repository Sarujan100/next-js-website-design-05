import React, { useState, useEffect } from 'react';
import { Field, ErrorMessage, useField } from 'formik';
import { AlertCircle, Upload, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-toastify';

export function RawJsonTextArea({ values, setFieldValue }: { values: any; setFieldValue: any }) {
  const [localValue, setLocalValue] = useState(() => JSON.stringify(values, null, 2))

  // Sync state if external values change (e.g. if the user modifies standard fields in other tabs and switches back)
  useEffect(() => {
    setLocalValue(JSON.stringify(values, null, 2))
  }, [values])

  return (
    <textarea
      value={localValue}
      onChange={(e) => {
        const val = e.target.value
        setLocalValue(val)
        try {
          const parsed = JSON.parse(val)
          if (parsed && typeof parsed === 'object') {
            Object.keys(parsed).forEach((k) => {
              setFieldValue(k, parsed[k], false)
            })
          }
        } catch (err) {
          // Keep typing but don't crash or update state on invalid JSON syntax
        }
      }}
      rows={24}
      className="w-full font-mono text-sm p-6 rounded-2xl border transition-all leading-relaxed focus:outline-none focus:ring-1 bg-[#FAF5E6] text-[#262626] border-amber-200 focus:border-[#F9B800] focus:ring-[#F9B800]"
      placeholder="Type raw JSON config structure..."
    />
  )
}

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string
  name: string
  isTextarea?: boolean
  rows?: number
}

export function InputField({ label, name, isTextarea = false, ...props }: InputFieldProps) {
  const [field, meta] = useField(name)
  const hasError = meta.touched && meta.error

  const fallbackValue = field.value === undefined || field.value === null ? '' : field.value;

  return (
    <div className="space-y-2 w-full text-left">
      <label htmlFor={name} className="block text-xs font-bold uppercase tracking-wider font-segoe text-zinc-500">
        {label}
      </label>
      {isTextarea ? (
        <textarea
          id={name}
          {...field}
          value={fallbackValue}
          className={`w-full border rounded-2xl px-4 py-3 text-sm transition-all font-segoe leading-relaxed focus:outline-none focus:ring-1 ${hasError
            ? 'bg-red-50/5 border-red-400 text-red-950 placeholder-red-300 focus:border-red-500 focus:ring-red-500'
            : 'bg-white border-amber-200 text-[#262626] placeholder-zinc-400 focus:border-[#F9B800] focus:ring-[#F9B800]'
            }`}
          {...(props as any)}
        />
      ) : (
        <input
          id={name}
          {...field}
          value={fallbackValue}
          className={`w-full border rounded-2xl h-12 px-4 text-sm transition-all font-segoe focus:outline-none focus:ring-1 ${hasError
            ? 'bg-red-50/5 border-red-400 text-red-950 placeholder-red-300 focus:border-red-500 focus:ring-red-500'
            : 'bg-white border-amber-200 text-[#262626] placeholder-zinc-400 focus:border-[#F9B800] focus:ring-[#F9B800]'
            }`}
          {...(props as any)}
        />
      )}
      <ErrorMessage name={name}>
        {(msg) => (
          <div className="text-xs text-red-500 mt-1.5 font-segoe flex items-center gap-1.5 animate-fadeIn">
            <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
            <span>{msg}</span>
          </div>
        )}
      </ErrorMessage>
    </div>
  )
}

interface ImageUploadFieldProps {
  label: string
  name: string
  value: string
  setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void
}

export function ImageUploadField({ label, name, value, setFieldValue }: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [, meta] = useField(name)
  const hasError = meta.touched && meta.error

  const handleUploadFile = async (file: File) => {
    if (!file) return

    setUploading(true)
    const reader = new FileReader()
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setFieldValue(name, reader.result) // sets Formik field to base64 Data URL
      } else {
        toast.error('Failed to read file as Data URL.')
      }
      setUploading(false)
    }
    reader.onerror = (err) => {
      console.error('FileReader error:', err)
      toast.error('Failed to read image file.')
      setUploading(false)
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleUploadFile(e.target.files[0])
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUploadFile(e.dataTransfer.files[0])
    }
  }

  return (
    <div className="space-y-2 w-full text-left">
      <label className="block text-xs font-bold uppercase tracking-wider font-segoe text-zinc-500">
        {label}
      </label>

      <div className="space-y-4">
        {/* Upload Box / Input */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-5 flex flex-col items-center justify-center gap-2.5 transition-all text-center group min-h-[140px] ${dragActive
            ? 'border-[#F9B800] bg-yellow-500/10'
            : hasError
              ? 'border-red-400 bg-red-50/5 hover:border-red-500'
              : 'border-amber-200/80 bg-amber-50/10 hover:border-amber-400/80 hover:bg-amber-100/20'
            }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin border-[#F9B800]"></div>
              <span className="text-xs font-semibold font-segoe text-zinc-500">Uploading to assets...</span>
            </div>
          ) : (
            <>
              <div className="w-10 h-10 rounded-xl border flex items-center justify-center transition-colors bg-amber-50 border-amber-200/60 text-zinc-500 group-hover:text-zinc-800">
                <Upload className="w-5 h-5 group-hover:scale-105 transition-transform" />
              </div>
              <div>
                <p className="text-xs font-bold font-segoe text-zinc-800">
                  Drag image here or <span className="text-[#F9B800] group-hover:underline cursor-pointer">browse</span>
                </p>
                <p className="text-[10px] mt-1 font-segoe text-zinc-400">PNG, JPG, SVG or WEBP up to 5MB</p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </>
          )}
        </div>

        {/* Text field input fallback & live image preview */}
        <div className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${hasError
          ? 'bg-red-50/5 border-red-400'
          : 'bg-white border-amber-200/60'
          }`}>
          <div className="w-14 h-14 border rounded-xl overflow-hidden flex items-center justify-center relative flex-shrink-0 transition-all bg-[#FAF5E6] border-amber-200/40">
            {value ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={value}
                alt="Uploaded preview"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none'
                }}
              />
            ) : (
              <ImageIcon className="w-6 h-6 text-zinc-400" />
            )}
          </div>
          <div className="flex-grow">
            <span className="block text-[10px] font-bold uppercase tracking-wider font-segoe text-zinc-400">Image URL Resource Path</span>
            <input
              type="text"
              value={value || ''}
              onChange={(e) => setFieldValue(name, e.target.value)}
              placeholder="/example-image.png"
              className="w-full bg-transparent text-xs font-mono focus:outline-none mt-1 transition-colors text-zinc-800 placeholder-zinc-400"
            />
          </div>
        </div>
      </div>
      <ErrorMessage name={name}>
        {(msg) => (
          <div className="text-xs text-red-500 mt-1.5 font-segoe flex items-center gap-1.5 animate-fadeIn">
            <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
            <span>{msg}</span>
          </div>
        )}
      </ErrorMessage>
    </div>
  )
}
