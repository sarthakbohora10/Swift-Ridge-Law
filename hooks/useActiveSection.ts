"use client";

import { useEffect, useState } from "react";

export function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const getHash = () => window.location.hash.replace("#", "");

    const updateHash = () => {
      const hash = getHash();

      setActive((prev) => (prev !== hash ? hash : prev));
    };

    // set initial value safely
    updateHash();

    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  return active;
}