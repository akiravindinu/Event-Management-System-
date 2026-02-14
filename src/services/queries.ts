import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as api from './api'
import type {
  LoginDto,
  RegisterDto,
  AdminLoginDto,
  AdminRegisterDto,
  UpdateBookingStatusDto,
  UpdateBookingDto,
  BookingDto
} from './types'

// =======================
// 🔐 AUTH QUERIES
// =======================

export const useLogin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (credentials: LoginDto) => api.login(credentials),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-login'] })
    },
  })
}

export const useRegister = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: RegisterDto) => api.register(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-register'] })
    },
  })
}

export const useAdminLogin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (credentials: AdminLoginDto) => api.adminLogin(credentials),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-login'] })
    },
  })
}

export const useAdminRegister = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: AdminRegisterDto) => api.adminRegister(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-register'] })
    },
  })
}

// =======================
// 👤 USER QUERIES
// =======================

export const useUser = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: api.getUser,
    retry: false,
  })
}

export const useClients = () => {
  return useQuery({
    queryKey: ['clients'],
    queryFn: api.getAllClients,
  })
}

export const useAdmins = () => {
  return useQuery({
    queryKey: ['admins'],
    queryFn: api.getAllAdmins,
  })
}

export const useDeleteUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => api.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] })
      queryClient.invalidateQueries({ queryKey: ['admins'] })
    },
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<RegisterDto> }) => api.updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] })
      queryClient.invalidateQueries({ queryKey: ['admins'] })
    },
  })
}

// =======================
// 📅 BOOKING QUERIES
// =======================

export const useCreateBooking = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: BookingDto) => api.createBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}

export const useBookings = () => {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: api.getAllBookings,
  })
}

export const getUserBookings = (userId: string) => {
  return useQuery({
    queryKey: ['user-bookings', userId],
    queryFn: () => api.getUserBookings(userId),
    enabled: !!userId,
  })
}

export const useDeleteBooking = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => api.deleteBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
      queryClient.invalidateQueries({ queryKey: ['user-bookings'] })
    },
  })
}

export const useUpdateBookingStatus = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBookingStatusDto }) => api.updateBookingStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}

export const useUpdateBooking = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateBookingDto }) => api.updateBooking(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] })
      queryClient.invalidateQueries({ queryKey: ['user-bookings'] })
    },
  })
}

// =======================
// 📧 MAIL QUERIES
// =======================

export const useSendMail = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: { to: string; subject: string; text: string; html?: string }) =>
      api.sendEmail(data.to, data.subject, data.text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['send-mail'] })
    },
  })
}

// =======================
// 🎉 EVENT QUERIES
// =======================


// Get all events
export const useEvents = () => {
  const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
  const buildImageUrl = (input?: string) => {
    if (!input) return undefined
    if (/^https?:\/\//i.test(input)) return input
    let path = input.trim()
    if (path.startsWith('/api/uploads/')) {
      path = path.replace(/^\/api/, '')
    }
    if (path.startsWith('/uploads/')) return `${BASE_URL}${path}`
    if (path.startsWith('uploads/')) return `${BASE_URL}/${path}`
    return `${BASE_URL}/uploads/${path}`
  }

  return useQuery({
    queryKey: ['events'],
    queryFn: async () => {
      const list: any[] = await api.getAllEvents()
      // Map backend -> AdminEvents UI shape
      return list.map(ev => ({
        id: ev._id ?? ev.id,
        title: ev.title,
        description: ev.description,
        shortDescription: ev.shortDescription,
        price: Number(ev.price),
        originalPrice: Number(ev.originalPrice ?? ev.price),
        location: ev.location,
        imageUrl: buildImageUrl(ev.image ?? ev.imageUrl),
        packages: ev.packages ?? [],
        addOns: ev.addOns ?? [],
      }))
    },
  })
}

// Get one event by ID
export const useEventById = (id: string) => {
  return useQuery({
    queryKey: ['event', id],
    queryFn: () => api.getEventById(id),
    enabled: !!id,
  })
}

// Create event
export const useCreateEvent = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData: FormData) => api.createEvent(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
    },
  })
}

// Update event
export const useUpdateEvent = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
      api.updateEvent(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      queryClient.invalidateQueries({ queryKey: ['event'] })
    },
  })
}

// Delete event
export const useDeleteEvent = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => api.deleteEvent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
    },
  })
}
