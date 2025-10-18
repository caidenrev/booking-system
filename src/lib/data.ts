import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export interface Freelancer {
  id: string;
  name: string;
  role: string;
  rate: number;
  skills: string[];
  services: string[];
  profileImage: ImagePlaceholder;
  availability: Record<string, string[]>; // Date string (YYYY-MM-DD) -> array of time strings (HH:mm)
}

const getImage = (id: string): ImagePlaceholder => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) {
        // Fallback image if not found
        return {
          id: 'not-found',
          description: 'Placeholder image',
          imageUrl: 'https://picsum.photos/seed/placeholder/400/400',
          imageHint: 'abstract'
        };
    }
    return img;
}

export const freelancers: Freelancer[] = [
  {
    id: 'jane-doe',
    name: 'Jane Doe',
    role: 'Web Developer',
    rate: 1200000,
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js'],
    services: ['Pengembangan Frontend', 'Pengembangan Backend', 'Pengembangan Full-stack', 'Integrasi API'],
    profileImage: getImage('jane-doe'),
    availability: {
      '2024-08-15': ['09:00', '10:00', '11:00', '14:00', '15:00'],
      '2024-08-16': ['10:00', '11:00', '13:00'],
      '2024-08-19': ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      '2024-08-21': ['09:00', '10:00', '11:00'],
      '2024-08-22': ['14:00', '15:00', '16:00'],
    }
  },
  {
    id: 'john-smith',
    name: 'John Smith',
    role: 'UI/UX Designer',
    rate: 1125000,
    skills: ['Figma', 'Adobe XD', 'Riset Pengguna', 'Prototyping'],
    services: ['Wireframing', 'Desain UI', 'Riset UX', 'Sistem Desain'],
    profileImage: getImage('john-smith'),
    availability: {
        '2024-08-15': ['09:30', '10:30', '11:30', '14:30', '15:30'],
        '2024-08-17': ['10:30', '11:30', '13:30'],
        '2024-08-20': ['09:30', '10:30', '11:30', '14:30', '15:30', '16:30'],
        '2024-08-21': ['09:30', '10:30'],
        '2024-08-23': ['13:30', '14:30', '15:30'],
      }
  },
  {
    id: 'alex-ray',
    name: 'Alex Ray',
    role: 'DevOps Engineer',
    rate: 1350000,
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    services: ['Pengaturan Infrastruktur Cloud', 'Pipeline Deployment', 'Pemeliharaan Server', 'Konsultasi Skalabilitas'],
    profileImage: getImage('alex-ray'),
    availability: {
        '2024-08-16': ['09:00', '11:00', '14:00'],
        '2024-08-18': ['10:00', '11:00', '13:00', '15:00'],
        '2024-08-19': ['09:00', '14:00', '15:00', '16:00'],
        '2024-08-22': ['10:00', '11:00'],
        '2024-08-26': ['09:00', '10:00', '11:00', '12:00'],
      }
  },
];
