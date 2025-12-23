import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-8 border border-white/30">
          <Sparkles className="text-white" size={20} />
          <span className="text-sm font-semibold text-white">Start your 14-day free trial</span>
        </div>

        {/* Heading */}
        <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
          Ready to Get Started?
        </h2>
        
        {/* Description */}
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
          Join thousands of teams already using our platform to build amazing products and scale their businesses.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="group bg-white text-gray-900 px-10 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3 font-bold text-lg">
            Start Free Trial
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={22} />
          </button>
          <button className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full hover:bg-white/10 transition-all duration-300 font-semibold text-lg">
            Schedule a Demo
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-white/80">
          <p className="text-sm mb-4">No credit card required • Cancel anytime • 24/7 support</p>
        </div>
      </div>
    </section>
  )
}