import { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";
import AddTask from "./AddTask";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const pending = tasks.filter(task => task.status === "Pending").length;
  const progress = tasks.filter(task => task.status === "In Progress").length;
  const completed = tasks.filter(task => task.status === "Completed").length;

  return (
    <div className="dashboard">

      <header className="topbar">

        <h2>TaskFlow</h2>

        <div className="user-info">
          <span>{user?.name}</span>

          <button onClick={logout}>
            Logout
          </button>
        </div>

      </header>

      <section className="welcome">

        <h1>Welcome Back 👋</h1>

        <p>Manage your daily work efficiently.</p>

      </section>

      <section className="stats">

        <div className="card">
          <h3>Total</h3>
          <h1>{tasks.length}</h1>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <h1>{pending}</h1>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <h1>{progress}</h1>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <h1>{completed}</h1>
        </div>

      </section>

      <section className="tasks">

        <h2>Your Tasks</h2>

        {loading ? (
          <p>Loading...</p>
        ) : tasks.length === 0 ? (
          <p>No Tasks Found</p>
        ) : (
          tasks.map((task) => (
            <div className="task-card" key={task._id}>

              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <div className="task-footer">

                <span>{task.priority}</span>

                <span>{task.status}</span>

              </div>

            </div>
          ))
        )}

      </section>

    </div>
  );
}

export default Dashboard;