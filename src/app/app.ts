import { Component, signal } from '@angular/core';
import { AddContact } from './components/add-contact/add-contact';
import { ViewContacts } from './components/view-contacts/view-contacts';
import { FavoriteContacts } from './components/favorite-contacts/favorite-contacts';

@Component({
  selector: 'app-root',
  imports: [AddContact, ViewContacts, FavoriteContacts],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('info4v-agenda');
}
