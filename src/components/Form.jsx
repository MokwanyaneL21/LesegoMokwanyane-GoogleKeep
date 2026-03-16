import React, { useState } from "react";
import { uid } from "uid";
import "./Form.css";

const Form = ({ edit, selectedNote, toggleModal, addNote, editNote }) => {
  const [title, setTitle] = useState((edit && selectedNote.title) || "");
  const [text, setText] = useState((edit && selectedNote.text) || "");
  const [isActiveForm, setIsActiveForm] = useState(edit);
  
  const [showColors, setShowColors] = useState(false);
  const [color, setColor] = useState((edit && selectedNote.color) || "#202124");

  const colors = ["#202124", "#f28b82", "#fbbc04", "#fff475", "#ccff90", "#a7ffeb", "#cbf0f8", "#aecbfa", "#d7aefb"];

  const submitHandler = (e) => {
    e.preventDefault();

    const noteData = {
      id: edit ? selectedNote.id : uid(),
      title,
      text,
      color: color,
    };

    if (edit) {
      editNote(noteData);
      toggleModal();
    } else {
      addNote(noteData);
    }

    // Reset form
    setTitle("");
    setText("");
    setIsActiveForm(false);
  };

  return (
    <div
      className={`form-container ${isActiveForm ? "active" : ""}`}
      onClick={() => setIsActiveForm(true)}
      style={{ backgroundColor: color}}
    >
      <form onSubmit={submitHandler} className="form">
        {isActiveForm ? (
          <>
            {/* Title input */}
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="note-title"
            />

            {/* Note textarea */}
            <textarea
              placeholder="Take a note..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="note-text"
            />

            {/* Toolbar */}
            <div className="form-toolbar">
              <span className="material-symbols-outlined">add_alert</span>
              <span className="material-symbols-outlined">person_add</span>
              <div className="color-picker-wrapper">
                <span 
                  className="material-symbols-outlined hover"
                  onClick={(e) => { e.stopPropagation(); setShowColors(!showColors); }}
                >
                  palette
                </span>
                {showColors && (
                  <div className="color-picker">
                    {colors.map((c) => (
                      <div
                        key={c}
                        className="color-circle"
                        style={{ backgroundColor: c }}
                        onClick={() => { setColor(c); setShowColors(false); }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <span className="material-symbols-outlined">image</span>
              <span className="material-symbols-outlined">archive</span>
              <span className="material-symbols-outlined">more_vert</span>
              <span className="material-symbols-outlined">undo</span>
              <span className="material-symbols-outlined">Redo</span>
              <button type="submit" className="close-btn">
                {edit ? "Save" : "Close"}
              </button>
            </div>
          </>
        ) : (
          /* Collapsed preview */
          <div className="form-collapsed">
            <span className="form-collapsed-text">Take a note...</span>
            <div className="form-icons-preview">
              <span className="material-symbols-outlined">check_box</span>
              <span className="material-symbols-outlined">brush</span>
              <span className="material-symbols-outlined">image</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default Form;