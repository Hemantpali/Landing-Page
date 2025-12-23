import { Zap, Shield, Layers, TrendingUp, Clock, BarChart3 } from 'lucide-react'

export default function Features() {
  const features = [
    { 
      icon: Zap,
      title: 'Lightning Fast', 
      desc: 'Experience blazing-fast performance with optimized load times and smooth interactions.',
      color: 'from-yellow-500 to-orange-500'
    },
    { 
      icon: Shield,
      title: 'Secure by Default', 
      desc: 'Enterprise-grade security with end-to-end encryption and compliance certifications.',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: Layers,
      title: 'Easy Integration', 
      desc: 'Seamlessly connect with your favorite tools and platforms with our robust API.',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      icon: TrendingUp,
      title: 'Infinitely Scalable', 
      desc: 'Grow from startup to enterprise without worrying about infrastructure limits.',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      icon: Clock,
      title: '24/7 Support', 
      desc: 'Round-the-clock expert support to help you succeed at every step of your journey.',
      color: 'from-red-500 to-rose-500'
    },
    { 
      icon: BarChart3,
      title: 'Advanced Analytics', 
      desc: 'Gain deep insights with comprehensive analytics and real-time reporting dashboards.',
      color: 'from-indigo-500 to-blue-500'
    }
  ]

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to build, scale, and succeed in one powerful platform
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div 
                key={i} 
                className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}