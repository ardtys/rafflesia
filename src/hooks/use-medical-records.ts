import { useMemo } from 'react'
import { useDataStore } from '@/stores/data-store'
import { MedicalRecord, ServiceType } from '@/types'

export function useMedicalRecords(patientId?: string) {
  const medicalRecords = useDataStore((state) => state.medicalRecords)
  const addMedicalRecord = useDataStore((state) => state.addMedicalRecord)
  const updateMedicalRecord = useDataStore((state) => state.updateMedicalRecord)
  const getMedicalRecordById = useDataStore((state) => state.getMedicalRecordById)
  const getMedicalRecordsByPatient = useDataStore((state) => state.getMedicalRecordsByPatient)

  const records = useMemo(() => {
    let result = patientId
      ? getMedicalRecordsByPatient(patientId)
      : [...medicalRecords]

    // Sort by visit date (newest first)
    result.sort((a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime())

    return result
  }, [medicalRecords, patientId, getMedicalRecordsByPatient])

  const countByServiceType = useMemo(() => {
    const counts: Record<ServiceType, number> = {
      klinik_umum: 0,
      pijat_bekam: 0,
      brc_terapi: 0,
      konsultasi_gizi: 0,
    }

    records.forEach((r) => {
      counts[r.serviceType]++
    })

    return counts
  }, [records])

  const getRecordsByDateRange = (startDate: Date, endDate: Date) => {
    return records.filter((r) => {
      const visitDate = new Date(r.visitDate)
      return visitDate >= startDate && visitDate <= endDate
    })
  }

  return {
    records,
    allRecords: medicalRecords,
    total: records.length,
    countByServiceType,
    addMedicalRecord,
    updateMedicalRecord,
    getMedicalRecordById,
    getMedicalRecordsByPatient,
    getRecordsByDateRange,
  }
}

export function useMedicalRecord(id: string) {
  const getMedicalRecordById = useDataStore((state) => state.getMedicalRecordById)
  const updateMedicalRecord = useDataStore((state) => state.updateMedicalRecord)
  const patients = useDataStore((state) => state.patients)
  const practitioners = useDataStore((state) => state.practitioners)

  const record = getMedicalRecordById(id)

  const patient = useMemo(() => {
    if (!record) return undefined
    return patients.find((p) => p.id === record.patientId)
  }, [patients, record])

  const practitioner = useMemo(() => {
    if (!record) return undefined
    return practitioners.find((p) => p.id === record.practitionerId)
  }, [practitioners, record])

  return {
    record,
    patient,
    practitioner,
    updateMedicalRecord: (data: Partial<MedicalRecord>) => updateMedicalRecord(id, data),
  }
}
