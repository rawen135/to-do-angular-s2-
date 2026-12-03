import { Injectable } from '@angular/core';
import { Conference } from '../models/conferences';
import { organizers } from '../data/organizers';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  readonly list: Conference[] = [
    {
      id: 1,
      title: 'Angular : construire des interfaces robustes',
      description:
        'Une journée de conférences et d’ateliers consacrée à Angular : architecture des applications, composants autonomes, formulaires réactifs et bonnes pratiques pour des interfaces accessibles et faciles à maintenir.',
      picture: '',
      address: 'ESPRIT, 1 rue de l’Artisanat, 2083 Ariana, Tunisie',
      nbr_Max: 80,
      nbr_Participation: 56,
      date: '10 décembre 2026',
      time: '09:00 – 16:30',
      format: 'Présentiel',
      language: 'Français',
      audience: 'Étudiants et développeurs web',
      topics: ['Architecture Angular', 'Composants autonomes', 'Accessibilité web'],
      program: [
        { time: '09:00', title: 'Accueil et ouverture', description: 'Présentation de la journée et des intervenants.' },
        { time: '10:00', title: 'Concevoir une application Angular', description: 'Structurer les composants et les routes pour faire évoluer un projet.' },
        { time: '13:30', title: 'Atelier : formulaires et accessibilité', description: 'Mettre en pratique les formulaires réactifs et les contrôles accessibles.' },
        { time: '15:45', title: 'Questions et clôture', description: 'Échange avec les participants et synthèse des apprentissages.' },
      ],
      organizers: [organizers[0], organizers[1]],
    },
    {
      id: 2,
      title: 'Applications modernes avec React et TypeScript',
      description:
        'Explorez la création d’interfaces React fiables avec TypeScript. Cette rencontre aborde la composition, la gestion de l’état, les tests de composants et le travail en équipe à travers des démonstrations guidées.',
      picture: '',
      address: 'ESPRIT, 1 rue de l’Artisanat, 2083 Ariana, Tunisie',
      nbr_Max: 60,
      nbr_Participation: 60,
      date: '18 décembre 2026',
      time: '13:30 – 17:00',
      format: 'Présentiel',
      language: 'Français',
      audience: 'Étudiants et développeurs JavaScript',
      topics: ['React et TypeScript', 'Gestion de l’état', 'Tests de composants'],
      program: [
        { time: '13:30', title: 'Introduction à la composition', description: 'Organiser une interface en composants réutilisables.' },
        { time: '14:30', title: 'État et types', description: 'Modéliser les données et fiabiliser les interactions.' },
        { time: '15:30', title: 'Atelier de tests', description: 'Écrire des tests centrés sur le comportement des composants.' },
        { time: '16:30', title: 'Retours et questions', description: 'Partager les résultats de l’atelier et échanger avec le groupe.' },
      ],
      organizers: [organizers[2], organizers[3]],
    },
  ];
}
