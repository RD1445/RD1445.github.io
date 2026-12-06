import { MotionConfig } from "motion/react";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Experience } from "./sections/Experience";
import { Education } from "./sections/Education";
import { Contact } from "./sections/Contact";

export default function App() {
  return (
    // reducedMotion="user": visitors with prefers-reduced-motion keep gentle fades but lose movement and layout animation.
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
      <Nav />
      <main>
        <Hero /><About /><Education /><Experience /><Projects /><Skills /><Contact />
      </main>
      </div>
    </MotionConfig>
  );
}
