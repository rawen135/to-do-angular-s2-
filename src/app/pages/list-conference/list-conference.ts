import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conferences';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-list-conference',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './list-conference.html',
  styleUrl: './list-conference.css',
})
export class ListConference {
  readonly conferences: Conference[];

  constructor(private readonly conferenceService: ConferenceService) {
    this.conferences = this.conferenceService.list;
  }

  placesRestantes(conference: Conference): number {
    return Math.max(0, conference.nbr_Max - conference.nbr_Participation);
  }
}
