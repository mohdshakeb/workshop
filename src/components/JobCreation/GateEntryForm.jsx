import { useState } from 'react'
import { Camera, Check } from 'lucide-react'
import { COMPONENT_TYPES, MACHINE_MODELS, CUSTOMERS, BRANCHES, TAT_BY_TYPE } from '../../data/constants'

export default function GateEntryForm({ onSubmit }) {
  const [form, setForm] = useState({
    componentType: '',
    machineModel: '',
    serialNumber: '',
    smuHours: '',
    customerName: '',
    branchCode: '',
    priority: 'normal',
    remarks: '',
  })
  const [photos, setPhotos] = useState([false, false, false])
  const [errors, setErrors] = useState({})

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => { const n = { ...prev }; delete n[field]; return n })
    }
  }

  const estimatedTat = TAT_BY_TYPE[form.componentType] || null

  const validate = () => {
    const errs = {}
    if (!form.componentType) errs.componentType = 'Required'
    if (!form.machineModel) errs.machineModel = 'Required'
    if (!form.serialNumber) errs.serialNumber = 'Required'
    if (!form.customerName) errs.customerName = 'Required'
    if (!form.branchCode) errs.branchCode = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(form)
    }
  }

  const togglePhoto = (idx) => {
    setPhotos((prev) => prev.map((v, i) => (i === idx ? !v : v)))
  }

  return (
    <div className="space-y-4">
      {/* Section 1: Component Info */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-bg px-4 py-3 border-b border-border">
          <h3 className="text-sm font-heading font-bold text-navy">Component Information</h3>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">
              Component Type <span className="text-error">*</span>
            </label>
            <select
              value={form.componentType}
              onChange={(e) => update('componentType', e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="">Select...</option>
              {COMPONENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.componentType && <p className="text-error text-xs mt-1">{errors.componentType}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">
              Machine Model <span className="text-error">*</span>
            </label>
            <select
              value={form.machineModel}
              onChange={(e) => update('machineModel', e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="">Select...</option>
              {MACHINE_MODELS.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
            {errors.machineModel && <p className="text-error text-xs mt-1">{errors.machineModel}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">
              Serial Number <span className="text-error">*</span>
            </label>
            <input
              value={form.serialNumber}
              onChange={(e) => update('serialNumber', e.target.value)}
              placeholder="e.g. S3N-00510"
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent"
            />
            {errors.serialNumber && <p className="text-error text-xs mt-1">{errors.serialNumber}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">SMU Hours</label>
            <input
              type="number"
              value={form.smuHours}
              onChange={(e) => update('smuHours', e.target.value)}
              placeholder="e.g. 12500"
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Customer & Branch */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-bg px-4 py-3 border-b border-border">
          <h3 className="text-sm font-heading font-bold text-navy">Customer & Branch</h3>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">
              Customer <span className="text-error">*</span>
            </label>
            <select
              value={form.customerName}
              onChange={(e) => update('customerName', e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="">Select...</option>
              {CUSTOMERS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.customerName && <p className="text-error text-xs mt-1">{errors.customerName}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">
              Branch <span className="text-error">*</span>
            </label>
            <select
              value={form.branchCode}
              onChange={(e) => update('branchCode', e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent"
            >
              <option value="">Select...</option>
              {BRANCHES.map((b) => <option key={b.code} value={b.code}>{b.name}</option>)}
            </select>
            {errors.branchCode && <p className="text-error text-xs mt-1">{errors.branchCode}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-2">Priority</label>
            <div className="flex gap-4">
              {['normal', 'high', 'critical'].map((p) => (
                <label key={p} className="flex items-center gap-2 min-h-[44px] cursor-pointer">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    form.priority === p ? 'border-accent' : 'border-border'
                  }`}>
                    {form.priority === p && <div className="w-2.5 h-2.5 rounded-full bg-accent" />}
                  </div>
                  <input
                    type="radio"
                    name="priority"
                    value={p}
                    checked={form.priority === p}
                    onChange={() => update('priority', p)}
                    className="sr-only"
                  />
                  <span className="text-sm text-navy capitalize">{p}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">Estimated TAT</label>
            <div className="min-h-[44px] px-3 py-2 text-sm bg-bg border border-border rounded-lg flex items-center">
              {estimatedTat ? (
                <span className="font-mono font-bold text-navy">{estimatedTat} days</span>
              ) : (
                <span className="text-muted">Select component type</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Arrival Condition */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="bg-bg px-4 py-3 border-b border-border">
          <h3 className="text-sm font-heading font-bold text-navy">Arrival Condition</h3>
        </div>
        <div className="p-4">
          <div className="flex gap-4 mb-4">
            {['Photo 1', 'Photo 2', 'Photo 3'].map((label, i) => (
              <button
                key={i}
                onClick={() => togglePhoto(i)}
                className={`w-24 h-24 rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1.5 transition-colors ${
                  photos[i] ? 'border-success bg-success/5' : 'border-border hover:border-accent/50'
                }`}
              >
                {photos[i] ? (
                  <>
                    <Check size={20} className="text-success" />
                    <span className="text-[10px] text-success font-medium">Captured</span>
                  </>
                ) : (
                  <>
                    <Camera size={20} className="text-muted" />
                    <span className="text-[10px] text-muted">{label}</span>
                  </>
                )}
              </button>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">Remarks</label>
            <textarea
              value={form.remarks}
              onChange={(e) => update('remarks', e.target.value)}
              rows={3}
              placeholder="Any observations about arrival condition..."
              className="w-full px-3 py-2 text-sm bg-white border border-border rounded-lg focus:outline-none focus:border-accent resize-none"
            />
          </div>
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="w-full py-3 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-light transition-colors"
      >
        Create Job & Generate QR Code
      </button>
    </div>
  )
}
