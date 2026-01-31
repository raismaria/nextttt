import Image from "next/image";

export default function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>

      <div className="projects">
        <div className="card">
          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            width={300}
            height={200}
            alt="project"
          />
          <h3>Portfolio Website</h3>
          <p>Next.js, CSS, Responsive Design</p>
        </div>

        <div className="card">
          <Image
            src="https://images.unsplash.com/photo-1559027615-cd4628902d4a"
            width={300}
            height={200}
            alt="project"
          />
          <h3>E-commerce App</h3>
          <p>React, API, Stripe</p>
        </div>

        <div className="card">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            width={300}
            height={200}
            alt="project"
          />
          <h3>Dashboard</h3>
          <p>Charts, Authentication</p>
        </div>
      </div>
    </section>
  );
}
