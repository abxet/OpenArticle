import { Link } from "react-router-dom";
import TopBar from "../../components/TopBar";

function WriterDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <TopBar/>
      {/* Header */}
      <div className="text-black py-10 px-6 shadow">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">
            Writer Dashboard
          </h1>

          <p className="mt-3 text-lg">
            Create, manage and publish your articles with ease.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Statistics */}
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-4xl mb-3">📝</div>

            <h2 className="text-3xl font-bold text-blue-600">
              --
            </h2>

            <p className="text-gray-500 mt-2">
              Total Articles
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-4xl mb-3">⏳</div>

            <h2 className="text-3xl font-bold text-yellow-500">
              --
            </h2>

            <p className="text-gray-500 mt-2">
              Pending
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-4xl mb-3">✅</div>

            <h2 className="text-3xl font-bold text-green-600">
              --
            </h2>

            <p className="text-gray-500 mt-2">
              Published
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="text-4xl mb-3">❌</div>

            <h2 className="text-3xl font-bold text-red-500">
              --
            </h2>

            <p className="text-gray-500 mt-2">
              Rejected
            </p>
          </div>

        </div> */}

        {/* Quick Actions */}
        <h2 className="text-2xl font-bold mb-6">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-2 gap-8 ">

          {/* Create Article */}
          <Link
            to="/writer/create"
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition hover:-translate-y-1 p-8 border-3"
          >
            <div className="text-5xl mb-4">
              {/* pen icon */}
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              Create Article
            </h2>

            <p className="text-gray-500 mt-3">
              Start writing a new article and submit it for
              editorial review.
            </p>

            <div className="mt-6 font-semibold">
              Write Now →
            </div>
          </Link>

          {/* My Articles */}
          <Link
            to="/writer/articles"
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition hover:-translate-y-1 p-8 border-3"
          >
            <div className="text-5xl mb-4">
              {/* book icon */}
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              My Articles
            </h2>

            <p className="text-gray-500 mt-3">
              View, edit and track the status of all your
              submitted articles.
            </p>

            <div className="mt-6 font-semibold">
              View Articles →
            </div>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default WriterDashboard;