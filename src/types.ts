export type ServiceId = 'CAD_3D' | 'SOFTWARE' | 'DJ_AUDIO';

export interface ServiceDetail {
  id: ServiceId;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  tags: string[];
  features: string[];
  specs: { label: string; value: string }[];
}

export interface ContactMessage {
  name: string;
  email: string;
  service: ServiceId | 'GENERAL';
  message: string;
}

export interface FantabonPlayer {
  id: string;
  name: string;
  role: 'P' | 'D' | 'C' | 'A'; // Portiere, Difensore, Centrocampista, Attaccante
  team: string; // Real team
  fantabonRating: number; // 1-10 rating
  cost: number;
  lastScore: number;
}

export interface FantabonTeam {
  name: string;
  owner: string;
  points: number;
  goalsFor: number;
  wins: number;
  draws: number;
  losses: number;
}
