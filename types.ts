// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Image/file metafield shape
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Pages
export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    hero_heading?: string;
    hero_subheading?: string;
    hero_image?: CosmicImage;
    body_content?: string;
    cta_text?: string;
    cta_link?: string;
  };
}

// Solutions
export interface Solution extends CosmicObject {
  type: 'solutions';
  metadata: {
    name?: string;
    short_description?: string;
    overview?: string;
    featured_image?: CosmicImage;
    key_benefits?: string;
    industry?: string;
  };
}

// Case Studies
export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    title?: string;
    client?: string;
    location?: string;
    featured_image?: CosmicImage;
    challenge?: string;
    solution_provided?: string;
    results?: string;
    related_solution?: Solution;
  };
}

// Equipment
export interface Equipment extends CosmicObject {
  type: 'equipment';
  metadata: {
    name?: string;
    model_number?: string;
    description?: string;
    image?: CosmicImage;
    gallery?: CosmicImage[];
    category?: string;
    daily_rate?: number;
    weekly_rate?: number;
    available?: boolean;
    specifications?: string;
  };
}

// Quote Requests
export type QuoteStatus = 'New' | 'In Progress' | 'Quoted' | 'Closed';

export interface QuoteRequest extends CosmicObject {
  type: 'quote-requests';
  metadata: {
    full_name?: string;
    company?: string;
    email?: string;
    phone?: string;
    project_details?: string;
    rental_duration?: string;
    equipment_interest?: string;
    status?: QuoteStatus;
  };
}

// API response type
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isSolution(obj: CosmicObject): obj is Solution {
  return obj.type === 'solutions';
}

export function isCaseStudy(obj: CosmicObject): obj is CaseStudy {
  return obj.type === 'case-studies';
}

export function isEquipment(obj: CosmicObject): obj is Equipment {
  return obj.type === 'equipment';
}