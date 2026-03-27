import { STAGES } from './constants'

// Helper to generate stages array for a job at a given current stage
function generateStages(currentStageId, opts = {}) {
  const { blockedStageId, techName = 'Ravi Kumar' } = opts
  const baseDate = new Date('2026-03-18T09:00:00')

  return STAGES.map((stage) => {
    const hoursPerStage = 8 + Math.floor(Math.random() * 16) // 8-24 hours per stage
    const stageStart = new Date(baseDate.getTime() + (stage.id - 1) * hoursPerStage * 3600000)
    const stageEnd = new Date(stageStart.getTime() + hoursPerStage * 3600000)

    if (stage.id < currentStageId) {
      return {
        ...stage,
        status: 'completed',
        startedAt: stageStart.toISOString(),
        completedAt: stageEnd.toISOString(),
        technician: techName,
        formData: {},
        photos: [],
        notes: '',
      }
    }
    if (stage.id === currentStageId) {
      return {
        ...stage,
        status: blockedStageId === stage.id ? 'blocked' : 'in-progress',
        startedAt: stageStart.toISOString(),
        completedAt: null,
        technician: techName,
        formData: {},
        photos: [],
        notes: '',
      }
    }
    return {
      ...stage,
      status: 'pending',
      startedAt: null,
      completedAt: null,
      technician: null,
      formData: {},
      photos: [],
      notes: '',
    }
  })
}

