"use client";
import React from "react";
import { TracingBeam } from "@/componets/ui/tracing-beam";

function Page() {
  return (
    <div className="min-h-screen bg-black py-12 pt-36">
      <h1 className="text-lg md:text-7xl text-center font-sans font-bold mb-8 text-white mt-4">
        Projects & Intern Experience
      </h1>
      <TracingBeam className="px-6">
        <div className="max-w-2xl mx-auto antialiased pt-4 relative">
          {dummyContent.map((item, index) => (
            <div key={`content-${index}`} className="mb-10">
              <p className="text-xl mb-4 text-teal-600 font-semibold tracking-wide uppercase">
                {item.title}
              </p>
              <div className="text-sm prose prose-sm dark:prose-invert">
                {item.description}
              </div>
              <div className="flex flex-row flex-wrap">
                {item.tech &&
                  item.tech.map((t, i) => (
                    <h2
                      key={i}
                      className="m-2 bg-black text-white rounded-full text-sm w-fit px-4 py-1 mb-4 border border-gray-700"
                    >
                      {t}
                    </h2>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </TracingBeam>
    </div>
  );
}

export default Page;

const dummyContent = [
  {
    title: "Cp Cheats – AI-Based Coding Prep Platform",
    description: (
      <>
        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          1. Project Overview:
        </p>
        <p>
          “Cp Cheats” is an AI-powered coding platform featuring 40+ algorithm templates and real-time execution
          in 4+ programming languages. It helps students practice competitive programming efficiently.
        </p>

        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          2. Key Features:
        </p>
        <ul>
          <li>• AI-integrated code editor with mock interview tools.</li>
          <li>• Live video integration using Gemini AI and Peer.js.</li>
          <li>• Dynamic dashboard for code templates and progress tracking.</li>
        </ul>
        <div className="flex flex-col mt-2 space-y-1">
          <a
            href="https://www.cpcheats.in/"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            View Project
          </a>
          <a
            href="https://github.com/pawankumarlimba/code-editor1"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            GitHub
          </a>
        </div>
      </>
    ),
    tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
  },
  {
    title: "Consulting Club Website – NIT Agartala",
    description: (
      <>
        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          1. Overview:
        </p>
        <p>
          A full-stack event management platform built for a consulting camp at NIT Agartala, enabling participant
          registration and tracking for 500+ students.
        </p>

        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          2. Core Features:
        </p>
        <ul>
          <li>• Automated registration validation and email notifications using Nodemailer.</li>
          <li>• Secure login/logout functionality with personalized dashboards.</li>
          <li>• Smooth participant management and engagement tracking.</li>
        </ul>
        <div className="flex flex-col mt-2 space-y-1">
          <a
            href="https://consultingclubnita.in/"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            View Project
          </a>
          <a
            href="#"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            GitHub
          </a>
        </div>
      </>
    ),
    tech: ["Next.js", "Node.js", "Nodemailer", "MongoDB"],
  },
  {
    title: "Freelance Project – Satyarama Group",
    description: (
      <>
        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          1. Overview:
        </p>
        <p>
          Developed a responsive business website for Satyarama Group, focusing on clean design and fast performance.
          Achieved a high Lighthouse score and improved SEO visibility.
        </p>

        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          2. Achievements:
        </p>
        <ul>
          <li>• 85+ Lighthouse performance score.</li>
          <li>• SEO optimization using meta tags and structured data.</li>
          <li>• Deployed on Vercel with modern UI and reusable components.</li>
        </ul>

        <div className="flex flex-col mt-2 space-y-1">
          <a
            href="https://satyaramagroup.com/"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            View Project
          </a>
          <a
            href="https://github.com/pawankumarlimba/sumit_project"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            GitHub
          </a>
        </div>
      </>
    ),
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
  },
  {
    title: "Intern Experience – Bulk Global Tech (Full Stack Developer Intern)",
    description: (
      <>
        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          1. Duration:
        </p>
        <p>Dec 2024 – Jan 2025</p>

        <p className="text-base text-teal-600 font-semibold tracking-wide uppercase">
          2. Responsibilities:
        </p>
        <ul>
          <li>• Built the frontend of the company website using Next.js and TypeScript.</li>
          <li>• Collaborated on GitHub and optimized performance using SSR.</li>
          <li>• Designed modular, responsive pages improving UI/UX and site performance.</li>
        </ul>


        <div className="flex flex-col mt-2 space-y-1">
          <a
            href="#"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            View Project
          </a>
          <a
            href="#"
            target="_blank"
            className="text-teal-600 font-semibold tracking-wide uppercase"
          >
            GitHub
          </a>
        </div>
      </>
    ),
    tech: ["Next.js", "TypeScript", "React.js", "GitHub"],
  },
];
