export function AdSlot({ label }: { label: string }) {
  return (
    <aside className="ad-slot" aria-label="Advertisement">
      <p className="ad-kicker">Advertisement</p>
      <p className="ad-title">{label}</p>
      <p className="ad-copy">Space reserved for a partner. Medit USA LTD, Ghana.</p>
    </aside>
  );
}
