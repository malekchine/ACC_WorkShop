import { Component, input, output } from '@angular/core';
import { Conference } from '../../Models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // Donnée reçue du parent (ConferenceList)
  conference = input.required<Conference>();
  // Événement envoyé au parent : c'est lui qui possède et modifie les données
  registered = output<Conference>();
}
