import Link from "next/link";
import Image from "next/image";

// Array of technologies and design tools I have learned
const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Angular",
  "WordPress",
  "Figma",
  "Git & GitHub",
  "Squarespace",
  "Adobe Creative Suite",
];

// About page introducing my background and career goals
export default function About() {
  return (
    <main className="section">

      <div className="page-heading">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h1 className="gradient-text">Behind the Web</h1>
        <p>Creativity, curiosity and a passion for learning.</p>
      </div>

      {/* Personal background */}
      <section className="about-content">

        <div className="about-profile">
          {/* Professional profile photograph */}
          <Image
            src="/images/kate.png"
            alt="Kate Redman, Web Designer and Developer"
            width={1086}
            height={1448}
            className="profile-image"
          />
          <h3>Kate Redman</h3>
          <p>Web Designer & Developer</p>
          <p>Wales 🏴󠁧󠁢󠁷󠁬󠁳󠁿 → Canada 🇨🇦</p>
        </div>

        <div className="about-text">
          <h2>My Story</h2>

          <p>
            Originally from Wales, I moved to Canada in 2005
            and now call Dundas, Ontario home.
          </p>

          <p>
            After spending years working in healthcare, I decided
            to explore my creative side by pursuing a diploma in
            Web and Mobile Development at triOS College.
          </p>

          <p>
            While studying, I launched Web_with_Kate, combining
            my passion for technology and design with a desire
            to help small businesses build their online presence.
          </p>

          <p>
            My goal is to continue developing my skills and
            create beautiful, functional and accessible websites
            that make a difference for my clients.
          </p>
        </div>

      </section>

      {/* Display skills dynamically using map */}
      <section className="skills-section">
        <h2>My Skills & Technologies</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Link to portfolio projects */}
      <div className="about-cta">
        <Link href="/projects" className="btn-primary">
          Explore My Work
        </Link>
      </div>

    </main>
  );
}