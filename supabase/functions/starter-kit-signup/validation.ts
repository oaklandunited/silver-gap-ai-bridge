import { z } from 'zod'
export const starterKitSignupSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255).transform(value => value.toLowerCase()),
  submissionId: z.string().uuid(),
  website: z.string().max(200).optional().default(''),
}).strict()
