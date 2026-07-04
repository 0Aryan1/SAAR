import { useEffect, useState } from "react";
export function useFinePointer() {
  const [get, set] = useState(false);
  useEffect(() => {
    const m = matchMedia("(pointer:fine)");
    const sync = () => set(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, []);
  return get;
}
