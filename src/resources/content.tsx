import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Arihant",
  lastName: "Dalai",
  name: `Arihant Dalai`,
  role: "Software Engineer | Cybersecurity Enthusiast",
  avatar: "/images/arihant.jpg",
  email: "arihantdalai05@gmail.com",
  location: "Asia/Kolkata", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Hindi", "Telugu", "Odia"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/once-ui-system",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/arihant-dalai/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/once_ui/",
    essential: false,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@once_ui",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Building bridges between design and code</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
    I'm Selene, a design engineer at <Text as="span" size="xl" weight="strong">ONCE UI</Text>, where I craft intuitive <br /> user experiences. After hours, I build my own projects.
</>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        As I pursue my Bachelor’s degree in Computer Science at ICFAI University,
        I am passionate about developing expertise in protecting digital infrastructures and defending
        against cyber threats. My academic journey has equipped me with a solid
        foundation in risk management, threat analysis, and network security.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Innova Solutions | Hyderabad, India",
        timeframe: "June 2025 - July 2025",
        role: "On-Site : Software Developer Internship",
        achievements: [
          <>
            Developed and maintained backend services using RESTful APIs.
          </>,
          <>
            Worked with MongoDB for database design, optimization, and data management.
          </>,
          <>
            Deployed and managed applications on Azure Virtual Machines.
          </>,
          <>
            Assisted in debugging, performance tuning, and improving application reliability.
          </>,
           <>
            Collaborated with senior developers in agile development cycles to deliver production-ready features.
          </>,
        ],
        certificate: {
          label: "Download Experience Certificate",
          file: "/documents/innova-solutions-experience-certificate.pdf",
        },
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/innova4.jpeg",
            alt: "Innova Solutions Internship",
            width: 16,
            height: 9,
          },

          {
            src: "/images/projects/project-01/innova1.jpeg",
            alt: "Innova Solutions Internship",
            width: 16,
            height: 9,
          },

          {
            src: "/images/projects/project-01/innova2.jpeg",
            alt: "Innova Solutions Internship",
            width: 16,
            height: 9,
          },

          {
            src: "/images/projects/project-01/innova3.jpeg",
            alt: "Innova Solutions Internship",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Maestrominds | Chennai, India",
        timeframe: "March 2025",
        role: "Remote : Software Developer Internship",
        achievements: [
          <>
            Contributed to web application development using modern web engineering practices.
          </>,

          <>
            Assisted in software design, architecture planning, and feature implementation.
          </>,

          <>
            Participated in requirement analysis and translated business needs into technical solutions.
          </>,

          <>
            Improved UI/UX functionality and optimized front-end performance.
          </>,

          <>
            Collaborated remotely with the development team using version control and project management tools.
          </>,
          
        ],
        certificate: {
          label: "Download Internship Certificate",
          file: "/documents/maestrominds-experience-certificate.pdf",
        },
        images: [],
      },

      {
        company: "Google Developers Group | IFHE - Hyderabad, India",
        timeframe: "November 2024- December 2025",
        role: "On-Site : Lead Member of Technical Staff",
        achievements: [
          <>
            Led technical initiatives and coordinated development activities within the community.
          </>,

          <>
            Organized and contributed to technical workshops, coding sessions, and knowledge-sharing events.
          </>,

          <>
            Mentored junior developers in modern development practices and Google technologies.
          </>,

          <>
            Collaborated with cross-functional teams to plan and execute community-driven tech projects.
          </>,

          <>
            Contributed to documentation and technical resources to improve member onboarding and engagement.
          </>,
          
        ],
        certificate: {
          label: "Download Joining Certificate",
          file: "/documents/GDG-experience-certificate.pdf",
        },
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Sanskriti International School",
        timeframe: "August 2021- May 2023",
        role: "Hyderabad, India",
        description: <>Studied MPC.</>,
      },
      {
        name: "ICFAI University",
        timeframe: "August 2023- May 2027",
        role: "Hyderabad, India",
        description: <>Studying B.Tech in Computer Science - AI.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Figma",
        description: (
          <>Able to prototype in Figma with Once UI with unnatural speed.</>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Next.js",
        description: (
          <>Building next gen apps with Next.js + Once UI + Supabase.</>
        ),
        tags: [
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
