import { useMemo } from 'react'
import { useDataStore } from '@/stores/data-store'
import { AppointmentFilter, AppointmentStatus } from '@/types'
import { isSameDay, isToday } from '@/lib/utils'

export function useAppointments(filter?: AppointmentFilter) {
  const appointments = useDataStore((state) => state.appointments)
  const addAppointment = useDataStore((state) => state.addAppointment)
  const updateAppointment = useDataStore((state) => state.updateAppointment)
  const cancelAppointment = useDataStore((state) => state.cancelAppointment)
  const completeAppointment = useDataStore((state) => state.completeAppointment)
  const getAppointmentById = useDataStore((state) => state.getAppointmentById)

  const filteredAppointments = useMemo(() => {
    let result = [...appointments]

    if (filter?.status) {
      result = result.filter((a) => a.status === filter.status)
    }

    if (filter?.practitionerId) {
      result = result.filter((a) => a.practitionerId === filter.practitionerId)
    }

    if (filter?.serviceId) {
      result = result.filter((a) => a.serviceId === filter.serviceId)
    }

    if (filter?.dateFrom) {
      result = result.filter((a) => new Date(a.date) >= filter.dateFrom!)
    }

    if (filter?.dateTo) {
      result = result.filter((a) => new Date(a.date) <= filter.dateTo!)
    }

    // Sort by date (newest first) then by time
    result.sort((a, b) => {
      const dateCompare = new Date(b.date).getTime() - new Date(a.date).getTime()
      if (dateCompare !== 0) return dateCompare
      return a.startTime.localeCompare(b.startTime)
    })

    return result
  }, [appointments, filter])

  const todayAppointments = useMemo(() => {
    return appointments
      .filter((a) => isToday(a.date) && a.status === 'terjadwal')
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
  }, [appointments])

  const upcomingAppointments = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return appointments
      .filter((a) => new Date(a.date) >= today && a.status === 'terjadwal')
      .sort((a, b) => {
        const dateCompare = new Date(a.date).getTime() - new Date(b.date).getTime()
        if (dateCompare !== 0) return dateCompare
        return a.startTime.localeCompare(b.startTime)
      })
  }, [appointments])

  const getAppointmentsByDate = (date: Date) => {
    return appointments
      .filter((a) => isSameDay(a.date, date))
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
  }

  const getAppointmentsByPractitioner = (practitionerId: string) => {
    return appointments.filter((a) => a.practitionerId === practitionerId)
  }

  const countByStatus = useMemo(() => {
    const counts: Record<AppointmentStatus, number> = {
      terjadwal: 0,
      selesai: 0,
      dibatalkan: 0,
      tidak_hadir: 0,
    }

    appointments.forEach((a) => {
      counts[a.status]++
    })

    return counts
  }, [appointments])

  return {
    appointments: filteredAppointments,
    allAppointments: appointments,
    todayAppointments,
    upcomingAppointments,
    total: appointments.length,
    countByStatus,
    addAppointment,
    updateAppointment,
    cancelAppointment,
    completeAppointment,
    getAppointmentById,
    getAppointmentsByDate,
    getAppointmentsByPractitioner,
  }
}

export function useAppointment(id: string) {
  const getAppointmentById = useDataStore((state) => state.getAppointmentById)
  const updateAppointment = useDataStore((state) => state.updateAppointment)
  const cancelAppointment = useDataStore((state) => state.cancelAppointment)
  const completeAppointment = useDataStore((state) => state.completeAppointment)

  const appointment = getAppointmentById(id)

  return {
    appointment,
    updateAppointment: (data: Parameters<typeof updateAppointment>[1]) =>
      updateAppointment(id, data),
    cancelAppointment: () => cancelAppointment(id),
    completeAppointment: () => completeAppointment(id),
  }
}
