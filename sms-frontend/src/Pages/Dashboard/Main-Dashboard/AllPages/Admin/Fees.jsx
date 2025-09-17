// const Fees = () => {
//     return <div>Fees Page</div>;
//   };
//   export default Fees;


// import React, { useState, useEffect } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { FiSearch } from "react-icons/fi";
// import { ToastContainer, toast } from "react-toastify";
// import { CSVLink } from "react-csv";
// import "react-toastify/dist/ReactToastify.css";

// const notify = (text) => toast(text);

// // Utility to format date
// const formatDate = (dateStr) => {
//   if (!dateStr) return "-";
//   const d = new Date(dateStr);
//   return `${String(d.getDate()).padStart(2, "0")}-${String(
//     d.getMonth() + 1
//   ).padStart(2, "0")}-${d.getFullYear()}`;
// };

// const Fees = () => {
//   const [fees, setFees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [editFee, setEditFee] = useState(null);
//   const [deleteFee, setDeleteFee] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const feesPerPage = 8;

//   // Fetch fees
//   const fetchFees = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:7000/fees");
//       const data = await res.json();
//       setFees(data.reverse());
//     } catch (err) {
//       notify("Failed to fetch fees");
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchFees();
//   }, []);

//   // Filter + search
//   const filteredFees = fees.filter((fee) => {
//     const matchesSearch =
//       (fee.studentName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
//       (fee.studentID?.toLowerCase() || "").includes(searchTerm.toLowerCase());
//     const matchesStatus =
//       filterStatus === "All" ? true : fee.status === filterStatus;
//     return matchesSearch && matchesStatus;
//   });

//   // Pagination
//   const indexOfLast = currentPage * feesPerPage;
//   const indexOfFirst = indexOfLast - feesPerPage;
//   const currentFees = filteredFees.slice(indexOfFirst, indexOfLast);
//   const totalPages = Math.ceil(filteredFees.length / feesPerPage);

//   // Handle edit changes
//   const handleEditChange = (e) => {
//     setEditFee({ ...editFee, [e.target.name]: e.target.value });
//   };

//   const handleEditSubmit = async () => {
//     try {
//       const res = await fetch(`http://localhost:7000/fees/${editFee._id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(editFee),
//       });
//       const data = await res.json();
//       notify(data.message);
//       setEditFee(null);
//       fetchFees();
//     } catch (err) {
//       notify("Failed to update fee");
//     }
//   };

//   // Handle delete
//   const handleDeleteConfirm = async () => {
//     try {
//       const res = await fetch(`http://localhost:7000/fees/${deleteFee._id}`, {
//         method: "DELETE",
//       });
//       const data = await res.json();
//       notify(data.message);
//       setDeleteFee(null);
//       fetchFees();
//     } catch (err) {
//       notify("Failed to delete fee");
//     }
//   };

//   // Mark as Paid
//   const markAsPaid = async (fee) => {
//     try {
//       const updated = { ...fee, status: "Paid", lastPayment: new Date() };
//       const res = await fetch(`http://localhost:7000/fees/${fee._id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(updated),
//       });
//       const data = await res.json();
//       notify("Fee marked as Paid");
//       fetchFees();
//     } catch (err) {
//       notify("Failed to mark fee as paid");
//     }
//   };

//   return (
//     <>
//       <ToastContainer />
//       <div className="flex min-h-screen bg-gray-50">
//         <Sidebar />
//         <div className="flex-1 p-6">
//           <div className="flex flex-col md:flex-row justify-between items-center mb-6">
//             <h1 className="text-4xl font-bold text-black mb-4 md:mb-0">Fees</h1>
//             <div className="flex gap-3 items-center w-full md:w-auto">
//               <input
//                 type="text"
//                 placeholder="Search by Name or ID..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="p-2 md:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-96 text-sm shadow-sm"
//               />
//               <CSVLink
//                 data={fees}
//                 filename={"fees.csv"}
//                 className="bg-green-600 text-white px-4 py-2 md:px-5 md:py-3 rounded hover:bg-green-700 transition text-sm"
//               >
//                 Export CSV
//               </CSVLink>
//             </div>
//           </div>

