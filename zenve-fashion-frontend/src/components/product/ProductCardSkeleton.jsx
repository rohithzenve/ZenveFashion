function ProductCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-white/10 bg-forest-900">
      <div className="aspect-[4/5] bg-forest-800" />
      <div className="space-y-2 p-3">
        <div className="h-2.5 w-1/3 rounded bg-forest-800" />
        <div className="h-4 w-3/4 rounded bg-forest-800" />
        <div className="h-3.5 w-1/2 rounded bg-forest-800" />
      </div>
    </div>
  )
}

export default ProductCardSkeleton