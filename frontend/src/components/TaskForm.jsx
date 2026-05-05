import React from "react";
import { PRIORITIES } from "../lib/constants.js";

function TaskForm({
  editingTaskId,
  selectedProject,
  taskForm,
  onCancel,
  onChange,
  onSubmit
}) {
  return (
    <form className="task-form" onSubmit={onSubmit}>
      <input placeholder="Task title" value={taskForm.title} onChange={event => onChange({ ...taskForm, title: event.target.value })} />
      <textarea placeholder="Description" value={taskForm.description} onChange={event => onChange({ ...taskForm, description: event.target.value })} />
      <select value={taskForm.assignedTo} onChange={event => onChange({ ...taskForm, assignedTo: event.target.value })}>
        <option value="">Assign to</option>
        {selectedProject?.teamMembers?.map(member => (
          <option key={member._id} value={member._id}>{member.name}</option>
        ))}
      </select>
      <input type="date" value={taskForm.dueDate} onChange={event => onChange({ ...taskForm, dueDate: event.target.value })} />
      <select value={taskForm.priority} onChange={event => onChange({ ...taskForm, priority: event.target.value })}>
        {PRIORITIES.map(priority => <option key={priority}>{priority}</option>)}
      </select>
      <div className="form-actions">
        <button className="primary">{editingTaskId ? "Update task" : "Add task"}</button>
        {editingTaskId && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default TaskForm;
