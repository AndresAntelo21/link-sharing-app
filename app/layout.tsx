import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "devlinks | Link sharing", description: "Create your own link-sharing profile" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
