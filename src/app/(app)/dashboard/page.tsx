export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <a className="rounded-lg border p-4 hover:bg-gray-50" href="/contacts">
          <div className="font-medium">Contacts</div>
          <div className="text-sm text-gray-600">View and add contacts</div>
        </a>
        <a className="rounded-lg border p-4 hover:bg-gray-50" href="/tasks">
          <div className="font-medium">Tasks</div>
          <div className="text-sm text-gray-600">Follow-ups and reminders</div>
        </a>
        <a className="rounded-lg border p-4 hover:bg-gray-50" href="/settings/billing">
          <div className="font-medium">Billing</div>
          <div className="text-sm text-gray-600">Upgrade and manage plan</div>
        </a>
      </div>
    </div>
  )
}
