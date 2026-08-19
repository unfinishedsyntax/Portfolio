import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { SkillsConstellation } from "@/components/portfolio/SkillsConstellation";
import { FeaturedProjects } from "@/components/portfolio/FeaturedProjects";
import { GithubProjects } from "@/components/portfolio/GithubProjects";
import { ExperienceTimeline } from "@/components/portfolio/ExperienceTimeline";
import { Education } from "@/components/portfolio/Education";
import { ImpactMetrics } from "@/components/portfolio/ImpactMetrics";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { profile } from "@/data/portfolio";

const title = "Ashutosh Kumar | Data Scientist | AI/ML & Data Analytics";
const description =
  "Ashutosh Kumar is a Data Scientist specializing in AI/ML, data analytics, predictive modeling, financial risk analytics, and business intelligence.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: "Data Scientist",
          email: `mailto:${profile.email}`,
          telephone: profile.phone,
          address: { "@type": "PostalAddress", addressCountry: "India" },
          sameAs: [profile.github, profile.linkedin],
          knowsAbout: [
            "Data Science",
            "Machine Learning",
            "Financial Risk Analytics",
            "Predictive Modeling",
            "Business Intelligence",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <SkillsConstellation />
        <FeaturedProjects />
        <GithubProjects />
        <ExperienceTimeline />
        <ImpactMetrics />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
