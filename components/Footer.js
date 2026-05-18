"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("isAdmin");
    setIsAdmin(stored === "true");
  }, []);

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/booking", label: "Booking" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" },
  ];

  if (isAdmin) {
    quickLinks.push({ href: "/register", label: "Register Admin" });
  }

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-200">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <h3 className="text-lg font-extrabold tracking-wide text-white">
            Rabia Blade Studio
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Premium cuts, clean styling, and confident looks for every client.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-amber-300">
            Quick Links
          </h4>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit text-slate-300 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-amber-300">
            Contact
          </h4>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p>Email: support@rabiablade.com</p>
            <p>Phone: +92 300 0000000</p>
            <p>Hours: Mon - Sat, 10:00 AM - 9:00 PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>© 2026 Rabia Blade Studio. All rights reserved.</p>
          <p>Clean cuts. Premium experience.</p>
        </div>
      </div>
    </footer>
  );
}
