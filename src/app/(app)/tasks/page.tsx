import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { requireUser } from '@/lib/auth/requireUser'

async function addTask(formData: FormData) {
  'use server'
  const { supabase, user } = await requireUser()

  const title = (formData.get('title') as string) || ''
  const due = (formData.get('due_date') as string) || ''

  if (!title.trim()) return

  const due_date = due ? new Date(due).toISOString() : null

  await supabase.from('tasks').insert({
    user_id: user.id,
    title: title.trim(),
    due_date,
  })

  redirect('/tasks')
}

export default async function TasksPage() {
  const supabase = await createClient()

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="p-6 space-y-8">
      <h1 className="text-2xl font-semibold">Tasks</h1>

      <form action={addTask} className="space-y-3 max-w-md">
        <input
          name="title"
          placeholder="Task title"
          required
          className="w-full rounded-md border p-2"
        />
        <input
          name="due_date"
          type="date"
          className="w-full rounded-md border p-2"
        />

        <button className="rounded-md bg-black px-4 py-2 text-white">
          Add Task
        </button>
      </form>

      <div className="space-y-3">
        {tasks?.length === 0 && (
          <p className="text-sm text-gray-600">No tasks yet.</p>
        )}

        {tasks?.map((t) => (
          <div key={t.id} className="rounded-lg border p-4">
            <div className="font-medium">{t.title}</div>
            <div className="text-sm text-gray-600">
              Due: {t.due_date ? new Date(t.due_date).toLocaleDateString() : '—'}
            </div>
            <div className="text-sm text-gray-600">Status: {t.status}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
