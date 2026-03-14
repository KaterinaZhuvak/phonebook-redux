import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/actions";
import "./ContactForm.css";

const ContactForm = () => {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    dispatch(addContact(name, number));
    setName("");
    setNumber("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      
      <input
        className="input"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
      />

      <input
        className="input"
        value={number}
        onChange={e => setNumber(e.target.value)}
        placeholder="Phone"
      />

      <button className="button" type="submit">
        Add Contact
      </button>

    </form>
  );
};

export default ContactForm;