declare module "*.module.css" {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}

declare module "*.css";
declare module "@limia/tokens/css";
declare module "@limia/tokens/css/sample-themes";
declare module "@limia/fonts";
