import React, { useState } from "react";
import {
  MdClose,
  MdPersonAdd,
  MdPerson,
  MdEmail,
  MdWork,
  MdBusiness,
  MdCalendarToday,
} from "react-icons/md";

const AddUserModal = ({ show, onHide, onAddUser, isDarkMode }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    department: "",
    joinDate: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "Product Manager",
    "Data Analyst",
    "DevOps Engineer",
    "Quality Assurance",
    "Marketing Manager",
    "HR Manager",
    "Sales Representative",
  ];

  const departments = [
    "Engineering",
    "Product",
    "Design",
    "Analytics",
    "Marketing",
    "Human Resources",
    "Sales",
    "Operations",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear specific error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.role) {
      newErrors.role = "Role is required";
    }

    if (!formData.department) {
      newErrors.department = "Department is required";
    }

    if (!formData.joinDate) {
      newErrors.joinDate = "Join date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      onAddUser(formData);
      setFormData({
        name: "",
        email: "",
        role: "",
        department: "",
        joinDate: new Date().toISOString().split("T")[0],
      });
      setErrors({});
      setLoading(false);
      onHide();
    }, 1000);
  };

  const handleClose = () => {
    if (!loading) {
      setFormData({
        name: "",
        email: "",
        role: "",
        department: "",
        joinDate: new Date().toISOString().split("T")[0],
      });
      setErrors({});
      onHide();
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity backdrop-blur-sm"
        onClick={handleClose}
      ></div>

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className={`relative w-full max-w-2xl rounded-2xl shadow-2xl transform transition-all animate-scale-in ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between p-6 border-b ${
              isDarkMode ? "border-gray-700" : "border-gray-200"
            }`}
          >
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <MdPersonAdd className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3
                  className={`text-xl font-bold ${
                    isDarkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Add New User
                </h3>
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Fill in the details to create a new user account
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              disabled={loading}
              className={`p-2 text-gray-400 rounded-lg transition-colors duration-200 ${
                isDarkMode
                  ? "hover:text-gray-300 hover:bg-gray-700"
                  : "hover:text-gray-600 hover:bg-gray-100"
              }`}
            >
              <MdClose className="w-6 h-6" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label
                    className={`flex items-center text-sm font-medium mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <MdPerson className="w-4 h-4 mr-2 text-blue-500" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      isDarkMode
                        ? "bg-gray-700 text-gray-100 placeholder-gray-400"
                        : "bg-white text-gray-900 placeholder-gray-500"
                    } ${
                      errors.name
                        ? "border-red-500 ring-2 ring-red-200"
                        : isDarkMode
                        ? "border-gray-600"
                        : "border-gray-300"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    className={`flex items-center text-sm font-medium mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <MdEmail className="w-4 h-4 mr-2 text-blue-500" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      isDarkMode
                        ? "bg-gray-700 text-gray-100 placeholder-gray-400"
                        : "bg-white text-gray-900 placeholder-gray-500"
                    } ${
                      errors.email
                        ? "border-red-500 ring-2 ring-red-200"
                        : isDarkMode
                        ? "border-gray-600"
                        : "border-gray-300"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Role */}
                <div>
                  <label
                    className={`flex items-center text-sm font-medium mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <MdWork className="w-4 h-4 mr-2 text-blue-500" />
                    Role *
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      isDarkMode
                        ? "bg-gray-700 text-gray-100"
                        : "bg-white text-gray-900"
                    } ${
                      errors.role
                        ? "border-red-500 ring-2 ring-red-200"
                        : isDarkMode
                        ? "border-gray-600"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">Select a role</option>
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                  {errors.role && (
                    <p className="mt-1 text-sm text-red-600">{errors.role}</p>
                  )}
                </div>

                {/* Department */}
                <div>
                  <label
                    className={`flex items-center text-sm font-medium mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <MdBusiness className="w-4 h-4 mr-2 text-blue-500" />
                    Department *
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      isDarkMode
                        ? "bg-gray-700 text-gray-100"
                        : "bg-white text-gray-900"
                    } ${
                      errors.department
                        ? "border-red-500 ring-2 ring-red-200"
                        : isDarkMode
                        ? "border-gray-600"
                        : "border-gray-300"
                    }`}
                  >
                    <option value="">Select a department</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  {errors.department && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.department}
                    </p>
                  )}
                </div>

                {/* Join Date */}
                <div className="md:col-span-2">
                  <label
                    className={`flex items-center text-sm font-medium mb-2 ${
                      isDarkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <MdCalendarToday className="w-4 h-4 mr-2 text-blue-500" />
                    Join Date *
                  </label>
                  <input
                    type="date"
                    name="joinDate"
                    value={formData.joinDate}
                    onChange={handleChange}
                    disabled={loading}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                      isDarkMode
                        ? "bg-gray-700 text-gray-100"
                        : "bg-white text-gray-900"
                    } ${
                      errors.joinDate
                        ? "border-red-500 ring-2 ring-red-200"
                        : isDarkMode
                        ? "border-gray-600"
                        : "border-gray-300"
                    }`}
                  />
                  {errors.joinDate && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.joinDate}
                    </p>
                  )}
                </div>

                {/* Preview */}
                {formData.name && formData.role && (
                  <div className="md:col-span-2">
                    <label
                      className={`block text-sm font-medium mb-2 ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Preview
                    </label>
                    <div
                      className={`rounded-xl p-4 border ${
                        isDarkMode
                          ? "bg-gradient-to-r from-gray-700 to-gray-700 border-gray-600"
                          : "bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200"
                      }`}
                    >
                      <div className="flex items-center">
                        <img
                          src={`https://ui-avatars.com/api/?name=${formData.name}&background=3b82f6&color=fff&size=48&rounded=true`}
                          alt="Preview"
                          className="w-12 h-12 rounded-full mr-3 shadow-lg"
                        />
                        <div>
                          <h4
                            className={`font-semibold ${
                              isDarkMode ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {formData.name}
                          </h4>
                          <p
                            className={`text-sm ${
                              isDarkMode ? "text-gray-400" : "text-gray-600"
                            }`}
                          >
                            {formData.role}{" "}
                            {formData.department && `• ${formData.department}`}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* Footer */}
          <div
            className={`flex justify-end space-x-3 p-6 border-t rounded-b-2xl ${
              isDarkMode
                ? "border-gray-700 bg-gray-750"
                : "border-gray-200 bg-gray-50"
            }`}
          >
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className={`px-6 py-2.5 border rounded-lg transition-colors duration-200 font-medium ${
                isDarkMode
                  ? "text-gray-300 bg-gray-700 hover:bg-gray-600 border-gray-600"
                  : "text-gray-700 bg-white hover:bg-gray-100 border-gray-300"
              }`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  Adding User...
                </>
              ) : (
                <>
                  <MdPersonAdd className="w-5 h-5 mr-2" />
                  Add User
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddUserModal;
