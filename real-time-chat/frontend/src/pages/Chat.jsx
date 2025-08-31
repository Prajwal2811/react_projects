import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import API from "../utils/api";
import Message from "../components/Message";

const socket = io("http://localhost:5000");

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const chatId = "global_chat";
  const user = JSON.parse(localStorage.getItem("user"));
  const bottomRef = useRef();

  useEffect(() => {
    socket.emit("joinChat", chatId);

    const fetchMessages = async () => {
      const { data } = await API.get(`/messages/${chatId}`);
      setMessages(data);
    };
    fetchMessages();

    socket.on("newMessage", (msg) => setMessages(prev => [...prev, msg]));
    socket.on("updateRead", (msg) => {
      setMessages(prev => prev.map(m => m._id === msg._id ? msg : m));
    });

    return () => socket.disconnect();
  }, []);

  const handleSend = () => {
    if (!newMsg) return;
    socket.emit("sendMessage", { chatId, sender: user.id, content: newMsg });

    setNewMsg("");
  };

  useEffect(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="flex-1 flex flex-col p-4">
        <div className="flex-1 overflow-auto mb-4">
          {messages.map(msg => <Message key={msg._id} message={msg} currentUser={user} />)}
          <div ref={bottomRef}></div>
        </div>
        <div className="flex">
          <input type="text" className="flex-1 p-2 rounded border" value={newMsg} onChange={e=>setNewMsg(e.target.value)} onKeyDown={e=>e.key==='Enter' && handleSend()} />
          <button className="bg-blue-600 text-white p-2 ml-2 rounded" onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}

