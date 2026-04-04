import { useEffect, useState } from "react";

export function useHydrateApp() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setHydrated(true);
    }, 150);

    return () => clearTimeout(timeout);
  }, []);

  return hydrated;
}
