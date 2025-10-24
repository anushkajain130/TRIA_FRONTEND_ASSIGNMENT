import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ContactList } from '@/components/ContactList'

describe('ContactList', () => {
  it('renders a message when empty', () => {
    render(<ContactList contacts={[]} />)
    expect(screen.getByRole('status')).toHaveTextContent('No contacts found.')
  })
})
