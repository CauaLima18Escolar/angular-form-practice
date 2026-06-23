import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Contact from '../../model/Contact';
import { ContactService } from '../../service/contact-service';

@Component({
  selector: 'app-add-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './add-contact.html',
  styleUrl: './add-contact.scss',
})
export class AddContact {
  private formBuilder = inject(FormBuilder);
  protected addContactForm: FormGroup;
  private contactService = inject(ContactService); 

  constructor() {
    this.addContactForm = this.formBuilder.group({
      name: ["", [Validators.required]],
      email: ["", [Validators.required, Validators.email]],
      tel: ["", [Validators.required]],
      birth: ["", [Validators.required]],
      contactType: ["", [Validators.required]],
    });
  }

  public saveContact(): void {
    const contact = new Contact(
      this.addContactForm.value.name,
      this.addContactForm.value.tel,
      this.addContactForm.value.email,
      this.addContactForm.value.birth,
      this.addContactForm.value.contactType
    );

    this.contactService.add(contact);
    this.addContactForm.reset();
  }
}
