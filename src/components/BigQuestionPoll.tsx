"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { CasePoll } from "@/lib/cases";

interface Props {
  caseSlug: string;
  caseNumber: string;
  poll: CasePoll;
}

const VOTE_EVENT = "fauxnaire-vote-update";

export function BigQuestionPoll({ caseSlug, caseNumber, poll }: Props) {
  const storageKey = `fauxnaire_vote_${caseSlug}`;

  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener("storage", onStoreChange);
    window.addEventListener(VOTE_EVENT, onStoreChange);
    return () => {
      window.removeEventListener("storage", onStoreChange);
      window.removeEventListener(VOTE_EVENT, onStoreChange);
    };
  }, []);

  const getSnapshot = useCallback((): "A" | "B" | null => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved === "A" || saved === "B" ? saved : null;
    } catch {
      return null;
    }
  }, [storageKey]);

  const choice = useSyncExternalStore(subscribe, getSnapshot, () => null);

  const handleVote = (picked: "A" | "B") => {
    try {
      window.localStorage.setItem(storageKey, picked);
      window.dispatchEvent(new Event(VOTE_EVENT));
    } catch {
      // Ignore storage restrictions
    }
  };

  const countA = poll.initialA + (choice === "A" ? 1 : 0);
  const countB = poll.initialB + (choice === "B" ? 1 : 0);
  const total = countA + countB;
  const pctA = Math.round((countA / total) * 100);
  const pctB = 100 - pctA;

  return (
    <div className="rounded-lg border border-[#D4AF37]/35 bg-[#121212] p-6 sm:p-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
          The Big Question &bull; {caseNumber}
        </span>
        {choice && (
          <span className="font-mono-dossier text-[11px] uppercase text-[#9A9488]">
            Vote recorded
          </span>
        )}
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#F4F1EA] uppercase">
        {poll.question}
      </h3>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {(["A", "B"] as const).map((opt) => {
          const label = opt === "A" ? poll.optionA : poll.optionB;
          const pct = opt === "A" ? pctA : pctB;
          const isSelected = choice === opt;

          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleVote(opt)}
              className={`relative overflow-hidden rounded border px-4 py-3.5 text-left transition ${
                isSelected
                  ? "border-[#D4AF37] bg-[#D4AF37]/10"
                  : "border-[#D4AF37]/25 bg-[#0A0A0A] hover:border-[#D4AF37]/60"
              }`}
            >
              {choice && (
                <div
                  className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                    isSelected ? "bg-[#D4AF37]/20" : "bg-white/5"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              )}
              <div className="relative flex items-center justify-between gap-3">
                <span className="font-display text-sm sm:text-base tracking-wider uppercase text-[#F4F1EA]">
                  {label}
                </span>
                {choice ? (
                  <span className="font-mono-dossier text-sm font-bold text-[#D4AF37]">
                    {pct}%
                  </span>
                ) : (
                  <span className="font-mono-dossier text-[11px] uppercase text-[#8A8478]">
                    Vote
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
