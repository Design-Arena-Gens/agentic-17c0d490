"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/dashboard", label: "Home", icon: "??" },
  { href: "/accounts", label: "Accounts", icon: "??" },
  { href: "/transfers", label: "Transfer", icon: "??" },
  { href: "/payments", label: "Pay", icon: "??" },
  { href: "/settings", label: "Settings", icon: "??" },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="sticky-bottom">
      <div className="row" style={{ justifyContent: 'space-between', padding: '8px 12px' }}>
        {tabs.map((t) => {
          const active = pathname.startsWith(t.href);
          return (
            <Link key={t.href} href={t.href} style={{ flex: 1 }}>
              <div className="col" style={{ alignItems: 'center', gap: 4 }}>
                <div style={{ fontSize: 20 }}>{t.icon}</div>
                <div className="muted" style={{ color: active ? 'white' : undefined, fontSize: 12 }}>{t.label}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
