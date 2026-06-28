import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-200">

      {/* Navbar */}
      <nav className="bg-white border-b-5">
        <div className="max-w-7xl mx-auto px-6 h-18 flex justify-between items-center">

          <h1 className="text-3xl font-black">
            OpenArticle
          </h1>

          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-5 key font-semibold bg-white"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-5 key font-semibold bg-white"
            >
              Register
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">

        <h1 className="text-6xl font-black text-gray-900">
          Publish Smarter with
          <span className="">
            {" "}OpenArticle
          </span>
        </h1>

        <p className="mt-8 text-xl text-gray-600 max-w-3xl mx-auto leading-9">
          An AI-powered article publishing platform that helps writers
          create high-quality content, enables editors to review submissions,
          and provides readers with a seamless reading experience.
        </p>

        <div className="mt-12 flex justify-center gap-6">

          <Link
            to="/register"
            className="px-8 py-4 rounded-xl bg-black text-white text-lg font-semibold hover:bg-gray-700"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="px-8 py-4 rounded-xl border-4 border-black text-gray-600 text-lg font-semibold hover:bg-gray-50"
          >
            Sign In
          </Link>

        </div>

      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-4xl font-bold text-center mb-12">
          Platform Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <Feature
            
            title="AI Writing Assistant"
            text="Improve your articles with AI-powered grammar checking and automatic summaries."
          />

          <Feature
            
            title="Publishing Workflow"
            text="Articles move through writers, editors, and administrators before publication."
          />

          <Feature
            
            title="Secure Authentication"
            text="Role-based access ensures every user has the right permissions."
          />

          <Feature
            
            title="Article Library"
            text="Browse, search, and discover published articles easily."
          />

          <Feature
            
            title="Multiple User Roles"
            text="Dedicated dashboards for readers, writers, editors, and administrators."
          />

          <Feature
            
            title="Fast & Modern"
            text="Built using the MERN stack with AI integration for an enhanced writing experience."
          />

        </div>

      </section>


      {/* CTA */}
      <section className="py-24 text-center">

        <h2 className="text-5xl font-black">
          Ready to start publishing?
        </h2>

        <p className="mt-6 text-xl text-gray-600">
          Join OpenArticle and experience AI-assisted article publishing.
        </p>

        <div className="mt-10 flex justify-center gap-6">

          <Link
            to="/register"
            className="px-8 py-4  font-semibold key"
          >
            Create Account
          </Link>

          <Link
            to="/login"
            className="px-8 py-4 font-semibold key"
          >
            Login
          </Link>

        </div>

      </section>
      {/* Footer */}
<footer className="mt-20 bg-black text-white">
  <div className="max-w-7xl mx-auto px-6 py-10">

    <div className="flex flex-col md:flex-row justify-between items-center gap-6">

      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold">
          OpenArticle
        </h2>

        <p className="text-gray-400 mt-2">
          AI-Powered Article Publishing Platform
        </p>
      </div>

      <div className="text-center">
        <p className="font-semibold">
          Developed in
        </p>

        <p className="text-lg mt-2 flex items-center justify-center gap-2">
          🇮🇳 India
        </p>
      </div>

      <div className="text-center md:text-right">
        <p className="font-semibold">
          Technologies
        </p>

        <p className="text-gray-400 mt-2">
          MERN • TypeScript • AI • Tailwind CSS
        </p>
      </div>

    </div>

    <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
      © {new Date().getFullYear()} OpenArticle. All Rights Reserved.
    </div>

  </div>
</footer>

    </div>
  );
}

function Feature({
  
  title,
  text,
}: {
  
  title: string;
  text: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border-3 hover:-translate-y-1 transition">
      

      <h3 className="text-2xl font-bold mt-5">
        {title}
      </h3>

      <p className="text-gray-600 mt-4 leading-7">
        {text}
      </p>
    </div>
  );
}

export default LandingPage;