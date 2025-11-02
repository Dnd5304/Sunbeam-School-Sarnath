import React from "react";
// import { Navbar } from "../components/Navbar";
// import { Footer } from "../components/Footer";

const staffMembers = [
  {
    id: 1,
    name: "Dr. Deepak Madhok",
    position: "Chairman",
    image: "/Deepak Madhok.jpg",
    description: "Visionary leader with 25+ years in education",
  },
  {
    id: 2,
    name: "Mrs.",
    position: "Principal",
    image: "/professional-woman-principal.jpg",
    description: "Dedicated to academic excellence and student growth",
  },
  {
    id: 3,
    name: "Mrs.Arti",
    position: "Vice Principal - Academics",
    image: "/professional-man-vice-principal.jpg",
    description: "Expert in curriculum development and pedagogy",
  },
  {
    id: 4,
    name: "Ms. Divya Patel",
    position: "Vice Principal - Administration",
    image: "/professional-woman-administrator.jpg",
    description: "Ensures smooth operational efficiency",
  },
  {
    id: 5,
    name: "Dr. Vikram Gupta",
    position: "Head - Science Department",
    image: "/professional-man-teacher-science.jpg",
    description: "Pioneer in STEM education and research",
  },
  {
    id: 6,
    name: "Ms. Ananya Verma",
    position: "Head - English Department",
    image: "/professional-woman-teacher-english.jpg",
    description: "Passionate about literature and language skills",
  },
  {
    id: 7,
    name: "Mr. Rohan Mehta",
    position: "Head - Mathematics Department",
    image: "/professional-man-teacher-math.jpg",
    description: "Innovative approaches to mathematical learning",
  },
  {
    id: 8,
    name: "Mrs. Shreya Singh",
    position: "Head - Sports Department",
    image: "/professional-woman-sports-coach.jpg",
    description: "Develops champions through discipline and training",
  },
];

export default function Staff() {
  return (
    <>
      {/* <Navbar /> */}
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-accent py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Dedicated Team
            </h1>
            <p className="text-lg text-white/90">
              Meet the experienced educators and administrators leading Sunbaem School
            </p>
          </div>
        </section>

        {/* Staff Grid */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {staffMembers.map((staff) => (
                <div
                  key={staff.id}
                  className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  {/* Photo */}
                  <div className="relative h-64 overflow-hidden border-4 border-primary">
                    <img
                      src={staff.image}
                      alt={staff.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {staff.name}
                    </h3>
                    <p className="text-primary font-semibold mb-3">
                      {staff.position}
                    </p>
                    <p className="text-sm text-gray-600">{staff.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">{staffMembers.length}</div>
                <p className="text-lg opacity-90">Senior Staff Members</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">150+</div>
                <p className="text-lg opacity-90">Total Faculty</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">25+</div>
                <p className="text-lg opacity-90">Years Avg. Experience</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">100%</div>
                <p className="text-lg opacity-90">Qualified Teachers</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
    </>
  );
}
