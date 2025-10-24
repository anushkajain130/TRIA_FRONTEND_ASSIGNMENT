import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import styles from './AddContactDialog.module.css'
import type { NewContact } from '@/types/contact'
import { NewContactSchema } from '@/types/contact'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createContact } from '@/api/contacts'
import { useUI } from '@/store/ui'
import { useState } from 'react'

export function AddContactDialog() {
  const { isAddOpen, closeAdd } = useUI()
  const qc = useQueryClient()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<NewContact>({
    resolver: zodResolver(NewContactSchema),
    defaultValues: { name: '', email: '', phone: '', avatarUrl: '' }
  })

  const mutation = useMutation({
    mutationFn: createContact,
    onSuccess: async () => {
      // invalidate *all* contact queries (['contacts', ...])
      await qc.invalidateQueries({ predicate: (q) => Array.isArray(q.queryKey) && q.queryKey[0] === 'contacts' })
      reset()
      setSubmitError(null)
      closeAdd()
    },
    onError: (err: unknown) => {
      setSubmitError(err instanceof Error ? err.message : 'Failed to save contact')
    }
  })

  if (!isAddOpen) return null

  return (
    <div className={styles.backdrop} role="dialog" aria-modal>
      <form
        className={styles.panel}
        onSubmit={handleSubmit(async (data) => {
          setSubmitError(null)
          await mutation.mutateAsync(data)
        })}
      >
        <h2 style={{ marginTop: 0 }}>Add Contact</h2>

        <div className={styles.row}>
          <label htmlFor="name">Name</label>
          <input id="name" className={styles.input} {...register('name')} />
          {errors.name && <span className={styles.error}>{errors.name.message}</span>}
        </div>

        <div className={styles.row}>
          <label htmlFor="email">Email</label>
          <input id="email" className={styles.input} {...register('email')} />
          {errors.email && <span className={styles.error}>{errors.email.message}</span>}
        </div>

        <div className={styles.row}>
          <label htmlFor="phone">Phone</label>
          <input id="phone" className={styles.input} {...register('phone')} />
          {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
        </div>

        <div className={styles.row}>
          <label htmlFor="avatarUrl">Avatar URL (optional)</label>
          <input id="avatarUrl" className={styles.input} {...register('avatarUrl')} />
          {errors.avatarUrl && <span className={styles.error}>{errors.avatarUrl.message}</span>}
        </div>

        {submitError && <div className={styles.error}>{submitError}</div>}

        <div className={styles.actions}>
          <button type="button" className={styles.button} onClick={() => closeAdd()}>Cancel</button>
          <button disabled={isSubmitting} className={`${styles.button} ${styles.primary}`}>
            {isSubmitting ? 'Saving...' : 'Save Contact'}
          </button>
        </div>
      </form>
    </div>
  )
}
