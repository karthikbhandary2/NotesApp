import { useState } from "react";
import { NoteInput } from "./components/NoteInput";
import { NoteList } from "./components/NoteList";
import { NoteTitle } from "./components/NoteTitle";
import { NoteForm } from "./components/NoteForm";

function App() {
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const addNote = (note) => {
    setNotes((prev) => [
      ...prev,
      { id: Date.now(), ...note },
    ]);
    setShowForm(false);
  };

  return (
    <div className="app">
      <NoteTitle />

      <NoteList notes={notes} />

      {showForm && (
        <NoteForm onAddNote={addNote} />
      )}

      <div className="btn">
        <NoteInput onClick={() => setShowForm(true)} />
      </div>
    </div>
  );
}

export default App;