import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Conference } from '../../models/conferences';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conference',
  standalone: true,
  imports: [],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference?: Conference;

  constructor(
    private confService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    let list: Conference[] = this.confService.list;
    let id: any = this.currentRoute.snapshot.params['id']; // ou .paramMap.get('id')

    // how to search the conference
    this.conference = list.find(c => c.id == id);
  }
}
