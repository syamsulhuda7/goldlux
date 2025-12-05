import { useEffect } from "react";

export default function useScrollReveal(callback) {
  useEffect(() => {
    window.addEventListener("scroll", callback);
    return () => window.removeEventListener("scroll", callback);
  }, []);
}
