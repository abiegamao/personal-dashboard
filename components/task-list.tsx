"use client";

import { useState } from "react";
import { Plus, Trash2, CheckSquare, Square } from "lucide-react";
import { Task, Business, TaskPriority, BUSINESS_LABELS } from "@/lib/types";
import { generateId } from "@/lib/store";
import { BusinessBadge } from "./business-badge";
import { cn } from "@/lib/utils";

const PRIORITY_COLORS: Record<TaskPriority, string> = {
  high: "bg-neo-accent",
  medium: "bg-neo-secondary",
  low: "bg-neo-muted",
};

interface TaskListProps {
  tasks: Task[];
  onAdd: (task: Task) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onAdd, onToggle, onDelete }: TaskListProps) {
  const [title, setTitle] = useState("");
  const [business, setBusiness] = useState<Business>("abiemaxey");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [filter, setFilter] = useState<Business | "all">("all");

  const visible = filter === "all" ? tasks : tasks.filter((t) => t.business === filter);
  const open = visible.filter((t) => !t.done);
  const done = visible.filter((t) => t.done);

  function handleAdd() {
    if (!title.trim()) return;
    onAdd({
      id: generateId(),
      title: title.trim(),
      business,
      priority,
      done: false,
      createdAt: new Date().toISOString(),
    });
    setTitle("");
  }

  return (
    <section className="border-4 border-black shadow-[8px_8px_0px_0px_#000] bg-white flex flex-col h-full">
      {/* Header */}
      <div className="border-b-4 border-black bg-neo-accent px-6 py-4 flex items-center justify-between">
        <h2 className="font-black text-2xl uppercase tracking-tight">TASKS</h2>
        <span className="border-2 border-black bg-white font-black text-sm px-3 py-1">
          {open.length} OPEN
        </span>
      </div>

      {/* Filter tabs */}
      <div className="border-b-4 border-black flex">
        {(["all", "abiemaxey", "happyvoyager", "talentmucho"] as const).map((b) => (
          <button
            key={b}
            onClick={() => setFilter(b)}
            className={cn(
              "flex-1 py-2 text-[11px] font-black uppercase tracking-widest border-r-4 border-black last:border-r-0 transition-colors duration-100",
              filter === b ? "bg-black text-white" : "bg-white hover:bg-neo-secondary"
            )}
          >
            {b === "all" ? "ALL" : BUSINESS_LABELS[b].split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Add task */}
      <div className="border-b-4 border-black p-4 flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="NEW TASK..."
          className="flex-1 border-4 border-black h-11 px-3 font-bold text-sm uppercase placeholder:text-black/30 focus-visible:bg-neo-secondary focus-visible:outline-none"
        />
        <select
          value={business}
          onChange={(e) => setBusiness(e.target.value as Business)}
          className="border-4 border-black h-11 px-2 font-black text-[10px] uppercase tracking-wide focus-visible:outline-none bg-white"
        >
          <option value="abiemaxey">ABIE</option>
          <option value="happyvoyager">HV</option>
          <option value="talentmucho">TM</option>
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskPriority)}
          className="border-4 border-black h-11 px-2 font-black text-[10px] uppercase tracking-wide focus-visible:outline-none bg-white"
        >
          <option value="high">HIGH</option>
          <option value="medium">MED</option>
          <option value="low">LOW</option>
        </select>
        <button
          onClick={handleAdd}
          className="border-4 border-black bg-black text-white h-11 w-11 flex items-center justify-center hover:bg-neo-accent hover:text-black transition-colors duration-100 active:translate-x-[2px] active:translate-y-[2px]"
        >
          <Plus strokeWidth={3} className="h-5 w-5" />
        </button>
      </div>

      {/* Task items */}
      <div className="flex-1 overflow-y-auto">
        {open.length === 0 && done.length === 0 && (
          <p className="text-center font-black uppercase text-black/20 text-sm py-12 tracking-widest">
            NO TASKS YET
          </p>
        )}

        {open.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
        ))}

        {done.length > 0 && (
          <>
            <div className="border-y-4 border-black bg-black/5 px-4 py-2">
              <span className="font-black text-[10px] uppercase tracking-widest text-black/40">
                DONE ({done.length})
              </span>
            </div>
            {done.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
            ))}
          </>
        )}
      </div>
    </section>
  );
}

function TaskItem({
  task,
  onToggle,
  onDelete,
}: {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 border-b-2 border-black/10 group transition-colors duration-100",
        task.done ? "bg-black/5" : "hover:bg-neo-bg"
      )}
    >
      <button
        onClick={() => onToggle(task.id)}
        className="flex-shrink-0 text-black hover:text-neo-accent transition-colors duration-100"
        aria-label={task.done ? "Mark incomplete" : "Mark complete"}
      >
        {task.done ? (
          <CheckSquare strokeWidth={3} className="h-5 w-5" />
        ) : (
          <Square strokeWidth={3} className="h-5 w-5" />
        )}
      </button>

      <div
        className={cn(
          "w-2 h-2 flex-shrink-0 border-2 border-black",
          PRIORITY_COLORS[task.priority]
        )}
      />

      <span
        className={cn(
          "flex-1 font-bold text-sm uppercase tracking-wide",
          task.done && "line-through opacity-40"
        )}
      >
        {task.title}
      </span>

      <BusinessBadge business={task.business} />

      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 text-black/40 hover:text-neo-accent transition-all duration-100"
        aria-label="Delete task"
      >
        <Trash2 strokeWidth={3} className="h-4 w-4" />
      </button>
    </div>
  );
}
