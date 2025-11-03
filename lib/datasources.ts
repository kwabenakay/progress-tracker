import type { Sector } from './types'

export const sectors: Sector[] = [
  {
    slug: 'health',
    title: 'Health',
    indicators: [
      {
        id: 'hospital_beds_per_1k',
        name: 'Hospital beds (per 1,000 people)',
        unit: 'beds/1k',
        source: 'World Bank',
        fetch: {
          kind: 'worldbank',
          indicatorCode: 'SH.MED.BEDS.ZS',
          country: 'GHA',
          revalidateSeconds: 86400,
        },
      },
      {
        id: 'immunization_dpt3',
        name: 'Immunization, DPT (% of children ages 12-23 months)',
        unit: '%',
        source: 'World Bank',
        fetch: {
          kind: 'worldbank',
          indicatorCode: 'SH.IMM.IDPT',
          country: 'GHA',
          revalidateSeconds: 86400,
        },
      },
    ],
  },
  {
    slug: 'energy',
    title: 'Energy',
    indicators: [
      {
        id: 'electricity_access',
        name: 'Access to electricity (% of population)',
        unit: '%',
        source: 'World Bank',
        fetch: {
          kind: 'worldbank',
          indicatorCode: 'EG.ELC.ACCS.ZS',
          country: 'GHA',
          revalidateSeconds: 86400,
        },
      },
    ],
  },
  {
    slug: 'education',
    title: 'Education',
    indicators: [
      {
        id: 'primary_enrollment',
        name: 'School enrollment, primary (% gross)',
        unit: '%',
        source: 'World Bank',
        fetch: {
          kind: 'worldbank',
          indicatorCode: 'SE.PRM.ENRR',
          country: 'GHA',
          revalidateSeconds: 86400,
        },
      },
    ],
  },
  {
    slug: 'economy',
    title: 'Economy / Finance',
    indicators: [
      {
        id: 'gdp_growth',
        name: 'GDP growth (annual %)',
        unit: '%',
        source: 'World Bank',
        fetch: {
          kind: 'worldbank',
          indicatorCode: 'NY.GDP.MKTP.KD.ZG',
          country: 'GHA',
          revalidateSeconds: 86400,
        },
      },
    ],
  },
  {
    slug: 'infrastructure',
    title: 'Infrastructure',
    indicators: [
      {
        id: 'infrastructure_projects',
        name: 'Infrastructure Projects Map',
        source: 'Ministry of Roads & Highways / World Bank',
        description: 'Ongoing and completed infrastructure projects across Ghana',
        fetch: {
          kind: 'geojson',
          url: '/data/infrastructure.json',
          revalidateSeconds: 3600,
        },
      },
    ],
  },
  { slug: 'water', title: 'Water & Sanitation', indicators: [] },
  {
    slug: 'environment',
    title: 'Environment & Climate',
    indicators: [
      {
        id: 'air_quality_stations',
        name: 'Air Quality & Environmental Monitoring',
        source: 'EPA / Remote Sensing',
        description: 'Air quality monitoring stations and environmental data points',
        fetch: {
          kind: 'geojson',
          url: '/data/environment.json',
          revalidateSeconds: 3600,
        },
      },
    ],
  },
  { slug: 'agriculture', title: 'Agriculture', indicators: [] },
  { slug: 'transport', title: 'Transport', indicators: [] },
  { slug: 'ict', title: 'ICT / Digital', indicators: [] },
  { slug: 'governance', title: 'Governance & Procurement', indicators: [] },
]
