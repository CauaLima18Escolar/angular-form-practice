import { Component, inject, WritableSignal } from '@angular/core';
import { ContactService } from '../../service/contact-service';
import Contact from '../../model/Contact';

@Component({
  selector: 'app-favorite-contacts',
  imports: [],
  templateUrl: './favorite-contacts.html',
  styleUrl: './favorite-contacts.scss',
})
export class FavoriteContacts {
  private contactService = inject(ContactService); 
  private contacts: Contact[];

  constructor() {
    this.contacts = this.contactService.getFavoritedContacts();
  }

  public getContacts(): Contact[] {
    return this.contacts;
  }

  public getService() {
    return this.contactService
  }

}
