import { Task } from "@/types/task";
import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
}: {
  tasks: Task[];
  onToggle: (task: Task, index: number) => void;
  onDelete: (task: Task, index: number) => void;
  onEdit?: (task: Task) => void; 
}) {
  return (
    <div>
      {tasks.map((task, index) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={() => onToggle(task, index)}
          onDelete={() => onDelete(task, index)}
          onEdit={() => onEdit?.(task)}
        />
      ))}
    </div>
  );
}