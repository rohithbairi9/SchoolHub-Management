// const MyFees = () => {
//     return <div>MyFees Page</div>;
//   };
//   export default MyFees;


import React, { useState, useEffect } from "react";
import Sidebar from "../../GlobalFiles/Sidebar";

const MyFees = () => {
  const [fees, setFees] = useState([]);
  const [student, setStudent] = useState({
    name: "Rohith Kumar",
    roll: "23A101",
    class: "10-A",
  });

  useEffect(() => {
    // Dummy data — replace later with API call
    const sampleData = [
      { term: "Term 1", dueDate: "2025-06-30", amount: 15000, status: "Paid", paidOn: "2025-06-20" },
      { term: "Term 2", dueDate: "2025-09-30", amount: 15000, status: "Due", paidOn: null },
      { term: "Term 3", dueDate: "2025-12-30", amount: 15000, status: "Due", paidOn: null },
    ];
    setFees(sampleData);
  }, []);

  const totalFees = fees.reduce((sum, f) => sum + f.amount, 0);
  const totalPaid = fees
    .filter((f) => f.status === "Paid")
    .reduce((sum, f) => sum + f.amount, 0);
  const totalDue = totalFees - totalPaid;

  const paidPercent = ((totalPaid / totalFees) * 100).toFixed(1);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="bg-white shadow-xl rounded-2xl p-6">
          <h1 className="text-3xl font-semibold text-gray-700 mb-2">My Fees</h1>
          <p className="text-gray-500 mb-6">
            Welcome back, <span className="font-medium">{student.name}</span>
          </p>

          {/* --- Student Info Section --- */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Roll No</p>
              <p className="text-lg font-medium text-gray-700">{student.roll}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Class</p>
              <p className="text-lg font-medium text-gray-700">{student.class}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-gray-500">Total Fees Paid</p>
              <p className="text-lg font-semibold text-green-600">₹{totalPaid}</p>
            </div>
          </div>

          {/* --- Progress Bar --- */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
            <div
              className={`h-4 rounded-full ${
                paidPercent >= 75 ? "bg-green-500" : "bg-yellow-500"
              }`}
              style={{ width: `${paidPercent}%` }}
            ></div>
          </div>

          {/* --- Fees Table --- */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-200 text-gray-700">
                  <th className="py-2 px-4 border-b">Term</th>
                  <th className="py-2 px-4 border-b">Due Date</th>
                  <th className="py-2 px-4 border-b">Amount (₹)</th>
                  <th className="py-2 px-4 border-b">Status</th>
                  <th className="py-2 px-4 border-b">Paid On</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b">{fee.term}</td>
                    <td className="py-2 px-4 border-b">{fee.dueDate}</td>
                    <td className="py-2 px-4 border-b">₹{fee.amount}</td>
                    <td
                      className={`py-2 px-4 border-b font-medium ${
                        fee.status === "Paid"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {fee.status}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {fee.paidOn ? fee.paidOn : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* --- Summary Section --- */}
          <div className="mt-8 flex justify-between text-gray-600 text-sm">
            <p>Total Fees: ₹{totalFees}</p>
            <p>Paid: ₹{totalPaid}</p>
            <p>Due: ₹{totalDue}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyFees;
