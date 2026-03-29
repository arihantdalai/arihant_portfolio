import { About, Blog, Home, Newsletter, Person, Social, Work } from "@/types";
import { Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Arihant",
  lastName: "Dalai",
  name: `Arihant Dalai`,
  role: "Cybersecurity Enthusiast | Software Developer",
  avatar: "/images/arihant.jpg",
  email: "arihantdalai7@gmail.com",
  location: "Asia/Kolkata", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Hindi", "Telugu", "Odia"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/arihantdalai",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/arihant-dalai/",
    essential: true,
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
  title: "Arihant Dalai | Portfolio",
  description: "Official website of Arihant Dalai - developer and tech enthusiast.",
  headline: <>Arihant Dalai</>,
  subline: (
    <>
      I am a Tech enthusiast, and Computer Science student at{" "}
      <Text as="span" size="xl" weight="strong">
        ICFAI University
      </Text>
      , with a strong focus on cybersecurity and software development. <br />I build
      practical, real-world projects in threat detection, secure systems, and full-stack
      engineering to solve meaningful problems.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About - ${person.name}`,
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
    link: "/documents/Arihant-Resume.pdf",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        As I pursue my Bachelor&apos;s degree in Computer Science at ICFAI University,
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
          label: "View Experience Certificate",
          file: "/documents/innova-solutions-experience-certificate.pdf",
        },
        images: [],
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
          label: "View Internship Certificate",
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
          label: "View Joining Certificate",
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
  certifications: {
    display: true, // set to false to hide this section
    title: "Certifications",
    items: [
      {
        name: "Google Cybersecurity Specialization",
        issuer: "Google via Coursera",
        timeframe: "June 2024",
        achievements: [
          <>Completed comprehensive training in cybersecurity fundamentals and security operations.</>,
          <>Gained hands-on experience with Security Information and Event Management (SIEM) tools.</>,
          <>Developed strong understanding of computer networking concepts and protocols.</>,
          <>Performed threat analysis and identified potential security vulnerabilities.</>,
          <>Learned asset classification and risk management best practices.</>,
        ],
        label: "View Certificate",
        file: "/documents/google-cybersecurity-specialization-certificate.pdf",
        credentialLabel: "Show Credential",
        credentialLink: "https://www.coursera.org/account/accomplishments/specialization/QCY6YHZYMCJK",
      },
      {
        name: "Data Processing and Visualisation",
        issuer: "Sector Skill Council Nasscom",
        timeframe: "April 2024",
        achievements: [
          <>Completed certification in Big Data Analytics and data processing techniques.</>,
          <>Gained practical knowledge in data cleaning, transformation, and visualization.</>,
          <>Worked with datasets to extract insights and generate meaningful reports.</>,
          <>Developed understanding of big data concepts and analytics workflows.</>,
        ],
        label: "View Certificate",
        file: "/documents/sector-skill-council-nasscom-certificate.pdf",
        credentialLabel: "Show Credential",
        credentialLink: "https://fsp-assessment-certificates.s3.ap-southeast-1.amazonaws.com/%27/s3/buckets/fsp-assessment-certificates%27/Arihant%2BDalai_6v7z3zoum8.pdf.pdf",
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Network Security and Protocols",
        description: (
          <>Completed the Network Security and Protocols course as part of the Google Cybersecurity Specialization, gaining foundational knowledge in securing networks, encryption methods, and core security protocols.</>
        ),
        tags: [
          {
            name: "Google Cybersecurity Specialization",
            icon: "google",
          },
        ],
      },
      
      {
        title: "Security Information and Event Management (SIEM) and Intrusion Detection Systems (IDS) Tools",
        description: (
          <>Completed training in SIEM tools and Intrusion Detection Systems (IDS) through the Google Cybersecurity Specialization, gaining hands-on experience in monitoring, detecting, and responding to cybersecurity threats in real time.</>
        ),
        tags: [
          {
            name: "Google Cybersecurity Specialization",
            icon: "google",
          },
        ],
      },

      {
        title: "Next.js",
        description: (
          <>Built a fully responsive Portfolio using Once UI, implementing reusable components, optimized layouts, and modern UI/UX principles to create a visually engaging web experience.</>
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
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Posts",
  title: "Posts",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects - ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /work route
};

export { person, social, newsletter, home, about, blog, work };
