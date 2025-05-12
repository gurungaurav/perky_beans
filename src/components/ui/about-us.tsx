import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./button";

export default function AboutUs() {
  return (
    <div className=" min-h-screen">
      {/* Values Section */}
      <section className="py-16 px-4 bg-emerald-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-emerald-800 mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-emerald-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">
                Quality
              </h3>
              <p className="text-gray-600">
                We source the finest beans and ingredients, ensuring every cup
                and plate that leaves our kitchen exceeds expectations.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-emerald-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">
                Sustainability
              </h3>
              <p className="text-gray-600">
                From farm to cup, we're committed to environmentally responsible
                practices and supporting local producers.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-emerald-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-3">
                Community
              </h3>
              <p className="text-gray-600">
                We believe in creating spaces where people connect, share
                stories, and build relationships over great coffee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-emerald-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-emerald-800 mb-6">
            Experience Perky Beans
          </h2>
          <p className="text-gray-700 mb-8">
            Whether you're a coffee enthusiast, a digital nomad seeking a
            workspace, or a traveler looking to relax, we invite you to
            experience the warm atmosphere and exceptional offerings at Perky
            Beans.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="">View Our Menu</Button>
            <Button className="bg-white text-green-800 border border-green-800 hover:bg-green-50 ">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
