import type { Dictionary } from '@/i18n/en'

/**
 * Non-translatable configuration for services and the process.
 * All visible copy lives in the i18n dictionaries under matching keys.
 */

export type PillarId = keyof Dictionary['home']['whatWeDo']['pillars']
export type ServiceId = keyof Dictionary['services']

export interface PillarConfig {
  id: PillarId
  /** Service whose page shows this problem statement. */
  main: ServiceId
}

export const pillars: PillarConfig[] = [
  { id: 'software', main: 'custom-software-development' },
  { id: 'web', main: 'custom-web-applications' },
  { id: 'data', main: 'business-intelligence-analytics' },
  { id: 'automation', main: 'business-automation' },
  { id: 'saas', main: 'saas-product-development' },
  { id: 'integration', main: 'api-system-integrations' },
  { id: 'ai', main: 'ai-enabled-solutions' },
]

export type ServiceGroupId = keyof Dictionary['serviceGroups']

/** Every service page, by practice area. Drives menus, /services, related links, and prerendering. */
export const serviceGroups: { id: ServiceGroupId; services: ServiceId[] }[] = [
  {
    id: 'software',
    services: [
      'custom-software-development',
      'erp-development',
      'full-stack-development',
      'saas-product-development',
      'custom-web-applications',
      'business-automation',
      'ai-enabled-solutions',
      'business-intelligence-analytics',
      'api-system-integrations',
      'maintenance-support',
    ],
  },
  {
    id: 'wordpress',
    services: [
      'wordpress-development',
      'wordpress-website-redesign',
      'elementor-website-design',
      'wordpress-plugin-development',
      'woocommerce-development',
      'ecommerce-development',
      'wordpress-speed-optimization',
      'wordpress-maintenance-security',
    ],
  },
  {
    id: 'marketing',
    services: [
      'digital-marketing',
      'seo-services',
      'google-ads-management',
      'meta-ads-management',
      'social-media-marketing',
      'content-marketing',
      'conversion-rate-optimization',
    ],
  },
]

/** Published projects that show a service in use. Services without one simply show none. */
export const serviceProjects: Partial<Record<ServiceId, string[]>> = {
  'custom-software-development': ['hydroseal-erp'],
  'erp-development': ['hydroseal-erp'],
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
