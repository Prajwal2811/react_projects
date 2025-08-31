import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", { username, email, password });
      alert("Registration successful");
      navigate("/");
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form onSubmit={handleRegister} className="p-8 bg-white rounded shadow w-96">
        <h2 className="text-2xl mb-6 text-center font-bold">Register</h2>
        <input type="text" placeholder="Username" className="w-full p-2 mb-4 border rounded" value={username} onChange={e=>setUsername(e.target.value)}/>
        <input type="email" placeholder="Email" className="w-full p-2 mb-4 border rounded" value={email} onChange={e=>setEmail(e.target.value)}/>
        <input type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded" value={password} onChange={e=>setPassword(e.target.value)}/>
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
}
