import { Component } from '@angular/core';
import { organizers } from '../../data/organizers';
import { Organizer } from '../../models/organizers';

@Component({
  selector: 'app-organizer-list',
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css',
})
export class OrganizerList {
  organizers: Organizer[] = organizers;
}
