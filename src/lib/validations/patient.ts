import { z } from 'zod'
import { LIMITS } from '@/lib/constants'

export const emergencyContactSchema = z.object({
  name: z.string().min(1, 'Nama kontak darurat wajib diisi').optional().or(z.literal('')),
  phone: z.string().min(1, 'No. telepon kontak darurat wajib diisi').optional().or(z.literal('')),
  relation: z.string().min(1, 'Hubungan wajib diisi').optional().or(z.literal('')),
})

export const patientSchema = z.object({
  nik: z
    .string()
    .length(LIMITS.NIK_LENGTH, `NIK harus ${LIMITS.NIK_LENGTH} digit`)
    .regex(/^\d+$/, 'NIK harus berupa angka'),
  name: z
    .string()
    .min(LIMITS.MIN_NAME_LENGTH, `Nama minimal ${LIMITS.MIN_NAME_LENGTH} karakter`)
    .max(LIMITS.MAX_NAME_LENGTH, `Nama maksimal ${LIMITS.MAX_NAME_LENGTH} karakter`),
  birthDate: z.coerce.date({
    required_error: 'Tanggal lahir wajib diisi',
    invalid_type_error: 'Format tanggal tidak valid',
  }),
  gender: z.enum(['L', 'P'], {
    required_error: 'Jenis kelamin wajib dipilih',
  }),
  phone: z
    .string()
    .min(LIMITS.PHONE_MIN_LENGTH, `No. telepon minimal ${LIMITS.PHONE_MIN_LENGTH} digit`)
    .max(LIMITS.PHONE_MAX_LENGTH, `No. telepon maksimal ${LIMITS.PHONE_MAX_LENGTH} digit`)
    .regex(/^(\+62|62|0)[0-9]+$/, 'Format nomor telepon tidak valid'),
  address: z
    .string()
    .min(10, 'Alamat minimal 10 karakter')
    .max(500, 'Alamat maksimal 500 karakter'),
  bloodType: z.enum(['A', 'B', 'AB', 'O']).optional(),
  allergies: z.array(z.string()).default([]),
  emergencyContactName: z.string().optional().or(z.literal('')),
  emergencyContactPhone: z.string().optional().or(z.literal('')),
  emergencyContactRelation: z.string().optional().or(z.literal('')),
  consentSharing: z.boolean().default(false),
})

export type PatientFormValues = z.infer<typeof patientSchema>

export const patientSearchSchema = z.object({
  search: z.string().optional(),
  gender: z.enum(['L', 'P']).optional(),
  bloodType: z.enum(['A', 'B', 'AB', 'O']).optional(),
})

export type PatientSearchValues = z.infer<typeof patientSearchSchema>
