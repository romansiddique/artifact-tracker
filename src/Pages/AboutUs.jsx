import React from 'react';

const AboutUs = () => {
  return (
    <div className="min-h-screen px-6 py-12 bg-[#f9f5f1] text-gray-800">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6 text-[#5D4037]">About Us</h1>
        <p className="text-lg mb-4 leading-relaxed">
          Welcome to the <strong>Historical Artifacts Tracker</strong> — a platform dedicated to preserving and exploring our shared human history. This project allows users to discover, document, and interact with artifacts from different civilizations and cultures across time.
        </p>

        <p className="text-lg mb-4 leading-relaxed">
          Our mission is to bring historical awareness to people around the world by offering a collaborative platform where individuals can share ancient tools, writings, documents, and more. Whether you’re a historian, a student, or a curious mind — this platform is made for you.
        </p>

        <p className="text-lg mb-4 leading-relaxed">
          Key features include:
        </p>
        <ul className="list-disc list-inside text-lg mb-6">
          <li>Add and manage historical artifacts</li>
          <li>View detailed context and descriptions</li>
          <li>Like and save artifacts you find interesting</li>
          <li>Discover artifacts shared by others</li>
        </ul>

        <p className="text-lg mb-6 leading-relaxed">
          Created with ❤️ by <strong>Roman Siddique</strong>, a passionate web developer and history enthusiast, currently learning through Programming Hero.
        </p>

        <div className="text-center">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} Historical Artifacts Tracker. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
