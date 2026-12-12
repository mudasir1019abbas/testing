"use client";

import { useLayoutEffect } from "react";

export default function BlogLocaleAttributes({ language }) {
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";

    return () => {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    };
  }, [language]);

  return null;
}
