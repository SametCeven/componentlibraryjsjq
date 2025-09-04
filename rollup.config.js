import css from "rollup-plugin-css-only";
import terser from "@rollup/plugin-terser";

export default {
  input: "index.js",
  external: ["jquery"], // don't bundle jQuery
  plugins: [
    css({ output: "componentlibraryjsjq.css" })
  ],
  output: [
    // IIFE (for <script>)
    {
      file: "dist/componentlibraryjsjq.js",
      format: "iife",
      name: "componentlibraryjsjq", // global variable
      globals: { jquery: "$" },
    },
    // Minified IIFE
    {
      file: "dist/componentlibraryjsjq.min.js",
      format: "iife",
      name: "componentlibraryjsjq",
      globals: { jquery: "$" },
      plugins: [terser()],
    },
    // ESM (for import)
    {
      file: "dist/componentlibraryjsjq.esm.js",
      format: "es",
    },
  ],
};
