import "./App.css";
import contacts from "./contacts.json"
import { useState } from "react";

function App() {
  const [displayedContacts, setDisplayedContacts] = useState(contacts.slice(0, 5))

  const addNewContact = () => {
    const remainingContacts = contacts.filter(contact => {
      return !displayedContacts.some(displayedContact => displayedContact.id === contact.id)
    })
    console.log(remainingContacts)
    const randomNumber = Math.floor(Math.random() * remainingContacts.length)
    const newContact = remainingContacts[randomNumber]
    if(remainingContacts.length === 0) return
    setDisplayedContacts([...displayedContacts, newContact])
  }

  const sortByName = () => {
    const sortedContacts = [...displayedContacts]
    sortedContacts.sort((a, b) => {
      if(a.name < b.name){
        return -1
      }
      if(a.name > b.name){
        return 1
      }

      return 0
    })

    setDisplayedContacts(sortedContacts)
  }

  const sortByPopularity = () => {
    const sortedContacts = [...displayedContacts]
    sortedContacts.sort((a , b) => b.popularity - a.popularity)
    setDisplayedContacts(sortedContacts)
  }

  const handleDelete = (id) => {
    setDisplayedContacts(displayedContacts.filter(contact => id !== contact.id))
  }

  return (
    <div className="App">
      <h1>LAB | React IronContacts</h1>
      <button onClick={addNewContact}>Add random contact</button>
      <button onClick={sortByName}>Sort by name</button>
      <button onClick={sortByPopularity}>Sort by Popularity</button>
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
          {displayedContacts.map(contact => {
            return(
              <tr key={contact.id}>
                <td><img className="images" src={contact.pictureUrl}></img></td>
                <td><p>{contact.name}</p></td>
                <td><p>{(contact.popularity).toFixed(2)}</p></td>
                <td><p>{contact.wonOscar && "🏆"}</p></td>
                <td><p>{contact.wonEmmy && "🌟"}</p></td>
                <td><button onClick={() => handleDelete(contact.id)}>Delete</button></td>
              </tr>
            )
          }
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
