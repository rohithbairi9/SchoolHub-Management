// const MyAttendance = () => {
//     return <div>MyAttendance Page</div>;
//   };
//   export default MyAttendance;


import React, { useState, useEffect } from "react";
import Sidebar from "../../GlobalFiles/Sidebar";

const MyAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [filteredAttendance, setFilteredAttendance] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState("All");

  const [student, setStudent] = useState({
    name: "Rohith Kumar",
    roll: "23A101",
    class: "10-A",
  });

  useEffect(() => {
    // Dummy data — later replace with backend API
    const sampleData = [
      { date: "2025-10-01", subject: "Math", status: "Present" },
      { date: "2025-10-02", subject: "Science", status: "Absent" },
      { date: "2025-09-03", subject: "Math", status: "Present" },
      { date: "2025-09-04", subject: "English", status: "Present" },
      { date: "2025-10-05", subject: "Math", status: "Absent" },
      { date: "2025-08-15", subject: "Science", status: "Present" },
    ];
    setAttendance(sampleData);
    setFilteredAttendance(sampleData);
  }, []);

  // Filter logic
  useEffect(() => {
    let filtered = [...attendance];

    if (selectedMonth !== "All") {
      filtered = filtered.filter(
        (a) => new Date(a.date).getMonth() + 1 === parseInt(selectedMonth)
      );
    }
    if (selectedSubject !== "All") {
      filtered = filtered.filter((a) => a.subject === selectedSubject);
    }

    setFilteredAttendance(filtered);
  }, [selectedMonth, selectedSubject, attendance]);

  const totalDays = filteredAttendance.length;
  const presentDays = filteredAttendance.filter(
    (a) => a.status === "Present"
  ).length;
  const attendancePercent = totalDays
    ? ((presentDays / totalDays) * 100).toFixed(1)
    : 0;

  const months = [
    { name: "All", value: "All" },
    { name: "January", value: "1" },
    { name: "February", value: "2" },
    { name: "March", value: "3" },
    { name: "April", value: "4" },
    { name: "May", value: "5" },
    { name: "June", value: "6" },
    { name: "July", value: "7" },
    { name: "August", value: "8" },
    { name: "September", value: "9" },
    { name: "October", value: "10" },
    { name: "November", value: "11" },
    { name: "December", value: "12" },
  ];

  const subjects = ["All", "Math", "Science", "English"];

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="bg-white shadow-xl rounded-2xl p-6">
          <h1 className="text-3xl font-semibold text-gray-700 mb-2">
            My Attendance
          </h1>
          <p className="text-gray-500 mb-6">
            Welcome back, <span className="font-medium">{student.name}</span>
          </p>

          {/* --- Filters --- */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div>
              <label className="text-sm text-gray-600 mr-2">Month:</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300"
              >
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600 mr-2">Subject:</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-300"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* --- Student Info --- */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Roll No</p>
              <p className="text-lg font-medium text-gray-700">
                {student.roll}
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Class</p>
              <p className="text-lg font-medium text-gray-700">
                {student.class}
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Attendance %</p>
              <p
                className={`text-lg font-semibold ${
                  attendancePercent >= 75 ? "text-green-600" : "text-red-500"
                }`}
              >
                {attendancePercent}%
              </p>
            </div>
          </div>

          {/* --- Progress Bar --- */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
            <div
              className={`h-4 rounded-full ${
                attendancePercent >= 75 ? "bg-green-500" : "bg-red-500"
              }`}
              style={{ width: `${attendancePercent}%` }}
            ></div>
          </div>

          {/* --- Attendance Table --- */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-200 text-gray-700">
                  <th className="py-2 px-4 border-b">Date</th>
                  <th className="py-2 px-4 border-b">Subject</th>
                  <th className="py-2 px-4 border-b">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredAttendance.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center py-4 text-gray-500">
                      No records found.
                    </td>
                  </tr>
                ) : (
                  filteredAttendance.map((day, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-2 px-4 border-b">{day.date}</td>
                      <td className="py-2 px-4 border-b">{day.subject}</td>
                      <td
                        className={`py-2 px-4 border-b font-medium ${
                          day.status === "Present"
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {day.status}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* --- Summary --- */}
          <div className="mt-8 flex justify-between text-gray-600 text-sm">
            <p>Total Days: {totalDays}</p>
            <p>Present: {presentDays}</p>
            <p>Absent: {totalDays - presentDays}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAttendance;
