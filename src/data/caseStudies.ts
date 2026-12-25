import type { CaseStudy } from '@/types'

/**
 * Case studies.
 *
 * HydroSeal ERP is described by scope only: empty lists hide their sections until
 * the technologies, approach, and outcomes have been verified.
 *
 * The two Power BI reports are Kavelis work samples, published to show
 * dashboard design, data modelling, and reporting capability. Dashboard
 * screenshots come from the reports themselves.
 *
 * Honesty rules:
 * - Figures quoted in features and outcomes are the values shown in the
 *   dashboard dataset. They are not Kavelis business results, revenue claims,
 *   or client performance claims.
 * - No client is named, no deployment is claimed, and no permission statement
 *   is published. If a project is later confirmed and cleared for publication,
 *   add the verified details here and set `isPlaceholder` accordingly.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: 'hydroseal-erp',
    title: 'HydroSeal ERP',
    category: 'Business management platform',
    summary:
      'A business management platform that brings dashboards, sales, finance, projects, inventory, procurement, and employee management into one system.',
    clientLabel: 'Custom ERP',
    overview:
      'HydroSeal ERP covers the working life of a business in one place, from the sale through projects, purchasing, stock, and people, with dashboards and reporting across all of it.',
    challenge:
      'A project touches almost every part of a company. When sales, purchasing, stock, and staffing are tracked separately, the same details are entered again at each step and nobody has the full picture.',
    solution:
      'One platform with a module for each area of the business, working from shared data. Dashboards and reports read from the same records the teams use every day.',
    features: [
      'Business dashboards',
      'Sales and finance',
      'Projects and operations',
      'Inventory and procurement',
      'Employee management',
      'Reporting',
      'Business workflows that run across modules',
    ],
    approach: [],
    technologies: [],
    outcomes: [],
    isPlaceholder: false,
  },
  {
    id: 'fleet-cost-maintenance-dashboard',
    title: 'Fleet Cost & Maintenance Executive Dashboard',
    category: 'Business intelligence',
    summary:
      'A four-page Power BI executive report covering fleet operating cost, vehicle performance, maintenance spend, and downtime health for a trucking operation.',
    clientLabel: 'Kavelis analytics work sample',
    overview:
      'A fleet operations report built in Power BI Desktop. The brief: give leadership one place to see fuel and maintenance cost, vehicle utilization, driver and route performance, and which vehicles consume the most budget — without waiting for monthly spreadsheet packs.',
    challenge:
      'Fleet costs typically live in separate systems and spreadsheets. Fuel, maintenance, trips, and downtime are reported in isolation, so expensive vehicles, weak routes, and workshop vendors are only discovered after the money is spent.',
    solution:
      'A single Power BI report with four connected pages — Overview, Fleet Performance, Maintenance, and Cost Analysis — driven by a fleet data model with month, year, vehicle-type, and driver slicers on every page.',
    features: [
      'Executive KPI cards: fuel cost, maintenance cost, trips, operating cost, utilization %, KM per liter, cost per km, active trucks',
      'Cost trend over time comparing fuel against maintenance spend',
      'Top five most expensive vehicles and top drivers or routes by trips',
      'Maintenance cost breakdown by type (engine, suspension, AC, electrical, tires, brakes, battery, oil) and by vendor',
      'Fleet performance page: total distance, distance by vehicle type, utilization by fleet number',
      'Vehicle downtime summary with event counts, downtime hours, and a Good / Poor health status flag',
      'Trip map with location heat and month and year slicers on all pages',
    ],
    approach: [
      'Modelled fleet, trip, maintenance, and vendor data into a star schema',
      'Defined DAX measures for cost, utilization, and downtime KPIs',
      'Built the four report pages in priority order: executive overview first, detail pages after',
      'Added slicers, top-N visuals, and map layers, then cross-checked calculated totals against the dataset used to build the report',
    ],
    technologies: ['Power BI', 'DAX', 'Data modeling', 'Mapping visuals'],
    outcomes: [
      'Four connected report pages reading from one shared data model',
      'Month, year, vehicle-type, and driver filtering available on every page',
      'Vehicle health flags (Good / Poor) derived from downtime events and hours',
      'Cost-driver visibility: maintenance by type and vendor, top expensive vehicles, route and driver leaderboards',
    ],
    image: '/fleet-cost-maintenance.png',
    isPlaceholder: false,
  },
  {
    id: 'regional-sales-dashboard',
    title: 'Regional Sales Overview Dashboard',
    category: 'Sales analytics',
    summary:
      'A one-page Power BI sales overview comparing current-year against previous-year revenue, profit, and quantity across four US regions — with monthly trends and a state map.',
    clientLabel: 'Kavelis analytics work sample',
    overview:
      'A sales overview report designed to give leadership a fast read on how each US region performs against the previous year — sales, profit, and quantity in one interactive page.',
    challenge:
      'Regional performance is often reviewed from static monthly exports. Comparing current year to previous year, spotting which regions carry growth, and seeing profit against revenue direction requires manual spreadsheet work every cycle.',
    solution:
      'A single-page Power BI dashboard with region cards (current-year sales with previous-year reference and monthly sparklines), an interactive US state map, and a region matrix with year-over-year sales, profit, and quantity — filtered by a year slicer.',
    features: [
      'Four region cards (South, Central, East, West) with current-year sales, previous-year sales, and 12-month sparklines',
      'Interactive US state map tied to the region view',
      'Region matrix comparing current year against previous year for sales, profit, and quantity with year-over-year percentages',
      'Totals row comparing the two years for sales, profit, and units sold',
      'Year slicer covering the available reporting years and a measure selector for Sales, Profit, or Quantity',
    ],
    approach: [
      'Consolidated order data into a region-friendly model with current-year and previous-year measures',
      'Built year-over-year comparison logic in DAX, including the no-prior-year edge case for the earliest year in the dataset',
      'Designed the page for one-glance regional reading: cards, then map, then detail matrix',
      'Cross-checked regional totals and year-over-year percentages against the source dataset',
    ],
    technologies: ['Power BI', 'DAX', 'Data modeling'],
    outcomes: [
      'Single-page regional view of sales, profit, and quantity with year-over-year comparison',
      'Interactive filtering by year, region, and measure',
      'Transparent year-over-year calculations, including correct handling when no previous-year data exists',
      'Monthly sparklines per region so trend direction is visible without leaving the page',
    ],
    image: '/sales-overview.png',
    isPlaceholder: false,
  },
]
