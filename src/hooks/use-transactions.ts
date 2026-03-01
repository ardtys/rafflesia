import { useMemo } from 'react'
import { useDataStore } from '@/stores/data-store'
import { TransactionFilter, PaymentStatus, PaymentMethod } from '@/types'

export function useTransactions(filter?: TransactionFilter) {
  const transactions = useDataStore((state) => state.transactions)
  const addTransaction = useDataStore((state) => state.addTransaction)
  const updateTransaction = useDataStore((state) => state.updateTransaction)
  const getTransactionById = useDataStore((state) => state.getTransactionById)

  const filteredTransactions = useMemo(() => {
    let result = [...transactions]

    if (filter?.status) {
      result = result.filter((t) => t.paymentStatus === filter.status)
    }

    if (filter?.paymentMethod) {
      result = result.filter((t) => t.paymentMethod === filter.paymentMethod)
    }

    if (filter?.dateFrom) {
      result = result.filter((t) => new Date(t.createdAt) >= filter.dateFrom!)
    }

    if (filter?.dateTo) {
      result = result.filter((t) => new Date(t.createdAt) <= filter.dateTo!)
    }

    // Sort by newest first
    result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return result
  }, [transactions, filter])

  const pendingTransactions = useMemo(() => {
    return transactions.filter((t) => t.paymentStatus === 'belum_bayar')
  }, [transactions])

  const countByStatus = useMemo(() => {
    const counts: Record<PaymentStatus, number> = {
      belum_bayar: 0,
      lunas: 0,
      sebagian: 0,
    }

    transactions.forEach((t) => {
      counts[t.paymentStatus]++
    })

    return counts
  }, [transactions])

  const countByMethod = useMemo(() => {
    const counts: Record<PaymentMethod, number> = {
      tunai: 0,
      transfer: 0,
      qris: 0,
      kartu: 0,
    }

    transactions.forEach((t) => {
      counts[t.paymentMethod]++
    })

    return counts
  }, [transactions])

  const totalRevenue = useMemo(() => {
    return transactions
      .filter((t) => t.paymentStatus === 'lunas')
      .reduce((sum, t) => sum + t.total, 0)
  }, [transactions])

  const pendingAmount = useMemo(() => {
    return transactions
      .filter((t) => t.paymentStatus === 'belum_bayar')
      .reduce((sum, t) => sum + t.total, 0)
  }, [transactions])

  const monthlyRevenue = useMemo(() => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()

    return transactions
      .filter((t) => {
        const txDate = new Date(t.createdAt)
        return (
          txDate.getMonth() === currentMonth &&
          txDate.getFullYear() === currentYear &&
          t.paymentStatus === 'lunas'
        )
      })
      .reduce((sum, t) => sum + t.total, 0)
  }, [transactions])

  const markAsPaid = (id: string, paymentMethod?: PaymentMethod) => {
    updateTransaction(id, {
      paymentStatus: 'lunas',
      ...(paymentMethod && { paymentMethod }),
    })
  }

  return {
    transactions: filteredTransactions,
    allTransactions: transactions,
    pendingTransactions,
    total: transactions.length,
    countByStatus,
    countByMethod,
    totalRevenue,
    pendingAmount,
    monthlyRevenue,
    addTransaction,
    updateTransaction,
    getTransactionById,
    markAsPaid,
  }
}

export function useTransaction(id: string) {
  const getTransactionById = useDataStore((state) => state.getTransactionById)
  const updateTransaction = useDataStore((state) => state.updateTransaction)

  const transaction = getTransactionById(id)

  return {
    transaction,
    updateTransaction: (data: Parameters<typeof updateTransaction>[1]) =>
      updateTransaction(id, data),
    markAsPaid: (paymentMethod?: PaymentMethod) =>
      updateTransaction(id, {
        paymentStatus: 'lunas',
        ...(paymentMethod && { paymentMethod }),
      }),
  }
}