//           {/* Filter */}
//           <div className="flex gap-3 mb-4">
//             {["All", "Paid", "Partial", "Overdue"].map((status) => (
//               <button
//                 key={status}
//                 onClick={() => setFilterStatus(status)}
//                 className={`px-3 py-1 rounded text-sm ${
//                   filterStatus === status
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                 }`}
//               >
//                 {status}
//               </button>
//             ))}
//           </div>

//           {/* Fees Table */}
//           {loading ? (
//             <p className="text-center py-10 text-gray-500">Loading fees...</p>
//           ) : currentFees.length === 0 ? (
//             <p className="text-center py-10 text-gray-500">No fees found.</p>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="min-w-full bg-white rounded-lg shadow">
//                 <thead>
//                   <tr className="bg-gray-200 text-gray-700">
//                     <th className="py-2 px-3 text-left">Student Name</th>
//                     <th className="py-2 px-3 text-left">ID</th>
//                     <th className="py-2 px-3 text-left">Class</th>
//                     <th className="py-2 px-3 text-left">Amount</th>
//                     <th className="py-2 px-3 text-left">Paid</th>
//                     <th className="py-2 px-3 text-left">Balance</th>
//                     <th className="py-2 px-3 text-left">Status</th>
//                     <th className="py-2 px-3 text-left">Last Payment</th>
//                     <th className="py-2 px-3 text-center">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {currentFees.map((fee) => (
//                     <tr key={fee._id} className="border-b hover:bg-gray-50">
//                       <td className="py-2 px-3">{fee.studentName}</td>
//                       <td className="py-2 px-3">{fee.studentID}</td>
//                       <td className="py-2 px-3">{fee.className}</td>
//                       <td className="py-2 px-3">{fee.amount}</td>
//                       <td className="py-2 px-3">{fee.paidAmount}</td>
//                       <td className="py-2 px-3">{fee.amount - fee.paidAmount}</td>
//                       <td className="py-2 px-3">{fee.status}</td>
//                       <td className="py-2 px-3">{formatDate(fee.lastPayment)}</td>
//                       <td className="py-2 px-3 flex justify-center gap-2">
//                         {fee.status !== "Paid" && (
//                           <button
//                             onClick={() => markAsPaid(fee)}
//                             className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700"
//                           >
//                             Mark Paid
//                           </button>
//                         )}
//                         <button
//                           onClick={() => setEditFee(fee)}
//                           className="bg-yellow-400 text-white px-2 py-1 rounded text-xs hover:bg-yellow-500"
//                         >
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => setDeleteFee(fee)}
//                           className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}

//           {/* Pagination */}
//           <div className="flex justify-center mt-4 gap-3">
//             <button
//               onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//               className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
//             >
//               Prev
//             </button>
//             <span className="px-3 py-1">{currentPage} / {totalPages}</span>
//             <button
//               onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//               className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
//             >
//               Next
//             </button>
//           </div>

//           {/* Edit Modal */}
//           {editFee && (
//             <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
//               <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 relative">
//                 <button
//                   onClick={() => setEditFee(null)}
//                   className="absolute top-3 right-3 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg"
//                 >
//                   &times;
//                 </button>
//                 <h2 className="text-xl font-bold mb-4 text-blue-600">Edit Fee</h2>
//                 <div className="space-y-3">
//                   <input
//                     type="number"
//                     name="amount"
//                     value={editFee.amount}
//                     onChange={handleEditChange}
//                     placeholder="Total Amount"
//                     className="w-full p-2 border border-gray-300 rounded"
//                   />
//                   <input
//                     type="number"
//                     name="paidAmount"
//                     value={editFee.paidAmount}
//                     onChange={handleEditChange}
//                     placeholder="Paid Amount"
//                     className="w-full p-2 border border-gray-300 rounded"
//                   />
//                   <select
//                     name="status"
//                     value={editFee.status}
//                     onChange={handleEditChange}
//                     className="w-full p-2 border border-gray-300 rounded"
//                   >
//                     <option value="Paid">Paid</option>
//                     <option value="Partial">Partial</option>
//                     <option value="Overdue">Overdue</option>
//                   </select>
//                   <div className="flex justify-end gap-2 mt-3">
//                     <button
//                       onClick={handleEditSubmit}
//                       className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//                     >
//                       Save
//                     </button>
//                     <button
//                       onClick={() => setEditFee(null)}
//                       className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Delete Modal */}
//           {deleteFee && (
//             <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
//               <div className="bg-white rounded-lg shadow-xl w-full max-w-xs p-5 text-center">
//                 <h2 className="text-lg font-bold mb-3 text-red-600">Confirm Delete</h2>
//                 <p className="text-gray-600 text-sm mb-5">
//                   Type <strong>DELETE</strong> to confirm deletion of <strong>{deleteFee.studentName}</strong>
//                 </p>
//                 <input
//                   type="text"
//                   placeholder="Type DELETE"
//                   onChange={(e) =>
//                     e.target.value === "DELETE" ? handleDeleteConfirm() : null
//                   }
//                   className="w-full p-2 border border-gray-300 rounded mb-3 text-center"
//                 />
//                 <button
//                   onClick={() => setDeleteFee(null)}
//                   className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Fees;


// import React, { useState, useEffect } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { ToastContainer, toast } from "react-toastify";
// import { CSVLink } from "react-csv";
// import "react-toastify/dist/ReactToastify.css";

// const notify = (text) => toast(text);

// // Utility to format date
// const formatDate = (dateStr) => {
//   if (!dateStr) return "-";
//   const d = new Date(dateStr);
//   return `${String(d.getDate()).padStart(2, "0")}-${String(
//     d.getMonth() + 1
//   ).padStart(2, "0")}-${d.getFullYear()}`;
// };

// const Fees = () => {
//   const [fees, setFees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [editFee, setEditFee] = useState(null);
//   const [deleteFee, setDeleteFee] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const feesPerPage = 8;

//   // Fetch fees
//   const fetchFees = async () => {
//     setLoading(true);
//     try {
//       const res = await fetch("http://localhost:7000/fees");
//       if (!res.ok) throw new Error("Failed to fetch fees");
//       const data = await res.json();
//       setFees(data.reverse());
//     } catch (err) {
//       notify("Failed to fetch fees");
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchFees();
//   }, []);

//   // Filter + search
//   const filteredFees = fees.filter((fee) => {
//     const matchesSearch =
//       (fee.studentName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
//       (fee.studentID?.toLowerCase() || "").includes(searchTerm.toLowerCase());
//     const matchesStatus =
//       filterStatus === "All" ? true : fee.status === filterStatus;
//     return matchesSearch && matchesStatus;
//   });

//   // Pagination
//   const indexOfLast = currentPage * feesPerPage;
//   const indexOfFirst = indexOfLast - feesPerPage;
//   const currentFees = filteredFees.slice(indexOfFirst, indexOfLast);
//   const totalPages = Math.ceil(filteredFees.length / feesPerPage);

//   // CSV Data (only plain text/numbers allowed)
//   const csvData = fees.map((fee) => ({
//     StudentName: fee.studentName || "",
//     StudentID: fee.studentID || "",
//     Class: fee.className || "",
//     Amount: fee.amount || 0,
//     Paid: fee.paidAmount || 0,
//     Balance: (fee.amount || 0) - (fee.paidAmount || 0),
//     Status: fee.status || "",
//     LastPayment: formatDate(fee.lastPayment),
//   }));

//   // Handle edit changes
//   const handleEditChange = (e) => {
//     setEditFee({ ...editFee, [e.target.name]: e.target.value });
//   };

//   const handleEditSubmit = async () => {
//     try {
//       const res = await fetch(`http://localhost:7000/fees/${editFee._id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(editFee),
//       });
//       const data = await res.json();
//       notify(data.message);
//       setEditFee(null);
//       fetchFees();
//     } catch (err) {
//       notify("Failed to update fee");
//     }
//   };

//   // Handle delete
//   const handleDeleteConfirm = async () => {
//     try {
//       const res = await fetch(`http://localhost:7000/fees/${deleteFee._id}`, {
//         method: "DELETE",
//       });
//       const data = await res.json();
//       notify(data.message);
//       setDeleteFee(null);
//       fetchFees();
//     } catch (err) {
//       notify("Failed to delete fee");
//     }
//   };

//   // Mark as Paid
//   const markAsPaid = async (fee) => {
//     try {
//       const updated = { ...fee, status: "Paid", lastPayment: new Date() };
//       const res = await fetch(`http://localhost:7000/fees/${fee._id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(updated),
//       });
//       await res.json();
//       notify("Fee marked as Paid");
//       fetchFees();
//     } catch (err) {
//       notify("Failed to mark fee as paid");
//     }
//   };

//   return (
//     <>
//       <ToastContainer />
//       <div className="flex min-h-screen bg-gray-50">
//         <Sidebar />
//         <div className="flex-1 p-6">
//           {/* Header */}
//           <div className="flex flex-col md:flex-row justify-between items-center mb-6">
//             <h1 className="text-4xl font-bold text-black mb-4 md:mb-0">Fees</h1>
//             <div className="flex gap-3 items-center w-full md:w-auto">
//               <input
//                 type="text"
//                 placeholder="Search by Name or ID..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="p-2 md:p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-96 text-sm shadow-sm"
//               />
//               <CSVLink
//                 data={csvData}
//                 filename="fees.csv"
//                 className="bg-green-600 text-white px-4 py-2 md:px-5 md:py-3 rounded hover:bg-green-700 transition text-sm"
//               >
//                 Export CSV
//               </CSVLink>
//             </div>
//           </div>

//           {/* Filter */}
//           <div className="flex gap-3 mb-4">
//             {["All", "Paid", "Partial", "Overdue"].map((status) => (
//               <button
//                 key={status}
//                 onClick={() => setFilterStatus(status)}
//                 className={`px-3 py-1 rounded text-sm ${
//                   filterStatus === status
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-200 text-gray-700 hover:bg-gray-300"
//                 }`}
//               >
//                 {status}
//               </button>
//             ))}
//           </div>

//           {/* Fees Table */}
//           {loading ? (
//             <p className="text-center py-10 text-gray-500">Loading fees...</p>
//           ) : currentFees.length === 0 ? (
//             <p className="text-center py-10 text-gray-500">No fees found.</p>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="min-w-full bg-white rounded-lg shadow">
//                 <thead>
//                   <tr className="bg-gray-200 text-gray-700">
//                     <th className="py-2 px-3 text-left">Student Name</th>
//                     <th className="py-2 px-3 text-left">ID</th>
//                     <th className="py-2 px-3 text-left">Class</th>
//                     <th className="py-2 px-3 text-left">Amount</th>
//                     <th className="py-2 px-3 text-left">Paid</th>
//                     <th className="py-2 px-3 text-left">Balance</th>
//                     <th className="py-2 px-3 text-left">Status</th>
//                     <th className="py-2 px-3 text-left">Last Payment</th>
//                     <th className="py-2 px-3 text-center">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {currentFees.map((fee) => (
//                     <tr key={fee._id} className="border-b hover:bg-gray-50">
//                       <td className="py-2 px-3">{fee.studentName}</td>
//                       <td className="py-2 px-3">{fee.studentID}</td>
//                       <td className="py-2 px-3">{fee.className}</td>
//                       <td className="py-2 px-3">{fee.amount}</td>
//                       <td className="py-2 px-3">{fee.paidAmount}</td>
//                       <td className="py-2 px-3">{fee.amount - fee.paidAmount}</td>
//                       <td className="py-2 px-3">{fee.status}</td>
//                       <td className="py-2 px-3">{formatDate(fee.lastPayment)}</td>
//                       <td className="py-2 px-3 flex justify-center gap-2">
//                         {fee.status !== "Paid" && (
//                           <button
//                             onClick={() => markAsPaid(fee)}
//                             className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700"
//                           >
//                             Mark Paid
//                           </button>
//                         )}
//                         <button
//                           onClick={() => setEditFee(fee)}
//                           className="bg-yellow-400 text-white px-2 py-1 rounded text-xs hover:bg-yellow-500"
//                         >
//                           Edit
//                         </button>
//                         <button
//                           onClick={() => setDeleteFee(fee)}
//                           className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}

//           {/* Pagination */}
//           <div className="flex justify-center mt-4 gap-3">
//             <button
//               onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//               className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
//             >
//               Prev
//             </button>
//             <span className="px-3 py-1">
//               {currentPage} / {totalPages}
//             </span>
//             <button
//               onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//               className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
//             >
//               Next
//             </button>
//           </div>

//           {/* Edit Modal */}
//           {editFee && (
//             <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
//               <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 relative">
//                 <button
//                   onClick={() => setEditFee(null)}
//                   className="absolute top-3 right-3 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg"
//                 >
//                   &times;
//                 </button>
//                 <h2 className="text-xl font-bold mb-4 text-blue-600">Edit Fee</h2>
//                 <div className="space-y-3">
//                   <input
//                     type="number"
//                     name="amount"
//                     value={editFee.amount}
//                     onChange={handleEditChange}
//                     placeholder="Total Amount"
//                     className="w-full p-2 border border-gray-300 rounded"
//                   />
//                   <input
//                     type="number"
//                     name="paidAmount"
//                     value={editFee.paidAmount}
//                     onChange={handleEditChange}
//                     placeholder="Paid Amount"
//                     className="w-full p-2 border border-gray-300 rounded"
//                   />
//                   <select
//                     name="status"
//                     value={editFee.status}
//                     onChange={handleEditChange}
//                     className="w-full p-2 border border-gray-300 rounded"
//                   >
//                     <option value="Paid">Paid</option>
//                     <option value="Partial">Partial</option>
//                     <option value="Overdue">Overdue</option>
//                   </select>
//                   <div className="flex justify-end gap-2 mt-3">
//                     <button
//                       onClick={handleEditSubmit}
//                       className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//                     >
//                       Save
//                     </button>
//                     <button
//                       onClick={() => setEditFee(null)}
//                       className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Delete Modal */}
//           {deleteFee && (
//             <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
//               <div className="bg-white rounded-lg shadow-xl w-full max-w-xs p-5 text-center">
//                 <h2 className="text-lg font-bold mb-3 text-red-600">Confirm Delete</h2>
//                 <p className="text-gray-600 text-sm mb-5">
//                   Delete <strong>{deleteFee.studentName}</strong>?
//                 </p>
//                 <div className="flex justify-center gap-3">
//                   <button
//                     onClick={handleDeleteConfirm}
//                     className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
//                   >
//                     Delete
//                   </button>
//                   <button
//                     onClick={() => setDeleteFee(null)}
//                     className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Fees;

// src/Pages/Dashboard/Main-Dashboard/AllPages/Admin/Fees.jsx
// import React, { useState, useEffect } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { CSVLink } from "react-csv";

// // Utility function to format date
// const formatDate = (date) => {
//   if (!date) return "N/A";
//   try {
//     return new Date(date).toLocaleDateString();
//   } catch (err) {
//     return "Invalid Date";
//   }
// };

// const Fees = () => {
//   const [fees, setFees] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ✅ Fetch data from backend (dummy endpoint here)
//   useEffect(() => {
//     const fetchFees = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch("http://localhost:7000/fees");
//         if (!res.ok) throw new Error("Failed to fetch fees");
//         const data = await res.json();
//         setFees(data);
//       } catch (err) {
//         console.error("Error fetching fees:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFees();
//   }, []);

//   // ✅ Sanitize for CSV (strings/numbers only)
//   const csvData = fees.map((fee) => ({
//     StudentName: String(fee.studentName || ""),
//     StudentID: String(fee.studentID || ""),
//     Class: String(fee.className || ""),
//     Amount: Number(fee.amount || 0),
//     Paid: Number(fee.paidAmount || 0),
//     Balance: Number((fee.amount || 0) - (fee.paidAmount || 0)),
//     Status: String(fee.status || ""),
//     LastPayment: formatDate(fee.lastPayment),
//   }));

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6">
//         <h1 className="text-2xl font-bold mb-4">Fee Management</h1>

//         {/* CSV Export */}
//         <div className="mb-4">
//           <CSVLink
//             data={csvData}
//             filename="fees.csv"
//             className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition text-sm"
//           >
//             Export CSV
//           </CSVLink>
//         </div>

//         {/* Fee Table */}
//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <div className="overflow-x-auto bg-white rounded shadow">
//             <table className="min-w-full text-sm">
//               <thead>
//                 <tr className="bg-gray-200 text-left">
//                   <th className="px-4 py-2">Student Name</th>
//                   <th className="px-4 py-2">Student ID</th>
//                   <th className="px-4 py-2">Class</th>
//                   <th className="px-4 py-2">Amount</th>
//                   <th className="px-4 py-2">Paid</th>
//                   <th className="px-4 py-2">Balance</th>
//                   <th className="px-4 py-2">Status</th>
//                   <th className="px-4 py-2">Last Payment</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {fees.length > 0 ? (
//                   fees.map((fee, idx) => (
//                     <tr key={idx} className="border-t">
//                       <td className="px-4 py-2">{fee.studentName}</td>
//                       <td className="px-4 py-2">{fee.studentID}</td>
//                       <td className="px-4 py-2">{fee.className}</td>
//                       <td className="px-4 py-2">{fee.amount}</td>
//                       <td className="px-4 py-2">{fee.paidAmount}</td>
//                       <td className="px-4 py-2">
//                         {fee.amount - fee.paidAmount}
//                       </td>
//                       <td className="px-4 py-2">{fee.status}</td>
//                       <td className="px-4 py-2">{formatDate(fee.lastPayment)}</td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td className="px-4 py-2 text-center" colSpan="8">
//                       No fee records available
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Fees;

// src/Pages/Dashboard/Main-Dashboard/AllPages/Admin/Fees.jsx
// import React, { useState, useEffect } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";

// // Utility function to format date
// const formatDate = (date) => {
//   if (!date) return "N/A";
//   try {
//     return new Date(date).toLocaleDateString();
//   } catch (err) {
//     return "Invalid Date";
//   }
// };

// const Fees = () => {
//   const [fees, setFees] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ✅ Fetch data from backend (dummy endpoint here)
//   useEffect(() => {
//     const fetchFees = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch("http://localhost:7000/fees");
//         if (!res.ok) throw new Error("Failed to fetch fees");
//         const data = await res.json();
//         setFees(data);
//       } catch (err) {
//         console.error("Error fetching fees:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFees();
//   }, []);

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6">
//         <h1 className="text-2xl font-bold mb-6">Fee Management</h1>

//         {/* Fee Table */}
//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <div className="overflow-x-auto bg-white rounded shadow">
//             <table className="min-w-full text-sm">
//               <thead>
//                 <tr className="bg-gray-200 text-left">
//                   <th className="px-4 py-2">Student Name</th>
//                   <th className="px-4 py-2">Student ID</th>
//                   <th className="px-4 py-2">Class</th>
//                   <th className="px-4 py-2">Amount</th>
//                   <th className="px-4 py-2">Paid</th>
//                   <th className="px-4 py-2">Balance</th>
//                   <th className="px-4 py-2">Status</th>
//                   <th className="px-4 py-2">Last Payment</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {fees.length > 0 ? (
//                   fees.map((fee, idx) => (
//                     <tr key={idx} className="border-t hover:bg-gray-50">
//                       <td className="px-4 py-2">{fee.studentName}</td>
//                       <td className="px-4 py-2">{fee.studentID}</td>
//                       <td className="px-4 py-2">{fee.className}</td>
//                       <td className="px-4 py-2">{fee.amount}</td>
//                       <td className="px-4 py-2">{fee.paidAmount}</td>
//                       <td className="px-4 py-2">
//                         {fee.amount - fee.paidAmount}
//                       </td>
//                       <td
//                         className={`px-4 py-2 font-medium ${
//                           fee.status === "Paid"
//                             ? "text-green-600"
//                             : "text-red-600"
//                         }`}
//                       >
//                         {fee.status}
//                       </td>
//                       <td className="px-4 py-2">{formatDate(fee.lastPayment)}</td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td className="px-4 py-2 text-center" colSpan="8">
//                       No fee records available
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Fees;

// src/Pages/Dashboard/Main-Dashboard/AllPages/Admin/Fees.jsx
// import React, { useState, useEffect } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";

// // Utility function to format date
// const formatDate = (date) => {
//   if (!date) return "N/A";
//   try {
//     return new Date(date).toLocaleDateString();
//   } catch (err) {
//     return "Invalid Date";
//   }
// };

// const Fees = () => {
//   const [fees, setFees] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filter, setFilter] = useState("All");

//   // Fetch from backend
//   useEffect(() => {
//     const fetchFees = async () => {
//       setLoading(true);
//       try {
//         const res = await fetch("http://localhost:7000/fees");
//         if (!res.ok) throw new Error("Failed to fetch fees");
//         const data = await res.json();
//         setFees(data);
//       } catch (err) {
//         console.error("Error fetching fees:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFees();
//   }, []);

//   // Search + Filter
//   const filteredFees = fees.filter((fee) => {
//     const matchesSearch =
//       (fee.studentName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
//       (fee.studentID || "").toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilter = filter === "All" ? true : fee.status === filter;
//     return matchesSearch && matchesFilter;
//   });

//   // Summary Stats
//   const totalCollected = fees.reduce((sum, f) => sum + (f.paidAmount || 0), 0);
//   const totalPending = fees.reduce(
//     (sum, f) => sum + (f.amount - f.paidAmount),
//     0
//   );
//   const overdueCount = fees.filter((f) => f.status === "Overdue").length;

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main */}
//       <div className="flex-1 p-6">
//         <h1 className="text-3xl font-bold mb-6">Fee Management</h1>

//         {/* Summary Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//           <div className="bg-white shadow rounded-lg p-4">
//             <h2 className="text-sm text-gray-500">Total Collected</h2>
//             <p className="text-xl font-bold text-green-600">₹{totalCollected}</p>
//           </div>
//           <div className="bg-white shadow rounded-lg p-4">
//             <h2 className="text-sm text-gray-500">Total Pending</h2>
//             <p className="text-xl font-bold text-yellow-600">₹{totalPending}</p>
//           </div>
//           <div className="bg-white shadow rounded-lg p-4">
//             <h2 className="text-sm text-gray-500">Overdue Students</h2>
//             <p className="text-xl font-bold text-red-600">{overdueCount}</p>
//           </div>
//         </div>

//         {/* Search + Filters */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
//           <input
//             type="text"
//             placeholder="Search by Name or ID..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full md:w-1/3 p-2 border border-gray-300 rounded shadow-sm focus:ring-2 focus:ring-blue-500"
//           />

//           <div className="flex gap-2">
//             {["All", "Paid", "Partial", "Overdue"].map((status) => (
//               <button
//                 key={status}
//                 onClick={() => setFilter(status)}
//                 className={`px-3 py-1 rounded text-sm ${
//                   filter === status
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-200 hover:bg-gray-300"
//                 }`}
//               >
//                 {status}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Fee Table */}
//         {loading ? (
//           <p className="text-center py-10 text-gray-500">Loading...</p>
//         ) : filteredFees.length === 0 ? (
//           <p className="text-center py-10 text-gray-500">
//             No fee records found.
//           </p>
//         ) : (
//           <div className="overflow-x-auto bg-white rounded-lg shadow">
//             <table className="min-w-full text-sm">
//               <thead>
//                 <tr className="bg-gray-100 text-gray-700">
//                   <th className="px-4 py-2">Student Name</th>
//                   <th className="px-4 py-2">Student ID</th>
//                   <th className="px-4 py-2">Class</th>
//                   <th className="px-4 py-2">Amount</th>
//                   <th className="px-4 py-2">Paid</th>
//                   <th className="px-4 py-2">Balance</th>
//                   <th className="px-4 py-2">Status</th>
//                   <th className="px-4 py-2">Last Payment</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredFees.map((fee, idx) => (
//                   <tr key={idx} className="border-t hover:bg-gray-50">
//                     <td className="px-4 py-2">{fee.studentName}</td>
//                     <td className="px-4 py-2">{fee.studentID}</td>
//                     <td className="px-4 py-2">{fee.className}</td>
//                     <td className="px-4 py-2">₹{fee.amount}</td>
//                     <td className="px-4 py-2">₹{fee.paidAmount}</td>
//                     <td className="px-4 py-2">
//                       ₹{fee.amount - fee.paidAmount}
//                     </td>
//                     <td className="px-4 py-2">
//                       <span
//                         className={`px-2 py-1 rounded text-xs font-medium ${
//                           fee.status === "Paid"
//                             ? "bg-green-100 text-green-700"
//                             : fee.status === "Partial"
//                             ? "bg-yellow-100 text-yellow-700"
//                             : "bg-red-100 text-red-700"
//                         }`}
//                       >
//                         {fee.status}
//                       </span>
//                     </td>
//                     <td className="px-4 py-2">{formatDate(fee.lastPayment)}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Fees;

import React, { useState, useEffect } from "react";
import Sidebar from "../../GlobalFiles/Sidebar";
import { feesData } from "./feesData"; // import the duplicate data

// Utility function to format date
const formatDate = (date) => {
  if (!date) return "N/A";
  try {
    return new Date(date).toLocaleDateString();
  } catch (err) {
    return "Invalid Date";
  }
};

const Fees = () => {
  const [fees, setFees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    // Using local duplicate data
    setFees(feesData);
  }, []);

  // Search + Filter
  const filteredFees = fees.filter((fee) => {
    const matchesSearch =
      (fee.studentName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (fee.studentID || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "All" ? true : fee.status === filter;
    return matchesSearch && matchesFilter;
  });

  // Summary Stats
  const totalCollected = fees.reduce((sum, f) => sum + (f.paidAmount || 0), 0);
  const totalPending = fees.reduce(
    (sum, f) => sum + ((f.amount || 0) - (f.paidAmount || 0)),
    0
  );
  const overdueCount = fees.filter((f) => f.status === "Overdue").length;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Fee Management</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white shadow rounded-lg p-4">
            <h2 className="text-sm text-gray-500">Total Collected</h2>
            <p className="text-xl font-bold text-green-600">₹{totalCollected}</p>
          </div>
          <div className="bg-white shadow rounded-lg p-4">
            <h2 className="text-sm text-gray-500">Total Pending</h2>
            <p className="text-xl font-bold text-yellow-600">₹{totalPending}</p>
          </div>
          <div className="bg-white shadow rounded-lg p-4">
            <h2 className="text-sm text-gray-500">Overdue Students</h2>
            <p className="text-xl font-bold text-red-600">{overdueCount}</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
          <input
            type="text"
            placeholder="Search by Name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/3 p-2 border border-gray-300 rounded shadow-sm focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2 flex-wrap">
            {["All", "Paid", "Partial", "Overdue"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 rounded text-sm transition ${
                  filter === status
                    ? "bg-blue-600 text-white shadow"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="px-4 py-2">Student Name</th>
                <th className="px-4 py-2">Student ID</th>
                <th className="px-4 py-2">Class</th>
                <th className="px-4 py-2">Amount</th>
                <th className="px-4 py-2">Paid</th>
                <th className="px-4 py-2">Balance</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Last Payment</th>
              </tr>
            </thead>
            <tbody>
              {filteredFees.map((fee, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{fee.studentName}</td>
                  <td className="px-4 py-2">{fee.studentID}</td>
                  <td className="px-4 py-2">{fee.className}</td>
                  <td className="px-4 py-2">₹{fee.amount}</td>
                  <td className="px-4 py-2">₹{fee.paidAmount}</td>
                  <td className="px-4 py-2">₹{fee.amount - fee.paidAmount}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        fee.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : fee.status === "Partial"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {fee.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">{formatDate(fee.lastPayment)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Fees;


