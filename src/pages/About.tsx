import { Card } from "@/components/ui/card";
import { Shield, Zap, Heart, Award } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Shield className="h-10 w-10 text-white" />,
      title: "Trusted Comparison",
      description:
        "We aggregate prices from verified stores to ensure you get accurate and up-to-date information.",
      color: "bg-gradient-to-tr from-green-400 to-green-600"
    },
    {
      icon: <Zap className="h-10 w-10 text-white" />,
      title: "Lightning Fast",
      description:
        "Our platform delivers instant results, helping you make quick and informed purchasing decisions.",
      color: "bg-gradient-to-tr from-yellow-400 to-yellow-600"
    },
    {
      icon: <Heart className="h-10 w-10 text-white" />,
      title: "User-Centric",
      description:
        "Built with love for shoppers who value their time and money. Your satisfaction is our priority.",
      color: "bg-gradient-to-tr from-pink-400 to-pink-600"
    },
    {
      icon: <Award className="h-10 w-10 text-white" />,
      title: "Best Deals",
      description:
        "This platform is built with passion by our dedicated team of developers.",
      color: "bg-gradient-to-tr from-indigo-400 to-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <main className="py-16 px-6">
        <div className="container max-w-5xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-4">
              About PriceCompare
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Your trusted companion for smart shopping decisions
            </p>
          </div>

          {/* Mission Card */}
          <Card className="p-10 md:p-14 mb-16 shadow-xl border border-gray-100 rounded-3xl bg-white">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At PriceCompare, we believe that everyone deserves to shop smart and save money. 
              Our mission is to empower consumers with transparent price information across 
              multiple online retailers, making it easier than ever to find the best deals on 
              products you love.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We've built a platform that aggregates real-time pricing data from India's top 
              e-commerce stores including Amazon, Flipkart, Croma, and more. Whether you're 
              shopping for electronics, fashion, or home essentials, we've got you covered.
            </p>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="p-8 hover:scale-105 transition-transform rounded-2xl shadow-lg"
              >
                <div className={`${feature.color} w-16 h-16 flex items-center justify-center rounded-full mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>

          {/* Why Choose Us Card */}
          <Card className="p-10 md:p-14 rounded-3xl shadow-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
            <h2 className="text-3xl font-bold mb-6">Developers</h2>
            <ul className="space-y-4 text-lg">
              <li className="flex items-start gap-3">
                <span className="mt-1 text-2xl"></span>
                <span>Niranjana Rajesh</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-2xl"></span>
                <span>SriLatha Selvam</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-2xl"></span>
                <span>Chaitanya Bhargav Malakonda</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-2xl"></span>
                <span>Gautham Mohandas</span>
              </li>
            </ul>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default About;
