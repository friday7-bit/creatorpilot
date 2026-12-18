"use client";

import { useState } from "react";

type IconName =
  | "arrow-up-right"
  | "calendar"
  | "check"
  | "clock"
  | "file"
  | "grid"
  | "library"
  | "message"
  | "settings"
  | "sparkles"
  | "video";

type ContentType = "Social Post" | "Blog Outline" | "Video Script";

const formats: { name: ContentType; description: string; icon: IconName }[] = [
  { name: "Social Post", description: "Short-form, scroll-stopping copy", icon: "message" },
  { name: "Blog Outline", description: "A clear structure for your next article", icon: "file" },
  { name: "Video Script", description: "A script built to keep viewers watching", icon: "video" },
];

const recentCreations: {
  title: string;
  type: ContentType;
  updated: string;
  status: string;
  color: string;
}[] = [
  {
    title: "5 ways to make your mornings more mindful",
    type: "Blog Outline",
    updated: "Today, 10:42 AM",
    status: "Ready to edit",
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "A little reminder to slow down",
    type: "Social Post",
    updated: "Yesterday, 4:18 PM",
    status: "Draft",
    color: "bg-sky-100 text-sky-700",
  },
  {
    title: "The story behind our new collection",
    type: "Video Script",
    updated: "Yesterday, 11:06 AM",
    status: "Ready to edit",
    color: "bg-amber-100 text-amber-700",
  },
];

