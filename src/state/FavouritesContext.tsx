import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FAVOURITES_STORAGE_KEY, parseStoredFavourites } from './storage';

interface FavouritesContextValue {
  favouriteIds: string[];
  isReady: boolean;
  toggleFavourite: (restaurantId: string) => void;
}

const FavouritesContext = createContext<FavouritesContextValue | undefined>(undefined);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(FAVOURITES_STORAGE_KEY)
      .then((raw) => {
        if (active) setFavouriteIds(parseStoredFavourites(raw));
      })
      .catch(() => {
        if (active) setFavouriteIds([]);
      })
      .finally(() => {
        if (active) setHydrated(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favouriteIds)).catch(() => undefined);
  }, [favouriteIds, hydrated]);
  const value = useMemo(() => ({
    favouriteIds,
    isReady: hydrated,
    toggleFavourite: (restaurantId: string) => {
      setFavouriteIds((current) => current.includes(restaurantId)
        ? current.filter((id) => id !== restaurantId)
        : [restaurantId, ...current]);
    },
  }), [favouriteIds, hydrated]);
  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export function useFavourites() {
  const context = useContext(FavouritesContext);
  if (!context) throw new Error('useFavourites must be used inside FavouritesProvider');
  return context;
}
