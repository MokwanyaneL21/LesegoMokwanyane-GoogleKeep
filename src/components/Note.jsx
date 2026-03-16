import React from "react";
import "./Note.css";

const Note = ({ note, deleteNote, toggleModal, setSelectedNote, pinNote}) => {

  const openModal = () => {
    setSelectedNote(note);
    toggleModal();
  };

  // Utility to prevent modal opening when clicking action icons
  const handleIconClick = (e, action) => {
    e.stopPropagation();
    action();
  };

  return (
    <div
      className="note" style={{ backgroundColor: note.color }}
      onClick={openModal}
    >
      <div className="note-header">
        <div className="note-title-text">
          <div className="note-title">{note.title}</div>
          <div className="note-text">{note.text}</div>
        </div>
        <span 
          className={`material-symbols-outlined pin-icon ${note.pinned ? "pinned" : ""}`} 
          onClick={(e) => handleIconClick(e, () => pinNote(note.id))}
        >
          push_pin
        </span>

          
      </div>

      <div className="note-footer">
        <span className="material-symbols-outlined hover" title="Background options">
          palette
        </span>
        <span className="material-symbols-outlined hover" title="Remind me">
          add_alert
        </span>
        <span className="material-symbols-outlined hover" title="Collaborator">
          person_add
        </span>
        <span className="material-symbols-outlined hover" title="Add image">
          image
        </span>
         <span className="material-symbols-outlined hover" title="Collaborator">
          archive
        </span>
        <span
          className="material-symbols-outlined hover"
          title="Delete"
          onClick={(e) => handleIconClick(e, () => deleteNote(note.id))}
        >
          delete
        </span>
        <span className="material-symbols-outlined hover" title="More">
          more_vert
        </span>
        
      </div>
    </div>
  );
};

export default Note;