export const STAGES = [
  { id: 1,  name: 'Gate Entry',          icon: 'Truck' },
  { id: 2,  name: 'Inspection',          icon: 'Search' },
  { id: 3,  name: 'Dismantling',         icon: 'Wrench' },
  { id: 4,  name: 'Cleaning',            icon: 'Droplets' },
  { id: 5,  name: 'Reusability Check',   icon: 'CheckCircle' },
  { id: 6,  name: 'Failure Analysis',    icon: 'AlertTriangle' },
  { id: 7,  name: 'Estimation',          icon: 'FileText' },
  { id: 8,  name: 'Customer Inspection', icon: 'Users' },
  { id: 9,  name: 'PO & Parts Order',    icon: 'ShoppingCart' },
  { id: 10, name: 'Vendor Repair',       icon: 'ExternalLink' },
  { id: 11, name: 'Assembly',            icon: 'Cog' },
  { id: 12, name: 'Testing',             icon: 'Activity' },
  { id: 13, name: 'Painting & PDI',      icon: 'Paintbrush' },
  { id: 14, name: 'Dispatch',            icon: 'PackageCheck' },
]

export const PHASES = [
  { name: 'Intake',           stageIds: [1, 2] },
  { name: 'Assessment',       stageIds: [3, 4, 5, 6] },
  { name: 'Planning & Parts', stageIds: [7, 8, 9, 10] },
  { name: 'Execution',        stageIds: [11, 12, 13] },
  { name: 'Delivery',         stageIds: [14] },
]

export const COMPONENT_TYPES = ['Engine', 'Transmission', 'Hydraulic', 'Torque Converter']

export const MACHINE_MODELS = ['CAT 950GC', 'CAT 320D', 'CAT D6R', 'CAT 966H', 'Komatsu PC200']

export const CUSTOMERS = [
  'Tata Steel Ltd',
  'JSW Steel',
  'Ultratech Cement',
  'L&T Construction',
  'Vedanta Ltd',
]

export const BRANCHES = [
  { code: 'CHN', name: 'Chennai' },
  { code: 'BLR', name: 'Bengaluru' },
  { code: 'HYD', name: 'Hyderabad' },
]

export const TAT_BY_TYPE = {
  Engine: 18,
  Transmission: 14,
  Hydraulic: 10,
  'Torque Converter': 12,
}

export const TECHNICIANS = [
  'Ravi Kumar',
  'Suresh Nair',
  'Amit Patel',
  'Deepak Singh',
  'Vijay Reddy',
]

export const SUPERVISORS = [
  'Suresh Nair',
  'Priya Sharma',
  'Rajesh Menon',
]
