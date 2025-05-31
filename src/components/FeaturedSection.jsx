export default function FeaturedSection() {
  const featuredItems = [
    {
      id: 1,
      title: "Your One And Only Layer",
      bgColor: "bg-red-500",
      image: "/Shop_now.avif",  // public folder image
    },
    {
      id: 2,
      title: "Nike Killshot",
      bgColor: "bg-gray-300",
      image: "/KillShot.avif",  // added Killshot image
    },
    {
      id: 3,
      title: "Nike Sonic Fly",
      bgColor: "bg-black",
      image: "/Sonic_fly.avif",  // added Sonic Fly image
    },
  ];

  const latestItems = [
    {
      id: 1,
      title: "FLY VINI",
      subtitle: "Welcome aboard supersonic speed-up Nike Vini Jr. & Mercurial Night",
      bgColor: "bg-gradient-to-r from-blue-900 to-blue-700",
      buttonText: "Shop Mercurial",
    },
    {
      id: 2,
      title: "DYNAMIC MOTION",
      subtitle: "Experience the next level of performance",
      bgColor: "bg-gradient-to-r from-gray-800 to-gray-600",
      buttonText: "Explore Now",
    },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-2 tracking-tight">
            ELEVATE YOUR LOOK
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Go long or anything with old-school sneaker styles
          </p>
          <div className="w-16 h-0.5 bg-black mx-auto mt-4"></div>
        </div>

        {/* Featured Products */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold mb-6 text-black">Featured</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredItems.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div
                  className={`${item.bgColor} h-64 md:h-80 rounded-lg mb-4 relative overflow-hidden transition-transform duration-300 group-hover:scale-105`}
                >
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>

                  {/* Image or placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-32 h-40 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-32 h-40 bg-white bg-opacity-20 rounded-lg"></div>
                    )}
                  </div>

                  {/* Hover effect */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors">
                      Shop Now
                    </button>
                  </div>
                </div>
                <h4 className="font-semibold text-black group-hover:text-gray-600 transition-colors">
                  {item.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* The Latest Section */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold mb-6 text-black">The Latest</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {latestItems.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div
                  className={`${item.bgColor} h-80 md:h-96 rounded-lg relative overflow-hidden transition-transform duration-300 group-hover:scale-105`}
                >
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                    <h4 className="text-2xl md:text-3xl font-bold mb-2 tracking-wide">
                      {item.title}
                    </h4>
                    <p className="text-sm md:text-base mb-6 opacity-90 max-w-md">
                      {item.subtitle}
                    </p>
                    <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors w-fit">
                      {item.buttonText}
                    </button>
                  </div>

                  {/* Background pattern */}
                  <div className="absolute top-10 right-10 w-24 h-24 bg-white bg-opacity-10 rounded-full"></div>
                  <div className="absolute top-32 right-32 w-12 h-12 bg-white bg-opacity-10 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
            View All Featured
          </button>
        </div>
      </div>
    </section>
  );
}
