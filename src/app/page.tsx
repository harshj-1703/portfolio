import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
// import GitHubNetwork from "@/components/GitHubNetwork";
import Patents from "@/components/Patents";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";
import Welcome from "@/components/Welcome";

export default function Home() {
  return (
    <div id="home">
      <Welcome />

      <About />

      <Experience />

      <Technologies />

      <Projects />

      <Achievements />

      <Patents />

      {/* GitHub Network hidden for now - it slows page load (GitHub API + avatar fetches).
      <GitHubNetwork /> */}

      <Footer />
    </div>
  );
}
