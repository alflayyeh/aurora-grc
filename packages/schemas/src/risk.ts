import { z } from 'zod';
import { IdSchema, NameSchema, DescriptionSchema, RiskStatusEnum } from './common';

// Risk schemas
export const RiskCreateSchema = z.object({
  title: NameSchema,
  description: DescriptionSchema,
  category: z.string().min(1),
  subCategory: z.string().optional(),
  businessUnitId: IdSchema.optional(),
  ownerId: IdSchema,
  inherentLikelihood: z.number().min(1).max(5),
  inherentImpact: z.number().min(1).max(5),
  residualLikelihood: z.number().min(1).max(5),
  residualImpact: z.number().min(1).max(5),
  velocity: z.number().min(1).max(5).optional(),
  tags: z.array(z.string()).default([]),
});

export const RiskUpdateSchema = RiskCreateSchema.partial().extend({
  id: IdSchema,
  status: RiskStatusEnum.optional(),
});

export const RiskResponseSchema = RiskCreateSchema.extend({
  id: IdSchema,
  status: RiskStatusEnum,
  tenantId: IdSchema,
  businessUnitId: IdSchema.optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  owner: z.object({
    id: IdSchema,
    name: NameSchema,
    email: z.string().email(),
  }),
  businessUnit: z.object({
    id: IdSchema,
    name: NameSchema,
    code: z.string(),
  }).optional(),
  controls: z.array(z.object({
    id: IdSchema,
    name: NameSchema,
    effectiveness: z.number(),
  })).default([]),
  kris: z.array(z.object({
    id: IdSchema,
    name: NameSchema,
    current: z.number().optional(),
    breached: z.boolean(),
  })).default([]),
});

export const RiskListSchema = z.object({
  risks: z.array(RiskResponseSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number(),
});

// KRI schemas
export const KRICreateSchema = z.object({
  riskId: IdSchema,
  name: NameSchema,
  description: DescriptionSchema,
  unit: z.string().min(1),
  current: z.number().optional(),
  thresholdWarn: z.number().optional(),
  thresholdBreach: z.number().optional(),
});

export const KRIUpdateSchema = KRICreateSchema.partial().extend({
  id: IdSchema,
});

export const KRIResponseSchema = KRICreateSchema.extend({
  id: IdSchema,
  tenantId: IdSchema,
  breached: z.boolean(),
  trend: z.array(z.number()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Risk Assessment schemas
export const RiskAssessmentSchema = z.object({
  riskId: IdSchema,
  assessorId: IdSchema,
  assessmentDate: z.date(),
  inherentScore: z.object({
    likelihood: z.number().min(1).max(5),
    impact: z.number().min(1).max(5),
    rationale: z.string(),
  }),
  residualScore: z.object({
    likelihood: z.number().min(1).max(5),
    impact: z.number().min(1).max(5),
    rationale: z.string(),
  }),
  notes: z.string().optional(),
});

// Risk Treatment schemas
export const RiskTreatmentSchema = z.object({
  riskId: IdSchema,
  type: z.enum(['ACCEPT', 'AVOID', 'TRANSFER', 'MITIGATE']),
  description: z.string(),
  status: z.enum(['PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).default('PLANNED'),
  dueDate: z.date().optional(),
  budget: z.number().optional(),
  ownerId: IdSchema.optional(),
});

// Types
export type RiskCreate = z.infer<typeof RiskCreateSchema>;
export type RiskUpdate = z.infer<typeof RiskUpdateSchema>;
export type RiskResponse = z.infer<typeof RiskResponseSchema>;
export type RiskList = z.infer<typeof RiskListSchema>;
export type KRICreate = z.infer<typeof KRICreateSchema>;
export type KRIUpdate = z.infer<typeof KRIUpdateSchema>;
export type KRIResponse = z.infer<typeof KRIResponseSchema>;
export type RiskAssessment = z.infer<typeof RiskAssessmentSchema>;
export type RiskTreatment = z.infer<typeof RiskTreatmentSchema>;
