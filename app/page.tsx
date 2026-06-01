"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { Task, Deal, PipelineStage } from "@/lib/types";
import { loadTasks, saveTasks, loadDeals, saveDeals } from "@/lib/store";
import { TaskList } from "@/components/task-list";
import { PipelineBoard } from "@/components/pipeline-board";

export default function CommandCentre() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTasks(loadTasks());
    setDeals(loadDeals());
    setMounted(true);
  }, []);

  function addTask(task: Task) {
    const next = [task, ...tasks];
    setTasks(next);
    saveTasks(next);
  }

  function toggleTask(id: string) {
    const next = tasks.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    setTasks(next);
    saveTasks(next);
  }

  function deleteTask(id: string) {
    const next = tasks.filter((t) => t.id !== id);
    setTasks(next);
    saveTasks(next);
  }

  function addDeal(deal: Deal) {
    const next = [deal, ...deals];
    setDeals(next);
    saveDeals(next);
  }

  function moveDeal(id: string, stage: PipelineStage) {
    const next = deals.map((d) => (d.id === id ? { ...d, stage } : d));
    setDeals(next);
    saveDeals(next);
  }

  function deleteDeal(id: string) {
    const next = deals.filter((d) => d.id !== id);
    setDeals(next);
    saveDeals(next);
  }

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col bg-neo-bg">
      {/* Header */}
      <header className="border-b-4 border-black bg-black text-white px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="border-4 border-neo-accent bg-neo-accent h-10 w-10 flex items-center justify-center rotate-12">
            <Star strokeWidth={3} fill="#000" className="h-5 w-5 text-black" />
          </div>
          <div>
            <h1 className="font-black text-xl uppercase tracking-tight leading-none">
              COMMAND CENTRE
            </h1>
            <p className="font-bold text-[11px] uppercase tracking-widest text-white/40 leading-none mt-0.5">
              ABIE MAXEY
            </p>
          </div>
        </div>
        <div className="border-2 border-white/20 px-3 py-1.5">
          <span className="font-bold text-xs uppercase tracking-wider text-white/60">
            {today}
          </span>
        </div>
      </header>

      {/* Main grid */}
      <main className="flex-1 p-4 md:p-6 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 md:gap-6 min-h-0">
        <div style={{ minHeight: "480px" }}>
          <TaskList
            tasks={tasks}
            onAdd={addTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </div>
        <div style={{ minHeight: "520px" }}>
          <PipelineBoard
            deals={deals}
            onAdd={addDeal}
            onMove={moveDeal}
            onDelete={deleteDeal}
          />
        </div>
      </main>

      {/* Footer stripe */}
      <div className="border-t-4 border-black bg-neo-secondary px-6 py-2 flex items-center gap-6 flex-shrink-0">
        {["ABIEMAXEY.COM", "HAPPYVOYAGER.COM", "TALENTMUCHO.COM"].map((b) => (
          <div key={b} className="flex items-center gap-2">
            <div className="w-2 h-2 bg-black" />
            <span className="font-black text-[10px] uppercase tracking-widest">{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
