/**
 * Types for Demo Product Management
 */

export interface DemoProductItem {
  ItemId: string;
  Name: string;
  Price: number;
  Stock: number;
  CreatedBy: string;
  CreatedDate: string;
  LastUpdatedBy: string;
  LastUpdatedDate: string;
  IsDeleted: boolean;
  Language: string;
  OrganizationIds: string[];
}

export interface GetDemoProductResponse {
  DemoProducts: {
    items: DemoProductItem[];
    totalCount: number;
    pageInfo?: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
      startCursor: string;
      endCursor: string;
    };
  };
}

export interface AddDemoProductInput {
  Name: string;
  Price: number;
  Stock: number;
}

export interface AddDemoProductParams {
  input: AddDemoProductInput;
}

export interface AddDemoProductResponse {
  insertDemoProduct: {
    itemId: string;
    totalImpactedData: number;
    acknowledged: boolean;
  };
}

// Zod schema for form validation
import * as z from 'zod';

export const DemoProductSchema = z.object({
  Name: z.string().min(1, 'This field is required'),
  Price: z.number({ invalid_type_error: 'Must be a number' }).min(0, 'Must be >= 0'),
  Stock: z.number({ invalid_type_error: 'Must be a number' }).int('Must be an integer').min(0, 'Must be >= 0'),
});

export type DemoProductFormData = z.infer<typeof DemoProductSchema>;


