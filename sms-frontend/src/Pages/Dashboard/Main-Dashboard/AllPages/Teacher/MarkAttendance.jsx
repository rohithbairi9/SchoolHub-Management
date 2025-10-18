// const MarkAttendance = () => {
//     return <div>MarkAttendance Page</div>;
//   };
//   export default MarkAttendance;


// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { Button, DatePicker, Select, Table, message } from "antd";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

// const MarkAttendance = () => {
//   const [className, setClassName] = useState(null);
//   const [section, setSection] = useState(null);
//   const [subject, setSubject] = useState(null);
//   const [date, setDate] = useState(null);
//   const [attendance, setAttendance] = useState([]);

//   // Dummy students for demo
//   const students = [
//     { id: 1, name: "Rohit" },
//     { id: 2, name: "Priya" },
//     { id: 3, name: "Aditya" },
//     { id: 4, name: "Sita" },
//     { id: 5, name: "Kiran" },
//   ];

//   // Load students when all filters are selected
//   const loadStudents = () => {
//     if (!className || !section || !subject || !date) {
//       message.warning("Please select Class, Section, Subject and Date!");
//       return;
//     }
//     setAttendance(students.map((s) => ({ ...s, status: "Absent" })));
//   };

//   // Toggle attendance
//   const toggleAttendance = (id) => {
//     setAttendance((prev) =>
//       prev.map((s) =>
//         s.id === id ? { ...s, status: s.status === "Present" ? "Absent" : "Present" } : s
//       )
//     );
//   };

//   // Summary counts
//   const presentCount = attendance.filter((s) => s.status === "Present").length;
//   const absentCount = attendance.filter((s) => s.status === "Absent").length;

//   // Chart data
//   const chartData = [
//     { name: "Present", value: presentCount },
//     { name: "Absent", value: absentCount },
//   ];
//   const COLORS = ["#4CAF50", "#F44336"];

//   const columns = [
//     { title: "Student ID", dataIndex: "id", key: "id" },
//     { title: "Name", dataIndex: "name", key: "name" },
//     {
//       title: "Status",
//       key: "status",
//       render: (_, record) => (
//         <Button
//           onClick={() => toggleAttendance(record.id)}
//           className={record.status === "Present" ? "bg-green-500 text-white" : "bg-red-500 text-white"}
//         >
//           {record.status}
//         </Button>
//       ),
//     },
//   ];

//   return (
//     <div className="flex">
//       <Sidebar />
//       <div className="flex-1 p-6 bg-gray-100 min-h-screen">
//         <h1 className="text-2xl font-bold mb-6">📘 Teacher Attendance</h1>

//         {/* Filters */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <Select
//             placeholder="Select Class"
//             onChange={setClassName}
//             className="w-full"
//             options={[
//               { value: "7", label: "Class 7" },
//               { value: "8", label: "Class 8" },
//             ]}
//           />
//           <Select
//             placeholder="Select Section"
//             onChange={setSection}
//             className="w-full"
//             options={[
//               { value: "A", label: "Section A" },
//               { value: "B", label: "Section B" },
//             ]}
//           />
//           <Select
//             placeholder="Select Subject"
//             onChange={setSubject}
//             className="w-full"
//             options={[
//               { value: "Maths", label: "Maths" },
//               { value: "Science", label: "Science" },
//               { value: "English", label: "English" },
//             ]}
//           />
//           <DatePicker
//             placeholder="Select Date"
//             onChange={(d, ds) => setDate(ds)}
//             className="w-full"
//           />
//         </div>

//         {/* Load Students */}
//         <Button
//           type="primary"
//           className="mb-6 bg-indigo-600"
//           onClick={loadStudents}
//         >
//           Load Students
//         </Button>

//         {/* Attendance Table */}
//         {attendance.length > 0 && (
//           <div className="bg-white p-6 rounded-2xl shadow-md">
//             <Table
//               columns={columns}
//               dataSource={attendance}
//               rowKey="id"
//               pagination={false}
//             />

