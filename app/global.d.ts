// Type declarations for stylesheet imports.

// Global stylesheets are imported for their side effect only.
declare module '*.css';

// CSS modules map class names to generated ones.
declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
