function TaskCard({ task, toggleStatus, deleteTask }) {
    return (
        <div className="task-card">
            <h3>{task.title}</h3>

            {task.date && <p className="date">📅 {task.date}</p>}

            <span className={`badge ${task.status}`}>
                {task.status}
            </span>

            <div className="actions">
                <button onClick={() => toggleStatus(task.id)}>
                    {task.status === "pending" ? "Mark Completed" : "Mark Pending"}
                </button>

                <button onClick={() => deleteTask(task.id)} className="delete">
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;