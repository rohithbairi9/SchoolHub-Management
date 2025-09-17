

// import React, { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const notify = (text) => toast(text);

// const AddTeacher = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const editId = new URLSearchParams(location.search).get("edit");

//   const [loading, setLoading] = useState(false);
//   const [teachersCount, setTeachersCount] = useState(0);

//   // 🔹 Fetch teacher count
//   const fetchTeacherCount = async () => {
//     try {
//       const res = await fetch("http://localhost:7000/teachers/count");
//       const data = await res.json();
//       setTeachersCount(data.count || 0);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchTeacherCount();
//   }, []);

//   const getDefaultTeacherID = () => {
//     const id = (teachersCount + 1).toString().padStart(3, "0");
//     return `T${id}`;
//   };

//   const initData = {
//     teacherName: "",
//     age: "",
//     mobile: "",
//     email: "",
//     gender: "",
//     DOB: "",
//     address: "",
//     education: "",
//     subject: "",
//     teacherID: getDefaultTeacherID(),
//     password: "",
//     details: "",
//   };

//   const [TeacherValue, setTeacherValue] = useState(initData);

//   // 🔹 Update teacherID whenever count changes
//   useEffect(() => {
//     if (!editId) {
//       setTeacherValue((prev) => ({
//         ...prev,
//         teacherID: getDefaultTeacherID(),
//         password: `${getDefaultTeacherID()}123`, // auto password rule
//       }));
//     }
//   }, [teachersCount, editId]);

//   // Fetch data if editing
//   useEffect(() => {
//     if (editId) {
//       fetch(`http://localhost:7000/teachers/${editId}`)
//         .then((res) => res.json())
//         .then((data) => setTeacherValue(data))
//         .catch(() => notify("Failed to fetch teacher data"));
//     }
//   }, [editId]);

//   const HandleTeacherChange = (e) => {
//     const { name, value } = e.target;
//     setTeacherValue((prev) => ({ ...prev, [name]: value }));
//   };

//   const HandleTeacherSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const url = editId
//         ? `http://localhost:7000/teachers/${editId}`
//         : "http://localhost:7000/teachers/register";
//       const method = editId ? "PATCH" : "POST";

//       const res = await fetch(url, {
//         method,
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(TeacherValue),
//       });

//       const data = await res.json();
//       setLoading(false);

//       if (data.message?.includes("exists")) return notify(data.message);

//       notify(editId ? "Teacher updated successfully!" : "Teacher added successfully!");

//       // 🔹 Refresh count after successful add
//       if (!editId) {
//         await fetchTeacherCount();
//       }

//       navigate("/teachers");
//     } catch (err) {
//       setLoading(false);
//       notify("Network Error");
//     }
//   };

//   return (
//     <>
//       <ToastContainer />
//       <div className="flex min-h-screen bg-gray-100">
//         <Sidebar />
//         <div className="flex-1 p-6">
//           <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10">
//             <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
//               {editId ? "Edit Teacher" : "Add Teacher"}
//             </h1>

//             <form onSubmit={HandleTeacherSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Teacher ID (read-only) */}
//               <div className="md:col-span-2">
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">
//                   Teacher ID
//                 </label>
//                 <input
//                   type="text"
//                   name="teacherID"
//                   value={TeacherValue.teacherID}
//                   readOnly
//                   className="w-full p-3 border border-gray-300 rounded bg-gray-100"
//                 />
//               </div>

//               {/* Name */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
//                 <input
//                   type="text"
//                   name="teacherName"
//                   value={TeacherValue.teacherName || ""}
//                   onChange={HandleTeacherChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded"
//                 />
//               </div>

//               {/* Email */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={TeacherValue.email || ""}
//                   onChange={HandleTeacherChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded"
//                 />
//               </div>

//               {/* Education */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Education</label>
//                 <input
//                   type="text"
//                   name="education"
//                   value={TeacherValue.education || ""}
//                   onChange={HandleTeacherChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded"
//                 />
//               </div>

//               {/* Subject */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
//                 <input
//                   type="text"
//                   name="subject"
//                   value={TeacherValue.subject || ""}
//                   onChange={HandleTeacherChange}
//                   required
//                   className="w-full p-3 border border-gray-300 rounded"
//                 />
//               </div>

