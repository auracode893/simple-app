import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("user"));
    axios
      .get("http://localhost:5000/api/users/" + saved._id)
      .then((res) => setUser(res.data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>Welcome, {user.name}</h2>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Course:</b> {user.course}</p>
      <p><b>Role:</b> {user.role}</p>
    </div>
  );
}

export default Dashboard;
