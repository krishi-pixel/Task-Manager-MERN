import { useState } from "react";
import API from "../services/api";
import "./AddTask.css";

function AddTask({ refreshTasks }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", task);

      alert("Task Added Successfully");

      setTask({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
      });

      if (refreshTasks) {
        refreshTasks();
      }
    } catch (error) {
      console.log(error);
      alert("Unable to add task");
    }
  };

  return (
    <div className="add-task">

      <h2>Add New Task</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Task Description"
          rows="4"
          value={task.description}
          onChange={handleChange}
        />

        <select
          name="priority"
          value={task.priority}
          onChange={handleChange}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button type="submit">
          Add Task
        </button>

      </form>

    </div>
  );
}

export default AddTask;