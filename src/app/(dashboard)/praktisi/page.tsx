"use client"

import Link from "next/link"
import { mockPractitioners } from "@/data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Plus, Mail, Phone, Calendar, Users } from "lucide-react"

export default function PraktisiPage() {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Praktisi</h1>
          <p className="text-muted-foreground">Kelola data praktisi dan terapis</p>
        </div>
        <Button asChild>
          <Link href="/praktisi/tambah">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Praktisi
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-blue-100 p-3">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Praktisi</p>
                <p className="text-2xl font-bold">{mockPractitioners.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-green-100 p-3">
                <Users className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Praktisi Aktif</p>
                <p className="text-2xl font-bold">
                  {mockPractitioners.filter(p => p.isActive).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Practitioner Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {mockPractitioners.map((practitioner) => (
          <Card key={practitioner.id}>
            <CardHeader>
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg bg-primary text-primary-foreground">
                    {getInitials(practitioner.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{practitioner.name}</CardTitle>
                      {practitioner.licenseNumber && (
                        <CardDescription className="font-mono">
                          {practitioner.licenseNumber}
                        </CardDescription>
                      )}
                    </div>
                    <Badge variant={practitioner.isActive ? "success" : "secondary"}>
                      {practitioner.isActive ? "Aktif" : "Nonaktif"}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Specializations */}
              <div>
                <p className="text-sm font-medium mb-2">Spesialisasi</p>
                <div className="flex flex-wrap gap-2">
                  {practitioner.specializations.map((spec, idx) => (
                    <Badge key={idx} variant="outline">{spec}</Badge>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {practitioner.phone}
                </div>
                {practitioner.email && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    {practitioner.email}
                  </div>
                )}
              </div>

              {/* Schedule Summary */}
              <div>
                <p className="text-sm font-medium mb-2 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Jadwal
                </p>
                <div className="text-sm text-muted-foreground">
                  {practitioner.schedule.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {practitioner.schedule.map((s, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {s.day.charAt(0).toUpperCase() + s.day.slice(1)} ({s.startTime}-{s.endTime})
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    "Belum ada jadwal"
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href={`/praktisi/${practitioner.id}`}>
                    Lihat Profil
                  </Link>
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <Link href={`/praktisi/${practitioner.id}/jadwal`}>
                    Kelola Jadwal
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
