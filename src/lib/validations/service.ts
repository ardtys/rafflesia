import { z } from 'zod'
import { LIMITS } from '@/lib/constants'

export const serviceSchema = z.object({
  name: z
    .string()
    .min(LIMITS.MIN_NAME_LENGTH, `Nama layanan minimal ${LIMITS.MIN_NAME_LENGTH} karakter`)
    .max(LIMITS.MAX_NAME_LENGTH, `Nama layanan maksimal ${LIMITS.MAX_NAME_LENGTH} karakter`),
  description: z
    .string()
    .max(500, 'Deskripsi maksimal 500 karakter')
    .optional()
    .or(z.literal('')),
  serviceType: z.enum(['klinik_umum', 'pijat_bekam', 'brc_terapi', 'konsultasi_gizi'], {
    required_error: 'Tipe layanan wajib dipilih',
  }),
  duration: z
    .number({
      required_error: 'Durasi wajib diisi',
      invalid_type_error: 'Durasi harus berupa angka',
    })
    .min(LIMITS.MIN_DURATION, `Durasi minimal ${LIMITS.MIN_DURATION} menit`)
    .max(LIMITS.MAX_DURATION, `Durasi maksimal ${LIMITS.MAX_DURATION} menit`),
  price: z
    .number({
      required_error: 'Harga wajib diisi',
      invalid_type_error: 'Harga harus berupa angka',
    })
    .min(LIMITS.MIN_PRICE, 'Harga tidak boleh negatif')
    .max(LIMITS.MAX_PRICE, 'Harga terlalu besar'),
  practitionerIds: z
    .array(z.string())
    .min(1, 'Minimal pilih 1 praktisi'),
  isActive: z.boolean().default(true),
})

export type ServiceFormValues = z.infer<typeof serviceSchema>

export const serviceSearchSchema = z.object({
  search: z.string().optional(),
  type: z.enum(['klinik_umum', 'pijat_bekam', 'brc_terapi', 'konsultasi_gizi']).optional(),
})

export type ServiceSearchValues = z.infer<typeof serviceSearchSchema>
