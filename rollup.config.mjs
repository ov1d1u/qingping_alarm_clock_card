import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

const dev = process.env.ROLLUP_WATCH === "true";

export default {
  input: "src/qingping-alarm-clock-card.ts",
  output: {
    file: "dist/qingping-alarm-clock-card.js",
    format: "es",
    sourcemap: false,
  },
  plugins: [
    resolve(),
    typescript({ outDir: "dist", declaration: false }),
    !dev && terser({ format: { comments: false } }),
  ],
};
