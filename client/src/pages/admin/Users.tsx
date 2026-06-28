import { useEffect, useState } from "react";
import {
  getAllUsers,
  changeRole,
  deleteUser,
  disableUser,
  enableUser,
} from "../../services/admin.service";

function Users() {
  const [users, setUsers] =
    useState<any[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const result =
      await getAllUsers();


    setUsers(result.data);


  };

  const handleRoleChange =
    async (
      userId: string,
      role: string
    ) => {
      await changeRole(
        userId,
        role
      );


      loadUsers();
    };


  const handleDelete =
    async (
      userId: string
    ) => {
      const confirmDelete =
        window.confirm(
          "Delete user?"
        );


      if (!confirmDelete)
        return;

      await deleteUser(userId);

      loadUsers();
    };

  const handleDisable = async (
    userId: string
  ) => {

    const confirmed =
      window.confirm(
        "Disable this user?"
      );

    if (!confirmed) return;

    await disableUser(userId);

    loadUsers();
  };

  const handleEnable = async (
    userId: string
  ) => {

    await enableUser(userId);

    loadUsers();
  };


  return (
    <div className="min-h-screen bg-emerald-300">
      {/* Header */}
      <div className="bg-emerald-300 py-8 px-6 ">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold">
            User Management
          </h1>

          <p className="mt-2">
            Manage users, roles and account status.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 ">
        <div className=" rounded-xl shadow overflow-hidden border-3">

          <div className="overflow-x-auto ">
            <table className="w-full">

              <thead className="bg-black text-emerald-200 border-b">
                <tr>
                  <th className="text-left p-4">User</th>
                  <th className="text-left p-4">Email</th>
                  <th className="text-left p-4">Role</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Role Actions</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b hover:bg-emerald-500"
                  >
                    {/* User */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-black text-emerald-200 flex items-center justify-center font-bold">
                          {user.name.charAt(0).toUpperCase()}
                        </div>

                        <span className="font-medium">
                          {user.name}
                        </span>

                      </div>
                    </td>

                    {/* Email */}
                    <td className="p-4">
                      {user.email}
                    </td>

                    {/* Role */}
                    <td className="p-4">
                      <span className="border-2 px-3 py-1 rounded-full text-sm capitalize">
                        {user.role}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      {user.isActive ? (
                        <span className="border-2 px-3 py-1 rounded-full text-sm">
                          Active
                        </span>
                      ) : (
                        <span className="border-2 px-3 py-1 rounded-full text-sm">
                          Disabled
                        </span>
                      )}
                    </td>

                    {/* Role Buttons */}
                    {/* <td className="p-4">
                    <div className="flex flex-wrap gap-2">

                      <button
                        onClick={() =>
                          handleRoleChange(
                            user._id,
                            "reader"
                          )
                        }
                        className="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600"
                      >
                        Reader
                      </button>

                      <button
                        onClick={() =>
                          handleRoleChange(
                            user._id,
                            "writer"
                          )
                        }
                        className="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600"
                      >
                        Writer
                      </button>

                      <button
                        onClick={() =>
                          handleRoleChange(
                            user._id,
                            "editor"
                          )
                        }
                        className="px-3 py-1 rounded bg-yellow-500 text-white hover:bg-yellow-600"
                      >
                        Editor
                      </button>

                      <button
                        onClick={() =>
                          handleRoleChange(
                            user._id,
                            "admin"
                          )
                        }
                        className="px-3 py-1 rounded bg-purple-600 text-white hover:bg-purple-700"
                      >
                        Admin
                      </button>

                    </div>
                  </td> */}
                    <td className="p-4">
                      <select
                        value={user.role}
                        onChange={(e) =>
                          handleRoleChange(
                            user._id,
                            e.target.value as
                            | "reader"
                            | "writer"
                            | "editor"
                            | "admin"
                          )
                        }
                        className="px-3 py-2 border-2 border-black rounded-md bg-black text-emerald-200 focus:outline-none"
                      >
                        <option value="reader" className="">Reader</option>
                        <option value="writer">Writer</option>
                        <option value="editor">Editor</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex gap-2">

                        {user.isActive ? (
                          <button
                            onClick={() =>
                              handleDisable(
                                user._id
                              )
                            }
                            className="border-3 border-black hover:bg-black text-black hover:text-emerald-400 px-3 py-2 rounded"
                          >
                            Disable
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              handleEnable(
                                user._id
                              )
                            }
                            className="border-3 border-black hover:bg-black text-black hover:text-emerald-400 px-3 py-2 rounded"
                          >
                            Enable
                          </button>
                        )}

                        <button
                          onClick={() =>
                            handleDelete(
                              user._id
                            )
                          }
                          className="bg-emerald-600 border-3 border-black hover:bg-black text-black hover:text-emerald-400 px-3 py-2 rounded"
                        >
                          Delete
                        </button>

                      </div>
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

export default Users;
