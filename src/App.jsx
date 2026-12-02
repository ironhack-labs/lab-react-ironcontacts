import "./App.css";
import contactsData from './contacts';
import {useState} from 'react'

function App() {

  const [contacts,setContacts] = useState(contactsData.slice(0,5))

  const addRandom = ()=>{
    
    const remainingContacts = contactsData.filter(
      
      (contact)=> !contacts.some((c)=> c.id === contact.id));
      
      if(remainingContacts.length === 0) return ;

      const randomContact = remainingContacts[Math.floor(Math.random()* remainingContacts.length)];

      setContacts([...contacts, randomContact])
  }

  const sortByName = ()=>{

      const sortedData = [...contacts]

      sortedData.sort((a,b)=> a.name.localeCompare(b.name))

      setContacts(sortedData)
  }

  const sortByPopularity = ()=>{

      const sortedData = [...contacts]

      sortedData.sort((a,b)=> b.popularity - a.popularity)

      setContacts(sortedData)
  }

  const deleteButton = (idContact)=>{

    setContacts(contacts.filter((data)=> data.id !== idContact))
  }

  return (
    <div className="App">
      <h1>LAB | React IronContacts</h1>
      <button onClick = {addRandom}>Add Random Contact</button>

      <button onClick = {sortByPopularity}>Sort by popularity</button>

      <button onClick = {sortByName}>Sort by name</button>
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
        {contacts.map((contact)=>(
          
            
              <tr key ={contact.id}>
              <td><img className = 'contact-img' src={contact.pictureUrl} alt="" /></td>
              <td>{contact.name}</td>
              <td>{contact.popularity.toFixed(2)}</td>
              <td>{contact.wonOscar ? "🏆" : ""}</td>
              <td>{contact.wonEmmy ? "🌟" : ""}</td>
              <td><button onClick = {()=>deleteButton(contact.id)}>Delete</button></td>

            </tr>
          
        ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
