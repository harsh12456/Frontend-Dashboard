import React, { useState } from "react";
import {
  MdPerson,
  MdEmail,
  MdWork,
  MdBusiness,
  MdCalendarToday,
  MdMoreVert,
  MdEdit,
  MdVisibility,
  MdDelete,
  MdPhone,
  MdFiberManualRecord,
  MdPeople,
} from "react-icons/md";

const UserList = ({ users, onDeleteUser, isDarkMode }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showDropdown, setShowDropdown] = useState(null);
  const usersPerPage = 6;

  // Calculate pagination
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const handleDeleteUser = (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete ${userName}?`)) {
      onDeleteUser(userId);
      // If we're on the last page and it becomes empty, go to previous page
      if (currentUsers.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
    setShowDropdown(null);
  };

  const getRoleColor = (role, isDarkMode) => {
    const roleColorMap = {
      "Frontend Developer": {
        light: "bg-blue-100 text-blue-700",
        dark: "bg-blue-900 text-blue-300",
      },
      "Backend Developer": {
        light: "bg-green-100 text-green-700",
        dark: "bg-green-900 text-green-300",
      },
      "Full Stack Developer": {
        light: "bg-purple-100 text-purple-700",
        dark: "bg-purple-900 text-purple-300",
      },
      "UI/UX Designer": {
        light: "bg-pink-100 text-pink-700",
        dark: "bg-pink-900 text-pink-300",
      },
      "Product Manager": {
        light: "bg-red-100 text-red-700",
        dark: "bg-red-900 text-red-300",
      },
      "Data Analyst": {
        light: "bg-gray-100 text-gray-700",
        dark: "bg-gray-700 text-gray-300",
      },
      "DevOps Engineer": {
        light: "bg-indigo-100 text-indigo-700",
        dark: "bg-indigo-900 text-indigo-300",
      },
      "Quality Assurance": {
        light: "bg-yellow-100 text-yellow-700",
        dark: "bg-yellow-900 text-yellow-300",
      },
      "Marketing Manager": {
        light: "bg-orange-100 text-orange-700",
        dark: "bg-orange-900 text-orange-300",
      },
      "HR Manager": {
        light: "bg-emerald-100 text-emerald-700",
        dark: "bg-emerald-900 text-emerald-300",
      },
      "Sales Representative": {
        light: "bg-cyan-100 text-cyan-700",
        dark: "bg-cyan-900 text-cyan-300",
      },
      Administrator: {
        light: "bg-red-100 text-red-700",
        dark: "bg-red-900 text-red-300",
      },
    };

    const colors = roleColorMap[role] || {
      light: "bg-gray-100 text-gray-700",
      dark: "bg-gray-700 text-gray-300",
    };

    return isDarkMode ? colors.dark : colors.light;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (users.length === 0) {
    return (
      <div className="text-center py-16">
        <div
          className={`mb-4 ${isDarkMode ? "text-gray-500" : "text-gray-400"}`}
        >
          <MdPeople className="w-16 h-16 mx-auto mb-4" />
          <h5
            className={`text-xl font-semibold mb-2 ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            No users found
          </h5>
          <p className={`${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
            Try adjusting your search criteria or add new users to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* User Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {currentUsers.map((user) => (
          <div
            key={user.id}
            className={`rounded-xl shadow-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group animate-fade-in ${
              isDarkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="p-6">
              {/* User Avatar & Basic Info */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="relative">
                    <img
                      src={`https://ui-avatars.com/api/?name=${
                        user.name
                      }&background=${
                        isDarkMode ? "6b7280" : "3b82f6"
                      }&color=fff&size=64&rounded=true`}
                      alt={user.name}
                      className="w-16 h-16 rounded-full border-3 border-white shadow-md"
                    />
                    <div
                      className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"
                      title="Active User"
                    ></div>
                  </div>
                  <div className="ml-4">
                    <h6
                      className={`font-bold mb-1 ${
                        isDarkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {user.name}
                    </h6>
                    <p
                      className={`text-sm ${
                        isDarkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* Actions Dropdown */}
                <div className="relative">
                  <button
                    onClick={() =>
                      setShowDropdown(showDropdown === user.id ? null : user.id)
                    }
                    className={`p-2 text-gray-400 rounded-lg transition-colors duration-200 ${
                      isDarkMode
                        ? "hover:text-gray-300 hover:bg-gray-700"
                        : "hover:text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <MdMoreVert className="w-5 h-5" />
                  </button>

                  {showDropdown === user.id && (
                    <div
                      className={`absolute right-0 top-full mt-2 w-48 rounded-lg shadow-lg border z-10 animate-fade-in ${
                        isDarkMode
                          ? "bg-gray-700 border-gray-600"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <div className="py-1">
                        <button
                          className={`flex items-center w-full px-4 py-2 text-sm transition-colors ${
                            isDarkMode
                              ? "text-gray-300 hover:bg-gray-600"
                              : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          <MdEdit className="w-4 h-4 mr-3" />
                          Edit User
                        </button>
                        <button
                          className={`flex items-center w-full px-4 py-2 text-sm transition-colors ${
                            isDarkMode
                              ? "text-gray-300 hover:bg-gray-600"
                              : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          <MdVisibility className="w-4 h-4 mr-3" />
                          View Details
                        </button>
                        <hr
                          className={`my-1 ${
                            isDarkMode ? "border-gray-600" : "border-gray-200"
                          }`}
                        />
                        <button
                          onClick={() => handleDeleteUser(user.id, user.name)}
                          className={`flex items-center w-full px-4 py-2 text-sm text-red-600 transition-colors ${
                            isDarkMode
                              ? "hover:bg-red-900/20"
                              : "hover:bg-red-50"
                          }`}
                        >
                          <MdDelete className="w-4 h-4 mr-3" />
                          Delete User
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Role Badge */}
              <div className="mb-4">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(
                    user.role,
                    isDarkMode
                  )}`}
                >
                  <MdWork className="w-4 h-4 mr-2" />
                  {user.role}
                </span>
              </div>

              {/* User Details */}
              <div className="space-y-2 text-sm">
                {user.department && (
                  <div
                    className={`flex items-center ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    <MdBusiness className="w-4 h-4 mr-3 text-blue-500" />
                    <span>{user.department}</span>
                  </div>
                )}

                <div
                  className={`flex items-center ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  <MdCalendarToday className="w-4 h-4 mr-3 text-green-500" />
                  <span>Joined {formatDate(user.joinDate)}</span>
                </div>

                <div
                  className={`flex items-center ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  <MdFiberManualRecord
                    className={`w-4 h-4 mr-3 ${
                      user.status === "Active"
                        ? "text-green-500"
                        : "text-yellow-500"
                    }`}
                  />
                  <span>{user.status || "Active"}</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div
                className={`mt-4 pt-4 border-t ${
                  isDarkMode ? "border-gray-600" : "border-gray-200"
                }`}
              >
                <div className="flex gap-2">
                  <button
                    className={`flex-1 flex items-center justify-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      isDarkMode
                        ? "text-blue-400 bg-blue-900/20 hover:bg-blue-900/30"
                        : "text-blue-600 bg-blue-50 hover:bg-blue-100"
                    }`}
                  >
                    <MdEmail className="w-4 h-4 mr-2" />
                    Email
                  </button>
                  <button
                    className={`flex-1 flex items-center justify-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      isDarkMode
                        ? "text-green-400 bg-green-900/20 hover:bg-green-900/30"
                        : "text-green-600 bg-green-50 hover:bg-green-100"
                    }`}
                  >
                    <MdPhone className="w-4 h-4 mr-2" />
                    Call
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex items-center px-3 py-2 text-sm font-medium border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${
                isDarkMode
                  ? "text-gray-500 bg-gray-800 border-gray-600 hover:bg-gray-700"
                  : "text-gray-500 bg-white border-gray-300 hover:bg-gray-50"
              }`}
            >
              <svg
                className="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Previous
            </button>

            <div className="flex items-center space-x-1">
              {[...Array(totalPages)].map((_, index) => {
                const page = index + 1;
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                      currentPage === page
                        ? "bg-blue-500 text-white shadow-md"
                        : isDarkMode
                        ? "text-gray-300 bg-gray-800 border border-gray-600 hover:bg-gray-700"
                        : "text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`flex items-center px-3 py-2 text-sm font-medium border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${
                isDarkMode
                  ? "text-gray-500 bg-gray-800 border-gray-600 hover:bg-gray-700"
                  : "text-gray-500 bg-white border-gray-300 hover:bg-gray-50"
              }`}
            >
              Next
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          <div
            className={`text-sm ${
              isDarkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            Showing {indexOfFirstUser + 1}-
            {Math.min(indexOfLastUser, users.length)} of {users.length} users
          </div>
        </div>
      )}

      {/* Click outside to close dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowDropdown(null)}
        ></div>
      )}
    </div>
  );
};

export default UserList;
