import Image from "next/image";
import styles from "./page.module.css";
import Planet from "./planet";
export default function Home() {
  return (
    <div className="home">
      <Planet/>
      <div className="intro">
        <nav>
          <a><h1>logo</h1></a>
          <a>contact</a>
          <a>section1</a>
          <a>section1</a>
          <a>section1</a>
          <a>section1</a>
        </nav>
        <div className="content">
          <div>
            <h1>
              Protecting the environment today <br/>is the only way to secure a livable tomorrow.”
            </h1>
            <section className="disc">
              _______________Protecting the environment is essential for the well-being of our planet and future generations. When we take care of nature, we safeguard our health, our resources, and the balance that supports all life. Pollution, waste, and careless habits slowly damage the world we depend on, but simple actions—like saving water, reducing plastic, and respecting natural spaces—can create real change. Every person has a responsibility to act, because the future of the Earth depends on the choices we make today.
            </section>
          </div>
          <div></div>
        </div>
      </div>
    </div>
  );
}
