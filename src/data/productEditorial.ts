import { EXTENSIONS_EDITORIAL } from './editorial/extensionsEditorial';
import { APPS_EDITORIAL } from './editorial/appsEditorial';
import type { ProductEditorialContent } from './productEditorialTypes';

export type { ProductEditorialContent, ProductFaqItem } from './productEditorialTypes';

export const PRODUCT_EDITORIAL_MAP: Record<string, ProductEditorialContent> = {
  ...EXTENSIONS_EDITORIAL,
  ...APPS_EDITORIAL,
};

export function getProductEditorial(projectId: string): ProductEditorialContent | undefined {
  return PRODUCT_EDITORIAL_MAP[projectId];
}
