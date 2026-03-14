import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/actions";
import "./ConatctItem.css";

const ContactItem = ({ contact }) => {

  const dispatch = useDispatch();

  return (
    <li className="item">

      <span className="contactText">
        {contact.name} : {contact.number}
      </span>

      <button
        className="deleteBtn"
        onClick={() => dispatch(deleteContact(contact.id))}
      >
        Delete
      </button>

    </li>
  );
};

export default ContactItem;