//             {/* Summary */}
//             <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="p-4 bg-green-50 rounded-xl text-center">
//                 <h2 className="text-lg font-semibold text-green-700">
//                   ✅ Present: {presentCount}
//                 </h2>
//               </div>
//               <div className="p-4 bg-red-50 rounded-xl text-center">
//                 <h2 className="text-lg font-semibold text-red-700">
//                   ❌ Absent: {absentCount}
//                 </h2>
//               </div>
//             </div>

//             {/* Chart */}
//             <div className="mt-6 flex justify-center">
//               <PieChart width={300} height={250}>
//                 <Pie
//                   data={chartData}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   outerRadius={90}
//                   fill="#8884d8"
//                   dataKey="value"
//                 >
//                   {chartData.map((entry, index) => (
//                     <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MarkAttendance;

// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { Button, DatePicker, Select, Table, message } from "antd";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

// const TeacherAttendance = () => {
//   const [className, setClassName] = useState(null);
//   const [section, setSection] = useState(null);
//   const [subject, setSubject] = useState(null);
//   const [date, setDate] = useState(null);
//   const [attendance, setAttendance] = useState([]);

//   // Dummy students for demo
//   const students = [
//     { id: 1, name: "Rohit" },
//     { id: 2, name: "Priya" },
//     { id: 3, name: "Aditya" },
//     { id: 4, name: "Sita" },
//     { id: 5, name: "Kiran" },
//   ];

//   // Load students when all filters are selected
//   const loadStudents = () => {
//     if (!className || !section || !subject || !date) {
//       message.warning("Please select Class, Section, Subject and Date!");
//       return;
//     }
//     setAttendance(students.map((s) => ({ ...s, status: "Absent" })));
//   };

//   // Toggle attendance
//   const toggleAttendance = (id) => {
//     setAttendance((prev) =>
//       prev.map((s) =>
//         s.id === id
//           ? { ...s, status: s.status === "Present" ? "Absent" : "Present" }
//           : s
//       )
//     );
//   };

//   // Summary counts
//   const presentCount = attendance.filter((s) => s.status === "Present").length;
//   const absentCount = attendance.filter((s) => s.status === "Absent").length;

//   // Lists
//   const presentStudents = attendance.filter((s) => s.status === "Present");
//   const absentStudents = attendance.filter((s) => s.status === "Absent");

//   // Chart data
//   const chartData = [
//     { name: "Present", value: presentCount },
//     { name: "Absent", value: absentCount },
//   ];
//   const COLORS = ["#4CAF50", "#F44336"];

//   const columns = [
//     { title: "Student ID", dataIndex: "id", key: "id" },
//     { title: "Name", dataIndex: "name", key: "name" },
//     {
//       title: "Status",
//       key: "status",
//       render: (_, record) => (
//         <Button
//           onClick={() => toggleAttendance(record.id)}
//           className={
//             record.status === "Present"
//               ? "bg-green-500 text-white"
//               : "bg-red-500 text-white"
//           }
//         >
//           {record.status}
//         </Button>
//       ),
//     },
//   ];

//   return (
//     <div className="flex">
//       <Sidebar />
//       <div className="flex-1 p-6 bg-gray-100 min-h-screen">
//         <h1 className="text-2xl font-bold mb-6">📘 Teacher Attendance</h1>

//         {/* Filters */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <Select
//             placeholder="Select Class"
//             onChange={setClassName}
//             className="w-full"
//             options={[
//               { value: "7", label: "Class 7" },
//               { value: "8", label: "Class 8" },
//             ]}
//           />
//           <Select
//             placeholder="Select Section"
//             onChange={setSection}
//             className="w-full"
//             options={[
//               { value: "A", label: "Section A" },
//               { value: "B", label: "Section B" },
//             ]}
//           />
//           <Select
//             placeholder="Select Subject"
//             onChange={setSubject}
//             className="w-full"
//             options={[
//               { value: "Maths", label: "Maths" },
//               { value: "Science", label: "Science" },
//               { value: "English", label: "English" },
//             ]}
//           />
//           <DatePicker
//             placeholder="Select Date"
//             onChange={(d, ds) => setDate(ds)}
//             className="w-full"
//           />
//         </div>

