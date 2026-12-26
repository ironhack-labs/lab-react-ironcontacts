import { useState } from "react";
import "./App.css";
import contactsData from "./contacts"

function App() {

  const valorInicial = contactsData.slice(0,5)
  const [contacts, setContacts] = useState(valorInicial);

  const handleAddContact = () => {
    const availableContacts = contactsData.filter(
      (contact) => !contacts.find(
        (currentContact) => currentContact.id === contact.id
      )
    )

    if (availableContacts.length === 0) return

    const randomIndex = Math.floor(
      Math.random() * availableContacts.length
    )

    const newContact = availableContacts[randomIndex]

    setContacts([...contacts, newContact])
  }

  const handleSortPopularity = () => {
    const sortedContacts = [...contacts].sort(
      (a, b) => b.popularity - a.popularity
    )

    setContacts(sortedContacts)
  }

  const handleSortName = () => {
    const sortedContacts = [...contacts].sort(
      (a, b) => a.name.localeCompare(b.name)
    )

    setContacts(sortedContacts)
  };

  const handleDeleteContact = (id) => {
    const filteredContacts = contacts.filter(
      (contact) => contact.id !== id
    )

    setContacts(filteredContacts)
  }

  return (
    <div className="App">
      <h1>LAB | React IronContacts</h1>
      <button className="add-contact" onClick={handleAddContact}>Add Random Contact</button>
      <button onClick={handleSortName}>Sort by Name</button>
      <button onClick={handleSortPopularity}>Sort by Popularity</button>
      
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Picture</th>
              <th>Name</th>
              <th>Popularity</th>
              <th>Won an Oscar</th>
              <th>Won an Emmy</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => {
              return <tr key={contact.id}>
                <td><img src={contact.pictureUrl} alt={contact.name} width="60"/></td>
                <td><span>{contact.name}</span></td>
                <td><span>{contact.popularity}</span></td>
                <td>{contact.wonOscar ? '🏆' : '' }</td>
                <td>{contact.wonEmmy ? '🌟' : '' }</td>
                <td>
                  <button onClick={() => handleDeleteContact(contact.id)}>Delete</button>
                </td>
              </tr>
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
