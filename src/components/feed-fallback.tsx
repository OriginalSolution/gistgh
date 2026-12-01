export function ChromeFallback() {
  return (
    <div className="masthead" aria-hidden="true">
      <div className="wrap">
        <div className="skel skel-bar" />
      </div>
    </div>
  );
}

export function FeedFallback() {
  return (
    <div className="wrap" aria-busy="true" aria-label="Loading headlines">
      <div className="skel skel-breaking" />
      <div className="stack">
        <div className="skel skel-feature" />
        <div className="skel skel-card" />
        <div className="skel skel-card" />
      </div>
    </div>
  );
}
