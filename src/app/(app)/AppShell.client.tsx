"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ReactNode, useEffect, useMemo, useState } from "react"

type ThemeKey = "indigo" | "rose" | "emerald" | "slate"

type ThemeDef = {
  key: ThemeKey
  label: string
  mode: "light" | "dark"
  dotClass: string
  vars: Record<string, string>
}

const THEMES: ThemeDef[] = [
  {
    key: "indigo",
    label: "Indigo",
    mode: "light",
    dotClass: "bg-indigo-600",
    vars: {
      "--app-bg": "#f7f7ff",
      "--panel": "#ffffff",
      "--panel-2": "#f3f4ff",
      "--border": "#e6e7ff",
      "--text": "#0f172a",
      "--muted": "#475569",
      "--muted-2": "#64748b",
      "--sidebar-bg": "#ffffff",
      "--sidebar-border": "#e6e7ff",
      "--hover": "rgba(79,70,229,0.08)",
      "--accent": "#4f46e5",
      "--accent-2": "#a5b4fc",
      "--shadow": "0 10px 30px rgba(15, 23, 42, 0.06)",
    },
  },
  {
    key: "rose",
    label: "Rose",
    mode: "light",
    dotClass: "bg-rose-600",
    vars: {
      "--app-bg": "#fff7f9",
      "--panel": "#ffffff",
      "--panel-2": "#fff1f4",
      "--border": "#ffe0e8",
      "--text": "#111827",
      "--muted": "#4b5563",
      "--muted-2": "#6b7280",
      "--sidebar-bg": "#ffffff",
      "--sidebar-border": "#ffe0e8",
      "--hover": "rgba(225,29,72,0.08)",
      "--accent": "#e11d48",
      "--accent-2": "#fda4af",
      "--shadow": "0 10px 30px rgba(17, 24, 39, 0.06)",
    },
  },
  {
    key: "emerald",
    label: "Emerald",
    mode: "dark",
    dotClass: "bg-emerald-500",
    vars: {
      "--app-bg": "#07140f",
      "--panel": "#0b1f17",
      "--panel-2": "#092017",
      "--border": "#143428",
      "--text": "#ecfdf5",
      "--muted": "#a7f3d0",
      "--muted-2": "#6ee7b7",
      "--sidebar-bg": "#081a13",
      "--sidebar-border": "#143428",
      "--hover": "rgba(16,185,129,0.10)",
      "--accent": "#10b981",
      "--accent-2": "#34d399",
      "--shadow": "0 16px 40px rgba(0,0,0,0.35)",
    },
  },
  {
    key: "slate",
    label: "Slate",
    mode: "dark",
    dotClass: "bg-slate-400",
    vars: {
      "--app-bg": "#070a10",
      "--panel": "#0b1220",
      "--panel-2": "#0a1326",
      "--border": "#1f2a44",
      "--text": "#e5e7eb",
      "--muted": "#cbd5e1",
      "--muted-2": "#94a3b8",
      "--sidebar-bg": "#080f1d",
      "--sidebar-border": "#1f2a44",
      "--hover": "rgba(148,163,184,0.10)",
      "--accent": "#94a3b8",
      "--accent-2": "#e2e8f0",
      "--shadow": "0 16px 40px rgba(0,0,0,0.40)",
    },
  },
]

function applyTheme(theme: ThemeDef) {
  const root = document.documentElement
  for (const [k, v] of Object.entries(theme.vars)) root.style.setProperty(k, v)
  if (theme.mode === "dark") root.classList.add("dark")
  else root.classList.remove("dark")
}

function ThemeDot({
  theme,
  active,
  onClick,
}: {
  theme: ThemeDef
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "h-6 w-6 rounded-full border transition",
        active ? "ring-2 ring-offset-2" : "hover:scale-[1.04]",
      ].join(" ")}
      style={{
        borderColor: "var(--border)",
        boxShadow: active ? "0 0 0 2px var(--accent-2)" : "none",
      }}
      aria-label={`${theme.label} (${theme.mode})`}
      title={`${theme.label} (${theme.mode})`}
    >
      <span className={["block h-full w-full rounded-full", theme.dotClass].join(" ")} />
    </button>
  )
}

function NavItem({
  href,
  label,
  right,
}: {
  href: string
  label: string
  right?: ReactNode
}) {
  const pathname = usePathname()
  const active = pathname === href || pathname.startsWith(href + "/")

  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm transition"
      style={{
        color: active ? "#ffffff" : "var(--text)",
        backgroundColor: active ? "var(--accent)" : "transparent",
      }}
    >
      <span className="font-medium">{label}</span>

      <div className="flex items-center gap-2">
        {right ? (
          <span
            className="rounded-full px-2 py-0.5 text-[11px] tabular-nums"
            style={{
              backgroundColor: active
                ? "rgba(255,255,255,0.16)"
                : "color-mix(in srgb, var(--accent) 12%, transparent)",
              color: active ? "rgba(255,255,255,0.92)" : "var(--muted)",
              border: active
                ? "1px solid rgba(255,255,255,0.18)"
                : "1px solid var(--border)",
            }}
          >
            {right}
          </span>
        ) : null}

        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: active ? "rgba(255,255,255,0.85)" : "var(--accent)",
            opacity: active ? 1 : 0.55,
          }}
        />
      </div>
    </Link>
  )
}

