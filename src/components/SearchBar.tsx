import { useState } from 'react'
import styles from './SearchBar.module.css'

type Props = {
  defaultValue?: string
  onChange: (value: string) => void
}

export function SearchBar({ defaultValue = '', onChange }: Props) {
  const [value, setValue] = useState(defaultValue)

  return (
    <div className={styles.wrapper}>
      <input
        aria-label="Search contacts"
        className={styles.input}
        type="search"
        placeholder="Search by name..."
        value={value}
        onChange={(e) => {
          const v = e.target.value
          setValue(v)
          onChange(v)
        }}
      />
      <button className={styles.button} onClick={() => { setValue(''); onChange('') }}>
        Clear
      </button>
    </div>
  )
}
