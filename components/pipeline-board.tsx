"use client";

import { useState } from "react";
import { Plus, ChevronRight, ChevronLeft, Trash2, Euro } from "lucide-react";
import {
  Deal,
  Business,
  PipelineStage,
  PIPELINE_STAGES,
  STAGE_LABELS,
  STAGE_COLORS,
  BUSINESS_LABELS,
} from "@/lib/types";
import { generateId } from "@/lib/store";
import { BusinessBadge } from "./business-badge";
import { cn, formatCurrency as fmt } from "@/lib/utils";

interface PipelineBoardProps {
  deals: Deal[];
  onAdd: (deal: Deal) => void;
  onMove: (id: string, stage: PipelineStage) => void;
  onDelete: (id: string) => void;
}

export function PipelineBoard({ deals, onAdd, onMove, onDelete }: PipelineBoardProps) {
  const [showForm, setShowForm] = useState(false);
  const [clientName, setClientName] = useState("");
  const [business, setBusiness] = useState<Business>("happyvoyager");
  const [value, setValue] = useState("");
  const [notes, setNotes] = useState("");

  const totalPipeline = deals
    .filter((d) => d.stage !== "won")
    .reduce((sum, d) => sum + d.value, 0);

  const wonTotal = deals
    .filter((d) => d.stage === "won")
    .reduce((sum, d) => sum + d.value, 0);

  function handleAdd() {
    if (!clientName.trim()) return;
    onAdd({
      id: generateId(),
      clientName: clientName.trim(),
      business,
      stage: "lead",
      value: Number(value) || 0,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    });
    setClientName("");
    setValue("");
    setNotes("");
    setShowForm(false);
  }

  return (
    <section className="border-4 border-black shadow-[8px_8px_0px_0px_#000] bg-white flex flex-col h-full">
      {/* Header */}
      <div className="border-b-4 border-black bg-neo-secondary px-6 py-4 flex items-center justify-between">
        <h2 className="font-black text-2xl uppercase tracking-tight">PIPELINE</h2>
        <div className="flex items-center gap-3">
          <div className="border-2 border-black bg-white px-3 py-1">
            <span className="font-black text-sm">€{wonTotal > 0 ? fmt(wonTotal).replace("€","") : "0"} WON</span>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="border-4 border-black bg-black text-white h-9 px-4 font-black text-xs uppercase tracking-wider hover:bg-neo-accent hover:text-black transition-colors duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center gap-2 shadow-[4px_4px_0px_0px_#000]"
          >
            <Plus strokeWidth={3} className="h-4 w-4" />
            ADD DEAL
          </button>
        </div>
      </div>

      {/* Add deal form */}
      {showForm && (
        <div className="border-b-4 border-black bg-neo-muted/30 p-4 flex flex-wrap gap-2">
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="CLIENT NAME"
            className="border-4 border-black h-11 px-3 font-bold text-sm uppercase placeholder:text-black/30 focus-visible:bg-neo-secondary focus-visible:outline-none flex-1 min-w-[160px]"
          />
          <select
            value={business}
            onChange={(e) => setBusiness(e.target.value as Business)}
            className="border-4 border-black h-11 px-2 font-black text-[10px] uppercase tracking-wide focus-visible:outline-none bg-white"
          >
            {(Object.keys(BUSINESS_LABELS) as Business[]).map((b) => (
              <option key={b} value={b}>
                {BUSINESS_LABELS[b].split(" ")[0]}
              </option>
            ))}
          </select>
          <div className="relative">
            <Euro strokeWidth={3} className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="0"
              className="border-4 border-black h-11 pl-8 pr-3 font-bold text-sm focus-visible:bg-neo-secondary focus-visible:outline-none w-28"
            />
          </div>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="NOTES (OPTIONAL)"
            className="border-4 border-black h-11 px-3 font-bold text-sm uppercase placeholder:text-black/30 focus-visible:bg-neo-secondary focus-visible:outline-none flex-1 min-w-[120px]"
          />
          <button
            onClick={handleAdd}
            className="border-4 border-black bg-black text-white h-11 px-4 font-black text-xs uppercase hover:bg-neo-accent hover:text-black transition-colors duration-100 active:translate-x-[2px] active:translate-y-[2px]"
          >
            SAVE
          </button>
          <button
            onClick={() => setShowForm(false)}
            className="border-4 border-black bg-white h-11 px-4 font-black text-xs uppercase hover:bg-neo-muted transition-colors duration-100"
          >
            CANCEL
          </button>
        </div>
      )}

      {/* Kanban columns */}
      <div className="flex-1 overflow-hidden grid grid-cols-4 divide-x-4 divide-black">
        {PIPELINE_STAGES.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage === stage);
          const stageTotal = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div key={stage} className="flex flex-col overflow-hidden">
              <div
                className={cn(
                  "border-b-4 border-black px-3 py-2 flex items-center justify-between",
                  STAGE_COLORS[stage]
                )}
              >
                <span className="font-black text-xs uppercase tracking-widest">
                  {STAGE_LABELS[stage]}
                </span>
                <span className="font-black text-xs border-2 border-current px-1.5 py-0.5">
                  {stageDeals.length}
                </span>
              </div>

              {stageTotal > 0 && (
                <div className="border-b-2 border-black/10 px-3 py-1 bg-black/5">
                  <span className="font-black text-[10px] uppercase tracking-wider text-black/50">
                    {fmt(stageTotal)}
                  </span>
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-2">
                {stageDeals.length === 0 && (
                  <p className="text-center font-black text-[10px] uppercase tracking-widest text-black/15 py-8">
                    EMPTY
                  </p>
                )}
                {stageDeals.map((deal) => (
                  <DealCard
                    key={deal.id}
                    deal={deal}
                    onMove={onMove}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function DealCard({
  deal,
  onMove,
  onDelete,
}: {
  deal: Deal;
  onMove: (id: string, stage: PipelineStage) => void;
  onDelete: (id: string) => void;
}) {
  const currentIdx = PIPELINE_STAGES.indexOf(deal.stage);
  const canGoBack = currentIdx > 0;
  const canGoForward = currentIdx < PIPELINE_STAGES.length - 1;

  return (
    <div className="border-4 border-black bg-white shadow-[4px_4px_0px_0px_#000] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#000] transition-all duration-200 group">
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-1">
          <span className="font-black text-sm uppercase leading-tight flex-1">
            {deal.clientName}
          </span>
          <button
            onClick={() => onDelete(deal.id)}
            className="opacity-0 group-hover:opacity-100 text-black/30 hover:text-neo-accent transition-all duration-100 flex-shrink-0"
            aria-label="Delete deal"
          >
            <Trash2 strokeWidth={3} className="h-3.5 w-3.5" />
          </button>
        </div>

        <BusinessBadge business={deal.business} />

        {deal.value > 0 && (
          <span className="font-black text-sm">{fmt(deal.value)}</span>
        )}

        {deal.notes && (
          <p className="font-bold text-[11px] text-black/50 uppercase leading-tight">
            {deal.notes}
          </p>
        )}
      </div>

      {/* Stage nav */}
      <div className="border-t-4 border-black flex">
        <button
          onClick={() => canGoBack && onMove(deal.id, PIPELINE_STAGES[currentIdx - 1])}
          disabled={!canGoBack}
          className={cn(
            "flex-1 flex items-center justify-center py-1.5 border-r-2 border-black",
            canGoBack
              ? "hover:bg-neo-muted transition-colors duration-100"
              : "opacity-20 cursor-not-allowed"
          )}
          aria-label="Move back"
        >
          <ChevronLeft strokeWidth={3} className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => canGoForward && onMove(deal.id, PIPELINE_STAGES[currentIdx + 1])}
          disabled={!canGoForward}
          className={cn(
            "flex-1 flex items-center justify-center py-1.5 border-l-2 border-black",
            canGoForward
              ? "hover:bg-neo-secondary transition-colors duration-100"
              : "opacity-20 cursor-not-allowed"
          )}
          aria-label="Move forward"
        >
          <ChevronRight strokeWidth={3} className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
