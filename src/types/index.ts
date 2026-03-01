// User & Auth Types
export type UserRole = 'admin' | 'pemilik_klinik' | 'praktisi'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  phone?: string
  avatar?: string
  clinicId?: string
  createdAt: Date
  updatedAt: Date
}

// Clinic Types
export type ServiceType = 'klinik_umum' | 'pijat_bekam' | 'brc_terapi' | 'konsultasi_gizi'
export type DayOfWeek = 'senin' | 'selasa' | 'rabu' | 'kamis' | 'jumat' | 'sabtu' | 'minggu'

export interface ClinicSchedule {
  day: DayOfWeek
  openTime: string
  closeTime: string
  isOpen: boolean
}

export interface Clinic {
  id: string
  name: string
  address: string
  phone: string
  email?: string
  ownerId: string
  services: ServiceType[]
  schedule: ClinicSchedule[]
  logo?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// Patient Types
export interface EmergencyContact {
  name: string
  phone: string
  relation: string
}

export interface Patient {
  id: string
  nik: string
  name: string
  birthDate: Date
  gender: 'L' | 'P'
  phone: string
  address: string
  bloodType?: 'A' | 'B' | 'AB' | 'O'
  allergies: string[]
  emergencyContact?: EmergencyContact
  consentSharing: boolean
  registeredClinics: string[]
  createdAt: Date
  updatedAt: Date
}

// Medical Record Types
export type SeverityLevel = 'ringan' | 'sedang' | 'berat'

export interface Symptom {
  id: string
  name: string
  severity?: SeverityLevel
}

export interface Prescription {
  id: string
  medicineId: string
  medicineName: string
  dosage: string
  frequency: string
  duration: string
  notes?: string
}

export interface Procedure {
  id: string
  name: string
  description?: string
  notes?: string
}

export interface MedicalRecord {
  id: string
  patientId: string
  clinicId: string
  practitionerId: string
  serviceType: ServiceType
  visitDate: Date
  symptoms: Symptom[]
  diagnosis: string
  prescriptions: Prescription[]
  procedures: Procedure[]
  recommendations: string
  followUpDate?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Inventory Types
export type ProductCategory = 'obat' | 'herbal' | 'alat_kesehatan' | 'lainnya'

export interface Product {
  id: string
  clinicId: string
  name: string
  description?: string
  category: ProductCategory
  sku?: string
  price: number
  costPrice?: number
  stock: number
  minStock: number
  unit: string
  image?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// Service Types
export interface Service {
  id: string
  clinicId: string
  name: string
  description?: string
  serviceType: ServiceType
  duration: number
  price: number
  practitionerIds: string[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// Practitioner Types
export interface PractitionerSchedule {
  clinicId: string
  day: DayOfWeek
  startTime: string
  endTime: string
  maxPatients?: number
}

export interface Practitioner {
  id: string
  userId: string
  clinicIds: string[]
  name: string
  specializations: string[]
  licenseNumber?: string
  phone: string
  email?: string
  avatar?: string
  schedule: PractitionerSchedule[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

// Transaction Types
export type PaymentMethod = 'tunai' | 'transfer' | 'qris' | 'kartu'
export type PaymentStatus = 'belum_bayar' | 'lunas' | 'sebagian'

export interface TransactionItem {
  id: string
  type: 'product' | 'service'
  itemId: string
  name: string
  quantity: number
  price: number
  subtotal: number
}

export interface Transaction {
  id: string
  invoiceNumber: string
  clinicId: string
  patientId?: string
  patientName?: string
  practitionerId?: string
  items: TransactionItem[]
  subtotal: number
  discount?: number
  tax?: number
  total: number
  paidAmount?: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Appointment Types
export type AppointmentStatus = 'terjadwal' | 'selesai' | 'dibatalkan' | 'tidak_hadir'

export interface Appointment {
  id: string
  clinicId: string
  patientId: string
  patientName: string
  practitionerId: string
  practitionerName: string
  serviceId: string
  serviceName: string
  date: Date
  startTime: string
  endTime: string
  status: AppointmentStatus
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// Dashboard Types
export interface DashboardStats {
  totalPatients: number
  todayAppointments: number
  monthlyRevenue: number
  lowStockItems: number
  pendingPayments: number
  completedAppointments: number
  cancelledAppointments: number
}

// Navigation Types
export interface NavItem {
  title: string
  href: string
  icon: string
  badge?: number
  children?: NavItem[]
}

// Component Props Types
export interface AppointmentCardProps {
  id?: string
  patientName: string
  serviceName: string
  date: string
  time: string
  status: AppointmentStatus
  practitionerName?: string
  onClick?: () => void
  className?: string
}

export interface PatientCardProps {
  id: string
  name: string
  nik: string
  phone: string
  gender: 'L' | 'P'
  birthDate: string
  lastVisit?: string
  onClick?: () => void
  className?: string
}

export interface ProductCardProps {
  id: string
  name: string
  category: ProductCategory
  price: number
  stock: number
  minStock: number
  unit: string
  image?: string
  onClick?: () => void
  className?: string
}

export interface TransactionCardProps {
  id: string
  invoiceNumber: string
  patientName?: string
  total: number
  status: PaymentStatus
  paymentMethod: PaymentMethod
  date: string
  onClick?: () => void
  className?: string
}

export interface PractitionerCardProps {
  id: string
  name: string
  specializations: string[]
  phone: string
  email?: string
  avatar?: string
  isActive: boolean
  onClick?: () => void
  className?: string
}

export interface ServiceCardProps {
  id: string
  name: string
  description?: string
  serviceType: ServiceType
  duration: number
  price: number
  isActive: boolean
  onClick?: () => void
  className?: string
}

// Form Data Types (for React Hook Form)
export interface PatientFormData {
  nik: string
  name: string
  birthDate: Date
  gender: 'L' | 'P'
  phone: string
  address: string
  bloodType?: 'A' | 'B' | 'AB' | 'O'
  allergies: string[]
  emergencyContactName?: string
  emergencyContactPhone?: string
  emergencyContactRelation?: string
  consentSharing: boolean
}

export interface AppointmentFormData {
  patientId: string
  practitionerId: string
  serviceId: string
  date: Date
  startTime: string
  notes?: string
}

export interface PractitionerFormData {
  name: string
  email: string
  phone: string
  specializations: string[]
  licenseNumber?: string
}

export interface ProductFormData {
  name: string
  description?: string
  category: ProductCategory
  sku?: string
  price: number
  costPrice?: number
  stock: number
  minStock: number
  unit: string
}

export interface ServiceFormData {
  name: string
  description?: string
  serviceType: ServiceType
  duration: number
  price: number
  practitionerIds: string[]
}

export interface MedicalRecordFormData {
  patientId: string
  serviceType: ServiceType
  symptoms: Symptom[]
  diagnosis: string
  prescriptions: Prescription[]
  procedures: Procedure[]
  recommendations: string
  followUpDate?: Date
  notes?: string
}

export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  name: string
  email: string
  phone: string
  role: 'pemilik_klinik' | 'praktisi'
  password: string
  confirmPassword: string
}

// API Response Types
export type ApiResponse<T> =
  | { status: 'success'; data: T; message?: string }
  | { status: 'error'; error: string; code?: number }

// Pagination Types
export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Filter Types
export interface PatientFilter {
  search?: string
  gender?: 'L' | 'P'
  bloodType?: 'A' | 'B' | 'AB' | 'O'
}

export interface AppointmentFilter {
  status?: AppointmentStatus
  practitionerId?: string
  serviceId?: string
  dateFrom?: Date
  dateTo?: Date
}

export interface TransactionFilter {
  status?: PaymentStatus
  paymentMethod?: PaymentMethod
  dateFrom?: Date
  dateTo?: Date
}

export interface ProductFilter {
  category?: ProductCategory
  search?: string
  lowStock?: boolean
}
