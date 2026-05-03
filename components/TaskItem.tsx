"use client";

import { Task } from "@/types/task";
import { FaCheck, FaUndo, FaEdit, FaTrash } from "react-icons/fa";

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  onEdit,
}: {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
  onEdit?: (task: Task) => void;
}) {
  if (!task) return null;

  return (
    <div className="border rounded-lg p-4 mb-3 flex justify-between items-center bg-white hover:shadow-md transition">
      {/* Task Info */}
      <div>
        <div className="flex items-center gap-2">
          <h3
            className={`text-lg font-medium ${
              task.status === "completed"
                ? "line-through text-gray-400"
                : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>

          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${
              task.status === "completed"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.status === "completed" ? "Completed" : "Pending"}
          </span>
        </div>

        <p className="text-sm text-gray-500 mt-1">
          {task.description || "No description"}
        </p>

        <p className="text-xs text-gray-400 mt-3">
          🕒 {task.createdAt ? new Date(task.createdAt).toLocaleString() : ""}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        {/* Toggle */}
        <button
          onClick={onToggle}
          className={`p-2 rounded-full text-white ${
            task.status === "completed"
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {task.status === "completed" ? <FaUndo /> : <FaCheck />}
        </button>

        {/* Edit */}
        <button
          onClick={() => onEdit?.(task)}
          className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600"
        >
          <FaEdit />
        </button>

        {/* Delete */}
        <button
          onClick={onDelete}
          className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
}
