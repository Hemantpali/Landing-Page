import { Check, Star } from 'lucide-react'

export default function Pricing() {
  const plans = [
    { 
      name: 'Starter', 
      price: '29', 
      description: 'Perfect for small teams',
      features: [
        '5 Team members',
        '10GB Storage',
        'Email Support',
        'Basic Analytics',
        'Mobile Apps'
      ]
    },
    { 
      name: 'Professional', 
      price: '79', 
      description: 'For growing businesses',
      features: [
        'Unlimited Team members',
        '100GB Storage',
        'Priority Support',
        'Advanced Analytics',
        'Custom Integrations',
        'API Access'
      ],
      popular: true 
    },
    { 
      name: 'Enterprise', 
      price: '199', 
      description: 'For large organizations',
      features: [
        'Unlimited Everything',
        'Dedicated Support',
        'Custom Integration',
        'SLA Guarantee',
        'Advanced Security',
        'Dedicated Manager'
      ]
    }
  ]

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your needs. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-300 ${
                plan.popular 
                  ? 'ring-4 ring-blue-600 scale-105' 
                  : 'hover:shadow-2xl hover:-translate-y-2'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-3 font-bold flex items-center justify-center gap-2">
                  <Star size={18} fill="currentColor" />
                  MOST POPULAR
                </div>
              )}
              
              <div className={`p-8 ${plan.popular ? 'pt-16' : ''}`}>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-8">
                  <span className="text-5xl font-extrabold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600 text-lg">/month</span>
                </div>
                
                <button 
                  className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:scale-105'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </button>
                
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                        <Check size={16} className="text-green-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}