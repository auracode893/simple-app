import { useEffect, useState } from "react";
import axios from "axios";

const URL = "http://localhost:5000/api/users";

function Admin() {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null); // which row is being edited
  const [form, setForm] = useState({});       // values of that row

  // fetch all students
  const loadUsers = async () => {
    const res = await axios.get(URL);
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // click Edit -> that row becomes input boxes
  const startEdit = (user) => {
    setEditId(user._id);
    setForm(user);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // click Save -> send to backend, reload list
  const save = async () => {
    await axios.put(URL + "/" + editId, form);
    setEditId(null);
    loadUsers();
  };

  return (
    <div className="container">
      <h2>All Students</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              {editId === u._id ? (
                <>
                  <td><input name="name" value={form.name} onChange={handleChange} /></td>
                  <td><input name="email" value={form.email} onChange={handleChange} /></td>
                  <td><input name="phone" value={form.phone} onChange={handleChange} /></td>
                  <td><input name="course" value={form.course} onChange={handleChange} /></td>
                  <td>
                    <button onClick={save}>Save</button>
                    <button onClick={() => setEditId(null)}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>{u.course}</td>
                  <td><button onClick={() => startEdit(u)}>Edit</button></td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Admin;
