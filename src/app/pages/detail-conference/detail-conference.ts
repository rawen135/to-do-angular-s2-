import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Conference } from '../../models/conferences';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-detail-conference',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference?: Conference;
  requestedId: string | null = null;

  constructor(
    private confService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.currentRoute.paramMap.subscribe((params) => {
      this.requestedId = params.get('id');
      const id = Number(this.requestedId);
      this.conference = this.confService.list.find((item) => item.id === id);
    });
  }

  placesRestantes(conference: Conference): number {
    return Math.max(0, conference.nbr_Max - conference.nbr_Participation);
  }

  tauxRemplissage(conference: Conference): number {
    if (conference.nbr_Max <= 0) return 0;
    return Math.min(100, Math.round((conference.nbr_Participation / conference.nbr_Max) * 100));
  }
}
