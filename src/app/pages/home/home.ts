import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conferences';
import { organizers } from '../../data/organizers';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [CommonModule, FormsModule, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  title!: string;
  listConferences: Conference[] = [];
  searchTitle: string = '';

  constructor(private confService: ConferenceService) {

  }

  ngOnInit(): void {
    this.title = 'Liste des Conférences';
    this.listConferences=this.confService.list;

  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }

  // 👇 Méthode ajoutée pour corriger l'erreur (keyup)
  change(event: any): void {
    this.searchTitle = event.target.value;
  }
}
