export const metadata = { title: "WeLink Parking" } as const;
import "./globals.css";
import Providers from "./providers";
import AppHeader from "@/components/AppHeader"; // 👈

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-dvh bg-white text-gray-900">
            <AppHeader /> {/* 👈 الهيدر الجديد */}
            <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
