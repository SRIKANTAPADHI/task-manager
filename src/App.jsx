import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // GET TASKS
  const fetchTasks = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/tasks"
      );

      const data = await response.json();

      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD TASK
  const handleTaskAdded = (task) => {
    setTasks((prev) => [task, ...prev]);
  };

  // TOGGLE TASK
  const handleToggle = async (task) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/tasks/${task._id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            completed: !task.completed,
          }),
        }
      );

      const updatedTask = await response.json();

      setTasks((prev) =>
        prev.map((item) =>
          item._id === updatedTask._id
            ? updatedTask
            : item
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    try {
      await fetch(
        `http://localhost:5000/api/tasks/${id}`,
        {
          method: "DELETE",
        }
      );

      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // FILTER
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") {
      return task.completed;
    }

    if (filter === "pending") {
      return !task.completed;
    }

    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount =
    tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-8">
          Task Manager
        </h1>

        {/* COUNTERS */}
        <div className="grid grid-cols-3 gap-4 mb-6">

          <div className="bg-white p-5 rounded-xl shadow text-center">
            <h2 className="text-gray-500">
              Total
            </h2>

            <p className="text-3xl font-bold">
              {tasks.length}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center">
            <h2 className="text-gray-500">
              Completed
            </h2>

            <p className="text-3xl font-bold text-green-500">
              {completedCount}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center">
            <h2 className="text-gray-500">
              Pending
            </h2>

            <p className="text-3xl font-bold text-orange-500">
              {pendingCount}
            </p>
          </div>

        </div>

        <TaskForm
          onTaskAdded={handleTaskAdded}
        />

        {/* FILTER */}
        <div className="flex gap-3 mb-5">

          <button
            onClick={() => setFilter("all")}
            className="bg-black text-white px-4 py-2 rounded"
          >
            All
          </button>

          <button
            onClick={() => setFilter("pending")}
            className="bg-orange-500 text-white px-4 py-2 rounded"
          >
            Pending
          </button>

          <button
            onClick={() => setFilter("completed")}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Completed
          </button>

        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />

      </div>
    </div>
  );
}

export default App;