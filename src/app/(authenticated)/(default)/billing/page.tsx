export default function BillingPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Billing & Subscription</h1>
        <p className="text-gray-600 mt-2">Manage your subscription and billing information</p>
      </div>

      <div className="bg-white p-6 rounded-lg border">
        <h2 className="text-xl font-semibold mb-4">Current Plan</h2>
        <p className="text-gray-500">Free Plan</p>
      </div>
    </div>
  );
}