import Link from "next/link";
import { HeartHandshake, Mail, MapPin, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/upcoming-events", label: "Upcoming Events" },
  { href: "/create-events", label: "Create Event" },
  { href: "/manageEvents", label: "Manage Events" },
  { href: "/joined-events", label: "Joined Events" },
];

const socials = [
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://linkedin.com", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className="mt-12 px-4 pb-6 sm:px-6">
    <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <HeartHandshake className="size-7 text-amber-300" />
            Community Events
          </Link>
          <p className="mt-4 text-sm leading-6 text-emerald-100/70">
            Join hands with your neighbors to clean, plant, donate and make a
            real difference.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-amber-300">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-emerald-100/70 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-amber-300">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-sm text-emerald-100/70">
            <li className="flex items-center gap-2">
              <MapPin className="size-4" /> Your City, Bangladesh
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4" /> +880 1XXX-XXXXXX
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4" /> your-email@example.com
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-amber-300">Follow Us</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-sm hover:bg-amber-300 hover:text-emerald-950"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-emerald-100/60">
        © {new Date().getFullYear()} Community Events. All rights reserved.
      </div>
      </div>
    </footer>
  );
};

export default Footer;