"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import Link from "next/link";

const musicschoolcontent = [
  {
    title: 'Project 1: Cp Cheats – AI-Based Coding Prep Platform',
    description:
      '"Cp Cheats" is an AI-integrated coding platform featuring 40+ algorithm templates and real-time execution in 4+ languages. It attracts 5,000+ visits and 50+ monthly users. The platform includes a dynamic dashboard with mock interview tools, an AI code editor, and live video integration using Gemini AI and Peer.js. Built with Next.js, TypeScript, and MongoDB, it provides seamless real-time coding experiences.',
    link: 'https://www.cpcheats.in/'
  },
  {
    title: 'Project 2: Consulting Club Website – NIT Agartala',
    description:
      'A full-stack event management platform built for a consulting camp, enabling participant registration and tracking for 500+ students. Integrated automated validation and email notifications using Next.js, Node.js, and Nodemailer. Implemented secure login/logout and personalized student dashboards to streamline participation management and engagement.',
    link: 'https://consultingclubnita.in/'
  },
  {
    title: 'Project 3: Freelance Website – Satyarama Group',
    description:
      'Developed a responsive business website using Next.js and Tailwind CSS, achieving an 85+ Lighthouse performance score. Enhanced SEO visibility with optimized meta tags and delivered a production-ready site with custom layouts, reusable components, and modern UI aesthetics.',
    link: 'https://satyaramagroup.com/'
  },
  {
    title: 'Intern Experience: Bulk Global Tech',
    description:
      'Worked as a Full Stack Developer Intern, developing the frontend of the official company website using Next.js and TypeScript. Collaborated via GitHub and optimized performance using Server-Side Rendering (SSR). Built responsive, modular pages and enhanced communication workflows to deliver an improved user experience and seamless design.',
    link: 'https://github.com/pawankumarlimba/sumit_project'
  }
];


function Whychooseus() {
 
    return (
        <div >
          <Link href={"/project"}>
          <StickyScroll  content={musicschoolcontent.map(webinar=>({
        title:webinar.title,
        description:webinar.description,
        link:webinar.link
       }))} /></Link>
        </div>
  )
}

export default Whychooseus