export enum ContactType {
    FRIEND = "Amigo(a)",
    IFRN = "IFRN",
    WORK = "Trabalho",
    FAMILY = "Família",
    OTHER = "Outro"
}

class Contact {
    name: string
    tel: string
    email: string
    birth: Date
    type: ContactType

    constructor(name: string, tel: string, email: string, birth: Date, type: ContactType) {
        this.name = name
        this.tel = tel
        this.email = email
        this.birth = birth
        this.type = ContactType[type as keyof typeof ContactType]
    }
}

export default Contact;