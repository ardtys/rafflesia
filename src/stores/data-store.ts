import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  Patient,
  Product,
  Transaction,
  Appointment,
  Service,
  Practitioner,
  MedicalRecord,
  Clinic,
  DashboardStats,
} from '@/types'
import {
  mockPatients,
  mockProducts,
  mockTransactions,
  mockAppointments,
  mockServices,
  mockPractitioners,
  mockMedicalRecords,
  mockClinic,
} from '@/data'
import { generateId, generateInvoiceNumber } from '@/lib/utils'

interface DataState {
  // Data
  clinic: Clinic
  patients: Patient[]
  products: Product[]
  transactions: Transaction[]
  appointments: Appointment[]
  services: Service[]
  practitioners: Practitioner[]
  medicalRecords: MedicalRecord[]

  // Patient CRUD
  addPatient: (patient: Omit<Patient, 'id' | 'createdAt' | 'updatedAt' | 'registeredClinics'>) => Patient
  updatePatient: (id: string, data: Partial<Patient>) => void
  deletePatient: (id: string) => void
  getPatientById: (id: string) => Patient | undefined

  // Product CRUD
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'clinicId'>) => Product
  updateProduct: (id: string, data: Partial<Product>) => void
  deleteProduct: (id: string) => void
  getProductById: (id: string) => Product | undefined
  updateStock: (id: string, quantity: number, type: 'add' | 'subtract') => void

  // Transaction CRUD
  addTransaction: (transaction: Omit<Transaction, 'id' | 'invoiceNumber' | 'createdAt' | 'updatedAt' | 'clinicId'>) => Transaction
  updateTransaction: (id: string, data: Partial<Transaction>) => void
  getTransactionById: (id: string) => Transaction | undefined

  // Appointment CRUD
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt' | 'clinicId'>) => Appointment
  updateAppointment: (id: string, data: Partial<Appointment>) => void
  cancelAppointment: (id: string) => void
  completeAppointment: (id: string) => void
  getAppointmentById: (id: string) => Appointment | undefined

  // Service CRUD
  addService: (service: Omit<Service, 'id' | 'createdAt' | 'updatedAt' | 'clinicId'>) => Service
  updateService: (id: string, data: Partial<Service>) => void
  deleteService: (id: string) => void
  getServiceById: (id: string) => Service | undefined

  // Practitioner CRUD
  addPractitioner: (practitioner: Omit<Practitioner, 'id' | 'createdAt' | 'updatedAt' | 'clinicIds' | 'userId'>) => Practitioner
  updatePractitioner: (id: string, data: Partial<Practitioner>) => void
  deletePractitioner: (id: string) => void
  getPractitionerById: (id: string) => Practitioner | undefined

  // Medical Record CRUD
  addMedicalRecord: (record: Omit<MedicalRecord, 'id' | 'createdAt' | 'updatedAt' | 'clinicId'>) => MedicalRecord
  updateMedicalRecord: (id: string, data: Partial<MedicalRecord>) => void
  getMedicalRecordById: (id: string) => MedicalRecord | undefined
  getMedicalRecordsByPatient: (patientId: string) => MedicalRecord[]

  // Clinic
  updateClinic: (data: Partial<Clinic>) => void

  // Stats
  getStats: () => DashboardStats

  // Reset
  resetData: () => void
}

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      // Initial Data
      clinic: mockClinic,
      patients: mockPatients,
      products: mockProducts,
      transactions: mockTransactions,
      appointments: mockAppointments,
      services: mockServices,
      practitioners: mockPractitioners,
      medicalRecords: mockMedicalRecords,

      // Patient CRUD
      addPatient: (patientData) => {
        const newPatient: Patient = {
          ...patientData,
          id: generateId('pat'),
          registeredClinics: [get().clinic.id],
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          patients: [...state.patients, newPatient],
        }))
        return newPatient
      },

      updatePatient: (id, data) => {
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === id ? { ...p, ...data, updatedAt: new Date() } : p
          ),
        }))
      },

      deletePatient: (id) => {
        set((state) => ({
          patients: state.patients.filter((p) => p.id !== id),
        }))
      },

      getPatientById: (id) => {
        return get().patients.find((p) => p.id === id)
      },

      // Product CRUD
      addProduct: (productData) => {
        const newProduct: Product = {
          ...productData,
          id: generateId('prd'),
          clinicId: get().clinic.id,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          products: [...state.products, newProduct],
        }))
        return newProduct
      },

      updateProduct: (id, data) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...data, updatedAt: new Date() } : p
          ),
        }))
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }))
      },

      getProductById: (id) => {
        return get().products.find((p) => p.id === id)
      },

      updateStock: (id, quantity, type) => {
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id === id) {
              const newStock = type === 'add' ? p.stock + quantity : p.stock - quantity
              return { ...p, stock: Math.max(0, newStock), updatedAt: new Date() }
            }
            return p
          }),
        }))
      },

      // Transaction CRUD
      addTransaction: (transactionData) => {
        const newTransaction: Transaction = {
          ...transactionData,
          id: generateId('trx'),
          invoiceNumber: generateInvoiceNumber(),
          clinicId: get().clinic.id,
          createdAt: new Date(),
          updatedAt: new Date(),
        }

        // Update stock for product items
        transactionData.items.forEach((item) => {
          if (item.type === 'product') {
            get().updateStock(item.itemId, item.quantity, 'subtract')
          }
        })

        set((state) => ({
          transactions: [...state.transactions, newTransaction],
        }))
        return newTransaction
      },

      updateTransaction: (id, data) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...data, updatedAt: new Date() } : t
          ),
        }))
      },

      getTransactionById: (id) => {
        return get().transactions.find((t) => t.id === id)
      },

      // Appointment CRUD
      addAppointment: (appointmentData) => {
        const newAppointment: Appointment = {
          ...appointmentData,
          id: generateId('apt'),
          clinicId: get().clinic.id,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          appointments: [...state.appointments, newAppointment],
        }))
        return newAppointment
      },

      updateAppointment: (id, data) => {
        set((state) => ({
          appointments: state.appointments.map((a) =>
            a.id === id ? { ...a, ...data, updatedAt: new Date() } : a
          ),
        }))
      },

      cancelAppointment: (id) => {
        set((state) => ({
          appointments: state.appointments.map((a) =>
            a.id === id ? { ...a, status: 'dibatalkan', updatedAt: new Date() } : a
          ),
        }))
      },

      completeAppointment: (id) => {
        set((state) => ({
          appointments: state.appointments.map((a) =>
            a.id === id ? { ...a, status: 'selesai', updatedAt: new Date() } : a
          ),
        }))
      },

      getAppointmentById: (id) => {
        return get().appointments.find((a) => a.id === id)
      },

      // Service CRUD
      addService: (serviceData) => {
        const newService: Service = {
          ...serviceData,
          id: generateId('srv'),
          clinicId: get().clinic.id,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          services: [...state.services, newService],
        }))
        return newService
      },

      updateService: (id, data) => {
        set((state) => ({
          services: state.services.map((s) =>
            s.id === id ? { ...s, ...data, updatedAt: new Date() } : s
          ),
        }))
      },

      deleteService: (id) => {
        set((state) => ({
          services: state.services.filter((s) => s.id !== id),
        }))
      },

      getServiceById: (id) => {
        return get().services.find((s) => s.id === id)
      },

      // Practitioner CRUD
      addPractitioner: (practitionerData) => {
        const newPractitioner: Practitioner = {
          ...practitionerData,
          id: generateId('prc'),
          userId: generateId('usr'),
          clinicIds: [get().clinic.id],
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          practitioners: [...state.practitioners, newPractitioner],
        }))
        return newPractitioner
      },

      updatePractitioner: (id, data) => {
        set((state) => ({
          practitioners: state.practitioners.map((p) =>
            p.id === id ? { ...p, ...data, updatedAt: new Date() } : p
          ),
        }))
      },

      deletePractitioner: (id) => {
        set((state) => ({
          practitioners: state.practitioners.filter((p) => p.id !== id),
        }))
      },

      getPractitionerById: (id) => {
        return get().practitioners.find((p) => p.id === id)
      },

      // Medical Record CRUD
      addMedicalRecord: (recordData) => {
        const newRecord: MedicalRecord = {
          ...recordData,
          id: generateId('rec'),
          clinicId: get().clinic.id,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          medicalRecords: [...state.medicalRecords, newRecord],
        }))
        return newRecord
      },

      updateMedicalRecord: (id, data) => {
        set((state) => ({
          medicalRecords: state.medicalRecords.map((r) =>
            r.id === id ? { ...r, ...data, updatedAt: new Date() } : r
          ),
        }))
      },

      getMedicalRecordById: (id) => {
        return get().medicalRecords.find((r) => r.id === id)
      },

      getMedicalRecordsByPatient: (patientId) => {
        return get().medicalRecords.filter((r) => r.patientId === patientId)
      },

      // Clinic
      updateClinic: (data) => {
        set((state) => ({
          clinic: { ...state.clinic, ...data, updatedAt: new Date() },
        }))
      },

      // Stats
      getStats: () => {
        const state = get()
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const todayAppointments = state.appointments.filter((a) => {
          const appointmentDate = new Date(a.date)
          appointmentDate.setHours(0, 0, 0, 0)
          return appointmentDate.getTime() === today.getTime() && a.status === 'terjadwal'
        })

        const completedAppointments = state.appointments.filter(
          (a) => a.status === 'selesai'
        )

        const cancelledAppointments = state.appointments.filter(
          (a) => a.status === 'dibatalkan'
        )

        const lowStockItems = state.products.filter(
          (p) => p.stock <= p.minStock && p.isActive
        )

        const pendingPayments = state.transactions.filter(
          (t) => t.paymentStatus === 'belum_bayar'
        )

        // Calculate monthly revenue
        const currentMonth = new Date().getMonth()
        const currentYear = new Date().getFullYear()
        const monthlyRevenue = state.transactions
          .filter((t) => {
            const txDate = new Date(t.createdAt)
            return (
              txDate.getMonth() === currentMonth &&
              txDate.getFullYear() === currentYear &&
              t.paymentStatus === 'lunas'
            )
          })
          .reduce((sum, t) => sum + t.total, 0)

        return {
          totalPatients: state.patients.length,
          todayAppointments: todayAppointments.length,
          monthlyRevenue,
          lowStockItems: lowStockItems.length,
          pendingPayments: pendingPayments.length,
          completedAppointments: completedAppointments.length,
          cancelledAppointments: cancelledAppointments.length,
        }
      },

      // Reset
      resetData: () => {
        set({
          clinic: mockClinic,
          patients: mockPatients,
          products: mockProducts,
          transactions: mockTransactions,
          appointments: mockAppointments,
          services: mockServices,
          practitioners: mockPractitioners,
          medicalRecords: mockMedicalRecords,
        })
      },
    }),
    {
      name: 'klinify-data',
      partialize: (state) => ({
        clinic: state.clinic,
        patients: state.patients,
        products: state.products,
        transactions: state.transactions,
        appointments: state.appointments,
        services: state.services,
        practitioners: state.practitioners,
        medicalRecords: state.medicalRecords,
      }),
    }
  )
)
