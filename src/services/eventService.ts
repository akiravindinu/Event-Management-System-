const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"; // base server URL
const API_URL = `${BASE_URL}/api/events`;

export interface EventItem {
  _id: string;
  title: string;
  description: string;
  shortDescription?: string;
  price: number;
  originalPrice?: number;
  location?: string;
  image?: string; // full URL for frontend
  packages?: { name: string; price: number; description?: string }[];
  addOns?: { name: string; price: number; description?: string }[];
}

// Helper to normalize backend image field to a full URL
function buildImageUrl(input?: string) {
  if (!input) return undefined;

  // If already an absolute URL, return as-is
  if (/^https?:\/\//i.test(input)) return input;

  // Normalize cases:
  // - '/uploads/abc.jpg' => BASE_URL + '/uploads/abc.jpg'
  // - '/api/uploads/abc.jpg' => BASE_URL + '/uploads/abc.jpg'
  // - 'uploads/abc.jpg'  => BASE_URL + '/uploads/abc.jpg'
  // - 'abc.jpg'          => BASE_URL + '/uploads/abc.jpg'
  let path = input.trim();
  // strip any leading base path like '/api'
  if (path.startsWith('/api/uploads/')) {
    path = path.replace(/^\/api/, ''); // remove leading '/api'
  }
  if (path.startsWith("/uploads/")) {
    return `${BASE_URL}${path}`;
  }
  if (path.startsWith("uploads/")) {
    return `${BASE_URL}/${path}`;
  }
  // default to inside /uploads
  return `${BASE_URL}/uploads/${path}`;
}

// Fetch all events
export async function fetchEvents(): Promise<EventItem[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`Failed to fetch events: ${res.status} ${res.statusText}`);
  const data: EventItem[] = await res.json();

  // Map image filenames to full URLs
  return data.map(ev => ({
    ...ev,
    image: buildImageUrl(ev.image),
  }));
}

// Fetch single event by ID
export async function fetchEventById(id: string): Promise<EventItem> {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch event: ${res.status} ${res.statusText}`);
  const ev: EventItem = await res.json();
  ev.image = buildImageUrl(ev.image);
  return ev;
}

// Create a new event
export async function createEvent(formData: FormData, token?: string | null): Promise<EventItem> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: formData,
  });
  if (!res.ok) throw new Error(`Failed to create event: ${res.status} ${res.statusText}`);
  const ev: EventItem = await res.json();
  ev.image = buildImageUrl(ev.image);
  return ev;
}

// Update an existing event
export async function updateEvent(id: string, formData: FormData, token?: string | null): Promise<EventItem> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: formData,
  });
  if (!res.ok) throw new Error(`Failed to update event: ${res.status} ${res.statusText}`);
  const ev: EventItem = await res.json();
  ev.image = buildImageUrl(ev.image);
  return ev;
}

// Delete an event
export async function deleteEvent(id: string, token?: string | null): Promise<{ message: string }> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  if (!res.ok) throw new Error(`Failed to delete event: ${res.status} ${res.statusText}`);
  return res.json();
}
