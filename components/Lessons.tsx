'use client'

export default function Lessons() {
  const lessonPlans = [
    {
      duration: '30 Minutes',
      price: '$35',
      features: [
        'Introductory lessons',
        'Basic technique & theory',
        'Perfect for busy schedules',
        'Great for young children',
      ],
    },
    {
      duration: '45 Minutes',
      price: '$50',
      features: [
        'Most popular option',
        'Balanced technique & repertoire',
        'Ideal for most students',
        'Recommended for progression',
      ],
      featured: true,
    },
    {
      duration: '60 Minutes',
      price: '$65',
      features: [
        'Advanced students',
        'In-depth technique work',
        'Comprehensive repertoire',
        'Competition preparation',
      ],
    },
  ]

  return (
    <section id="lessons" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Lesson Plans</h2>
          <p className="text-lg text-dark mb-8">Flexible options to suit your needs and budget</p>
          <div className="w-20 h-1 bg-secondary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {lessonPlans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg shadow-lg overflow-hidden transition transform hover:scale-105 ${
                plan.featured ? 'ring-2 ring-secondary md:scale-105' : ''
              }`}
            >
              {plan.featured && (
                <div className="bg-secondary text-dark font-bold py-2 text-center">
                  ⭐ Most Popular
                </div>
              )}
              <div className="p-8 bg-light">
                <h3 className="text-2xl font-bold text-primary mb-2 font-display">
                  {plan.duration}
                </h3>
                <p className="text-4xl font-bold text-secondary mb-6">{plan.price}</p>
                <p className="text-sm text-dark mb-6 opacity-75">per lesson</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-secondary mr-3 text-lg">✓</span>
                      <span className="text-dark">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition">
                  Select Plan
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary/10 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-primary font-display mb-4">What's Included in Every Lesson</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <span className="text-secondary text-2xl mr-4">🎵</span>
              <div>
                <p className="font-bold text-dark">Technique Development</p>
                <p className="text-sm text-dark">Proper posture, bow control, and finger positioning</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-secondary text-2xl mr-4">📚</span>
              <div>
                <p className="font-bold text-dark">Music Theory</p>
                <p className="text-sm text-dark">Understanding scales, harmony, and music fundamentals</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-secondary text-2xl mr-4">🎼</span>
              <div>
                <p className="font-bold text-dark">Repertoire Selection</p>
                <p className="text-sm text-dark">Pieces tailored to your interests and skill level</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-secondary text-2xl mr-4">💡</span>
              <div>
                <p className="font-bold text-dark">Practice Guidance</p>
                <p className="text-sm text-dark">Personalized practice routines for home study</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
