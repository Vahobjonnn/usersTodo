import "./globals.css";

export const metadata = {
  title: "Пользователи",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className="isolate text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
