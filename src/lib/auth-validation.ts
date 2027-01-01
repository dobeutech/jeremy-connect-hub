import { z } from 'zod';

const authSchema = z.object({
  email: z.email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export function getAuthErrors(email: string, password: string, confirmPassword?: string) {
  const result = authSchema.safeParse({ email, password });
  const errors: Record<string, string> = {};

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === 'string') errors[field] = issue.message;
    }
  } else if (confirmPassword !== undefined && password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
}
