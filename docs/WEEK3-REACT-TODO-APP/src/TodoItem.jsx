function TodoItem({ task, deleteTask, toggleTask }) {
    return (
        <div className="todo-item">
            <span
                className={task.completed ? "completed" : ""}
                onClick={() => toggleTask(task.id)}
            >
                {task.text}
            </span>

            <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
            >
                Delete
            </button>
        </div>
    );
}

export default TodoItem;