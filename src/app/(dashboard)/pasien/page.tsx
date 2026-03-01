"use client"

import { useState } from "react"
import Link from "next/link"
import { mockPatients } from "@/data"
import { formatDate } from "@/lib/utils"
import { LABELS } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Search, MoreHorizontal, Eye, Edit, FileText, Users, UserPlus, UserCheck } from "lucide-react"
import { PageHeader } from "@/components/decorative"
import { StatCard, StatGroup } from "@/components/stat-card"
import { EmptyPatients, EmptySearch } from "@/components/empty-states"

export default function PasienPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.nik.includes(searchQuery) ||
      patient.phone.includes(searchQuery)
  )

  const totalPatients = mockPatients.length
  const newPatientsThisMonth = mockPatients.filter(p => {
    const createdDate = new Date(p.createdAt)
    const now = new Date()
    return createdDate.getMonth() === now.getMonth() && createdDate.getFullYear() === now.getFullYear()
  }).length
  const consentingPatients = mockPatients.filter(p => p.consentSharing).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Manajemen Pasien"
        description="Kelola data pasien klinik"
      >
        <Button asChild className="bg-coral-500 hover:bg-coral-600">
          <Link href="/pasien/tambah">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Pasien
          </Link>
        </Button>
      </PageHeader>

      {/* Stats */}
      <StatGroup columns={3}>
        <StatCard
          title="Total Pasien"
          value={totalPatients}
          icon={Users}
          variant="coral"
        />
        <StatCard
          title="Pasien Baru Bulan Ini"
          value={newPatientsThisMonth}
          icon={UserPlus}
          variant="forest"
        />
        <StatCard
          title="Izin Sharing Data"
          value={consentingPatients}
          icon={UserCheck}
          variant="info"
          description={`${Math.round((consentingPatients / totalPatients) * 100)}% dari total`}
        />
      </StatGroup>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari nama, NIK, atau no. telepon..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Pasien</CardTitle>
          <CardDescription>
            Total {filteredPatients.length} pasien terdaftar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>NIK</TableHead>
                  <TableHead>Telepon</TableHead>
                  <TableHead>Jenis Kelamin</TableHead>
                  <TableHead>Tgl Daftar</TableHead>
                  <TableHead>Sharing</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((patient) => (
                    <TableRow key={patient.id} className="hover:bg-coral-50/30">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-coral-100 text-coral-700 font-medium">
                            {patient.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{patient.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {patient.address.substring(0, 30)}...
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{patient.nik}</TableCell>
                      <TableCell>{patient.phone}</TableCell>
                      <TableCell>{LABELS.GENDER[patient.gender]}</TableCell>
                      <TableCell>{formatDate(patient.createdAt)}</TableCell>
                      <TableCell>
                        <Badge variant={patient.consentSharing ? "success" : "secondary"}>
                          {patient.consentSharing ? "Ya" : "Tidak"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link href={`/pasien/${patient.id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                Lihat Detail
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/pasien/${patient.id}/rekam-medis`}>
                                <FileText className="mr-2 h-4 w-4" />
                                Rekam Medis
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/pasien/${patient.id}/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : mockPatients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7}>
                      <EmptyPatients />
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow>
                    <TableCell colSpan={7}>
                      <EmptySearch query={searchQuery} />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