//         {/* Load Students */}
//         <Button
//           type="primary"
//           className="mb-6 bg-indigo-600"
//           onClick={loadStudents}
//         >
//           Load Students
//         </Button>

//         {/* Attendance Table */}
//         {attendance.length > 0 && (
//           <div className="bg-white p-6 rounded-2xl shadow-md">
//             <Table
//               columns={columns}
//               dataSource={attendance}
//               rowKey="id"
//               pagination={false}
//             />

//             {/* Summary */}
//             <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="p-4 bg-green-50 rounded-xl text-center">
//                 <h2 className="text-lg font-semibold text-green-700">
//                   ✅ Present: {presentCount}
//                 </h2>
//               </div>
//               <div className="p-4 bg-red-50 rounded-xl text-center">
//                 <h2 className="text-lg font-semibold text-red-700">
//                   ❌ Absent: {absentCount}
//                 </h2>
//               </div>
//             </div>

//             {/* Lists of Students */}
//             <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="bg-green-50 p-4 rounded-xl">
//                 <h3 className="font-semibold text-green-700 mb-2">Present Students</h3>
//                 {presentStudents.length > 0 ? (
//                   <ul className="list-disc list-inside text-green-800">
//                     {presentStudents.map((s) => (
//                       <li key={s.id}>{s.name}</li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-gray-500">No students marked present yet.</p>
//                 )}
//               </div>

//               <div className="bg-red-50 p-4 rounded-xl">
//                 <h3 className="font-semibold text-red-700 mb-2">Absent Students</h3>
//                 {absentStudents.length > 0 ? (
//                   <ul className="list-disc list-inside text-red-800">
//                     {absentStudents.map((s) => (
//                       <li key={s.id}>{s.name}</li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-gray-500">No students marked absent yet.</p>
//                 )}
//               </div>
//             </div>

//             {/* Chart */}
//             <div className="mt-6 flex justify-center">
//               <PieChart width={300} height={250}>
//                 <Pie
//                   data={chartData}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   outerRadius={90}
//                   fill="#8884d8"
//                   dataKey="value"
//                 >
//                   {chartData.map((entry, index) => (
//                     <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TeacherAttendance;


// import React, { useState, useEffect } from "react";
// import { Card, Select, DatePicker, Table, Button } from "antd";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
// import Sidebar from "../../GlobalFiles/Sidebar";

// const { Option } = Select;

// // Dummy students
// const dummyStudents = [
//   { id: 1, name: "Ravi Kumar" },
//   { id: 2, name: "Sneha Reddy" },
//   { id: 3, name: "Arjun Verma" },
//   { id: 4, name: "Priya Sharma" },
//   { id: 5, name: "Kiran Das" },
// ];

// const COLORS = ["#4CAF50", "#F44336"];

// const MarkAttendance = () => {
//   const [className, setClassName] = useState("");
//   const [section, setSection] = useState("");
//   const [subject, setSubject] = useState("");
//   const [date, setDate] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [attendance, setAttendance] = useState([]);

//   // auto-load students when all filters are chosen
//   useEffect(() => {
//     if (className && section && subject && date) {
//       setStudents(dummyStudents);
//       setAttendance(dummyStudents.map((s) => ({ ...s, status: "Absent" })));
//     } else {
//       setStudents([]);
//       setAttendance([]);
//     }
//   }, [className, section, subject, date]);

//   const markAttendance = (id, status) => {
//     setAttendance((prev) =>
//       prev.map((s) => (s.id === id ? { ...s, status } : s))
//     );
//   };

//   const presentCount = attendance.filter((s) => s.status === "Present").length;
//   const absentCount = attendance.filter((s) => s.status === "Absent").length;

//   const columns = [
//     { title: "Student Name", dataIndex: "name", key: "name" },
//     {
//       title: "Attendance",
//       key: "status",
//       render: (_, record) => (
//         <div className="flex gap-2">
//           <Button
//             type={record.status === "Present" ? "primary" : "default"}
//             className={record.status === "Present" ? "bg-green-600" : ""}
//             onClick={() => markAttendance(record.id, "Present")}
//           >
//             Present
//           </Button>
//           <Button
//             danger
//             type={record.status === "Absent" ? "primary" : "default"}
//             className={record.status === "Absent" ? "bg-red-600" : ""}
//             onClick={() => markAttendance(record.id, "Absent")}
//           >
//             Absent
//           </Button>
//         </div>
//       ),
//     },
//   ];

