"use client";
import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  const [isExpanded, setIsExpanded] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-6 py-24 text-white">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Elvis Alam
        </h1>
        <p className="mt-3 text-lg text-gray-400">Software Engineer</p>
        <p className="mt-3 text-lg text-gray-400">
          Real-time systems background
        </p>
      </header>

      <div className="mt-6 flex items-center gap-4 text-sm">
        <a 
          href="https://github.com/theelvisalam"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-white underline underline-offset-4"
        >
          Github
        </a>
        <button
          onClick={() => setIsExpanded(true)}
          className="text-gray-400 hover:text-white underline underline-offset-4"
        >
          Resume
        </button>
        <button
          onClick={() => copyToClipboard("alamelvism@gmail.com")}
          className="text-gray-400 hover:text-white underline underline-offset-4"
        >
          alamelvism [at] gmail [dot] com
        </button>
        <button
          onClick={() => copyToClipboard("832-690-8231")}
          className="text-gray-400 hover:text-white underline underline-offset-4"
        >
          (832)-690-8231
        </button>
      </div>

      {isExpanded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-8">
          <button
            onClick={() => setIsExpanded(false)}
            className="absolute top-6 right-6 text-white text-3xl leading-none hover:text-gray-400"
            aria-label="Close"
          >
            ×
          </button>
          <iframe
            src="/resume.pdf"
            className="w-full max-w-3xl h-full rounded-lg border border-neutral-800"
            title="Resume"
          />
        </div>
      )}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProjectCard
          title="Options Pipeline"
          description="Real-time options data pipeline with Kafka and Greeks calculations"
          tags={["Python", "Kafka", "FastAPI"]}
          githubLink="https://github.com/theelvisalam/options-pipeline"
          liveLink="https://options-pipeline.vercel.app"
        />
      </div>
    </main>
  );
}
