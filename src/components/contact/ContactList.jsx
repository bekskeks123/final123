import React from 'react';
import './ContactList.css';
function ContactCard({ id, name, removeContact }) {
  return (
    <div className="contact-card">
      <span className="contact-card__name">{name}</span>
      <button 
        className="contact-card__delete-btn" 
        onClick={() => removeContact(id)}
      >
        X
      </button>
    </div>
  );
}
function ContactList({ contacts, removeContact }) {
  return (
    <div className="contact-list">
      {contacts.map(contact => (
        <ContactCard 
          key={contact.id} 
          id={contact.id} 
          name={contact.name} 
          removeContact={removeContact} 
        />
      ))}
    </div>
  );
}

export default ContactList;