// pages/Pricing.tsx
export const Pricing = () => {
  return (
    <div className="pt-24 px-6 max-w-6xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-6">Pricing</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {["Free", "Pro", "Enterprise"].map((plan) => (
          <div key={plan} className="border rounded-xl p-6">
            <h2 className="text-xl font-semibold">{plan}</h2>
            <p className="mt-2 text-gray-500">
              Best for {plan.toLowerCase()} users
            </p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
              Choose
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};