import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ShopByIcons() {
  const iconicShoes = [
    { id: 1, name: "VOMERO 18", image: "/shoe-1.avif" },
    { id: 2, name: "V2K", image: "/shoe-2.avif" },
    { id: 3, name: "PEGASUS 41", image: "/shoe-3.avif" },
  ];

  const dontMissItems = [
    {
      id: 1,
      title: "Luka 77 'Space Navigate'",
      buttonText: "Shop",
      image: "/luka77-space.avif",
    },
    {
      id: 2,
      title: "Air Jordan 1 'Ruby'",
      buttonText: "Shop",
      image: "/air-jordan-1-ruby.avif",
    }
  ];

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Shop by Icons */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-semibold text-black">Shop by Icons</h3>
            <div className="flex space-x-2">
              <button className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow">
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {iconicShoes.map((shoe) => (
              <div key={shoe.id} className="group cursor-pointer">
                <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow duration-300 mb-4">
                  <div className="aspect-square flex items-center justify-center mb-4">
                    <img
                      src={shoe.image}
                      alt={shoe.name}
                      className="w-40 h-32 object-contain transition-transform duration-300 transform group-hover:scale-105"
                    />
                  </div>
                </div>
                <h4 className="text-center font-bold text-black group-hover:text-gray-600 transition-colors">
                  {shoe.name}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Don't Miss Section */}
        <div>
          <h3 className="text-xl font-semibold mb-6 text-black">Don't Miss</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {dontMissItems.map((item) => (
              <div key={item.id} className="group cursor-pointer relative rounded-lg overflow-hidden h-80 md:h-96">
                {/* Background image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 transform group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white z-10">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 tracking-wide">
                    {item.title}
                  </h4>
                  <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors w-fit">
                    {item.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
