import { useState } from 'react'
import FormField from './FormField'
import { SUPERVISORS } from '../../data/constants'
import { formatDate } from '../../utils/time'

const FORM_SECTIONS = [
  {
    id: 'general',
    title: 'General Condition',
    fields: [
      { id: 'casing_intact', type: 'checkbox', label: 'External casing intact', required: true },
      { id: 'no_oil_leak', type: 'checkbox', label: 'No visible oil leak', required: true },
      { id: 'bolts_present', type: 'checkbox', label: 'All mounting bolts present', required: true },
      { id: 'labels_readable', type: 'checkbox', label: 'Labels/tags readable', required: true },
      { id: 'general_remarks', type: 'textarea', label: 'Remarks', placeholder: 'Additional observations...' },
    ],
  },
  {
    id: 'component',
    title: 'Component Verification',
    fields: [
      { id: 'cylinder_head', type: 'select', label: 'Cylinder Head condition', options: ['Good', 'Fair', 'Damaged', 'Missing'], required: true },
      { id: 'turbocharger', type: 'radio', label: 'Turbocharger present', options: ['Yes', 'No'], required: true },
      { id: 'oil_pan', type: 'select', label: 'Oil Pan condition', options: ['Good', 'Fair', 'Damaged', 'Missing'], required: true },
      { id: 'wiring_harness', type: 'radio', label: 'Wiring Harness intact', options: ['Yes', 'No'], required: true },
    ],
  },
  {
    id: 'photos',
    title: 'Photo Evidence',
    fields: [
      { id: 'photo_front', type: 'photo', label: 'Front View' },
      { id: 'photo_left', type: 'photo', label: 'Left Side' },
      { id: 'photo_damage', type: 'photo', label: 'Damage Close-up' },
    ],
  },
  {
    id: 'signoff',
    title: 'Sign-off',
    fields: [
      { id: 'signature', type: 'signature', label: 'Technician Signature', required: true },
      { id: 'supervisor', type: 'select', label: 'Supervisor', options: SUPERVISORS, required: true },
    ],
  },
]

export default function InspectionForm({ onSubmit, onSaveDraft }) {
  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [currentSection, setCurrentSection] = useState(0)

  const updateField = (fieldId, value) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }))
    if (errors[fieldId]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[fieldId]
        return next
      })
    }
  }

  const validate = () => {
    const newErrors = {}
    FORM_SECTIONS.forEach((section) => {
      section.fields.forEach((field) => {
        if (field.required && !formData[field.id]) {
          newErrors[field.id] = 'Required'
        }
      })
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(formData)
    }
  }

  // Count completed fields per section for progress
  const sectionProgress = FORM_SECTIONS.map((section) => {
    const required = section.fields.filter((f) => f.required)
    const filled = required.filter((f) => formData[f.id])
    return { total: required.length, filled: filled.length }
  })

  const totalRequired = sectionProgress.reduce((sum, s) => sum + s.total, 0)
  const totalFilled = sectionProgress.reduce((sum, s) => sum + s.filled, 0)

  return (
    <div>
      {/* Progress indicator */}
      <div className="bg-card border border-border rounded-lg px-4 py-3 mb-4 flex items-center justify-between">
        <span className="text-sm text-muted">
          Section {currentSection + 1} of {FORM_SECTIONS.length}
        </span>
        <span className="text-sm font-mono text-navy">
          {totalFilled}/{totalRequired} required fields
        </span>
      </div>

      {/* Form sections */}
      <div className="space-y-4 mb-24">
        {FORM_SECTIONS.map((section, sIdx) => (
          <div
            key={section.id}
            className="bg-card border border-border rounded-lg overflow-hidden"
            onFocus={() => setCurrentSection(sIdx)}
          >
            {/* Section header */}
            <div className="bg-bg px-4 py-3 border-b border-border flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center">
                {sIdx + 1}
              </span>
              <h3 className="text-sm font-heading font-bold text-navy">{section.title}</h3>
              <span className="text-[11px] text-muted ml-auto">
                {sectionProgress[sIdx].filled}/{sectionProgress[sIdx].total}
              </span>
            </div>

            {/* Fields */}
            <div className="p-4 space-y-4">
              {section.id === 'photos' ? (
                <div className="flex flex-wrap gap-3 md:gap-4">
                  {section.fields.map((field) => (
                    <FormField
                      key={field.id}
                      field={field}
                      value={formData[field.id]}
                      onChange={(val) => updateField(field.id, val)}
                    />
                  ))}
                </div>
              ) : (
                section.fields.map((field) => (
                  <div key={field.id}>
                    <FormField
                      field={field}
                      value={formData[field.id]}
                      onChange={(val) => updateField(field.id, val)}
                    />
                    {errors[field.id] && (
                      <p className="text-error text-xs mt-1">{errors[field.id]}</p>
                    )}
                  </div>
                ))
              )}

              {/* Auto-filled datetime for sign-off */}
              {section.id === 'signoff' && (
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Date/Time</label>
                  <div className="min-h-[44px] px-3 py-2 text-sm bg-bg border border-border rounded-lg text-muted">
                    {formatDate(new Date().toISOString())}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-0 md:left-60 right-0 bg-card border-t border-border px-4 md:px-6 py-3 flex items-center justify-between z-30">
        <button
          onClick={onSaveDraft}
          className="px-5 py-2.5 text-sm font-medium text-muted bg-bg border border-border rounded-lg hover:text-navy transition-colors"
        >
          Save Draft
        </button>
        <button
          onClick={handleSubmit}
          className="px-5 py-2.5 text-sm font-medium text-white bg-accent rounded-lg hover:bg-accent-light transition-colors"
        >
          Submit & Move to Next →
        </button>
      </div>
    </div>
  )
}
