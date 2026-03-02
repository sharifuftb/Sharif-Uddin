export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  imageUrl: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
}

export type Screen = 'home' | 'about' | 'projects' | 'contact';
