import type { Metadata } from "next";
import "../styles/fonts.css";
import "../styles/index.css";
import "../styles/tailwind.css";
import "../styles/theme.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Важива SMP - Minecraft Server",
  description: "Приєднуйтесь до нашої спільноти та створюйте незабутні пригоди разом!",
  keywords: ["Minecraft", "SMP", "Server", "Важива", "Vazhyva", "Ukrainian", "Minecraft Ukraine"],
  authors: [{ name: "Важива SMP Team" }],
  creator: "Важива SMP",
  publisher: "Важива SMP",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Важива SMP - Minecraft Server",
    description: "Приєднуйтесь до нашої спільноти та створюйте незабутні пригоди разом!",
    type: "website",
    locale: "uk_UA",
    siteName: "Важива SMP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Важива SMP - Minecraft Server",
    description: "Приєднуйтесь до нашої спільноти та створюйте незабутні пригоди разом!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes when you set up:
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body
        style={{ fontFamily: 'Minecraft, MinecraftRegular, monospace' }}
        className="bg-[#2a1810] text-yellow-300"
      >
        {children}
        <Toaster position="top-center" theme="dark" />
      </body>
    </html>
  );
}