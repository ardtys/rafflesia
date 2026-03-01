"use client"

import { useState } from "react"
import Link from "next/link"
import { mockServices } from "@/data"
import { formatCurrency } from "@/lib/utils"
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
import { Plus, Search, MoreHorizontal, Eye, Edit, Clock, Stethoscope, Layers } from "lucide-react"
import { PageHeader } from "@/components/decorative"
import { StatCard, StatGroup } from "@/components/stat-card"
import { EmptyServices, EmptySearch } from "@/components/empty-states"
import { BekamIcon, PijatIcon, HerbalIcon, RuqyahIcon } from "@/components/service-icons"

// Map service type to icon
const serviceIconMap: Record<string, React.FC<{ className?: string }>> = {
  bekam: BekamIcon,
  pijat: PijatIcon,
  herbal: HerbalIcon,
  ruqyah: RuqyahIcon,
}

export default function LayananPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredServices = mockServices.filter((service) =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const activeServices = mockServices.filter(s => s.isActive).length
  const categories = Array.from(new Set(mockServices.map(s => s.serviceType))).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Layanan"
        description="Kelola layanan klinik"
      >
        <Button asChild className="bg-coral-500 hover:bg-coral-600">
          <Link href="/layanan/tambah">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Layanan
          </Link>
        </Button>
      </PageHeader>

      {/* Stats */}
      <StatGroup columns={3}>
        <StatCard
          title="Total Layanan"
          value={mockServices.length}
          icon={Stethoscope}
          variant="coral"
        />
        <StatCard
          title="Layanan Aktif"
          value={activeServices}
          icon={Clock}
          variant="forest"
          description={`${Math.round((activeServices / mockServices.length) * 100)}% aktif`}
        />
        <StatCard
          title="Kategori"
          value={categories}
          icon={Layers}
          variant="info"
        />
      </StatGroup>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari nama layanan..."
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
          <CardTitle>Daftar Layanan</CardTitle>
          <CardDescription>
            Menampilkan {filteredServices.length} layanan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Layanan</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Durasi</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredServices.length > 0 ? (
                  filteredServices.map((service) => {
                    const ServiceIcon = serviceIconMap[service.serviceType]
                    return (
                      <TableRow key={service.id} className="hover:bg-coral-50/30">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {ServiceIcon ? (
                              <ServiceIcon className="h-10 w-10" />
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-coral-100">
                                <Stethoscope className="h-5 w-5 text-coral-600" />
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-gray-900">{service.name}</p>
                              {service.description && (
                                <p className="text-sm text-muted-foreground truncate max-w-xs">
                                  {service.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-coral-200 text-coral-700">
                            {LABELS.SERVICE_TYPES[service.serviceType]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" />
                            {service.duration} menit
                          </div>
                        </TableCell>
                        <TableCell className="font-semibold text-coral-600">
                          {formatCurrency(service.price)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={service.isActive ? "success" : "secondary"}>
                            {service.isActive ? "Aktif" : "Nonaktif"}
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
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                Lihat Detail
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    )
                  })
                ) : mockServices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6}>
                      <EmptyServices />
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow>
                    <TableCell colSpan={6}>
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
