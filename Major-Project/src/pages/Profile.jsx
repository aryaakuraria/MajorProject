import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { setUser } from "../redux/slices/authSlice";
import Navbar from "../components/shared/Navbar";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const fileInputRef = useRef();

  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  // Edit form state
  const [fullname, setFullname] = useState(user?.fullname || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || "");
  const [bio, setBio] = useState(user?.profile?.bio || "");
  const [skills, setSkills] = useState(user?.profile?.skills?.join(", ") || "");

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/v1/application/get",
          {
            withCredentials: true,
          },
        );
        if (res.data.success) setAppliedJobs(res.data.application);
      } catch (err) {
        console.error("Failed to fetch applied jobs:", err);
      } finally {
        setLoadingJobs(false);
      }
    };
    fetchAppliedJobs();
  }, []);

  const handleEditSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("fullname", fullname);
      formData.append("email", email);
      formData.append("phoneNumber", phoneNumber);
      formData.append("bio", bio);
      formData.append("skills", skills);

      const res = await axios.post(
        "http://localhost:3000/api/v1/user/profile/update",
        formData,
        { withCredentials: true },
      );
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        setShowEditModal(false);
        alert("Profile updated successfully!");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingResume(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("fullname", user?.fullname || "");
      formData.append("email", user?.email || "");
      formData.append("phoneNumber", user?.phoneNumber || "");

      const res = await axios.post(
        "http://localhost:3000/api/v1/user/profile/update",
        formData,
        { withCredentials: true },
      );
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        alert("Resume uploaded successfully!");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to upload resume");
    } finally {
      setUploadingResume(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Profile Card */}
        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 mb-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center text-3xl font-bold text-purple-600">
              {user?.fullname?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {user?.fullname}
              </h1>
              <p className="text-gray-500">
                {user?.profile?.bio || "No bio added yet"}
              </p>
              <p className="text-gray-400 text-sm mt-1">
                {user?.email} · {user?.phoneNumber}
              </p>
            </div>
            <button
              onClick={() => {
                setFullname(user?.fullname || "");
                setEmail(user?.email || "");
                setPhoneNumber(user?.phoneNumber || "");
                setBio(user?.profile?.bio || "");
                setSkills(user?.profile?.skills?.join(", ") || "");
                setShowEditModal(true);
              }}
              className="ml-auto border border-purple-600 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50"
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* Skills */}
        {user?.role === "student" && (
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Skills</h2>
            <div className="flex gap-2 flex-wrap">
              {user?.profile?.skills?.length > 0 ? (
                user.profile.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-gray-400">
                  No skills added yet — click Edit Profile to add skills
                </p>
              )}
            </div>
          </div>
        )}

        {/* Resume */}
        {user?.role === "student" && (
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Resume</h2>
            <div className="flex items-center justify-between">
              {user?.profile?.resume ? (
                <a
                  href={user.profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="text-purple-600 hover:underline"
                >
                  {user.profile.resumeOriginalName || "View Resume"}
                </a>
              ) : (
                <p className="text-gray-400">No resume uploaded</p>
              )}
              <div>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  ref={fileInputRef}
                  onChange={handleResumeUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current.click()}
                  disabled={uploadingResume}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60"
                >
                  {uploadingResume ? "Uploading..." : "Upload Resume"}
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Applied Jobs */}
        {user?.role === "student" && (
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Applied Jobs
              <span className="ml-2 bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full text-sm font-normal">
                {appliedJobs.length}
              </span>
            </h2>
            {loadingJobs ? (
              <p className="text-gray-400">Loading...</p>
            ) : appliedJobs.length === 0 ? (
              <p className="text-gray-400">No applications yet</p>
            ) : (
              <div className="space-y-4">
                {appliedJobs.map((app) => (
                  <div
                    key={app._id}
                    className="flex justify-between items-center border border-gray-100 p-4 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                        {app.job?.title}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {app.job?.company?.name}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        app.status === "accepted"
                          ? "bg-green-100 text-green-700"
                          : app.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {app.status?.charAt(0).toUpperCase() +
                        app.status?.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Edit Profile
            </h2>
            <form onSubmit={handleEditSave}>
              <div className="mb-4">
                <label className="block text-gray-600 mb-1">Full Name</label>
                <input
                  type="text"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-600 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-600 mb-1">Bio</label>
                <textarea
                  rows="3"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-600 mb-1">
                  Skills{" "}
                  <span className="text-gray-400 text-sm">
                    (comma separated)
                  </span>
                </label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g. React, Node.js, MongoDB"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
