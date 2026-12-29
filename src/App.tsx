import Header from "./Header";
import TaskBoard from "./TaskBoard";
import { useLocalStorage } from "./useLocalStorage";
import type { Task } from "./types";
import "./App.css";

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("taskflow-tasks", []);

  function addTask(title: string) {
    setTasks((prev) => [...prev, { id: crypto.randomUUID(), title, done: false }]);
  }

  function toggleTask(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function editTask(id: string, title: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  }

  const openCount = tasks.filter((t) => !t.done).length;

  return (
    <div className="app">
      <Header name="Vanshika" openCount={openCount} />
      <TaskBoard
        tasks={tasks}
        onAdd={addTask}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;
