import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { User, UserRole } from '@/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  registeredUsers: User[]
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  register: (data: RegisterData) => Promise<boolean>
  setUser: (user: User | null) => void
  hasRole: (roles: UserRole | UserRole[]) => boolean
  isClinicOwner: () => boolean
  isAdmin: () => boolean
  isPractitioner: () => boolean
}

interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  role?: UserRole
}

// Mock users for demo
const mockUsers: (User & { password: string })[] = [
  {
    id: "usr_001",
    email: "admin@klinify.id",
    name: "Admin Klinify",
    role: "admin",
    phone: "08123456789",
    password: "password123",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "usr_002",
    email: "owner@rafflesia.id",
    name: "Dr. Budi Santoso",
    role: "pemilik_klinik",
    phone: "08234567890",
    password: "password123",
    clinicId: "cln_001",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "usr_003",
    email: "terapis@rafflesia.id",
    name: "Siti Rahayu",
    role: "praktisi",
    phone: "08345678901",
    password: "password123",
    clinicId: "cln_001",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
]

// Cookie helpers for middleware
const setCookie = (name: string, value: string, days = 7) => {
  if (typeof document === 'undefined') return
  const expires = new Date()
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000)
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`
}

const deleteCookie = (name: string) => {
  if (typeof document === 'undefined') return
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      registeredUsers: [],

      login: async (email: string, password: string) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))

        // Check mock users
        const mockUser = mockUsers.find(u => u.email === email && u.password === password)

        // Check registered users
        const registeredUsers = get().registeredUsers
        const registeredUser = registeredUsers.find(u => u.email === email)
        const registeredPassword = localStorage.getItem(`user_password_${email}`)

        if (mockUser) {
          const { password: _, ...userWithoutPassword } = mockUser
          set({ user: userWithoutPassword, isAuthenticated: true, isLoading: false })
          setCookie('klinify-auth', 'true')
          return true
        }

        if (registeredUser && registeredPassword === password) {
          set({ user: registeredUser, isAuthenticated: true, isLoading: false })
          setCookie('klinify-auth', 'true')
          return true
        }

        set({ isLoading: false })
        return false
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
        deleteCookie('klinify-auth')
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))

        // Check if email already exists
        const existingMock = mockUsers.find(u => u.email === data.email)
        const existingRegistered = get().registeredUsers.find(u => u.email === data.email)

        if (existingMock || existingRegistered) {
          set({ isLoading: false })
          return false
        }

        // Create new user
        const newUser: User = {
          id: `usr_${Date.now()}`,
          email: data.email,
          name: data.name,
          phone: data.phone,
          role: data.role || 'pemilik_klinik',
          createdAt: new Date(),
          updatedAt: new Date(),
        }

        // Store password separately (in real app this would be hashed on server)
        localStorage.setItem(`user_password_${data.email}`, data.password)

        set((state) => ({
          registeredUsers: [...state.registeredUsers, newUser],
          isLoading: false,
        }))

        return true
      },

      setUser: (user) => {
        set({ user, isAuthenticated: !!user })
        if (user) {
          setCookie('klinify-auth', 'true')
        } else {
          deleteCookie('klinify-auth')
        }
      },

      hasRole: (roles: UserRole | UserRole[]) => {
        const user = get().user
        if (!user) return false
        const roleArray = Array.isArray(roles) ? roles : [roles]
        return roleArray.includes(user.role)
      },

      isClinicOwner: () => {
        return get().hasRole('pemilik_klinik')
      },

      isAdmin: () => {
        return get().hasRole('admin')
      },

      isPractitioner: () => {
        return get().hasRole('praktisi')
      },
    }),
    {
      name: 'klinify-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        registeredUsers: state.registeredUsers,
      }),
    }
  )
)
