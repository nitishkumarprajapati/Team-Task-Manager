import React from "react";
import { Trash2 } from "lucide-react";
import { STATUSES } from "../lib/constants.js";

function TaskBoard({
  isProjectAdmin,
  taskGroups,
  onDeleteTask,
  onEditTask,
  onUpdateStatus
}) {
  return (
    <div className="board">
      {STATUSES.map(status => (
        <section className="column" key={status}>
          <h3>{status}</h3>
          {taskGroups[status]?.map(task => (
            <TaskCard
              key={task._id}
              isProjectAdmin={isProjectAdmin}
              task={task}
              onDeleteTask={onDeleteTask}
              onEditTask={onEditTask}
              onUpdateStatus={onUpdateStatus}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

function TaskCard({ isProjectAdmin, task, onDeleteTask, onEditTask, onUpdateStatus }) {
  return (
    <article className="task-card">
      <div className="task-title">
        <strong>{task.title}</strong>
        <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
      </div>

      {task.description && <p>{task.description}</p>}

      <div className="task-meta">
        <span>{task.assignedTo?.name || "Unassigned"}</span>
        <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No date"}</span>
      </div>

      <div className="task-actions">
        <select value={task.status} onChange={event => onUpdateStatus(task._id, event.target.value)}>
          {STATUSES.map(option => <option key={option}>{option}</option>)}
        </select>
        {isProjectAdmin && (
          <>
            <button className="ghost" onClick={() => onEditTask(task)}>Edit</button>
            <button className="icon-button danger" title="Delete task" onClick={() => onDeleteTask(task._id)}><Trash2 size={16} /></button>
          </>
        )}
      </div>
    </article>
  );
}

export default TaskBoard;
