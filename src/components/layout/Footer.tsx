import { business, getPhoneUrl, getWhatsAppUrl } from "../../data/business";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-ink py-12 text-stone-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white">
                S
              </div>
              <div>
                <span className="block font-display text-lg font-bold text-white">{business.name}</span>
                <span className="text-xs">Ladies PG · Gachibowli, Hyderabad</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Premium ladies paying guest accommodation in TNGOs Colony, Financial District, Hyderabad. Safe, secure, and designed for comfort.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">Quick Links</h4>
            <nav className="mt-4 flex flex-col gap-2 text-sm">
              {[
                { label: "Why Us", href: "#why-us" },
                { label: "Rooms", href: "#rooms" },
                { label: "Amenities", href: "#amenities" },
                { label: "Gallery", href: "#gallery" },
                { label: "Reviews", href: "#reviews" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors hover:text-brand-400"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-white">Contact</h4>
            <div className="mt-4 space-y-2 text-sm">
              <p>{business.address.full}</p>
              <a href={getPhoneUrl()} className="block transition-colors hover:text-brand-400">
                {business.phone}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-green-400"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-stone-800 pt-8 text-xs sm:flex-row">
          <p>© {year} {business.fullName}. All rights reserved.</p>
          <p>Women Only · Professionally Managed · Gachibowli, Hyderabad</p>
        </div>
      </div>
    </footer>
  );
}
