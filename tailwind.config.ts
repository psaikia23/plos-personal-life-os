import type { Config } from "tailwindcss";
const config: Config = {content:["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],theme:{extend:{colors:{navy:"#131E3A",ink:"#202938",muted:"#667085",line:"#E5E9F0",canvas:"#F5F7FA"},boxShadow:{soft:"0 8px 28px rgba(19,30,58,.06)"}}},plugins:[]};
export default config;
