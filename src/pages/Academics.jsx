import React from "react";
// import { Navbar } from "../components/Navbar";
// import { Footer } from "../components/Footer";


export default function Academics() {
  return (
    <>
      {/* <Navbar /> */}
      <main>
        {/* Header */}
        <section className="bg-primary text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold">Academics & Programs</h1>
            <p className="text-lg opacity-90 mt-4">Comprehensive Education for All Ages</p>
          </div>
        </section>

        {/* Programs Overview */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">Our Academic Programs</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Primary Wing",
                  grades: "Grades 1-5",
                  desc: "Foundation years with focus on basic literacy, numeracy, and social skills.",
                },
                {
                  name: "Secondary Wing",
                  grades: "Grades 6-8",
                  desc: "Building critical thinking and subject expertise with diverse course offerings.",
                },
                {
                  name: "Senior Wing",
                  grades: "Grades 9-12",
                  desc: "Advanced curriculum preparing students for board examinations and higher education.",
                },
              ].map((program, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-lg shadow-lg p-8 hover:shadow-xl transition border border-gray-100"
                >
                  <h3 className="text-2xl font-bold text-primary mb-2">{program.name}</h3>
                  <p className="text-blue-500 font-semibold mb-4">{program.grades}</p>
                  <p className="text-gray-600 leading-relaxed">{program.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subjects & Courses */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">Core Subjects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "Mathematics",
                "English",
                "Science",
                "Social Studies",
                "Hindi",
                "Computer Science",
                "Physical Education",
                "Arts & Music",
              ].map((subject, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition text-center border-t-4 border-primary"
                >
                  <p className="font-semibold text-lg text-blue-700">{subject}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Teaching Methodology */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">Our Teaching Approach</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">📚 Student-Centric Learning</h3>
                  <p className="text-gray-600">
                    Personalized attention and adaptive teaching methods catering to individual learning styles.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">🔬 Hands-On Experiences</h3>
                  <p className="text-gray-600">
                    Practical labs, experiments, and field trips for experiential learning across all subjects.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">💻 Digital Integration</h3>
                  <p className="text-gray-600">
                    Technology-enabled classrooms with smart boards, digital resources, and coding initiatives.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">🎯 Holistic Assessment</h3>
                  <p className="text-gray-600">
                    Regular evaluations combining continuous assessment, projects, and board examinations.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">🌍 Global Perspective</h3>
                  <p className="text-gray-600">
                    International curriculum elements and cultural exchange programs for global awareness.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">🤝 Collaborative Learning</h3>
                  <p className="text-gray-600">
                    Group projects and teamwork activities developing communication and leadership skills.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Extracurricular Activities */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">Beyond Academics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "⚽ Sports", items: ["Cricket", "Football", "Badminton", "Athletics"] },
                { title: "🎨 Arts & Culture", items: ["Dance", "Music", "Drama", "Painting"] },
                { title: "🔭 STEM & Innovation", items: ["Robotics", "Coding", "Science Club", "Math Olympiad"] },
              ].map((category, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md p-8">
                  <h3 className="text-2xl font-bold text-blue-700 mb-6">{category.title}</h3>
                  <ul className="space-y-3">
                    {category.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-primary text-white py-16 md:py-24 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-6">Interested in Our Programs?</h2>
            <p className="text-xl mb-8 opacity-90">
              Reach out to us to learn more about admissions and curriculum details.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </>
  );
}
