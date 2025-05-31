export default function NavigationMenu() {
  const menuSections = [
    {
      title: "Featured",
      links: [
        "New & Upcoming Drops",
        "New Arrivals", 
        "Bestsellers",
        "SNKRS Launch Calendar",
        "Customise with Nike By You",
        "Jordan"
      ]
    },
    {
      title: "Trending",
      links: [
        "Summer Essentials",
        "Air Max Dn8",
        "What's Trending",
        "Nike 24.7",
        "Colours of the Season: Pastel",
        "Retro Running",
        "Running Shoe Finder"
      ]
    },
    {
      title: "Shop Icons",
      links: [
        "Lifestyle",
        "Air Force 1",
        "Air Jordan 1",
        "Air Max",
        "Dunk",
        "Cortez",
        "Blazer",
        "Pegasus",
        "Vomero"
      ]
    },
    {
      title: "Shop By Sport",
      links: [
        "Running",
        "Basketball",
        "Football",
        "Golf",
        "Tennis",
        "Gym and Training",
        "Yoga",
        "Skateboarding"
      ]
    }
  ];

  return (
    <div className="bg-white border-t border-gray-200 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h3 className="font-semibold text-black text-lg">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      className="text-gray-600 hover:text-black transition-colors duration-200 text-sm block py-1"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}