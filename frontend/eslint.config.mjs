import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: ["reference/**", ".next/**"] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Decorative/small SVG icons are plain <img> by design — see docs/decisions.md.
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
