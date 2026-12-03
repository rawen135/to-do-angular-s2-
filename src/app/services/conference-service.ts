import { Service } from '@angular/core';
import { Conference } from '../models/conferences';

@Service()
export class ConferenceService {
  list: Conference[]= [
    {
      id: 1,
      title: 'Angular Conference',
      description: 'Angular Conference Developer',
      address: 'ESPRIT-Tunisia',
      nbr_Max: 50,
      nbr_Participation: 48,
      date: '10-12-2026',
      picture: 'https://gstatic.com',
      organizers:[]
    }]
}
