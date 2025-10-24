import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchContacts } from '@/api/contacts'
import { SearchBar } from '@/components/SearchBar'
import { ContactList } from '@/components/ContactList'
import { Loader } from '@/components/Loader'
import { AddContactDialog } from '@/components/AddContactDialog'
import styles from './ContactsPage.module.css'
import { useUI } from '@/store/ui'

export default function ContactsPage() {
  const [search, setSearch] = useState('')
  const { openAdd } = useUI()

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['contacts', search],
    queryFn: () => fetchContacts(search),
    staleTime: 30_000
  })

  const contacts = useMemo(() => (Array.isArray(data) ? data : []), [data])

  return (
    <div className={styles.container}>
  <div className={styles.header}>
    <h1 className={styles.title}>Contacts</h1>
    <div className={styles.toolbar}>
      <SearchBar onChange={setSearch} />
      <button className={styles.addBtn} onClick={openAdd}>+ Add</button>
    </div>
  </div>
      {isLoading && <Loader />}
      {isError && <p role="alert">Error: {(error as Error).message}</p>}
      {!isLoading && !isError && <ContactList contacts={contacts} />}
      <AddContactDialog />
    </div>
  )
}
