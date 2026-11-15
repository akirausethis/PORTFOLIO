import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import HowIWork from "@/components/sections/HowIWork";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Certificates from "@/components/sections/Certificates";
import Skills from "@/components/sections/Skills";
import Creative from "@/components/sections/Creative";
import Comments from "@/components/sections/Comments";
import Packages from "@/components/sections/Packages";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import { ModeProvider } from "@/components/providers/ModeProvider";

export default function Home() {
  return (
    <ModeProvider>
      <div className="flex flex-col w-full">
        <div><Hero /></div>
        <div><About /></div>
        <div><HowIWork /></div>
        <div><Projects /></div>
        <div><Experience /></div>
        <div><Certificates /></div>
        <div><Skills /></div>
        <div><Creative /></div>
        <div><Comments /></div>
        <div><Packages /></div>
        <div><FAQ /></div>
        <div><Contact /></div>
      </div>
    </ModeProvider>
  );
}
