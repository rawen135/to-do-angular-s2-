import { Organizer } from './organizers';

export class Conference {
  id!: number;
  title!: string;
  description!: string;
  picture!: string;
  address!: string;
  nbr_Max!: number;
  nbr_Participation!: number;
  date!: string;
  time!: string;
  format!: string;
  language!: string;
  audience!: string;
  topics!: string[];
  program!: { time: string; title: string; description: string }[];
  organizers!: Organizer[];
}
