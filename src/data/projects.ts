import type { Project } from "@/types/Project";
import { projectScreens as pics } from "@/assets/projects";

const projects: Project[] = [
  {
    name: "Wishlist",
    description:
      "A simple wishlist app for friends and family during the holiday season",
    photo: pics.wishlist,
    link: "https://wishlist-dfl.vercel.app/",
    start: "2026",
    skills: [
      { label: "React" },
      { label: "Chakra UI" },
      { label: "Supabase" },
      { label: "Vite" },
      { label: "Vercel" },
    ],
  },
  {
    name: "Fuel Economy Tracker",
    description:
      "A personal project I created to help me keep track of my gas expenses and fuel economy figures over time",
    photo: pics.fueleconomy,
    link: "https://fuel-economy-tracker.vercel.app/",
    start: "2026",
    skills: [
      { label: "React" },
      { label: "Chakra UI" },
      { label: "Supabase" },
      { label: "Vite" },
      { label: "Vercel" },
    ],
  },
  {
    name: "Wordle Clone",
    description:
      "A clone of the popular Wordle game that I developed while learning React. Words are fetched from a random word API",
    photo: pics.wordle,
    link: "https://wordle-clone-dfl.vercel.app/",
    start: "2026",
    skills: [
      { label: "React" },
      { label: "Chakra UI" },
      { label: "REST API" },
      { label: "Vite" },
      { label: "Vercel" },
    ],
  },
  {
    name: "GameHub",
    description:
      "A web application that allows users to browse and search for video games using the RAWG Video Games Database API",
    photo: pics.gamehub,
    link: "https://game-hub-dfl.vercel.app/",
    start: "2026",
    skills: [
      { label: "React" },
      { label: "Chakra UI" },
      { label: "REST API" },
      { label: "Vite" },
      { label: "Vercel" },
    ],
  },
  {
    name: "My Portfolio",
    description: "My personal portfolio site",
    photo: pics.portfolio,
    skills: [
      { label: "React" },
      { label: "Chakra UI" },
      { label: "Vite" },
      { label: "Vercel" },
    ],
  },
  {
    name: "Caspio AI Style Helper",
    description:
      "An AI-powered tool that converts customer mockups into an application-wide Caspio XML styling object using LLM-powered prompt engineering and OpenAI API integration techniques",
    // photo:
    start: "2026",
    skills: [
      { label: "Open AI" },
      { label: "LLMs" },
      { label: "Caspio" },
      { label: "JavaScript" },
      { label: "PHP" },
      { label: "Bootstrap" },
    ],
  },
  {
    name: "JFM Professional Realty",
    description:
      "A listings showcase for a Manila-based realtor featuring properties for sale and for lease across the Metro",
    photo: pics.jfm,
    start: "Sept 2018",
    end: "Jun 2023",
    skills: [{ label: "Laravel" }, { label: "Vue" }, { label: "Tailwind CSS" }],
  },
  {
    name: "Fredley Group of Companies",
    description: "Worked on the website for FGC",
    photo: pics.fredleygroup,
    link: "https://fredley.imaginewaresolutions.com/",
    start: "2019",
    end: "2022",
    skills: [
      {
        label: "Laravel",
      },
      {
        label: "Tailwind CSS",
      },
      {
        label: "Vue.js",
      },
    ],
  },
  {
    name: "Flappy Samee",
    description:
      "A simple Flappy Bird clone built on an HTML Canvas with vanilla JS. Assets were designed by me",
    photo: pics.flappy,
    skills: [
      { label: "HTML" },
      { label: "CSS" },
      { label: "JavaScript" },
      { label: "Canva" },
    ],
  },
];

export default projects;
