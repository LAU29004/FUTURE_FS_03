import { Search, Heart, ShoppingBag } from 'lucide-react';

export default function Navbar() {
    return (
        <header className="bg-white shadow-sm">
            {/* Top Bar */}
            <div className="bg-gray-100 px-4 py-2">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    {/* Top Navigation Links */}
                    <div className="flex items-center space-x-4 text-sm text-gray-700">
                        <a href="#" className="hover:text-black transition-colors">Find a Store</a>
                        <span className="text-gray-400">|</span>
                        <a href="#" className="hover:text-black transition-colors">Help</a>
                        <span className="text-gray-400">|</span>
                        <a href="#" className="hover:text-black transition-colors">Join Us</a>
                        <span className="text-gray-400">|</span>
                        <a href="#" className="hover:text-black transition-colors">Sign In</a>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="px-4 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Removed Logo Here */}
                    <div className="flex items-center text-black">
                        {/* Empty div to keep space or you can remove this entire div */}
                    </div>

                    {/* Main Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#" className="text-black font-medium hover:text-gray-600 border-b-2 border-black pb-1 transition-colors">
                            New & Featured
                        </a>
                        <a href="#" className="text-black font-medium hover:text-gray-600 border-b-2 border-transparent hover:border-black pb-1 transition-colors">
                            Men
                        </a>
                        <a href="#" className="text-black font-medium hover:text-gray-600 border-b-2 border-transparent hover:border-black pb-1 transition-colors">
                            Women
                        </a>
                        <a href="#" className="text-black font-medium hover:text-gray-600 border-b-2 border-transparent hover:border-black pb-1 transition-colors">
                            Kids
                        </a>
                        <a href="#" className="text-black font-medium hover:text-gray-600 border-b-2 border-transparent hover:border-black pb-1 transition-colors">
                            Sale
                        </a>
                        <a href="#" className="text-black font-medium hover:text-gray-600 border-b-2 border-transparent hover:border-black pb-1 transition-colors">
                            SNKRS
                        </a>
                    </nav>

                    {/* Right Side - Search and Icons */}
                    <div className="flex items-center space-x-4">
                        {/* Search Bar */}
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search"
                                className="pl-10 pr-4 py-2 bg-gray-100 rounded-full w-48 focus:outline-none focus:ring-2 focus:ring-black focus:bg-white transition-all"
                            />
                        </div>

                        {/* Icons */}
                        <Heart className="w-6 h-6 text-black hover:text-gray-600 cursor-pointer transition-colors" />
                        <ShoppingBag className="w-6 h-6 text-black hover:text-gray-600 cursor-pointer transition-colors" />
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden px-4 pb-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-black focus:bg-white transition-all"
                    />
                </div>
            </div>

            {/* Promo Banner */}
            <div className="bg-gray-100 py-3 text-center">
                <p className="text-black font-medium text-sm md:text-base">New Styles On Sale: Up To 40% Off</p>
                <a href="#" className="text-xs md:text-sm underline hover:no-underline transition-all">
                    Shop All Our New Markdowns
                </a>
            </div>
        </header>
    );
}
