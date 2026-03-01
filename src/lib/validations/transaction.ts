import { z } from 'zod'

export const transactionItemSchema = z.object({
  id: z.string(),
  type: z.enum(['product', 'service']),
  itemId: z.string(),
  name: z.string(),
  quantity: z.number().min(1, 'Jumlah minimal 1'),
  price: z.number().min(0),
  subtotal: z.number().min(0),
})

export const transactionSchema = z.object({
  patientId: z.string().optional(),
  patientName: z.string().optional(),
  practitionerId: z.string().optional(),
  items: z.array(transactionItemSchema).min(1, 'Minimal 1 item transaksi'),
  discount: z.number().min(0, 'Diskon tidak boleh negatif').optional(),
  tax: z.number().min(0, 'Pajak tidak boleh negatif').optional(),
  paymentMethod: z.enum(['tunai', 'transfer', 'qris', 'kartu'], {
    required_error: 'Metode pembayaran wajib dipilih',
  }),
  paymentStatus: z.enum(['belum_bayar', 'lunas', 'sebagian']).default('lunas'),
  paidAmount: z.number().min(0).optional(),
  notes: z.string().max(500, 'Catatan maksimal 500 karakter').optional(),
})

export type TransactionFormValues = z.infer<typeof transactionSchema>

export const transactionFilterSchema = z.object({
  status: z.enum(['belum_bayar', 'lunas', 'sebagian']).optional(),
  paymentMethod: z.enum(['tunai', 'transfer', 'qris', 'kartu']).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  search: z.string().optional(),
})

export type TransactionFilterValues = z.infer<typeof transactionFilterSchema>

export const paymentSchema = z.object({
  amount: z
    .number({
      required_error: 'Jumlah pembayaran wajib diisi',
      invalid_type_error: 'Jumlah pembayaran harus berupa angka',
    })
    .min(1, 'Jumlah pembayaran minimal Rp 1'),
  paymentMethod: z.enum(['tunai', 'transfer', 'qris', 'kartu'], {
    required_error: 'Metode pembayaran wajib dipilih',
  }),
  notes: z.string().max(200, 'Catatan maksimal 200 karakter').optional(),
})

export type PaymentFormValues = z.infer<typeof paymentSchema>
