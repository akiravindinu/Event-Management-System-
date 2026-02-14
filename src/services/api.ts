import type {
  LoginDto,
  RegisterDto,
  AdminLoginDto,
  AdminRegisterDto,
  BookingDto,
  UpdateBookingDto,
  UpdateBookingStatusDto
} from './types'
import { API_URL } from './url'

// Helper for headers
const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
})

// =============================
// 🔐 AUTHENTICATION APIs
// =============================

export async function login(credentials: LoginDto): Promise<{ token: string }> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })
  if (!response.ok) throw new Error('Invalid credentials')
  return response.json()
}

export async function register(data: RegisterDto): Promise<{ token: string }> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Registration failed')
  return response.json()
}

export async function adminLogin(credentials: AdminLoginDto): Promise<{ token: string }> {
  const response = await fetch(`${API_URL}/auth/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })
  if (!response.ok) throw new Error('Invalid admin credentials')
  return response.json()
}

export async function adminRegister(data: AdminRegisterDto): Promise<{ token: string }> {
  const response = await fetch(`${API_URL}/auth/admin/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Admin registration failed')
  return response.json()
}

// =============================
// 👤 USER MANAGEMENT APIs
// =============================

export async function getUser(): Promise<any> {
  const response = await fetch(`${API_URL}/auth/me`, { headers: authHeader() })
  if (!response.ok) throw new Error('Failed to fetch user')
  return response.json()
}

export async function getAllClients(): Promise<any[]> {
  const response = await fetch(`${API_URL}/auth/clients`, { headers: authHeader() })
  if (!response.ok) throw new Error('Failed to fetch clients')
  return response.json()
}

export async function getAllAdmins(): Promise<any[]> {
  const response = await fetch(`${API_URL}/auth/admins`, { headers: authHeader() })
  if (!response.ok) throw new Error('Failed to fetch admins')
  return response.json()
}

export async function deleteUser(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/auth/users/${id}`, {
    method: 'DELETE',
    headers: authHeader(),
  })
  if (!response.ok) throw new Error('Failed to delete user')
}

export async function updateUser(id: string, data: Partial<RegisterDto> & { isAdmin?: boolean }): Promise<any> {
  const response = await fetch(`${API_URL}/auth/users/${id}`, {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Failed to update user')
  return response.json()
}

// =============================
// 📅 BOOKING MANAGEMENT APIs
// =============================

export async function createBooking(data: BookingDto): Promise<any> {
  const response = await fetch(`${API_URL}/bookings`, {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Failed to create booking')
  return response.json()
}

export async function getUserBookings(userId: string): Promise<any[]> {
  const response = await fetch(`${API_URL}/bookings/user/${userId}`, { headers: authHeader() })
  if (!response.ok) throw new Error('Failed to fetch user bookings')
  return response.json()
}

export async function getAllBookings(): Promise<any[]> {
  const response = await fetch(`${API_URL}/bookings`, { headers: authHeader() })
  if (!response.ok) throw new Error('Failed to fetch bookings')
  return response.json()
}

export async function updateBooking(id: string, data: UpdateBookingDto): Promise<any> {
  const response = await fetch(`${API_URL}/bookings/${id}`, {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Failed to update booking')
  return response.json()
}

export async function updateBookingStatus(id: string, data: UpdateBookingStatusDto): Promise<any> {
  const response = await fetch(`${API_URL}/bookings/${id}/status`, {
    method: 'PATCH',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Failed to update booking status')
  return response.json()
}

export async function deleteBooking(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/bookings/${id}`, {
    method: 'DELETE',
    headers: authHeader(),
  })
  if (!response.ok) throw new Error('Failed to delete booking')
}

// =============================
// 📧 EMAIL SERVICE API
// =============================

export async function sendEmail(to: string, subject: string, text: string): Promise<void> {
  const response = await fetch(`${API_URL}/mail`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: to, header: subject, content: text }),
  })
  if (!response.ok) throw new Error('Failed to send email')
}

// =============================
// 🎉 EVENT MANAGEMENT APIs
// =============================

// --- Event APIs ---

export async function getAllEvents(): Promise<any[]> {
  const response = await fetch(`${API_URL}/events`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  })
  if (!response.ok) throw new Error('Failed to fetch events')
  return response.json()
}

export async function getEventById(id: string): Promise<any> {
  const response = await fetch(`${API_URL}/events/${id}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  })
  if (!response.ok) throw new Error('Failed to fetch event')
  return response.json()
}

export async function createEvent(formData: FormData): Promise<any> {
  const response = await fetch(`${API_URL}/events`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    body: formData,
  })
  if (!response.ok) throw new Error('Failed to create event')
  return response.json()
}

export async function updateEvent(id: string, formData: FormData): Promise<any> {
  const response = await fetch(`${API_URL}/events/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    body: formData,
  })
  if (!response.ok) throw new Error('Failed to update event')
  return response.json()
}

export async function deleteEvent(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/events/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  })
  if (!response.ok) throw new Error('Failed to delete event')
}
