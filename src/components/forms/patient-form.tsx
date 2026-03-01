"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { patientSchema, type PatientFormValues } from "@/lib/validations/patient"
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
import { DatePicker } from "@/components/date-picker"
import { LABELS, RELATIONS } from "@/lib/constants"
import { Loader2, X } from "lucide-react"
import { useState } from "react"
import { Patient } from "@/types"

interface PatientFormProps {
  defaultValues?: Partial<Patient>
  onSubmit: (data: PatientFormValues) => void | Promise<void>
  onCancel?: () => void
  isLoading?: boolean
  mode?: "create" | "edit"
}

export function PatientForm({
  defaultValues,
  onSubmit,
  onCancel,
  isLoading = false,
  mode = "create",
}: PatientFormProps) {
  const [allergies, setAllergies] = useState<string[]>(defaultValues?.allergies || [])
  const [newAllergy, setNewAllergy] = useState("")

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      nik: defaultValues?.nik || "",
      name: defaultValues?.name || "",
      birthDate: defaultValues?.birthDate ? new Date(defaultValues.birthDate) : undefined,
      gender: defaultValues?.gender,
      phone: defaultValues?.phone || "",
      address: defaultValues?.address || "",
      bloodType: defaultValues?.bloodType,
      allergies: defaultValues?.allergies || [],
      emergencyContactName: defaultValues?.emergencyContact?.name || "",
      emergencyContactPhone: defaultValues?.emergencyContact?.phone || "",
      emergencyContactRelation: defaultValues?.emergencyContact?.relation || "",
      consentSharing: defaultValues?.consentSharing || false,
    },
  })

  const birthDate = watch("birthDate")
  const gender = watch("gender")
  const bloodType = watch("bloodType")
  const consentSharing = watch("consentSharing")

  const addAllergy = () => {
    if (newAllergy.trim() && !allergies.includes(newAllergy.trim())) {
      const updated = [...allergies, newAllergy.trim()]
      setAllergies(updated)
      setValue("allergies", updated)
      setNewAllergy("")
    }
  }

  const removeAllergy = (allergy: string) => {
    const updated = allergies.filter((a) => a !== allergy)
    setAllergies(updated)
    setValue("allergies", updated)
  }

  const handleFormSubmit = async (data: PatientFormValues) => {
    await onSubmit({ ...data, allergies })
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Data Pribadi */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Data Pribadi</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nik">
              NIK <span className="text-red-500">*</span>
            </Label>
            <Input
              id="nik"
              placeholder="Masukkan 16 digit NIK"
              maxLength={16}
              {...register("nik")}
              className={errors.nik ? "border-red-500" : ""}
            />
            {errors.nik && <p className="text-sm text-red-500">{errors.nik.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">
              Nama Lengkap <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Nama sesuai KTP"
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>
              Tanggal Lahir <span className="text-red-500">*</span>
            </Label>
            <DatePicker
              date={birthDate}
              onDateChange={(date) => setValue("birthDate", date as Date)}
              placeholder="Pilih tanggal lahir"
              disabledDays={(date) => date > new Date()}
              className={errors.birthDate ? "border-red-500" : ""}
            />
            {errors.birthDate && (
              <p className="text-sm text-red-500">{errors.birthDate.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>
              Jenis Kelamin <span className="text-red-500">*</span>
            </Label>
            <Select value={gender} onValueChange={(value) => setValue("gender", value as "L" | "P")}>
              <SelectTrigger className={errors.gender ? "border-red-500" : ""}>
                <SelectValue placeholder="Pilih jenis kelamin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="L">{LABELS.GENDER.L}</SelectItem>
                <SelectItem value="P">{LABELS.GENDER.P}</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && <p className="text-sm text-red-500">{errors.gender.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              No. Telepon <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              placeholder="08xxxxxxxxxx"
              {...register("phone")}
              className={errors.phone ? "border-red-500" : ""}
            />
            {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Golongan Darah</Label>
            <Select
              value={bloodType}
              onValueChange={(value) => setValue("bloodType", value as "A" | "B" | "AB" | "O")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih golongan darah" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(LABELS.BLOOD_TYPE).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="address">
              Alamat <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="address"
              placeholder="Alamat lengkap"
              rows={3}
              {...register("address")}
              className={errors.address ? "border-red-500" : ""}
            />
            {errors.address && <p className="text-sm text-red-500">{errors.address.message}</p>}
          </div>
        </CardContent>
      </Card>

      {/* Riwayat Alergi */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Riwayat Alergi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Tambah alergi (obat, makanan, dll)"
              value={newAllergy}
              onChange={(e) => setNewAllergy(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addAllergy())}
            />
            <Button type="button" variant="outline" onClick={addAllergy}>
              Tambah
            </Button>
          </div>
          {allergies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {allergies.map((allergy) => (
                <span
                  key={allergy}
                  className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-sm text-red-700"
                >
                  {allergy}
                  <button
                    type="button"
                    onClick={() => removeAllergy(allergy)}
                    className="ml-1 rounded-full hover:bg-red-200"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Kontak Darurat */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Kontak Darurat</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="emergencyContactName">Nama</Label>
            <Input
              id="emergencyContactName"
              placeholder="Nama kontak darurat"
              {...register("emergencyContactName")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="emergencyContactPhone">No. Telepon</Label>
            <Input
              id="emergencyContactPhone"
              placeholder="08xxxxxxxxxx"
              {...register("emergencyContactPhone")}
            />
          </div>
          <div className="space-y-2">
            <Label>Hubungan</Label>
            <Select
              value={watch("emergencyContactRelation")}
              onValueChange={(value) => setValue("emergencyContactRelation", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih hubungan" />
              </SelectTrigger>
              <SelectContent>
                {RELATIONS.map((relation) => (
                  <SelectItem key={relation} value={relation}>
                    {relation}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Persetujuan */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="consentSharing"
              checked={consentSharing}
              onCheckedChange={(checked) => setValue("consentSharing", !!checked)}
            />
            <div className="space-y-1">
              <Label htmlFor="consentSharing" className="cursor-pointer font-normal">
                Saya menyetujui data rekam medis saya dapat dibagikan antar klinik dalam jaringan
                Rafflesia Holistics untuk keperluan perawatan kesehatan saya.
              </Label>
              <p className="text-sm text-muted-foreground">
                Anda dapat mengubah persetujuan ini kapan saja.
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
            "Simpan Pasien"
          ) : (
            "Update Pasien"
          )}
        </Button>
      </div>
    </form>
  )
}
