// Next.js ships declarations for `*.module.css`, but not for plain `*.css`.
// Without this, side-effect imports such as `import "./globals.css"` fail
// when `noUncheckedSideEffectImports` is enabled (TS 5.9+).
declare module "*.css";
