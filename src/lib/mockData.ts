// Mock data for the Digital Twin app

export type ContextType = "conversation" | "about" | "people" | "social" | "calendar" | "files";

export interface ContextItem {
  id: string;
  type: ContextType;
  title: string;
  preview: string;
  source: string;
  tags: string[];
  updatedAt: string;
  pinned?: boolean;
}

export const contextItems: ContextItem[] = [
  {
    id: "c1",
    type: "conversation",
    title: "Sarah — weekend plans",
    preview: "Yeah honestly I'm exhausted, can we push the hike to Sunday morning instead? Coffee first though obviously ☕",
    source: "WhatsApp",
    tags: ["close-friend", "casual"],
    updatedAt: "2h ago",
    pinned: true,
  },
  {
    id: "c2",
    type: "about",
    title: "Writing voice — long-form",
    preview: "I write in fragments. Short sentences. Then a longer one to breathe. I avoid corporate words like 'leverage' or 'utilize'. I use em-dashes — a lot.",
    source: "Manual",
    tags: ["voice", "style"],
    updatedAt: "1d ago",
  },
  {
    id: "c3",
    type: "social",
    title: "Twitter — last 30 days",
    preview: "Mostly threads about tools-for-thought, a few hot takes on AI agents, one post about sourdough that did surprisingly well.",
    source: "Twitter",
    tags: ["public", "professional"],
    updatedAt: "3h ago",
  },
  {
    id: "c4",
    type: "people",
    title: "Marcus — co-founder",
    preview: "Direct, low patience for fluff. Prefers bullet points. Time zone: Berlin. Last spoke about Q2 hiring plan.",
    source: "Manual",
    tags: ["work", "daily"],
    updatedAt: "5h ago",
  },
  {
    id: "c5",
    type: "calendar",
    title: "Dinner with Lina — Thursday",
    preview: "8pm, Trattoria Nona. She's visiting from Lisbon. First time meeting her partner.",
    source: "Google Calendar",
    tags: ["personal"],
    updatedAt: "Yesterday",
  },
  {
    id: "c6",
    type: "files",
    title: "personal-manifesto.txt",
    preview: "Things I believe: shipping > polishing. Walks solve most problems. Default to honesty, even when it's awkward.",
    source: "Upload",
    tags: ["values", "core"],
    updatedAt: "1w ago",
    pinned: true,
  },
  {
    id: "c7",
    type: "conversation",
    title: "Mom — Sunday call notes",
    preview: "Dad's hip is better. Asked about Christmas plans. She mentioned wanting to learn pottery.",
    source: "Manual notes",
    tags: ["family"],
    updatedAt: "2d ago",
  },
  {
    id: "c8",
    type: "social",
    title: "LinkedIn — profile + posts",
    preview: "Founder of two companies, currently building in AI. Posts twice a month, mostly product lessons.",
    source: "LinkedIn",
    tags: ["public", "professional"],
    updatedAt: "1w ago",
  },
  {
    id: "c9",
    type: "files",
    title: "reading-list-2025.txt",
    preview: "Currently reading: The Creative Act (Rubin). Next: Working in Public (Eghbal). Already finished 14 books this year.",
    source: "Upload",
    tags: ["reading"],
    updatedAt: "3d ago",
  },
  {
    id: "c10",
    type: "calendar",
    title: "Solo writing block — daily",
    preview: "6:30–8:00am every weekday. Sacred. Don't schedule over this.",
    source: "Google Calendar",
    tags: ["routine", "creative"],
    updatedAt: "Recurring",
  },
  {
    id: "c11",
    type: "about",
    title: "Quick bio — one paragraph",
    preview: "Builder, writer, walker. Splitting time between Lisbon and Berlin. Currently obsessed with personal AI and how memory shapes identity.",
    source: "Manual",
    tags: ["bio"],
    updatedAt: "2w ago",
  },
  {
    id: "c12",
    type: "conversation",
    title: "Slack #design — feedback thread",
    preview: "The new onboarding flow is clearer but step 3 still confuses people. Maybe we split it?",
    source: "Slack",
    tags: ["work"],
    updatedAt: "6h ago",
  },
];

export interface Person {
  id: string;
  name: string;
  relationship: string;
  tone: string;
  lastInteraction: string;
  notes: string;
  initials: string;
  color: string;
}

