import { useEffect, useState } from "react";
import { getNotes, createNote, deleteNote as apiDeleteNote } from "../api/api";
import NoteCard from "../components/NoteCard";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState({ title: "", content: "" });

  const fetchNotes = async () => {
    try {
      const res = await getNotes();
      // The API returns { notes: [...] }, so access the 'notes' property
      setNotes(res.data.notes || []);
    } catch (error) {
      console.error("Failed to fetch notes:", error);
      setNotes([]); // Ensure notes is always an array
    }
  };

  const addNote = async () => {
    if (!note.title || !note.content) return;
    try {
      await createNote(note);
      setNote({ title: "", content: "" }); // Clear input
      fetchNotes();
    } catch (error) {
      console.error("Failed to add note:", error);
    }
  };

  const deleteNote = async (id) => {
    try {
      await apiDeleteNote(id);
      fetchNotes();
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">My Notes</h2>
        <div className="bg-white p-4 rounded-lg shadow">
          <input
            type="text"
            placeholder="Title"
            value={note.title}
            onChange={(e) => setNote({ ...note, title: e.target.value })}
            className="w-full p-2 mb-2 border rounded"
          />
          <textarea
            placeholder="Take a note..."
            value={note.content}
            onChange={(e) => setNote({ ...note, content: e.target.value })}
            className="w-full p-2 mb-2 border rounded"
            rows="3"
          ></textarea>
          <button
            onClick={addNote}
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Add Note
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.length > 0 ? (
          notes.map((n) => (
            <NoteCard key={n._id} note={n} remove={deleteNote} />
          ))
        ) : (
          <p className="text-gray-500">No notes yet. Add one above!</p>
        )}
      </div>
    </div>
  );
}