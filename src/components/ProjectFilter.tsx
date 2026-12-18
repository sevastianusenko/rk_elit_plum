"use client";

import { useState, type ReactNode } from "react";

// Filters the project grid by service and region. Without JS every card stays visible.
// Cards are rendered on the server and passed in with their keys, so this component only hides and shows them.

type Option = { value: string; label: string; count: number };
type Item = { key: string; service: string[]; region: string | null; node: ReactNode };

export function ProjectFilter({ items, services, regions }: { items: Item[]; services: Option[]; regions: Option[] }) {
  const [service, setService] = useState("");
  const [region, setRegion] = useState("");

  const shown = items.filter((i) => (!service || i.service.includes(service)) && (!region || i.region === region));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        <label className="field">
          <span className="label">Job</span>
          <select value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">All jobs</option>
            {services.map((o) => (
              <option key={o.value} value={o.value}>{o.label} ({o.count})</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="label">Area</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">All areas</option>
            {regions.map((o) => (
              <option key={o.value} value={o.value}>{o.label} ({o.count})</option>
            ))}
          </select>
        </label>
        <p className="filters-count" aria-live="polite">
          {shown.length} {shown.length === 1 ? "job" : "jobs"}
        </p>
      </div>
      <div className="pgrid">
        {items.map((i) => (
          <div key={i.key} hidden={!shown.includes(i)}>{i.node}</div>
        ))}
      </div>
    </>
  );
}
