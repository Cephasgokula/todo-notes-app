export default function NoteCard({ note, remove }) {
  return (
    <div className="p-4 bg-white rounded shadow relative">
      <h3 className="font-semibold mb-2">{note.title}</h3>
      <p className="text-sm text-gray-700 whitespace-pre-line">{note.content}</p>
      <button
        onClick={() => remove(note._id)}
        className="absolute top-2 right-2 text-red-500"
      >
        🗑️
      </button>
    </div>
  );
}
