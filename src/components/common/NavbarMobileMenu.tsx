import { useMemo, useState } from "react";

type NavItem = {
  label: string;
  href: string;
  subItems?: string[];
};

type Props = {
  items: NavItem[];
  isLoggedIn?: boolean;
};

function getIsActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavbarMobileMenu({ items, isLoggedIn = false }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = useMemo(
    () => (typeof window === "undefined" ? "/" : window.location.pathname),
    [],
  );

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Toggle navigation menu"
        aria-controls="mobile-nav-drawer"
        aria-expanded={open}
        className="inline-flex items-center justify-center rounded-md border border-sky-200 bg-sky-50 p-2 text-sky-700 transition hover:bg-sky-100"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="sr-only">Open main menu</span>
        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm1 4a1 1 0 100 2h12a1 1 0 100-2H4z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-[1px]"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        className={`fixed right-0 top-0 z-50 h-full w-[84%] max-w-sm transform bg-sky-50 p-5 shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <p className="text-lg font-bold text-sky-700">ITJobBD</p>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <form role="search" className="mb-4">
          <label htmlFor="mobile-search" className="sr-only">
            Search questions and topics
          </label>
          <input
            id="mobile-search"
            type="search"
            placeholder="Search questions, topics..."
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-sky-500 transition focus:ring-2"
          />
        </form>

        <nav>
          <ul className="space-y-2">
            {items.map((item) => {
              const active = getIsActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`block rounded-md px-3 py-2 text-sm transition ${
                      active
                        ? "bg-white font-semibold text-sky-700 ring-1 ring-sky-200"
                        : "text-slate-700 hover:bg-white"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                  {item.subItems?.length ? (
                    <ul className="mt-1 space-y-1 pl-4">
                      {item.subItems.map((sub) => (
                        <li key={sub} className="text-xs text-slate-600">
                          - {sub}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-5 border-t pt-4">
          {isLoggedIn ? (
            <a href="/profile" className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-sky-100 font-semibold text-sky-700">
                U
              </span>
              My Profile
            </a>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <a
                href="/auth/login"
                className="rounded-md border border-sky-600 px-3 py-2 text-center text-sm font-medium text-sky-700 transition hover:bg-sky-50"
              >
                Login
              </a>
              <a
                href="/auth/register"
                className="rounded-md bg-sky-600 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-sky-700"
              >
                Register
              </a>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
