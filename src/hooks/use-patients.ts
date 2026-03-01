import { useMemo } from 'react'
import { useDataStore } from '@/stores/data-store'
import { Patient, PatientFilter } from '@/types'

export function usePatients(filter?: PatientFilter) {
  const patients = useDataStore((state) => state.patients)
  const addPatient = useDataStore((state) => state.addPatient)
  const updatePatient = useDataStore((state) => state.updatePatient)
  const deletePatient = useDataStore((state) => state.deletePatient)
  const getPatientById = useDataStore((state) => state.getPatientById)

  const filteredPatients = useMemo(() => {
    let result = [...patients]

    if (filter?.search) {
      const searchLower = filter.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.nik.includes(filter.search!) ||
          p.phone.includes(filter.search!)
      )
    }

    if (filter?.gender) {
      result = result.filter((p) => p.gender === filter.gender)
    }

    if (filter?.bloodType) {
      result = result.filter((p) => p.bloodType === filter.bloodType)
    }

    // Sort by newest first
    result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return result
  }, [patients, filter])

  return {
    patients: filteredPatients,
    allPatients: patients,
    total: patients.length,
    addPatient,
    updatePatient,
    deletePatient,
    getPatientById,
  }
}

export function usePatient(id: string) {
  const getPatientById = useDataStore((state) => state.getPatientById)
  const updatePatient = useDataStore((state) => state.updatePatient)
  const deletePatient = useDataStore((state) => state.deletePatient)
  const medicalRecords = useDataStore((state) => state.medicalRecords)
  const appointments = useDataStore((state) => state.appointments)
  const transactions = useDataStore((state) => state.transactions)

  const patient = getPatientById(id)

  const patientMedicalRecords = useMemo(() => {
    return medicalRecords
      .filter((r) => r.patientId === id)
      .sort((a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime())
  }, [medicalRecords, id])

  const patientAppointments = useMemo(() => {
    return appointments
      .filter((a) => a.patientId === id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [appointments, id])

  const patientTransactions = useMemo(() => {
    return transactions
      .filter((t) => t.patientId === id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [transactions, id])

  return {
    patient,
    medicalRecords: patientMedicalRecords,
    appointments: patientAppointments,
    transactions: patientTransactions,
    updatePatient: (data: Partial<Patient>) => updatePatient(id, data),
    deletePatient: () => deletePatient(id),
  }
}
