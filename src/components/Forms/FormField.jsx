import { useState } from 'react'
import { Camera, Check, PenTool } from 'lucide-react'

export default function FormField({ field, value, onChange }) {
  const { type, label, required, options, placeholder } = field

  if (type === 'checkbox') {
    return (
      <label className="flex items-center gap-3 min-h-[44px] cursor-pointer group">
        <div
          className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
            value
              ? 'bg-accent border-accent'
              : 'border-border group-hover:border-accent/50'
          }`}
        >
          {value && <Check size={14} className="text-white" strokeWidth={3} />}
        </div>
        <input
          type="checkbox"
          checked={!!value}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <span className="text-sm text-navy">{label}</span>
        {required && <span className="text-error text-xs">*</span>}
      </label>
    )
  }

  if (type === 'select') {
    return (
      <div>
        <label className="block text-sm font-medium text-navy mb-1.5">
          {label}
          {required && <span className="text-error ml-0.5">*</span>}
        </label>
        <select
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent transition-colors"
        >
          <option value="">Select...</option>
          {options?.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
    )
  }

  if (type === 'radio') {
    return (
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          {label}
          {required && <span className="text-error ml-0.5">*</span>}
        </label>
        <div className="flex gap-4">
          {options?.map((opt) => (
            <label
              key={opt}
              className="flex items-center gap-2 min-h-[44px] cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  value === opt ? 'border-accent' : 'border-border'
                }`}
              >
                {value === opt && (
                  <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                )}
              </div>
              <input
                type="radio"
                name={field.id}
                value={opt}
                checked={value === opt}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              <span className="text-sm text-navy">{opt}</span>
            </label>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'text' || type === 'textarea') {
    const Component = type === 'textarea' ? 'textarea' : 'input'
    return (
      <div>
        <label className="block text-sm font-medium text-navy mb-1.5">
          {label}
          {required && <span className="text-error ml-0.5">*</span>}
        </label>
        <Component
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || ''}
          rows={type === 'textarea' ? 3 : undefined}
          className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent transition-colors resize-none"
        />
      </div>
    )
  }

  if (type === 'photo') {
    return <PhotoField label={label} value={value} onChange={onChange} />
  }

  if (type === 'signature') {
    return <SignatureField label={label} value={value} onChange={onChange} />
  }

  return null
}

function PhotoField({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>
      <button
        onClick={() => onChange(!value)}
        className={`w-24 h-24 rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1.5 transition-colors ${
          value
            ? 'border-success bg-success/5'
            : 'border-border hover:border-accent/50'
        }`}
      >
        {value ? (
          <>
            <Check size={20} className="text-success" />
            <span className="text-[10px] text-success font-medium">Captured</span>
          </>
        ) : (
          <>
            <Camera size={20} className="text-muted" />
            <span className="text-[10px] text-muted">Add Photo</span>
          </>
        )}
      </button>
    </div>
  )
}

function SignatureField({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>
      <button
        onClick={() => onChange(!value)}
        className={`w-full min-h-[80px] rounded-lg border-2 border-dashed flex items-center justify-center gap-2 transition-colors ${
          value
            ? 'border-success bg-success/5'
            : 'border-border hover:border-accent/50'
        }`}
      >
        {value ? (
          <>
            <Check size={18} className="text-success" />
            <span className="text-sm text-success font-medium">Signature captured</span>
          </>
        ) : (
          <>
            <PenTool size={18} className="text-muted" />
            <span className="text-sm text-muted">Tap to sign</span>
          </>
        )}
      </button>
    </div>
  )
}
