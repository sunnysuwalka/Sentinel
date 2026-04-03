import { useEffect, useState } from "react";

export default function Rating({ maxStars = 5 }) {
  const [rating, setRating] = useState(0);

  useEffect(() => {
    // Random rating between 1–5 with 1 decimal
    const random = +(Math.random() * (maxStars - 1) + 1).toFixed(1);
    setRating(random);
  }, [maxStars]);

  const rounded = Math.round(rating);

  return (
    <div className="flex flex-col items-start gap-1">
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: maxStars }).map((_, i) => {
          const starValue = i + 1;

          let fill = 0;

          if (rating >= starValue) fill = 100;
          else if (rating >= starValue - 0.5) fill = 50;

          return <Star key={i} fill={fill} index={i} />;
        })}
      </div>

      {/* Label */}
      <p className="text-sm text-gray-500 font-inter">
        {rounded} Star Rating
      </p>
    </div>
  );
}

function Star({ fill, index }) {
  return (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`grad-${index}-${fill}`}>
          <stop offset={`${fill}%`} stopColor="#facc15" />
          <stop offset={`${fill}%`} stopColor="#e5e7eb" />
        </linearGradient>
      </defs>

      <path
        fill={`url(#grad-${index}-${fill})`}
        stroke="#facc15"
        strokeWidth="1"
        d="M12 2l3.09 6.26L22 9.27l-5 
           4.87L18.18 22 12 18.56 
           5.82 22 7 14.14l-5-4.87 
           6.91-1.01z"
      />
    </svg>
  );
}
