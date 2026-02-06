import "./globals.css";
import { Providers } from "@/store/provider";

export const metadata = {
  title: "Weather App",
  description: "Swype Frontend Assessment"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
