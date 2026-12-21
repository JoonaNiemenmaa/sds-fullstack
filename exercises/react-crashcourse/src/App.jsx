import { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import Header from "./components/Header";
import Tasks from "./components/Tasks";
import AddTask from "./components/AddTask";
import About from "./components/About";
import Footer from "./components/Footer";

const App = () => {
  const [showAddTask, setShowAddTask] = useState(false);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    (async () => {
      const response = await fetch("http://localhost:5000/tasks");
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    })();
  }, []);

  const deleteTask = async (task_to_delete) => {
    const response = await fetch(
      `http://localhost:5000/tasks/${task_to_delete.id}`,
      { method: "DELETE" },
    );
    if (response.ok) {
      setTasks(tasks.filter((task) => task_to_delete.id != task.id));
    }
  };

  const toggleReminder = async (task) => {
    const response = await fetch(`http://localhost:5000/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...task, reminder: !task.reminder }),
    });
    if (response.ok) {
      const data = await response.json();
      setTasks(tasks.map((t) => (t.id == task.id ? data : t)));
    }
  };

  const addTask = async (text, day, reminder) => {
    const response = await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text,
        day: day,
        reminder: reminder,
      }),
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
      setTasks([...tasks, data]);
    }
  };

  const toggleShowAddTask = () => {
    setShowAddTask(!showAddTask);
  };

  return (
    <BrowserRouter>
      <div className="container">
        <Header
          showAddTask={!showAddTask}
          toggleShowAddTask={toggleShowAddTask}
        />
        <Routes>
          <Route
            path="/"
            element={
              <>
                {showAddTask ? <AddTask addTask={addTask} /> : null}
                <Tasks
                  tasks={tasks}
                  deleteTask={deleteTask}
                  toggleReminder={toggleReminder}
                />
              </>
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </div>
      ;
    </BrowserRouter>
  );
};

export default App;
