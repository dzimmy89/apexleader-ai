"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AccountNavLink } from "./AccountNavLink";
import { NavLinks } from "./NavLinks";
import Link from "next/link";
import { URLS } from "@/content/site";
import { ThemeToggle } from "./theme/ThemeToggle";

/** Phone navigation: a full-height sheet with Escape, backdrop and focus trapping. */
export function MobileMenu({
  links,
}: {
  links: readonly { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className="-mr-2.5 flex min-h-[44px] min-w-[44px] items-center justify-center text-[var(--color-text)] hover:text-[var(--color-accent)] xl:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/50 xl:hidden" />
        <Dialog.Popup
          className="menu-in fixed inset-x-0 top-[var(--site-header-h)] z-50 flex max-h-[calc(100dvh-var(--site-header-h))] flex-col overflow-y-auto border-b border-[var(--color-border-strong)] bg-[var(--color-bg)] px-6 pb-8 pt-4 xl:hidden"
          aria-label="Site menu"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <nav aria-label="Mobile">
            <NavLinks
              links={links}
              className="flex flex-col"
              linkClassName="min-h-[52px] w-full border-b border-[var(--color-border)] text-lg"
              onNavigate={close}
            />
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <Link href={URLS.coachingDiscovery} className="btn btn-primary btn-block" onClick={close}>
              Book a free call
            </Link>
            <AccountNavLink className="btn-block" onClick={close} />
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-5 md:hidden">
            <span className="text-[length:var(--text-ui)] text-[var(--color-text-muted)]">Light or dark</span>
            <ThemeToggle />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
