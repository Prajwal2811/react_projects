export default function Message({ message, currentUser }) {
  const isMine = message.sender._id === currentUser.id;
  return (
    <div className={`mb-2 flex ${isMine ? "justify-end" : "justify-start"}`}>
      <div className={`p-2 rounded ${isMine ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
        <p className="text-sm">{message.content}</p>
        <span className="text-xs text-gray-700">{new Date(message.createdAt).toLocaleTimeString()}</span>
      </div>
    </div>
  );
}
