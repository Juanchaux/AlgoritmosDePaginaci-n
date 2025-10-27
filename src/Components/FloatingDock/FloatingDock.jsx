import React from "react";
import { FloatingDock } from "../ui/floating-dock.jsx";
import {
  IconBrandGithub,
  IconHome,
  IconBrandLine,
  IconInfoCircle,
  IconBriefcase2,
  IconRocket
} from "@tabler/icons-react";

export function FloatingDockDemo() {
  const links = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-violet" />
      ),
      href: "#home",
    },
    {
      title: "About me",
      icon: (
        <IconInfoCircle className="h-full w-full dark:text-violet" />
      ),
      href: "#about",
    },
    {
      title: "Projects",
      icon: (
        <IconBriefcase2 className="h-full w-full text-neutral-500 dark:text-violet" />
      ),
      href: "#projects",
    },
    {
      title: "Beyond",
      icon: (
        <IconRocket className="h-full w-full text-neutral-500 dark:text-violet" />
      ),
      href: "#beyond"
    },
    {
      title: "Contact me",
      icon: (
        <IconBrandLine className="h-full w-full text-neutral-500 dark:text-violet" />
      ),
      href: "#contact-me",
    },
    {
      title: "GitHub",
      icon: (
        <IconBrandGithub className="h-full w-full text-neutral-500 dark:text-violet" />
      ),
      href: "https://github.com/Juanchaux",
    },
  ];

  return (
    <div className="fixed bottom-6 z-[9999] w-full flex items-start justify-end md:justify-center pointer-events-none">
      <div className="pointer-events-auto">
        <FloatingDock
          mobileClassName="mr-4"
          items={links}
        />
      </div>
    </div>
  );
}
