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
          <tr>
            <th>Picture</th>
            <th>Name</th>
            <th>Popularity</th>
            <th>Won Oscar</th>
            <th>Won Emmy</th>
          </tr>
        </thead>
        <tbody>
          {firstFiveContacts.map(contact => {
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
