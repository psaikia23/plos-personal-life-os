import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"PLOS | Personal Life Operating System",description:"Capture everything. Organise intelligently. Execute consistently."};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
