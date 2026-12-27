import type { OxlintConfig } from "oxlint";

type Pattern = { regex: string; message: string };

// Architecture boundaries, explained in .claude/rules/file-organization.md.
// A later override REPLACES a rule's options, so each group of files carries its
// full list of restrictions, and the narrower groups come last.
const NO_APP = {
  regex: "^@/app(/|$)",
  message: "Nothing imports from app/: move the code to a feature or a shared layer.",
};
const NO_FEATURES = {
  regex: "^@/features(/|$)",
  message:
    "Shared layers never import a feature, and a feature never imports another. Relative paths inside a feature; promote what two features need.",
};
const NO_ESCAPE = {
  regex: "^\\.\\./\\.\\./",
  message: "This relative import leaves the feature: use the @/ alias on a shared layer.",
};
const NO_SERVER = {
  regex: "^@/server(/|$)|^\\.\\./server(/|$)",
  message: "server/ is imported only by app/, feature components and feature server/ code.",
};
const NO_COMPONENTS = {
  regex: "^@/components(/|$)|^\\.\\./components(/|$)",
  message: "Only app/ and components render: this layer never imports one.",
};
const NO_REACT = {
  regex: "^(react|react-dom)(/|$)|^next/",
  message: "This layer stays pure: no React, no Next runtime.",
};
const NO_FILESYSTEM = {
  regex: "^(node:)?fs(/|$)",
  message: "server/content-loader.ts is the only module touching the filesystem.",
};

const boundary = (files: string[], ...patterns: Pattern[]) => ({
  files,
  rules: { "no-restricted-imports": ["error", { patterns }] as ["error", { patterns: Pattern[] }] },
});

const config: OxlintConfig = {
  plugins: ["typescript", "react", "unicorn", "oxc", "import", "nextjs", "jsx-a11y"],
  categories: { correctness: "error" },
  ignorePatterns: [".next/**", "out/**", "build/**", "storybook-static/**", "next-env.d.ts"],
  rules: {
    "react/rules-of-hooks": "error",
    "react/exhaustive-deps": "error",
    "react/immutability": "error",
    "react/purity": "error",
    "react/refs": "error",
    "react/set-state-in-effect": "error",
    "typescript/no-explicit-any": "error",
    // Deliberate: styled elements carry an ARIA role, and the activity grid and the
    // snake board are single keyboard tab stops (DESIGN.md).
    "jsx-a11y/prefer-tag-over-role": "off",
    "jsx-a11y/no-noninteractive-tabindex": "off",
    "jsx-a11y/no-noninteractive-element-interactions": "off",
  },
  overrides: [
    {
      // MDX passes the children through the spread props.
      files: ["features/content/components/mdx-components.tsx"],
      rules: { "jsx-a11y/heading-has-content": "off", "jsx-a11y/anchor-has-content": "off" },
    },
    {
      // Instrumental tracks: nothing to caption.
      files: ["features/shell/components/music-player.tsx"],
      rules: { "jsx-a11y/media-has-caption": "off" },
    },
    boundary(["app/**/*.{ts,tsx}"], NO_APP, NO_FILESYSTEM),
    boundary(["components/**/*.{ts,tsx}"], NO_APP, NO_FEATURES, NO_SERVER, NO_FILESYSTEM),
    boundary(
      ["lib/**/*.ts", "i18n/**/*.ts"],
      NO_APP,
      NO_FEATURES,
      NO_SERVER,
      NO_COMPONENTS,
      NO_FILESYSTEM,
    ),
    boundary(
      ["data/**/*.ts", "models/**/*.ts"],
      NO_APP,
      NO_FEATURES,
      NO_SERVER,
      NO_COMPONENTS,
      NO_REACT,
      NO_FILESYSTEM,
    ),
    boundary(["features/**/*.{ts,tsx}"], NO_APP, NO_FEATURES, NO_ESCAPE, NO_FILESYSTEM),
    boundary(
      ["features/*/models/**/*.ts"],
      NO_APP,
      NO_FEATURES,
      NO_ESCAPE,
      NO_SERVER,
      NO_COMPONENTS,
      NO_REACT,
      NO_FILESYSTEM,
    ),
    boundary(
      ["features/*/server/**/*.ts"],
      NO_APP,
      NO_FEATURES,
      NO_ESCAPE,
      NO_COMPONENTS,
      NO_FILESYSTEM,
    ),
    // The one shared layer allowed to read the filesystem.
    boundary(["server/**/*.ts"], NO_APP, NO_FEATURES, NO_COMPONENTS),
  ],
};

export default config;
