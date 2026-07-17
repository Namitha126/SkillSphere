import { useState } from "react";
import { X } from "lucide-react";

const AskQuestionModal = ({ open, onClose, onSubmit }) => {
  if (!open) return null;
  const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [tags, setTags] = useState("");
const handleSubmit = (e) => {
  e.preventDefault();

  if (!title.trim() || !description.trim()) {
    alert("Please fill in all required fields.");
    return;
  }

  onSubmit({
  title,
  description,
  tags: tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean),
});

setTitle("");
setDescription("");
setTags("");

onClose();
};

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 w-full max-w-xl">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Ask a Question
          </h2>

          <button onClick={onClose}>
            <X className="text-slate-500 hover:text-red-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
  type="text"
  placeholder="Question title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white"
/>

          <textarea
  rows="6"
  placeholder="Describe your question..."
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white resize-none"
/>

          <input
  type="text"
  placeholder="Tags (React, Java, DBMS...)"
  value={tags}
  onChange={(e) => setTags(e.target.value)}
  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white"
/>

          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl border border-slate-300 dark:border-slate-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-violet-600 text-white hover:bg-violet-700"
            >
              Post Question
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default AskQuestionModal;