import React, { useState } from "react";
import {
  ShieldAlert,
  FileText,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export interface AttributionSource {
  id: string;
  documentName: string;
  excerpt: string;
  confidenceScore: number;
}

export interface RagQueryResponse {
  answer: string;
  citations: AttributionSource[];
  requiresHumanReview: boolean;
  governanceMetadata: {
    appliedAccessLevels: string[];
    averageConfidence: number;
  };
}

interface ResponseCardProps {
  response: RagQueryResponse;
  onEscalate: () => void;
}

export const ResponseCard: React.FC<ResponseCardProps> = ({ response, onEscalate }) => {
  const [expandedCitation, setExpandedCitation] = useState<string | null>(null);
  const confidencePct = (response.governanceMetadata.averageConfidence * 100).toFixed(1);
  const scopeLabel = response.governanceMetadata.appliedAccessLevels.join(", ");

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {response.requiresHumanReview ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
              <ShieldAlert className="w-3.5 h-3.5" />
              Flagged / Guardrail Intervened
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Verified Grounded Output
            </span>
          )}

          <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-200/70 text-slate-700">
            Confidence: {confidencePct}%
          </span>

          <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-200/70 text-slate-700">
            RBAC Scope: [{scopeLabel}]
          </span>
        </div>

        <button
          type="button"
          onClick={onEscalate}
          className="text-xs font-medium text-slate-600 hover:text-amber-700 underline"
        >
          Escalate to HITL Queue
        </button>
      </div>

      <div className="p-6">
        {response.requiresHumanReview && (
          <div className="mb-4 p-3 rounded-lg bg-amber-50 border-l-4 border-amber-500 text-xs text-amber-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Governance Audit Notice:</strong> This interaction was automatically logged
              to the Human-in-the-Loop review queue for compliance verification.
            </div>
          </div>
        )}

        <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
          {response.answer}
        </div>
      </div>

      {response.citations.length > 0 && (
        <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-200">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Approved Knowledge Attribution ({response.citations.length})
          </h3>
          <div className="space-y-2">
            {response.citations.map((cite) => {
              const isOpen = expandedCitation === cite.id;
              const matchPct = (cite.confidenceScore * 100).toFixed(1);
              return (
                <div
                  key={cite.id}
                  className="border border-slate-200 rounded-lg bg-white p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setExpandedCitation(isOpen ? null : cite.id)}
                      className="flex items-center gap-2 font-semibold text-blue-700 hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      [{cite.id}] {cite.documentName}
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <span className="font-mono text-slate-600">Similarity: {matchPct}%</span>
                  </div>
                  {isOpen && (
                    <pre className="mt-2 p-2.5 rounded bg-slate-50 border border-slate-200 text-slate-700 whitespace-pre-wrap font-sans">
                      {cite.excerpt}
                    </pre>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