//   const dataChart = [
//     { name: "Present", value: presentCount },
//     { name: "Absent", value: absentCount },
//   ];

//   return (
//     <div className="flex">
//       <Sidebar />
//       <div className="flex-1 p-8 bg-gray-100 min-h-screen">
//         <h1 className="text-3xl font-bold text-indigo-800 mb-6">
//           Student Attendance
//         </h1>

//         {/* Filters */}
//         <Card className="mb-6 shadow-md">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <Select
//               placeholder="Select Class"
//               value={className || undefined}
//               onChange={setClassName}
//             >
//               <Option value="7">Class 7</Option>
//               <Option value="8">Class 8</Option>
//             </Select>

//             <Select
//               placeholder="Select Section"
//               value={section || undefined}
//               onChange={setSection}
//             >
//               <Option value="A">Section A</Option>
//               <Option value="B">Section B</Option>
//             </Select>

//             <Select
//               placeholder="Select Subject"
//               value={subject || undefined}
//               onChange={setSubject}
//             >
//               <Option value="Maths">Maths</Option>
//               <Option value="Science">Science</Option>
//               <Option value="English">English</Option>
//             </Select>

//             <DatePicker
//               placeholder="Select Date"
//               className="w-full"
//               value={date}
//               onChange={setDate}
//             />
//           </div>
//         </Card>

//         {/* Attendance Table */}
//         {students.length > 0 && (
//           <Card className="mb-6 shadow-md">
//             <Table
//               dataSource={attendance}
//               columns={columns}
//               rowKey="id"
//               pagination={false}
//             />
//           </Card>
//         )}

//         {/* Chart */}
//         {students.length > 0 && (
//           <Card className="shadow-md">
//             <h2 className="text-lg font-semibold mb-4">Attendance Report</h2>
//             <PieChart width={400} height={300}>
//               <Pie
//                 data={dataChart}
//                 cx={200}
//                 cy={150}
//                 labelLine={false}
//                 outerRadius={100}
//                 fill="#8884d8"
//                 dataKey="value"
//                 label
//               >
//                 {dataChart.map((entry, index) => (
//                   <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend />
//             </PieChart>
//           </Card>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MarkAttendance;


// import React, { useState } from "react";
// import { Button, Select, DatePicker, Table, message } from "antd";
// import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
// import Sidebar from "../../GlobalFiles/Sidebar";

// const { Option } = Select;

// const MarkAttendance = () => {
//   const [classSelected, setClassSelected] = useState(null);
//   const [sectionSelected, setSectionSelected] = useState(null);
//   const [subjectSelected, setSubjectSelected] = useState(null);
//   const [date, setDate] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [attendance, setAttendance] = useState({});

//   // Dummy student data based on class/section
//   const dummyStudents = {
//     "7-A": [
//       { id: 1, name: "Aarav Sharma" },
//       { id: 2, name: "Ishita Reddy" },
//       { id: 3, name: "Rohan Patel" },
//       { id: 4, name: "Sanya Mehta" },
//     ],
//     "7-B": [
//       { id: 5, name: "Aditya Verma" },
//       { id: 6, name: "Kavya Iyer" },
//       { id: 7, name: "Rahul Nair" },
//     ],
//     "8-A": [
//       { id: 8, name: "Simran Kaur" },
//       { id: 9, name: "Dev Singh" },
//     ],
//   };

//   const loadStudents = () => {
//     if (!classSelected || !sectionSelected || !subjectSelected || !date) {
//       message.error("Please select Class, Section, Subject, and Date!");
//       return;
//     }
//     const key = `${classSelected}-${sectionSelected}`;
//     setStudents(dummyStudents[key] || []);
//     setAttendance({});
//   };

//   const markAttendance = (studentId, status) => {
//     setAttendance((prev) => ({ ...prev, [studentId]: status }));
//   };

