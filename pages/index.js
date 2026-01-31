import Image from "next/image";

export async function getServerSideProps() {
  return {
    props: {
      year: new Date().getFullYear(),
    },
  };
}

export default function Home({ year }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>
          Hi, Im <span>Maria</span>
        </h1>
        <p>Frontend Developer • Next.js • React</p>
        <p className="small">Portfolio {year}</p>
      </div>

      <Image
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
        width={400}
        height={400}
        alt="developer"
        className="hero-img"
      />
    </section>
  );
}
