import React from "react";
// import { Navbar } from "../components/Navbar";
// import { Footer } from "../components/Footer";

import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      {/* <Navbar /> */}
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                About Sunbeam School
              </h1>
              <p className="text-xl md:text-2xl opacity-90 text-balance">
                A Legacy of Excellence in Education Since Our Establishment in Sarnath
              </p>
            </div>
          </div>
        </section>

        {/* History & Overview */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6 text-primary text-balance">Our History</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Sunbeam School was established with a vision to provide world-class education that combines academic
                  excellence with holistic development. Located in the culturally rich city of Sarnath, our institution
                  has been serving the community for years.
                </p>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Our journey has been marked by consistent growth, innovation in teaching methodologies, and a
                  commitment to nurturing responsible global citizens. We believe education is not just about imparting
                  knowledge, but about building character and values.
                </p>
              </div>
              <div
              className="rounded-lg h-96 flex items-center justify-center text-white text-2xl font-bold bg-cover bg-center bg-no-repeat relative overflow-hidden"
                  style={{
                     backgroundImage: "url('/sarnath.jpg')",
                           }}
                                      >
               <div className="absolute inset-0 bg-gradient-to-br from-accent/70 to-accent/30"></div>
  
                           </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12 text-primary text-balance">Mission & Vision</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide quality education that develops critical thinking, creativity, and ethical values while
                  preparing students to excel in academics, sports, and arts. We aim to create an inclusive environment
                  where every student can discover their potential.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be recognized as a premier educational institution that empowers students to become responsible
                  citizens, innovative thinkers, and leaders who contribute positively to society and the world.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12 text-primary text-balance">Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center border border-black rounded-xl p-6">
               <div className="text-5xl mb-4">🎓</div>
                 <h3 className="text-xl font-bold mb-3 text-primary">Excellence</h3>
                 <p className="text-gray-600">Pursuit of highest standards in all we do</p>
                 </div>
              <div className="text-center border border-black rounded-xl p-6">
                <div className="text-5xl mb-4">🤝</div>
                <h3 className="text-xl font-bold mb-3 text-primary">Integrity</h3>
                <p className="text-gray-600">Honesty and moral principles in all actions</p>
              </div>
              <div className="text-center border border-black rounded-xl p-6">
                <div className="text-5xl mb-4">🌱</div>
                <h3 className="text-xl font-bold mb-3 text-primary">Growth</h3>
                <p className="text-gray-600">Continuous learning and personal development</p>
              </div>
              <div className="text-center border border-black rounded-xl p-6">
                <div className="text-5xl mb-4">🌍</div>
                <h3 className="text-xl font-bold mb-3 text-primary">Community</h3>
                <p className="text-gray-600">Building a supportive and inclusive society</p>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12 text-primary text-balance">Our Facilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Example Facility */}
              <div className="bg-white rounded-lg shadow-md p-8">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">State-of-the-Art Library</h3>
                <p className="text-gray-600">
                  Comprehensive collection of books, digital resources, and reading areas for student research and learning
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <div className="text-4xl mb-4">👩‍💻</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Smart Classrooms</h3>
                <p className="text-gray-600">
                  Digitally equipped classrooms with smart boards and multimedia learning tools.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <div className="text-4xl mb-4">🏋️‍♀️</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Sports & Recreation</h3>
                <p className="text-gray-600">
                 Facilities for indoor and outdoor sports promoting fitness and teamwork.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <div className="text-4xl mb-4">🏥</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Medical Wing</h3>
                <p className="text-gray-600">
                 On-campus health center with qualified medical staff for student wellness and care
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Art Studio</h3>
                <p className="text-gray-600">
                 Creative spaces for music, painting, and other performing arts with professional equipment
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <div className="text-4xl mb-4">🔬</div>
                <h3 className="text-2xl font-bold mb-3 text-primary">Modern Labs</h3>
                <p className="text-gray-600">
                 Well-equipped science and computer laboratories for hands-on learning and practical experiments
                </p>
              </div>
              {/* Add other facilities similarly */}
            </div>
          </div>

          
        </section>

        {/* Achievements */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12 text-primary text-balance">Our Achievements</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-lg p-8 text-center">
                <div className="text-4xl font-bold mb-2">95%</div>
                <p className="text-sm md:text-base">Pass Rate in Board Exams</p>
              </div>
              
              <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-lg p-8 text-center">
                <div className="text-4xl font-bold mb-2">500+</div>
                <p className="text-sm md:text-base">Student Strength</p>
              </div>
              <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-lg p-8 text-center">
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-sm md:text-base">Qualified Faculty</p>
              </div>
              <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-lg p-8 text-center">
                <div className="text-4xl font-bold mb-2">25+</div>
                <p className="text-sm md:text-base">Years of Excellence</p>
              </div>
              
              {/* Add other achievements similarly */}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6 text-balance">Join Our Community</h2>
            <p className="text-xl mb-8 opacity-90 text-balance">
              Experience the Sunbeam School difference and be part of a thriving educational community.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Contact Admissions Today
            </Link>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </>
  );
}
