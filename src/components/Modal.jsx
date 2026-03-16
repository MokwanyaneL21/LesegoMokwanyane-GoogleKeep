import React from "react";
import ReactDOM from "react-dom"
import "./Modal.css";
import Form from "./Form";

const Modal = ({ isModalOpen, selectedNote, toggleModal, editNote }) => {
  if (!isModalOpen) return null;

  return ReactDOM.createPortal(
    <div className="modal open-modal" onClick={toggleModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <Form 
          selectedNote={selectedNote} 
          toggleModal={toggleModal} 
          edit={true} 
          editNote={editNote}
        />
      </div>
    </div>,
    document.body
  );
};

export default Modal;