import dynamic from "next/dynamic";
import Loader from "@/components/Loader";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import RevealEngine from "@/components/RevealEngine";
import ResumeButton from "@/components/ResumeButton";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";

// Below-the-fold sections are split into their own chunks.
const Reach = dynamic(() => import("@/components/sections/Reach"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Workflow = dynamic(() => import("@/components/sections/Workflow"));
const Capabilities = dynamic(() => import("@/components/sections/Capabilities"));
const Commerce = dynamic(() => import("@/components/sections/Commerce"));
const Social = dynamic(() => import("@/components/sections/Social"));
const About = dynamic(() => import("@/components/sections/About"));
const Story = dynamic(() => import("@/components/sections/Story"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <Cursor />
      <Nav />
      <ResumeButton />
      <main>
        <Hero />
        <Intro />
        <Reach />
        <Experience />
        <Workflow />
        <Capabilities />
        <Commerce />
        <Social />
        <About />
        <Story />
        <Contact />
      </main>
      <RevealEngine />
    </>
  );
}
