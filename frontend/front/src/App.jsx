import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>
      <AddTaskForm />
      <TaskList />
    </div>
  );
}
