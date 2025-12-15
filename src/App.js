import React, { useState, useEffect } from 'react';
import ContactList from './components/contact/ContactList'; 
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [contactName, setContactName] = useState('');

  useEffect(() => {
    console.log(contacts);
  }, [contacts]);

  const addContact = () => {
    if (contactName.trim()) {
      const newContact = { id: Date.now(), name: contactName };
      setContacts([...contacts, newContact]);
      setContactName('');
    }
  };

  const removeContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  return (
    <div className="app">
      <input
        type="text"
        value={contactName}
        onChange={(e) => setContactName(e.target.value)}
        placeholder="Enter contact name"
        className="app__input"
      />
      <button onClick={addContact} className="app__add-btn">Add Contact</button>
          
      <ContactList contacts={contacts} removeContact={removeContact} />
    </div>
  );
}

export default App;