import About from "@/components/sections/about/About";
import BlogPreview from "@/components/sections/blog-preview/BlogPreview";
import Contact from "@/components/sections/contact/Contact";
import Education from "@/components/sections/education/Education";
import Experience from "@/components/sections/experience/Experience";
import FeaturedSystems from "@/components/sections/featured-systems/FeaturedSystems";
import Hero from "@/components/sections/hero/Hero";
import Projects from "@/components/sections/projects/Projects";
import Skills from "@/components/sections/skills/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedSystems />
      <Experience />
      <Skills />
      <Education />
      <Projects />
      <BlogPreview />
      <About />
      <Contact />
    </>
  );
}
