import { Note } from "./Note";

export const NoteList = ({ notes }) => {
  return (
    <div className="note-list">
      {notes.map((note) => (
        <Note
          key={note.id}
          title={note.title}
          body={note.body}
        />
      ))}
    </div>
  );
};