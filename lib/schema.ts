import { z } from 'zod';

export const StudSizeSchema = z.object({
  key: z.string(),
  display: z.string(),
  description: z.string().optional(),
});

export const StudSizesDataSchema = z.object({
  source: z.string(),
  studSizes: z.array(StudSizeSchema),
});

export const LubricantSchema = z.object({
  key: z.string(),
  display: z.string(),
  f: z.number(),
  group: z.string().optional(),
  tempLimitF: z.number().nullable().optional(),
  description: z.string().nullable().optional(),
});

export const LubricantsDataSchema = z.object({
  source: z.string(),
  lubricants: z.array(LubricantSchema),
});

export const TorqueTableDataSchema = z.object({
  source: z.string(),
  yieldPercent: z.number(),
  notes: z.string().optional(),
  data: z.record(
    z.string(),
    z.record(z.string(), z.number())
  ),
});

export const TtCardTorqueEntrySchema = z.object({
  f: z.number(),
  torqueFtLbs: z.number(),
});

export const TtCardStudSizeSchema = z.object({
  nutAcrossFlats: z.object({
    regularHex: z.string(),
    heavyHex: z.string(),
  }),
  toolModel: z.string(),
  yieldPercent: z.number().optional(),
  torquesByLubricant: z.record(z.string(), TtCardTorqueEntrySchema).nullable(),
  notes: z.string().optional(),
});

export const TtCardDataSchema = z.object({
  source: z.string(),
  meta: z.object({
    brand: z.string(),
    units: z.string(),
    studMaterial: z.string(),
    yieldPercentDefault: z.number(),
    notes: z.string().optional(),
  }),
  studSizes: z.record(z.string(), TtCardStudSizeSchema),
});

export type StudSize = z.infer<typeof StudSizeSchema>;
export type StudSizesData = z.infer<typeof StudSizesDataSchema>;
export type Lubricant = z.infer<typeof LubricantSchema>;
export type LubricantsData = z.infer<typeof LubricantsDataSchema>;
export type TorqueTableData = z.infer<typeof TorqueTableDataSchema>;
export type TtCardTorqueEntry = z.infer<typeof TtCardTorqueEntrySchema>;
export type TtCardStudSize = z.infer<typeof TtCardStudSizeSchema>;
export type TtCardData = z.infer<typeof TtCardDataSchema>;