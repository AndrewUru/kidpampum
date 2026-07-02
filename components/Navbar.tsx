'use client'

import * as React from 'react';
import Link from 'next/link';
import Image from "next/image";
import { usePathname } from 'next/navigation';
import { Menu, ChevronRight } from "lucide-react";
import { NAVBAR_ELEMENTS } from "@/constants";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">

        {/* LATO SINISTRO: Logo e Brand */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center group relative z-10">
            <div className="w-10 h-10 mr-3 flex items-center justify-center text-white font-bold">
              <Image src={"/static/logo.png"} alt={"KP"} width={50} height={50} loading="eager" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white tracking-tight leading-none drop-shadow-md">
                KidPamPum
              </span>
              <span className="text-[10px] text-gray-200 uppercase tracking-[0.2em] mt-1 leading-none drop-shadow-md">
                de Fredy Plata
              </span>
            </div>
          </Link>

          <div className="h-10 w-[1px] bg-white/30 mx-8 hidden lg:block"></div>

          {/* NAV LINKS DESKTOP */}
          <nav className="hidden lg:block">
            <NavigationMenu key={pathname} viewport={false}>
              <NavigationMenuList className="gap-2">
                {NAVBAR_ELEMENTS.map((item) => {
                  const isActive = pathname === item.url || (item.subItems?.some(sub => pathname === sub.url));

                  return (
                    <NavigationMenuItem key={item.title}>
                      {item.subItems ? (
                        <>
                          <NavigationMenuTrigger
                            className={cn(
                              "uppercase tracking-wide text-sm font-medium transition-colors border-none shadow-none !bg-transparent",
                              isActive ? "text-green-500" : "text-white/90 hover:text-green-500 data-[state=open]:text-green-500"
                            )}
                          >
                            <Link href={item.url}>
                              {item.title}
                            </Link>
                          </NavigationMenuTrigger>

                          {/* Aggiunto !outline-none per sicurezza */}
                          <NavigationMenuContent className="!bg-transparent !border-none !shadow-none p-0 !outline-none">
                            {/* MODIFICA QUI: Sfondo schiarito a bg-black/10 e blur ridotto a md */}
                            <ul className="flex flex-col w-[220px] gap-1 p-2 bg-black/50 border border-white/10 rounded-xl shadow-2xl mt-2 relative z-50">
                              {item.subItems.map((subItem) => (
                                <li key={subItem.title}>
                                  <NavigationMenuLink asChild>
                                    <Link
                                      href={subItem.url}
                                      className={cn(
                                        "block select-none rounded-lg px-4 py-3 leading-none no-underline outline-none transition-all",
                                        // Sovrascriviamo tutti i possibili stati di Shadcn per bloccare opacità indesiderate
                                        "hover:bg-white/10 hover:text-green-500 focus:bg-white/10 focus:text-green-500 data-[active=true]:bg-transparent",
                                        pathname === subItem.url ? "text-green-500 bg-white/10" : "text-white"
                                      )}
                                    >
                                      {/* pointer-events-none forza il mouse a interagire solo col Link contenitore */}
                                      <div className="text-sm font-semibold pointer-events-none">
                                        {subItem.title}
                                      </div>
                                    </Link>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                            </ul>
                          </NavigationMenuContent>
                        </>
                      ) : (
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.url}
                            className={cn(
                              "inline-flex h-10 w-max items-center justify-center rounded-md px-4 py-2 uppercase tracking-wide text-sm font-medium transition-colors !bg-transparent",
                              isActive ? "text-green-500 hover:text-green-600" : "text-white hover:text-green-500"
                            )}
                          >
                            {item.title}
                          </Link>
                        </NavigationMenuLink>
                      )}
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
        </div>

        {/* LATO DESTRO: Bottone Portale */}
        <div className="hidden lg:block">
          <Link
            href="/auth/login"
            className="bg-green-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-green-700 transition-all shadow-lg text-sm"
          >
            Portal de lecciones
          </Link>
        </div>

        {/* MOBILE MENU */}
        <div className="lg:hidden flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white !bg-transparent hover:text-green-400 transition-colors">
                <Menu className="h-8 w-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95 border-l border-white/10 text-white w-[320px] p-0">
              <SheetHeader className="p-8 pb-4 text-left">
                <SheetTitle className="text-2xl font-bold text-white border-b border-white/10 pb-4">
                  Menú
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col px-4 pb-8 overflow-y-auto">
                {NAVBAR_ELEMENTS.map((item) => {
                  const isActive = pathname === item.url || (item.subItems?.some(sub => pathname === sub.url));

                  return (
                    <div key={item.title} className="flex flex-col mb-2">
                      {item.subItems ? (
                        <div className="py-3 px-4">
                           <Link
                             href={item.url}
                             className={cn(
                             "text-xs font-bold uppercase tracking-[0.2em] mb-4 block",
                             isActive ? "text-green-500" : "text-gray-500"
                           )}>
                             {item.title}
                           </Link>
                          <div className="flex flex-col gap-1 ml-2 border-l border-white/10 pl-4">
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.title}
                                href={subItem.url}
                                className={cn(
                                  "py-3 text-base transition-colors flex items-center justify-between group",
                                  pathname === subItem.url ? "text-green-500 font-semibold" : "text-gray-300 hover:text-green-500"
                                )}
                              >
                                {subItem.title}
                                <ChevronRight className={cn(
                                  "h-4 w-4 transition-transform group-hover:translate-x-1",
                                  pathname === subItem.url ? "opacity-100" : "opacity-30"
                                )} />
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          href={item.url}
                          className={cn(
                            "px-4 py-4 text-lg font-medium transition-all rounded-xl flex items-center justify-between",
                            pathname === item.url ? "text-green-500 bg-white/5" : "text-white hover:bg-white/5"
                          )}
                        >
                          {item.title}
                          {pathname === item.url && <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />}
                        </Link>
                      )}
                    </div>
                  );
                })}

                <div className="mt-6 px-4">
                  <Link
                    href="/auth/login"
                    className="flex items-center justify-center bg-green-600 text-white w-full py-4 rounded-xl font-bold hover:bg-green-700 transition-all"
                  >
                    Portal de lecciones
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}