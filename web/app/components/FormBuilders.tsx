"use client";

// Tap-to-fill blanks for the symptom sheet (hospital / pharmacy cards) and the lost-item message
// (left-on-train / lost-item cards). The Japanese is put together in lib/phrases.ts.
import { useT } from "@/lib/strings";
import { ASK_STAFF, LOST_COLOR, LOST_WHAT, LOST_WHEN, LOST_WHERE, SINCE, SYMPTOMS, type LostPick, type MedPick } from "@/lib/phrases";

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition ${on ? "bg-ink text-white ring-ink" : "bg-white text-stone-700 ring-amber-200"}`}
    >
      {children}
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-2.5">
      <p className="text-[11px] font-semibold text-stone-500">{label}</p>
      <div className="mt-1 flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

export function MedicalBuilder({ value, onChange }: { value: MedPick; onChange: (v: MedPick) => void }) {
  const { t, c } = useT();
  const set = (p: Partial<MedPick>) => onChange({ ...value, ...p });
  return (
    <div className="px-4 pt-2">
      <p className="text-xs font-semibold text-stone-600">{t.card.symptomsHint}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {SYMPTOMS.map((s) => {
          const on = value.symptoms.includes(s.id);
          return (
            <Chip key={s.id} on={on} onClick={() => set({ symptoms: on ? value.symptoms.filter((x) => x !== s.id) : [...value.symptoms, s.id] })}>
              {c.symptoms[s.id]}
            </Chip>
          );
        })}
      </div>
      <Row label={t.card.sinceLabel}>
        {SINCE.map((s) => (
          <Chip key={s.id} on={value.since === s.id} onClick={() => set({ since: value.since === s.id ? null : s.id })}>
            {c.sinceChip[s.id]}
          </Chip>
        ))}
      </Row>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <Chip on={value.chronic} onClick={() => set({ chronic: !value.chronic })}>
          {t.card.chronic}
        </Chip>
        <Chip on={value.meds} onClick={() => set({ meds: !value.meds })}>
          {t.card.meds}
        </Chip>
      </div>
    </div>
  );
}

export function LostBuilder({ value, onChange, fixedWhere }: { value: LostPick; onChange: (v: LostPick) => void; fixedWhere?: boolean }) {
  const { t, c } = useT();
  const set = (p: Partial<LostPick>) => onChange({ ...value, ...p });
  const where = LOST_WHERE.find((w) => w.id === value.where) ?? LOST_WHERE[0];
  return (
    <div className="px-4 pt-1">
      <Row label={t.card.lostWhat}>
        {LOST_WHAT.map((x) => (
          <Chip key={x.id} on={value.what === x.id} onClick={() => set({ what: value.what === x.id ? null : x.id })}>
            {c.lostWhat[x.id]}
          </Chip>
        ))}
      </Row>
      <Row label={t.card.lostColor}>
        {LOST_COLOR.map((x) => (
          <Chip key={x.id} on={value.color === x.id} onClick={() => set({ color: value.color === x.id ? null : x.id })}>
            {c.lostColor[x.id]}
          </Chip>
        ))}
      </Row>
      <Row label={t.card.lostWhen}>
        {LOST_WHEN.map((x) => (
          <Chip key={x.id} on={value.when === x.id} onClick={() => set({ when: value.when === x.id ? null : x.id })}>
            {c.lostWhen[x.id]}
          </Chip>
        ))}
      </Row>
      {fixedWhere ? null : (
        <Row label={t.card.lostWhere}>
          {LOST_WHERE.map((x) => (
            <Chip key={x.id} on={value.where === x.id} onClick={() => set({ where: x.id })}>
              {c.lostWhere[x.id]}
            </Chip>
          ))}
        </Row>
      )}
      <p className="mt-2.5 rounded-xl bg-white/70 px-3 py-2 text-xs leading-relaxed text-stone-700 ring-1 ring-amber-200/70">
        <span className="font-semibold">{t.card.lostGoLabel}:</span> {c.lostGo[where.id]}
      </p>
    </div>
  );
}

export function AskBuilder({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { t, c } = useT();
  return (
    <div className="px-4 pt-2">
      <p className="text-xs font-semibold text-stone-600">{t.card.askLabel}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {ASK_STAFF.map((q) => (
          <Chip key={q.id} on={value === q.id} onClick={() => onChange(q.id)}>
            {c.askStaff[q.id]}
          </Chip>
        ))}
      </div>
    </div>
  );
}
