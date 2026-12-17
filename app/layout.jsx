"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Shirt, Layers, PanelLeftClose, PanelLeftOpen,
  Menu, X, UserRound,
} from "lucide-react";
import "./globals.css";

const links = [
  { href: "/", title: "Обзор", icon: LayoutDashboard },
  { href: "/products", title: "Товары", icon: Shirt },
  { href: "/categories", title: "Категории", icon: Layers },
];

export default function RootLayout({ children }) {
  const path = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const active = links.find((item) => item.href === path);

  return (
    <html lang="ru">
      <body>
        <title>{`${active?.title ?? "Магазин"} · WEARLY`}</title>
        <div className={collapsed ? "shell narrow" : "shell"}>
          {open && (
            <button aria-label="Закрыть меню" className="fixed inset-0 z-30 bg-black/35 md:hidden"
              onClick={() => setOpen(false)} />
          )}
          <aside className={open ? "sidebar expanded" : "sidebar"}
            onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
            <div className="brand-row">
              <Link href="/" className="brand" aria-label="WEARLY" onClick={() => setOpen(false)}>
                <svg width="37" height="28" viewBox="0 0 40 28" fill="currentColor" aria-hidden="true">
                  <path d="M0 3h7.7l4.5 14L17 3h6.5l4.6 14L32.7 3H40l-8.2 22h-7.3L20 12.7 15.6 25H8.2z"/>
                </svg>
                <span>WEARLY</span>
              </Link>
              <button className="p-2 md:hidden" aria-expanded={open} aria-label="Меню"
                onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
            </div>
            <nav aria-label="Разделы">
              {links.map(({ href, title, icon: Icon }) => (
                <Link key={href} href={href} aria-label={title}
                  aria-current={path === href ? "page" : undefined}
                  onClick={() => setOpen(false)} className="nav-link">
                  <Icon size={18} /><span>{title}</span>
                </Link>
              ))}
            </nav>
            <button type="button" className="nav-link collapse-menu" onClick={() => setCollapsed(!collapsed)}
              aria-label={collapsed ? "Развернуть меню" : "Свернуть меню"}>
              {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
              <span>Свернуть меню</span>
            </button>
            <div className="profile">
              <UserRound size={18} />
              <span>Администратор</span>
            </div>
          </aside>
          <main>
            <Suspense fallback={<p className="empty">Загрузка…</p>}>{children}</Suspense>
          </main>
        </div>
      </body>
    </html>
  );
}
