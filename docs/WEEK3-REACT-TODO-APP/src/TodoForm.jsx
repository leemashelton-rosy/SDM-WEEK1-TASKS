import { useState } from "react";

function TodoForm({ addTask }) {
    const [task, setTask] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (task.trim() === "") {
            return;
        }

        addTask(task);
        setTask("");
    }

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <input
                type="text"
                placeholder="Enter a new task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button type="submit">Add Task</button>
        </form>
    );
}

export default TodoForm;