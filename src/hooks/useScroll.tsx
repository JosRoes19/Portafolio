import { useCallback, useEffect } from "react";

export const useScroll = (id: string, init: boolean = true) => {
    const scrollTo = useCallback(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, [id]);

    const scrollTop = () => {
        window.scrollTo(0, 0);
    };

    useEffect(() => {
        if (init) scrollTo();
    }, [init, scrollTo]);

    return { scrollTo, scrollTop };
};