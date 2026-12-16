import { useMemo } from "react";
import useMobile from "./useMobile";
import type { AnimationType } from "./interfaces/AnimationProps";
import type { Variants } from "framer-motion";

export const useAnimation = (type: AnimationType, duration: number): Variants => {
   const { isMobile } = useMobile();

   return useMemo<Variants>(() => {
      switch (type) {
         case 'slide':
            return {
               visible: { opacity: 1, y: 0, transition: { duration: isMobile ? 1 : 1.5, ease: "easeInOut" } },
               hidden: { opacity: 0.0001, y: 50 }
            };

         case 'fade':
            return {
               visible: { opacity: 1, y: 0, transition: { duration, ease: "easeInOut" } },
               hidden: { opacity: 0.0001, y: 0 }
            };

         case 'LeftHorizontal':
            return {
               visible: { opacity: 1, x: 0, transition: { duration: isMobile ? 1 : 1.5, ease: "easeInOut" } },
               hidden: { opacity: 0.0001, x: -50 }
            };

         case 'RightHorizontal':
            return {
               visible: { opacity: 1, x: 0, transition: { duration: isMobile ? 1 : 1.5, ease: "easeInOut" } },
               hidden: { opacity: 0.0001, x: 50 }
            };

         case 'nextTransition':
            return {
               visible: { opacity: 0.0001, x: -50, scale: 1, transition: { duration: 1, ease: "easeInOut" } },
               hidden: { opacity: 0.0001, x: 0 },
            };

         case 'prevTransition':
            return {
               visible: { opacity: 0.0001, x: 50, transition: { duration: 1, ease: "easeInOut" } },
               hidden: { opacity: 0.0001, x: 0 },
            };

         default:
            return {
               visible: { opacity: 1 },
               hidden: { opacity: 1 }
            };
      }
   }, [type, duration, isMobile]);
};