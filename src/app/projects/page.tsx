import Image from "next/image";

// Define the structure of each portfolio project
type Project = {
  id: number;
  name: string;
  category: string;
  description: string;
  technology: string;
  image: string;
};

// Array containing my real client projects
const projects: Project[] = [
  {
    id: 1,
    name: "Reclaimed Harmony",
    category: "Painting & Home Restyling",
    description:
      "A welcoming business website showcasing painting, refinishing and home restyling services.",
    technology: "HTML & CSS",
    image: "/images/RH.png",
  },
  {
    id: 2,
    name: "Phenomenal Kids",
    category: "Children & Families",
    description:
      "A professional website designed to communicate educational services and provide helpful information to families.",
    technology: "WordPress & Divi",
    image: "/images/PK.png",
  },
  {
    id: 3,
    name: "Cottage Country Marine",
    category: "Marine Business",
    description:
      "A custom website designed to showcase marine sales and create an accessible online presence.",
    technology: "HTML & CSS",
    image: "/images/CCM.png",
  },
];

// Reusable project card receiving data through props
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card project-card">

      {/* Next.js Image component for website showcases */}
      <Image
        src={project.image}
        alt={`${project.name} website design showcase`}
        width={800}
        height={600}
        className="project-image"
      />

      <p className="eyebrow">{project.category}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <p className="technology">{project.technology}</p>

    </article>
  );
}

// Projects page displaying portfolio items
export default function Projects() {
  return (
    <main className="section">

      <div className="page-heading">
        <p className="eyebrow">MY PORTFOLIO</p>
        <h1 className="gradient-text">Selected Projects</h1>
        <p>
          A collection of real websites created for small businesses.
        </p>
      </div>

      {/* Loop through the array to display project cards */}
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

    </main>
  );
}