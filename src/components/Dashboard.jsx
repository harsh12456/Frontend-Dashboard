import React, { useState } from "react";
import {
  MdPerson,
  MdEmail,
  MdWork,
  MdBusiness,
  MdSearch,
  MdAdd,
  MdFilterList,
  MdPeople,
  MdTrendingUp,
  MdGroup,
  MdSchedule,
  MdMoreVert,
  MdDashboard,
  MdAnalytics,
  MdSettings,
  MdNotifications,
  MdAccountCircle,
  MdLogout,
  MdExpandMore,
} from "react-icons/md";
import { FaUsers, FaUserCheck, FaUserClock, FaChartLine } from "react-icons/fa";
import UserList from "./UserList";
import AddUserModal from "./AddUserModal";
import ThemeToggle from "./ThemeToggle";

const Dashboard = ({ isDarkMode, setIsDarkMode, onLogout }) => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@company.com",
      role: "Frontend Developer",
      department: "Engineering",
      joinDate: "2023-01-15",
      status: "Active",
      phone: "+1 (555) 123-4567",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@company.com",
      role: "UI/UX Designer",
      department: "Design",
      joinDate: "2023-02-20",
      status: "Active",
      phone: "+1 (555) 234-5678",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.johnson@company.com",
      role: "Backend Developer",
      department: "Engineering",
      joinDate: "2023-03-10",
      status: "Active",
      phone: "+1 (555) 345-6789",
    },
    {
      id: 4,
      name: "Sarah Wilson",
      email: "sarah.wilson@company.com",
      role: "Product Manager",
      department: "Product",
      joinDate: "2023-04-05",
      status: "Active",
      phone: "+1 (555) 456-7890",
    },
    {
      id: 5,
      name: "David Brown",
      email: "david.brown@company.com",
      role: "Data Analyst",
      department: "Analytics",
      joinDate: "2023-05-12",
      status: "Active",
      phone: "+1 (555) 567-8901",
    },
    {
      id: 6,
      name: "Emily Davis",
      email: "emily.davis@company.com",
      role: "DevOps Engineer",
      department: "Engineering",
      joinDate: "2023-06-18",
      status: "Active",
      phone: "+1 (555) 678-9012",
    },
    {
      id: 7,
      name: "Alex Chen",
      email: "alex.chen@company.com",
      role: "Full Stack Developer",
      department: "Engineering",
      joinDate: "2023-07-22",
      status: "Active",
      phone: "+1 (555) 789-0123",
    },
    {
      id: 8,
      name: "Lisa Rodriguez",
      email: "lisa.rodriguez@company.com",
      role: "Marketing Manager",
      department: "Marketing",
      joinDate: "2023-08-15",
      status: "Active",
      phone: "+1 (555) 890-1234",
    },
    {
      id: 9,
      name: "Tom Anderson",
      email: "tom.anderson@company.com",
      role: "Quality Assurance",
      department: "Engineering",
      joinDate: "2023-09-10",
      status: "Active",
      phone: "+1 (555) 901-2345",
    },
    {
      id: 10,
      name: "Maria Garcia",
      email: "maria.garcia@company.com",
      role: "HR Manager",
      department: "Human Resources",
      joinDate: "2023-10-05",
      status: "Active",
      phone: "+1 (555) 012-3456",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);

  // Dashboard stats
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const departments = [...new Set(users.map((user) => user.department))].length;
  const newUsersThisMonth = users.filter((user) => {
    const joinDate = new Date(user.joinDate);
    const now = new Date();
    return (
      joinDate.getMonth() === now.getMonth() &&
      joinDate.getFullYear() === now.getFullYear()
    );
  }).length;

  // Filter users based on search and filters
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment =
      filterDepartment === "" || user.department === filterDepartment;
    const matchesRole = filterRole === "" || user.role === filterRole;

    return matchesSearch && matchesDepartment && matchesRole;
  });

  const handleAddUser = (newUserData) => {
    const newUser = {
      ...newUserData,
      id: Math.max(...users.map((u) => u.id), 0) + 1,
      status: "Active",
      phone: "+1 (555) 000-0000", // Default phone
    };
    setUsers((prev) => [...prev, newUser]);
    setShowAddModal(false);
  };

  const handleDeleteUser = (userId) => {
    setUsers((prev) => prev.filter((user) => user.id !== userId));
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      onLogout();
    }
    setShowSettingsDropdown(false);
  };

  const departments_list = [...new Set(users.map((user) => user.department))];
  const roles_list = [...new Set(users.map((user) => user.role))];

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDarkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      {/* Navigation Header */}
      <nav
        className={`shadow-sm border-b ${
          isDarkMode
            ? "bg-gray-800 border-gray-700"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Logo & Title */}
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <MdDashboard className="w-5 h-5 text-white" />
                </div>
                <h1
                  className={`text-xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Dashboard
                </h1>
              </div>
            </div>

            {/* Right side - Actions */}
            <div className="flex items-center space-x-4">
              <ThemeToggle
                isDarkMode={isDarkMode}
                setIsDarkMode={setIsDarkMode}
              />

              <button
                className={`p-2 text-gray-400 rounded-lg transition-colors duration-200 ${
                  isDarkMode
                    ? "hover:text-gray-300 hover:bg-gray-700"
                    : "hover:text-gray-600 hover:bg-gray-100"
                }`}
              >
                <MdNotifications className="w-5 h-5" />
              </button>

              {/* Settings Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}
                  className={`p-2 text-gray-400 rounded-lg transition-colors duration-200 ${
                    isDarkMode
                      ? "hover:text-gray-300 hover:bg-gray-700"
                      : "hover:text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <MdSettings className="w-5 h-5" />
                </button>

                {showSettingsDropdown && (
                  <div
                    className={`absolute right-0 top-full mt-2 w-48 rounded-lg shadow-lg z-50 animate-fade-in ${
                      isDarkMode
                        ? "bg-gray-700 border border-gray-600"
                        : "bg-white border border-gray-200"
                    }`}
                  >
                    <div className="py-1">
                      <button
                        className={`flex items-center w-full px-4 py-2 text-sm ${
                          isDarkMode
                            ? "text-gray-300 hover:bg-gray-600"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <MdAccountCircle className="w-4 h-4 mr-3" />
                        Profile Settings
                      </button>
                      <button
                        className={`flex items-center w-full px-4 py-2 text-sm ${
                          isDarkMode
                            ? "text-gray-300 hover:bg-gray-600"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <MdSettings className="w-4 h-4 mr-3" />
                        Preferences
                      </button>
                      <hr
                        className={`my-1 ${
                          isDarkMode ? "border-gray-600" : "border-gray-200"
                        }`}
                      />
                      <button
                        onClick={handleLogout}
                        className={`flex items-center w-full px-4 py-2 text-sm text-red-600 ${
                          isDarkMode ? "hover:bg-red-900/20" : "hover:bg-red-50"
                        }`}
                      >
                        <MdLogout className="w-4 h-4 mr-3" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center">
                <img
                  src="https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff&size=32&rounded=true"
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div
            className={`rounded-xl shadow-sm p-6 ${
              isDarkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                  isDarkMode ? "bg-blue-900" : "bg-blue-100"
                }`}
              >
                <FaUsers
                  className={`w-6 h-6 ${
                    isDarkMode ? "text-blue-400" : "text-blue-600"
                  }`}
                />
              </div>
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Total Users
                </p>
                <p
                  className={`text-2xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {totalUsers}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl shadow-sm p-6 ${
              isDarkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                  isDarkMode ? "bg-green-900" : "bg-green-100"
                }`}
              >
                <FaUserCheck
                  className={`w-6 h-6 ${
                    isDarkMode ? "text-green-400" : "text-green-600"
                  }`}
                />
              </div>
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Active Users
                </p>
                <p
                  className={`text-2xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {activeUsers}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl shadow-sm p-6 ${
              isDarkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                  isDarkMode ? "bg-purple-900" : "bg-purple-100"
                }`}
              >
                <MdBusiness
                  className={`w-6 h-6 ${
                    isDarkMode ? "text-purple-400" : "text-purple-600"
                  }`}
                />
              </div>
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Departments
                </p>
                <p
                  className={`text-2xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {departments}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl shadow-sm p-6 ${
              isDarkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white border border-gray-200"
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${
                  isDarkMode ? "bg-orange-900" : "bg-orange-100"
                }`}
              >
                <FaUserClock
                  className={`w-6 h-6 ${
                    isDarkMode ? "text-orange-400" : "text-orange-600"
                  }`}
                />
              </div>
              <div>
                <p
                  className={`text-sm font-medium ${
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  New This Month
                </p>
                <p
                  className={`text-2xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {newUsersThisMonth}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div
          className={`rounded-xl shadow-sm p-6 mb-6 ${
            isDarkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div>
              <h2
                className={`text-2xl font-bold mb-2 ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                User Management
              </h2>
              <p
                className={`${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                Manage your team members and their roles. Total:{" "}
                {filteredUsers.length} users
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 font-medium ${
                  isDarkMode
                    ? "text-gray-300 bg-gray-700 hover:bg-gray-600"
                    : "text-gray-700 bg-gray-100 hover:bg-gray-200"
                }`}
              >
                <MdFilterList className="w-5 h-5 mr-2" />
                Filters
              </button>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <MdAdd className="w-5 h-5 mr-2" />
                Add User
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-6">
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search users by name, email, or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  isDarkMode
                    ? "border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400"
                    : "border-gray-300 bg-white text-gray-900 placeholder-gray-500"
                }`}
              />
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div
              className={`mt-4 p-4 rounded-lg animate-fade-in ${
                isDarkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Department
                  </label>
                  <select
                    value={filterDepartment}
                    onChange={(e) => setFilterDepartment(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 ${
                      isDarkMode
                        ? "bg-gray-800 border-gray-600 text-gray-100"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <option value="">All Departments</option>
                    {departments_list.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className={`block text-sm font-medium mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Role
                  </label>
                  <select
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 ${
                      isDarkMode
                        ? "bg-gray-800 border-gray-600 text-gray-100"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <option value="">All Roles</option>
                    {roles_list.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User List */}
        <div
          className={`rounded-xl shadow-sm p-6 ${
            isDarkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
          }`}
        >
          <UserList
            users={filteredUsers}
            onDeleteUser={handleDeleteUser}
            isDarkMode={isDarkMode}
          />
        </div>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        show={showAddModal}
        onHide={() => setShowAddModal(false)}
        onAddUser={handleAddUser}
        isDarkMode={isDarkMode}
      />

      {/* Click outside to close settings dropdown */}
      {showSettingsDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowSettingsDropdown(false)}
        ></div>
      )}
    </div>
  );
};

export default Dashboard;
