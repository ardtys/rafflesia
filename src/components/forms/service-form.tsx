"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { serviceSchema, type ServiceFormValues } from "@/lib/validations/service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LABELS } from "@/lib/constants"
import { Loader2, Stethoscope, Clock, Users } from "lucide-react"
import { Service, Practitioner } from "@/types"
import { formatCurrency } from "@/lib/utils"

interface ServiceFormProps {
  practitioners: Practitioner[]
  defaultValues?: Partial<Service>
  onSubmit: (data: ServiceFormValues) => void | Promise<void>
  onCancel?: () => void
  isLoading?: boolean
  mode?: "create" | "edit"
}

export function ServiceForm({
  practitioners,
  defaultValues,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = "create",
}: ServiceFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      description: defaultValues?.description || "",
      serviceType: defaultValues?.serviceType,
      duration: defaultValues?.duration || 30,
      price: defaultValues?.price || 0,
      practitionerIds: defaultValues?.practitionerIds || [],
      isActive: defaultValues?.isActive ?? true,
    },
  })

  const serviceType = watch("serviceType")
  const isActive = watch("isActive")
  const selectedPractitionerIds = watch("practitionerIds")
  const duration = watch("duration")
  const price = watch("price")

  const togglePractitioner = (practitionerId: string) => {
    const current = selectedPractitionerIds || []
    const updated = current.includes(practitionerId)
      ? current.filter((id) => id !== practitionerId)
      : [...current, practitionerId]
    setValue("practitionerIds", updated)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Stethoscope className="h-5 w-5" />
            Informasi Layanan
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name">
              Nama Layanan <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Masukkan nama layanan"
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>
              Tipe Layanan <span className="text-red-500">*</span>
            </Label>
            <Select
              value={serviceType}
              onValueChange={(value) => setValue("serviceType", value as ServiceFormValues["serviceType"])}
            >
              <SelectTrigger className={errors.serviceType ? "border-red-500" : ""}>
                <SelectValue placeholder="Pilih tipe layanan" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(LABELS.SERVICE_TYPES).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.serviceType && (
              <p className="text-sm text-red-500">{errors.serviceType.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">
              <Clock className="mr-1 inline h-4 w-4" />
              Durasi (menit) <span className="text-red-500">*</span>
            </Label>
            <Input
              id="duration"
              type="number"
              min={15}
              step={15}
              placeholder="30"
              {...register("duration", { valueAsNumber: true })}
              className={errors.duration ? "border-red-500" : ""}
            />
            {errors.duration && <p className="text-sm text-red-500">{errors.duration.message}</p>}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="description">Deskripsi</Label>
            <Textarea
              id="description"
              placeholder="Deskripsi layanan (opsional)"
              rows={3}
              {...register("description")}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Harga</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="price">
              Harga Layanan <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                Rp
              </span>
              <Input
                id="price"
                type="number"
                placeholder="0"
                className={`pl-10 ${errors.price ? "border-red-500" : ""}`}
                {...register("price", { valueAsNumber: true })}
              />
            </div>
            {errors.price && <p className="text-sm text-red-500">{errors.price.message}</p>}
            {duration && price ? (
              <p className="text-sm text-muted-foreground">
                {formatCurrency(price / (duration / 60))} per jam
              </p>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="h-5 w-5" />
            Praktisi yang Dapat Melayani <span className="text-red-500">*</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {errors.practitionerIds && (
            <p className="mb-4 text-sm text-red-500">{errors.practitionerIds.message}</p>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            {practitioners.map((practitioner) => (
              <div
                key={practitioner.id}
                className={`flex cursor-pointer items-center space-x-3 rounded-lg border p-4 transition-colors ${
                  selectedPractitionerIds?.includes(practitioner.id)
                    ? "border-coral-500 bg-coral-50"
                    : "hover:border-gray-300"
                }`}
                onClick={() => togglePractitioner(practitioner.id)}
              >
                <Checkbox
                  id={practitioner.id}
                  checked={selectedPractitionerIds?.includes(practitioner.id)}
                  onCheckedChange={() => togglePractitioner(practitioner.id)}
                />
                <div className="flex-1">
                  <Label htmlFor={practitioner.id} className="cursor-pointer font-medium">
                    {practitioner.name}
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {practitioner.specializations.join(", ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {practitioners.length === 0 && (
            <p className="text-center text-muted-foreground">
              Belum ada praktisi terdaftar. Tambahkan praktisi terlebih dahulu.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="isActive"
              checked={isActive}
              onCheckedChange={(checked) => setValue("isActive", !!checked)}
            />
            <div className="space-y-1">
              <Label htmlFor="isActive" className="cursor-pointer font-normal">
                Layanan Aktif
              </Label>
              <p className="text-sm text-muted-foreground">
                Layanan yang tidak aktif tidak akan tersedia untuk appointment
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Batal
          </Button>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : mode === "create" ? (
            "Simpan Layanan"
          ) : (
            "Update Layanan"
          )}
        </Button>
      </div>
    </form>
  )
}
