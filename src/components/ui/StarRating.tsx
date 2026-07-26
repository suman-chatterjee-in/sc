import { Star } from "lucide-react";

export function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, index) => (
        <Star
          key={index}
          size={16}
          strokeWidth={1.5}
          className={
            index < rating ? "fill-accent text-accent" : "text-border-strong fill-transparent"
          }
        />
      ))}
    </div>
  );
}
