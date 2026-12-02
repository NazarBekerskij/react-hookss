import { nanoid } from "nanoid";
import { useState } from "react";
import { useContext } from "react";
import { ContactContext } from "../../context/ContactContext";

function ContactForm() {

    const {contacts, setContacts} = useContext(ContactContext)


  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newContacts = {
        id: nanoid(),
        name,
        number,
    } 

    setContacts([...contacts, newContacts])

    setName("")
    setNumber("")
  } 



  return (
    <form onSubmit={handleSubmit}>
      <input
        onChange={(evt) => setName(evt.target.value)}
        value={name}
        type="text"
        placeholder="your name"
      />
      <input
        onChange={(evt) => setNumber(evt.target.value)}
        value={number}
        type="text"
        placeholder="your number"
      />
      <button type="submit">save</button>
    </form>
  );
}

export default ContactForm;
