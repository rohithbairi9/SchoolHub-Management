// import React from "react";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Navigate } from "react-router-dom";
// import { deleteDoubt, GetDoubts } from "../../../../../Redux/Datas/action";
// import Sidebar from "../../GlobalFiles/Sidebar";

// const Beds_Rooms = () => {
//   const { data } = useSelector((store) => store.auth);

//   const dispatch = useDispatch();

//   const beds = useSelector((state) => state.data.doubts);

//   const DeleteDoubt = (_id) => {
//     dispatch(deleteDoubt(_id));
//   };
//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   useEffect(() => {
//     if (user?.userType === "nurse") {
//       dispatch(GetDoubts({ studentID: user?._id }));
//     } else {
//       dispatch(GetDoubts());
//     }
//   }, [dispatch, user]);

//   if (data?.isAuthenticated === false) {
//     return <Navigate to={"/"} />;
//   }

//   return (
//     <>
//       <div className="container">
//         <Sidebar />
//         <div className="AfterSideBar">
//           <div className="Payment_Page">
//             <h1 style={{ marginBottom: "2rem" }}>Doubts</h1>
//             <div className="patientBox">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Class</th>
//                     <th>Subject</th>
//                     <th>Teacher</th>
//                     <th>Details</th>
//                     <th>Date</th>
//                     <th>Delete</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {beds?.map((ele) => {
//                     return (
//                       <tr>
//                         <td>{ele.class}</td>
//                         <td style={{ marginLeft: "1rem" }}>{ele.subject}</td>
//                         <td
//                           style={{
//                             color:
//                               ele.occupied === "available" ? "green" : "orange",
//                             fontWeight: "bold",
//                           }}
//                         >
//                           {ele.teacher}
//                         </td>
//                         <td>{ele.details}</td>
//                         <td>{ele.date}</td>
//                         <td
//                           style={{ color: "red", cursor: "pointer" }}
//                           onClick={() => DeleteDoubt(ele._id)}
//                         >
//                           Delete
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Beds_Rooms;



// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";

// const Beds_Rooms = () => {
//   const [doubts, setDoubts] = useState([
//     {
//       _id: "1",
//       rollNo: "101",
//       student: "Rahul Sharma",
//       class: "7A",
//       subject: "Mathematics",
//       doubt: "How to solve quadratic equations?",
//       date: "2025-09-10",
//       status: "Pending",
//     },
//     {
//       _id: "2",
//       rollNo: "102",
//       student: "Ananya Gupta",
//       class: "7B",
//       subject: "Science",
//       doubt: "What is Newton’s third law?",
//       date: "2025-09-11",
//       status: "Pending",
//     },
//   ]);

//   const markResolved = (id) => {
//     setDoubts((prev) =>
//       prev.map((d) =>
//         d._id === id ? { ...d, status: "Resolved" } : d
//       )
//     );
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       <Sidebar />
//       <div className="flex-1 p-6">
//         <h1 className="text-2xl font-bold mb-6">Student Doubts</h1>
//         <div className="bg-white shadow rounded-lg overflow-hidden">
//           <table className="w-full border">
//             <thead className="bg-gray-200">
//               <tr>
//                 <th className="px-3 py-2 border">Roll No</th>
//                 <th className="px-3 py-2 border">Student</th>
//                 <th className="px-3 py-2 border">Class</th>
//                 <th className="px-3 py-2 border">Subject</th>
//                 <th className="px-3 py-2 border">Doubt</th>
//                 <th className="px-3 py-2 border">Date</th>
//                 <th className="px-3 py-2 border">Status</th>
//                 <th className="px-3 py-2 border">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {doubts.map((d) => (
//                 <tr key={d._id}>
//                   <td className="px-3 py-2 border">{d.rollNo}</td>
//                   <td className="px-3 py-2 border">{d.student}</td>
//                   <td className="px-3 py-2 border">{d.class}</td>
//                   <td className="px-3 py-2 border">{d.subject}</td>
//                   <td className="px-3 py-2 border">{d.doubt}</td>
//                   <td className="px-3 py-2 border">{d.date}</td>
//                   <td
//                     className={`px-3 py-2 border font-semibold ${
//                       d.status === "Resolved" ? "text-green-600" : "text-orange-600"
//                     }`}
//                   >
//                     {d.status}
//                   </td>
//                   <td className="px-3 py-2 border text-center">
//                     {d.status === "Pending" ? (
//                       <button
//                         onClick={() => markResolved(d._id)}
//                         className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
//                       >
//                         Mark Resolved
//                       </button>
//                     ) : (
//                       "✅ Done"
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Beds_Rooms;


