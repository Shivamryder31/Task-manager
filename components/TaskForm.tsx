"use client";

import { useState, useEffect } from "react";
import useTasks from "@/hooks/useTasks";

export default function TaskForm({
  editTask,
  setEditTask,
}: {
  editTask: any;
  setEditTask: any;
}) {
  const { createTask, updateTaskById } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // edit mode fill
  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
    }
  }, [editTask]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!title) return;

    if (editTask) {
      // UPDATE
      await updateTaskById(editTask._id, { title, description });
      setEditTask(null);
    } else {
      // CREATE
      await createTask({ title, description });
    }

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">

  <input
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="Enter task title..."
    className="border border-gray-300 rounded-lg px-4 py-2 
               text-gray-800 placeholder-gray-400 
               focus:outline-none focus:ring-2 focus:ring-indigo-400"
  />

  <textarea
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Enter task description..."
    className="border border-gray-300 rounded-lg px-4 py-2 
               text-gray-800 placeholder-gray-400 
               focus:outline-none focus:ring-2 focus:ring-indigo-400"
  />

  <button
    type="submit"
    className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
  >
    {editTask ? "Update Task" : "Add Task"}
  </button>

</form>
  );
}