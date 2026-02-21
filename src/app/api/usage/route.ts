import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const [{ count: contactsCount }, { count: tasksCount }, { count: interactionsCount }] =
    await Promise.all([
      supabase
        .from("contacts")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("tasks")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
      supabase
        .from("interactions")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id),
    ])

  return NextResponse.json({
    contacts: contactsCount ?? 0,
    tasks: tasksCount ?? 0,
    interactions: interactionsCount ?? 0,
    limits: {
      contacts: 100,
      tasks: 200,
      interactions: 500,
    },
  })
}
