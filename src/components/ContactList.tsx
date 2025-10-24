import { ContactCard } from './ContactCard'
import type { Contact } from '@/types/contact'

type Props = { contacts: Contact[] }

export function ContactList({ contacts }: Props) {
  const list = Array.isArray(contacts) ? contacts : []
  if (!list.length) return <p role="status">No contacts found.</p>
  return (
  <div
    role="list"
    style={{
      display: 'grid',
      gap: 14,
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    }}
  >
    {list.map((c) => (
      <ContactCard
        key={c.id}
        name={c.name}
        email={c.email}
        phone={c.phone}
        avatarUrl={c.avatarUrl}
      />
    ))}
  </div>
)
}
