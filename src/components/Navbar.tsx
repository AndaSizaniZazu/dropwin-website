import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import dropwinLogo from "@/assets/dropwin-logo.png";

const links = [
  { label: "Features", href: "#features" },
  { label: "Market", href: "#market" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src={dropwinLogo} alt="DropWin Logo" width={36} height={36} />
          <span className="text-muted-foreground font-normal text-sm">DSI</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
          <Button className="gradient-bg text-primary-foreground hover:opacity-90 transition-opacity rounded-full px-6">
            Get Started
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-border px-6 pb-4 flex flex-col gap-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-muted-foreground py-2">
              {l.label}
            </a>
          ))}
          <Button className="gradient-bg text-primary-foreground rounded-full w-full">Get Started</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
