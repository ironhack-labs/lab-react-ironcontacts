import "./App.css";
import contacts from "./contacts.json"
import { useState } from "react";

function App() {
  const [displayedContacts, setDisplayedContacts] = useState(contacts.slice(0, 5))

  const addNewContact = () => {
    const randomNumber = Math.floor(Math.random() * (contacts.length - 4 + 1) + 4)
    const newContact = contacts[randomNumber]
    if(!displayedContacts.contains(newContact)){
      setDisplayedContacts([...displayedContacts, newContact])
    }

  }

  return (
    <div className="App">
      <h1>LAB | React IronContacts</h1>
      <button onClick={addNewContact}>Add random contact</button>
      <table>
        <thead>
          <tr>
            <th>Picture</th>
            <th>Name</th>
            <th>Popularity</th>
            <th>Won an Oscar</th>
            <th>Won an Emmy</th>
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
