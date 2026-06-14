import { z } from 'zod';

/**
 * Declarative field schema — this is the "form builder": the form below is rendered
 * and validated entirely from this config, so adding a field is a one-line change.
 */
export type FieldType = 'text' | 'email' | 'number' | 'select';

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  min?: number;
  max?: number;
  required?: boolean;
}

export const agentOnboardingFields: FieldConfig[] = [
  { name: 'fullName', label: 'Full name', type: 'text', placeholder: 'Somchai Wattana', required: true },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'name@company.com', required: true },
  { name: 'region', label: 'Region', type: 'select', options: ['Central', 'North', 'Northeast', 'South'], required: true },
  { name: 'targetPolicies', label: 'Monthly target (policies)', type: 'number', min: 1, max: 500, required: true },
];

/** Build a zod schema from the field config so validation stays in sync with the form. */
export function buildSchema(fields: FieldConfig[]) {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const field of fields) {
    if (field.type === 'email') {
      shape[field.name] = z.string().email('Enter a valid email');
    } else if (field.type === 'number') {
      let n = z.coerce.number();
      if (field.min !== undefined) n = n.min(field.min, `Must be ≥ ${field.min}`);
      if (field.max !== undefined) n = n.max(field.max, `Must be ≤ ${field.max}`);
      shape[field.name] = n;
    } else if (field.type === 'select') {
      shape[field.name] = z.string().min(1, 'Please choose an option');
    } else {
      shape[field.name] = field.required ? z.string().min(1, `${field.label} is required`) : z.string().optional();
    }
  }
  return z.object(shape);
}
