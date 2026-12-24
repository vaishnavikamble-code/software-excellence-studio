import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

import { blogPosts, company } from "@/lib/site-data";

import { LogoMark } from "./Logo";

const linkCls = "text-muted-foreground transition-colors hover:text-primary";

export function Footer() {
  return (
    <footer className="border-t-4 border-primary bg-card">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-10 shrink-0" />
            <span className="font-logo text-xl text-foreground">{company.brand}</span>
          </div>
          <p className="mt-4 max-w-xs text-base text-muted-foreground">
            Blueprint-led software development that stands the test of time, backed by a guarantee
            of success.
          </p>
          <h2 className="mt-6 text-base font-semibold text-primary">{company.legalName}</h2>
          <p className="mt-1 text-sm text-muted-foreground">CIN: {company.cin}</p>
          <p className="text-sm text-muted-foreground">MSME Reg. No.: {company.msme}</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-primary">Services</h2>
          <ul className="mt-4 space-y-2.5 text-base">
            <li>
              <Link to="/services" hash="application-development" className={linkCls}>
                Development
              </Link>
            </li>
            <li>
              <Link to="/services" hash="modernization" className={linkCls}>
                Modernization
              </Link>
            </li>
            <li>
              <Link to="/services" hash="consulting" className={linkCls}>
                Consulting
              </Link>
            </li>
            <li>
              <Link to="/services" hash="ai-solutions" className={linkCls}>
                AI Solutions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-primary">About</h2>
          <ul className="mt-4 space-y-2.5 text-base">
            <li>
              <Link to="/approach" className={linkCls}>
                Approach
              </Link>
            </li>
            <li>
              <Link to="/about" className={linkCls}>
                Company
              </Link>
            </li>
            <li>
              <Link to="/products" className={linkCls}>
                Products
              </Link>
            </li>
            <li>
              <Link to="/case-studies" className={linkCls}>
                Case Studies
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-primary">Blog</h2>
          <ul className="mt-4 space-y-2.5 text-base">
            {blogPosts.map((p) => (
              <li key={p.id}>
                <Link to="/blog" hash={p.id} className={linkCls}>
                  {p.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-primary">Contact Us</h2>
          <ul className="mt-4 space-y-3 text-base">
            <li>
              <a href={company.phoneHref} className={`${linkCls} inline-flex items-center gap-2.5`}>
                <Phone className="size-[1.125rem] shrink-0 text-cyan" />
                {company.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className={`${linkCls} inline-flex items-center gap-2.5 break-all`}
              >
                <Mail className="size-[1.125rem] shrink-0 text-cyan" />
                {company.email}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a
              href={company.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Acism on LinkedIn"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:border-primary hover:bg-accent"
            >
              <svg viewBox="0 0 24 24" className="size-[1.125rem] fill-current" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.25H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-1.9 3.75-1.9 4 0 4.4 2.5 4.4 5.6V21h-4v-5.2c0-1.3-.03-2.9-1.85-2.9s-2.15 1.35-2.15 2.8V21h-4z" />
              </svg>
            </a>
            <a
              href={company.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Acism on X"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:border-primary hover:bg-accent"
            >
              <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