export const people: Person[] = [
  { id: "p1", name: "Sarah Chen", relationship: "Close friend, 8 years", tone: "Casual, lots of emoji, inside jokes", lastInteraction: "2h ago", notes: "Met in grad school. Lives in Brooklyn. Vegetarian. Mention her dog Pip.", initials: "SC", color: "type-people" },
  { id: "p2", name: "Marcus Weber", relationship: "Co-founder", tone: "Direct, bullet points, no fluff", lastInteraction: "5h ago", notes: "Berlin-based. German. Prefers Loom over meetings. Hates passive voice.", initials: "MW", color: "type-conversation" },
  { id: "p3", name: "Mom", relationship: "Family", tone: "Warm, patient, longer messages", lastInteraction: "2d ago", notes: "Don't mention work stress. Loves updates about food and travel.", initials: "M", color: "type-social" },
  { id: "p4", name: "Lina Costa", relationship: "Old friend, Lisbon", tone: "Bilingual EN/PT, playful", lastInteraction: "1w ago", notes: "Architect. Recently engaged. We send each other memes about buildings.", initials: "LC", color: "type-files" },
  { id: "p5", name: "Dr. Patel", relationship: "Therapist", tone: "Reflective, careful, formal", lastInteraction: "4d ago", notes: "Weekly Tuesdays. Notes go to private context only.", initials: "DP", color: "type-calendar" },
  { id: "p6", name: "Jamie", relationship: "Designer collaborator", tone: "Visual references, async-friendly", lastInteraction: "1d ago", notes: "Shares Figma links. Based in Mexico City. Different time zone.", initials: "J", color: "type-about" },
];

export interface Source {
  id: string;
  name: string;
  description: string;
  status: "connected" | "available";
  itemCount?: number;
  lastSync?: string;
  category: "messaging" | "social" | "calendar" | "files";
}

export const sources: Source[] = [
  { id: "s1", name: "WhatsApp", description: "Chat exports (.txt or .zip)", status: "connected", itemCount: 142, lastSync: "Today", category: "messaging" },
  { id: "s2", name: "Slack", description: "DM and channel history", status: "connected", itemCount: 38, lastSync: "1h ago", category: "messaging" },
  { id: "s3", name: "iMessage", description: "Backup import (macOS)", status: "available", category: "messaging" },
  { id: "s4", name: "Telegram", description: "Chat exports", status: "available", category: "messaging" },
  { id: "s5", name: "Twitter / X", description: "Tweets, replies, bookmarks", status: "connected", itemCount: 287, lastSync: "3h ago", category: "social" },
  { id: "s6", name: "LinkedIn", description: "Profile and posts", status: "connected", itemCount: 24, lastSync: "1w ago", category: "social" },
  { id: "s7", name: "Instagram", description: "Posts and captions", status: "available", category: "social" },
  { id: "s8", name: "Google Calendar", description: "Events and recurring blocks", status: "connected", itemCount: 56, lastSync: "Now", category: "calendar" },
  { id: "s9", name: "Apple Calendar", description: "iCal feed", status: "available", category: "calendar" },
  { id: "s10", name: "Plain text files", description: "Upload .txt notes and manifestos", status: "connected", itemCount: 9, lastSync: "3d ago", category: "files" },
  { id: "s11", name: "Markdown notes", description: "Drop your Obsidian / Bear vault", status: "available", category: "files" },
  { id: "s12", name: "PDF documents", description: "Resume, contracts, references", status: "available", category: "files" },
];

export interface ChatMessage {
  id: string;
  role: "user" | "twin";
  content: string;
  citations?: string[]; // ContextItem ids
  timestamp: string;
}

export const sampleChat: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    content: "Help me draft a reply to Sarah about the hike — she wants to push to Sunday.",
    timestamp: "10:42",
  },
  {
    id: "m2",
    role: "twin",
    content: "Sunday morning works — coffee at the usual place around 8? I'll bring the trail mix this time, you brought it last time and I owe you 🥾",
    citations: ["c1", "p1"],
    timestamp: "10:42",
  },
  {
    id: "m3",
    role: "user",
    content: "Perfect tone. Also remind me — what did Marcus want to talk about today?",
    timestamp: "10:43",
  },
  {
    id: "m4",
    role: "twin",
    content: "Q2 hiring plan — you spoke about it 5 hours ago. He prefers a written summary over a meeting, so I can draft a Loom script if useful.",
    citations: ["c4", "p2"],
    timestamp: "10:43",
  },
];

export const profile = {
  name: "Alex Rivera",
  tagline: "Builder, writer, walker",
  bio: "Splitting time between Lisbon and Berlin. Currently obsessed with personal AI and how memory shapes identity. Two companies in, third one cooking.",
  pronouns: "they/them",
  timezones: ["Europe/Lisbon", "Europe/Berlin"],
  values: ["Honesty over politeness", "Shipping over polishing", "Walks solve most problems", "Default to curiosity"],
  writingSamples: [
    "I write in fragments. Short sentences. Then a longer one to breathe.",
    "There's a kind of clarity that only comes from writing badly first.",
    "Most products fail because they answer a question nobody asked.",
  ],
  goals: ["Ship the twin v1 by end of quarter", "Read 24 books this year", "Move bodyweight pull-ups to weighted by summer"],
};
