"use client";
import { useEffect, useState } from "react";

export function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    // Set from initial hash
    setActive(window.location.hash.replace("#", ""));

    const onHashChange = () => setActive(window.location.hash.replace("#", ""));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return active;
}
