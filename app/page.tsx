import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <main
        className="flex flex-col items-center justify-center w-full bg-black/5 border-y border-gray/20"
      >
        <About />
      </main>
    </>
  )
}