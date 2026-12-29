import type { RouterConfig } from "@nuxt/schema";
import { START_LOCATION } from "vue-router";

export default {
    async scrollBehavior(to, from, savedPosition) {
        const anchor = to.hash
            ? {
                  el: to.hash,
                  top: Number.parseFloat(
                      getComputedStyle(document.documentElement).scrollPaddingTop
                  )
              }
            : { top: 0 };

        if (from === START_LOCATION) {
            return savedPosition ?? (to.hash ? { ...anchor, behavior: "instant" } : false);
        }

        // Âncora na mesma página: a rolagem suave vem do CSS.
        if (isSamePage(to, from)) {
            return savedPosition ?? anchor;
        }

        await pageSwap.ready;

        return { ...(savedPosition ?? anchor), behavior: "instant" };
    }
} satisfies RouterConfig;