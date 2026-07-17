import { createBucketClient } from '@cosmicjs/sdk'
import type { Page, Solution, CaseStudy, Equipment } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render metafield values in JSX
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

// Pages
export async function getPage(slug: string): Promise<Page | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'pages', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as Page
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch page')
  }
}

// Solutions
export async function getSolutions(): Promise<Solution[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'solutions' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Solution[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch solutions')
  }
}

export async function getSolution(slug: string): Promise<Solution | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'solutions', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as Solution
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch solution')
  }
}

// Case Studies
export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'case-studies' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as CaseStudy[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch case studies')
  }
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'case-studies', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as CaseStudy
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch case study')
  }
}

// Equipment
export async function getEquipmentList(): Promise<Equipment[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'equipment' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Equipment[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch equipment')
  }
}

export async function getEquipment(slug: string): Promise<Equipment | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'equipment', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as Equipment
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch equipment item')
  }
}