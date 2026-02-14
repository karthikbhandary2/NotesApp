import { useState } from "react";

export const NoteForm = ({ onAddNote }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSave = () => {
    if (!title.trim() || !body.trim()) return;

    onAddNote({ title, body });

    setTitle("");
    setBody("");
  };

  return (
    <div className="note-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />

      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Body"
      />

      <button onClick={handleSave}>Save</button>
    </div>
  );
};