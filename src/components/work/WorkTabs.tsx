"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clients } from "@/data/clients";
import { crafts } from "@/data/crafts";
import {
  projects,
  projectsForClient,
  projectsForCraft,
  projectHref,
} from "@/data/projects";
import { getClient } from "@/data/clients";
import { Eyebrow } from "@/components/ui/layout";
import { FrameBrackets } from "@/components/ui/layout";
import { cn } from "@/lib/utils";
import type { Wash } from "@/components/ui/FrameFallback";

const WASHES: Wash[] = ["rose", "sage", "powder"];

type Tab = "client" | "craft";

/**
 * Blueprint §2 — the Work page's two doors. Two tabs, By Client default.
 * `/work/#by-craft` deep-links the craft tab (used by the home doors).
 * Both tabs lead to the same project pages. An "all projects" list sits
 * beneath (blueprint: nobody should have to pick a door to see anything).
 */
export function WorkTabs() {
  const [tab, setTab] = useState<Tab>("client");

  // Deep links: /work/#by-craft opens the craft door.
  useEffect(() => {
    const apply = () => {
      if (window.location.hash === "#by-craft") setTab("craft");
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return (
    <div>
      {/* tab header */}
      <div
        role="tablist"
        aria-label="Browse the work"
        className="flex gap-2 border-b border-hairline"
      >
        {(
          [
            { key: "client", label: "By Client" },
            { key: "craft", label: "By Craft" },
          ] as const
        ).map(({ key, label }) => (
          <button
            key={key}
            role="tab"
            id={`tab-${key}`}
            aria-selected={tab === key}
            aria-controls={`panel-${key}`}
            onClick={() => setTab(key)}
            className={cn(
              "font-display -mb-px min-h-[44px] rounded-t-[2px] border-b-2 px-4 pb-3 pt-2 text-[1.05rem] transition-colors duration-100",
              tab === key
                ? "border-ink text-ink"
                : "border-transparent text-ink-muted hover:text-ink"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* by client */}
      <div
        role="tabpanel"
        id="panel-client"
        aria-labelledby="tab-client"
        hidden={tab !== "client"}
        className="pt-10"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, i) => {
            const count = projectsForClient(client.slug).length;
            return (
              <Link
                key={client.slug}
                href={`/work/client/${client.slug}/`}
                className="group relative flex flex-col gap-5 rounded-[4px] border border-hairline bg-surface p-7 transition-colors duration-100 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <div
                  aria-hidden="true"
                  className="relative w-full overflow-hidden ring-1 ring-hairline"
                  style={{ aspectRatio: "16 / 9" }}
                >
                  <div className={cn("wash", `wash--${WASHES[i % 3]}`)} />
                  <FrameBrackets />
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[1.2rem] leading-tight">
                    {client.name}
                  </span>
                  <span className="slate-label">
                    {count} project{count === 1 ? "" : "s"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* by craft */}
      <div
        role="tabpanel"
        id="panel-craft"
        aria-labelledby="tab-craft"
        hidden={tab !== "craft"}
        className="pt-10"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {crafts.map((craft) => {
            const count = projectsForCraft(craft.slug).length;
            return (
              <Link
                key={craft.slug}
                href={`/work/craft/${craft.slug}/`}
                className="group flex flex-col gap-3 rounded-[4px] border border-hairline bg-surface p-7 transition-colors duration-100 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[1.15rem] leading-tight">
                    {craft.name}
                  </span>
                  <span className="slate-label shrink-0">
                    {count} project{count === 1 ? "" : "s"}
                  </span>
                </div>
                <p className="text-[0.95rem] leading-relaxed text-ink-muted">
                  {craft.line}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* all projects */}
      <div id="all" className="scroll-mt-8 pt-20">
        <Eyebrow className="mb-6">All work</Eyebrow>
        <ul className="border-t border-hairline">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Link
                href={projectHref(project)}
                className="group -mx-3 grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-hairline px-3 py-5 transition-colors hover:bg-surface sm:gap-8"
              >
                <span className="slate-label">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                  <span className="font-display text-[clamp(1.15rem,1.9vw,1.6rem)] leading-tight">
                    {project.title}
                  </span>
                  <span className="slate-label truncate">
                    {getClient(project.client)?.name}
                  </span>
                </span>
                <span className="flex items-center gap-4 sm:gap-6">
                  {project.headline ? (
                    <span
                      className="hidden text-right sm:block"
                      aria-label={project.headline.aria}
                    >
                      <span className="font-mono text-sm tabular-nums">
                        {project.headline.value}
                      </span>{" "}
                      <span className="slate-label">
                        {project.headline.label}
                      </span>
                    </span>
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="text-ink-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                  >
                    ↗
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
