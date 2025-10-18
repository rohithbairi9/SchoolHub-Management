// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { ImMenu } from "react-icons/im";
// import { FiLogOut } from "react-icons/fi";
// import {
//   MdDashboardCustomize,
//   MdAssignment,
//   MdClass,
//   MdOutlinePayments,
//   MdOutlineEmojiEvents,
// } from "react-icons/md";
// import {
//   AiOutlineUserAdd,
//   AiOutlineQuestionCircle,
// } from "react-icons/ai";
// import { CgProfile } from "react-icons/cg";
// import { FaChalkboardTeacher } from "react-icons/fa";
// import { BiNotepad, BiDetail } from "react-icons/bi";
// import { BsFillBookmarkCheckFill } from "react-icons/bs";
// import { RiAdminLine } from "react-icons/ri";

// import "./CommonCSS.scss";

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dispatch = useDispatch();

//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   function toggle() {
//     setIsOpen(!isOpen);
//   }

//   return (
//     <div>
//       <div style={{ width: isOpen ? "200px" : "70px" }} className="sidebar">
//         {/* Top Section */}
//         <div className="top_section">
//           <h1 style={{ display: isOpen ? "block" : "none" }} className="logo">
//             S<span style={{ color: "#007bff" }}>HUB</span>
//           </h1>
//           <div style={{ marginLeft: isOpen ? "50px" : "0px" }} className="bars">
//             <ImMenu onClick={toggle} style={{ cursor: "pointer" }} />
//           </div>
//         </div>
//         <hr />

//         {/* Sidebar Links */}
//         <div className="bottomSection">
//           {/* Dashboard for all */}
//           <Link className="link" to="/dashboard">
//             <div className="icon"><MdDashboardCustomize className="mainIcon" /></div>
//             <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Dashboard</div>
//           </Link>

//           {/* ================= STUDENT ================= */}
//           {user?.userType === "student" && (
//             <>
//               <Link className="link" to="/studentprofile">
//                 <div className="icon"><CgProfile className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">My Profile</div>
//               </Link>

//               <Link className="link" to="/myattendance">
//                 <div className="icon"><MdAssignment className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">My Attendance</div>
//               </Link>

//               <Link className="link" to="/myfees">
//                 <div className="icon"><MdOutlinePayments className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">My Fees</div>
//               </Link>

//               <Link className="link" to="/studentnotices">
//                 <div className="icon"><BiNotepad className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Notices</div>
//               </Link>

//               <Link className="link" to="/adddoubt">
//                 <div className="icon"><AiOutlineQuestionCircle className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Ask Doubt</div>
//               </Link>

//               <Link className="link" to="/myreports">
//                 <div className="icon"><BsFillBookmarkCheckFill className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">My Reports</div>
//               </Link>
//             </>
//           )}

//           {/* ================= TEACHER ================= */}
//           {user?.userType === "teacher" && (
//             <>
//               <Link className="link" to="/teacherprofile">
//                 <div className="icon"><CgProfile className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">My Profile</div>
//               </Link>

//               <Link className="link" to="/markattendance">
//                 <div className="icon"><MdAssignment className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Mark Attendance</div>
//               </Link>

//               <Link className="link" to="/doubts">
//                 <div className="icon"><AiOutlineQuestionCircle className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Student Doubts</div>
//               </Link>

//               <Link className="link" to="/createreport">
//                 <div className="icon"><BiDetail className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Create Report</div>
//               </Link>
//             </>
//           )}

//           {/* ================= ADMIN ================= */}
//           {user?.userType === "admin" && (
//             <>
//               <Link className="link" to="/teachers">
//                 <div className="icon"><FaChalkboardTeacher className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Manage Teachers</div>
//               </Link>

//               <Link className="link" to="/students">
//                 <div className="icon"><AiOutlineUserAdd className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Manage Students</div>
//               </Link>

//               <Link className="link" to="/classes">
//                 <div className="icon"><MdClass className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Manage Classes</div>
//               </Link>

//               <Link className="link" to="/admins">
//                 <div className="icon"><RiAdminLine className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Manage Admins</div>
//               </Link>

//               <Link className="link" to="/addnotice">
//                 <div className="icon"><BiNotepad className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Add Notice</div>
//               </Link>

//               <Link className="link" to="/viewattendance">
//                 <div className="icon"><MdAssignment className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">View Attendance</div>
//               </Link>

//               <Link className="link" to="/fees">
//                 <div className="icon"><MdOutlinePayments className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Fee Management</div>
//               </Link>
//             </>
//           )}

//           {/* ================= PARENT =================
//           {user?.userType === "parent" && (
//             <>
//               <Link className="link" to="/childprofile">
//                 <div className="icon"><CgProfile className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Child Profile</div>
//               </Link>

//               <Link className="link" to="/childattendance">
//                 <div className="icon"><MdAssignment className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Child Attendance</div>
//               </Link>

//               <Link className="link" to="/childfees">
//                 <div className="icon"><MdOutlinePayments className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Fee Status</div>
//               </Link>

//               <Link className="link" to="/parentnotices">
//                 <div className="icon"><BiNotepad className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Notices</div>
//               </Link>

//               <Link className="link" to="/childreports">
//                 <div className="icon"><BsFillBookmarkCheckFill className="mainIcon" /></div>
//                 <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Reports</div>
//               </Link>
//             </>
//           )} */}

