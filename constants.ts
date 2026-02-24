import { Event, TeamMember, Sponsor } from './types';

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Spring Networking Gala',
    date: 'April 15, 2024 • 6:00 PM',
    location: 'Grand Ballroom, Student Center',
    description: 'Connect with alumni and fellow double degree students in an evening of professional networking.',
    imageUrl: 'https://picsum.photos/800/400?random=1',
    isUpcoming: true,
  },
  {
    id: '2',
    title: 'Tech x Business Workshop',
    date: 'May 2, 2024 • 4:00 PM',
    location: 'Innovation Hub, Room 302',
    description: 'Learn how to leverage your dual skillset in the modern tech landscape with industry leaders.',
    imageUrl: 'https://picsum.photos/800/400?random=2',
    isUpcoming: true,
  },
  {
    id: '3',
    title: 'Annual Hackathon',
    date: 'November 10, 2023',
    location: 'Engineering Hall',
    description: 'A 24-hour hackathon solving real-world business problems with technical solutions.',
    imageUrl: 'https://picsum.photos/800/400?random=3',
    isUpcoming: false,
  },
  {
    id: '4',
    title: 'Welcome Mixer',
    date: 'September 15, 2023',
    location: 'Campus Green',
    description: 'Welcoming our new cohort of double degree students.',
    imageUrl: 'https://picsum.photos/800/400?random=4',
    isUpcoming: false,
  },
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'President',
    bio: 'CS & BBA dual major passionate about fintech and inclusive leadership.',
    imageUrl: 'https://picsum.photos/400/400?random=10',
  },
  {
    id: '2',
    name: 'James Wilson',
    role: 'VP of Events',
    bio: 'Engineering & Economics major who loves organizing impactful community gatherings.',
    imageUrl: 'https://picsum.photos/400/400?random=11',
  },
  {
    id: '3',
    name: 'Priya Patel',
    role: 'VP of Finance',
    bio: 'Math & Finance major ensuring our club resources are managed effectively.',
    imageUrl: 'https://picsum.photos/400/400?random=12',
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'Tech Lead',
    bio: 'Developing our digital presence while studying SE and Marketing.',
    imageUrl: 'https://picsum.photos/400/400?random=13',
  },
];

export const SPONSORS: Sponsor[] = [];

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];