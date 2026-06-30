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
    favorited: boolean

    constructor(name: string, tel: string, email: string, birth: Date, type: ContactType, favorited?: boolean) {
        this.name = name
        this.tel = tel
        this.email = email
        this.birth = birth
        this.type = ContactType[type as keyof typeof ContactType]
        this.favorited = favorited ?? false
    }

    public setFavorited(bool: boolean) {
        this.favorited = bool;
        return this
    }

    public getFavorited() {
        return this.favorited
    }
}

export default Contact;