export const mockJobs = [
  // === INTAKE PHASE (2 jobs at early stages) ===
  {
    id: 'WS-2026-1048',
    componentType: 'Hydraulic',
    machineModel: 'CAT 320D',
    serialNumber: 'S3N-00510',
    customerName: 'JSW Steel',
    branchCode: 'BLR',
    currentStage: 1,
    priority: 'normal',
    createdAt: '2026-03-26T08:00:00',
    estimatedCompletion: '2026-04-05',
    assignedTechnician: 'Deepak Singh',
    stages: generateStages(1, { techName: 'Deepak Singh' }),
    parts: [],
    auditLog: [
      { type: 'stage-start', action: 'Job created. Stage started: Gate Entry', user: 'Deepak Singh', role: 'Technician', timestamp: '2026-03-26T08:00:00' },
    ],
    slaStatus: 'on-track',
    tatDays: 0,
    targetTatDays: 10,
    notifications: [],
  },
  {
    id: 'WS-2026-1047',
    componentType: 'Engine',
    machineModel: 'CAT 966H',
    serialNumber: 'S3N-00508',
    customerName: 'Ultratech Cement',
    branchCode: 'CHN',
    currentStage: 2,
    priority: 'high',
    createdAt: '2026-03-24T10:00:00',
    estimatedCompletion: '2026-04-11',
    assignedTechnician: 'Vijay Reddy',
    stages: generateStages(2, { techName: 'Vijay Reddy' }),
    parts: [],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Vijay Reddy', role: 'Technician', timestamp: '2026-03-24T10:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Gate Entry', user: 'Vijay Reddy', role: 'Technician', timestamp: '2026-03-24T14:30:00' },
      { type: 'stage-start', action: 'Stage started: Inspection', user: 'Vijay Reddy', role: 'Technician', timestamp: '2026-03-24T15:00:00' },
    ],
    slaStatus: 'on-track',
    tatDays: 2,
    targetTatDays: 18,
    notifications: [],
  },

  // === ASSESSMENT PHASE (3 jobs at mid-early stages) ===
  {
    id: 'WS-2026-1045',
    componentType: 'Transmission',
    machineModel: 'CAT D6R',
    serialNumber: 'S3N-00499',
    customerName: 'L&T Construction',
    branchCode: 'HYD',
    currentStage: 3,
    priority: 'normal',
    createdAt: '2026-03-20T09:00:00',
    estimatedCompletion: '2026-04-03',
    assignedTechnician: 'Amit Patel',
    stages: generateStages(3, { techName: 'Amit Patel' }),
    parts: [
      { partNo: '3P-1234', name: 'Clutch Pack', qty: 1, status: 'pending', eta: null },
      { partNo: '7T-5678', name: 'Seal Kit', qty: 2, status: 'pending', eta: null },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Amit Patel', role: 'Technician', timestamp: '2026-03-20T09:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Gate Entry', user: 'Amit Patel', role: 'Technician', timestamp: '2026-03-20T12:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Inspection', user: 'Amit Patel', role: 'Technician', timestamp: '2026-03-21T11:00:00' },
      { type: 'stage-start', action: 'Stage started: Dismantling', user: 'Amit Patel', role: 'Technician', timestamp: '2026-03-21T13:00:00' },
    ],
    slaStatus: 'on-track',
    tatDays: 6,
    targetTatDays: 14,
    notifications: [],
  },
  {
    id: 'WS-2026-1044',
    componentType: 'Engine',
    machineModel: 'Komatsu PC200',
    serialNumber: 'S3N-00495',
    customerName: 'Vedanta Ltd',
    branchCode: 'CHN',
    currentStage: 4,
    priority: 'normal',
    createdAt: '2026-03-18T11:00:00',
    estimatedCompletion: '2026-04-05',
    assignedTechnician: 'Ravi Kumar',
    stages: generateStages(4, { techName: 'Ravi Kumar' }),
    parts: [
      { partNo: '2N-3456', name: 'Oil Pump', qty: 1, status: 'ordered', eta: '2026-03-30' },
      { partNo: '9K-7890', name: 'Filter Set', qty: 3, status: 'received', eta: null },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T11:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Gate Entry', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T15:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Inspection', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-19T16:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Dismantling', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-21T10:00:00' },
      { type: 'stage-start', action: 'Stage started: Cleaning', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-21T11:00:00' },
    ],
    slaStatus: 'on-track',
    tatDays: 8,
    targetTatDays: 18,
    notifications: [],
  },

  // === THE HERO JOB — WS-2026-1042 (stage 5, detailed audit log from spec) ===
  {
    id: 'WS-2026-1042',
    componentType: 'Engine',
    machineModel: 'CAT 950GC',
    serialNumber: 'S3N-00482',
    customerName: 'Tata Steel Ltd',
    branchCode: 'CHN',
    currentStage: 5,
    priority: 'high',
    createdAt: '2026-03-18T09:30:00',
    estimatedCompletion: '2026-04-02',
    assignedTechnician: 'Ravi Kumar',
    stages: generateStages(5, { techName: 'Ravi Kumar' }),
    parts: [
      { partNo: '5P-8500', name: 'Cylinder Head', qty: 1, status: 'received', eta: null },
      { partNo: '1W-6541', name: 'Gasket Kit', qty: 2, status: 'ordered', eta: '2026-03-28' },
      { partNo: '8T-4778', name: 'Piston Ring Set', qty: 6, status: 'pending', eta: null },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T09:30:00' },
      { type: 'photo', action: 'Photo added: Front view on arrival', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T09:35:00' },
      { type: 'stage-complete', action: 'Stage completed: Gate Entry', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T10:15:00' },
      { type: 'stage-start', action: 'Stage started: Inspection', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T10:20:00' },
      { type: 'form-submit', action: 'Inspection checklist submitted', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T11:45:00' },
      { type: 'photo', action: 'Photo added: Damage close-up', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T11:50:00' },
      { type: 'field-edit', action: 'Field corrected: Cylinder Head condition Good → Damaged', user: 'Suresh Nair', role: 'Workshop Manager', timestamp: '2026-03-18T14:10:00' },
      { type: 'stage-complete', action: 'Stage completed: Inspection', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-18T15:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Dismantling', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-19T17:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Cleaning', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-20T14:00:00' },
      { type: 'approval', action: 'Estimate approved (₹4,85,000)', user: 'Priya Sharma', role: 'Branch Manager', timestamp: '2026-03-20T16:30:00' },
      { type: 'stage-start', action: 'Stage started: Reusability Check', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-21T09:00:00' },
      { type: 'priority-change', action: 'Priority changed: Normal → High', user: 'Suresh Nair', role: 'Workshop Manager', timestamp: '2026-03-22T15:00:00' },
      { type: 'system', action: 'SLA warning triggered: Parts delay detected', user: 'System', role: 'System', timestamp: '2026-03-22T10:00:00' },
      { type: 'parts', action: 'Parts received: Cylinder Head (1 of 1)', user: 'Amit Patel', role: 'Stores Team', timestamp: '2026-03-24T09:15:00' },
    ],
    slaStatus: 'at-risk',
    tatDays: 8,
    targetTatDays: 18,
    notifications: [
      { type: 'sla-warning', message: 'Parts delay may breach TAT', timestamp: '2026-03-24T14:00:00' },
    ],
  },

  // === PLANNING & PARTS PHASE (2 jobs) ===
  {
    id: 'WS-2026-1040',
    componentType: 'Torque Converter',
    machineModel: 'CAT 950GC',
    serialNumber: 'S3N-00471',
    customerName: 'Tata Steel Ltd',
    branchCode: 'BLR',
    currentStage: 7,
    priority: 'normal',
    createdAt: '2026-03-14T09:00:00',
    estimatedCompletion: '2026-03-30',
    assignedTechnician: 'Deepak Singh',
    stages: generateStages(7, { techName: 'Deepak Singh' }),
    parts: [
      { partNo: '4R-2200', name: 'Stator Assembly', qty: 1, status: 'ordered', eta: '2026-03-29' },
      { partNo: '6T-3300', name: 'Bearing Kit', qty: 2, status: 'received', eta: null },
      { partNo: '2W-1100', name: 'Seal Ring', qty: 4, status: 'received', eta: null },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Deepak Singh', role: 'Technician', timestamp: '2026-03-14T09:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Failure Analysis', user: 'Deepak Singh', role: 'Technician', timestamp: '2026-03-20T16:00:00' },
      { type: 'stage-start', action: 'Stage started: Estimation', user: 'Deepak Singh', role: 'Technician', timestamp: '2026-03-21T09:00:00' },
    ],
    slaStatus: 'on-track',
    tatDays: 12,
    targetTatDays: 12,
    notifications: [],
  },

  // === PARTS-BLOCKED JOB ===
  {
    id: 'WS-2026-1039',
    componentType: 'Hydraulic',
    machineModel: 'CAT 320D',
    serialNumber: 'S3N-00465',
    customerName: 'L&T Construction',
    branchCode: 'CHN',
    currentStage: 9,
    priority: 'high',
    createdAt: '2026-03-10T08:00:00',
    estimatedCompletion: '2026-03-24',
    assignedTechnician: 'Vijay Reddy',
    stages: generateStages(9, { techName: 'Vijay Reddy', blockedStageId: 9 }),
    parts: [
      { partNo: '3H-4400', name: 'Main Control Valve', qty: 1, status: 'delayed', eta: '2026-04-02' },
      { partNo: '5K-5500', name: 'Hydraulic Cylinder Seal', qty: 4, status: 'received', eta: null },
      { partNo: '7M-6600', name: 'Pump Drive Gear', qty: 1, status: 'delayed', eta: '2026-04-01' },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Vijay Reddy', role: 'Technician', timestamp: '2026-03-10T08:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Customer Inspection', user: 'Vijay Reddy', role: 'Technician', timestamp: '2026-03-18T12:00:00' },
      { type: 'stage-start', action: 'Stage started: PO & Parts Order', user: 'Vijay Reddy', role: 'Technician', timestamp: '2026-03-18T14:00:00' },
      { type: 'system', action: 'SLA warning triggered: Parts delay detected', user: 'System', role: 'System', timestamp: '2026-03-22T10:00:00' },
      { type: 'system', action: 'Job blocked: Waiting on delayed parts', user: 'System', role: 'System', timestamp: '2026-03-24T09:00:00' },
    ],
    slaStatus: 'at-risk',
    tatDays: 16,
    targetTatDays: 10,
    notifications: [
      { type: 'parts-delay', message: 'Parts delayed: Main Control Valve, Pump Drive Gear', timestamp: '2026-03-22T10:00:00' },
    ],
  },

  // === SLA BREACHED JOB ===
  {
    id: 'WS-2026-1038',
    componentType: 'Engine',
    machineModel: 'CAT D6R',
    serialNumber: 'S3N-00460',
    customerName: 'Ultratech Cement',
    branchCode: 'HYD',
    currentStage: 10,
    priority: 'critical',
    createdAt: '2026-03-05T09:00:00',
    estimatedCompletion: '2026-03-23',
    assignedTechnician: 'Amit Patel',
    stages: generateStages(10, { techName: 'Amit Patel' }),
    parts: [
      { partNo: '1A-7700', name: 'Crankshaft', qty: 1, status: 'received', eta: null },
      { partNo: '3C-8800', name: 'Turbocharger', qty: 1, status: 'received', eta: null },
      { partNo: '5E-9900', name: 'Injector Set', qty: 6, status: 'received', eta: null },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Amit Patel', role: 'Technician', timestamp: '2026-03-05T09:00:00' },
      { type: 'stage-complete', action: 'Stage completed: PO & Parts Order', user: 'Amit Patel', role: 'Technician', timestamp: '2026-03-18T16:00:00' },
      { type: 'stage-start', action: 'Stage started: Vendor Repair', user: 'Amit Patel', role: 'Technician', timestamp: '2026-03-19T09:00:00' },
      { type: 'system', action: 'SLA Breached: Job exceeded target TAT of 18 days', user: 'System', role: 'System', timestamp: '2026-03-23T09:00:00' },
      { type: 'priority-change', action: 'Priority escalated: High → Critical', user: 'Priya Sharma', role: 'Branch Manager', timestamp: '2026-03-23T10:00:00' },
    ],
    slaStatus: 'breached',
    tatDays: 21,
    targetTatDays: 18,
    notifications: [
      { type: 'sla-breach', message: 'SLA Breached: Exceeded target TAT by 3 days', timestamp: '2026-03-23T09:00:00' },
    ],
  },

  // === EXECUTION PHASE (1 job in late stage) ===
  {
    id: 'WS-2026-1035',
    componentType: 'Transmission',
    machineModel: 'CAT 966H',
    serialNumber: 'S3N-00448',
    customerName: 'JSW Steel',
    branchCode: 'CHN',
    currentStage: 12,
    priority: 'normal',
    createdAt: '2026-03-08T09:00:00',
    estimatedCompletion: '2026-03-28',
    assignedTechnician: 'Ravi Kumar',
    stages: generateStages(12, { techName: 'Ravi Kumar' }),
    parts: [
      { partNo: '8G-1100', name: 'Clutch Disc', qty: 2, status: 'received', eta: null },
      { partNo: '4J-2200', name: 'Output Shaft', qty: 1, status: 'received', eta: null },
      { partNo: '6L-3300', name: 'Synchronizer Ring', qty: 4, status: 'received', eta: null },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-08T09:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Assembly', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-24T17:00:00' },
      { type: 'stage-start', action: 'Stage started: Testing', user: 'Ravi Kumar', role: 'Technician', timestamp: '2026-03-25T09:00:00' },
    ],
    slaStatus: 'on-track',
    tatDays: 18,
    targetTatDays: 14,
    notifications: [],
  },

  // === DELIVERY PHASE (1 job ready for dispatch) ===
  {
    id: 'WS-2026-1032',
    componentType: 'Hydraulic',
    machineModel: 'Komatsu PC200',
    serialNumber: 'S3N-00430',
    customerName: 'Vedanta Ltd',
    branchCode: 'BLR',
    currentStage: 14,
    priority: 'normal',
    createdAt: '2026-03-01T09:00:00',
    estimatedCompletion: '2026-03-26',
    assignedTechnician: 'Deepak Singh',
    stages: generateStages(14, { techName: 'Deepak Singh' }),
    parts: [
      { partNo: '2B-4400', name: 'Hydraulic Pump', qty: 1, status: 'received', eta: null },
      { partNo: '4D-5500', name: 'Control Valve', qty: 1, status: 'received', eta: null },
    ],
    auditLog: [
      { type: 'stage-start', action: 'Stage started: Gate Entry', user: 'Deepak Singh', role: 'Technician', timestamp: '2026-03-01T09:00:00' },
      { type: 'stage-complete', action: 'Stage completed: Painting & PDI', user: 'Deepak Singh', role: 'Technician', timestamp: '2026-03-25T16:00:00' },
      { type: 'stage-start', action: 'Stage started: Dispatch', user: 'Deepak Singh', role: 'Technician', timestamp: '2026-03-26T08:00:00' },
    ],
    slaStatus: 'on-track',
    tatDays: 25,
    targetTatDays: 10,
    notifications: [],
  },
]
