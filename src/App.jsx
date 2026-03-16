import React, { useState, useEffect} from "react";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Form from "./components/Form.jsx";
import Notes from "./components/Notes.jsx";
import Modal from "./components/Modal.jsx";
import "./App.css";

const App = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
      localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

  const [selectedNote, setSelectedNote] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const addNote = (note) => setNotes((prev) => [...prev, note]);
  const editNote = (editedNote) =>
    setNotes((prev) =>
      prev.map((note) => (note.id === editedNote.id ? editedNote : note))
    );
  const deleteNote = (id) =>
    setNotes((prev) => prev.filter((note) => note.id !== id));

  const toggleModal = () => setIsModalOpen((prev) => !prev);

  const pinNote = (id) =>
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );

  const filteredNotes = notes.filter(
  (note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Sidebar />
      {!isModalOpen && <Form addNote={addNote} /> }
      <Notes
        notes={filteredNotes}
        deleteNote={deleteNote}
        toggleModal={toggleModal}
        setSelectedNote={setSelectedNote}
        pinNote={pinNote}
      />
      <Modal
        isModalOpen={isModalOpen}
        selectedNote={selectedNote}
        toggleModal={toggleModal}
        editNote={editNote}
      />
    </div>
  );
};

export default App;
