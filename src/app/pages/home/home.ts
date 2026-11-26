import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conferences';
import { organizers } from '../../data/organizers';
import { OrganizerList } from '../../components/organizer-list/organizer-list';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  title!: string;
  listConferences: Conference[] = [];
  searchTitle: string = '';

  constructor() {}

  ngOnInit(): void {
    this.title = 'Liste des Conférences';
    this.listConferences = [
      {
        id: 1,
        title: 'Angular Conference',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 48,
        date: '10-12-2026',
        picture: 'https://gstatic.com',
        organizers: organizers.slice(0, 3),
      },
      {
        id: 2,
        title: 'Angular React',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 50,
        date: '10-11-2026',
        picture: 'https://gstatic.com',
        organizers: [],
      },
    ];
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }

  // 👇 Méthode ajoutée pour corriger l'erreur (keyup)
  change(event: any): void {
    this.searchTitle = event.target.value;
  }
}
