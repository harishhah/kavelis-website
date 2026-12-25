import type { Dictionary } from '@/i18n/en'

/**
 * Non-translatable configuration for the seven service categories and the process.
 * All visible copy lives in the i18n dictionaries under matching keys.
 */

export type PillarId = keyof Dictionary['home']['whatWeDo']['pillars']
export type ServiceId = keyof Dictionary['services']

export interface PillarConfig {
  id: PillarId
  /** Service page for the category. */
  main: ServiceId
  /** Related service pages listed under it. */
  also: ServiceId[]
}

export const pillars: PillarConfig[] = [
  { id: 'software', main: 'custom-software-development', also: ['maintenance-support'] },
  { id: 'web', main: 'custom-web-applications', also: ['ecommerce-development'] },
  { id: 'data', main: 'business-intelligence-analytics', also: [] },
  { id: 'automation', main: 'business-automation', also: [] },
  { id: 'saas', main: 'saas-product-development', also: [] },
  { id: 'integration', main: 'api-system-integrations', also: [] },
  { id: 'ai', main: 'ai-enabled-solutions', also: [] },
]

/** Published projects that show a service in use. Services without one simply show none. */
export const serviceProjects: Partial<Record<ServiceId, string[]>> = {
  'custom-software-development': ['hydroseal-erp'],
  'custom-web-applications': ['halal-world-depot', 'inkline-apparel'],
  'ecommerce-development': ['show-tote', 'skinnydipped', 'halal-world-depot', 'inkline-apparel'],
  'business-intelligence-analytics': ['fleet-cost-maintenance-dashboard', 'regional-sales-dashboard'],
}

export type ProcessStepId = keyof Dictionary['home']['process']['steps']
export const processOrder: ProcessStepId[] = ['understand', 'identify', 'define', 'build', 'deploy', 'support']

export const solutionLinks = [
  { id: 'hr', to: '/products/hr-employee-management-system' },
  { id: 'inventory', to: '/products/inventory-management-system' },
  { id: 'kpi', to: '/products/business-kpi-dashboard' },
  { id: 'saas', to: '/services/saas-product-development' },
] as const
