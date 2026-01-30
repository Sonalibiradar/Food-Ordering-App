"use client";
import { useQuery, gql } from "@apollo/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, MapPin } from "lucide-react";

const GET_RESTAURANTS = gql`
  query GetRestaurants {
    restaurants {
      id
      name
      country
      image
      menuItems {
        id
        name
        price
        image
      }
    }
  }
`;

export default function RestaurantsPage() {
    const router = useRouter();
    const { loading, error, data } = useQuery(GET_RESTAURANTS);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) router.push("/");
        const u = localStorage.getItem("user");
        if (u) setUser(JSON.parse(u));
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/");
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center text-xl font-medium text-indigo-600 animate-pulse">Loading delicious options...</div>;
    if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">Error: {error.message}</div>;

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800">
            {/* Header */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center">
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Foodie</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="hidden md:flex items-center text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                <MapPin className="w-4 h-4 mr-1 text-indigo-500" />
                                {user?.country}
                            </div>
                            <button onClick={handleLogout} className="p-2 rounded-full hover:bg-gray-100 transition text-gray-600 hover:text-red-500">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <header className="mb-8">
                    <h2 className="text-3xl font-extrabold text-gray-900">Restaurants near you</h2>
                    <p className="text-gray-500 mt-1">Discover the best food in {user?.country}</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {data?.restaurants.map((rest: any) => (
                        <div key={rest.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100">
                            <div className="h-48 w-full bg-gray-200 relative">
                                <img src={rest.image || "https://via.placeholder.com/400x200"} alt={rest.name} className="w-full h-full object-cover" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-indigo-600 uppercase tracking-wide shadow-sm">
                                    {rest.country}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-gray-900 mb-1">{rest.name}</h3>
                                <div className="w-10 h-1 bg-indigo-500 rounded mb-4"></div>
                                <div className="space-y-4">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Menu Highlights</h4>
                                    {rest.menuItems.map((item: any) => (
                                        <div key={item.id} className="flex justify-between items-center group cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded-lg transition">
                                            <div className="flex items-center">
                                                <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden mr-3 shadow-sm">
                                                    <img src={item.image || "https://via.placeholder.com/100"} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">{item.name}</p>
                                                    <p className="text-sm text-gray-500 font-medium">${item.price}</p>
                                                </div>
                                            </div>
                                            <button className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition hover:bg-indigo-200">
                                                ADD
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {data?.restaurants.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-xl text-gray-500 mb-2">No restaurants found in {user?.country}.</p>
                        <p className="text-sm text-gray-400">Try logging in as a user from a different region.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
