export default function Page() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Discussions</h1>
        <p className="text-gray-600 mt-2">Connect with fellow readers about books</p>
      </div>

      <div className="flex flex-col items-center justify-center py-16">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Coming Soon</h2>
          <p className="text-gray-500 max-w-md">
            Book discussions and community features are currently in development. 
            Check back soon to start engaging with fellow book club members!
          </p>
        </div>
      </div>
    </div>
  );
}