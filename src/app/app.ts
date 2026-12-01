import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './componants/navbar/navbar';
import { Header } from './componants/header/header';
import { Profile } from './componants/profile/profile';
import { Friendslist } from './componants/friendslist/friendslist';
import { Footer } from './componants/footer/footer';
import { Notifications } from './componants/notifications/notifications';
import { ConferenceList } from './componants/conference-list/conference-list';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Navbar,
    Profile,
    Friendslist,
    Footer,
    Notifications,
    ConferenceList,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Conferencia');
}
