export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  imageUrl?: string;
  isUpcoming: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
}

export type SponsorTier = 'Gold' | 'Silver' | 'Bronze';

export interface Sponsor {
  id: string;
  name: string;
  tier: SponsorTier;
  description: string;
  websiteUrl: string;
  logoUrl?: string;
}

export interface NavItem {
  label: string;
  href: string;
}