// import React, { useState } from "react";
// import { FaPen } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar"; // ✅ your sidebar

// const DoubtsPage = () => {
//   const [doubts, setDoubts] = useState([
//     {
//       id: 1,
//       student: "Ravi Kumar",
//       class: "10 A",
//       subject: "Mathematics",
//       question: "What is the difference between LCM and HCF?",
//       answer: "", // initially empty
//     },
//     {
//       id: 2,
//       student: "Anjali Sharma",
//       class: "9 B",
//       subject: "Science",
//       question: "Why do we see only one side of the moon?",
//       answer: "",
//     },
//   ]);

//   const [activeDoubt, setActiveDoubt] = useState(null);
//   const [answerText, setAnswerText] = useState("");

//   const handleAnswerSubmit = (id) => {
//     setDoubts((prev) =>
//       prev.map((d) =>
//         d.id === id ? { ...d, answer: answerText } : d
//       )
//     );
//     setAnswerText("");
//     setActiveDoubt(null);
//   };

//   return (
//     <div className="container flex">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* After sidebar */}
//       <div className="AfterSideBar flex-1 p-6 bg-gray-100 min-h-screen">
//         <h1 className="text-2xl font-bold mb-6">Student Doubts</h1>
//         <div className="bg-white shadow-md rounded-lg overflow-hidden">
//           <table className="w-full border-collapse">
//             <thead>
//               <tr className="bg-gray-200 text-left">
//                 <th className="p-3">Student</th>
//                 <th className="p-3">Class</th>
//                 <th className="p-3">Subject</th>
//                 <th className="p-3">Question</th>
//                 <th className="p-3">Answer</th>
//                 <th className="p-3">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {doubts.map((doubt) => (
//                 <tr key={doubt.id} className="border-b">
//                   <td className="p-3">{doubt.student}</td>
//                   <td className="p-3">{doubt.class}</td>
//                   <td className="p-3">{doubt.subject}</td>
//                   <td className="p-3">{doubt.question}</td>
//                   <td className="p-3 text-green-700 font-medium">
//                     {doubt.answer ? doubt.answer : "Not answered yet"}
//                   </td>
//                   <td className="p-3">
//                     <button
//                       onClick={() => setActiveDoubt(doubt.id)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       <FaPen />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* Answer box (only for active doubt) */}
//           {activeDoubt && (
//             <div className="p-4 bg-gray-50 border-t">
//               <h2 className="font-semibold mb-2">Write Answer</h2>
//               <textarea
//                 value={answerText}
//                 onChange={(e) => setAnswerText(e.target.value)}
//                 placeholder="Type your answer here..."
//                 className="w-full p-2 border rounded mb-3"
//               />
//               <button
//                 onClick={() => handleAnswerSubmit(activeDoubt)}
//                 className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//               >
//                 Submit Answer
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoubtsPage;


// import React, { useState } from "react";
// import { FaPen } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar"; // ✅ Sidebar included

// const DoubtsPage = () => {
//   const [doubts, setDoubts] = useState([
//     {
//       id: 1,
//       student: "Ravi Kumar",
//       class: "10 A",
//       subject: "Mathematics",
//       question: "What is the difference between LCM and HCF?",
//       answer: "",
//     },
//     {
//       id: 2,
//       student: "Anjali Sharma",
//       class: "9 B",
//       subject: "Science",
//       question: "Why do we see only one side of the moon?",
//       answer: "",
//     },
//   ]);

//   const [activeDoubt, setActiveDoubt] = useState(null);
//   const [answerText, setAnswerText] = useState("");

//   const handleAnswerSubmit = () => {
//     if (!activeDoubt) return;
//     setDoubts((prev) =>
//       prev.map((d) =>
//         d.id === activeDoubt ? { ...d, answer: answerText } : d
//       )
//     );
//     setAnswerText("");
//     setActiveDoubt(null);
//   };