//           {/* Logout for all */}
//           <br />
//           <hr />
//           <Link
//             className="LogOutPath link"
//             onClick={() => dispatch({ type: "AUTH_LOGOUT" })}
//             to="/"
//           >
//             <div className="icon"><FiLogOut /></div>
//             <div style={{ display: isOpen ? "block" : "none" }} className="link_text">Logout</div>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { ImMenu } from "react-icons/im";
// import { FiLogOut } from "react-icons/fi";
// import {
//   MdDashboardCustomize,
//   MdAssignment,
//   MdClass,
//   MdOutlinePayments,
// } from "react-icons/md";
// import { AiOutlineUserAdd, AiOutlineQuestionCircle } from "react-icons/ai";
// import { CgProfile } from "react-icons/cg";
// import { FaChalkboardTeacher } from "react-icons/fa";
// import { BiNotepad, BiDetail } from "react-icons/bi";
// import { BsFillBookmarkCheckFill } from "react-icons/bs";
// import { RiAdminLine } from "react-icons/ri";
// import "./Sidebar.scss";

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(true);
//   const dispatch = useDispatch();
//   const location = useLocation();

//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   const toggle = () => setIsOpen(!isOpen);

//   const MenuItem = ({ to, icon: Icon, text }) => (
//     <Link
//       to={to}
//       className={`link ${location.pathname === to ? "active" : ""}`}
//     >
//       <Icon className="icon" />
//       {isOpen && <span className="text">{text}</span>}
//     </Link>
//   );

//   return (
//     <div className={`sidebar ${isOpen ? "expanded" : "collapsed"}`}>
//       {/* Top Section */}
//       <div className="top_section">
//         <h1 className="logo">
//           S<span className="highlight">HUB</span>
//         </h1>
//         <div className="bars">
//           <ImMenu onClick={toggle} />
//         </div>
//       </div>

//       {/* User Type */}
//       {user?.userType && (
//         <div className="userType">
//           {isOpen ? user.userType.toUpperCase() : user.userType[0].toUpperCase()}
//         </div>
//       )}

//       {/* Menu */}
//       <div className="menu">
//         <MenuItem to="/dashboard" icon={MdDashboardCustomize} text="Dashboard" />

//         {/* Student */}
//         {user?.userType === "student" && (
//           <>
//             <MenuItem to="/studentprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/myattendance" icon={MdAssignment} text="My Attendance" />
//             <MenuItem to="/myfees" icon={MdOutlinePayments} text="My Fees" />
//             <MenuItem to="/studentnotices" icon={BiNotepad} text="Notices" />
//             <MenuItem to="/adddoubt" icon={AiOutlineQuestionCircle} text="Ask Doubt" />
//             <MenuItem to="/myreports" icon={BsFillBookmarkCheckFill} text="My Reports" />
//           </>
//         )}

//         {/* Teacher */}
//         {user?.userType === "teacher" && (
//           <>
//             <MenuItem to="/teacherprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/markattendance" icon={MdAssignment} text="Mark Attendance" />
//             <MenuItem to="/doubts" icon={AiOutlineQuestionCircle} text="Student Doubts" />
//             <MenuItem to="/createreport" icon={BiDetail} text="Create Report" />
//           </>
//         )}

//         {/* Admin */}
//         {user?.userType === "admin" && (
//           <>
//             <MenuItem to="/teachers" icon={FaChalkboardTeacher} text="Teachers" />
//             <MenuItem to="/students" icon={AiOutlineUserAdd} text="Students" />
//             <MenuItem to="/classes" icon={MdClass} text="Classes" />
//             <MenuItem to="/admins" icon={RiAdminLine} text="Admins" />
//             <MenuItem to="/addnotice" icon={BiNotepad} text="Add Notice" />
//             <MenuItem to="/viewattendance" icon={MdAssignment} text="View Attendance" />
//             <MenuItem to="/fees" icon={MdOutlinePayments} text="Fee Management" />
//           </>
//         )}

//         {/* Logout */}
//         <div className="logout">
//           <Link
//             className="link"
//             onClick={() => dispatch({ type: "AUTH_LOGOUT" })}
//             to="/"
//           >
//             <FiLogOut className="icon" />
//             {isOpen && <span className="text">Logout</span>}
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { ImMenu } from "react-icons/im";
// import { FiLogOut } from "react-icons/fi";
// import {
//   MdDashboardCustomize,
//   MdAssignment,
//   MdClass,
//   MdOutlinePayments,
// } from "react-icons/md";
// import { AiOutlineUserAdd, AiOutlineQuestionCircle } from "react-icons/ai";
// import { CgProfile } from "react-icons/cg";
// import { FaChalkboardTeacher } from "react-icons/fa";
// import { BiNotepad, BiDetail } from "react-icons/bi";
// import { BsFillBookmarkCheckFill } from "react-icons/bs";
// import { RiAdminLine } from "react-icons/ri";

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(true);
//   const dispatch = useDispatch();
//   const location = useLocation();

//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   const toggle = () => setIsOpen(!isOpen);

//   const MenuItem = ({ to, icon: Icon, text }) => (
//     <Link
//       to={to}
//       className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-300 
//         ${
//           location.pathname === to
//             ? "bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold shadow-md"
//             : "text-gray-300 hover:bg-blue-600/10 hover:text-blue-500 hover:translate-x-1"
//         }`}
//     >
//       <Icon className="text-xl flex-shrink-0" />
//       {isOpen && <span className="whitespace-nowrap">{text}</span>}
//     </Link>
//   );

