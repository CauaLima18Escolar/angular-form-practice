import { Service, signal, WritableSignal } from '@angular/core';
import Contact from '../model/Contact';
import { GenericService } from './generic-service';

@Service()
export class ContactService implements GenericService {
    private readonly CONTACTS_KEY = "@Application/Contacts"
    private readonly contacts = signal<Contact[]>([])

    constructor() {
        this.contacts.set(this.getAll())
    }

    getContactsSignal(): WritableSignal<Contact[]> {
        return this.contacts;
    }
    
    getAll(): Contact[] {
        const contacts: Contact[] = JSON.parse(localStorage.getItem(this.CONTACTS_KEY) || "[]");
        return contacts
    }

    getOne(id: any): Contact {
        throw new Error('Method not implemented.');
    }

    add(c: Contact): boolean {
        if (c) {
            const contacts: Contact[] = JSON.parse(localStorage.getItem(this.CONTACTS_KEY) || "[]");
            contacts.push(c);

            localStorage.setItem(this.CONTACTS_KEY, JSON.stringify(contacts));
            this.contacts.set(contacts);
            return true
        }

        return false
    }

    remove(c: Contact): boolean {
        if (c) {
            const contacts: Contact[] = JSON.parse(localStorage.getItem(this.CONTACTS_KEY) || "[]");
            const updatedContacts = contacts.filter((lc) => lc !== c);

            localStorage.setItem(this.CONTACTS_KEY, JSON.stringify(updatedContacts));
            this.contacts.set(contacts);
            return true
        }

        return false
    }
    update(c: Contact): boolean {
        throw new Error('Method not implemented.');
    }
}
