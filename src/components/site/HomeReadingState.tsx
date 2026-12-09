import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

type ReadingState = {
  latestPage: number;
  setLatestPage: Dispatch<SetStateAction<number>>;
  heroSlide: number;
  setHeroSlide: Dispatch<SetStateAction<number>>;
};
const HomeReadingContext = createContext<ReadingState | null>(null);

/** Lives above the routes so returning home also preserves the visible issue. */
export function HomeReadingState({ children }: { children: ReactNode }) {
  const [latestPage, setLatestPage] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const value = useMemo(
    () => ({ latestPage, setLatestPage, heroSlide, setHeroSlide }),
    [latestPage, heroSlide],
  );
  return <HomeReadingContext.Provider value={value}>{children}</HomeReadingContext.Provider>;
}
// The hook and its provider intentionally share this private context.
// eslint-disable-next-line react-refresh/only-export-components
export function useHomeReadingState() {
  const state = useContext(HomeReadingContext);
  if (!state) throw new Error("HomeReadingState must wrap the router outlet");
  return state;
}
