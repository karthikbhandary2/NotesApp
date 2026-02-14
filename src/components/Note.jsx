export const Note = ({ title, body }) => {
  return (
    <div className="note">
      <div className="note-title">
        <h3>{title}</h3>
      </div>
      <div className="note-body">
        <p>{body}</p>
      </div>
    </div>
  );
};