//   // Calculate present and absent counts
//   const presentCount = Object.values(attendance).filter(
//     (status) => status === "Present"
//   ).length;
//   const absentCount = Object.values(attendance).filter(
//     (status) => status === "Absent"
//   ).length;

//   const chartData = [
//     { name: "Present", value: presentCount },
//     { name: "Absent", value: absentCount },
//   ];
//   const COLORS = ["#4CAF50", "#F44336"];

//   const columns = [
//     {
//       title: "Student ID",
//       dataIndex: "id",
//       key: "id",
//     },
//     {
//       title: "Student Name",
//       dataIndex: "name",
//       key: "name",
//     },
//     {
//       title: "Attendance",
//       key: "attendance",
//       render: (_, record) => (
//         <div className="space-x-2">
//           <Button
//             type={
//               attendance[record.id] === "Present" ? "primary" : "default"
//             }
//             onClick={() => markAttendance(record.id, "Present")}
//             className="bg-green-500 hover:bg-green-600 text-white"
//           >
//             Present
//           </Button>
//           <Button
//             type={attendance[record.id] === "Absent" ? "primary" : "default"}
//             onClick={() => markAttendance(record.id, "Absent")}
//             className="bg-red-500 hover:bg-red-600 text-white"
//           >
//             Absent
//           </Button>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6 bg-gray-50 min-h-screen">
//         <h1 className="text-3xl font-bold text-indigo-800 mb-6">
//           Mark Attendance
//         </h1>

//         {/* Selection Controls */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//           <Select
//             placeholder="Select Class"
//             onChange={(value) => setClassSelected(value)}
//           >
//             <Option value="7">Class 7</Option>
//             <Option value="8">Class 8</Option>
//           </Select>

//           <Select
//             placeholder="Select Section"
//             onChange={(value) => setSectionSelected(value)}
//           >
//             <Option value="A">Section A</Option>
//             <Option value="B">Section B</Option>
//           </Select>

//           <Select
//             placeholder="Select Subject"
//             onChange={(value) => setSubjectSelected(value)}
//           >
//             <Option value="Math">Math</Option>
//             <Option value="Science">Science</Option>
//             <Option value="English">English</Option>
//           </Select>

//           <DatePicker
//             className="w-full"
//             onChange={(date, dateString) => setDate(dateString)}
//           />
//         </div>

//         {/* Load Students Button */}
//         <Button
//           type="primary"
//           className="mb-6 bg-indigo-600"
//           onClick={loadStudents}
//         >
//           Load Students
//         </Button>

//         {/* Attendance Table */}
//         {students.length > 0 ? (
//           <Table
//             dataSource={students}
//             columns={columns}
//             rowKey="id"
//             pagination={false}
//             bordered
//             className="mb-8 bg-white rounded-xl shadow-md"
//           />
//         ) : (
//           <p className="text-gray-600">
//             Please select Class, Section, Subject and Date, then click{" "}
//             <strong>Load Students</strong>.
//           </p>
//         )}

//         {/* Attendance Summary */}
//         {students.length > 0 && (
//           <div className="bg-white p-6 rounded-xl shadow-md">
//             <h2 className="text-xl font-semibold text-indigo-700 mb-4">
//               Attendance Summary
//             </h2>
//             <div className="flex flex-col md:flex-row items-center justify-between">
//               <div>
//                 <p className="text-lg text-gray-700">
//                   ✅ Present:{" "}
//                   <span className="font-bold text-green-600">
//                     {presentCount}
//                   </span>
//                 </p>
//                 <p className="text-lg text-gray-700">
//                   ❌ Absent:{" "}
//                   <span className="font-bold text-red-600">{absentCount}</span>
//                 </p>
//               </div>
//               <PieChart width={300} height={250}>
//                 <Pie
//                   data={chartData}
//                   dataKey="value"
//                   nameKey="name"
//                   cx="50%"
//                   cy="50%"
//                   outerRadius={80}
//                   label
//                 >
//                   {chartData.map((entry, index) => (
//                     <Cell
//                       key={`cell-${index}`}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MarkAttendance;