//   return (
//     <div
//       className={`h-screen fixed top-0 left-0 z-50 flex flex-col transition-all duration-300 
//       bg-gray-900/95 backdrop-blur-lg shadow-xl text-white 
//       ${isOpen ? "w-60" : "w-20"}`}
//     >
//       {/* Top Section */}
//       <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
//         <h1 className="text-2xl font-extrabold tracking-wide">
//           S<span className="text-blue-500">HUB</span>
//         </h1>
//         <button
//           onClick={toggle}
//           className="text-gray-300 hover:text-blue-500 transition-transform duration-200 hover:rotate-90"
//         >
//           <ImMenu size={22} />
//         </button>
//       </div>

//       {/* User Type */}
//       {user?.userType && (
//         <div className="text-center py-2 bg-gray-800 text-sm text-gray-200 font-semibold border-b border-gray-700">
//           {isOpen ? user.userType.toUpperCase() : user.userType[0].toUpperCase()}
//         </div>
//       )}

//       {/* Menu */}
//       <div className="flex-1 flex flex-col gap-1 p-3">
//         <MenuItem to="/dashboard" icon={MdDashboardCustomize} text="Dashboard" />

//         {/* Student */}
//         {user?.userType === "student" && (
//           <>
//             <MenuItem to="/studentprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/myattendance" icon={MdAssignment} text="My Attendance" />
//             <MenuItem to="/myfees" icon={MdOutlinePayments} text="My Fees" />
//             <MenuItem to="/studentnotices" icon={BiNotepad} text="Notices" />
//             <MenuItem to="/adddoubt" icon={AiOutlineQuestionCircle} text="Ask Doubt" />
//             <MenuItem to="/myreports" icon={BsFillBookmarkCheckFill} text="My Reports" />
//           </>
//         )}

//         {/* Teacher */}
//         {user?.userType === "teacher" && (
//           <>
//             <MenuItem to="/teacherprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/markattendance" icon={MdAssignment} text="Mark Attendance" />
//             <MenuItem to="/doubts" icon={AiOutlineQuestionCircle} text="Student Doubts" />
//             <MenuItem to="/createreport" icon={BiDetail} text="Create Report" />
//           </>
//         )}

//         {/* Admin */}
//         {user?.userType === "admin" && (
//           <>
//             <MenuItem to="/teachers" icon={FaChalkboardTeacher} text="Teachers" />
//             <MenuItem to="/students" icon={AiOutlineUserAdd} text="Students" />
//             <MenuItem to="/classes" icon={MdClass} text="Classes" />
//             <MenuItem to="/admins" icon={RiAdminLine} text="Admins" />
//             <MenuItem to="/addnotice" icon={BiNotepad} text="Add Notice" />
//             <MenuItem to="/viewattendance" icon={MdAssignment} text="View Attendance" />
//             <MenuItem to="/fees" icon={MdOutlinePayments} text="Fee Management" />
//           </>
//         )}
//       </div>

//       {/* Logout */}
//       <div className="mt-auto border-t border-gray-700 p-3">
//         <Link
//           className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-500 rounded-md transition-all duration-200"
//           onClick={() => dispatch({ type: "AUTH_LOGOUT" })}
//           to="/"
//         >
//           <FiLogOut className="text-xl" />
//           {isOpen && <span>Logout</span>}
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { ImMenu } from "react-icons/im";
// import { FiLogOut } from "react-icons/fi";
// import {
//   MdDashboardCustomize,
//   MdAssignment,
//   MdClass,
//   MdOutlinePayments,
// } from "react-icons/md";
// import { AiOutlineUserAdd, AiOutlineQuestionCircle } from "react-icons/ai";
// import { CgProfile } from "react-icons/cg";
// import { FaChalkboardTeacher } from "react-icons/fa";
// import { BiNotepad, BiDetail } from "react-icons/bi";
// import { BsFillBookmarkCheckFill } from "react-icons/bs";
// import { RiAdminLine } from "react-icons/ri";

// const Sidebar = ({ children }) => {
//   const [isOpen, setIsOpen] = useState(true);
//   const dispatch = useDispatch();
//   const location = useLocation();

//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   const toggle = () => setIsOpen(!isOpen);

//   const MenuItem = ({ to, icon: Icon, text }) => (
//     <Link
//       to={to}
//       className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-300 
//         ${
//           location.pathname === to
//             ? "bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold shadow-md"
//             : "text-gray-300 hover:bg-blue-600/10 hover:text-blue-500 hover:translate-x-1"
//         }`}
//     >
//       <Icon className="text-xl flex-shrink-0" />
//       {isOpen && <span className="whitespace-nowrap">{text}</span>}
//     </Link>
//   );

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <div
//         className={`h-screen fixed top-0 left-0 z-50 flex flex-col transition-all duration-300 
//         bg-gray-900/95 backdrop-blur-lg shadow-xl text-white
//         ${isOpen ? "w-60" : "w-20"}`}
//       >
//         {/* Top Section */}
//         <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
//           <h1 className="text-2xl font-extrabold tracking-wide">
//             S<span className="text-blue-500">HUB</span>
//           </h1>
//           <button
//             onClick={toggle}
//             className="text-gray-300 hover:text-blue-500 transition-transform duration-200 hover:rotate-90"
//           >
//             <ImMenu size={22} />
//           </button>
//         </div>

