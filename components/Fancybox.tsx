"use client";

import { useEffect } from "react";
import { Fancybox as NativeFancybox } from "@fancyapps/ui";

import "@fancyapps/ui/dist/fancybox/fancybox.css";


export default function Fancybox({
    children,
}: {
    children: React.ReactNode;
}) {

    useEffect(() => {

        NativeFancybox.bind(
            "[data-fancybox='gallery']",
            {

                dragToClose: true,

                Thumbs: false,

                Toolbar: {
                    display: {
                        left: [],
                        middle: [
                            "counter",
                        ],
                        right: [
                            "zoom",
                            "slideshow",
                            "fullscreen",
                            "close",
                        ],
                    },
                },

            }
        );


        return () => {
            NativeFancybox.unbind(
                "[data-fancybox='gallery']"
            );

            NativeFancybox.close();
        };


    }, []);


    return <>{children}</>;

}