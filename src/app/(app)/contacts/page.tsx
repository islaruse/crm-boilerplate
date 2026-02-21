import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { requireUser } from '@/lib/auth/requireUser'

async function addContact(formData: FormData) {
  'use server'

  const { supabase, user } = await requireUser()

  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const city = formData.get('city') as string

  if (!name) return

  await supabase.from('contacts').insert({
    user_id: user.id,
    name,
    email,
    phone,
    city,
  })

  redirect('/contacts')
}

export default async function ContactsPage() {
  const supabase = await createClient()

  const { data: contacts } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="p-6 space-y-8">
      <h1 className="text-2xl font-semibold">Contacts</h1>

      <form action={addContact} className="space-y-3 max-w-md">
        <input
          name="name"
          placeholder="Name"
          required
          className="w-full rounded-md border p-2"
        />
        <input
          name="email"
          placeholder="Email"
          className="w-full rounded-md border p-2"
        />
        <input
          name="phone"
          placeholder="Phone"
          className="w-full rounded-md border p-2"
        />
        <input
          name="city"
          placeholder="City"
          className="w-full rounded-md border p-2"
        />

        <button className="rounded-md bg-black px-4 py-2 text-white">
          Add Contact
        </button>
      </form>

      <div className="space-y-4">
        {contacts?.length === 0 && (
          <p className="text-sm text-gray-600">No contacts yet.</p>
        )}

        {contacts?.map((c) => (
          <div key={c.id} className="rounded-lg border p-4">
            <div className="font-medium">{c.name}</div>
            <div className="text-sm text-gray-600">{c.email}</div>
            <div className="text-sm text-gray-600">{c.phone}</div>
            <div className="text-sm text-gray-600">{c.city}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