// import React, { useState } from "react";
// import { Button, DatePicker, Select, Table, Radio, message } from "antd";

// const MarkAttendance = () => {
//   const [classSelected, setClassSelected] = useState("");
//   const [sectionSelected, setSectionSelected] = useState("");
//   const [subjectSelected, setSubjectSelected] = useState("");
//   const [date, setDate] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [attendance, setAttendance] = useState({});

//   // Dummy student data
//   const dummyData = {
//     "7A": [
//       { _id: "1", rollNo: "101", name: "Rahul Sharma" },
//       { _id: "2", rollNo: "102", name: "Ananya Gupta" },
//       { _id: "3", rollNo: "103", name: "Vikram Reddy" },
//     ],
//     "7B": [
//       { _id: "4", rollNo: "201", name: "Meena Kumari" },
//       { _id: "5", rollNo: "202", name: "Arjun Das" },
//     ],
//     "8A": [
//       { _id: "6", rollNo: "301", name: "Sneha Patil" },
//       { _id: "7", rollNo: "302", name: "Kiran Verma" },
//     ],
//   };

//   const loadStudents = () => {
//     if (!classSelected || !sectionSelected) {
//       message.error("Please select class and section");
//       return;
//     }
//     const key = `${classSelected}${sectionSelected}`;
//     setStudents(dummyData[key] || []);
//     if (!dummyData[key]) {
//       message.warning("No students found for this class & section");
//     }
//   };

//   const handleMark = (studentId, status) => {
//     setAttendance((prev) => ({ ...prev, [studentId]: status }));
//   };

//   const submitAttendance = () => {
//     if (!date || !classSelected || !sectionSelected || !subjectSelected) {
//       message.error("Please fill all fields before submitting");
//       return;
//     }

//     const attendanceSheet = students.map((s) => ({
//       studentId: s._id,
//       name: s.name,
//       rollNo: s.rollNo,
//       status: attendance[s._id] || "Absent",
//     }));

//     console.log("📌 Attendance Submitted:", {
//       date,
//       class: classSelected,
//       section: sectionSelected,
//       subject: subjectSelected,
//       attendance: attendanceSheet,
//     });

//     message.success("Attendance submitted successfully!");
//   };

//   const columns = [
//     { title: "Roll No", dataIndex: "rollNo", key: "rollNo" },
//     { title: "Name", dataIndex: "name", key: "name" },
//     {
//       title: "Mark Attendance",
//       key: "attendance",
//       render: (_, record) => (
//         <Radio.Group
//           onChange={(e) => handleMark(record._id, e.target.value)}
//           value={attendance[record._id] || "Absent"}
//         >
//           <Radio value="Present">Present</Radio>
//           <Radio value="Absent">Absent</Radio>
//         </Radio.Group>
//       ),
//     },
//   ];

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold mb-6">Mark Attendance</h1>

//       {/* Class / Section / Subject / Date */}
//       <div className="flex flex-wrap gap-4 mb-6">
//         <Select
//           placeholder="Select Class"
//           onChange={setClassSelected}
//           options={[
//             { value: "7", label: "Class 7" },
//             { value: "8", label: "Class 8" },
//           ]}
//         />
//         <Select
//           placeholder="Select Section"
//           onChange={setSectionSelected}
//           options={[
//             { value: "A", label: "Section A" },
//             { value: "B", label: "Section B" },
//           ]}
//         />
//         <Select
//           placeholder="Select Subject"
//           onChange={setSubjectSelected}
//           options={[
//             { value: "Math", label: "Math" },
//             { value: "Science", label: "Science" },
//             { value: "English", label: "English" },
//           ]}
//         />
//         <DatePicker onChange={(date) => setDate(date?.format("YYYY-MM-DD"))} />
//         <Button type="primary" className="bg-indigo-600" onClick={loadStudents}>
//           Load Students
//         </Button>
//       </div>

//       {/* Students Table */}
//       <Table
//         dataSource={students}
//         columns={columns}
//         rowKey="_id"
//         pagination={false}
//       />

