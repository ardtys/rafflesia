import { z } from 'zod'
import { LIMITS } from '@/lib/constants'

export const productSchema = z.object({
  name: z
    .string()
    .min(LIMITS.MIN_NAME_LENGTH, `Nama produk minimal ${LIMITS.MIN_NAME_LENGTH} karakter`)
    .max(LIMITS.MAX_NAME_LENGTH, `Nama produk maksimal ${LIMITS.MAX_NAME_LENGTH} karakter`),
  description: z
    .string()
    .max(500, 'Deskripsi maksimal 500 karakter')
    .optional()
    .or(z.literal('')),
  category: z.enum(['obat', 'herbal', 'alat_kesehatan', 'lainnya'], {
    required_error: 'Kategori wajib dipilih',
  }),
  sku: z
    .string()
    .regex(/^[A-Z0-9-]+$/, 'SKU hanya boleh huruf kapital, angka, dan dash')
    .optional()
    .or(z.literal('')),
  price: z
    .number({
      required_error: 'Harga jual wajib diisi',
      invalid_type_error: 'Harga harus berupa angka',
    })
    .min(LIMITS.MIN_PRICE, 'Harga tidak boleh negatif')
    .max(LIMITS.MAX_PRICE, 'Harga terlalu besar'),
  costPrice: z
    .number()
    .min(LIMITS.MIN_PRICE, 'Harga modal tidak boleh negatif')
    .max(LIMITS.MAX_PRICE, 'Harga terlalu besar')
    .optional(),
  stock: z
    .number({
      required_error: 'Stok wajib diisi',
      invalid_type_error: 'Stok harus berupa angka',
    })
    .min(LIMITS.MIN_STOCK, 'Stok tidak boleh negatif')
    .max(LIMITS.MAX_STOCK, 'Stok terlalu besar'),
  minStock: z
    .number({
      required_error: 'Stok minimum wajib diisi',
      invalid_type_error: 'Stok minimum harus berupa angka',
    })
    .min(LIMITS.MIN_STOCK, 'Stok minimum tidak boleh negatif')
    .max(LIMITS.MAX_STOCK, 'Stok minimum terlalu besar'),
  unit: z
    .string()
    .min(1, 'Satuan wajib diisi')
    .max(50, 'Satuan maksimal 50 karakter'),
  isActive: z.boolean().default(true),
})

export type ProductFormValues = z.infer<typeof productSchema>

export const stockUpdateSchema = z.object({
  quantity: z
    .number({
      required_error: 'Jumlah wajib diisi',
      invalid_type_error: 'Jumlah harus berupa angka',
    })
    .min(1, 'Jumlah minimal 1'),
  type: z.enum(['add', 'subtract'], {
    required_error: 'Tipe update wajib dipilih',
  }),
  reason: z
    .string()
    .min(1, 'Alasan wajib diisi')
    .max(200, 'Alasan maksimal 200 karakter'),
})

export type StockUpdateFormValues = z.infer<typeof stockUpdateSchema>

export const productSearchSchema = z.object({
  search: z.string().optional(),
  category: z.enum(['obat', 'herbal', 'alat_kesehatan', 'lainnya']).optional(),
  lowStock: z.boolean().optional(),
})

export type ProductSearchValues = z.infer<typeof productSearchSchema>
