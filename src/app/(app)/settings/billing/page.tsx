import { createClient } from '@/lib/supabase/server'

export default async function BillingPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', user?.id ?? '')
    .single()

  const plan = profile?.plan ?? 'free'

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Billing</h1>

      <div className="rounded-lg border p-4">
        <div className="text-sm text-gray-600">Plan</div>
        <div className="mt-1 font-medium">{plan === 'pro' ? 'Pro' : 'Free'}</div>
      </div>

      <button
        disabled
        className="rounded-md bg-black px-4 py-2 text-white opacity-50"
        title="Stripe not connected yet"
      >
        Upgrade (coming soon)
      </button>
    </div>
  )
}
