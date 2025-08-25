import { useState } from "react";

export default function EditTaskForm({ task, onUpdate }) {
  const [name, setName] = useState(task.name);
  const [status, setStatus] = useState(task.status);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch(`http://localhost:5000/api/tasks/${task._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, status })
    });
    const updatedTask = await response.json();
    onUpdate(updatedTask);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <label>
        Done?
        <input
          type="checkbox"
          checked={status}
          onChange={(e) => setStatus(e.target.checked)}
        />
      </label>
      <button type="submit">Update</button>
    </form>
  );
}
