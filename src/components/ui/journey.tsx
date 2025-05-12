import React from "react";

export default function Journey() {
  return (
    <div>
      <div className="bg-stone-50 min-h-screen">
        {/* Hero Section */}
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 z-10"></div>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          ></div>
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="text-center px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
                Our Story
              </h1>
              <p className="text-xl text-white max-w-2xl">
                Brewing happiness since 2012
              </p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-emerald-800 mb-6">
                The Perky Beans Journey
              </h2>
              <p className="text-gray-700 mb-4">
                Founded in 2012, Perky Beans began as a small dream nestled in
                the serene landscapes of Lakeside, Pokhara. Our founders,
                passionate about bringing specialty coffee culture to Nepal,
                embarked on a journey to create not just a café, but a community
                hub where people could gather, connect, and enjoy exceptional
                coffee.
              </p>
              <p className="text-gray-700 mb-4">
                What started as a cozy corner with a few tables has now evolved
                into one of Pokhara's beloved coffee destinations. Through the
                years, we've maintained our commitment to quality,
                sustainability, and the perfect cup of coffee.
              </p>
              <p className="text-gray-700">
                Today, Perky Beans continues to serve the local community and
                visitors from around the world, offering a taste of Nepal's
                finest beans in a setting that celebrates the beauty of
                Lakeside.
              </p>
            </div>
            <div className="md:w-1/2 h-80 md:h-96 relative rounded-lg overflow-hidden shadow-xl">
              <div className="w-full h-full bg-emerald-200 rounded-lg relative overflow-hidden">
                {/* Replace with actual image in production */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
