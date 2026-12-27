import { Suspense } from "react";

import { ActivityFallback } from "@/features/activity/components/activity-fallback";
import { AllProjects } from "@/features/projects/components/all-projects";
import { Activity } from "@/features/activity/components/activity";
import { Experience } from "@/features/experience/components/experience";
import { Intro } from "@/features/profile/components/intro";
import { Projects } from "@/features/projects/components/projects";

export default function Home() {
  return (
    <div className="container-page">
      <div className="pt-10 pb-12 sm:pt-18">
        <main id="contenu" tabIndex={-1} className="flex flex-col gap-16 outline-none">
          <Intro />

          <Experience />

          {/* The contribution calendar is the one section that can fail: it
              streams in so a GitHub outage degrades a block, not the page. */}
          <Suspense fallback={<ActivityFallback />}>
            <Activity />
          </Suspense>

          <Projects />

          <AllProjects />
        </main>
      </div>
    </div>
  );
}
