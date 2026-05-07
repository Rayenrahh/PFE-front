// src/utils/validationSchemas.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\d{8}$/, 'Phone must be 8 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const updateProfileSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  phone: z.string().regex(/^\d{8}$/, 'Phone must be 8 digits'),
});

export const createCourseSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title must be less than 100 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(5000, 'Description must be less than 5000 characters'),
  contentUrl: z.string().url('Invalid URL'),
  contentType: z.enum(['VIDEO', 'DOCUMENT']),
});

export const createCompanySchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  companyAddress: z.string().min(5, 'Address is required'),
  companyDescription: z.string().min(10, 'Description is required'),
  companyEmail: z.string().email('Invalid email'),
  companyFax: z.string().regex(/^\d{8}$/, 'Fax must be 8 digits'),
  statue: z.string().min(1, 'Status is required'),
  companyLogo: z.string().url('Invalid logo URL'),
});

export const adminSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().regex(/^\d{8}$/, 'Phone must be 8 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Type exports
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
export type CreateCourseFormData = z.infer<typeof createCourseSchema>;
export type CreateCompanyFormData = z.infer<typeof createCompanySchema>;
export type AdminFormData = z.infer<typeof adminSchema>;