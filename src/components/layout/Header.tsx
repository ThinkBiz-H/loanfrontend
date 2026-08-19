import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ShieldCheck, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { NAV_LINKS, COMPANY_NAME } from "@/lib/constants";
import { useAuth } from "@/lib/auth";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-none border-[var(--color-border)] shadow-[0_1px_2px_rgba(10,37,64,0.05)]"
          : "bg-white border-transparent"
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${COMPANY_NAME} home`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-navy)]">
            <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.25} />
          </span>
          <span className="font-display text-lg font-semibold text-[var(--color-navy)]">
            Clearpath<span className="text-[var(--color-green)]">Lending</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-[15px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[var(--color-navy)] bg-[var(--color-navy-50)]"
                    : "text-[var(--color-ink-soft)] hover:text-[var(--color-navy)] hover:bg-[var(--color-navy-50)]"
                }`
              }
              end={link.path === "/"}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {isAuthenticated ? (
            <ButtonLink to="/dashboard" size="md" variant="outline">
              <LayoutDashboard className="h-4 w-4" /> Dashboard
            </ButtonLink>
          ) : (
            <ButtonLink to="/login" size="md" variant="ghost">
              Log In
            </ButtonLink>
          )}
          <ButtonLink to="/apply" size="md">
            Apply Now
          </ButtonLink>
        </div>

        <button
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-[var(--color-navy)] hover:bg-[var(--color-navy-50)]"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-[var(--color-border)] bg-white"
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-base font-medium ${
                      isActive ? "bg-[var(--color-navy-50)] text-[var(--color-navy)]" : "text-[var(--color-ink-soft)]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              {isAuthenticated ? (
                <ButtonLink to="/dashboard" size="md" variant="outline" className="mt-3 w-full">
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </ButtonLink>
              ) : (
                <ButtonLink to="/login" size="md" variant="outline" className="mt-3 w-full">
                  Log In
                </ButtonLink>
              )}
              <ButtonLink to="/apply" size="md" className="mt-2 w-full">
                Apply Now
              </ButtonLink>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
