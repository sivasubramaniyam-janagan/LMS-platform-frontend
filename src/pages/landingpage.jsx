// Put your hero photo (transparent PNG of a person) at: public/hero-student.png

const instructors = [
  ["bg-pink-300", "A"],
  ["bg-amber-300", "B"],
  ["bg-sky-300", "C"],
  ["bg-emerald-400", "D"],
];

export default function LandingPage() {
  return (
    <div className="flex h-full w-full overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          
          {/* Left Column: Text Content & CTA */}
          <div className="relative z-10 max-w-xl">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Best{' '}
              {/* Purple Brush/Marker Highlight Behind "Online" */}
              <span className="relative inline-block px-2 text-white">
                <span
                  className="absolute inset-0 -skew-x-6 -rotate-2 transform rounded-sm bg-purple-600"
                  aria-hidden="true"
                />
                <span className="relative">Online</span>
              </span>{' '}
              Courses
              <br />
              From Edupath
            </h1>

            <p className="mt-6 text-base leading-relaxed text-slate-500 sm:text-lg">
              Discover a world of knowledge and opportunities with our online
              education platform pursue a new career.
            </p>

            {/* Circular Down Button (No Icon) */}
            <div className="mt-8">
              <button
                type="button"
                aria-label="Scroll down to courses"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-lg font-medium text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              >
                ↓
              </button>
            </div>
          </div>

          {/* Right Column: Hero Image, Purple Circle & Floating Card */}
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none">
            
            {/* Decorative Faint Purple Square (Top Left) */}
            <div
              className="absolute -top-6 left-4 h-7 w-7 rotate-12 rounded-md bg-purple-200/70 sm:left-12"
              aria-hidden="true"
            />

            {/* Large Solid Purple Circle Backdrop */}
            <div className="relative flex h-80 w-80 items-end justify-center overflow-hidden rounded-full bg-purple-600 sm:h-96 sm:w-96">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Student smiling with laptop"
                className="h-[92%] w-auto object-cover object-top"
              />
            </div>

            {/* Floating "Online Course 100+" Card (No Icon) */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 rounded-xl bg-white px-5 py-4 shadow-xl ring-1 ring-slate-100 sm:-right-4">
              <p className="text-xs font-medium text-slate-400">Online Course</p>
              <p className="mt-0.5 text-xl font-bold text-slate-900">100+</p>
            </div>

          </div>

        </div>
      </div>
    </div>
   
  )
}