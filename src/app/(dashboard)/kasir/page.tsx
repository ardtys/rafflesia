"use client"

import { useState } from "react"
import Link from "next/link"
import { mockProducts, mockServices, mockPatients } from "@/data"
import { formatCurrency, generateInvoiceNumber } from "@/lib/utils"
import { LABELS } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  CreditCard,
  Banknote,
  QrCode,
  Receipt,
  User,
  CheckCircle,
} from "lucide-react"

interface CartItem {
  id: string
  type: 'product' | 'service'
  itemId: string
  name: string
  price: number
  quantity: number
}

export default function KasirPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<string>("")
  const [paymentMethod, setPaymentMethod] = useState<string>("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [invoiceNumber, setInvoiceNumber] = useState("")

  const addToCart = (item: { id: string; name: string; price: number }, type: 'product' | 'service') => {
    const existingItem = cart.find(c => c.itemId === item.id && c.type === type)
    if (existingItem) {
      setCart(cart.map(c =>
        c.itemId === item.id && c.type === type
          ? { ...c, quantity: c.quantity + 1 }
          : c
      ))
    } else {
      setCart([...cart, {
        id: `cart_${Date.now()}`,
        type,
        itemId: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
      }])
    }
  }

  const updateQuantity = (cartId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === cartId) {
        const newQty = item.quantity + delta
        return newQty > 0 ? { ...item, quantity: newQty } : item
      }
      return item
    }).filter(item => item.quantity > 0))
  }

  const removeFromCart = (cartId: string) => {
    setCart(cart.filter(item => item.id !== cartId))
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const total = subtotal

  const filteredProducts = mockProducts.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) && p.stock > 0
  )
  const filteredServices = mockServices.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) && s.isActive
  )

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Keranjang kosong!")
      return
    }
    if (!paymentMethod) {
      alert("Pilih metode pembayaran!")
      return
    }

    const newInvoiceNumber = generateInvoiceNumber()
    setInvoiceNumber(newInvoiceNumber)
    setShowSuccessDialog(true)
  }

  const resetTransaction = () => {
    setCart([])
    setSelectedPatient("")
    setPaymentMethod("")
    setShowSuccessDialog(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Kasir / POS</h1>
          <p className="text-muted-foreground">Buat transaksi penjualan</p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/kasir/transaksi">
            <Receipt className="mr-2 h-4 w-4" />
            Riwayat Transaksi
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Product & Service Selection */}
        <div className="lg:col-span-2 space-y-4">
          {/* Search */}
          <Card>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Cari produk atau layanan..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Tabs for Products & Services */}
          <Card>
            <Tabs defaultValue="products">
              <CardHeader className="pb-0">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="products">Produk</TabsTrigger>
                  <TabsTrigger value="services">Layanan</TabsTrigger>
                </TabsList>
              </CardHeader>
              <CardContent className="pt-4">
                <TabsContent value="products" className="mt-0">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent cursor-pointer"
                        onClick={() => addToCart(product, 'product')}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{product.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {LABELS.PRODUCT_CATEGORIES[product.category]}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              Stok: {product.stock}
                            </span>
                          </div>
                        </div>
                        <div className="text-right ml-2">
                          <p className="font-medium text-primary">
                            {formatCurrency(product.price)}
                          </p>
                          <Button size="sm" variant="ghost" className="mt-1">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="services" className="mt-0">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {filteredServices.map((service) => (
                      <div
                        key={service.id}
                        className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent cursor-pointer"
                        onClick={() => addToCart(service, 'service')}
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{service.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {LABELS.SERVICE_TYPES[service.serviceType]}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {service.duration} menit
                            </span>
                          </div>
                        </div>
                        <div className="text-right ml-2">
                          <p className="font-medium text-primary">
                            {formatCurrency(service.price)}
                          </p>
                          <Button size="sm" variant="ghost" className="mt-1">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </div>

        {/* Cart */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Keranjang
              </CardTitle>
              <CardDescription>{cart.length} item</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Patient Selection */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Pasien
                </Label>
                <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih pasien (opsional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockPatients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Cart Items */}
              {cart.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Keranjang kosong</p>
                  <p className="text-sm">Klik produk/layanan untuk menambahkan</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 rounded-lg border p-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatCurrency(item.price)} x {item.quantity}
                        </p>
                        <p className="font-medium text-primary">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 text-destructive"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Separator />

              {/* Total */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">{formatCurrency(total)}</span>
                </div>
              </div>

              <Separator />

              {/* Payment Method */}
              <div className="space-y-2">
                <Label>Metode Pembayaran</Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: "tunai", label: "Tunai", icon: Banknote },
                    { value: "transfer", label: "Transfer", icon: CreditCard },
                    { value: "qris", label: "QRIS", icon: QrCode },
                    { value: "kartu", label: "Kartu", icon: CreditCard },
                  ].map((method) => (
                    <Button
                      key={method.value}
                      variant={paymentMethod === method.value ? "default" : "outline"}
                      className="justify-start"
                      onClick={() => setPaymentMethod(method.value)}
                    >
                      <method.icon className="mr-2 h-4 w-4" />
                      {method.label}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                size="lg"
                disabled={cart.length === 0}
                onClick={handleCheckout}
              >
                <Receipt className="mr-2 h-5 w-5" />
                Proses Pembayaran
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent>
          <DialogHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <DialogTitle className="text-center">Transaksi Berhasil!</DialogTitle>
            <DialogDescription className="text-center">
              Invoice: <span className="font-mono font-bold">{invoiceNumber}</span>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-lg bg-muted p-4">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Total Pembayaran</span>
                <span className="font-bold text-lg">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Metode</span>
                <span>{paymentMethod && LABELS.PAYMENT_METHOD[paymentMethod as keyof typeof LABELS.PAYMENT_METHOD]}</span>
              </div>
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" className="flex-1" onClick={() => window.print()}>
              Cetak Invoice
            </Button>
            <Button className="flex-1" onClick={resetTransaction}>
              Transaksi Baru
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
