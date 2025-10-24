import { z } from 'zod'

export const ContactSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email'),
  phone: z.string().min(7).max(20),
  avatarUrl: z.string().url().optional().or(z.literal(''))
})
export type Contact = z.infer<typeof ContactSchema>

export const NewContactSchema = ContactSchema.omit({ id: true })
export type NewContact = z.infer<typeof NewContactSchema>

// ✅ Add this
export const ContactArraySchema = z.array(ContactSchema)
