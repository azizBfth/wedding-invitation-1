"use client";

import { Fancybox as NativeFancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { useEffect } from "react";

export default function Fancybox({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    NativeFancybox.bind("[data-fancybox='gallery']", {
      animated: true,
      dragToClose: true,
      showClass: "fancybox-fadeIn",
      hideClass: "fancybox-fadeOut",
      Thumbs: {
        autoStart: false,
      },
      Toolbar: {
        display: {
          left: [],
          middle: ["counter"],
          right: ["zoom", "slideshow", "fullscreen", "close"],
        },
      },
    });

    return () => NativeFancybox.destroy();
  }, []);

  return <>{children}</>;
}