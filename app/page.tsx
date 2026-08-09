import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import Wins from "@/components/Wins";
import Plans from "@/components/Plans";
import Contact from "@/components/Contact";
import MyStory from "@/components/MyStory";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Philosophy />
      <Wins />
      <Plans />
      <Contact />
      <MyStory />
      <Footer />
    </main>
  );
}
