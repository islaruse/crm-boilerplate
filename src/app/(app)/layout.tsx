import { ReactNode } from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import AppShell from "./AppShell.client"

export default async function AppLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()

  if (error || !data?.user) redirect("/login")

  return <AppShell email={data.user.email ?? null}>{children}</AppShell>
}
