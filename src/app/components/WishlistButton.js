"use client";
import { useState } from "react";
import { Heart } from "lucide-react";

export default function WishlistButton({ product }) {
  const [inWishlist, setInWishlist] = useState(false);

  return (
    <button
      onClick={() => {
        setInWishlist(!inWishlist);
        alert((inWishlist ? "Removed from" : "Added to") + " wishlist");
      }}
      className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${
        inWishlist ? "bg-pink-600 text-white" : "bg-gray-200 text-gray-700"
      }`}
    >
      <Heart size={20} className={inWishlist ? "fill-white" : ""} />
      {inWishlist ? "In Wishlist" : "Add to Wishlist"}
    </button>
  );
}
