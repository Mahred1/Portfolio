import Link from "next/link";
import { Suspense } from "react";
import AchieveentCard from "./_components/AchieveentCard";
import Button from "./_components/Button";
import CertificateCard from "./_components/CertificateCard";
import EducationCard from "./_components/EducationCard";
import ExperienceCard from "./_components/ExperienceCard";
import FeaturedProjectsContainer from "./_components/projects/FeaturedProjectsContainer";
import RecentReviewsContainer from "./_components/reviews/RecentReviewsContainer";
import StackCard from "./_components/StackCard";
import Loading from "./loading";
import techStack from "./constants/techStack";

export default function Home() {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <div className="pb-15">
      {/* Hero Section */}
      <section className="mt-6 flex w-full flex-col items-start gap-5 px-4">
        {/* Date */}
        <div className="flex items-center gap-1 font-mono text-sm tracking-tighter text-muted-foreground">
          <div className="bg-accent h-2 w-2"></div>Now / {year}
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-foreground text-4xl font-bold sm:text-5xl">
            I build web products <br /> that{" "}
            <span className="text-accent">do the work </span> for people.
          </h1>
          <p className="max-w-[620] text-lg text-muted-foreground">
            I&apos;m a full-stack developer who treats engineering as a craft
            and shipping as a habit. For the last three years I&apos;ve helped
            startups and small teams take ideas from whiteboard to production.
          </p>
        </div>
        <div>
          <div className="flex items-center gap-3">
            <Button href="/projects"
              className="flex-row-reverse justify-center px-3 py-1 text-base font-normal"
              type="primary"
              text="See Projects"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-up-right-icon h-5 w-5 lucide-arrow-up-right"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </Button>
            <Button href="/reviews"
              className="text-base justify-center px-3 py-1"
              text="Read Reviews"
              type="secondary"
            ></Button>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}

      <section className="mt-10 px-4">
        {/* header */}
        <div className="flex flex-col gap-1">
          <div className="flex flex-col gap-0">
            <p className="font-mono text-xs text-muted-foreground">01</p>
            <h2 className="font-inter text-2xl font-semibold">
              Featured Projects
            </h2>
          </div>

          <div className="flex items-end justify-between border-b-2 border-border pb-3">
            <p className="text-sm text-muted-foreground">
              A small selection. Full archive in the Projects tab.
            </p>
            <Link className="flex items-end gap-1 text-foreground hover:text-accent transition-colors" href={"/projects"}>
              <span className="font-mono text-sm font-medium uppercase">
                All work
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right mt-1"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* container */}
        <Suspense fallback={<Loading className="h-full mt-40" />}>
          <FeaturedProjectsContainer />
        </Suspense>
      </section>

      {/* Recent Reviews Section */}

      <section className="mt-10 px-4">
        {/* header */}
        <div className="flex flex-col gap-1">
          <div className="flex items-end justify-between border-b-2 border-border pb-2.5">
            <div className="flex flex-col gap-0">
              <p className="font-mono text-xs text-muted-foreground">02</p>
              <h2 className="font-inter text-2xl font-semibold">
                Recent Reviews
              </h2>
            </div>
            <Link className="flex items-end gap-1 text-foreground hover:text-accent transition-colors" href={"/reviews"}>
              <span className="font-mono text-sm font-medium uppercase">
                All reviews
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right mt-1"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* container */}
        <Suspense fallback={<Loading className="h-full mt-40" />}>
          <RecentReviewsContainer />
        </Suspense>
      </section>

      {/* Tech-Stack Section */}

      <section className="mt-10 px-4">
        {/* header */}
        <div className="flex flex-col gap-1">
          <div className="border-border flex flex-col gap-0 border-b-2 pb-2.5">
            <p className="font-mono text-xs text-muted-foreground">03</p>
            <div className="flex flex-col gap-0">
              <h2 className="font-inter text-2xl font-semibold">Stack</h2>
              <span className="text-sm text-muted-foreground">
                The tools I reach for, organised by where they live.
              </span>
            </div>
          </div>
        </div>

        {/* container */}
        <ul className="mt-5 gap-3 grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] ">
          {Object.entries(techStack).map(([domain, stack], index) => (
            <StackCard
              index={index}
              key={domain}
              stack={stack}
            >
              {domain}
            </StackCard>
          ))}


        </ul>
      </section>

      {/* Experience Section */}

      <section className="mt-10 px-4">
        {/* header */}
        <div className="flex flex-col gap-1">
          <div className="border-border flex flex-col gap-0 border-b-2 pb-2.5">
            <p className="font-mono text-xs text-muted-foreground">04</p>
            <div className="flex flex-col gap-0">
              <h2 className="font-inter text-2xl font-semibold">Experience</h2>
              <span className="text-sm text-muted-foreground">
                Three years of shipping. Most recent first.
              </span>
            </div>
          </div>
        </div>

        {/* container */}
        <ul className="mt-5 flex flex-col gap-4">
          <ExperienceCard
            type="remote"
            start="2025"
            end="2025"
            position="Principal Engineer"
            company="Northwind Labs"
            description="Leading platform rebuild and a team of four engineers shipping fintech
          tooling."
          />
        </ul>
      </section>

      {/* Education Section */}

      <section className="mt-10 px-4">
        {/* header */}
        <div className="flex flex-col gap-1">
          <div className="border-border flex flex-col gap-0 border-b-2 pb-2.5">
            <p className="font-mono text-xs text-muted-foreground">05</p>
            <div className="flex flex-col gap-0">
              <h2 className="font-inter text-2xl font-semibold">Education</h2>
              <span className="text-sm text-muted-foreground">
                Formal schooling and exchanges.
              </span>
            </div>
          </div>
        </div>

        {/* container */}
        <ul className="mt-5 flex flex-col gap-4">
          <EducationCard
            start="2024"
            end="Present"
            inistitue="ASTU"
            location="adama, ET"
            certificate="M.Sc. Software Engineering"
            description="Specialised in distributed systems and human-computer interaction.
          Thesis on edge-first data sync."
          />
        </ul>
      </section>

      {/* Certificates Section */}

      <section className="mt-10 px-4">
        {/* header */}
        <div className="flex flex-col gap-1">
          <div className="border-border flex flex-col gap-0 border-b-2 pb-2.5">
            <p className="font-mono text-xs text-muted-foreground">06</p>
            <div className="flex flex-col gap-0">
              <h2 className="font-inter text-2xl font-semibold">
                Certificates
              </h2>
              <span className="text-sm text-muted-foreground">
                Verified credentials and coursework. Click to view.
              </span>
            </div>
          </div>
        </div>

        {/* container */}
        <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-3">
          <CertificateCard />
          <CertificateCard />
          <CertificateCard />
          <CertificateCard />
        </div>
      </section>

      {/* Achievements Section */}

      <section className="mt-10 px-4">
        {/* header */}
        <div className="flex flex-col gap-1">
          <div className="border-border flex flex-col gap-0 border-b-2 pb-3">
            <p className="font-mono text-xs text-muted-foreground">07</p>
            <div className="flex flex-col gap-0">
              <h2 className="font-inter text-2xl font-semibold">
                Achievements
              </h2>
              <span className="text-sm text-muted-foreground">
                Recognition, talks and milestones.
              </span>
            </div>
          </div>
        </div>

        {/* container */}
        <div className="mt-5">
          <AchieveentCard className="" />
          <AchieveentCard className="border-t-0" />
          <AchieveentCard className="border-t-0" />
          <AchieveentCard className="border-t-0" />
        </div>
      </section>
    </div>
  );
}
