import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
  notiflist = [
    { id: 1, description: 'Une nouvelle conférence est disponible.' },
    { id: 2, description: 'Sami vous a envoyé une invitation.' },
  ];
  isShowing = signal(false);

  show() {
    this.isShowing.update((v) => !v);
  }
}
