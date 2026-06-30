import { Service, signal, WritableSignal } from '@angular/core';
import Contact from '../model/Contact';

@Service()
export class ContactService {
    private readonly CONTACTS_KEY = "@Application/Contacts"
    private readonly contacts = signal<Contact[]>([])

    constructor() {
        this.contacts.set(this.getAll())
    }

    getContactsSignal(): WritableSignal<Contact[]> {
        return this.contacts;
    }

    private getLocalStorageObject(): Contact[] {
        return JSON.parse(localStorage.getItem(this.CONTACTS_KEY) || "[]")
    }
    
    getAll(): Contact[] {
        const contacts = this.getLocalStorageObject();
        return contacts
    }

    getOne(email: any): Contact | null {
        const contacts = this.getLocalStorageObject();
        return contacts.find((c) => c.email == email) ?? null;

    }

    getFavoritedContacts() {
        const contacts = this.getLocalStorageObject();
        return contacts.filter((ct) => ct.favorited == true);
    }

    add(c: Contact): boolean {
        if (c) {
            const contacts = this.getLocalStorageObject();

            if (this.getOne(c.email) != null) {
                alert("Um contato com esse email já foi adicionado!");
                return false
            }

            contacts.push(c);

            localStorage.setItem(this.CONTACTS_KEY, JSON.stringify(contacts));
            this.contacts.set(contacts);
            return true
        }

        return false
    }

    remove(email: string): boolean {
        if (email) {
            const contacts = this.getLocalStorageObject();
            
            if (this.getOne(email) == null) {
                alert("Não existe nenhum contato relacionado a esse email.");
                return false
            }

            const index = contacts.findIndex((ct) => ct.email == email)
            contacts.splice(index, 1);

            localStorage.setItem(this.CONTACTS_KEY, JSON.stringify(contacts));
            this.contacts.set(contacts);
            return true
        }

        return false
    }

    updateFavorite(email: string) {
        const contacts = this.getLocalStorageObject();
        const contact = this.getOne(email);

        if (contact == null) {
            alert("Não existe nenhum contato relacionado a esse email.");
            return false
        }


        contact.favorited = !contact.favorited
        
        const index = contacts.findIndex((ct) => ct.email == email)
        contacts.splice(index, 1);

        contacts.push(contact);
        localStorage.setItem(this.CONTACTS_KEY, JSON.stringify(contacts));
        this.contacts.set(contacts);

        window.location.reload();
        return true
    }


    update(email: string, c: Contact): boolean {
        const contacts = this.getLocalStorageObject();

        throw new Error('Method not implemented.');
    }
}
