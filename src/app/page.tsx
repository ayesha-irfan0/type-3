import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <div className="relative w-full h-[75vh]">
        <Image
          src="/education-hero.jpg"
          alt="Students learning online"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Learn <span className="text-indigo-400">Anywhere</span>,  
            Grow <span className="text-yellow-300">Everywhere</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
            Access top-quality courses and resources designed  
            to help you achieve your goals — with Learnify.
          </p>
        </div>
      </div>

      {/* Info Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-indigo-600">
          Why Choose Learnify?
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          We provide flexible, affordable, and engaging online courses.  
          From coding to design, our platform is built to make  
          knowledge accessible to all learners worldwide.
        </p>
      </section>
    </main>
  );
};

export default Home;
