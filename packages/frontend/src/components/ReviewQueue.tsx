import React from "react";

export interface ReviewItem {
  id: string;
  timestamp: string;
  role: string;
  question: string;
  answer: string;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

interface ReviewQueueProps {
  items: ReviewItem[];
  onUpdateStatus: (id: string, status: "APPROVED" | "REJECTED") => void;
}

export const ReviewQueue: React.FC<ReviewQueueProps> = ({ items, onUpdateStatus }) => {
  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200">
        <h2 className="text-sm font-bold text-slate-900">
          Human-in-the-Loop (HITL) Compliance Review Queue
        </h2>
        <p className="text-xs text-slate-500">
          Captures guardrail interventions, low-confidence answers, and escalated queries for
          auditor sign-off.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white p-12 rounded-xl border border-slate-200 text-center text-sm text-slate-500">
          No interactions currently flagged for human review. Trigger a guardrail block or escalate
          a response to inspect it here.
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono font-bold text-slate-700">#{item.id}</span>
                <span className="text-slate-400">• {item.timestamp}</span>
                <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-slate-700">
                  Role: {item.role}
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-medium">
                  {item.reason}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {item.status === "PENDING" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "APPROVED")}
                      className="px-3 py-1 text-xs font-semibold rounded bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      Approve & Log
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "REJECTED")}
                      className="px-3 py-1 text-xs font-semibold rounded bg-red-600 text-white hover:bg-red-700"
                    >
                      Reject / Block
                    </button>
                  </>
                ) : (
                  <span
                    className={`px-2.5 py-1 text-xs font-bold rounded ${
                      item.status === "APPROVED"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {item.status}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <p>
                <strong className="text-slate-700">Prompt:</strong> {item.question}
              </p>
              <p className="text-slate-600">
                <strong className="text-slate-700">System Output:</strong> {item.answer}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
