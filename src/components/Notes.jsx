import "./Notes.css";
import Note from "./Note";

const Notes = ({ notes, deleteNote, toggleModal, setSelectedNote, pinNote }) => {
  return (
    <div className="notes">
      
      {notes.length === 0 ? (
        <div className="empty-state">
          <span className="material-symbols-outlined" >
          lightbulb_2
          </span>
          <p className="empty-text">Notes that you add appear here.</p>
        </div> 
      ) : (
        
        notes.map((note) => (
          <Note
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            toggleModal={toggleModal}
            setSelectedNote={setSelectedNote}
            pinNote={pinNote}
          />
        ))
      )}
    </div>
  );
};

export default Notes;