//         {/* User Type */}
//         {user?.userType && (
//           <div className="text-center py-2 bg-gray-800 text-sm text-gray-200 font-semibold border-b border-gray-700">
//             {isOpen
//               ? user.userType.toUpperCase()
//               : user.userType[0].toUpperCase()}
//           </div>
//         )}

//         {/* Menu */}
//         <div className="flex-1 flex flex-col gap-1 p-3 overflow-y-auto">
//           <MenuItem
//             to="/dashboard"
//             icon={MdDashboardCustomize}
//             text="Dashboard"
//           />

//           {/* Student */}
//           {user?.userType === "student" && (
//             <>
//               <MenuItem to="/studentprofile" icon={CgProfile} text="My Profile" />
//               <MenuItem to="/myattendance" icon={MdAssignment} text="My Attendance" />
//               <MenuItem to="/myfees" icon={MdOutlinePayments} text="My Fees" />
//               <MenuItem to="/studentnotices" icon={BiNotepad} text="Notices" />
//               <MenuItem to="/adddoubt" icon={AiOutlineQuestionCircle} text="Ask Doubt" />
//               <MenuItem to="/myreports" icon={BsFillBookmarkCheckFill} text="My Reports" />
//             </>
//           )}

//           {/* Teacher */}
//           {user?.userType === "teacher" && (
//             <>
//               <MenuItem to="/teacherprofile" icon={CgProfile} text="My Profile" />
//               <MenuItem to="/markattendance" icon={MdAssignment} text="Mark Attendance" />
//               <MenuItem to="/doubts" icon={AiOutlineQuestionCircle} text="Student Doubts" />
//               <MenuItem to="/createreport" icon={BiDetail} text="Create Report" />
//             </>
//           )}

//           {/* Admin */}
//           {user?.userType === "admin" && (
//             <>
//               <MenuItem to="/teachers" icon={FaChalkboardTeacher} text="Teachers" />
//               <MenuItem to="/students" icon={AiOutlineUserAdd} text="Students" />
//               <MenuItem to="/classes" icon={MdClass} text="Classes" />
//               <MenuItem to="/admins" icon={RiAdminLine} text="Admins" />
//               <MenuItem to="/addnotice" icon={BiNotepad} text="Add Notice" />
//               <MenuItem to="/viewattendance" icon={MdAssignment} text="View Attendance" />
//               <MenuItem to="/fees" icon={MdOutlinePayments} text="Fee Management" />
//             </>
//           )}
//         </div>

//         {/* Logout */}
//         <div className="mt-auto border-t border-gray-700 p-3">
//           <Link
//             className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-500 rounded-md transition-all duration-200"
//             onClick={() => dispatch({ type: "AUTH_LOGOUT" })}
//             to="/"
//           >
//             <FiLogOut className="text-xl" />
//             {isOpen && <span>Logout</span>}
//           </Link>
//         </div>
//       </div>

//       {/* Main Content wrapper — ensures sidebar & content side by side */}
//       <div
//         className={`flex-1 min-h-screen transition-all duration-300 bg-gray-100 p-6
//         ${isOpen ? "ml-60" : "ml-20"}`}
//       >
//         {children}
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

// Sidebar.jsx
// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { ImMenu } from "react-icons/im";
// import { FiLogOut } from "react-icons/fi";
// import {
//   MdDashboardCustomize,
//   MdAssignment,
//   MdClass,
//   MdOutlinePayments,
// } from "react-icons/md";
// import { AiOutlineUserAdd, AiOutlineQuestionCircle } from "react-icons/ai";
// import { CgProfile } from "react-icons/cg";
// import { FaChalkboardTeacher } from "react-icons/fa";
// import { BiNotepad, BiDetail } from "react-icons/bi";
// import { BsFillBookmarkCheckFill } from "react-icons/bs";
// import { RiAdminLine } from "react-icons/ri";

// /**
//  * Sidebar component (Tailwind)
//  *
//  * - Expands (wide) / collapses (narrow)
//  * - When toggled it adjusts the page padding-left so the main content shifts accordingly.
//  * - Shows role + ID (if available). In collapsed mode the logo text is hidden and only the bars (menu) icon is shown.
//  * - Uses title attributes as tooltips in collapsed mode.
//  *
//  * Usage notes:
//  * - This component sets document.body.style.paddingLeft to keep the rest of the app shifted.
//  *   If you prefer controlling layout from your main layout wrapper, remove that behavior and
//  *   instead consume the CSS variable `--sidebar-width` which this component also sets on :root.
//  */

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(true);
//   const dispatch = useDispatch();
//   const location = useLocation();

//   // read user from redux (keeps same shape as your existing code)
//   const {
//     data: { user } = {},
//   } = useSelector((state) => state.auth || { data: {} });

//   // compute a friendly short id to display (try common fields)
//   const userId =
//     user?.userID || user?.id || user?._id || user?.email || user?.username || "";

//   // widths used for layout shifting (kept in sync with tailwind classes)
//   const OPEN_WIDTH = "260px";
//   const CLOSED_WIDTH = "72px";

