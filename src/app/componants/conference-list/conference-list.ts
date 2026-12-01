import { Component } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../Models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21.',
      date: '2027-11-15',
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      date: '2027-11-30',
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Tendances du développement web.',
      date: '2027-11-20',
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 50,
    },
  ];

  // Lié à la barre de recherche avec [(ngModel)]
  searchTerm = '';

  // Conférence envoyée au composant enfant ConferenceDetails
  selectedConference: Conference | null = null;

  filteredConferences() {
    return this.conferences.filter((c) =>
      c.title.toLowerCase().includes(this.searchTerm.toLowerCase()),
    );
  }

  remaining(c: Conference) {
    return c.maxParticipants - c.nbParticipants;
  }

  select(c: Conference) {
    this.selectedConference = c;
  }

  // Appelée par le bouton de la carte et par l'output (registered) de l'enfant
  register(c: Conference) {
    if (this.remaining(c) > 0) {
      c.nbParticipants++;
    }
  }

  // Vert : disponible / orange : moins de 10 places / rouge : complet
  btnClass(c: Conference) {
    if (this.remaining(c) == 0) return 'btn-full';
    if (this.remaining(c) < 10) return 'btn-low';
    return 'btn-available';
  }
}
