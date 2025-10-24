import type { Contact, NewContact } from '@/types/contact'
import { ContactArraySchema, NewContactSchema } from '@/types/contact'

const STORAGE_KEY = 'tria_contacts_v1'

const SEED: Contact[] = [
  { id: crypto.randomUUID(), name: 'Ava Chen',   email: 'ava.chen@example.com',   phone: '+1 555 0100',     avatarUrl: '' },
  { id: crypto.randomUUID(), name: 'Bilal Khan', email: 'bilal.khan@example.com', phone: '+44 20 7946 0958', avatarUrl: '' },
  { id: crypto.randomUUID(), name: 'Carla Gómez',email: 'carla.gomez@example.com',phone: '+34 91 123 4567',  avatarUrl: '' },
  { id: crypto.randomUUID(), name: 'Dev Patel',  email: 'dev.patel@example.com',  phone: '+91 98765 43210',  avatarUrl: '' },
  { id: crypto.randomUUID(), name: 'Eva Müller', email: 'eva.mueller@example.com',phone: '+49 30 123456',    avatarUrl: '' },
]

function seedIfEmpty(): Contact[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
    return SEED
  }
  try {
    const parsed = JSON.parse(raw)
    const safe = ContactArraySchema.safeParse(parsed)
    if (safe.success) return safe.data
  } catch {}
  // if corrupted, reset to seed
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
  return SEED
}

function load(): Contact[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return seedIfEmpty()
  try {
    const parsed = JSON.parse(raw)
    const safe = ContactArraySchema.safeParse(parsed)
    if (safe.success) return safe.data
  } catch {}
  return seedIfEmpty()
}

function save(list: Contact[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export async function fetchContacts(search = ''): Promise<Contact[]> {
  const list = load()
  const q = search.trim().toLowerCase()
  const filtered = q ? list.filter(c => c.name.toLowerCase().includes(q)) : list
  return filtered
}

export async function createContact(input: NewContact): Promise<Contact> {
  const valid = NewContactSchema.parse(input)
  const list = load()
  const newContact: Contact = { id: crypto.randomUUID(), ...valid }
  const updated = [newContact, ...list]
  save(updated)
  return newContact
}

// optional helpers for debugging / resetting
export function clearAllContacts() {
  localStorage.removeItem(STORAGE_KEY)
}
