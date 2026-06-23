import { Component, inject, WritableSignal } from '@angular/core';
import Contact from '../../model/Contact';
import { ContactService } from '../../service/contact-service';

@Component({
  selector: 'app-view-contacts',
  imports: [],
  templateUrl: './view-contacts.html',
  styleUrl: './view-contacts.scss',
})
export class ViewContacts {
  private contactService = inject(ContactService); 
  private contacts: WritableSignal<Contact[]>;

  constructor() {
    this.contacts = this.contactService.getContactsSignal();
  }

  public getContacts(): Contact[] {
    return this.contacts();
  }

  public getService() {
    return this.contactService
  }
}
