import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function TrendingNow() {
  const trendingShoes = [
    {
      id: 1,
      name: "Nike Pegasus 41 'Black/Anthracite'",
      subtitle: "Men's Road Running Shoe",
      price: "MRP : ₹ 10,795.00",
      bgColor: "bg-gray-100",
      shoeColor: "black",
      image: "/pegasus41-black.avif",
    },
    {
      id: 2,
      name: "Nike Air Max Plus SE",
      subtitle: "Big Kids' Basketball Shoes",
      price: "MRP : ₹ 8,295.00",
      bgColor: "bg-gray-50",
      shoeColor: "white",
      image: "/pegasus41-black.avif",
    },
    {
      id: 3,
      name: "Nike Victory",
      subtitle: "Big Kids' Track Spikes/Basketball Shoes",
      price: "MRP : ₹ 7,295.00",
      bgColor: "bg-gray-100",
      shoeColor: "white",
      image: "/pegasus41-black.avif",
    }
  ];

  const sportCategories = [
    {
      id: 1,
      name: "Running",
      bgImage: "/running.jpeg",
      textColor: "text-white",
    },
    {
      id: 2,
      name: "Football",
      bgImage: "/football.jpeg",
      textColor: "text-white"
    },
    {
      id: 3,
      name: "Basketball",
      bgImage: "/basketball.jpeg",
      textColor: "text-white"
    }
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Trending Now */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold text-black">Trending Now</h3>
            <div className="flex space-x-2">
              <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingShoes.map((shoe) => (
              <div key={shoe.id} className="group cursor-pointer">
                <div className={`${shoe.bgColor} rounded-lg p-6 mb-4 transition-transform duration-300 group-hover:scale-105`}>
                  <div className="aspect-square flex items-center justify-center">
                    <div className="w-48 h-32 rounded-lg relative overflow-hidden bg-gray-200 flex items-center justify-center">
                      {shoe.image ? (
                        <img
                          src={shoe.image}
                          alt={shoe.name}
                          className="object-contain w-full h-full"
                        />
                      ) : (
                        <>
                          <div className={`w-full h-full ${shoe.shoeColor === 'white' ? 'bg-gray-200' : 'bg-gray-800'} flex items-center justify-center`}>
                            <svg className={`w-12 h-5 ${shoe.shoeColor === 'white' ? 'text-gray-400' : 'text-white'}`} viewBox="0 0 78 32" fill="currentColor">
                              <path d="M78.02 21.49c0 1.46-1.2 2.64-2.68 2.64s-2.68-1.18-2.68-2.64c0-1.46 1.2-2.64 2.68-2.64s2.68 1.18 2.68 2.64zM16.99 31.97L0 18.64h8.06l8.37 6.9 34.67-23.96h8.06L16.99 31.97z" />
                            </svg>
                          </div>
                          <div className="absolute top-2 right-2 w-3 h-3 bg-white bg-opacity-30 rounded-full"></div>
                          <div className="absolute bottom-2 left-2 w-2 h-2 bg-white bg-opacity-20 rounded-full"></div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="font-semibold text-black group-hover:text-gray-600 transition-colors text-sm">
                    {shoe.name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {shoe.subtitle}
                  </p>
                  <p className="font-medium text-black text-sm">
                    {shoe.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shop By Sport */}
        <div>
          <h3 className="text-xl font-semibold mb-6 text-black">Shop By Sport</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sportCategories.map((sport) => (
              <div key={sport.id} className="group cursor-pointer">
                <div
                  className="h-64 md:h-80 rounded-lg relative overflow-hidden transition-transform duration-300 group-hover:scale-105 bg-cover bg-center"
                  style={{ backgroundImage: `url(${sport.bgImage})` }}
                >
                  <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-all duration-300"></div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <h4 className={`text-xl md:text-2xl font-bold ${sport.textColor} mb-2`}>
                        {sport.name}
                      </h4>
                      <div className="w-12 h-0.5 bg-white mx-auto"></div>
                    </div>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors mt-24">
                      Shop {sport.name}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
