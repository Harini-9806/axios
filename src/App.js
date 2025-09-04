import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import Database from './components/Database';


function App() {
  <Database/>
  // create a state
  const [users, setUsers] = useState([]);

  // To add New Data
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newWebsite, setNewWebsite] = useState("");
  // const [newCity, setNewCity] = useState("");
  // const [newStreet, setNewStreet] = useState("");

  //To Edit
  const[editingId,setEditingId] = useState(null);

  // create useEffect
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
  }, [])

  function addUser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();
    // const city = newCity.trim();
    // const street = newStreet.trim();

    if (name && email && website) {
      fetch('https://jsonplaceholder.typicode.com/users',
        {
          method: "POST",
          body: JSON.stringify({ name, email, website}),
          headers: {
            "Content-Type": "application/json; charset=utf-8"
          }
        }
      )
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, data]);
          alert("User Added Successfully!");
          setNewName("");
          setNewEmail("");
          setNewWebsite("");
          // setNewCity("");
          // setNewStreet("");
        })
    }
  }

  //Fill form values of Edit ID
  function startEdit(user){
    setEditingId(user.id);
    setNewName(user.name || "");
    setNewEmail(user.email || "");
    setNewWebsite(user.website || "");
  }

  //update (PUT)
  function updateUser(){
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if(!editingId || !name || !email || !website)
      return;
    fetch(`https://jsonplaceholder.typicode.com/users/${editingId}`,
      {
        method: "PUT",
        headers: {"Content-Type": "application/json; charset=utf-8"},
        body: JSON.stringify({name,email,website})
      })
      .then((response) => response.json())
      .then((updated) => {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingId?
        {
          ...u,
          name,
          email,
          website
        }
        : u));
        alert("User Updated Successfully!");
        cancelEdit();
      }
    )
    .catch(() => alert("Updated Failed!")); 
  }

  //Cancel Edit Mode
  function cancelEdit(){
    setEditingId("");
    setNewName("");
    setNewEmail("");
    setNewWebsite("");
  }

  //Delete Function
  function deleteUser(id){
    if(window.confirm("Do you want to delete")) return;
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{method: "DELETE"})
    .then(() => { 
      setUsers((prev) => prev.filter((u) => u.id !== id))
      alert("User Deleted Successfully!")
    }) .catch(() => alert("User Delete Failed!"))
  }

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Website</th>
          {/* <th>City</th>
          <th>Street</th> */}
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.website}</td>
            {/* <td>{user.address?.city || user.city}</td>
            <td>{user.address?.street || user.street}</td> */}

            <td>
              <Button variant='primary' onClick={() => startEdit(user)}> Edit</Button>
              <Button variant='info'>Delete</Button>
            </td>
          </tr>
        )}
      </tbody>

      <tfoot>
        <tr>
          <td></td>
          <td>
            <input
              type='text'
              placeholder='Enter Name'
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </td>
          <td>
            <input
              type='email'
              placeholder='Enter Email'
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
            />
          </td>
          <td>
            <input
              type='text'
              placeholder='Enter Website'
              value={newWebsite}
              onChange={(e) => setNewWebsite(e.target.value)}
            />
          </td>
          {/* <td>
            <input
              type='text'
              placeholder='Enter City'
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
            />
             </td>
          <td>
            <input
              type='text'
              placeholder='Enter Street'
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              />
          </td> */}
          <td>
            {editingId? (
              <>
              <Button variant='success' onClick={updateUser}>Update User</Button>
              <Button variant='success' onClick={cancelEdit}>Cancel</Button>
              </>
            ):(
            <Button variant='success' onClick={addUser}>Add User</Button>
            )
          }
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

export default App;