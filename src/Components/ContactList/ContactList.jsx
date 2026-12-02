import ContactItem from "../ContactItem/ContactItem"

import { useContext } from "react"
import { ContactContext } from "../../context/ContactContext"

function ContactList () {
   const { contacts, filter } = useContext(ContactContext);
    
    const filteredContacts = contacts.filter((contact) => contact.name.toLowerCase().includes(filter.toLowerCase()))

    return (
        <ul>
            <h2>Список контактів</h2>
            {filteredContacts.map((item) => (
                <ContactItem key={item.id} contact={item}/>
            ))}
        </ul>
    )
}


export default ContactList