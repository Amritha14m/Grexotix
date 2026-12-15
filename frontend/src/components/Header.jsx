import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAVIGATION, SITE } from '../data/site';
import Button from './ui/Button';

export default function Header() {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const hoverOpenedRef = useRef({ label: null, at: 0 });

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isGroupActive = (item) => {
    if (pathname === item.to) return true;
    if (item.dropdown) {
      return item.dropdown.some((sub) => pathname === sub.to || (sub.to !== '/' && pathname.startsWith(`${sub.to}/`)));
    }
    if (item.to !== '/' && pathname.startsWith(`${item.to}/`)) return true;
    return false;
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 border-b bg-white/98 backdrop-blur transition-shadow duration-200 ${
        scrolled ? 'border-border-subtle shadow-[var(--shadow-header)]' : 'border-slate-100 shadow-[0_1px_8px_rgba(8,23,47,0.05)]'
      }`}
    >
      <div className="mx-auto flex h-[78px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center pr-2" aria-label="Grexotix Edutech LLP Home">
          <img
            src={SITE.logo}
            alt="Grexotix — Enhancing Innovation"
            className="h-11 w-auto object-contain sm:h-[48px]"
            width="192"
            height="70"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:flex 2xl:gap-1">
          {NAVIGATION.map((item) => {
            const active = isGroupActive(item);
            if (item.dropdown) {
              const isOpen = openDropdown === item.label;
              const isMega = item.dropdown.length > 8;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (openDropdown !== item.label) {
                      hoverOpenedRef.current = { label: item.label, at: Date.now() };
                      setOpenDropdown(item.label);
                    }
                  }}
                  onMouseLeave={() => {
                    hoverOpenedRef.current = { label: null, at: 0 };
                    setOpenDropdown(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => {
                      const justOpenedByHover =
                        isOpen &&
                        hoverOpenedRef.current.label === item.label &&
                        Date.now() - hoverOpenedRef.current.at < 350;
                      if (justOpenedByHover) {
                        hoverOpenedRef.current = { label: null, at: 0 };
                        return;
                      }
                      hoverOpenedRef.current = { label: null, at: 0 };
                      setOpenDropdown(isOpen ? null : item.label);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors 2xl:px-2.5 2xl:text-[15px] ${
                      active ? 'text-brand-blue' : 'text-navy hover:text-brand-blue'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-cyan-dark' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {active && (
                    <span className="pointer-events-none absolute right-2.5 bottom-0 left-2.5 h-0.5 rounded-full bg-cyan" />
                  )}

                  {isOpen && (
                    <div
                      role="menu"
                      className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2 ${
                        isMega ? 'w-[540px]' : 'w-[300px]'
                      }`}
                    >
                      <div className="rounded-xl border border-border-subtle bg-white p-2.5 shadow-[0_18px_45px_-12px_rgba(8,23,47,0.18)]">
                        <div className={isMega ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-0.5'}>
                          {item.dropdown.map((sub) => (
                            <NavLink
                              key={sub.to + sub.label}
                              to={sub.to}
                              role="menuitem"
                              className={({ isActive }) =>
                                `group rounded-lg px-3 py-2 transition-colors ${
                                  isActive
                                    ? 'bg-cyan/10 text-navy'
                                    : sub.highlight
                                      ? 'bg-navy/[0.04] hover:bg-cyan/10'
                                      : 'hover:bg-surface-light'
                                }`
                              }
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[13px] font-semibold text-navy group-hover:text-brand-blue">
                                  {sub.label}
                                </span>
                                {sub.highlight && (
                                  <span className="rounded bg-cyan/20 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-navy uppercase">
                                    Flagship
                                  </span>
                                )}
                              </div>
                              {sub.description && (
                                <p className="mt-0.5 text-[11.5px] leading-snug text-body-muted">{sub.description}</p>
                              )}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative rounded-md px-2 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors 2xl:px-2.5 2xl:text-[15px] ${
                    isActive ? 'text-brand-blue' : 'text-navy hover:text-brand-blue'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <span className="pointer-events-none absolute right-2.5 bottom-0 left-2.5 h-0.5 rounded-full bg-cyan" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}

          <div className="ml-1.5 pl-2 border-l border-border-subtle 2xl:ml-2 2xl:pl-3">
            <Button to="/register-for-events" variant="primary" size="sm" className="text-[13.5px] 2xl:text-[15px]">
              Register for Events
            </Button>
          </div>
        </nav>

        {/* Mobile / Tablet Trigger */}
        <div className="flex items-center gap-2.5 xl:hidden">
          <Button to="/register-for-events" variant="primary" size="sm" className="hidden sm:inline-flex">
            Register
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border-subtle text-navy transition-colors hover:bg-surface-light"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-border-subtle bg-white px-4 pb-6 pt-3 shadow-lg xl:hidden"
        >
          <div className="mx-auto max-w-2xl divide-y divide-slate-100">
            {NAVIGATION.map((item) => {
              if (item.dropdown) {
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="py-1.5">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="flex w-full cursor-pointer items-center justify-between py-2 text-left text-[15px] font-semibold text-navy"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-body-muted transition-transform ${expanded ? 'rotate-180 text-cyan-dark' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="mt-1 mb-2 grid grid-cols-1 gap-1 pl-3 sm:grid-cols-2">
                        {item.dropdown.map((sub) => (
                          <NavLink
                            key={sub.to + sub.label}
                            to={sub.to}
                            className={({ isActive }) =>
                              `rounded-lg px-3 py-2 text-sm ${
                                isActive ? 'bg-cyan/10 font-semibold text-navy' : 'text-body hover:bg-surface-light'
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block py-3 text-[15px] font-semibold ${isActive ? 'text-brand-blue' : 'text-navy'}`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>
          <div className="mx-auto mt-5 flex max-w-2xl flex-col gap-2.5 sm:flex-row">
            <Button to="/register-for-events" variant="primary" className="w-full">
              Register for Events
            </Button>
            <Button to="/contact-us" variant="navy" className="w-full">
              Contact Us
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
