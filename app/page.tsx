import fs from "node:fs";
import path from "node:path";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import RevealEngine from "@/components/RevealEngine";
import ResumeButton from "@/components/ResumeButton";
import Hero from "@/components/sections/Hero";
import { resources } from "@/lib/content";

// Below-the-fold sections are split into their own chunks for fast initial load.
const Work = dynamic(() => import("@/components/sections/Work"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Workflow = dynamic(() => import("@/components/sections/Workflow"));
const About = dynamic(() => import("@/components/sections/About"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  // Only expose downloadable resource files that actually exist in /public/resources/
  const availableResources = resources.filter((item) => {
    const filePath = path.join(process.cwd(), "public", item.href.replace(/^\/+/, ""));
    return fs.existsSync(filePath);
  });

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Nav />
      <ResumeButton />
      <main id="main-content">
        <Hero />
        <Work />
        <Experience />
        <Workflow />
        <About />
        <Contact availableResources={availableResources} />
      </main>
      <RevealEngine />
    </>
  );
}