//               {/* Submit Button */}
//               <div className="md:col-span-2 flex gap-4">
//                 <button
//                   type="submit"
//                   className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
//                 >
//                   {loading ? "Loading..." : editId ? "Update Teacher" : "Add Teacher"}
//                 </button>

//                 {/* 🔹 Back button */}
//                 <button
//                   type="button"
//                   onClick={() => navigate("/teachers")}
//                   className="flex-1 py-3 bg-gray-400 text-white font-semibold rounded hover:bg-gray-500 transition"
//                 >
//                   Back
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AddTeacher;

import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../../GlobalFiles/Sidebar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const notify = (text) => toast(text);

const AddTeacher = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editId = new URLSearchParams(location.search).get("edit");

  const [loading, setLoading] = useState(false);
  const [teachersCount, setTeachersCount] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);

  // Fetch teacher count
  const fetchTeacherCount = async () => {
    try {
      const res = await fetch("http://localhost:7000/teachers/count");
      const data = await res.json();
      setTeachersCount(data.count || 0);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeacherCount();
  }, []);

  const getDefaultTeacherID = () => {
    const id = (teachersCount + 1).toString().padStart(3, "0");
    return `T${id}`;
  };

  const initData = {
    teacherName: "",
    email: "",
    education: "",
    subject: "",
    teacherID: getDefaultTeacherID(),
    password: "",
  };

  const [TeacherValue, setTeacherValue] = useState(initData);

  useEffect(() => {
    if (!editId) {
      setTeacherValue((prev) => ({
        ...prev,
        teacherID: getDefaultTeacherID(),
        password: `${getDefaultTeacherID()}123`,
      }));
    }
  }, [teachersCount, editId]);

  useEffect(() => {
    if (editId) {
      fetch(`http://localhost:7000/teachers/${editId}`)
        .then((res) => res.json())
        .then((data) => setTeacherValue(data))
        .catch(() => notify("Failed to fetch teacher data"));
    }
  }, [editId]);

  const HandleTeacherChange = (e) => {
    const { name, value } = e.target;
    setTeacherValue((prev) => ({ ...prev, [name]: value }));
  };

  const HandleTeacherSubmit = async () => {
    setLoading(true);
    try {
      const url = editId
        ? `http://localhost:7000/teachers/${editId}`
        : "http://localhost:7000/teachers/register";
      const method = editId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(TeacherValue),
      });

      const data = await res.json();
      setLoading(false);

      if (data.message?.includes("exists")) return notify(data.message);

      notify(editId ? "Teacher updated successfully!" : "Teacher added successfully!");

      if (!editId) {
        await fetchTeacherCount();
      }

      navigate("/teachers");
    } catch (err) {
      setLoading(false);
      notify("Network Error");
    }
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  return (
    <>
      <ToastContainer />
      <div className="flex min-h-screen bg-gray-50 text-sm">
        <Sidebar />
        {/* Centered form */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6">
            <h1 className="text-2xl font-bold text-blue-700 mb-6 text-center">
              {editId ? "Edit Teacher" : "Add Teacher"}
            </h1>

            <form onSubmit={handleConfirm} className="space-y-4">
              {/* Teacher ID */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Teacher ID
                </label>
                <input
                  type="text"
                  name="teacherID"
                  value={TeacherValue.teacherID}
                  readOnly
                  className="w-full p-2 border border-gray-300 rounded bg-gray-100 text-sm"
                />
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="teacherName"
                  value={TeacherValue.teacherName || ""}
                  onChange={HandleTeacherChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded text-sm"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={TeacherValue.email || ""}
                  onChange={HandleTeacherChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded text-sm"
                />
              </div>

              {/* Education */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Education
                </label>
                <input
                  type="text"
                  name="education"
                  value={TeacherValue.education || ""}
                  onChange={HandleTeacherChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded text-sm"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={TeacherValue.subject || ""}
                  onChange={HandleTeacherChange}
                  required
                  className="w-full p-2 border border-gray-300 rounded text-sm"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                >
                  {loading ? "Loading..." : editId ? "Update" : "Add"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/teachers")}
                  className="flex-1 py-2 bg-gray-400 text-white text-sm rounded hover:bg-gray-500 transition"
                >
                  Back
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full text-center">
            <h2 className="text-lg font-semibold mb-4">Confirm Action</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to {editId ? "update" : "add"} this teacher?
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConfirm(false);
                  HandleTeacherSubmit();
                }}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddTeacher;

