import API from "../services/api";

function TaskCard({ task, refreshTasks }) {

  const deleteTask = async () => {

    const confirmDelete = window.confirm(
      "Delete this task?"
    );

    if (!confirmDelete) return;

    try {

      await API.delete(`/tasks/${task._id}`);

      refreshTasks();

    } catch (error) {
      console.log(error);
      alert("Unable to delete task");
    }

  };

  return (

    <div className="task-card">

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <div className="task-footer">

        <span>{task.priority}</span>

        <span>{task.status}</span>

      </div>

      <div className="task-buttons">

        <button className="edit-btn">
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={deleteTask}
        >
          Delete
        </button>

      </div>

    </div>

  );

}

export default TaskCard;