//   // set CSS variable and adjust body padding so content shifts to right/left automatically
//   useEffect(() => {
//     const width = isOpen ? OPEN_WIDTH : CLOSED_WIDTH;
//     // set CSS variable on :root
//     document.documentElement.style.setProperty("--sidebar-width", width);
//     // set body padding-left so existing layout shifts (this is global; safe for many apps)
//     // you can remove this if you prefer to handle layout in your main wrapper.
//     const prevPadding = document.body.style.paddingLeft;
//     document.body.style.transition = "padding-left 220ms ease";
//     document.body.style.paddingLeft = width;

//     return () => {
//       // cleanup: restore previous value (best-effort)
//       document.body.style.paddingLeft = prevPadding || "";
//     };
//   }, [isOpen]);

//   const toggle = () => setIsOpen((s) => !s);

//   // small helper that renders nav items
//   const MenuItem = ({ to, icon: Icon, text }) => {
//     const active = location.pathname === to;
//     const base =
//       "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 select-none";
//     const activeCls =
//       "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform translate-x-0";
//     const idleCls =
//       "text-gray-200 hover:bg-white/5 hover:text-blue-300 hover:translate-x-1";

//     return (
//       <Link
//         to={to}
//         title={!isOpen ? text : undefined} // native tooltip when collapsed
//         className={`${base} ${active ? activeCls : idleCls}`}
//         aria-current={active ? "page" : undefined}
//       >
//         <Icon className="text-xl flex-shrink-0" />
//         {isOpen && <span className="whitespace-nowrap text-sm font-medium">{text}</span>}
//       </Link>
//     );
//   };

//   return (
//     <aside
//       aria-label="Sidebar navigation"
//       className={`fixed top-0 left-0 z-50 h-screen flex flex-col transition-all duration-300
//         bg-gradient-to-b ${isOpen ? "from-gray-900 to-slate-900" : "from-gray-900 to-gray-900"}
//         text-white shadow-2xl ${isOpen ? "w-[260px]" : "w-[72px]"}`}
//     >
//       {/* Header area */}
//       <div
//         className={`flex items-center ${
//           isOpen ? "justify-between px-4 py-4" : "justify-center px-2 py-3"
//         } border-b border-white/6`}
//       >
//         {isOpen ? (
//           // expanded: show logo & toggle
//           <>
//             <div className="flex items-center gap-2">
//               <div
//                 className="flex items-center gap-0 select-none"
//                 aria-hidden
//                 style={{ lineHeight: 1 }}
//               >
//                 <span className="text-lg font-extrabold tracking-tight text-slate-50">
//                   School
//                 </span>
//                 <span className="text-lg font-extrabold tracking-tight text-blue-400">
//                   Hub
//                 </span>
//               </div>
//             </div>

//             <button
//               aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
//               onClick={toggle}
//               className="p-2 rounded-md hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             >
//               <ImMenu size={18} />
//             </button>
//           </>
//         ) : (
//           // collapsed: hide text, show only menu icon centered (per request)
//           <button
//             aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
//             onClick={toggle}
//             className="p-2 rounded-md hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             title="Open menu"
//           >
//             <ImMenu size={20} />
//           </button>
//         )}
//       </div>

//       {/* User badge */}
//       <div
//         className={`flex items-center gap-3 px-3 py-3 transition-all ${
//           isOpen ? "justify-start" : "justify-center"
//         } border-b border-white/5`}
//       >
//         <div
//           className="w-10 h-10 rounded-md flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-semibold"
//           title={user?.name || userId || "User"}
//         >
//           {/* initials */}
//           {(user?.name || userId) ? (
//             <span className="text-sm">
//               {String(user?.name || userId)
//                 .trim()
//                 .split(" ")
//                 .map((n) => n[0])
//                 .slice(0, 2)
//                 .join("")
//                 .toUpperCase()}
//             </span>
//           ) : (
//             <span className="text-sm">U</span>
//           )}
//         </div>

//         {isOpen && (
//           <div className="flex flex-col">
//             <span className="text-sm font-semibold text-slate-100">
//               {user?.userType ? user.userType.toUpperCase() : "GUEST"}
//             </span>
//             <span className="text-xs text-slate-400">
//               {userId ? `ID: ${String(userId).slice(0, 18)}` : "No ID"}
//             </span>
//           </div>
//         )}
//       </div>

//       {/* nav items container */}
//       <nav className="flex-1 overflow-auto p-3 space-y-1">
//         <MenuItem to="/dashboard" icon={MdDashboardCustomize} text="Dashboard" />

//         {/* Student */}
//         {user?.userType === "student" && (
//           <>
//             <MenuItem to="/studentprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/myattendance" icon={MdAssignment} text="My Attendance" />
//             <MenuItem to="/myfees" icon={MdOutlinePayments} text="My Fees" />
//             <MenuItem to="/studentnotices" icon={BiNotepad} text="Notices" />
//             <MenuItem to="/adddoubt" icon={AiOutlineQuestionCircle} text="Ask Doubt" />
//             <MenuItem to="/myreports" icon={BsFillBookmarkCheckFill} text="My Reports" />
//           </>
//         )}

//         {/* Teacher */}
//         {user?.userType === "teacher" && (
//           <>
//             <MenuItem to="/teacherprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/markattendance" icon={MdAssignment} text="Mark Attendance" />
//             <MenuItem to="/doubts" icon={AiOutlineQuestionCircle} text="Student Doubts" />
//             <MenuItem to="/createreport" icon={BiDetail} text="Create Report" />
//           </>
//         )}

