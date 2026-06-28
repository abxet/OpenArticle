import { Link } from "react-router-dom";
import TopBar from "../../components/TopBar";

function EditorDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <TopBar />
      {/* Header */}
      <div className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">
            Editor Dashboard
          </h1>

          <p className="mt-2">
            Review, approve and manage submitted articles.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 ">

        {/* Quick Action */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          <Link
            to="/editor/pending"
            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl hover:-translate-y-1 transition duration-300 border-3"
          >
            <div className="text-5xl mb-4">
              {/* article icon */}
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              Pending Articles
            </h2>

            <p className="text-gray-500 mt-2">
              Review submitted articles and approve or reject them.
            </p>

            <div className="mt-6 inline-flex items-center font-semibold">
              Open 
            </div>
          </Link>

        </div>

      </div>
    </div>
  );
}

export default EditorDashboard;