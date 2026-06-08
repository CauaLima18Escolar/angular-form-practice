import { Component, signal } from '@angular/core';
import { AddContact } from './add-contact/add-contact';

@Component({
  selector: 'app-root',
  imports: [AddContact],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('info4v-agenda');
}
