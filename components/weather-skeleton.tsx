export function WeatherSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/50 animate-pulse">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header skeleton */}
        <div className="flex justify-between items-center mb-8">
          <div className="h-8 w-48 bg-muted rounded-lg"></div>
          <div className="flex gap-3">
            <div className="h-10 w-10 bg-muted rounded-lg"></div>
            <div className="h-10 w-10 bg-muted rounded-lg"></div>
          </div>
        </div>

        {/* Search bar skeleton */}
        <div className="h-14 bg-muted rounded-2xl mb-8"></div>

        {/* Hero card skeleton */}
        <div className="h-96 bg-muted rounded-3xl mb-8"></div>

        {/* Info cards skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-32 bg-muted rounded-2xl"></div>
          ))}
        </div>

        {/* Chart skeleton */}
        <div className="h-80 bg-muted rounded-3xl mb-8"></div>

        {/* Forecast skeleton */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="min-w-[140px] h-48 bg-muted rounded-2xl"></div>
          ))}
        </div>
      </div>
    </div>
  )
}