//         {/* Admin */}
//         {user?.userType === "admin" && (
//           <>
//             <MenuItem to="/teachers" icon={FaChalkboardTeacher} text="Teachers" />
//             <MenuItem to="/students" icon={AiOutlineUserAdd} text="Students" />
//             <MenuItem to="/classes" icon={MdClass} text="Classes" />
//             <MenuItem to="/admins" icon={RiAdminLine} text="Admins" />
//             <MenuItem to="/addnotice" icon={BiNotepad} text="Add Notice" />
//             <MenuItem to="/viewattendance" icon={MdAssignment} text="View Attendance" />
//             <MenuItem to="/fees" icon={MdOutlinePayments} text="Fee Management" />
//           </>
//         )}
//       </nav>

//       {/* footer / logout */}
//       <div className="px-3 py-3 border-t border-white/6">
//         <Link
//           to="/"
//           onClick={() => dispatch({ type: "AUTH_LOGOUT" })}
//           className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
//             isOpen
//               ? "bg-white/5 text-rose-300 hover:bg-rose-500/10 hover:text-rose-400"
//               : "justify-center text-rose-300 hover:bg-rose-500/10"
//           }`}
//           title={!isOpen ? "Logout" : undefined}
//         >
//           <FiLogOut className="text-lg" />
//           {isOpen && <span className="text-sm font-medium">Logout</span>}
//         </Link>
//       </div>

//       {/* small helper CSS injected inline for this component */}
//       <style jsx>{`
//         /* ensure page content shifts if not handled elsewhere */
//         :root {
//           --sidebar-width: ${isOpen ? OPEN_WIDTH : CLOSED_WIDTH};
//         }
//         /* keep nice custom scrollbar inside sidebar */
//         aside::-webkit-scrollbar {
//           width: 8px;
//         }
//         aside::-webkit-scrollbar-thumb {
//           background: rgba(255, 255, 255, 0.06);
//           border-radius: 8px;
//         }
//       `}</style>
//     </aside>
//   );
// };

// export default Sidebar;


// import React, { useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { ImMenu } from "react-icons/im";
// import { FiLogOut } from "react-icons/fi";
// import {
//   MdDashboardCustomize,
//   MdAssignment,
//   MdClass,
//   MdOutlinePayments,
// } from "react-icons/md";
// import { AiOutlineUserAdd, AiOutlineQuestionCircle } from "react-icons/ai";
// import { CgProfile } from "react-icons/cg";
// import { FaChalkboardTeacher } from "react-icons/fa";
// import { BiNotepad, BiDetail } from "react-icons/bi";
// import { BsFillBookmarkCheckFill } from "react-icons/bs";
// import { RiAdminLine } from "react-icons/ri";

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(true);
//   const [rotated, setRotated] = useState(false);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const {
//     data: { user } = {},
//   } = useSelector((state) => state.auth || { data: {} });

//   // Role+id like T001, S001, A001
//   const getRoleId = () => {
//     if (!user?.userType) return "";
//     const roleLetter = user.userType[0]?.toUpperCase();
//     const idNum = String(user?.id || "1").padStart(3, "0");
//     return `${roleLetter}${idNum}`;
//   };
//   const roleId = getRoleId();

//   const OPEN_WIDTH = "260px";
//   const CLOSED_WIDTH = "72px";

//   useEffect(() => {
//     const width = isOpen ? OPEN_WIDTH : CLOSED_WIDTH;
//     document.documentElement.style.setProperty("--sidebar-width", width);
//     document.body.style.transition = "padding-left 220ms ease";
//     document.body.style.paddingLeft = width;
//   }, [isOpen]);

//   const toggle = () => {
//     setIsOpen((s) => !s);
//     setRotated((r) => !r);
//   };

//   const handleLogout = () => {
//     dispatch({ type: "AUTH_LOGOUT" });
//     // reset body padding so landing page width is normal
//     document.body.style.paddingLeft = "0px";
//     navigate("/");
//   };

//   const MenuItem = ({ to, icon: Icon, text }) => {
//     const active = location.pathname === to;
//     const base =
//       "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 select-none";
//     const activeCls =
//       "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg";
//     const idleCls =
//       "text-gray-200 hover:bg-white/5 hover:text-blue-300 hover:translate-x-1";

//     return (
//       <Link
//         to={to}
//         title={!isOpen ? text : undefined}
//         className={`${base} ${active ? activeCls : idleCls}`}
//         aria-current={active ? "page" : undefined}
//       >
//         <Icon className="text-xl flex-shrink-0" />
//         {isOpen && <span className="whitespace-nowrap text-sm font-medium">{text}</span>}
//       </Link>
//     );
//   };

