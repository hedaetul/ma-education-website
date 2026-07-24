export default function Loading() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="relative h-20 w-20">
        <div className="absolute left-0 top-0 h-full w-full rounded-full border-4 border-primary/20"></div>
        <div className="absolute left-0 top-0 h-full w-full animate-spin rounded-full border-4 border-transparent border-t-primary"></div>
      </div>
    </div>
  );
}