//   return (
//     <div className="container flex">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* After sidebar */}
//       <div className="AfterSideBar flex-1 p-6 bg-gray-100 min-h-screen">
//         <h1 className="text-2xl font-bold mb-6">Student Doubts</h1>

//         {/* Doubts Table */}
//         <div className="bg-white shadow-md rounded-lg overflow-hidden">
//           <table className="w-full border-collapse">
//             <thead>
//               <tr className="bg-gray-200 text-left">
//                 <th className="p-3">Student</th>
//                 <th className="p-3">Class</th>
//                 <th className="p-3">Subject</th>
//                 <th className="p-3">Question</th>
//                 <th className="p-3">Answer</th>
//                 <th className="p-3">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {doubts.map((doubt) => (
//                 <tr key={doubt.id} className="border-b">
//                   <td className="p-3">{doubt.student}</td>
//                   <td className="p-3">{doubt.class}</td>
//                   <td className="p-3">{doubt.subject}</td>
//                   <td className="p-3">{doubt.question}</td>
//                   <td className="p-3 text-green-700 font-medium">
//                     {doubt.answer ? doubt.answer : "Not answered yet"}
//                   </td>
//                   <td className="p-3">
//                     <button
//                       onClick={() => setActiveDoubt(doubt.id)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       <FaPen />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Answer Box at bottom */}
//         {activeDoubt && (
//           <div className="mt-6 p-4 bg-white shadow-md rounded-lg">
//             <h2 className="font-semibold mb-2">Write Answer</h2>
//             <textarea
//               value={answerText}
//               onChange={(e) => setAnswerText(e.target.value)}
//               placeholder="Type your answer here..."
//               className="w-full p-2 border rounded mb-3"
//             />
//             <button
//               onClick={handleAnswerSubmit}
//               className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//             >
//               Submit Answer
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DoubtsPage;


// import React, { useState } from "react";
// import { FaPen } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";

// const DoubtsPage = () => {
//   const [doubts, setDoubts] = useState([
//     {
//       id: 1,
//       student: "Ravi Kumar",
//       class: "10 A",
//       subject: "Mathematics",
//       question: "What is the difference between LCM and HCF?",
//     },
//     {
//       id: 2,
//       student: "Anjali Sharma",
//       class: "9 B",
//       subject: "Science",
//       question: "Why do we see only one side of the moon?",
//     },
//   ]);

//   const [answers, setAnswers] = useState({}); // store answers by doubt id
//   const [activeDoubt, setActiveDoubt] = useState(null);
//   const [answerText, setAnswerText] = useState("");

//   const handleAnswerSubmit = () => {
//     if (!activeDoubt || !answerText) return;
//     setAnswers((prev) => ({
//       ...prev,
//       [activeDoubt]: answerText,
//     }));
//     setAnswerText("");
//     setActiveDoubt(null);
//   };

//   return (
//     <div className="container flex">
//       {/* Sidebar */}
//       <Sidebar />

//       <div className="AfterSideBar flex-1 p-6 bg-gray-100 min-h-screen">
//         <h1 className="text-2xl font-bold mb-6">Student Doubts</h1>

//         {/* Doubts Table */}
//         <div className="bg-white shadow-md rounded-lg overflow-hidden">
//           <table className="w-full border-collapse">
//             <thead>
//               <tr className="bg-gray-200 text-left">
//                 <th className="p-3">Student</th>
//                 <th className="p-3">Class</th>
//                 <th className="p-3">Subject</th>
//                 <th className="p-3">Question</th>
//                 <th className="p-3">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {doubts.map((doubt) => (
//                 <tr key={doubt.id} className="border-b">
//                   <td className="p-3">{doubt.student}</td>
//                   <td className="p-3">{doubt.class}</td>
//                   <td className="p-3">{doubt.subject}</td>
//                   <td className="p-3">{doubt.question}</td>
//                   <td className="p-3">
//                     <button
//                       onClick={() => setActiveDoubt(doubt.id)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       <FaPen />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Answer Box at bottom */}
//         {activeDoubt && (
//           <div className="mt-6 p-4 bg-white shadow-md rounded-lg">
//             <h2 className="font-semibold mb-2">Write Answer</h2>
//             <textarea
//               value={answerText}
//               onChange={(e) => setAnswerText(e.target.value)}
//               placeholder="Type your answer here..."
//               className="w-full p-2 border rounded mb-3"
//             />
//             <button
//               onClick={handleAnswerSubmit}
//               className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//             >
//               Submit Answer
//             </button>
//           </div>
//         )}