export default function AppShell({ children, email }: { children: ReactNode; email: string | null }) {
  const [themeKey, setThemeKey] = useState<ThemeKey>("indigo")
  const [pickerCollapsed, setPickerCollapsed] = useState(false)

  const [usage, setUsage] = useState<{
    contacts: number
    tasks: number
    interactions: number
    limits: { contacts: number; tasks: number; interactions: number }
  } | null>(null)

  const theme = useMemo(
    () => THEMES.find((t) => t.key === themeKey) ?? THEMES[0],
    [themeKey]
  )

  useEffect(() => {
    const savedTheme = (localStorage.getItem("crm_theme") as ThemeKey | null) ?? "indigo"
    const savedCollapsed = localStorage.getItem("crm_theme_picker_collapsed")
    setThemeKey(savedTheme)
    setPickerCollapsed(savedCollapsed === "1")
  }, [])

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem("crm_theme", theme.key)
  }, [theme])

  useEffect(() => {
    localStorage.setItem("crm_theme_picker_collapsed", pickerCollapsed ? "1" : "0")
  }, [pickerCollapsed])

  useEffect(() => {
    let cancelled = false

    fetch("/api/usage")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data) setUsage(data)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [])

  const lightThemes = THEMES.filter((t) => t.mode === "light")
  const darkThemes = THEMES.filter((t) => t.mode === "dark")

  return (
    <div
      className="min-h-screen flex"
      style={{
        backgroundColor: "var(--app-bg)",
        color: "var(--text)",
      }}
    >
      {/* Sidebar */}
      <aside
        className="w-72 flex flex-col border-r"
        style={{
          backgroundColor: "var(--sidebar-bg)",
          borderColor: "var(--sidebar-border)",
        }}
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-lg font-semibold tracking-tight" style={{ color: "var(--text)" }}>
                CRM
              </div>

              {/* Plan badge */}
              <div
                className="mt-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--accent) 15%, transparent)",
                  color: "var(--accent)",
                  border: "1px solid var(--border)",
                }}
              >
                Free Plan
              </div>

              <div className="mt-2 text-[11px]" style={{ color: "var(--muted-2)" }}>
                themes • usage counters
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPickerCollapsed((v) => !v)}
              className="text-[11px] transition"
              style={{ color: "var(--muted-2)" }}
              title={pickerCollapsed ? "Show themes" : "Hide themes"}
              aria-label={pickerCollapsed ? "Show themes" : "Hide themes"}
            >
              {pickerCollapsed ? "Themes" : "Hide"}
            </button>
          </div>

          {/* Theme picker */}
          {!pickerCollapsed ? (
            <div className="mt-4">
              <div
                className="rounded-2xl border p-3"
                style={{
                  backgroundColor: "var(--panel-2)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-semibold" style={{ color: "var(--muted)" }}>
                    Light
                  </div>
                  <div className="flex gap-2">
                    {lightThemes.map((t) => (
                      <ThemeDot
                        key={t.key}
                        theme={t}
                        active={t.key === themeKey}
                        onClick={() => setThemeKey(t.key)}
                      />
                    ))}
                  </div>
                </div>

                <div className="my-3 h-px" style={{ backgroundColor: "var(--border)" }} />

                <div className="flex items-center justify-between">
                  <div className="text-[11px] font-semibold" style={{ color: "var(--muted)" }}>
                    Dark
                  </div>
                  <div className="flex gap-2">
                    {darkThemes.map((t) => (
                      <ThemeDot
                        key={t.key}
                        theme={t}
                        active={t.key === themeKey}
                        onClick={() => setThemeKey(t.key)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-2 text-[11px]" style={{ color: "var(--muted-2)" }}>
                Current: <span style={{ color: "var(--text)" }}>{theme.label}</span>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-[11px]" style={{ color: "var(--muted-2)" }}>
                {theme.label} ({theme.mode})
              </span>
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
            </div>
          )}

          {/* Nav */}
          <div className="mt-6 space-y-2">
            <NavItem href="/dashboard" label="Dashboard" />

            <NavItem
              href="/contacts"
              label="Contacts"
              right={usage ? `${usage.contacts}/${usage.limits.contacts}` : "…"}
            />

            <NavItem
              href="/tasks"
              label="Tasks"
              right={usage ? `${usage.tasks}/${usage.limits.tasks}` : "…"}
            />

            <NavItem href="/settings" label="Settings" />
          </div>

          {/* Optional: show interactions count without adding a nav route */}
          <div
            className="mt-4 rounded-2xl border px-3 py-2"
            style={{
              backgroundColor: "var(--panel-2)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-semibold" style={{ color: "var(--muted)" }}>
                Logs
              </div>
              <div className="text-[11px] tabular-nums" style={{ color: "var(--text)" }}>
                {usage ? `${usage.interactions}/${usage.limits.interactions}` : "…"}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto p-6 border-t" style={{ borderColor: "var(--sidebar-border)" }}>
          {email ? (
            <div className="mb-3 text-[11px]" style={{ color: "var(--muted-2)" }}>
              Signed in as <span style={{ color: "var(--text)" }}>{email}</span>
            </div>
          ) : null}
          <form action="/auth/logout" method="post">
            <button
              type="submit"
              className="w-full rounded-xl border px-3 py-2 text-sm transition"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "transparent",
                color: "var(--text)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              Logout
            </button>
          </form>
          <div className="mt-3 text-[11px]" style={{ color: "var(--muted-2)" }}>
            v0.1 local
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-10">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-3xl border overflow-hidden"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--panel)",
              boxShadow: "var(--shadow)",
            }}
          >
            <div
              className="h-14"
              style={{
                background:
                  "linear-gradient(90deg, color-mix(in srgb, var(--accent) 32%, transparent), color-mix(in srgb, var(--accent) 10%, transparent) 55%, transparent)",
              }}
            />
            <div className="p-7">{children}</div>
          </div>
        </div>
      </main>
    </div>
  )
}
