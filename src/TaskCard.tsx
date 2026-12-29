import { useState, type FormEvent } from "react";
import type { Task } from "./types";

type TaskCardProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
};

function TaskCard({ task, onToggle, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function startEditing() {
    setDraft(task.title);
    setIsEditing(true);
  }

  function save(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    onEdit(task.id, draft.trim());
    setIsEditing(false);
  }

  return (
    <li className="card">
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Toggle ${task.title}`}
      />
      {isEditing ? (
        <form onSubmit={save} className="edit-form">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Edit title"
            autoFocus
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
        </form>
      ) : (
        <>
          <span className={task.done ? "title done" : "title"}>{task.title}</span>
          <button onClick={startEditing}>Edit</button>
        </>
      )}
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}

export default TaskCard;
