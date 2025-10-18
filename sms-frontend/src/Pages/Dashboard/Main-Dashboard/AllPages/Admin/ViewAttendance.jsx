// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { FiSearch } from "react-icons/fi";

// const sampleAttendance = [
//   { id: 1, studentName: "John Doe", date: "2025-09-01", status: "Present" },
//   { id: 2, studentName: "Jane Smith", date: "2025-09-01", status: "Absent" },
//   { id: 3, studentName: "Michael Lee", date: "2025-09-01", status: "Late" },
//   { id: 4, studentName: "Emma Watson", date: "2025-09-02", status: "Present" },
//   { id: 5, studentName: "Chris Evans", date: "2025-09-02", status: "Absent" },
//   { id: 6, studentName: "Sophia Brown", date: "2025-09-02", status: "Present" },
// ];

// const statusColors = {
//   Present: "bg-green-100 text-green-800",
//   Absent: "bg-red-100 text-red-800",
//   Late: "bg-yellow-100 text-yellow-800",
// };

// const ViewAttendance = () => {
//   const [searchTerm, setSearchTerm] = useState("");

//   const filteredAttendance = sampleAttendance.filter((entry) =>
//     entry.studentName.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />

//       <div className="flex-1 p-6">
//         <h1 className="text-3xl font-bold text-blue-700 mb-6 border-b border-gray-300 pb-2">
//           Attendance
//         </h1>

//         {/* Search */}
//         <div className="flex items-center mb-6 w-full md:w-1/2 bg-white rounded-md px-3 py-2 border border-gray-200 shadow-sm">
//           <FiSearch className="text-gray-400 mr-2" />
//           <input
//             type="text"
//             placeholder="Search by student name..."
//             className="w-full outline-none text-gray-800 text-sm"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>

//         {/* Attendance Table */}
//         <div className="overflow-x-auto">
//           <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
//             <thead className="bg-blue-100 text-blue-800">
//               <tr>
//                 <th className="py-3 px-4 text-left">#</th>
//                 <th className="py-3 px-4 text-left">Student Name</th>
//                 <th className="py-3 px-4 text-left">Date</th>
//                 <th className="py-3 px-4 text-left">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredAttendance.map((entry, index) => (
//                 <tr
//                   key={entry.id}
//                   className="border-b border-gray-200 hover:bg-gray-50 transition"
//                 >
//                   <td className="py-3 px-4">{index + 1}</td>
//                   <td className="py-3 px-4 font-medium text-gray-800">
//                     {entry.studentName}
//                   </td>
//                   <td className="py-3 px-4 text-gray-600">{entry.date}</td>
//                   <td className="py-3 px-4">
//                     <span
//                       className={`px-2 py-1 rounded-full text-sm font-semibold ${
//                         statusColors[entry.status] || "bg-gray-100 text-gray-800"
//                       }`}
//                     >
//                       {entry.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//               {filteredAttendance.length === 0 && (
//                 <tr>
//                   <td colSpan="4" className="text-center py-6 text-gray-500">
//                     No records found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewAttendance;

// import React, { useState, useEffect } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { FiSearch } from "react-icons/fi";

// const sectionColors = {
//   A: "bg-blue-500",
//   B: "bg-green-500",
//   C: "bg-purple-500",
//   D: "bg-yellow-500",
// };

// const ViewAttendance = () => {
//   const [classes] = useState([
//     { id: "1", name: "Class 10", section: "A", totalStudents: 45, avgAttendance: 93 },
//     { id: "2", name: "Class 9", section: "B", totalStudents: 42, avgAttendance: 90 },
//     { id: "3", name: "Class 8", section: "A", totalStudents: 38, avgAttendance: 76 },
//     { id: "4", name: "Class 7", section: "C", totalStudents: 35, avgAttendance: 83 },
//     { id: "5", name: "Class 6", section: "B", totalStudents: 40, avgAttendance: 58 },
//   ]);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterSection, setFilterSection] = useState("");
//   const [animatedWidths, setAnimatedWidths] = useState({});

