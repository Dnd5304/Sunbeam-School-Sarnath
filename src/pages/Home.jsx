import React from "react";
// import { Navbar } from "../components/Navbar";
// import { Footer } from "../components/Footer";

import { Link } from "react-router-dom"; // Replaces next/link

export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                Welcome to Sunbeam School
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90 text-balance">
                Excellence in Education • Holistic Development • Community Values
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link
                  to="/academics"
                  className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Explore Programs
                </Link>
                <Link
                  to="/contact"
                  className="bg-white/20 text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition border border-white/30"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12 text-balance">
              Why Choose Sunbeam School?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
                <div className="text-4xl mb-4">🎓</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">
                  Academic Excellence
                </h3>
                <p className="text-gray-600">
                  We provide comprehensive curriculum with modern teaching
                  methodologies to ensure students achieve their academic
                  potential.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">
                  Holistic Development
                </h3>
                <p className="text-gray-600">
                  Beyond academics, we focus on character building, sports,
                  arts, and extracurricular activities for all-round development.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
                <div className="text-4xl mb-4">👨‍🏫</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">
                  Experienced Faculty
                </h3>
                <p className="text-gray-600">
                  Our dedicated and qualified teachers use innovative teaching
                  methods to inspire and guide every student.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-balance">
                  About Sunbeam School
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Sunbeam School is a premier educational institution located in
                  the historic city of Sarnath. With a commitment to excellence
                  and innovation, we provide quality education that prepares
                  students for success.
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Our school believes in nurturing young minds through quality
                  education, moral values, and practical skills to create
                  responsible citizens of tomorrow.
                </p>
                <Link
                  to="/about"
                  className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Learn More
                </Link>
              </div>
              <div
  className="rounded-lg h-96 flex items-center justify-center text-white text-2xl font-bold bg-cover bg-center bg-no-repeat relative overflow-hidden"
  style={{
    backgroundImage: "url('sc.jpg')",
  }}
>
  <div className="absolute inset-0 bg-gradient-to-br from-accent/70 to-accent/30"></div>
 
</div>

            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6 text-balance">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl mb-8 opacity-90 text-balance">
              Get in touch with us to learn more about admissions and our
              programs.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Contact Admissions
            </Link>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </>
  );
}
