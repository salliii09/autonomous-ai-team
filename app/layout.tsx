import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AUTONOMOUS AI TEAM", description: "人間の承認のもとで社会課題に取り組むAI組織" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ja"><body>{children}</body></html>; }
