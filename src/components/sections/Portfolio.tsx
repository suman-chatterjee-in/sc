"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { Modal } from "@/components/ui/Modal";
import { fadeUp, staggerContainer } from "@/lib/motion";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from "@/lib/data/portfolio";

const FILTERS = ["All", ...PORTFOLIO_CATEGORIES] as const;

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="portfolio" className="border-border border-t py-28 lg:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected work across strategy, careers, and design"
          description="A cross-section of engagements. Filter by discipline or browse the full body of work."
        />

        <div
          className="flex flex-wrap gap-2.5"
          role="group"
          aria-label="Filter portfolio by category"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`magic-border duration-base ease-editorial rounded-sm border px-4 py-2 text-sm font-medium transition-all hover:scale-[1.03] ${
                  isActive
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border text-text-muted hover:border-border-strong hover:text-text-primary"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <motion.ul
          key={activeFilter}
          variants={staggerContainer(0.06)}
          initial="hidden"
          animate="visible"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <motion.li key={project.slug} variants={fadeUp} className="h-full">
              <Card className="h-full gap-6" padded={false}>
                <div className="border-border relative aspect-[4/3] w-full overflow-hidden rounded-t-md border-b">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="ease-editorial object-cover transition-transform duration-[600ms] group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 px-8 pb-8">
                  <span className="text-accent text-xs font-medium tracking-[0.24em] uppercase">
                    {project.category}
                  </span>
                  <h3 className="text-text-primary text-lg font-semibold">{project.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{project.description}</p>
                  {project.tools.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <Tag key={tool}>{tool}</Tag>
                      ))}
                    </div>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-text-primary duration-base ease-editorial hover:text-accent mt-auto inline-flex w-fit items-center gap-2 pt-2 text-sm font-medium transition-colors"
                  >
                    View Case Study
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </Container>

      <Modal
        isOpen={activeProject !== null}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title ?? ""}
      >
        {activeProject ? (
          <div className="flex flex-col gap-6">
            <div className="border-border relative aspect-[16/9] w-full overflow-hidden rounded-md border">
              <Image
                src={activeProject.image}
                alt=""
                fill
                sizes="(min-width: 640px) 640px, 100vw"
                className="object-cover"
              />
            </div>
            <span className="text-accent text-xs font-medium tracking-[0.24em] uppercase">
              {activeProject.category}
            </span>
            <p className="text-text-muted text-sm leading-relaxed">{activeProject.caseStudy}</p>
            {activeProject.tools.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {activeProject.tools.map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
