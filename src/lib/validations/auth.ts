import { z } from 'zod'
import { LIMITS } from '@/lib/constants'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid'),
  password: z
    .string()
    .min(1, 'Password wajib diisi'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export const registerSchema = z.object({
  name: z
    .string()
    .min(LIMITS.MIN_NAME_LENGTH, `Nama minimal ${LIMITS.MIN_NAME_LENGTH} karakter`)
    .max(LIMITS.MAX_NAME_LENGTH, `Nama maksimal ${LIMITS.MAX_NAME_LENGTH} karakter`),
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid'),
  phone: z
    .string()
    .min(LIMITS.PHONE_MIN_LENGTH, `No. WhatsApp minimal ${LIMITS.PHONE_MIN_LENGTH} digit`)
    .max(LIMITS.PHONE_MAX_LENGTH, `No. WhatsApp maksimal ${LIMITS.PHONE_MAX_LENGTH} digit`)
    .regex(/^(\+62|62|0)[0-9]+$/, 'Format nomor tidak valid'),
  role: z.enum(['pemilik_klinik', 'praktisi'], {
    required_error: 'Role wajib dipilih',
  }),
  password: z
    .string()
    .min(LIMITS.MIN_PASSWORD_LENGTH, `Password minimal ${LIMITS.MIN_PASSWORD_LENGTH} karakter`)
    .max(LIMITS.MAX_PASSWORD_LENGTH, `Password maksimal ${LIMITS.MAX_PASSWORD_LENGTH} karakter`)
    .regex(/[A-Z]/, 'Password harus mengandung huruf kapital')
    .regex(/[a-z]/, 'Password harus mengandung huruf kecil')
    .regex(/[0-9]/, 'Password harus mengandung angka'),
  confirmPassword: z
    .string()
    .min(1, 'Konfirmasi password wajib diisi'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Password tidak cocok',
  path: ['confirmPassword'],
})

export type RegisterFormValues = z.infer<typeof registerSchema>

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Password saat ini wajib diisi'),
  newPassword: z
    .string()
    .min(LIMITS.MIN_PASSWORD_LENGTH, `Password baru minimal ${LIMITS.MIN_PASSWORD_LENGTH} karakter`)
    .max(LIMITS.MAX_PASSWORD_LENGTH, `Password maksimal ${LIMITS.MAX_PASSWORD_LENGTH} karakter`)
    .regex(/[A-Z]/, 'Password harus mengandung huruf kapital')
    .regex(/[a-z]/, 'Password harus mengandung huruf kecil')
    .regex(/[0-9]/, 'Password harus mengandung angka'),
  confirmNewPassword: z
    .string()
    .min(1, 'Konfirmasi password wajib diisi'),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: 'Password baru tidak cocok',
  path: ['confirmNewPassword'],
}).refine((data) => data.currentPassword !== data.newPassword, {
  message: 'Password baru harus berbeda dengan password saat ini',
  path: ['newPassword'],
})

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>

export const profileSchema = z.object({
  name: z
    .string()
    .min(LIMITS.MIN_NAME_LENGTH, `Nama minimal ${LIMITS.MIN_NAME_LENGTH} karakter`)
    .max(LIMITS.MAX_NAME_LENGTH, `Nama maksimal ${LIMITS.MAX_NAME_LENGTH} karakter`),
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid'),
  phone: z
    .string()
    .min(LIMITS.PHONE_MIN_LENGTH, `No. telepon minimal ${LIMITS.PHONE_MIN_LENGTH} digit`)
    .max(LIMITS.PHONE_MAX_LENGTH, `No. telepon maksimal ${LIMITS.PHONE_MAX_LENGTH} digit`)
    .regex(/^(\+62|62|0)[0-9]+$/, 'Format nomor tidak valid')
    .optional()
    .or(z.literal('')),
})

export type ProfileFormValues = z.infer<typeof profileSchema>
