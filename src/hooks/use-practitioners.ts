import { useMemo } from 'react'
import { useDataStore } from '@/stores/data-store'
import { Practitioner, DayOfWeek } from '@/types'

export function usePractitioners(search?: string) {
  const practitioners = useDataStore((state) => state.practitioners)
  const addPractitioner = useDataStore((state) => state.addPractitioner)
  const updatePractitioner = useDataStore((state) => state.updatePractitioner)
  const deletePractitioner = useDataStore((state) => state.deletePractitioner)
  const getPractitionerById = useDataStore((state) => state.getPractitionerById)

  const filteredPractitioners = useMemo(() => {
    let result = [...practitioners]

    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.specializations.some((s) => s.toLowerCase().includes(searchLower)) ||
          p.email?.toLowerCase().includes(searchLower) ||
          p.phone.includes(search)
      )
    }

    // Sort by name
    result.sort((a, b) => a.name.localeCompare(b.name))

    return result
  }, [practitioners, search])

  const activePractitioners = useMemo(() => {
    return practitioners.filter((p) => p.isActive)
  }, [practitioners])

  const getPractitionersByDay = (day: DayOfWeek) => {
    return practitioners.filter((p) =>
      p.schedule.some((s) => s.day === day) && p.isActive
    )
  }

  const getPractitionersBySpecialization = (specialization: string) => {
    return practitioners.filter((p) =>
      p.specializations.includes(specialization) && p.isActive
    )
  }

  return {
    practitioners: filteredPractitioners,
    allPractitioners: practitioners,
    activePractitioners,
    total: practitioners.length,
    addPractitioner,
    updatePractitioner,
    deletePractitioner,
    getPractitionerById,
    getPractitionersByDay,
    getPractitionersBySpecialization,
  }
}

export function usePractitioner(id: string) {
  const getPractitionerById = useDataStore((state) => state.getPractitionerById)
  const updatePractitioner = useDataStore((state) => state.updatePractitioner)
  const deletePractitioner = useDataStore((state) => state.deletePractitioner)
  const appointments = useDataStore((state) => state.appointments)
  const services = useDataStore((state) => state.services)

  const practitioner = getPractitionerById(id)

  const practitionerAppointments = useMemo(() => {
    return appointments
      .filter((a) => a.practitionerId === id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [appointments, id])

  const practitionerServices = useMemo(() => {
    return services.filter((s) => s.practitionerIds.includes(id))
  }, [services, id])

  const completedCount = useMemo(() => {
    return practitionerAppointments.filter((a) => a.status === 'selesai').length
  }, [practitionerAppointments])

  return {
    practitioner,
    appointments: practitionerAppointments,
    services: practitionerServices,
    completedCount,
    updatePractitioner: (data: Partial<Practitioner>) => updatePractitioner(id, data),
    deletePractitioner: () => deletePractitioner(id),
  }
}
