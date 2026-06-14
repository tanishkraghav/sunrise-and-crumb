export default function PageFallback() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div className="animate-pulse space-y-6">
        <div className="h-10 w-2/3 bg-cocoa/10 rounded" />
        <div className="h-4 w-1/2 bg-cocoa/10 rounded" />
        <div className="h-64 bg-cocoa/10 rounded-2xl" />
      </div>
    </div>
  );
}