//   useEffect(() => {
//     // Animate bars on load
//     const timeout = setTimeout(() => {
//       const widths = {};
//       classes.forEach((cls) => {
//         widths[cls.id] = cls.avgAttendance;
//       });
//       setAnimatedWidths(widths);
//     }, 200);
//     return () => clearTimeout(timeout);
//   }, [classes]);

//   const filteredClasses = classes.filter(
//     (cls) =>
//       cls.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
//       (filterSection ? cls.section === filterSection : true)
//   );

//   const overallAvg =
//     classes.reduce((acc, cls) => acc + cls.avgAttendance, 0) / classes.length;
//   const highestAttendance = Math.max(...classes.map((cls) => cls.avgAttendance));

//   const getGradient = (percentage) => {
//     if (percentage < 50) {
//       return `linear-gradient(90deg, #ff4d4d ${percentage}%, #ff9999 ${percentage}%)`;
//     } else if (percentage < 80) {
//       return `linear-gradient(90deg, #ffb347 ${percentage}%, #ffdd00 ${percentage}%)`;
//     } else {
//       return `linear-gradient(90deg, #4ade80 ${percentage}%, #16a34a ${percentage}%)`;
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <div className="flex-1 p-6">
//         <h2 className="text-3xl font-bold text-black-700 mb-6">Class Attendance</h2>

//         {/* Summary */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//           <div className="bg-white rounded-2xl shadow-lg p-5 flex flex-col items-center">
//             <p className="text-gray-500 font-medium">Overall Average</p>
//             <p className="text-2xl font-bold text-black">{overallAvg.toFixed(1)}%</p>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-5 flex flex-col items-center">
//             <p className="text-gray-500 font-medium">Highest Attendance</p>
//             <p className="text-2xl font-bold text-black">{highestAttendance}%</p>
//           </div>
//           <div className="bg-white rounded-2xl shadow-lg p-5 flex flex-col items-center">
//             <p className="text-gray-500 font-medium">Total Classes</p>
//             <p className="text-2xl font-bold text-black">{classes.length}</p>
//           </div>
//         </div>

//         {/* Search & Filter */}
//         <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
//           <div className="flex items-center w-full md:w-1/2 bg-white rounded-xl shadow px-3 py-2">
//             <FiSearch className="text-gray-400 mr-2" />
//             <input
//               type="text"
//               placeholder="Search by class..."
//               className="w-full outline-none text-gray-700"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <select
//             value={filterSection}
//             onChange={(e) => setFilterSection(e.target.value)}
//             className="w-full md:w-1/4 bg-white rounded-xl shadow px-3 py-2 text-gray-700 focus:outline-none"
//           >
//             <option value="">All Sections</option>
//             {[...new Set(classes.map((cls) => cls.section))].map((sec) => (
//               <option key={sec} value={sec}>Section {sec}</option>
//             ))}
//           </select>
//         </div>

//         {/* Attendance Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredClasses.map((cls) => (
//             <div
//               key={cls.id}
//               className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition transform hover:-translate-y-1 cursor-pointer"
//             >
//               <div className="flex justify-between items-center mb-3">
//                 <h3 className="text-xl font-semibold text-black">{cls.name}</h3>
//                 <span
//                   className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold ${
//                     sectionColors[cls.section] || "bg-gray-500"
//                   }`}
//                 >
//                   Section {cls.section}
//                 </span>
//               </div>

//               <div className="mb-3">
//                 <div className="flex justify-between text-gray-700 text-sm mb-1">
//                   <span>Average Attendance</span>
//                   <span>{cls.avgAttendance}%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 h-3 rounded-full">
//                   <div
//                     className="h-3 rounded-full transition-all duration-1000"
//                     style={{
//                       width: `${animatedWidths[cls.id] || 0}%`,
//                       background: getGradient(cls.avgAttendance),
//                     }}
//                   ></div>
//                 </div>
//               </div>

//               <p className="text-gray-700 text-sm">
//                 <span className="font-semibold">Total Students:</span> {cls.totalStudents}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewAttendance;

