import { useEffect } from "react";
import photo1 from "../../assets/images/interior1.jpg";
import photo2 from "../../assets/images/team.jpg";
import photo3 from "../../assets/images/interior2.jpg";

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-[#F6F5F2] min-h-screen pt-10 pb-5 px-4 sm:px-6 lg:px-8 font-lora text-[#4A4A4A]">
      <div className="max-w-6xl mx-auto">
        <section className="text-center mb-8">
          <h2 className="text-5xl sm:text-4xl font-semibold mb-4">About Us</h2>
          <p className="text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto">
            Welcome to <span className="font-bold text-[#B0654D]">Vohnyk</span>{" "}
            – your cozy corner for home comfort. We're passionate about bringing
            warmth, style, and tranquility into every home through carefully
            curated products.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-10 items-center mb-20">
          <div>
            <p className="text-lg leading-relaxed mb-4">
              From <span className="text-[#B0654D]">natural aromas</span> to
              soft
              <span className="text-[#B0654D]"> textiles</span>, from
              handcrafted
              <span className="text-[#B0654D]"> ceramics</span> to cozy
              <span className="text-[#B0654D]"> lighting</span> – we believe
              that even small details can turn a space into a sanctuary.
            </p>
            <p className="text-lg leading-relaxed">
              We value sustainability, aesthetics, and quality. Every item you
              find here is handpicked with care and love for homes like yours.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md h-72 bg-gray-200 flex items-center justify-center">
            <img src={photo1} alt="" className="object-cover w-full h-full" />
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-10 items-center mb-20">
          <div className="rounded-2xl overflow-hidden shadow-md h-72 bg-gray-200 flex items-center justify-center order-2 md:order-1">
            <img src={photo2} alt="" className="object-cover w-full h-full" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-lg leading-relaxed">
              To inspire moments of calm, creativity, and connection through
              meaningful home products.
            </p>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-lg p-8 text-center">
          <h2 className="text-3xl font-semibold mb-4">Contact</h2>
          <p className="text-lg leading-relaxed mb-6">
            Have a question or want to collaborate? Reach out via the{" "}
            <a
              href="/contact"
              className="text-[#8CA193] underline hover:text-[#B0654D] transition-colors"
            >
              contact page
            </a>
            .
          </p>
          <div className="rounded-xl overflow-hidden shadow-md h-52 bg-gray-200 flex items-center justify-center">
            <img src={photo3} alt="" className="object-cover w-full h-full" />
          </div>
        </section>
      </div>
    </main>
  );
}
