import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { mockJobs } from '../data/mockJobs'
import { STAGES, TAT_BY_TYPE } from '../data/constants'

// Build initial notifications from mock job data
const initialNotifications = [
  { type: 'sla-breach', message: 'SLA Breached: Job WS-2026-1038 exceeded target TAT', timestamp: '2026-03-23T09:00:00', jobId: 'WS-2026-1038' },
  { type: 'parts-delay', message: 'Parts Delay: Job WS-2026-1039 waiting on Main Control Valve', timestamp: '2026-03-22T10:00:00', jobId: 'WS-2026-1039' },
  { type: 'sla-warning', message: 'SLA Warning: Job WS-2026-1042 parts delay may breach TAT', timestamp: '2026-03-24T14:00:00', jobId: 'WS-2026-1042' },
  { type: 'stage-complete', message: 'Stage Complete: Job WS-2026-1035 moved to Testing', timestamp: '2026-03-25T09:00:00', jobId: 'WS-2026-1035' },
  { type: 'new-job', message: 'New Job: WS-2026-1048 created — CAT 320D Hydraulic Pump', timestamp: '2026-03-26T08:00:00', jobId: 'WS-2026-1048' },
  { type: 'stage-complete', message: 'Stage Complete: Job WS-2026-1032 moved to Dispatch', timestamp: '2026-03-26T08:00:00', jobId: 'WS-2026-1032' },
]

const useStore = create(immer((set, get) => ({
  // === State ===
  jobs: mockJobs,
  notifications: initialNotifications,
  searchQuery: '',
  activeFilters: [],
  isNotificationDrawerOpen: false,
  isSidebarOpen: false,
  toasts: [],

  // === Actions ===

  advanceStage: (jobId) => {
    const state = get()
    const job = state.jobs.find(j => j.id === jobId)
    if (!job) return

    const current = job.stages.find(s => s.status === 'in-progress')
    if (!current) return

    const nextStage = job.stages.find(s => s.id === current.id + 1)
    const now = new Date().toISOString()

    set((state) => {
      const job = state.jobs.find(j => j.id === jobId)
      const currentStage = job.stages.find(s => s.status === 'in-progress')

      currentStage.status = 'completed'
      currentStage.completedAt = now

      const next = job.stages.find(s => s.id === currentStage.id + 1)
      if (next) {
        next.status = 'in-progress'
        next.startedAt = now
        job.currentStage = next.id
      }

      job.auditLog.push({
        type: 'stage-complete',
        action: `Stage completed: ${currentStage.name}`,
        user: job.assignedTechnician,
        role: 'Technician',
        timestamp: now,
      })

      if (next) {
        job.auditLog.push({
          type: 'stage-start',
          action: `Stage started: ${next.name}`,
          user: job.assignedTechnician,
          role: 'Technician',
          timestamp: now,
        })
      }

      state.notifications.unshift({
        type: 'stage-complete',
        message: `Stage Complete: ${job.id} moved to ${next?.name || 'Completed'}`,
        timestamp: now,
        jobId: job.id,
      })
    })

    // Show toast
    get().addToast({
      type: 'success',
      message: `${current.name} completed${nextStage ? `. ${nextStage.name} started.` : '. Job complete!'}`,
    })
  },

  createJob: (formData) => {
    const state = get()
    const newId = `WS-2026-${1050 + state.jobs.length}`
    const now = new Date().toISOString()

    set((state) => {
      const newJob = {
        id: newId,
        componentType: formData.componentType,
        machineModel: formData.machineModel,
        serialNumber: formData.serialNumber,
        customerName: formData.customerName,
        branchCode: formData.branchCode,
        currentStage: 1,
        priority: formData.priority || 'normal',
        createdAt: now,
        estimatedCompletion: null,
        assignedTechnician: 'Workshop Admin',
        stages: STAGES.map((s, i) => ({
          ...s,
          status: i === 0 ? 'in-progress' : 'pending',
          startedAt: i === 0 ? now : null,
          completedAt: null,
          technician: null,
          formData: {},
          photos: [],
          notes: '',
        })),
        parts: [],
        auditLog: [{
          type: 'stage-start',
          action: 'Job created. Stage started: Gate Entry',
          user: 'Workshop Admin',
          role: 'Admin',
          timestamp: now,
        }],
        slaStatus: 'on-track',
        tatDays: 0,
        targetTatDays: TAT_BY_TYPE[formData.componentType] || 14,
        notifications: [],
      }

      state.jobs.unshift(newJob)

      state.notifications.unshift({
        type: 'new-job',
        message: `New Job: ${newId} created — ${formData.machineModel} ${formData.componentType}`,
        timestamp: now,
        jobId: newId,
      })
    })

    get().addToast({
      type: 'success',
      message: `Job ${newId} created successfully`,
    })

    return newId
  },

  approveForm: (jobId, stageId) => {
    const now = new Date().toISOString()
    let wasOnHold = false
    set((state) => {
      const job = state.jobs.find(j => j.id === jobId)
      if (!job) return
      const stage = job.stages.find(s => s.id === stageId)
      if (!stage) return
      wasOnHold = stage.formStatus === 'on-hold'
      stage.formStatus = 'approved'
      stage.holdReason = null
      job.auditLog.push({
        type: 'approval',
        action: wasOnHold
          ? `${stage.name} form released from hold and marked completed`
          : `${stage.name} form approved`,
        user: 'Workshop Admin',
        role: 'Admin',
        timestamp: now,
      })
    })
    get().addToast({
      type: 'success',
      message: wasOnHold ? 'Form marked as completed' : 'Form approved successfully',
    })
  },

  holdForm: (jobId, stageId, reason) => {
    const now = new Date().toISOString()
    set((state) => {
      const job = state.jobs.find(j => j.id === jobId)
      if (!job) return
      const stage = job.stages.find(s => s.id === stageId)
      if (!stage) return
      stage.formStatus = 'on-hold'
      stage.holdReason = reason
      job.auditLog.push({
        type: 'system',
        action: `${stage.name} form placed on hold: ${reason}`,
        user: 'Workshop Admin',
        role: 'Admin',
        timestamp: now,
      })
    })
    get().addToast({ type: 'warning', message: 'Form placed on hold' })
  },

  toggleSidebar: () => set((state) => {
    state.isSidebarOpen = !state.isSidebarOpen
  }),

  closeSidebar: () => set((state) => {
    state.isSidebarOpen = false
  }),

  toggleNotificationDrawer: () => set((state) => {
    state.isNotificationDrawerOpen = !state.isNotificationDrawerOpen
  }),

  closeNotificationDrawer: () => set((state) => {
    state.isNotificationDrawerOpen = false
  }),

  setSearchQuery: (query) => set((state) => {
    state.searchQuery = query
  }),

  toggleFilter: (filter) => set((state) => {
    const idx = state.activeFilters.indexOf(filter)
    if (idx >= 0) {
      state.activeFilters.splice(idx, 1)
    } else {
      state.activeFilters.push(filter)
    }
  }),

  clearFilters: () => set((state) => {
    state.activeFilters = []
  }),

  addToast: (toast) => set((state) => {
    state.toasts.push({ ...toast, id: Date.now() + Math.random() })
  }),

  removeToast: (id) => set((state) => {
    state.toasts = state.toasts.filter(t => t.id !== id)
  }),
})))

export default useStore
