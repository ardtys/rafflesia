import { useMemo } from 'react'
import { useDataStore } from '@/stores/data-store'
import { Product, ProductFilter, ProductCategory } from '@/types'

export function useInventory(filter?: ProductFilter) {
  const products = useDataStore((state) => state.products)
  const addProduct = useDataStore((state) => state.addProduct)
  const updateProduct = useDataStore((state) => state.updateProduct)
  const deleteProduct = useDataStore((state) => state.deleteProduct)
  const getProductById = useDataStore((state) => state.getProductById)
  const updateStock = useDataStore((state) => state.updateStock)

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (filter?.search) {
      const searchLower = filter.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.sku?.toLowerCase().includes(searchLower) ||
          p.description?.toLowerCase().includes(searchLower)
      )
    }

    if (filter?.category) {
      result = result.filter((p) => p.category === filter.category)
    }

    if (filter?.lowStock) {
      result = result.filter((p) => p.stock <= p.minStock)
    }

    // Sort by name
    result.sort((a, b) => a.name.localeCompare(b.name))

    return result
  }, [products, filter])

  const lowStockProducts = useMemo(() => {
    return products.filter((p) => p.stock <= p.minStock && p.isActive)
  }, [products])

  const activeProducts = useMemo(() => {
    return products.filter((p) => p.isActive)
  }, [products])

  const countByCategory = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      obat: 0,
      herbal: 0,
      alat_kesehatan: 0,
      lainnya: 0,
    }

    products.forEach((p) => {
      counts[p.category]++
    })

    return counts
  }, [products])

  const totalValue = useMemo(() => {
    return products.reduce((sum, p) => sum + p.price * p.stock, 0)
  }, [products])

  return {
    products: filteredProducts,
    allProducts: products,
    activeProducts,
    lowStockProducts,
    total: products.length,
    countByCategory,
    totalValue,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    updateStock,
  }
}

export function useProduct(id: string) {
  const getProductById = useDataStore((state) => state.getProductById)
  const updateProduct = useDataStore((state) => state.updateProduct)
  const deleteProduct = useDataStore((state) => state.deleteProduct)
  const updateStock = useDataStore((state) => state.updateStock)

  const product = getProductById(id)

  return {
    product,
    updateProduct: (data: Partial<Product>) => updateProduct(id, data),
    deleteProduct: () => deleteProduct(id),
    addStock: (quantity: number) => updateStock(id, quantity, 'add'),
    subtractStock: (quantity: number) => updateStock(id, quantity, 'subtract'),
  }
}
