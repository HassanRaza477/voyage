import { Ticket, Star, Gem, Award } from "lucide-react";

export default function WhyChooseTourz() {
  const features = [
    {
      icon: <Ticket className="w-8 h-8 text-[#EB662B]" />,
      title: "Ultimate flexibility",
      description:
        "You're in control, with free cancellation and payment options to satisfy any plan or budget.",
    },
    {
      icon: <Star className="w-8 h-8 text-[#EB662B]" />,
      title: "Memorable experiences",
      description:
        "Browse and book tours and activities so incredible, you'll want to tell your friends.",
    },
    {
      icon: <Gem className="w-8 h-8 text-[#EB662B]" />,
      title: "Quality at our core",
      description:
        "High-quality standards. Millions of reviews. A Tourz company.",
    },
    {
      icon: <Award className="w-8 h-8 text-[#EB662B]" />,
      title: "Award-winning support",
      description:
        "New price? New plan? No problem. We're here to help, 24/7.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-[#EB662B]"> VOYAGE</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the difference with our premium travel experiences and unmatched service quality
          </p>
        </div>

        {/* Centered Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-orange-100"
            >
              {/* Icon Container */}
              <div className="mb-6 p-4 bg-orange-50 rounded-2xl">
                {feature.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}