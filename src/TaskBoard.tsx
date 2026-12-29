import { useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import type { Filter, Task } from "./types";

type TaskBoardProps = {
  tasks: Task[];
  onAdd: (title: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
};

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

function TaskBoard({ tasks, onAdd, onToggle, onDelete, onEdit }: TaskBoardProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <main>
      <AddTaskForm onAdd={onAdd} />
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? "selected" : ""}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <TaskList tasks={visibleTasks} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
    </main>
  );
}

export default TaskBoard;
