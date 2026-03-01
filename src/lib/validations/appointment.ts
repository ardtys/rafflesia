import { z } from 'zod'

export const appointmentSchema = z.object({
  patientId: z.string({
    required_error: 'Pasien wajib dipilih',
  }).min(1, 'Pasien wajib dipilih'),
  practitionerId: z.string({
    required_error: 'Praktisi wajib dipilih',
  }).min(1, 'Praktisi wajib dipilih'),
  serviceId: z.string({
    required_error: 'Layanan wajib dipilih',
  }).min(1, 'Layanan wajib dipilih'),
  date: z.coerce.date({
    required_error: 'Tanggal wajib dipilih',
    invalid_type_error: 'Format tanggal tidak valid',
  }).refine((date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date >= today
  }, 'Tanggal tidak boleh di masa lalu'),
  startTime: z
    .string({
      required_error: 'Waktu mulai wajib diisi',
    })
    .regex(/^\d{2}:\d{2}$/, 'Format waktu tidak valid (HH:mm)'),
  notes: z.string().max(500, 'Catatan maksimal 500 karakter').optional(),
})

export type AppointmentFormValues = z.infer<typeof appointmentSchema>

export const appointmentFilterSchema = z.object({
  status: z.enum(['terjadwal', 'selesai', 'dibatalkan', 'tidak_hadir']).optional(),
  practitionerId: z.string().optional(),
  serviceId: z.string().optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
})

export type AppointmentFilterValues = z.infer<typeof appointmentFilterSchema>

export const rescheduleSchema = z.object({
  date: z.coerce.date({
    required_error: 'Tanggal baru wajib dipilih',
  }).refine((date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date >= today
  }, 'Tanggal tidak boleh di masa lalu'),
  startTime: z
    .string({
      required_error: 'Waktu baru wajib diisi',
    })
    .regex(/^\d{2}:\d{2}$/, 'Format waktu tidak valid (HH:mm)'),
  reason: z.string().min(1, 'Alasan reschedule wajib diisi').max(200),
})

export type RescheduleFormValues = z.infer<typeof rescheduleSchema>
