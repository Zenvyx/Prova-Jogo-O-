import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css"; // A importação relativa está correta!

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // Garante que o texto apareça mesmo se a fonte demorar a carregar
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Prova Jogo", // Personalizado para o seu projeto
  description: "Batalha de RPG",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}