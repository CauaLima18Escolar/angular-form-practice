import Contact from "../model/Contact";

export interface GenericService {
    getAll(): Contact[]
    getOne(id: any): Contact
    add(c: Contact): boolean
    remove(c: Contact): boolean
    update(c: Contact): boolean
}