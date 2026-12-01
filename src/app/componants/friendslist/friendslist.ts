import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-friendslist',
  imports: [FormsModule],
  templateUrl: './friendslist.html',
  styleUrl: './friendslist.css',
})
export class Friendslist {
  friendlist = [
    { name: 'Malek', email: 'malek@esprit.tn' },
    { name: 'Ouns', email: 'ounes@esprit.tn' },
    { name: 'Kousai', email: 'kousai@esprit.tn' },
  ];
}
