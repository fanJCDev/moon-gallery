"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  // تشخیص خودکار اندازه صفحه بدون نیاز به کلاس‌های تلویند
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setOpen(false); // بستن خودکار منو در دسکتاپ
    };
    
    handleResize(); // اجرای اولیه
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid rgba(63, 63, 70, 0.4)', backgroundColor: 'rgba(10, 10, 10, 0.85)', backdropFilter: 'blur(8px)' }}>
      <nav style={{ maxWidth: '1152px', margin: '0 auto', display: 'flex', height: '64px', alignItems: 'center', justifyContent: 'between', padding: '0 16px' }}>
        
        {/* سمت چپ: نام گالری */}
        <Link href="/" className="font-display text-xl tracking-wide text-amber-200" style={{ textDecoration: 'none' }}>
          Moon Gallery
        </Link>

        {/* حالت اول: اگر صفحه بزرگ بود، منوی افقی نمایش داده می‌شود */}
        {!isMobile && (
          <ul style={{ display: 'flex', gap: '32px', listStyle: 'none', margin: 0, padding: 0 }}>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm transition-colors hover:text-amber-200"
                  style={{ 
                    textDecoration: 'none', 
                    fontSize: '14px', 
                    transition: 'color 0.2s',
                    color: pathname === l.href ? '#fde68a' : '#d4d4d8'
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* حالت دوم: اگر صفحه کوچک (موبایل) بود، فقط دکمه همبرگری نمایش داده می‌شود */}
        {isMobile && (
          <button 
            onClick={() => setOpen(!open)} 
            style={{ background: 'none', border: 'none', color: '#fde68a', fontSize: '24px', cursor: 'pointer' }}
            aria-label="Menu"
          >
            ☰
          </button>
        )}
      </nav>

      {/* منوی بازشوی کشویی مخصوص موبایل */}
      {isMobile && open && (
        <ul style={{ listStyle: 'none', margin: 0, padding: '16px', borderTop: '1px solid rgba(63, 63, 70, 0.4)', spaceY: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {links.map((l) => (
            <li key={l.href}>
              <Link 
                href={l.href} 
                onClick={() => setOpen(false)} 
                className="text-neutral-300"
                style={{ 
                  textDecoration: 'none', 
                  display: 'block', 
                  padding: '4px 0',
                  color: pathname === l.href ? '#fde68a' : '#d4d4d8'
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
