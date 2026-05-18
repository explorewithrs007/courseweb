import { FAQ } from "./sections/FAQ";
import { FeaturedCourses } from "./sections/FeaturedCourses";
import { FinalCTA } from "./sections/FinalCTA";
import { Footer } from "./sections/Footer";
import { FreeDemo } from "./sections/FreeDemo";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { LearningPaths } from "./sections/LearningPaths";
import { Pricing } from "./sections/Pricing";
import { Projects } from "./sections/Projects";
import { Testimonials } from "./sections/Testimonials";
import { TrustedStats } from "./sections/TrustedStats";
import { WhyCreator } from "./sections/WhyCreator";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <TrustedStats />
        <FeaturedCourses />
        <LearningPaths />
        <WhyCreator />
        <Projects />
        <Testimonials />
        <FreeDemo />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