//         {/* Answers Display Section */}
//         <div className="mt-8">
//           <h2 className="text-xl font-semibold mb-4">Answers</h2>
//           {Object.keys(answers).length === 0 ? (
//             <p className="text-gray-600">No answers submitted yet.</p>
//           ) : (
//             <div className="space-y-4">
//               {doubts.map(
//                 (d) =>
//                   answers[d.id] && (
//                     <div
//                       key={d.id}
//                       className="bg-white shadow rounded-lg p-4 border"
//                     >
//                       <p className="font-semibold text-gray-800">
//                         Q: {d.question}
//                       </p>
//                       <p className="mt-2 text-gray-700">
//                         <span className="font-semibold">Answer:</span>{" "}
//                         {answers[d.id]}
//                       </p>
//                     </div>
//                   )
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoubtsPage;



import React, { useState } from "react";
import { FaPen } from "react-icons/fa";
import Sidebar from "../../GlobalFiles/Sidebar";

const DoubtsPage = () => {
  const [doubts, setDoubts] = useState([
    {
      id: 1,
      student: "Ravi Kumar",
      class: "10 A",
      subject: "Mathematics",
      question: "What is the difference between LCM and HCF?",
      status: "Pending",
    },
    {
      id: 2,
      student: "Anjali Sharma",
      class: "9 B",
      subject: "Science",
      question: "Why do we see only one side of the moon?",
      status: "Pending",
    },
  ]);

  const [answers, setAnswers] = useState({});
  const [activeDoubt, setActiveDoubt] = useState(null);
  const [answerText, setAnswerText] = useState("");

  const handleAnswerSubmit = () => {
    if (!activeDoubt || !answerText) return;

    // store answer
    setAnswers((prev) => ({
      ...prev,
      [activeDoubt]: answerText,
    }));

    // update status of that doubt
    setDoubts((prev) =>
      prev.map((d) =>
        d.id === activeDoubt ? { ...d, status: "Resolved" } : d
      )
    );

    setAnswerText("");
    setActiveDoubt(null);
  };

  return (
    <div className="container flex">
      <Sidebar />

      <div className="AfterSideBar flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-6">Student Doubts</h1>

        {/* Doubts Table */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Student</th>
                <th className="p-3">Class</th>
                <th className="p-3">Subject</th>
                <th className="p-3">Question</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {doubts.map((doubt) => (
                <tr key={doubt.id} className="border-b">
                  <td className="p-3">{doubt.student}</td>
                  <td className="p-3">{doubt.class}</td>
                  <td className="p-3">{doubt.subject}</td>
                  <td className="p-3">{doubt.question}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        doubt.status === "Pending"
                          ? "bg-yellow-200 text-yellow-800"
                          : "bg-green-200 text-green-800"
                      }`}
                    >
                      {doubt.status}
                    </span>
                  </td>
                  <td className="p-3">
                    {doubt.status === "Pending" && (
                      <button
                        onClick={() => setActiveDoubt(doubt.id)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <FaPen />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Answer Box */}
        {activeDoubt && (
          <div className="mt-6 p-4 bg-white shadow-md rounded-lg">
            <h2 className="font-semibold mb-2">Write Answer</h2>
            <textarea
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full p-2 border rounded mb-3"
            />
            <button
              onClick={handleAnswerSubmit}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Submit Answer
            </button>
          </div>
        )}

        {/* Answers Section */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Answered Doubts</h2>
          {Object.keys(answers).length === 0 ? (
            <p className="text-gray-600">No answers submitted yet.</p>
          ) : (
            <div className="space-y-4">
              {doubts.map(
                (d) =>
                  answers[d.id] && (
                    <div
                      key={d.id}
                      className="bg-white shadow rounded-lg p-4 border"
                    >
                      <p className="font-semibold text-gray-800">
                        Q: {d.question}
                      </p>
                      <p className="mt-2 text-gray-700">
                        <span className="font-semibold">Answer:</span>{" "}
                        {answers[d.id]}
                      </p>
                      <p className="mt-2 text-sm text-green-700 font-semibold">
                        Status: {d.status}
                      </p>
                    </div>
                  )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoubtsPage;
