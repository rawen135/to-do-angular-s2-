import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conferences';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, OrganizerList, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly listConferences: Conference[];
  searchTitle = '';

  constructor(private readonly confService: ConferenceService) {
    this.listConferences = this.confService.list;
  }

  get filteredConferences(): Conference[] {
    const query = this.searchTitle.trim().toLocaleLowerCase();
    return this.listConferences.filter((conference) =>
      conference.title.toLocaleLowerCase().includes(query),
    );
  }

  get totalPlacesDisponibles(): number {
    return this.listConferences.reduce(
      (total, conference) => total + this.placesRestantes(conference),
      0,
    );
  }

  placesRestantes(conference: Conference): number {
    return Math.max(0, conference.nbr_Max - conference.nbr_Participation);
  }

  tauxRemplissage(conference: Conference): number {
    if (conference.nbr_Max <= 0) return 0;
    return Math.min(100, Math.round((conference.nbr_Participation / conference.nbr_Max) * 100));
  }

  participate(conference: Conference): void {
    if (conference.nbr_Participation < conference.nbr_Max) {
      conference.nbr_Participation++;
    }
  }
}
