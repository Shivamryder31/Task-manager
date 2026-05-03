"use client";

import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  addTask,
  setTasks,
  updateTask,
  removeTask,
} from "@/store/slices/taskSlice";

export default function useTasks() {
  const dispatch = useDispatch();

  // GET ALL TASKS
  const getAllTasks = async () => {
    try {
      const res = await fetch("/api/tasks/get-all");
      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      dispatch(setTasks(result.tasks));
    } catch (error) {
      toast.error("Failed to load tasks");
    }
  };

  // CREATE TASK
  const createTask = async (data: {
    title: string;
    description: string;
  }) => {
    try {
      const res = await fetch("/api/tasks/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      dispatch(addTask(result.task));
      toast.success("Task added");
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  // TOGGLE TASK
  const toggleTaskStatus = async (id: string, index: number) => {
    try {
      const res = await fetch(`/api/tasks/update-status/${id}`, {
        method: "PATCH",
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      dispatch(updateTask(index));
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  // UPDATE TASK (EDIT)
  const updateTaskById = async (
    id: string,
    data: { title: string; description: string }
  ) => {
    try {
      const res = await fetch(`/api/tasks/update/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message);
        return;
      }

      // Replace updated task in redux
      dispatch(setTasks(result.tasks)); // simple way (refresh list)

      toast.success("Task updated");
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  // DELETE TASK
const deleteTaskById = async (id: string, index: number) => {
  try {
    // console.log("DELETE ID ", id);
    const res = await fetch(`/api/tasks/delete/${id}`, {
      method: "DELETE",
    });

    const result = await res.json();

    if (!res.ok) {
      toast.error(result.message);
      return;
    }

    dispatch(removeTask(index));
    toast.success("Task deleted");

  } catch (error) {
    toast.error("Failed to delete task");
  }
};

  return {
    getAllTasks,
    createTask,
    toggleTaskStatus,
    deleteTaskById,
    updateTaskById,
  };
}