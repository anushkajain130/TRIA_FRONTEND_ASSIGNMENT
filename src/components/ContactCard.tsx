import styles from './ContactCard.module.css'

type Props = {
  name: string
  email: string
  phone: string
  avatarUrl?: string
}

function initials(name: string) {
  return name.split(' ').map(n => n[0]?.toUpperCase() ?? '').slice(0,2).join('')
}

export function ContactCard({ name, email, phone, avatarUrl }: Props) {
  return (
    <article className={styles.card} role="listitem">
      {avatarUrl ? (
        <img alt={name} src={avatarUrl} className={styles.avatar} />
      ) : (
        <div aria-hidden className={styles.avatar}>{initials(name)}</div>
      )}
      <div>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.meta}>{email}</p>
        <p className={styles.meta}>{phone}</p>
      </div>
    </article>
  )
}
