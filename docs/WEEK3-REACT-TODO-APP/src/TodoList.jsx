import TodoItem from "./TodoItem.jsx";

function TodoList({ tasks, deleteTask, toggleTask }) {
    return (
        <div className="todo-list">
            {tasks.length === 0 ? (
                <p className="empty">No tasks found!</p>
            ) : (
                tasks.map((task) => (
                    <TodoItem
                        key={task.id}
                        task={task}
                        deleteTask={deleteTask}
                        toggleTask={toggleTask}
                    />
                ))
            )}
        </div>
    );
}

export default TodoList;