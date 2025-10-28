import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 py-6 text-center text-gray-400 mt-10">
      <p>© {new Date().getFullYear()} Mental Wellness. All rights reserved.</p>
    </footer>
  );
}
