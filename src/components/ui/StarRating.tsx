import { Star, StarHalf } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviews?: number;
  showCount?: boolean;
  size?: number;
}

export default function StarRating({
  rating,
  reviews,
  showCount = false,
  size = 16,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const dimension = { width: `${size}px`, height: `${size}px` };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => {
          if (i < fullStars) {
            return (
              <Star
                key={i}
                size={size}
                className="fill-yellow-400 text-yellow-400"
              />
            );
          }
          if (i === fullStars && hasHalf) {
            return (
              <span key={i} className="relative inline-block" style={dimension}>
                <Star size={size} className="absolute inset-0 text-gray-300" />
                <StarHalf
                  size={size}
                  className="absolute inset-0 fill-yellow-400 text-yellow-400"
                />
              </span>
            );
          }
          return <Star key={i} size={size} className="text-gray-300" />;
        })}
      </div>
      {showCount && reviews != null && (
        <span className="text-sm text-gray-500">({reviews})</span>
      )}
    </div>
  );
}
