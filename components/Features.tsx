export default function Features() {
  const features = [
    {
      title: 'Automatic time calculations',
      description: 'No more manual math. TimeSum adds up your hours and minutes automatically. No errors, no stress.',
      icon: '⚡',
      gradient: 'from-yellow-400 to-orange-500',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Real-time earnings',
      description: 'See how much you\'ve earned as you track. Set hourly rates per project. Watch your income grow.',
      icon: '💰',
      gradient: 'from-green-400 to-emerald-500',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Built-in timer',
      description: 'Start and stop tracking with one click. Focus on your work, not the clock. Simple and intuitive.',
      icon: '⏱️',
      gradient: 'from-blue-400 to-primary',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Invoice-ready summaries',
      description: 'Download clean summaries organized by project or client. Ready to send. Professional and clear.',
      icon: '📄',
      gradient: 'from-purple-400 to-pink-500',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Secure data storage',
      description: 'Your time data is encrypted and stored securely. Your privacy matters. We protect what\'s yours.',
      icon: '🔒',
      gradient: 'from-indigo-400 to-blue-500',
      bgColor: 'bg-indigo-50',
    },
  ]

  return (
    <section id="features" className="py-32 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
       
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Everything you need to{' '}
            <span className="gradient-text">track time</span>
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Built for freelancers who want simplicity without sacrificing features.
            <span className="block mt-2 text-primary font-semibold">All the tools you need, none of the bloat.</span>
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-primary/30 hover:-translate-y-2 transform relative overflow-hidden"
            >
              {/* Hover background */}
              <div className={`absolute inset-0 ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-3xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{feature.description}</p>
              </div>
              
              {/* Accent line */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
