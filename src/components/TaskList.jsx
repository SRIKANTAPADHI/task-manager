import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  onToggle,
  onDelete,
}) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No tasks found.
      </p>
    );
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;