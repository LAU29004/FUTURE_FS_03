export default function HeroSection() {
  return (
    <section className="relative w-full">
      <div className="flex flex-col md:flex-row h-[400px] md:h-[500px]">
        {/* Left Panel - Summer Ready */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600">
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-64 bg-black bg-opacity-10 rounded-full"></div>
          </div>
          <div className="absolute bottom-6 left-6 z-10">
            <span className="bg-black bg-opacity-70 text-white px-4 py-2 rounded text-sm font-medium tracking-wide">
              SUMMER READY
            </span>
          </div>
          <div className="absolute top-10 right-10 w-32 h-32 bg-white bg-opacity-10 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-16 h-16 bg-white bg-opacity-10 rounded-full"></div>
        </div>

        {/* Center Panel - Main Text */}
        <div className="flex-1 bg-gradient-to-br from-blue-300 via-purple-300 to-purple-400 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-white rounded-full"></div>
            <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-white rounded-full"></div>
          </div>
          <div className="text-center text-white z-10">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold italic leading-none mb-2 drop-shadow-lg">
              Summer
            </h1>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold italic leading-none drop-shadow-lg">
              ready
            </h2>
          </div>
        </div>

        {/* Right Panel - SS23 */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-orange-400 via-yellow-400 to-yellow-500">
          <div className="absolute inset-0 bg-black bg-opacity-10"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-64 bg-black bg-opacity-10 rounded-full"></div>
          </div>
          <div className="absolute bottom-6 right-6 z-10">
            <span className="bg-black bg-opacity-70 text-white px-4 py-2 rounded text-sm font-medium tracking-wide">
              SS23
            </span>
          </div>
          <div className="absolute top-16 left-10 w-20 h-20 bg-white bg-opacity-10 rounded-full"></div>
          <div className="absolute bottom-32 left-16 w-12 h-12 bg-white bg-opacity-10 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
