import type { ServiceId } from '@/data/home'

export type WorldId = 'software' | 'ai' | 'saas' | 'automation' | 'data' | 'innovation'

export interface World {
  id: WorldId
  /** Sky colour at the centre of this world. Neighbours blend into each other. */
  sky: string
  services: ServiceId[]
}

/** The homepage journey, in order. */
export const worlds: World[] = [
  { id: 'software', sky: '#141B33', services: ['custom-software-development', 'full-stack-development', 'erp-development'] },
  { id: 'ai', sky: '#1C1B38', services: ['ai-enabled-solutions'] },
  { id: 'saas', sky: '#10243A', services: ['saas-product-development', 'custom-web-applications'] },
  { id: 'automation', sky: '#221D2B', services: ['business-automation', 'api-system-integrations'] },
  { id: 'data', sky: '#0F2233', services: ['business-intelligence-analytics'] },
  { id: 'innovation', sky: '#1D2036', services: ['wordpress-development', 'ecommerce-development', 'maintenance-support'] },
]

/** Service pages show the diagram of the world they belong to. */
const pageWorlds: Partial<Record<string, WorldId>> = {
  'custom-software-development': 'software',
  'full-stack-development': 'software',
  'erp-development': 'data',
  'custom-web-applications': 'software',
  'maintenance-support': 'innovation',
  'ai-enabled-solutions': 'ai',
  'saas-product-development': 'saas',
  'business-automation': 'automation',
  'api-system-integrations': 'automation',
  'business-intelligence-analytics': 'data',
}

export const worldForService = (id: string): WorldId => pageWorlds[id] ?? 'innovation'
