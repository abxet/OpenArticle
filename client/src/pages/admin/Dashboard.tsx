import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/admin.service";
import { Link } from "react-router-dom";



function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response =
        await getDashboardStats();


      setStats(response.data);
    } catch (error) {
      console.error(error);
    }


  };

  if (!stats) {
    return <h2>Loading...</h2>;
  }

return (
  <div className="min-h-screen bg-emerald-300">
    {/* Header */}
    <div className="bg-emerald-300 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold">
          Admin Dashboard
        </h1>
        <p className=" mt-2">
          Manage users, articles and monitor platform activity.
        </p>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 py-8">

      {/* Navigation */}
      <div className="flex flex-wrap gap-4 mb-8">
        <Link
          to="/admin/users"
          className="key p-2"
        >
          Manage Users
        </Link>

        <Link
          to="/admin/articles"
          className="key p-2"
        >
          Manage Articles
        </Link>
      </div>

      {/* User Statistics */}

      <h2 className="text-2xl font-bold mb-4">
        User Statistics
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mb-10">

        <div className=" rounded-xl shadow p-5 border-3">
          <p className="">Total Users</p>
          <h3 className="text-3xl font-bold">
            {stats.users.totalUsers}
          </h3>
        </div>

        <div className=" rounded-xl shadow p-5 border-3">
          <p className="">Readers</p>
          <h3 className="text-3xl font-bold">
            {stats.users.totalReaders}
          </h3>
        </div>

        <div className=" rounded-xl shadow p-5 border-3">
          <p className="">Writers</p>
          <h3 className="text-3xl font-bold">
            {stats.users.totalWriters}
          </h3>
        </div>

        <div className=" rounded-xl shadow p-5 border-3">
          <p className="">Editors</p>
          <h3 className="text-3xl font-bold ">
            {stats.users.totalEditors}
          </h3>
        </div>

        <div className=" rounded-xl shadow p-5 border-3">
          <p className="">Admins</p>
          <h3 className="text-3xl font-bo">
            {stats.users.totalAdmins}
          </h3>
        </div>

      </div>

      {/* Article Statistics */}

      <h2 className="text-2xl font-bold mb-4">
        Article Statistics
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">

        <div className="rounded-xl shadow p-5 border-3">
          <p className="">Drafts</p>
          <h3 className="text-3xl font-bold">
            {stats.articles.drafts}
          </h3>
        </div>

        <div className="rounded-xl shadow p-5 border-3">
          <p className="">Pending</p>
          <h3 className="text-3xl font-bold">
            {stats.articles.pending}
          </h3>
        </div>

        <div className=" rounded-xl shadow p-5 border-3">
          <p className="">Approved</p>
          <h3 className="text-3xl font-bold">
            {stats.articles.approved}
          </h3>
        </div>

        <div className="rounded-xl shadow p-5 border-3">
          <p className="">Rejected</p>
          <h3 className="text-3xl font-bold">
            {stats.articles.rejected}
          </h3>
        </div>

      </div>

      {/* Pending Articles */}

      <div className="rounded-xl shadow p-6 mb-10 border-3">
        <h2 className="text-2xl font-bold mb-5">
          Pending Articles
        </h2>

        {stats.pendingArticles.length === 0 ? (
          <p className="text-gray-500">
            No pending articles.
          </p>
        ) : (
          <div className="space-y-4">
            {stats.pendingArticles.map((article: any) => (
              <div
                key={article._id}
                className="border rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-lg">
                    {article.title}
                  </h3>

                  <p className="text-gray-500">
                    {article.author.name}
                  </p>
                </div>

                <Link
                  to={`/admin/articles`}
                  className=" font-semibold hover:underline"
                >
                  Review
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Users */}

      <div className="rounded-xl shadow p-6 border-3">
        <h2 className="text-2xl font-bold mb-5">
          Recent Users
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="text-left py-3">
                  Name
                </th>

                <th className="text-left py-3">
                  Email
                </th>

                <th className="text-left py-3">
                  Role
                </th>
              </tr>
            </thead>

            <tbody>
              {stats.recentUsers.map((user: any) => (
                <tr
                  key={user._id}
                  className="border-b"
                >
                  <td className="py-3">
                    {user.name}
                  </td>

                  <td className="py-3">
                    {user.email}
                  </td>

                  <td className="py-3 capitalize">
                    <span className="px-3 py-1 rounded-full text-sm">
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  </div>
);
}

export default AdminDashboard;
