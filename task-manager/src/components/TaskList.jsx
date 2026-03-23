import TaskCard from "./TaskCard";

function TaskList({ tasks, toggleStatus, deleteTask }) {
    if (tasks.length === 0) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px", opacity: 0.7 }}>
                <h2>📝 No Tasks Yet</h2>
                <p>Add your first task to get started 🚀</p>
            </div>
        );
    }

    return (
        <div className="task-grid">
            {tasks.map((task) => (
                <TaskCard
                    key={task.id}
                    task={task}
                    toggleStatus={toggleStatus}
                    deleteTask={deleteTask}
                />
            ))}
        </div>
    );
}

export default TaskList;