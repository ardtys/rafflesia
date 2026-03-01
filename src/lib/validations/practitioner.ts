import { z } from 'zod'
import { LIMITS } from '@/lib/constants'

export const practitionerScheduleSchema = z.object({
  day: z.enum(['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu']),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, 'Format waktu tidak valid'),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, 'Format waktu tidak valid'),
  maxPatients: z.number().min(1).max(LIMITS.MAX_PATIENTS_PER_DAY).optional(),
})

export const practitionerSchema = z.object({
  name: z
    .string()
    .min(LIMITS.MIN_NAME_LENGTH, `Nama minimal ${LIMITS.MIN_NAME_LENGTH} karakter`)
    .max(LIMITS.MAX_NAME_LENGTH, `Nama maksimal ${LIMITS.MAX_NAME_LENGTH} karakter`),
  email: z
    .string()
    .email('Format email tidak valid')
    .optional()
    .or(z.literal('')),
  phone: z
    .string()
    .min(LIMITS.PHONE_MIN_LENGTH, `No. telepon minimal ${LIMITS.PHONE_MIN_LENGTH} digit`)
    .max(LIMITS.PHONE_MAX_LENGTH, `No. telepon maksimal ${LIMITS.PHONE_MAX_LENGTH} digit`)
    .regex(/^(\+62|62|0)[0-9]+$/, 'Format nomor telepon tidak valid'),
  specializations: z
    .array(z.string())
    .min(1, 'Minimal pilih 1 spesialisasi'),
  licenseNumber: z
    .string()
    .min(5, 'No. lisensi minimal 5 karakter')
    .optional()
    .or(z.literal('')),
  schedule: z.array(practitionerScheduleSchema).optional().default([]),
  isActive: z.boolean().default(true),
})

export type PractitionerFormValues = z.infer<typeof practitionerSchema>

export const practitionerSearchSchema = z.object({
  search: z.string().optional(),
  specialization: z.string().optional(),
  isActive: z.boolean().optional(),
})

export type PractitionerSearchValues = z.infer<typeof practitionerSearchSchema>
