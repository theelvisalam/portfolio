"use client";
import Image from "next/image";

export default function Home() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  }
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 px-6 py-24 text-white">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Elvis Alam
        </h1>
        <p className="mt-3 text-lg text-gray-400">
          Software Engineer
        </p>
        <p className="mt-3 text-lg text-gray-400">
          Real-time systems background, building toward fintech & trading infrastructure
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
          onClick={() => copyToClipboard("alamelvism@gmail.com")}
          className="text-gray-400 hover:text-white underline underline-offset-4"
        >
          alamelvism [at] gmail [dot] com
        </button>
        <button
          onClick={() => copyToClipboard("8326908231")}
          className="text-gray-400 hover:text-white underline underline-offset-4"
        >
          (832)-690-8231
        </button>
      </div>
    </main>
  );
}
