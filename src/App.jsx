import "./App.css";
import contacts from "./contacts.json"
import { useState } from "react";

function App() {
  const firstFiveContacts = contacts.slice(0, 5)

  return (
    <div className="App">
      <h1>LAB | React IronContacts</h1>
      <table>
        <tr>
          <th>Picture</th>
          <th>Name</th>
          <th>Popularity</th>
        </tr>
        <tr>
          {firstFiveContacts.map(contact => {
            return(
              <div key={contact.id}>
                <td><img src={contact.pictureUrl}></img></td>
                <td><p>{contact.name}</p></td>
                <td><p>{contact.popularity}</p></td>
              </div>
            )
          }
          )}
        </tr>
      </table>
    </div>
  );
}

export default App;
