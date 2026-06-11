import { Component, signal } from '@angular/core';
import { AddContact } from './add-contact/add-contact';
import { ViewContacts } from './view-contacts/view-contacts';

@Component({
  selector: 'app-root',
  imports: [AddContact, ViewContacts],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('info4v-agenda');
}
