import "./App.css";
import contacts from "./contacts.json"
import { useState } from "react";

function App() {
  const [firstFiveContacts, setFirstFiveContacts] = useState(contacts.slice(0, 5))

  return (
    <div className="App">
      <h1>LAB | React IronContacts</h1>
      <table>
        <thead>
          <th>Picture</th>
          <th>Name</th>
          <th>Popularity</th>
        </thead>
        <tbody>

        </tbody>
          {firstFiveContacts.map(contact => {
            return(
              <tr key={contact.id}>
                <td><img src={contact.pictureUrl}></img></td>
                <td><p>{contact.name}</p></td>
                <td><p>{contact.popularity}</p></td>
              </tr>
            )
          }
          )}
      </table>
    </div>
  );
}

export default App;
