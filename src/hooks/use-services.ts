import { useMemo } from 'react'
import { useDataStore } from '@/stores/data-store'
import { Service, ServiceType } from '@/types'

export function useServices(filter?: { search?: string; type?: ServiceType }) {
  const services = useDataStore((state) => state.services)
  const addService = useDataStore((state) => state.addService)
  const updateService = useDataStore((state) => state.updateService)
  const deleteService = useDataStore((state) => state.deleteService)
  const getServiceById = useDataStore((state) => state.getServiceById)

  const filteredServices = useMemo(() => {
    let result = [...services]

    if (filter?.search) {
      const searchLower = filter.search.toLowerCase()
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(searchLower) ||
          s.description?.toLowerCase().includes(searchLower)
      )
    }

    if (filter?.type) {
      result = result.filter((s) => s.serviceType === filter.type)
    }

    // Sort by name
    result.sort((a, b) => a.name.localeCompare(b.name))

    return result
  }, [services, filter])

  const activeServices = useMemo(() => {
    return services.filter((s) => s.isActive)
  }, [services])

  const countByType = useMemo(() => {
    const counts: Record<ServiceType, number> = {
      klinik_umum: 0,
      pijat_bekam: 0,
      brc_terapi: 0,
      konsultasi_gizi: 0,
    }

    services.forEach((s) => {
      counts[s.serviceType]++
    })

    return counts
  }, [services])

  const getServicesByPractitioner = (practitionerId: string) => {
    return services.filter((s) => s.practitionerIds.includes(practitionerId))
  }

  return {
    services: filteredServices,
    allServices: services,
    activeServices,
    total: services.length,
    countByType,
    addService,
    updateService,
    deleteService,
    getServiceById,
    getServicesByPractitioner,
  }
}

export function useService(id: string) {
  const getServiceById = useDataStore((state) => state.getServiceById)
  const updateService = useDataStore((state) => state.updateService)
  const deleteService = useDataStore((state) => state.deleteService)
  const practitioners = useDataStore((state) => state.practitioners)
  const appointments = useDataStore((state) => state.appointments)

  const service = getServiceById(id)

  const servicePractitioners = useMemo(() => {
    if (!service) return []
    return practitioners.filter((p) => service.practitionerIds.includes(p.id))
  }, [practitioners, service])

  const serviceAppointments = useMemo(() => {
    return appointments
      .filter((a) => a.serviceId === id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [appointments, id])

  return {
    service,
    practitioners: servicePractitioners,
    appointments: serviceAppointments,
    updateService: (data: Partial<Service>) => updateService(id, data),
    deleteService: () => deleteService(id),
  }
}
