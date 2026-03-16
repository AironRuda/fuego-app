export default function ProductDetailLoader() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-10 animate-pulse">
      <div className="h-96 bg-gray-200 rounded-2xl" />
      <div className="space-y-4">
        <div className="h-8 w-3/4 bg-gray-200 rounded" />
        <div className="h-6 w-24 bg-gray-200 rounded" />
        <div className="h-4 bg-gray-200 rounded" />
        <div className="h-4 bg-gray-200 rounded" />
        <div className="h-4 w-2/3 bg-gray-200 rounded" />
      </div>
    </div>
  );
}
