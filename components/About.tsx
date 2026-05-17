'use client'

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">About Shira</h2>
          <div className="w-20 h-1 bg-secondary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gradient-to-br from-primary to-primary/60 w-64 h-64 mx-auto rounded-lg shadow-lg flex items-center justify-center text-white text-6xl">
              🎻
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-dark leading-relaxed">
              Welcome! I'm Shira Katsman, a passionate violin and viola instructor with years of experience in classical and contemporary music. I believe every student has unique potential, and my goal is to unlock it through personalized instruction tailored to your goals and learning style.
            </p>
            <p className="text-lg text-dark leading-relaxed">
              Whether you're a complete beginner picking up a violin for the first time or an advanced musician looking to refine your technique, I'm here to guide you on your musical journey. My teaching approach combines traditional classical training with engaging, modern methods to keep learning fun and effective.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="font-bold text-primary">All Ages</p>
                <p className="text-sm text-dark">Children to adults</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="font-bold text-primary">All Levels</p>
                <p className="text-sm text-dark">Beginner to advanced</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="font-bold text-primary">Flexible</p>
                <p className="text-sm text-dark">Customized lessons</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <p className="font-bold text-primary">Professional</p>
                <p className="text-sm text-dark">Structured approach</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