import React, { useState, useEffect } from "react";
import Sidebar from "../../GlobalFiles/Sidebar";
import { FiSearch } from "react-icons/fi";

// Softer section colors
const sectionColors = {
  A: "bg-blue-400",
  B: "bg-green-400",
  C: "bg-purple-400",
  D: "bg-yellow-400",
};

const ViewAttendance = () => {
  const [classes] = useState([
    { id: "1", name: "Class 10", section: "A", totalStudents: 45, avgAttendance: 93 },
    { id: "2", name: "Class 9", section: "B", totalStudents: 42, avgAttendance: 90 },
    { id: "3", name: "Class 8", section: "A", totalStudents: 38, avgAttendance: 76 },
    { id: "4", name: "Class 7", section: "C", totalStudents: 35, avgAttendance: 83 },
    { id: "5", name: "Class 6", section: "B", totalStudents: 40, avgAttendance: 58 },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterSection, setFilterSection] = useState("");
  const [animatedWidths, setAnimatedWidths] = useState({});

  useEffect(() => {
    const timeout = setTimeout(() => {
      const widths = {};
      classes.forEach((cls) => {
        widths[cls.id] = cls.avgAttendance;
      });
      setAnimatedWidths(widths);
    }, 200);
    return () => clearTimeout(timeout);
  }, [classes]);

  const filteredClasses = classes.filter(
    (cls) =>
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterSection ? cls.section === filterSection : true)
  );

  const overallAvg =
    classes.reduce((acc, cls) => acc + cls.avgAttendance, 0) / classes.length;
  const highestAttendance = Math.max(...classes.map((cls) => cls.avgAttendance));

  // Softer gradient colors
  const getGradient = (percentage) => {
    if (percentage < 50) {
      return `linear-gradient(90deg, #f87171 ${percentage}%, #fecaca ${percentage}%)`; // soft red
    } else if (percentage < 80) {
      return `linear-gradient(90deg, #fbbf24 ${percentage}%, #fde68a ${percentage}%)`; // soft yellow
    } else {
      return `linear-gradient(90deg, #86efac ${percentage}%, #4ade80 ${percentage}%)`; // soft green
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-6">
        <h2 className="text-3xl font-bold text-black-700 mb-6">Class Attendance</h2>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center">
            <p className="text-gray-500 font-medium">Overall Average</p>
            <p className="text-2xl font-bold text-black">{overallAvg.toFixed(1)}%</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center">
            <p className="text-gray-500 font-medium">Highest Attendance</p>
            <p className="text-2xl font-bold text-black">{highestAttendance}%</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center">
            <p className="text-gray-500 font-medium">Total Classes</p>
            <p className="text-2xl font-bold text-black">{classes.length}</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2">
            <FiSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search by class..."
              className="w-full outline-none text-gray-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            value={filterSection}
            onChange={(e) => setFilterSection(e.target.value)}
            className="w-full md:w-1/4 bg-white rounded-lg shadow px-3 py-2 text-gray-700 focus:outline-none"
          >
            <option value="">All Sections</option>
            {[...new Set(classes.map((cls) => cls.section))].map((sec) => (
              <option key={sec} value={sec}>Section {sec}</option>
            ))}
          </select>
        </div>

        {/* Attendance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xl font-semibold text-black">{cls.name}</h3>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold ${
                    sectionColors[cls.section] || "bg-gray-400"
                  }`}
                >
                  Section {cls.section}
                </span>
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-gray-700 text-sm mb-1">
                  <span>Average Attendance</span>
                  <span>{cls.avgAttendance}%</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full">
                  <div
                    className="h-3 rounded-full transition-all duration-1000"
                    style={{
                      width: `${animatedWidths[cls.id] || 0}%`,
                      background: getGradient(cls.avgAttendance),
                    }}
                  ></div>
                </div>
              </div>

              <p className="text-gray-700 text-sm">
                <span className="font-semibold">Total Students:</span> {cls.totalStudents}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewAttendance;
