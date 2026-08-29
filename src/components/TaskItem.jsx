function TaskItem({
  task,
  onToggle,
  onDelete,
}) {
  return (
    <div className="bg-white p-4 rounded-xl shadow mb-3 flex justify-between items-center">
      <div>
        <h3
          className={`font-bold text-lg ${
            task.completed
              ? "line-through text-gray-400"
              : ""
          }`}
        >
          {task.title}
        </h3>

        <p className="text-gray-600">
          {task.description}
        </p>

        <span className="text-sm">
          Priority: {task.priority}
        </span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(task)}
          className="bg-green-500 text-white px-3 py-2 rounded"
        >
          {task.completed ? "Undo" : "Done"}
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="bg-red-500 text-white px-3 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;