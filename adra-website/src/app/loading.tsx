export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-2 border-gray-200 rounded-full" />
          <div className="absolute inset-0 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
        </div>
        <span className="text-sm font-medium text-gray-400">Loading...</span>
      </div>
    </div>
  );
}
