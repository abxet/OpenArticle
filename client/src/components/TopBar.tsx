import { useNavigate } from "react-router-dom";

function TopBar() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="bg-black shadow border-b">
      <div className="max-w-7xl mx-auto h-10 px-6 flex items-center justify-between">

        <h1 className="text-3xl font-white text-white">
          OpenArticle
        </h1>

        <div className="flex items-center gap-4">

          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-mist-500 flex items-center justify-center font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            <p className="font-semibold text-white">
              {user.name}
            </p>

            <p className="text-sm text-gray-200 capitalize">
              {user.role}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-1 bg-white text-black rounded-full"
          >
            Logout
          </button>

        </div>

      </div>
    </header>
  );
}

export default TopBar;