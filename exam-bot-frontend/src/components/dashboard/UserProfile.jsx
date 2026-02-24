import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Camera, Save } from "lucide-react";

export default function UserProfile() {
  const { user } = useContext(AuthContext);
  const [fullName, setFullName] = useState(
    `${user?.first_name || ""} ${user?.last_name || ""}`
  );
  const [email, setEmail] = useState(user?.email || "");
  const [bio, setBio] = useState(
    "Computer Science student passionate about learning with AI"
  );

  const saveChanges = () => {
    // Here you would call your update API
    console.log({ fullName, email, bio });
    alert("Profile updated successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-8">
      {/* Profile Card */}
      <div className="bg-gray-50 rounded-2xl shadow p-6 border">
        <h3 className="font-semibold text-lg mb-6">Profile Information</h3>
        <p className="text-sm text-gray-500 mb-6">
          Update your personal information and profile settings
        </p>

        <div className="flex items-center space-x-6 mb-6">
          {/* Avatar */}
          <div className="relative w-20 h-20">
            <img
              src={`https://ui-avatars.com/api/?name=${user?.username}&background=2563eb&color=fff`}
              alt="avatar"
              className="w-20 h-20 rounded-full border shadow"
            />
          </div>
          <div>
            <p className="font-medium">{user?.username}</p>
            <p className="text-sm text-gray-500">Change your avatar</p>
          </div>
        </div>

        {/* Editable Fields */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Full Name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email</label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Bio</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={saveChanges}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-50 rounded-2xl shadow p-6 border">
        <h3 className="font-semibold text-lg mb-2">Study Statistics</h3>
        <p className="text-sm text-gray-500 mb-6">
          Your learning progress and achievements
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatBox number="156" label="Questions Asked" />
          <StatBox number="42" label="Summaries Generated" />
          <StatBox number="18" label="Documents Uploaded" />
          <StatBox number="12" label="Days Active" />
        </div>
      </div>
    </div>
  );
}

function StatBox({ number, label }) {
  return (
    <div className="bg-white rounded-xl border p-4 shadow-sm text-center">
      <div className="text-2xl font-bold text-blue-600">{number}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
