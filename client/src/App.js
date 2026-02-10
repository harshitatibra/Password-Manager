import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [form, setform] = useState({
    site: "",
    username: "",
    password: "",
  });

  const [passwords, setpasswords] = useState([]);

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const savePassword = async () => {
    try {
      const response = await fetch("http://localhost:4000/api/passwords", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Success:", data);
      setform({ site: "", username: "", password: "" });
      fetchPasswords()
    } catch (error) {
      console.error("Error details:", error);
      alert("Failed to save password: " + error.message);
    }
  };

  const fetchPasswords = async () => {
    try {
      const response = await fetch("http://localhost:4000/api/passwords");
      const data = await response.json();
      setpasswords(data);
    } catch (error) {
      console.log("Error fetching passwords", error);
    }
  };

  useEffect(() => {
    fetchPasswords();
  }, []);

  return (
    <div>
      <input
        name="site"
        placeholder="Website Url"
        value={form.site}
        onChange={handleChange}
      />
      <input
        name="username"
        placeholder="Enter username"
        value={form.username}
        onChange={handleChange}
      />
      <input
        name="password"
        placeholder="Enter password"
        value={form.password}
        onChange={handleChange}
      />
      <button onClick={savePassword}>Add Password</button>
      <br></br>
      <h3>Saved Passwords</h3>
      <div>
        {passwords.length===0 ? (
          <p>No passwords saved</p>
        ): (
          passwords.map((item)=>(
            <div key={item._id}>
              <p><strong>Site:</strong> {item.site}</p>
              <p><strong>Username:</strong> {item.username}</p>
              <p><strong>Password:</strong> {item.password}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
