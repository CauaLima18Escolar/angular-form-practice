import { Component } from '@angular/core';
import Contact from '../../model/Contact';

@Component({
  selector: 'app-view-contacts',
  imports: [],
  templateUrl: './view-contacts.html',
  styleUrl: './view-contacts.scss',
})
export class ViewContacts {
  protected contacts: Contact[] = [];

  ngOnInit(): void {
    this.loadContacts();
  }

  private loadContacts(): void {
    this.contacts = JSON.parse(
      localStorage.getItem('contacts') ?? '[]'
    );
  }
}
