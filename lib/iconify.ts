import lucide from "@iconify-json/lucide/icons.json";
import { getIconsCSSData } from "@iconify/utils/lib/css/icons";
import plugin from "tailwindcss/plugin";

/** Tailwind plugin: `icon-[plus]` becomes a CSS mask of the Lucide icon at build time. */
export default plugin(({ matchUtilities }) => {
  matchUtilities({
    icon: (name) => {
      const { css, common } = getIconsCSSData(lucide, [name], {
        iconSelector: ".icon",
        // A mask can't be restyled from CSS, so the 1.5 stroke is set in the source.
        customise: (body) => body.replaceAll('stroke-width="2"', 'stroke-width="1.5"'),
      });
      if (!css[0]) throw new Error(`Unknown Lucide icon: "${name}"`);

      return {
        ...common?.rules,
        ...css[0].rules,
        // Forced colors would paint the background, hence the icon, away.
        "@media (forced-colors: active)": {
          "forced-color-adjust": "none",
          "background-color": "CanvasText",
        },
      };
    },
  });
});
