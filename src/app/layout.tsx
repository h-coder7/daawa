import type { Metadata } from "next";
import { Zain } from "next/font/google";
import { Toaster } from 'sonner'
import "./globals.css";

const zain = Zain({
    variable: "--font-zain",
    subsets: ["arabic"],
    weight: ["200", "300", "400", "700", "800", "900"],
});

export const metadata: Metadata = {
    title: "Dawaa | دعوة",
    description: "Premium shopping experience",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="ar"
            dir="rtl"
            className={`${zain.variable} h-full antialiased`}
            suppressHydrationWarning
        >
            <body className="min-h-full flex flex-col" suppressHydrationWarning>
                {children}
                <Toaster richColors position="top-center" />
            </body>
        </html>
    );
}
