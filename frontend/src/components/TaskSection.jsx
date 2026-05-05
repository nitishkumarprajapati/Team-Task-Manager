import React from "react";
import TaskBoard from "./TaskBoard.jsx";
import TaskForm from "./TaskForm.jsx";

function TaskSection({
  editingTaskId,
  isProjectAdmin,
  loading,
  selectedProject,
  taskForm,
  taskGroups,
  tasksCount,
  onCancelEdit,
  onDeleteTask,
  onEditTask,
  onSaveTask,
  onTaskFormChange,
  onUpdateStatus
}) {
  return (
    <section className="task-area">
      <div className="section-head">
        <div>
          <h2>Tasks</h2>
          <p>{loading ? "Loading..." : `${tasksCount} visible tasks`}</p>
        </div>
      </div>

      {isProjectAdmin && (
        <TaskForm
          editingTaskId={editingTaskId}
          selectedProject={selectedProject}
          taskForm={taskForm}
          onCancel={onCancelEdit}
          onChange={onTaskFormChange}
          onSubmit={onSaveTask}
        />
      )}

      <TaskBoard
        isProjectAdmin={isProjectAdmin}
        taskGroups={taskGroups}
        onDeleteTask={onDeleteTask}
        onEditTask={onEditTask}
        onUpdateStatus={onUpdateStatus}
      />
    </section>
  );
}

export default TaskSection;