const navigation: { name: string; href: string; icon: IconName }[] = [
  { name: "Dashboard", href: "#dashboard", icon: "grid" },
  { name: "Create Content", href: "#create-content", icon: "sparkles" },
  { name: "My Library", href: "#recent-creations", icon: "library" },
  { name: "Settings", href: "#workspace-settings", icon: "settings" },
];

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, string> = {
    "arrow-up-right": "M7 17 17 7M7 7h10v10",
    calendar: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
    check: "m5 12 4 4L19 6",
    clock: "M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h8",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    library: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z",
    message: "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z",
    settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-6v2m0 16v2m10-10h-2M4 12H2m17.1-7.1-1.4 1.4M6.3 17.7l-1.4 1.4m14.2 0-1.4-1.4M6.3 6.3 4.9 4.9",
    sparkles: "m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Zm7 12 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z",
    video: "m22 8-6 4 6 4V8ZM2 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6Z",
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function makeDemoPreview(type: ContentType, prompt: string) {
  if (type === "Blog Outline") {
    return `A practical guide to ${prompt}\n\n1. Start with the problem your reader wants to solve\n2. Share three helpful ideas they can try today\n3. Wrap up with one clear next step`;
  }

  if (type === "Video Script") {
    return `HOOK: “Have you ever wondered about ${prompt}?”\n\nMAIN POINT: Introduce the idea, share one useful tip, and give a quick example.\n\nCALL TO ACTION: “Save this for later and tell us what you think.”`;
  }

  return `A fresh thought on ${prompt}: small ideas can spark meaningful change. ✨\n\nWhat’s one thing you’d add? Share it below.\n\n#CreatorPilot #CreativeIdeas`;
}

export default function Home() {
  const [selectedType, setSelectedType] = useState<ContentType>("Social Post");
  const [prompt, setPrompt] = useState("");
  const [preview, setPreview] = useState("");

  function handleGenerate() {
    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt) return;
    setPreview(makeDemoPreview(selectedType, trimmedPrompt));
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc] font-sans text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col bg-[#10172a] text-slate-300 lg:flex">
        <a href="#dashboard" className="flex items-center gap-3 px-7 py-7">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500 text-white shadow-lg shadow-violet-950/30">
            <Icon name="sparkles" className="h-5 w-5" />
          </span>
          <span className="text-xl font-semibold tracking-tight text-white">
            Creator<span className="text-violet-300">Pilot</span>
          </span>
        </a>

        <div className="px-5 pt-5">
          <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
            Workspace
          </p>
          <nav aria-label="Main navigation" className="space-y-1">
            {navigation.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                aria-current={index === 0 ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  index === 0
                    ? "bg-violet-500/15 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon
                  name={item.icon}
                  className={`h-[18px] w-[18px] ${index === 0 ? "text-violet-300" : ""}`}
                />
                {item.name}
                {item.name === "Create Content" && (
                  <span className="ml-auto rounded-md bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold text-violet-200">
                    NEW
                  </span>
                )}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-auto px-5 pb-5">
          <div className="mb-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-300">Monthly words</span>
              <span className="text-slate-400">6.4k / 10k</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[64%] rounded-full bg-violet-400" />
            </div>
            <p className="mt-3 text-[11px] leading-5 text-slate-500">
              You’re building momentum. Keep creating!
            </p>
          </div>
          <div className="flex items-center gap-3 border-t border-white/10 px-2 pt-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-orange-400 text-xs font-bold text-orange-950">
              AM
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">Alex Morgan</p>
              <p className="text-xs text-slate-500">Personal workspace</p>
            </div>
            <Icon name="settings" className="h-4 w-4 text-slate-500" />
          </div>
        </div>
      </aside>

      <div className="lg:ml-64">
        <header className="border-b border-slate-200/80 bg-white/90 px-5 py-4 backdrop-blur sm:px-8 lg:hidden">
          <a href="#dashboard" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500 text-white">
              <Icon name="sparkles" className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Creator<span className="text-violet-600">Pilot</span>
            </span>
          </a>
          <nav
            aria-label="Main navigation"
            className="mt-4 flex gap-2 overflow-x-auto pb-1"
          >
            {navigation.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                aria-current={index === 0 ? "page" : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                  index === 0
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                <Icon name={item.icon} className="h-4 w-4" />
                {item.name}
              </a>
            ))}
          </nav>
        </header>

        <main
          id="dashboard"
          className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10"
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="mb-2 text-sm font-medium tracking-wide text-violet-600">
                YOUR CREATORPILOT WORKSPACE
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Good morning, Alex <span aria-hidden="true">✦</span>
              </h1>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Ready to turn a fresh idea into something wonderful?
              </p>
            </div>
            <a
              href="#create-content"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6d5ce8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-300 transition hover:bg-[#5d4bd7]"
            >
              <Icon name="sparkles" className="h-4 w-4" />
              Create something
            </a>
          </div>

          <section aria-label="Dashboard overview" className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Content created</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Icon name="file" className="h-[18px] w-[18px]" />
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <p className="text-3xl font-semibold tracking-tight">24</p>
                <p className="mb-1 text-xs font-medium text-emerald-600">↗ 12% this month</p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Words drafted</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <Icon name="message" className="h-[18px] w-[18px]" />
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <p className="text-3xl font-semibold tracking-tight">6.4k</p>
                <p className="mb-1 text-xs font-medium text-slate-400">of 10k monthly</p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Time saved</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Icon name="clock" className="h-[18px] w-[18px]" />
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <p className="text-3xl font-semibold tracking-tight">8.5 hrs</p>
                <p className="mb-1 text-xs font-medium text-emerald-600">↗ You’re on a roll</p>
              </div>
            </div>
          </section>

          <section
            id="create-content"
            aria-labelledby="create-heading"
            className="mb-9 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30 sm:p-7"
          >
            <div className="mb-6 flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Icon name="sparkles" className="h-5 w-5" />
              </span>
              <div>
                <h2 id="create-heading" className="text-lg font-semibold tracking-tight">
                  What are we creating today?
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose a format, share your idea, and let the creativity flow.
                </p>
              </div>
            </div>

            <div className="mb-5 grid gap-3 md:grid-cols-3">
              {formats.map((format) => {
                const isSelected = selectedType === format.name;
                return (
                  <button
                    key={format.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedType(format.name);
                      setPreview("");
                    }}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-violet-400 bg-violet-50/70 ring-2 ring-violet-100"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-violet-100 text-violet-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon name={format.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-800">
                        {format.name}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-slate-500">
                        {format.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <label
              htmlFor="content-prompt"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Describe your idea
            </label>
            <textarea
              id="content-prompt"
              value={prompt}
              onChange={(event) => {
                setPrompt(event.target.value);
                setPreview("");
              }}
              placeholder="For example: a friendly post about small habits that make a big difference..."
              rows={3}
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                A little detail goes a long way. Be as specific as you like.
              </p>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={!prompt.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6d5ce8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5d4bd7] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Icon name="sparkles" className="h-4 w-4" />
                Generate {selectedType}
              </button>
            </div>
            {preview && (
              <div
                aria-live="polite"
                className="mt-5 rounded-xl border border-violet-100 bg-violet-50/60 p-4"
              >
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-700">
                  <Icon name="check" className="h-4 w-4" />
                  Local demo preview — not AI generated
                </div>
                <p className="whitespace-pre-line text-sm leading-6 text-slate-700">
                  {preview}
                </p>
              </div>
            )}
          </section>

          <section id="recent-creations" aria-labelledby="recent-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="recent-heading" className="text-lg font-semibold tracking-tight">
                  Recent creations
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Pick up where you left off.
                </p>
              </div>
              <a
                href="#recent-creations"
                className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-700"
              >
                View library
                <Icon name="arrow-up-right" className="h-4 w-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/30">
              {recentCreations.map((creation, index) => (
                <article
                  key={creation.title}
                  className={`flex flex-wrap items-center gap-4 px-5 py-4 sm:px-6 ${
                    index < recentCreations.length - 1 ? "border-b border-slate-100" : ""
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${creation.color}`}
                  >
                    <Icon
                      name={
                        creation.type === "Social Post"
                          ? "message"
                          : creation.type === "Blog Outline"
                            ? "file"
                            : "video"
                      }
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-slate-800">
                      {creation.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {creation.type}
                      <span className="mx-2 text-slate-300">•</span>
                      {creation.updated}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      creation.status === "Draft"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        creation.status === "Draft" ? "bg-amber-500" : "bg-emerald-500"
                      }`}
                    />
                    {creation.status}
                  </span>
                </article>
              ))}
            </div>
          </section>

          <p className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
            <Icon name="calendar" className="h-4 w-4" />
            Your ideas, all in one place.
          </p>
          <div
            id="workspace-settings"
            className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-sm"
          >
            <div className="flex items-center gap-3">
              <Icon name="settings" className="h-5 w-5 text-slate-400" />
              <div>
                <p className="font-medium text-slate-700">Personal workspace</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Signed in as Alex Morgan · Free plan
                </p>
              </div>
            </div>
            <span className="text-xs font-medium text-slate-400">
              Settings preview
            </span>
          </div>
        </main>
      </div>
    </div>
  );
}
