/** A dish price is stored as integer paise to avoid rupee rounding errors. */
export interface Dish {
  id: string;
  name: string;
  description: string;
  /** Price in paise. For example, ₹120.00 is 12000 paise. */
  pricePaise: number;
  isVeg: boolean;
  rating: number;
  isBestseller: boolean;
  imageUrl: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisines: string[];
  rating: number;
  deliveryTimeMinutes: number;
  costForTwoPaise: number;
  imageUrl: string;
  dishes: Dish[];
}