//   return (
//     <aside
//       aria-label="Sidebar navigation"
//       className={`fixed top-0 left-0 z-50 h-screen flex flex-col transition-all duration-300
//         bg-gradient-to-b from-gray-900 to-slate-900 text-white shadow-2xl 
//         ${isOpen ? "w-[260px]" : "w-[72px]"}`}
//     >
//       {/* Header with SchoolHub + bars + role+badge */}
//       <div
//         className={`flex flex-col border-b border-white/6 ${
//           isOpen ? "px-4 py-4" : "px-2 py-3 items-center"
//         }`}
//       >
//         <div className="flex items-center justify-between w-full">
//           {isOpen ? (
//             <>
//               <div className="flex items-center gap-0 select-none">
//                 <span className="text-lg font-extrabold tracking-tight text-slate-50">
//                   School
//                 </span>
//                 <span className="text-lg font-extrabold tracking-tight text-blue-400">
//                   Hub
//                 </span>
//               </div>
//               <button
//                 onClick={toggle}
//                 className={`p-2 rounded-md transition-transform duration-300 ${
//                   rotated ? "rotate-90 text-white" : ""
//                 } hover:rotate-90 hover:text-blue-400`}
//               >
//                 <ImMenu size={18} />
//               </button>
//             </>
//           ) : (
//             <button
//               onClick={toggle}
//               className={`p-2 rounded-md transition-transform duration-300 ${
//                 rotated ? "rotate-90 text-white" : ""
//               } hover:rotate-90 hover:text-blue-400`}
//               title="Open menu"
//             >
//               <ImMenu size={20} />
//             </button>
//           )}
//         </div>

//         {/* Role + Badge just below */}
//         {user?.userType && (
//           <div
//             className={`flex items-center mt-3 ${
//               isOpen ? "gap-3" : "justify-center"
//             }`}
//           >
//             <div className="bg-blue-600/80 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
//               {roleId}
//             </div>
//             {isOpen && (
//               <span className="text-sm font-semibold text-slate-200">
//                 {user.userType.toUpperCase()}
//               </span>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Menu */}
//       <nav className="flex-1 overflow-auto p-3 space-y-1">
//         <MenuItem to="/dashboard" icon={MdDashboardCustomize} text="Dashboard" />

//         {user?.userType === "student" && (
//           <>
//             <MenuItem to="/studentprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/myattendance" icon={MdAssignment} text="My Attendance" />
//             <MenuItem to="/myfees" icon={MdOutlinePayments} text="My Fees" />
//             <MenuItem to="/studentnotices" icon={BiNotepad} text="Notices" />
//             <MenuItem to="/adddoubt" icon={AiOutlineQuestionCircle} text="Ask Doubt" />
//             <MenuItem to="/myreports" icon={BsFillBookmarkCheckFill} text="My Reports" />
//           </>
//         )}

//         {user?.userType === "teacher" && (
//           <>
//             <MenuItem to="/teacherprofile" icon={CgProfile} text="My Profile" />
//             <MenuItem to="/markattendance" icon={MdAssignment} text="Mark Attendance" />
//             <MenuItem to="/doubts" icon={AiOutlineQuestionCircle} text="Student Doubts" />
//             <MenuItem to="/createreport" icon={BiDetail} text="Create Report" />
//           </>
//         )}

//         {user?.userType === "admin" && (
//           <>
//             <MenuItem to="/teachers" icon={FaChalkboardTeacher} text="Teachers" />
//             <MenuItem to="/students" icon={AiOutlineUserAdd} text="Students" />
//             <MenuItem to="/classes" icon={MdClass} text="Classes" />
//             <MenuItem to="/admins" icon={RiAdminLine} text="Admins" />
//             <MenuItem to="/addnotice" icon={BiNotepad} text="Add Notice" />
//             <MenuItem to="/viewattendance" icon={MdAssignment} text="View Attendance" />
//             <MenuItem to="/fees" icon={MdOutlinePayments} text="Fee Management" />
//           </>
//         )}
//       </nav>

//       {/* Logout */}
//       <div className="px-3 py-3 border-t border-white/6">
//         <button
//           onClick={handleLogout}
//           className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
//             isOpen
//               ? "bg-white/5 text-rose-300 hover:bg-rose-500/10 hover:text-rose-400"
//               : "justify-center text-rose-300 hover:bg-rose-500/10"
//           }`}
//           title={!isOpen ? "Logout" : undefined}
//         >
//           <FiLogOut className="text-lg" />
//           {isOpen && <span className="text-sm font-medium">Logout</span>}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;


import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ImMenu } from "react-icons/im";
import { FiLogOut } from "react-icons/fi";
import {
  MdDashboardCustomize,
  MdAssignment,
  MdClass,
  MdOutlinePayments,
} from "react-icons/md";
import { AiOutlineUserAdd, AiOutlineQuestionCircle } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { FaChalkboardTeacher } from "react-icons/fa";
import { BiNotepad, BiDetail } from "react-icons/bi";
import { BsFillBookmarkCheckFill } from "react-icons/bs";
import { RiAdminLine } from "react-icons/ri";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [rotated, setRotated] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    data: { user } = {},
  } = useSelector((state) => state.auth || { data: {} });

  // Role+ID badge: e.g., S001, T045, A010
