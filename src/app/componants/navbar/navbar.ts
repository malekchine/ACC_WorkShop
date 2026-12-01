import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  links = [
    { name: 'Conferences', path: '/conflist' },
    { name: 'Friends', path: '/friends' },
    { name: 'Notifications', path: '/notif' },
    { name: 'Profile', path: '/profile' }
  ];
}
