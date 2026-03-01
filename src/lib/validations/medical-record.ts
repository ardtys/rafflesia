import { z } from 'zod'

export const symptomSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Nama gejala wajib diisi'),
  severity: z.enum(['ringan', 'sedang', 'berat']).optional(),
})

export const prescriptionSchema = z.object({
  id: z.string(),
  medicineId: z.string(),
  medicineName: z.string().min(1, 'Nama obat wajib diisi'),
  dosage: z.string().min(1, 'Dosis wajib diisi'),
  frequency: z.string().min(1, 'Frekuensi wajib diisi'),
  duration: z.string().min(1, 'Durasi wajib diisi'),
  notes: z.string().optional(),
})

export const procedureSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Nama prosedur wajib diisi'),
  description: z.string().optional(),
  notes: z.string().optional(),
})

export const medicalRecordSchema = z.object({
  patientId: z.string({
    required_error: 'Pasien wajib dipilih',
  }).min(1, 'Pasien wajib dipilih'),
  practitionerId: z.string({
    required_error: 'Praktisi wajib dipilih',
  }).min(1, 'Praktisi wajib dipilih'),
  serviceType: z.enum(['klinik_umum', 'pijat_bekam', 'brc_terapi', 'konsultasi_gizi'], {
    required_error: 'Tipe layanan wajib dipilih',
  }),
  visitDate: z.coerce.date({
    required_error: 'Tanggal kunjungan wajib diisi',
  }),
  symptoms: z.array(symptomSchema).min(1, 'Minimal 1 gejala harus diisi'),
  diagnosis: z
    .string()
    .min(10, 'Diagnosis minimal 10 karakter')
    .max(1000, 'Diagnosis maksimal 1000 karakter'),
  prescriptions: z.array(prescriptionSchema).default([]),
  procedures: z.array(procedureSchema).default([]),
  recommendations: z
    .string()
    .min(10, 'Rekomendasi minimal 10 karakter')
    .max(1000, 'Rekomendasi maksimal 1000 karakter'),
  followUpDate: z.coerce.date().optional(),
  notes: z.string().max(1000, 'Catatan maksimal 1000 karakter').optional(),
})

export type MedicalRecordFormValues = z.infer<typeof medicalRecordSchema>

export const quickNoteSchema = z.object({
  notes: z
    .string()
    .min(1, 'Catatan wajib diisi')
    .max(500, 'Catatan maksimal 500 karakter'),
})

export type QuickNoteFormValues = z.infer<typeof quickNoteSchema>
