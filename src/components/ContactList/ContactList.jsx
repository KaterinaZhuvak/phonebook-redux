import { useSelector } from "react-redux";
import ContactItem from "../ContactItem/ContactItem";
import "./ConatctList.css";

const ContactList = () => {
  const contacts = useSelector(state => state.contacts);
  const filter = useSelector(state => state.filter);

  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul className="list">

      {visibleContacts.map(contact => (
        <ContactItem
          key={contact.id}
          contact={contact}
        />
      ))}

    </ul>
  );
};

export default ContactList;