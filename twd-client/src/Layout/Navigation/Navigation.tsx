import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Link, useLocation } from "react-router-dom";
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon, UserCircleIcon } from '@heroicons/react/24/outline'
import { useSpinner } from '../../context/spinnerContext';
import { useAuth } from "../../context/AuthContextProvider";

interface NavigationType {
  name: string
  href: string
  current?: boolean
}

export function Navigation(props) {

  const setSpin = useSpinner();
  const authContext = useAuth();
  const location = useLocation();
  const [userNavigation, setUserNavigation] = useState<NavigationType[]>([{ name: 'Login', href: '/auth/login' }]);

  const navigation: NavigationType[] = useMemo(() => [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Dashboard', href: '/dashboard', current: location.pathname === '/dashboard' },
    { name: 'Preferences', href: '/preferences', current: location.pathname === '/preferences' },
  ], [location.pathname]);

  const getPageTitle = (pathname: string) => {
    switch(pathname) {
      case '/': return 'Home';
      case '/dashboard': return 'Dashboard';
      case '/preferences': return 'Preferences';
      case '/auth/login': return 'Login';
      case '/auth/signup': return 'Sign Up';
      default: return '/';
    }
  };
  
  function classNames(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(' ')
  }

  function logout(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    setSpin(true);
    setTimeout(() => {
      authContext?.dispatch({ type: "cleanUser" });
      setSpin(false);
      return true;
    }, 1000);
  };

  const getUserNavigation = useCallback(() => { return (
    authContext?.loggedin 
    ? [ 
      { name: 'Profile (todo)', href: '#' },
      { name: 'Settings (todo)', href: '#' },
      { name: 'Sign out', href: '/' },]
    : [
      { name: 'Login', href: '/auth/login' },]
    )}, [authContext?.loggedin]
  );

  useEffect(() => {
    setUserNavigation(getUserNavigation())
  }, [getUserNavigation]);

  return (
    <>
      <Disclosure as="nav" className="bg-gray-800/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      aria-current={item.current ? 'page' : undefined}
                      className={classNames(
                        item.current
                          ? 'bg-gray-950/50 text-white'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white',
                        'rounded-md px-3 py-2 text-sm font-medium',
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-4 flex items-center md:ml-6">
                <button
                  type="button" title="todo"
                  className="relative rounded-full p-1 text-gray-400 hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
                >
                  <span className="absolute -inset-1.5" />
                  <span className="sr-only">View notifications</span>
                  <BellIcon aria-hidden="true" className="size-6" />
                </button>

                {/* Profile dropdown */}
                <Menu as="div" className="relative ml-3">
                  <MenuButton className="relative rounded-full p-1 text-gray-400 hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500">
                    <span className="absolute -inset-1.5" />
                    <span className="sr-only">Open user menu</span>
                    <UserCircleIcon aria-hidden="true" className="size-6" />
                  </MenuButton>
                    <MenuItems
                      transition
                      className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-gray-800 py-1 outline-1 -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                    >
                    {userNavigation.map((item) => (
                      <MenuItem key={item.name}>
                        <Link
                          to={item.href}
                          className="block px-4 py-2 text-sm text-gray-300 data-focus:bg-white/5 data-focus:outline-hidden" 
                          onClick={
                            ( item.name === 'Sign out' && 
                              authContext?.loggedin) 
                            ? logout : undefined
                          }
                        >
                          {item.name}
                        </Link>
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
              </div>
            </div>
            <div className="-mr-2 flex md:hidden">
              {/* Mobile menu button */}
              <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500">
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
              </DisclosureButton>
            </div>
          </div>
        </div>

        <DisclosurePanel className="md:hidden">
          <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3">
            {navigation.map((item) => (
              <DisclosureButton
                key={item.name}
                as="a"
                href={item.href}
                aria-current={item.current ? 'page' : undefined}
                className={classNames(
                  item.current ? 'bg-gray-950/50 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                  'block rounded-md px-3 py-2 text-base font-medium',
                )}
              >
                {item.name}
              </DisclosureButton>
            ))}
          </div>
          <div className="border-t border-white/10 pt-4 pb-3">
            <div className="flex items-center px-5">
              <div className="shrink-0">
                <UserCircleIcon aria-hidden="true" className="size-6" />
              </div>
              <button
                type="button" title="todo"
                className="relative ml-auto shrink-0 rounded-full p-1 text-gray-400 hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
              >
                <span className="absolute -inset-1.5" />
                <span className="sr-only">View notifications</span>
                <BellIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="mt-3 space-y-1 px-2">
              {userNavigation.map((item) => (
                <DisclosureButton
                  key={item.name}
                  as="a"
                  href={item.href}
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-400 hover:bg-white/5 hover:text-white"
                  onClick={
                    ( item.name === 'Sign out' && 
                      authContext?.loggedin)
                    ? logout : undefined
                  }

                >
                  {item.name}
                </DisclosureButton>
              ))}
            </div>
          </div>
        </DisclosurePanel>
      </Disclosure>

      <header className="relative bg-gray-800 after:pointer-events-none after:absolute after:inset-x-0 after:inset-y-0 after:border-y after:border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-white">{getPageTitle(location.pathname)}</h1>
        </div>
      </header>
    </>
  )
}
