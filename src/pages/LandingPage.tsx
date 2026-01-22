import { Navbar, Footer } from '../components/landing';
import { Button } from '../components/ui';
import {
  PhoneXMarkIcon,
  CurrencyDollarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-[90vh] bg-brand-gradient flex items-center pt-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
            {/* Copy */}
            <div className="text-white">
              {/* Pre-headline badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-medium">
                  The Most Reliable Member of Your Firm
                </span>
              </div>

              {/* Headline */}
              <h1 className="heading-1 text-white mb-6">
                Eliminate Distractions. Never Miss a Client Call Again.
              </h1>

              {/* Subheadline */}
              <p className="body-lg text-white/80 mb-8 max-w-xl">
                Amicus AI provides your small law firm with a professional, 24/7
                voice agent to answer calls, book appointments, and onboard new
                clients—all for less than 10% the cost of a human receptionist.
                Regain your focus and grow your practice.
              </p>

              {/* Trust Indicators - Logo Bar */}
              <div className="flex items-center gap-6 mb-8 opacity-60">
                <span className="text-xs uppercase tracking-wider">Trusted by:</span>
                <div className="flex items-center gap-4">
                  {['Firm A', 'Firm B', 'Firm C', 'Firm D', 'Firm E'].map((firm) => (
                    <div
                      key={firm}
                      className="w-16 h-6 bg-white/20 rounded flex items-center justify-center text-xs"
                    >
                      {firm}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dual CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <Button
                  variant="accent"
                  size="lg"
                  className="bg-accent text-secondary hover:bg-accent/90"
                >
                  Schedule a Free Demo
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10"
                >
                  Watch a 2-Min Demo
                </Button>
              </div>

              {/* Micro-copy */}
              <p className="text-sm text-white/60">
                15-minute setup • No credit card required • 30-day money-back
                guarantee
              </p>
            </div>

            {/* Visual */}
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 shadow-2xl">
                <div className="bg-base-100 rounded-xl p-4 shadow-lg">
                  {/* Placeholder for Live Call Transcript UI */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-success animate-pulse" />
                      <span className="font-medium text-base-content">
                        Live Call Transcript
                      </span>
                    </div>
                    <span className="text-xs text-base-content/60">
                      00:45
                    </span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="p-3 bg-base-200 rounded-lg">
                      <p className="text-base-content/60 text-xs mb-1">Caller</p>
                      <p className="text-base-content">
                        Hi, I was in a car accident last week and need legal help...
                      </p>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-lg border-l-2 border-primary">
                      <p className="text-primary text-xs mb-1">Amicus AI</p>
                      <p className="text-base-content">
                        I'm sorry to hear that. I can help you schedule a free
                        consultation with one of our attorneys...
                      </p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <span className="px-2 py-1 bg-success/10 text-success text-xs rounded">
                        Name: John Smith
                      </span>
                      <span className="px-2 py-1 bg-info/10 text-info text-xs rounded">
                        Case: Auto Accident
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Pain Point Section */}
      <section id="problems" className="bg-base-200 py-20 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">
              Are You a Lawyer or a Full-Time Receptionist?
            </h2>
            <p className="body-lg text-base-content/70 max-w-2xl mx-auto">
              Small law firm owners face the same challenges every day. Sound familiar?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Problem 1 */}
            <div className="bg-base-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-error/10 flex items-center justify-center mb-6">
                <PhoneXMarkIcon className="w-7 h-7 text-error" />
              </div>
              <h3 className="heading-5 mb-3">Missed Client Calls</h3>
              <p className="text-base-content/70 mb-4">
                Every unanswered ring is a potential client hiring your competitor.
                The financial and reputational cost is staggering.
              </p>
              <div className="p-4 bg-error/5 rounded-lg border border-error/20">
                <p className="text-sm text-error font-medium">
                  The average missed call costs a small firm{' '}
                  <span className="text-lg font-bold">$1,200</span> in lost
                  potential revenue.
                </p>
              </div>
            </div>

            {/* Problem 2 */}
            <div className="bg-base-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-warning/10 flex items-center justify-center mb-6">
                <CurrencyDollarIcon className="w-7 h-7 text-warning" />
              </div>
              <h3 className="heading-5 mb-3">Crushing Admin Costs</h3>
              <p className="text-base-content/70 mb-4">
                A full-time receptionist in South Florida costs over $45,000/year,
                a massive drain on a small firm's resources.
              </p>
              <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
                <p className="text-sm text-warning font-medium">
                  Reduce your front-desk overhead by up to{' '}
                  <span className="text-lg font-bold">90%</span> compared to a
                  traditional hire.
                </p>
              </div>
            </div>

            {/* Problem 3 */}
            <div className="bg-base-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-info/10 flex items-center justify-center mb-6">
                <ClockIcon className="w-7 h-7 text-info" />
              </div>
              <h3 className="heading-5 mb-3">Lost Focus on Billable Work</h3>
              <p className="text-base-content/70 mb-4">
                Constant interruptions from non-billable tasks prevent you from
                focusing on what truly matters: practicing law and winning cases.
              </p>
              <div className="p-4 bg-info/5 rounded-lg border border-info/20">
                <p className="text-sm text-info font-medium">
                  Attorneys lose an average of{' '}
                  <span className="text-lg font-bold">6 hours per week</span> to
                  administrative tasks that can be automated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Placeholder Sections - To be implemented in later phases */}

      {/* Solution Section */}
      <section id="solution" className="py-20 lg:py-32">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">
            The Professionalism of a Partner, The Efficiency of AI.
          </h2>
          <p className="body-lg text-base-content/70 max-w-3xl mx-auto mb-8">
            Coming in Phase 3: Solution positioning with before/after visual and
            unique value proposition callout.
          </p>
          <div className="h-64 bg-base-200 rounded-xl flex items-center justify-center text-base-content/50">
            [Solution Visual Placeholder]
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-base-200 py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Powerful Features for Your Practice</h2>
          <p className="body-lg text-base-content/70 max-w-2xl mx-auto mb-12">
            Coming in Phase 3: Four alternating feature blocks with screenshots
            and benefit-focused copy.
          </p>
          <div className="h-96 bg-base-100 rounded-xl flex items-center justify-center text-base-content/50">
            [Features Grid Placeholder]
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section id="roi-calculator" className="py-20 lg:py-32">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Calculate Your Savings</h2>
          <p className="body-lg text-base-content/70 max-w-2xl mx-auto mb-12">
            Coming in Phase 4: Interactive ROI calculator with sliders and
            real-time savings calculation.
          </p>
          <div className="h-80 bg-base-200 rounded-xl flex items-center justify-center text-base-content/50">
            [ROI Calculator Placeholder]
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="bg-base-200 py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Trusted by Law Firms Like Yours</h2>
          <p className="body-lg text-base-content/70 max-w-2xl mx-auto mb-12">
            Coming in Phase 5: Featured case study and testimonial grid with
            stats bar.
          </p>
          <div className="h-96 bg-base-100 rounded-xl flex items-center justify-center text-base-content/50">
            [Testimonials Placeholder]
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Simple, Transparent Pricing</h2>
          <p className="body-lg text-base-content/70 max-w-2xl mx-auto mb-12">
            Coming in Phase 5: Three-tier pricing table with monthly/annual
            toggle and feature comparison.
          </p>
          <div className="h-96 bg-base-200 rounded-xl flex items-center justify-center text-base-content/50">
            [Pricing Table Placeholder]
          </div>
        </div>
      </section>

      {/* Integrations & Security Section */}
      <section id="integrations" className="bg-base-200 py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Seamless Integrations & Enterprise Security</h2>
          <p className="body-lg text-base-content/70 max-w-2xl mx-auto mb-12">
            Coming in Phase 6: Integration logo grid and security compliance
            badges.
          </p>
          <div className="h-64 bg-base-100 rounded-xl flex items-center justify-center text-base-content/50">
            [Integrations & Security Placeholder]
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section id="demo" className="py-20 lg:py-32">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">See Amicus AI in Action (2 Minutes)</h2>
          <p className="body-lg text-base-content/70 max-w-2xl mx-auto mb-12">
            Coming in Phase 4: Embedded demo video with lazy loading.
          </p>
          <div className="aspect-video bg-base-200 rounded-xl flex items-center justify-center text-base-content/50">
            [Video Player Placeholder]
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="bg-base-200 py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">Resources for Your Practice</h2>
          <p className="body-lg text-base-content/70 max-w-2xl mx-auto mb-12">
            Coming soon: Blog posts, case studies, and guides for law firm
            automation.
          </p>
          <div className="h-64 bg-base-100 rounded-xl flex items-center justify-center text-base-content/50">
            [Resources Grid Placeholder]
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="cta" className="bg-brand-gradient py-24 lg:py-36">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="heading-1 text-white mb-6">
            Stop Juggling. Start Practicing Law Again.
          </h2>
          <p className="body-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Join over 100 other South Florida firms who have transformed their
            practice. Start your free, no-risk 30-day trial today.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Button
              variant="accent"
              size="lg"
              className="bg-white text-secondary hover:bg-white/90 min-h-[60px] px-8 text-lg"
            >
              Start My Free Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10 min-h-[60px] px-8 text-lg"
            >
              Schedule a 15-Min Demo
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-white/70 text-sm">
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              30-day trial
            </span>
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Cancel anytime
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default LandingPage;
