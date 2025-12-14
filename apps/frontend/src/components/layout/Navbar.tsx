"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { User, Menu } from "lucide-react";
import { useSidebar } from "../../hooks/useSidebar";
import { Sidebar } from "../ui/Sidebar";
import { UserMenu } from "./UserMenu";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Sobre", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Servidores", href: "#servers" },
  { label: "Equipe", href: "#team" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [transparent, setTransparent] = useState(true);
  const { data: session } = useSession();
  const { isOpen: sidebarOpen, open: openSidebar, close: closeSidebar } = useSidebar();

  useEffect(() => {
    const onScroll = () => setTransparent(window.scrollY < 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (open && !target.closest('.nav-menu') && !target.closest('.hamburger')) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <>
      <header className={`navbar ${transparent ? "transparent" : ""} ${open ? "open" : ""}`}>
        <nav className="nav-container">
          <div className="nav-logo">
            <Link href="/" className="logo-link">
              <img src="/logo.png" alt="Discordia" className="logo-img" />
              <span className="logo-text">Discordia</span>
            </Link>
          </div>

          <button
            className={`hamburger ${open ? "active" : ""}`}
            aria-label="Toggle navigation"
            onClick={() => setOpen((s) => !s)}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-menu ${open ? "open" : ""}`}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a className="nav-link" href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            {session ? (
              <button
                onClick={openSidebar}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white"
                aria-label="User menu"
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:inline">{session.user?.name || 'Perfil'}</span>
              </button>
            ) : (
              <>
                <Link href="/login">
                  <button className="btn btn-secondary" type="button">
                    Login
                  </button>
                </Link>
                <Link href="/register">
                  <button className="btn btn-primary" type="button">
                    Junte-se
                  </button>
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar}>
        <UserMenu onClose={closeSidebar} />
      </Sidebar>
    </>
  );
}


