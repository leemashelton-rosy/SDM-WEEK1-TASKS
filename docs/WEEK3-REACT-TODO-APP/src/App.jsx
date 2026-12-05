
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    const [filter, setFilter] = useState("all");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function addTask(taskText) {
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        setTasks([...tasks, newTask]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter((task) => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(
            tasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    const filteredTasks = tasks.filter((task) => {
        if (filter === "active") {
            return !task.completed;
        }

        if (filter === "completed") {
            return task.completed;
        }

        return true;
    });

    return (
        <div className="container">
            <h1>My To-Do App</h1>
            <p className="subtitle">Organize your daily tasks</p>

            <TodoForm addTask={addTask} />

            <div className="filters">
                <button onClick={() => setFilter("all")}>
                    All
                </button>

                <button onClick={() => setFilter("active")}>
                    Active
                </button>

                <button onClick={() => setFilter("completed")}>
                    Completed
                </button>
            </div>

            <p className="count">
                Total Tasks: {tasks.length}
            </p>

            <TodoList
                tasks={filteredTasks}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
            />
        </div>
    );
}

export default App;
