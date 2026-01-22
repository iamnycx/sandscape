"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, hover, motion } from "motion/react";
import { IconArrowLeft, IconBrandTabler } from "@tabler/icons-react";
import {
  BadgeQuestionMark,
  Database,
  HomeIcon,
  MapIcon,
  Microscope,
} from "lucide-react";
import { ModeToggle } from "@/components/common/mode-toggle";
import Link from "next/link";
import { animate } from "motion";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const links = [
    {
      label: "Explore Data",
      href: "/feed/data",
      icon: <Database className="h-5 w-5 shrink-0" />,
    },
    {
      label: "Sand Analysis",
      href: "/feed/anal",
      icon: <Microscope className="h-5 w-5 shrink-0" />,
    },
    {
      label: "Explore Map",
      href: "/feed/map",
      icon: <MapIcon className="h-5 w-5 shrink-0" />,
    },

    {
      label: "Get Help",
      href: "/feed/help",
      icon: <BadgeQuestionMark className="h-5 w-5 shrink-0" />,
    },
    {
      label: "Home",
      href: "/",
      icon: <HomeIcon className="h-5 w-5 shrink-0" />,
    },
  ];

  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="flex w-full">
      <motion.nav
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={{ width: "50px" }}
        whileHover={{ width: "200px" }}
        className="bg-muted fixed h-screen p-4 flex flex-col justify-between"
      >
        <h1 className="flex text-xl mx-auto items-center justify-between">
          <motion.span
            key="short"
            initial={{
              filter: "blur(1px)",
              opacity: 0.7,
            }}
            animate={{
              filter: "blur(0px)",
              opacity: 1,
            }}
            exit={{
              filter: "blur(1px)",
              opacity: 0.7,
            }}
          >
            S
          </motion.span>
          <AnimatePresence mode="sync">
            <motion.span
              key="full"
              animate={{
                filter: hovered ? "blur(0px)" : "blur(3px)",
                opacity: hovered ? 1 : 0,
              }}
            >
              andSnap
            </motion.span>
          </AnimatePresence>
        </h1>

        <div className="grid gap-4">
          {links.map((link, idx) => (
            <Link
              href={link.href}
              className="flex items-center gap-1 cursor-pointer"
              key={idx}
            >
              {link.icon}

              <motion.span
                className="absolute left-12 w-full"
                initial={{
                  marginLeft: 0,
                  opacity: 0,
                }}
                whileHover={{
                  marginLeft: 4,
                }}
                animate={{
                  opacity: hovered ? 1 : 0,
                }}
              >
                {link.label}
              </motion.span>
            </Link>
          ))}
        </div>
      </motion.nav>
      <motion.div
        initial={{ marginLeft: 50 }}
        animate={{ marginLeft: hovered ? 200 : 50 }}
        className="ml-52 flex-1"
      >
        <div className="bg-muted h-4 w-full" />
        {children}
      </motion.div>
    </div>
  );
}
