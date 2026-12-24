import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { nav } from "@/lib/site-data";

import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    setOpen(null);
    setMobileOpen(false);
    setMobileGroup(null);
  };

  const linkBase =
    "inline-flex h-10 items-center gap-1 rounded-md px-2.5 text-[0.9375rem] font-semibold uppercase tracking-wide text-foreground transition-colors hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-md">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo onClick={closeAll} />

        <nav aria-label="Main" className="hidden items-center xl:flex">
          <ul className="flex items-center">
            {nav.map((item) =>
              item.children ? (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpen(item.label)}
                  onMouseLeave={() => setOpen(null)}
                >
                  <button
                    type="button"
                    className={linkBase}
                    aria-expanded={open === item.label}
                    aria-haspopup="true"
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      className={`size-4 transition-transform ${open === item.label ? "rotate-180 text-primary" : ""}`}
                    />
                  </button>
                  {open === item.label && (
                    <div className="absolute left-0 top-full z-50 w-64 pt-2">
                      <ul className="rounded-xl border border-border bg-popover p-2 shadow-card-hover">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <Link
                              to={c.to}
                              {...(c.hash ? { hash: c.hash } : {})}
                              onClick={closeAll}
                              className="block rounded-lg px-3 py-2.5 text-[0.9375rem] font-medium text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:bg-accent focus-visible:outline-hidden"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={closeAll}
                    className={linkBase}
                    activeProps={{ className: "text-primary" }}
                    activeOptions={{ exact: true }}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Button asChild size="lg" className="ml-4 h-11 rounded-lg px-6 text-[0.9375rem] font-semibold">
            <Link to="/contact" onClick={closeAll}>
              Contact Us
            </Link>
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border text-foreground hover:bg-accent hover:text-primary xl:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-border bg-card xl:hidden"
        >
          <ul className="container-site py-3">
            {nav.map((item) => (
              <li key={item.label} className="border-b border-border last:border-b-0">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3.5 text-left text-base font-semibold uppercase tracking-wide text-foreground"
                      aria-expanded={mobileGroup === item.label}
                      onClick={() => setMobileGroup(mobileGroup === item.label ? null : item.label)}
                    >
                      {item.label}
                      <ChevronDown
                        className={`size-5 transition-transform ${mobileGroup === item.label ? "rotate-180 text-primary" : ""}`}
                      />
                    </button>
                    {mobileGroup === item.label && (
                      <ul className="pb-3 pl-3">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <Link
                              to={c.to}
                              {...(c.hash ? { hash: c.hash } : {})}
                              onClick={closeAll}
                              className="block rounded-md px-3 py-2.5 text-base text-muted-foreground hover:bg-accent hover:text-primary"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.to}
                    onClick={closeAll}
                    className="block py-3.5 text-base font-semibold uppercase tracking-wide text-foreground"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-4 pb-2">
              <Button asChild size="xl" className="w-full">
                <Link to="/contact" onClick={closeAll}>
                  Contact Us
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