//       {/* Submit */}
//       {students.length > 0 && (
//         <div className="mt-6">
//           <Button
//             type="primary"
//             className="bg-green-600"
//             onClick={submitAttendance}
//           >
//             Submit Attendance
//           </Button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MarkAttendance;


import React, { useState } from "react";
import { Button, DatePicker, Select, Table, Radio, message } from "antd";
import Sidebar from "../../GlobalFiles/Sidebar"; // ✅ adjust path if needed

const MarkAttendance = () => {
  const [classSelected, setClassSelected] = useState("");
  const [sectionSelected, setSectionSelected] = useState("");
  const [subjectSelected, setSubjectSelected] = useState("");
  const [date, setDate] = useState(null);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});

  // Dummy student data
  const dummyData = {
    "7A": [
      { _id: "1", rollNo: "101", name: "Rahul Sharma" },
      { _id: "2", rollNo: "102", name: "Ananya Gupta" },
      { _id: "3", rollNo: "103", name: "Vikram Reddy" },
    ],
    "7B": [
      { _id: "4", rollNo: "201", name: "Meena Kumari" },
      { _id: "5", rollNo: "202", name: "Arjun Das" },
    ],
    "8A": [
      { _id: "6", rollNo: "301", name: "Sneha Patil" },
      { _id: "7", rollNo: "302", name: "Kiran Verma" },
    ],
  };

  const loadStudents = () => {
    if (!classSelected || !sectionSelected) {
      message.error("Please select class and section");
      return;
    }
    const key = `${classSelected}${sectionSelected}`;
    setStudents(dummyData[key] || []);
    if (!dummyData[key]) {
      message.warning("No students found for this class & section");
    }
  };

  const handleMark = (studentId, status) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  const submitAttendance = () => {
    if (!date || !classSelected || !sectionSelected || !subjectSelected) {
      message.error("Please fill all fields before submitting");
      return;
    }

    const attendanceSheet = students.map((s) => ({
      studentId: s._id,
      name: s.name,
      rollNo: s.rollNo,
      status: attendance[s._id] || "Absent",
    }));

    console.log("📌 Attendance Submitted:", {
      date,
      class: classSelected,
      section: sectionSelected,
      subject: subjectSelected,
      attendance: attendanceSheet,
    });

    message.success("Attendance submitted successfully!");
  };

  const columns = [
    { title: "ID", dataIndex: "rollNo", key: "rollNo" },
    { title: "Name", dataIndex: "name", key: "name" },
    {
      title: "Mark Attendance",
      key: "attendance",
      render: (_, record) => (
        <Radio.Group
          onChange={(e) => handleMark(record._id, e.target.value)}
          value={attendance[record._id] || "Absent"}
        >
          <Radio value="Present">Present</Radio>
          <Radio value="Absent">Absent</Radio>
        </Radio.Group>
      ),
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Mark Attendance</h1>

          {/* Class / Section / Subject / Date */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Select
              placeholder="Select Class"
              onChange={setClassSelected}
              options={[
                { value: "7", label: "Class 7" },
                { value: "8", label: "Class 8" },
              ]}
            />
            <Select
              placeholder="Select Section"
              onChange={setSectionSelected}
              options={[
                { value: "A", label: "Section A" },
                { value: "B", label: "Section B" },
              ]}
            />
            <Select
              placeholder="Select Subject"
              onChange={setSubjectSelected}
              options={[
                { value: "Math", label: "Math" },
                { value: "Science", label: "Science" },
                { value: "English", label: "English" },
              ]}
            />
            <DatePicker
              onChange={(date) => setDate(date?.format("YYYY-MM-DD"))}
            />
            <Button
              type="primary"
              className="bg-indigo-600"
              onClick={loadStudents}
            >
              Load Students
            </Button>
          </div>

          {/* Students Table */}
          <Table
            dataSource={students}
            columns={columns}
            rowKey="_id"
            pagination={false}
          />

          {/* Submit */}
          {students.length > 0 && (
            <div className="mt-6">
              <Button
                type="primary"
                className="bg-green-600"
                onClick={submitAttendance}
              >
                Submit Attendance
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarkAttendance;
