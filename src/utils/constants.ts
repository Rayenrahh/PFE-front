// src/utils/constants.ts

export const API_BASE_URL = 'http://localhost:7070/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  COURSES: '/courses',
  COURSE_DETAIL: '/courses/:id',
  QUIZ: '/quiz/:inscriptionId',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  CERTIFICATES: '/certificates',
  ADMIN: '/admin',
  TRAINER: '/trainer',
  NOT_FOUND: '*',
} as const;

export const ROLE = {
  SUPER_ADMIN: 'ROLE_SUPER_ADMIN',
  ADMIN: 'ROLE_ADMIN',
  TRAINER: 'ROLE_TRAINER',
  USER: 'ROLE_USER',
} as const;

export const QUIZ_PASS_SCORE = 5;

export const CONTENT_TYPES = {
  VIDEO: 'VIDEO',
  DOCUMENT: 'DOCUMENT',
} as const;

export const COMPANY_STATUSES = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
} as const;

export const INSCRIPTION_STATUS = {
  ENROLLED: 'ENROLLED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
} as const;

export const COLORS = {
  primary: '#6366f1',
  secondary: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  success: '#10b981',
  info: '#3b82f6',
} as const;