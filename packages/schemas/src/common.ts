import { z } from 'zod';

// Common enums
export const RiskStatusEnum = z.enum(['OPEN', 'ASSESSING', 'MITIGATING', 'ACCEPTED', 'TRANSFERRED', 'CLOSED']);
export const IncidentSeverityEnum = z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);
export const TaskPriorityEnum = z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']);
export const UserRoleEnum = z.enum(['SUPER_ADMIN', 'ADMIN', 'POWER_USER', 'CONTRIBUTOR', 'VIEWER']);

// Common schemas
export const PaginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export const DateRangeSchema = z.object({
  startDate: z.date().optional(),
  endDate: z.date().optional(),
});

export const FilterSchema = z.object({
  businessUnitId: z.string().optional(),
  status: z.string().optional(),
  category: z.string().optional(),
  ownerId: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

// Common types
export type Pagination = z.infer<typeof PaginationSchema>;
export type DateRange = z.infer<typeof DateRangeSchema>;
export type Filter = z.infer<typeof FilterSchema>;
export type RiskStatus = z.infer<typeof RiskStatusEnum>;
export type IncidentSeverity = z.infer<typeof IncidentSeverityEnum>;
export type TaskPriority = z.infer<typeof TaskPriorityEnum>;
export type UserRole = z.infer<typeof UserRoleEnum>;

// Utility schemas
export const IdSchema = z.string().cuid();
export const EmailSchema = z.string().email();
export const NameSchema = z.string().min(1).max(255);
export const DescriptionSchema = z.string().max(1000).optional();

// Response schemas
export const SuccessResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  data: z.any().optional(),
});

export const ErrorResponseSchema = z.object({
  success: z.boolean().default(false),
  error: z.string(),
  code: z.string().optional(),
  details: z.any().optional(),
});

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
