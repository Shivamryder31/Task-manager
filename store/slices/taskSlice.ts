import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Task } from "@/types/task";

interface TaskState {
  list: Task[];
  loading: boolean;
}

const initialState: TaskState = {
  list: [],
  loading: false,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.list = action.payload;
    },

    addTask: (state, action: PayloadAction<Task>) => {
      state.list.push(action.payload);
    },

    updateTask: (state, action: PayloadAction<number>) => {
      const task = state.list[action.payload];
      task.status =
        task.status === "pending" ? "completed" : "pending";
    },

    removeTask: (state, action: PayloadAction<number>) => {
      state.list.splice(action.payload, 1);
    },

    clearTasks: (state) => {
      state.list = [];
    },
  },
});

export const {
  setTasks,
  addTask,
  updateTask,
  removeTask,
  clearTasks,
} = taskSlice.actions;

export default taskSlice.reducer;