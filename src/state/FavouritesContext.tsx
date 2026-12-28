import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface FavouritesContextValue {
  favouriteIds: string[];
  toggleFavourite: (restaurantId: string) => void;
}

const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const value = useMemo(() => ({
    favouriteIds,
    toggleFavourite: (restaurantId: string) => {
      setFavouriteIds((current) => current.includes(restaurantId)
        ? current.filter((id) => id !== restaurantId)
        : [restaurantId, ...current]);
    },
  }), [favouriteIds]);
  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) throw new Error('useFavourites must be used inside FavouritesProvider');
  return context;
}
