"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

/**
 * The tally is ONE object wired across three surfaces (anchor dot, spine
 * playhead, counter arm). This context is the single source of truth for its
 * state machine: while any metric is mid-roll ("armed"), the dot stops
 * breathing and goes solid. One instance, lockstep behaviour.
 */
type TallyState = {
  armedCount: number;
  armed: boolean;
  arm: () => void;
  disarm: () => void;
};

const noop = () => {};
const TallyContext = createContext<TallyState>({
  armedCount: 0,
  armed: false,
  arm: noop,
  disarm: noop,
});

export function TallyProvider({ children }: { children: React.ReactNode }) {
  const [armedCount, setArmedCount] = useState(0);

  const arm = useCallback(() => setArmedCount((c) => c + 1), []);
  const disarm = useCallback(
    () => setArmedCount((c) => Math.max(0, c - 1)),
    []
  );

  const value = useMemo<TallyState>(
    () => ({ armedCount, armed: armedCount > 0, arm, disarm }),
    [armedCount, arm, disarm]
  );

  return (
    <TallyContext.Provider value={value}>{children}</TallyContext.Provider>
  );
}

export function useTally() {
  return useContext(TallyContext);
}
