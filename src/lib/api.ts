// Shared API client for frontend use
const API_BASE = '';

export interface Animal {
  id: number;
  name: string;
  species: string;
  breed: string;
  age: string;
  birth_date: string | null;
  sex: string;
  sterilized: boolean;
  health_booklet: boolean;
  microchip: boolean;
  health_issues: string;
  diet: string;
  status: string;
  size: string;
  cover_image: string | null;
  created_at: string;
  images: string[];
  // Admin only
  past_history?: string;
}
export type AnimalGroup = 'animali' | 'scuderia';

export interface ContactRequest {
  id: number;
  nome: string;
  email: string;
  telefono: string;
  messaggio: string;
  tipo: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  image_url: string | null;
  images: string[];
  created_at: string;
}

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  activities: string[];
  booking_info: string;
  booking_phone: string;
  cover_image: string | null;
  is_past: boolean;
  created_at: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  activities: string[];
  booking_info: string;
  booking_phone: string;
  cover_image: string | null;
  is_past: boolean;
  created_at: string;
}

// --- Public API ---
export async function fetchAnimals(params?: { group?: AnimalGroup; species?: string; status?: string; size?: string }): Promise<Animal[]> {
  const query = new URLSearchParams();
  if (params?.group) query.set('group', params.group);
  if (params?.species) query.set('species', params.species);
  if (params?.status) query.set('status', params.status);
  if (params?.size) query.set('size', params.size);
  const res = await fetch(`${API_BASE}/api/animals?${query.toString()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Errore nel caricamento degli animali');
  return res.json();
}

export async function fetchAnimal(id: number): Promise<Animal> {
  const res = await fetch(`${API_BASE}/api/animals/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Animale non trovato');
  return res.json();
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/api/products`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Errore nel caricamento dei prodotti');
  return res.json();
}

export async function fetchEvents(): Promise<Event[]> {
  const res = await fetch(`${API_BASE}/api/events`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Errore nel caricamento degli eventi');
  return res.json();
}

export async function fetchProjects(): Promise<Project[]> {
  const res = await fetch(`${API_BASE}/api/projects`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Errore nel caricamento dei progetti');
  return res.json();
}

export async function sendContactForm(data: {
  nome: string; email: string; telefono?: string; messaggio: string; tipo?: string;
}): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore invio messaggio');
  }
  return res.json();
}

const adminAuthHeaders = (token?: string): HeadersInit =>
  token ? { Authorization: `Bearer ${token}` } : {};

// --- Admin API ---
export async function adminLogin(password: string): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Login fallito');
  }
  return res.json();
}

export async function adminLogout(): Promise<void> {
  await fetch(`${API_BASE}/api/admin/logout`, {
    method: 'POST',
    credentials: 'include',
  });
}

export async function adminFetchAnimals(token?: string, group?: AnimalGroup): Promise<Animal[]> {
  const query = new URLSearchParams();
  if (group) query.set('group', group);
  const suffix = query.toString() ? `?${query.toString()}` : '';

  const res = await fetch(`${API_BASE}/api/admin/animals${suffix}`, {
    headers: adminAuthHeaders(token),
    credentials: 'include',
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Non autorizzato');
  return res.json();
}

export async function adminCreateAnimal(formData: FormData, token?: string): Promise<{ id: number }> {
  const res = await fetch(`${API_BASE}/api/admin/animals`, {
    method: 'POST',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore creazione animale');
  }
  return res.json();
}

export async function adminUpdateAnimal(id: number, formData: FormData, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/animals/${id}`, {
    method: 'PUT',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore aggiornamento animale');
  }
}

export async function adminDeleteAnimal(id: number, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/animals/${id}`, {
    method: 'DELETE',
    headers: adminAuthHeaders(token),
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Errore eliminazione animale');
}

export async function adminFetchContacts(token?: string): Promise<ContactRequest[]> {
  const res = await fetch(`${API_BASE}/api/admin/contacts`, {
    headers: adminAuthHeaders(token),
    credentials: 'include',
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Non autorizzato');
  return res.json();
}

export async function adminDeleteContact(id: number, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/contacts/${id}`, {
    method: 'DELETE',
    headers: adminAuthHeaders(token),
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Errore eliminazione messaggio');
}

export async function adminFetchProducts(token?: string): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/api/admin/products`, {
    headers: adminAuthHeaders(token),
    credentials: 'include',
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Non autorizzato');
  return res.json();
}

export async function adminCreateProduct(formData: FormData, token?: string): Promise<{ id: number }> {
  const res = await fetch(`${API_BASE}/api/admin/products`, {
    method: 'POST',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore creazione prodotto');
  }
  return res.json();
}

export async function adminUpdateProduct(id: number, formData: FormData, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/products/${id}`, {
    method: 'PUT',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore aggiornamento prodotto');
  }
}

export async function adminDeleteProduct(id: number, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/products/${id}`, {
    method: 'DELETE',
    headers: adminAuthHeaders(token),
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Errore eliminazione prodotto');
}

export async function adminFetchEvents(token?: string): Promise<Event[]> {
  const res = await fetch(`${API_BASE}/api/admin/events`, {
    headers: adminAuthHeaders(token),
    credentials: 'include',
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Non autorizzato');
  return res.json();
}

export async function adminCreateEvent(formData: FormData, token?: string): Promise<{ id: number }> {
  const res = await fetch(`${API_BASE}/api/admin/events`, {
    method: 'POST',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore creazione evento');
  }
  return res.json();
}

export async function adminUpdateEvent(id: number, formData: FormData, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/events/${id}`, {
    method: 'PUT',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore aggiornamento evento');
  }
}

export async function adminDeleteEvent(id: number, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/events/${id}`, {
    method: 'DELETE',
    headers: adminAuthHeaders(token),
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Errore eliminazione evento');
}

export async function adminFetchProjects(token?: string): Promise<Project[]> {
  const res = await fetch(`${API_BASE}/api/admin/projects`, {
    headers: adminAuthHeaders(token),
    credentials: 'include',
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Non autorizzato');
  return res.json();
}

export async function adminCreateProject(formData: FormData, token?: string): Promise<{ id: number }> {
  const res = await fetch(`${API_BASE}/api/admin/projects`, {
    method: 'POST',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore creazione progetto');
  }
  return res.json();
}

export async function adminUpdateProject(id: number, formData: FormData, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/projects/${id}`, {
    method: 'PUT',
    headers: adminAuthHeaders(token),
    credentials: 'include',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Errore aggiornamento progetto');
  }
}

export async function adminDeleteProject(id: number, token?: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/admin/projects/${id}`, {
    method: 'DELETE',
    headers: adminAuthHeaders(token),
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Errore eliminazione progetto');
}