// Role+ID badge function
  const getRoleId = () => {
    if (!user) return "";

    switch (user.userType) {
      case "admin":
        return user.adminID ? user.adminID : "";
      case "student":
        return user.studentID ? user.studentID : "";
      case "teacher":
        return user.teacherID ? user.teacherID : "";
      default:
        return "";
    }
  };

  const roleId = getRoleId();

  const OPEN_WIDTH = "260px";
  const CLOSED_WIDTH = "72px";

  useEffect(() => {
    const width = isOpen ? OPEN_WIDTH : CLOSED_WIDTH;
    document.documentElement.style.setProperty("--sidebar-width", width);
    document.body.style.transition = "padding-left 220ms ease";
    document.body.style.paddingLeft = width;
  }, [isOpen]);

  const toggle = () => {
    setIsOpen((s) => !s);
    setRotated((r) => !r);
  };

  const handleLogout = () => {
    dispatch({ type: "AUTH_LOGOUT" });
    document.body.style.paddingLeft = "0px"; // reset padding for landing page
    navigate("/");
  };

  const MenuItem = ({ to, icon: Icon, text }) => {
    const active = location.pathname === to;
    const base =
      "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 select-none";
    const activeCls =
      "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg";
    const idleCls =
      "text-gray-300 hover:bg-white/5 hover:text-blue-300 hover:translate-x-1";

    return (
      <Link
        to={to}
        title={!isOpen ? text : undefined}
        className={`${base} ${active ? activeCls : idleCls}`}
        aria-current={active ? "page" : undefined}
      >
        <Icon className="text-xl flex-shrink-0" />
        {isOpen && <span className="whitespace-nowrap text-sm font-medium">{text}</span>}
      </Link>
    );
  };

  return (
    <aside
      aria-label="Sidebar navigation"
      className={`fixed top-0 left-0 z-50 h-screen flex flex-col transition-all duration-300
        bg-gradient-to-b from-gray-900 to-slate-900 text-white shadow-2xl 
        ${isOpen ? "w-[260px]" : "w-[72px]"}`}
    >
      {/* Header */}
      <div
        className={`flex flex-col border-b border-white/10 ${
          isOpen ? "px-4 py-4" : "px-2 py-3 items-center"
        }`}
      >
        <div className="flex items-center justify-between w-full">
          {isOpen ? (
            <>
              <div className="flex items-center gap-0 select-none">
                <span className="text-lg font-extrabold tracking-tight text-slate-50">
                  School
                </span>
                <span className="text-lg font-extrabold tracking-tight text-blue-400">
                  Hub
                </span>
              </div>
              <button
                onClick={toggle}
                className={`p-2 rounded-md transition-transform duration-300 ${
                  rotated ? "rotate-90" : ""
                } hover:rotate-90 hover:text-blue-400`}
              >
                <ImMenu size={18} />
              </button>
            </>
          ) : (
            <button
              onClick={toggle}
              className={`p-2 px-4 rounded-md transition-transform duration-300 justify-self-center align-middle ${
                rotated ? "rotate-90" : ""
              } hover:rotate-0 hover:text-blue-400`}
              title="Open menu"
            >
              <ImMenu size={20} />
            </button>
          )}
        </div>

        {/* Role + Badge */}
        {user?.userType && (
          <div
            className={`flex items-center mt-3 transition-all duration-300 ${
              isOpen ? "gap-3" : "justify-center"
            }`}
          >
            <div className="bg-blue-600/90 text-yellow-400/90 text-xs font-bold px-3 py-1 rounded-full shadow-md">
              {roleId}
            </div>
            {isOpen && (
              <span className="text-sm font-semibold text-slate-200">
                {user.userType.toUpperCase()}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-auto p-3 space-y-1">
        <MenuItem to="/dashboard" icon={MdDashboardCustomize} text="Dashboard" />

        {user?.userType === "student" && (
          <>
            <MenuItem to="/studentprofile" icon={CgProfile} text="My Profile" />
            <MenuItem to="/myattendance" icon={MdAssignment} text="My Attendance" />
            <MenuItem to="/myfees" icon={MdOutlinePayments} text="My Fees" />
            {/* <MenuItem to="/studentnotices" icon={BiNotepad} text="Notices" /> */}
            <MenuItem to="/adddoubt" icon={AiOutlineQuestionCircle} text="Ask Doubt" />
            <MenuItem to="/myreports" icon={BsFillBookmarkCheckFill} text="My Reports" />
          </>
        )}

        {user?.userType === "teacher" && (
          <>
            <MenuItem to="/teacherprofile" icon={CgProfile} text="My Profile" />
            <MenuItem to="/markattendance" icon={MdAssignment} text="Mark Attendance" />
            <MenuItem to="/doubts" icon={AiOutlineQuestionCircle} text="Student Doubts" />
            <MenuItem to="/createreport" icon={BiDetail} text="Create Report" />
          </>
        )}

        {user?.userType === "admin" && (
          <>
            <MenuItem to="/teachers" icon={FaChalkboardTeacher} text="Teachers" />
            <MenuItem to="/students" icon={AiOutlineUserAdd} text="Students" />
            <MenuItem to="/classes" icon={MdClass} text="Classes" />
            <MenuItem to="/admins" icon={RiAdminLine} text="Admins" />
            <MenuItem to="/addnotice" icon={BiNotepad} text="Add Notice" />
            <MenuItem to="/viewattendance" icon={MdAssignment} text="View Attendance" />
            <MenuItem to="/fees" icon={MdOutlinePayments} text="Fee Management" />
          </>
        )}
      </nav>

      {/* Logout */}
      <div className="px-3 py-3 border-t border-white/10">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200 ${
            isOpen
              ? "bg-white/5 text-rose-300 hover:bg-rose-500/10 hover:text-rose-400"
              : "justify-center text-rose-300 hover:bg-rose-500/10"
          }`}
          title={!isOpen ? "Logout" : undefined}
        >
          <FiLogOut className="text-lg" />
          {isOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;


