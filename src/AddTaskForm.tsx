import { useState, type FormEvent } from "react";

type AddTaskFormProps = {
  onAdd: (title: string) => void;
};

function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim());
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter New task..."
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddTaskForm;
