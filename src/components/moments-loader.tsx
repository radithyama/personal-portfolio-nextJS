"use client"

import { useEffect } from "react";

// Loads the taste-skill moment loader from public/moments; it finds every [data-moment] and mounts it
export default function MomentsLoader() {
  useEffect(() => {
    import(/* webpackIgnore: true */ "/moments/moments.js" as string).catch(() => {
      document.documentElement.classList.add("mo-safe");
    });
  }, []);
  return null;
}
