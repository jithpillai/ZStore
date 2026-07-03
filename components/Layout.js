import React, { Fragment, useContext, useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react';
import {
  Bars3Icon,
  ChevronDownIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { signOut, useSession } from 'next-auth/react';
import Cookies from 'js-cookie';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import data from '../utils/data';
import { Store } from '../utils/Store';
import { subscribe, unsubscribe } from '../utils/events';

const accountLinks = [
  { href: '/profile', label: 'My profile' },
  { href: '/order-history', label: 'Order history' },
];

export default function Layout({ title, children }) {
  const { status, data: session } = useSession();
  const { state, dispatch } = useContext(Store);
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [loading, setLoading] = useState({ show: true, message: 'Loading…' });

  const cartItemsCount = useMemo(
    () => state.cart.cartItems.reduce((total, item) => total + item.quantity, 0),
    [state.cart.cartItems]
  );

  useEffect(() => {
    const timer = window.setTimeout(
      () => setLoading((current) => ({ ...current, show: false })),
      450
    );
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const showLoadMask = (event) => {
      const nextLoading = {
        show: Boolean(event.detail.show),
        message: event.detail.message || 'Loading…',
      };
      setLoading(nextLoading);
      document.body.classList.toggle('overflow-hidden', nextLoading.show);
    };
    subscribe('showLoadMask', showLoadMask);
    return () => {
      unsubscribe('showLoadMask', showLoadMask);
      document.body.classList.remove('overflow-hidden');
    };
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    const trimmedQuery = query.trim();
    router.push(trimmedQuery ? `/search?query=${encodeURIComponent(trimmedQuery)}` : '/search');
  };

  const logout = () => {
    Cookies.remove('cart');
    dispatch({ type: 'CART_RESET' });
    signOut({ callbackUrl: '/login' });
  };

  const openAccount = () => {
    router.push(session?.user ? '/profile' : '/login');
  };

  return (
    <>
      <Head>
        <title>{title ? `${title} · ZeroTo5` : 'ZeroTo5'}</title>
        <meta
          name="description"
          content="Thoughtfully selected clothing, toys and essentials for little ones."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <ToastContainer position="bottom-center" limit={3} autoClose={1800} />

      <div className="min-h-screen bg-stone-50 text-slate-900">
        <div className="bg-slate-950 px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
          Test storefront · Payments are in sandbox mode
        </div>

        <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/95 shadow-sm backdrop-blur">
          <div className="site-container flex h-20 items-center gap-4">
            <button
              type="button"
              onClick={() => setIsNavOpen(true)}
              className="icon-button lg:hidden"
              aria-label="Open menu"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>

            <Link href="/" className="shrink-0" aria-label="ZeroTo5 home">
              <Image
                src="/images/ZeroTo5Logo.png"
                width={132}
                height={52}
                className="h-auto w-28 md:w-32"
                alt="ZeroTo5"
                priority
              />
            </Link>

            <form onSubmit={submitSearch} className="relative mx-auto hidden max-w-2xl flex-1 md:block">
              <label htmlFor="desktop-search" className="sr-only">Search products</label>
              <input
                id="desktop-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                className="h-12 w-full rounded-full border-stone-200 bg-stone-100 pl-5 pr-14 text-sm focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-200"
                placeholder="Search clothes, toys and more"
              />
              <button type="submit" className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-slate-950 transition hover:bg-amber-500" aria-label="Search">
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
            </form>

            <nav className="ml-auto hidden items-center gap-2 lg:flex" aria-label="Account navigation">
              <Link href="/" className="header-link">Shop</Link>
              <Link href="/informations" className="header-link">Help</Link>
              {status === 'loading' ? (
                <div className="h-10 w-24 animate-pulse rounded-full bg-stone-100" />
              ) : session?.user ? (
                <Menu as="div" className="relative">
                  <MenuButton className="header-action">
                    <UserCircleIcon className="h-5 w-5" />
                    <span className="max-w-28 truncate">{session.user.name}</span>
                    <ChevronDownIcon className="h-4 w-4" />
                  </MenuButton>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <MenuItems className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-stone-200 bg-white p-2 shadow-xl focus:outline-none">
                      {accountLinks.map((link) => (
                        <MenuItem key={link.href}>
                          <Link href={link.href} className="menu-link">{link.label}</Link>
                        </MenuItem>
                      ))}
                      {session.user.isAdmin && (
                        <MenuItem>
                          <Link href="/admin/dashboard" className="menu-link">Admin dashboard</Link>
                        </MenuItem>
                      )}
                      <MenuItem>
                        <button type="button" onClick={logout} className="menu-link w-full text-left text-red-600">Log out</button>
                      </MenuItem>
                    </MenuItems>
                  </Transition>
                </Menu>
              ) : (
                <Link href="/login" className="header-action">
                  <UserCircleIcon className="h-5 w-5" />
                  Sign in
                </Link>
              )}
              <Link href="/cart" className="header-action relative" aria-label={`Cart with ${cartItemsCount} items`}>
                <ShoppingBagIcon className="h-5 w-5" />
                Cart
                {cartItemsCount > 0 && <span className="cart-badge">{cartItemsCount}</span>}
              </Link>
            </nav>

            <Link href="/cart" className="icon-button relative lg:hidden" aria-label={`Cart with ${cartItemsCount} items`}>
              <ShoppingBagIcon className="h-6 w-6" />
              {cartItemsCount > 0 && <span className="cart-badge -right-1 -top-1">{cartItemsCount}</span>}
            </Link>
          </div>

          <form onSubmit={submitSearch} className="site-container pb-3 md:hidden">
            <div className="relative">
              <label htmlFor="mobile-search" className="sr-only">Search products</label>
              <input
                id="mobile-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                className="h-11 w-full rounded-full border-stone-200 bg-stone-100 pl-4 pr-12 text-sm focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-200"
                placeholder="Search products"
              />
              <button type="submit" className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-amber-400" aria-label="Search">
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
            </div>
          </form>
        </header>

        {isNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button type="button" className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm" onClick={() => setIsNavOpen(false)} aria-label="Close menu" />
            <aside className="absolute inset-y-0 left-0 w-[min(88vw,340px)] overflow-y-auto bg-white p-6 shadow-2xl">
              <div className="mb-8 flex items-center justify-between">
                <Image src="/images/ZeroTo5Logo.png" width={112} height={44} alt="ZeroTo5" />
                <button type="button" className="icon-button" onClick={() => setIsNavOpen(false)} aria-label="Close menu">
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
              <p className="eyebrow mb-3">Shop by category</p>
              <nav className="space-y-1">
                {data.categories.map((category) => (
                  <Link key={category} href={`/search?query=&pageType=category&category=${encodeURIComponent(category)}`} onClick={() => setIsNavOpen(false)} className="drawer-link">
                    {category}
                  </Link>
                ))}
              </nav>
              <div className="my-6 border-t border-stone-200" />
              <nav className="space-y-1">
                <Link href={session?.user ? '/profile' : '/login'} onClick={() => setIsNavOpen(false)} className="drawer-link">{session?.user ? 'My account' : 'Sign in'}</Link>
                {session?.user && <Link href="/order-history" onClick={() => setIsNavOpen(false)} className="drawer-link">Order history</Link>}
                {session?.user?.isAdmin && <Link href="/admin/dashboard" onClick={() => setIsNavOpen(false)} className="drawer-link">Admin dashboard</Link>}
                <Link href="/informations" onClick={() => setIsNavOpen(false)} className="drawer-link">Help & policies</Link>
              </nav>
            </aside>
          </div>
        )}

        {loading.show && (
          <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm" role="status" aria-live="polite">
            <span className="loader" />
            <span className="mt-4 text-sm font-medium text-slate-600">{loading.message}</span>
          </div>
        )}

        <main className="site-container min-h-[60vh] py-6 pb-28 md:py-10 lg:pb-10">{children}</main>

        <footer className="border-t border-stone-200 bg-white pb-24 lg:pb-0">
          <div className="site-container grid gap-8 py-10 md:grid-cols-2 md:items-end">
            <div>
              <Image src="/images/ZeroTo5Logo.png" width={112} height={44} alt="ZeroTo5" />
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">Little essentials, happy discoveries, and everyday comfort for growing families.</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm md:justify-end">
              <Link href="/informations#contact-us">Contact</Link>
              <Link href="/informations#shipping-delivery">Shipping</Link>
              <Link href="/informations#cancel-refund">Returns</Link>
              <Link href="/informations#privacy-policy">Privacy</Link>
            </div>
            <p className="text-xs text-slate-400 md:col-span-2 md:text-right">© {new Date().getFullYear()} ZeroTo5. All rights reserved.</p>
          </div>
        </footer>

        <nav className="fixed inset-x-0 bottom-0 z-40 grid h-[4.5rem] grid-cols-4 border-t border-stone-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden" aria-label="Mobile navigation">
          <button type="button" onClick={() => setIsNavOpen(true)} className="mobile-nav-item"><Bars3Icon className="h-6 w-6" /><span>Menu</span></button>
          <Link href="/" className="mobile-nav-item"><HomeIcon className="h-6 w-6" /><span>Home</span></Link>
          <Link href="/cart" className="mobile-nav-item relative"><ShoppingBagIcon className="h-6 w-6" /><span>Cart</span>{cartItemsCount > 0 && <span className="cart-badge right-4 top-2">{cartItemsCount}</span>}</Link>
          <button type="button" onClick={openAccount} className="mobile-nav-item"><UserCircleIcon className="h-6 w-6" /><span>{session?.user ? 'Account' : 'Sign in'}</span></button>
        </nav>
      </div>
    </>
  );
}
