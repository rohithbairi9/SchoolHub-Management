// import React, {  useState } from "react";
// import "../Teacher/CSS/TeacherProfile.scss";
// import { BiTime } from "react-icons/bi";
// import { GiMeditation } from "react-icons/gi";
// import { AiFillCalendar, AiFillEdit } from "react-icons/ai";
// import { MdBloodtype } from "react-icons/md";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { BsHouseFill, BsGenderAmbiguous } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaRegHospital, FaMapMarkedAlt, FaBirthdayCake } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";
// import "./CSS/TeacherProfile.scss";

// const Doctor_Profile = () => {
//   const { data } = useSelector((store) => store.auth);

//   const disptach = useDispatch();

 
//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => {
//     setOpen(true);
//   };

//   const handleOk = () => {
//     setConfirmLoading(true);
//     setTimeout(() => {
//       setOpen(false);
//       setConfirmLoading(false);
//     }, 2000);
//   };

//   const [messageApi, contextHolder] = message.useMessage();

//   const success = (text) => {
//     messageApi.success(text);
//   };

//   const handleCancel = () => {
//     setOpen(false);
//   };

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     disptach(UpdateTeacher(formData, data.user._id));
//     success("user updated");
//     handleOk();
//   };

//   if (data?.isAuthenticated === false) {
//     return <Navigate to={"/"} />;
//   }

//   if (data?.user.userType !== "teacher") {
//     return <Navigate to={"/dashboard"} />;
//   }

//   return (
//     <>
//       {contextHolder}
//       <div className="container">
//         <Sidebar />
//         <div className="AfterSideBar">
//           <div className="maindoctorProfile">
//             <div className="firstBox">
//               <div>
//                 <img src={data?.user?.image} alt="docimg" />
//               </div>
//               <hr />
//               <div className="singleitemdiv">
//                 <GiMeditation className="singledivicons" />
//                 <p>{data?.user?.teacherName}</p>
//               </div>
//               <div className="singleitemdiv">
//                 <MdBloodtype className="singledivicons" />
//                 <p>{data?.user?.subject}</p>
//               </div>
//               <div className="singleitemdiv">
//                 <FaBirthdayCake className="singledivicons" />
//                 <p>{data?.user?.DOB}</p>
//               </div>
//               <div className="singleitemdiv">
//                 <BsFillTelephoneFill className="singledivicons" />
//                 <p>{data?.user?.mobile}</p>
//               </div>
//               <div className="singleitemdiv">
//                 <button onClick={showModal}>
//                   {" "}
//                   <AiFillEdit />
//                   Edit profile
//                 </button>
//               </div>

//               <Modal
//                 title="Edit details"
//                 open={open}
//                 onOk={handleOk}
//                 confirmLoading={confirmLoading}
//                 onCancel={handleCancel}
//                 footer={[
//                   <Button key="back" onClick={handleCancel}>
//                     Cancel
//                   </Button>,
//                   <Button key="submit" onClick={handleFormSubmit}>
//                     Edit
//                   </Button>,
//                 ]}
//               >
//                 <form className="inputForm">
//                   <input
//                     name="teacherName"
//                     value={formData.teacherName}
//                     onChange={handleFormChange}
//                     type="text"
//                     placeholder="Full name"
//                   />
//                   <input
//                     name="age"
//                     value={formData.age}
//                     onChange={handleFormChange}
//                     type="number"
//                     placeholder="Age"
//                   />
//                   <select name="gender" onChange={handleFormChange}>
//                     <option value="">Select gender</option>
//                     <option value="male">Male</option>
//                     <option value="female">Female</option>
//                     <option value="other">Others</option>
//                   </select>
//                   <input
//                     name="subject"
//                     value={formData.subject}
//                     onChange={handleFormChange}
//                     type="text"
//                     placeholder="subject"
//                   />
//                   <input
//                     name="education"
//                     value={formData.education}
//                     onChange={handleFormChange}
//                     type="text"
//                     placeholder="education"
//                   />
//                   <input
//                     name="mobile"
//                     value={formData.mobile}
//                     onChange={handleFormChange}
//                     type="number"
//                     placeholder="mobile"
//                   />
//                   <input
//                     name="DOB"
//                     value={formData.DOB}
//                     onChange={handleFormChange}
//                     type="date"
//                     placeholder="Date of birth"
//                   />
//                 </form>
//               </Modal>
//             </div>
//             {/* ***********  Second Div ******************** */}
//             <div className="SecondBox">
//               <div className="subfirstbox">
//                 <h2 style={{ textAlign: "center", marginTop: "10px" }}>
//                   Other Info
//                 </h2>
//                 <div className="singleitemdiv">
//                   <BsGenderAmbiguous className="singledivicons" />
//                   <p>{data?.user?.gender}</p>
//                 </div>
//                 <div className="singleitemdiv">
//                   <AiFillCalendar className="singledivicons" />
//                   <p>{data?.user?.age}</p>
//                 </div>

//                 <div className="singleitemdiv">
//                   <MdOutlineCastForEducation className="singledivicons" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="singleitemdiv">
//                   <BsHouseFill className="singledivicons" />
//                   <p>{data?.user?.address}</p>
//                 </div>
//               </div>
//               {/* ***********  Third Div ******************** */}
//               <div className="subSecondBox">
//                 <h2 style={{ textAlign: "center", marginTop: "10px" }}>
//                   School Details
//                 </h2>
//                 <div className="singleitemdiv">
//                   <BiTime className="singledivicons" />
//                   <p>09:00 AM - 20:00 PM (TIMING)</p>
//                 </div>
//                 <div className="singleitemdiv">
//                   <FaRegHospital className="singledivicons" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="singleitemdiv">
//                   <FaMapMarkedAlt className="singledivicons" />
//                   <p>
//                   Rajiv Gandhi University of Knowledge Technologies,
//                   Basar,Nirmal,Telangana,India.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Doctor_Profile;

// import React, { useState } from "react";
// import { BiTime } from "react-icons/bi";
// import { GiMeditation } from "react-icons/gi";
// import { AiFillCalendar, AiFillEdit } from "react-icons/ai";
// import { MdBloodtype, MdOutlineCastForEducation } from "react-icons/md";
// import { BsFillTelephoneFill, BsHouseFill, BsGenderAmbiguous } from "react-icons/bs";
// import { FaRegHospital, FaMapMarkedAlt, FaBirthdayCake } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);
//   const handleOk = () => {
//     setConfirmLoading(true);
//     setTimeout(() => {
//       setOpen(false);
//       setConfirmLoading(false);
//     }, 2000);
//   };

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     dispatch(UpdateTeacher(formData, data.user._id));
//     success("User updated");
//     handleOk();
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 p-6 bg-gray-50 min-h-screen">
//           <div className="flex flex-col md:flex-row gap-6">
//             {/* Left Profile Card */}
//             <div className="bg-white shadow-md rounded-xl p-6 w-full md:w-1/3">
//               <div className="flex flex-col items-center">
//                 <img
//                   src={data?.user?.image}
//                   alt="profile"
//                   className="w-28 h-28 rounded-full object-cover border"
//                 />
//                 <hr className="my-4 w-full" />

//                 <div className="flex items-center gap-3 my-2">
//                   <GiMeditation className="text-blue-500" />
//                   <p className="font-medium">{data?.user?.teacherName}</p>
//                 </div>

//                 <div className="flex items-center gap-3 my-2">
//                   <MdBloodtype className="text-red-500" />
//                   <p>{data?.user?.subject}</p>
//                 </div>

//                 <div className="flex items-center gap-3 my-2">
//                   <FaBirthdayCake className="text-pink-500" />
//                   <p>{data?.user?.DOB}</p>
//                 </div>

//                 <div className="flex items-center gap-3 my-2">
//                   <BsFillTelephoneFill className="text-green-600" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>

//                 <Button
//                   onClick={showModal}
//                   icon={<AiFillEdit />}
//                   className="mt-4 bg-blue-500 text-white rounded-md"
//                 >
//                   Edit Profile
//                 </Button>
//               </div>
//             </div>

//             {/* Right Side Details */}
//             <div className="flex flex-col gap-6 w-full md:w-2/3">
//               {/* Other Info */}
//               <div className="bg-white shadow-md rounded-xl p-6">
//                 <h2 className="text-xl font-semibold text-center mb-4">Other Info</h2>
//                 <div className="flex flex-col gap-3">
//                   <div className="flex items-center gap-3">
//                     <BsGenderAmbiguous className="text-purple-500" />
//                     <p>{data?.user?.gender}</p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <AiFillCalendar className="text-blue-500" />
//                     <p>{data?.user?.age}</p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <MdOutlineCastForEducation className="text-green-600" />
//                     <p>{data?.user?.education}</p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <BsHouseFill className="text-gray-600" />
//                     <p>{data?.user?.address}</p>
//                   </div>
//                 </div>
//               </div>

//               {/* School Details */}
//               <div className="bg-white shadow-md rounded-xl p-6">
//                 <h2 className="text-xl font-semibold text-center mb-4">School Details</h2>
//                 <div className="flex flex-col gap-3">
//                   <div className="flex items-center gap-3">
//                     <BiTime className="text-yellow-500" />
//                     <p>09:00 AM - 20:00 PM (Timing)</p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <FaRegHospital className="text-red-600" />
//                     <p>RGUKT SCHOOL</p>
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <FaMapMarkedAlt className="text-blue-600" />
//                     <p>
//                       Rajiv Gandhi University of Knowledge Technologies, Basar,
//                       Nirmal, Telangana, India.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal for Editing */}
//           <Modal
//             title="Edit details"
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="flex flex-col gap-3">
//               <input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full name"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Others</option>
//               </select>
//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;



// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gray-100 min-h-screen">
//           {/* Banner Section */}
//           <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 p-8 flex flex-col md:flex-row items-center justify-between text-white shadow-md">
//             <div className="flex items-center gap-6">
//               <img
//                 src={data?.user?.image}
//                 alt="profile"
//                 className="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover"
//               />
//               <div>
//                 <h1 className="text-2xl font-bold">{data?.user?.teacherName}</h1>
//                 <p className="text-lg opacity-90">{data?.user?.subject}</p>
//               </div>
//             </div>
//             <Button
//               onClick={showModal}
//               icon={<AiFillEdit />}
//               className="mt-4 md:mt-0 bg-white text-blue-600 font-medium rounded-lg px-5 py-0 shadow hover:bg-gray-100"
//             >
//               Edit Profile
//             </Button>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
//             {/* Personal Info */}
//             <div className="bg-white rounded-2xl shadow-md p-6">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500" />
//                   <p>{new Date(data?.user?.DOB).toISOString().split("T")[0]}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-green-600" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-white rounded-2xl shadow-md p-6">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Nirmal, Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title="Edit Profile"
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="flex flex-col gap-3">
//               <input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full name"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Others</option>
//               </select>
//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;



// import React, { useState } from "react";
// import { AiFillEdit } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal, Input, Select } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gray-50 min-h-screen p-6">
//           {/* Heading */}
//           <h1 className="text-2xl font-bold text-gray-800 mb-6">Teacher Profile</h1>

//           {/* Profile Section */}
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
//             <div className="flex flex-col sm:flex-row items-center gap-6">
//               <img
//                 src={data?.user?.image}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border object-cover"
//               />
//               <div className="flex-1 text-center sm:text-left">
//                 <h2 className="text-xl font-semibold text-gray-800">{data?.user?.teacherName}</h2>
//                 <p className="text-gray-600">{data?.user?.subject}</p>
//               </div>
//               <Button
//                 type="primary"
//                 icon={<AiFillEdit />}
//                 onClick={showModal}
//                 className="flex items-center"
//               >
//                 Edit
//               </Button>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {/* Personal Info */}
//             <div className="bg-white rounded-xl shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">
//                 Personal Information
//               </h3>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500" />
//                   <p>{new Date(data?.user?.DOB).toISOString().split("T")[0]}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <span className="font-medium">Age:</span>
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-blue-600" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-white rounded-xl shadow-sm p-6">
//               <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">
//                 School Information
//               </h3>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-indigo-600" />
//                   <p>RGUKT, Basar, Telangana, India</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <span className="font-medium">Timings:</span>
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title="Edit Profile"
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="flex flex-col gap-3">
//               <Input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 placeholder="Full name"
//               />
//               <Input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//               />
//               <Select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={(value) => setFormData({ ...formData, gender: value })}
//                 placeholder="Select gender"
//               >
//                 <Select.Option value="male">Male</Select.Option>
//                 <Select.Option value="female">Female</Select.Option>
//                 <Select.Option value="other">Other</Select.Option>
//               </Select>
//               <Input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 placeholder="Subject"
//               />
//               <Input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 placeholder="Education"
//               />
//               <Input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//               />
//               <Input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import { AiFillEdit } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal, Input, Select, Tabs } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gray-50 min-h-screen p-6">
//           {/* Heading */}
//           <h1 className="text-2xl font-bold text-gray-800 mb-6">Teacher Profile</h1>

//           {/* Profile Header */}
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
//             <div className="flex flex-col sm:flex-row items-center gap-6">
//               <img
//                 src={data?.user?.image}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border object-cover"
//               />
//               <div className="flex-1 text-center sm:text-left">
//                 <h2 className="text-xl font-semibold text-gray-800">{data?.user?.teacherName}</h2>
//                 <p className="text-gray-600">{data?.user?.subject}</p>
//               </div>
//               <Button
//                 type="primary"
//                 icon={<AiFillEdit />}
//                 onClick={showModal}
//                 className="flex items-center"
//               >
//                 Edit
//               </Button>
//             </div>
//           </div>

//           {/* Tabs Section */}
//           <Tabs
//             defaultActiveKey="1"
//             className="bg-white rounded-xl shadow-sm p-6"
//             items={[
//               {
//                 key: "1",
//                 label: "Personal Info",
//                 children: (
//                   <div className="space-y-4 text-gray-700">
//                     <div className="flex items-center gap-3">
//                       <FaBirthdayCake className="text-pink-500" />
//                       <p>{new Date(data?.user?.DOB).toISOString().split("T")[0]}</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <span className="font-medium">Age:</span>
//                       <p>{data?.user?.age} years</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <MdOutlineCastForEducation className="text-green-600" />
//                       <p>{data?.user?.education}</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <BsFillTelephoneFill className="text-blue-600" />
//                       <p>{data?.user?.mobile}</p>
//                     </div>
//                   </div>
//                 ),
//               },
//               {
//                 key: "2",
//                 label: "School Info",
//                 children: (
//                   <div className="space-y-4 text-gray-700">
//                     <div className="flex items-center gap-3">
//                       <FaRegHospital className="text-red-600" />
//                       <p>RGUKT SCHOOL</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <FaMapMarkedAlt className="text-indigo-600" />
//                       <p>RGUKT, Basar, Telangana, India</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <span className="font-medium">Timings:</span>
//                       <p>09:00 AM – 08:00 PM</p>
//                     </div>
//                   </div>
//                 ),
//               },
//             ]}
//           />

//           {/* Modal */}
//           <Modal
//             title="Edit Profile"
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="flex flex-col gap-3">
//               <Input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 placeholder="Full name"
//               />
//               <Input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//               />
//               <Select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={(value) => setFormData({ ...formData, gender: value })}
//                 placeholder="Select gender"
//               >
//                 <Select.Option value="male">Male</Select.Option>
//                 <Select.Option value="female">Female</Select.Option>
//                 <Select.Option value="other">Other</Select.Option>
//               </Select>
//               <Input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 placeholder="Subject"
//               />
//               <Input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 placeholder="Education"
//               />
//               <Input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//               />
//               <Input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;


// import React, { useState } from "react";
// import { AiFillEdit } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal, Input, Select, Tabs } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gray-50 min-h-screen p-6">
//           {/* Heading */}
//           <h1 className="text-2xl font-bold text-gray-800 mb-6">Teacher Profile</h1>

//           {/* Profile Header */}
//           <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
//             <div className="flex flex-col sm:flex-row items-center gap-6">
//               <img
//                 src={data?.user?.image}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border object-cover"
//               />
//               <div className="flex-1 text-center sm:text-left">
//                 <h2 className="text-xl font-semibold text-gray-800">
//                   {data?.user?.teacherName}
//                 </h2>
//                 <p className="text-gray-600">{data?.user?.subject}</p>
//               </div>
//               <Button
//                 type="primary"
//                 icon={<AiFillEdit />}
//                 onClick={showModal}
//                 className="flex items-center"
//               >
//                 Edit
//               </Button>
//             </div>
//           </div>

//           {/* Tabs Section */}
//           <Tabs
//             defaultActiveKey="1"
//             className="bg-white rounded-xl shadow-sm p-6"
//             items={[
//               {
//                 key: "1",
//                 label: "Personal Info",
//                 children: (
//                   <div className="space-y-4 text-gray-700">
//                     <div className="flex items-center gap-3">
//                       <FaBirthdayCake className="text-pink-500" />
//                       <p>{new Date(data?.user?.DOB).toISOString().split("T")[0]}</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <span className="font-medium">Age:</span>
//                       <p>{data?.user?.age} years</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <MdOutlineCastForEducation className="text-green-600" />
//                       <p>{data?.user?.education}</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <BsFillTelephoneFill className="text-blue-600" />
//                       <p>{data?.user?.mobile}</p>
//                     </div>
//                   </div>
//                 ),
//               },
//               {
//                 key: "2",
//                 label: "School Info",
//                 children: (
//                   <div className="space-y-4 text-gray-700">
//                     <div className="flex items-center gap-3">
//                       <FaRegHospital className="text-red-600" />
//                       <p>RGUKT SCHOOL</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <FaMapMarkedAlt className="text-indigo-600" />
//                       <p>RGUKT, Basar, Telangana, India</p>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <span className="font-medium">Timings:</span>
//                       <p>09:00 AM – 08:00 PM</p>
//                     </div>
//                   </div>
//                 ),
//               },
//               {
//                 key: "3",
//                 label: "Preview",
//                 children: (
//                   <div className="bg-gray-50 p-6 rounded-xl shadow-inner">
//                     <h3 className="text-lg font-semibold text-gray-800 mb-4">
//                       Complete Profile
//                     </h3>
//                     <div className="space-y-3 text-gray-700">
//                       <p>
//                         <span className="font-medium">Name:</span>{" "}
//                         {data?.user?.teacherName}
//                       </p>
//                       <p>
//                         <span className="font-medium">Subject:</span>{" "}
//                         {data?.user?.subject}
//                       </p>
//                       <p>
//                         <span className="font-medium">DOB:</span>{" "}
//                         {new Date(data?.user?.DOB).toISOString().split("T")[0]}
//                       </p>
//                       <p>
//                         <span className="font-medium">Age:</span>{" "}
//                         {data?.user?.age} years
//                       </p>
//                       <p>
//                         <span className="font-medium">Education:</span>{" "}
//                         {data?.user?.education}
//                       </p>
//                       <p>
//                         <span className="font-medium">Mobile:</span>{" "}
//                         {data?.user?.mobile}
//                       </p>
//                       <hr />
//                       <p>
//                         <span className="font-medium">School:</span> RGUKT SCHOOL
//                       </p>
//                       <p>
//                         <span className="font-medium">Address:</span> RGUKT,
//                         Basar, Telangana, India
//                       </p>
//                       <p>
//                         <span className="font-medium">Timings:</span> 09:00 AM –
//                         08:00 PM
//                       </p>
//                     </div>
//                   </div>
//                 ),
//               },
//             ]}
//           />

//           {/* Modal */}
//           <Modal
//             title="Edit Profile"
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="flex flex-col gap-3">
//               <Input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 placeholder="Full name"
//               />
//               <Input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//               />
//               <Select
//                 value={formData.gender}
//                 onChange={(value) => setFormData({ ...formData, gender: value })}
//                 placeholder="Select gender"
//               >
//                 <Select.Option value="male">Male</Select.Option>
//                 <Select.Option value="female">Female</Select.Option>
//                 <Select.Option value="other">Other</Select.Option>
//               </Select>
//               <Input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 placeholder="Subject"
//               />
//               <Input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 placeholder="Education"
//               />
//               <Input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//               />
//               <Input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;


// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-8">
//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-white/60 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-gray-200">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                   {data?.user?.teacherName}
//                 </h1>
//                 <p className="text-lg text-gray-600">{data?.user?.subject}</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 shadow-md"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
//             {/* Personal Info */}
//             <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-6 border">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500 text-xl" />
//                   <p>{new Date(data?.user?.DOB).toISOString().split("T")[0]}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500 text-xl" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600 text-xl" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-indigo-600 text-xl" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-6 border">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600 text-xl" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600 text-xl" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500 text-xl" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-blue-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="flex flex-col gap-4">
//               <input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full name"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Others</option>
//               </select>
//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   // Format DOB nicely
//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">
//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-gray-200 transition hover:shadow-2xl">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-gray-800">
//                     {data?.user?.teacherName}
//                   </h1>
//                   <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-md font-medium">
//                     Teacher
//                   </span>
//                 </div>
//                 <p className="text-lg text-gray-600">{data?.user?.subject}</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 shadow-md"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
//             {/* Personal Info */}
//             <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500 text-xl" />
//                   <p>{formatDate(data?.user?.DOB)}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500 text-xl" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600 text-xl" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-indigo-600 text-xl" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600 text-xl" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600 text-xl" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500 text-xl" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-blue-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full name"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Others</option>
//               </select>
//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;


// import React from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";

// const TeacherProfile = () => {
//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       <Sidebar />

//       <div className="flex-grow p-6 md:ml-64">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Teacher Profile</h1>
//           <button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg shadow hover:scale-105 transition-transform duration-300">
//             <AiFillEdit /> Edit Profile
//           </button>
//         </div>

//         {/* Profile Card */}
//         <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:-translate-y-2 hover:shadow-2xl duration-300">
//           {/* Gradient Header */}
//           <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 flex items-center space-x-6">
//             <img
//               src="https://i.pravatar.cc/150?img=12"
//               alt="Profile"
//               className="w-28 h-28 rounded-full border-4 border-white shadow-lg"
//             />
//             <div>
//               <h2 className="text-2xl font-semibold text-white">John Doe</h2>
//               <p className="text-white/80">Senior Computer Science Teacher</p>
//             </div>
//           </div>

//           {/* Personal Info */}
//           <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
//             <div className="space-y-3">
//               <p className="flex items-center">
//                 <FaBirthdayCake className="mr-2 text-pink-500" /> DOB: 12th March 1985
//               </p>
//               <p className="flex items-center">
//                 <BsFillTelephoneFill className="mr-2 text-green-500" /> Phone: +91 9876543210
//               </p>
//               <p className="flex items-center">
//                 <FaRegHospital className="mr-2 text-red-500" /> Blood Group: B+
//               </p>
//               <p className="flex items-center">
//                 <FaMapMarkedAlt className="mr-2 text-blue-500" /> Address: 123 School St, City
//               </p>
//             </div>

//             <div className="space-y-3">
//               <p className="flex items-center">
//                 <MdOutlineCastForEducation className="mr-2 text-purple-500" /> Department: Computer Science
//               </p>
//               <p className="flex items-center">
//                 <AiFillCalendar className="mr-2 text-yellow-500" /> Joined: June 2022
//               </p>
//               <p className="flex items-center">
//                 Subjects: Data Structures, Algorithms, DBMS, OS
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex bg-gray-100 min-h-screen">
//         <Sidebar />
//         <div className="flex-1 p-8 md:ml-64">
//           {/* Profile Card */}
//           <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-500">
//             <div className="flex flex-col md:flex-row items-center gap-6">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-gray-800">
//                     {data?.user?.teacherName}
//                   </h1>
//                   <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-md font-medium">
//                     Teacher
//                   </span>
//                 </div>
//                 <p className="text-lg text-gray-600">{data?.user?.subject}</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 shadow-md"
//               >
//                 Edit Profile
//               </Button>
//             </div>

//             {/* About Me */}
//             <div className="mt-6 p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500 shadow-sm">
//               <h2 className="text-xl font-semibold text-gray-800 mb-2">About Me</h2>
//               <p className="text-gray-700">
//                 Passionate Computer Science teacher with over {data?.user?.age || 5} years of experience
//                 in teaching Data Structures, Algorithms, DBMS, and Operating Systems.
//                 Loves integrating technology into the classroom and mentoring students.
//               </p>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
//             {/* Personal Info */}
//             <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border hover:shadow-2xl transition-all">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500 text-xl" />
//                   <p>{formatDate(data?.user?.DOB)}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500 text-xl" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600 text-xl" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-indigo-600 text-xl" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border hover:shadow-2xl transition-all">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600 text-xl" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600 text-xl" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500 text-xl" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-blue-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full name"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Others</option>
//               </select>
//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">
//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl p-8 border border-gray-200 transition hover:shadow-2xl">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-gray-800">
//                     {data?.user?.teacherName}
//                   </h1>
//                   <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-md font-medium">
//                     Teacher
//                   </span>
//                 </div>
//                 <p className="text-lg text-gray-600">{data?.user?.subject}</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>

//             {/* About Me */}
//             <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 rounded-xl border-l-4 border-blue-500 shadow-sm transition transform hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-2 text-gray-800">About Me</h2>
//               <p className="text-gray-700">
//                 Hello! I am <strong>{data?.user?.teacherName}</strong>, a passionate Computer Science teacher.
//                 I specialize in {data?.user?.subject}. I enjoy integrating technology into the classroom
//                 and mentoring students to reach their full potential.
//               </p>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
//             {/* Personal Info */}
//             <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500 text-xl" />
//                   <p>{formatDate(data?.user?.DOB)}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500 text-xl" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600 text-xl" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-indigo-600 text-xl" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600 text-xl" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600 text-xl" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500 text-xl" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-blue-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full name"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Others</option>
//               </select>
//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     teacherName: data.user.teacherName,
//     age: data.user.age,
//     gender: data.user.gender,
//     subject: data.user.subject,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">
//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-indigo-900">
//                     {data?.user?.teacherName}
//                   </h1>
//                   <span className="text-xs bg-indigo-200 text-indigo-800 px-2 py-1 rounded-md font-medium">
//                     Teacher
//                   </span>
//                 </div>
//                 <p className="text-lg text-indigo-700 mt-1">{data?.user?.subject}</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
//             {/* Personal Info */}
//             <div className="bg-gradient-to-tr from-green-50 via-green-100 to-green-50 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-green-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500 text-xl" />
//                   <p>{formatDate(data?.user?.DOB)}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500 text-xl" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600 text-xl" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-indigo-600 text-xl" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-gradient-to-tr from-yellow-50 via-yellow-100 to-yellow-50 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-yellow-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600 text-xl" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600 text-xl" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500 text-xl" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-indigo-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input
//                 name="teacherName"
//                 value={formData.teacherName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full name"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Others</option>
//               </select>
//               <input
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Subject"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     age: data.user.age,
//     gender: data.user.gender,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">
//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-indigo-900">
//                     {data?.user?.teacherName}
//                   </h1>
//                   <span className="text-xs bg-indigo-200 text-indigo-800 px-2 py-1 rounded-md font-medium">
//                     Teacher
//                   </span>
//                 </div>
//                 <p className="text-lg text-indigo-700 mt-1">{data?.user?.subject}</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
//             {/* Personal Info */}
//             <div className="bg-gradient-to-tr from-green-50 via-green-100 to-green-50 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-green-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500 text-xl" />
//                   <p>{formatDate(data?.user?.DOB)}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500 text-xl" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600 text-xl" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-indigo-600 text-xl" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-gradient-to-tr from-yellow-50 via-yellow-100 to-yellow-50 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-yellow-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600 text-xl" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600 text-xl" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500 text-xl" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-indigo-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* Age */}
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="p-2 border rounded-md"
//               />

//               {/* Gender */}
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="p-2 border rounded-md"
//               >
//                 <option value="">Select Gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Other</option>
//               </select>

//               {/* Mobile */}
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="p-2 border rounded-md"
//               />

//               {/* Education */}
//               <input
//                 name="education"
//                 value={formData.education}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Education"
//                 className="p-2 border rounded-md"
//               />

//               {/* Date of Birth */}
//               <input
//                 name="DOB"
//                 value={formData.DOB?.split("T")[0]}
//                 onChange={handleFormChange}
//                 type="date"
//                 placeholder="Date of Birth"
//                 className="p-2 border rounded-md"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

//Important
// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     age: data.user.age,
//     gender: data.user.gender,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">
//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-indigo-900">
//                     {data?.user?.teacherName}
//                   </h1>
//                   {/* <span className="text-xs bg-indigo-200 text-indigo-800 px-2 py-1 rounded-md font-medium">
//                     Teacher
//                   </span> */}
//                 </div>
//                 <p className="text-lg text-indigo-700 mt-1">{data?.user?.subject}</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Section */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
//             {/* Personal Info */}
//             <div className="bg-gradient-to-tr from-green-50 via-green-100 to-green-50 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-green-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaBirthdayCake className="text-pink-500 text-xl" />
//                   <p>{formatDate(data?.user?.DOB)}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-blue-500 text-xl" />
//                   <p>{data?.user?.age} years</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <MdOutlineCastForEducation className="text-green-600 text-xl" />
//                   <p>{data?.user?.education}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <BsFillTelephoneFill className="text-indigo-600 text-xl" />
//                   <p>{data?.user?.mobile}</p>
//                 </div>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-gradient-to-tr from-yellow-50 via-yellow-100 to-yellow-50 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-yellow-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-5 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-red-600 text-xl" />
//                   <p>RGUKT SCHOOL</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaMapMarkedAlt className="text-blue-600 text-xl" />
//                   <p>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Telangana, India.
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <AiFillCalendar className="text-yellow-500 text-xl" />
//                   <p>09:00 AM – 08:00 PM</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile:</span>}
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-indigo-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* Age */}
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Age:</label>
//                 <input
//                   name="age"
//                   value={formData.age}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter your age"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               {/* Gender */}
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Gender:</label>
//                 <select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleFormChange}
//                   className="p-2 border rounded-md"
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>

//               {/* Mobile */}
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Mobile:</label>
//                 <input
//                   name="mobile"
//                   value={formData.mobile}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter mobile number"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               {/* Education */}
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Education:</label>
//                 <input
//                   name="education"
//                   value={formData.education}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter education details"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               {/* Date of Birth */}
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Date of Birth:</label>
//                 <input
//                   name="DOB"
//                   value={formData.DOB?.split("T")[0]}
//                   onChange={handleFormChange}
//                   type="date"
//                   placeholder="Select date of birth"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [editOpen, setEditOpen] = useState(false);
//   const [previewOpen, setPreviewOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showEditModal = () => setEditOpen(true);
//   const showPreviewModal = () => setPreviewOpen(true);
//   const handleEditCancel = () => setEditOpen(false);
//   const handlePreviewCancel = () => setPreviewOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     age: data.user.age,
//     gender: data.user.gender,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setEditOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">
          
//           {/* Teacher Card */}
//           <div
//             onClick={showPreviewModal} // Preview opens when clicking the card
//             className="max-w-4xl mx-auto relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300 cursor-pointer"
//           >
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-indigo-900">
//                     {data?.user?.teacherName}
//                   </h1>
//                 </div>
//                 <p className="text-lg text-indigo-700 mt-1">{data?.user?.subject}</p>
//               </div>
//               <Button
//                 onClick={(e) => { e.stopPropagation(); showEditModal(); }}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Preview Modal */}
//           <Modal
//             title="Teacher Profile Preview"
//             open={previewOpen}
//             onCancel={handlePreviewCancel}
//             footer={[
//               <Button key="close" onClick={handlePreviewCancel}>
//                 Close
//               </Button>,
//             ]}
//           >
//             <div className="space-y-4">
//               <p><strong>Name:</strong> {data?.user?.teacherName}</p>
//               <p><strong>Subject:</strong> {data?.user?.subject}</p>
//               <p><strong>Age:</strong> {data?.user?.age}</p>
//               <p><strong>Gender:</strong> {data?.user?.gender}</p>
//               <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
//               <p><strong>Education:</strong> {data?.user?.education}</p>
//               <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
//             </div>
//           </Modal>

//           {/* Edit Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={editOpen}
//             confirmLoading={confirmLoading}
//             onCancel={handleEditCancel}
//             footer={[
//               <Button key="back" onClick={handleEditCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-indigo-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Age</label>
//                 <input
//                   name="age"
//                   value={formData.age}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter your age"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Gender</label>
//                 <select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleFormChange}
//                   className="p-2 border rounded-md"
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Mobile</label>
//                 <input
//                   name="mobile"
//                   value={formData.mobile}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter mobile number"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Education</label>
//                 <input
//                   name="education"
//                   value={formData.education}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter education details"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Date of Birth</label>
//                 <input
//                   name="DOB"
//                   value={formData.DOB?.split("T")[0]}
//                   onChange={handleFormChange}
//                   type="date"
//                   placeholder="Select date of birth"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;


// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [editOpen, setEditOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showEditModal = () => setEditOpen(true);
//   const handleEditCancel = () => setEditOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     age: data.user.age,
//     gender: data.user.gender,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setEditOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">

//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-indigo-900">
//                     {data?.user?.teacherName}
//                   </h1>
//                 </div>
//                 <p className="text-lg text-indigo-700 mt-1">{data?.user?.subject}</p>
//               </div>
//               <Button
//                 onClick={showEditModal}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Sections */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
//             {/* Personal Info */}
//             <div className="bg-green-50 p-6 rounded-2xl shadow-lg border border-green-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-3 text-gray-700">
//                 <p><strong>Age:</strong> {data?.user?.age}</p>
//                 <p><strong>Gender:</strong> {data?.user?.gender}</p>
//                 <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
//                 <p><strong>Education:</strong> {data?.user?.education}</p>
//                 <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-yellow-50 p-6 rounded-2xl shadow-lg border border-yellow-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-3 text-gray-700">
//                 <p><strong>School:</strong> RGUKT SCHOOL</p>
//                 <p><strong>Address:</strong> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India</p>
//                 <p><strong>Working Hours:</strong> 09:00 AM – 08:00 PM</p>
//               </div>
//             </div>
//           </div>

//           {/* Edit Modal */}
//           <Modal
//             title={<span className="font-semibold text-lg">Edit Profile</span>}
//             open={editOpen}
//             confirmLoading={confirmLoading}
//             onCancel={handleEditCancel}
//             footer={[
//               <Button key="back" onClick={handleEditCancel}>
//                 Cancel
//               </Button>,
//               <Button
//                 key="submit"
//                 type="primary"
//                 className="bg-indigo-600"
//                 onClick={handleFormSubmit}
//               >
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Age</label>
//                 <input
//                   name="age"
//                   value={formData.age}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter your age"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Gender</label>
//                 <select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleFormChange}
//                   className="p-2 border rounded-md"
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Mobile</label>
//                 <input
//                   name="mobile"
//                   value={formData.mobile}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter mobile number"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Education</label>
//                 <input
//                   name="education"
//                   value={formData.education}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter education details"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Date of Birth</label>
//                 <input
//                   name="DOB"
//                   value={formData.DOB?.split("T")[0]}
//                   onChange={handleFormChange}
//                   type="date"
//                   placeholder="Select date of birth"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

// import React, { useState } from "react";
// import {
//   AiFillEdit,
//   AiFillCalendar,
// } from "react-icons/ai";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import {
//   FaBirthdayCake,
//   FaRegHospital,
//   FaMapMarkedAlt,
// } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateTeacher } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const TeacherProfile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [editOpen, setEditOpen] = useState(false);
//   const [overlayOpen, setOverlayOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showEditModal = () => setEditOpen(true);
//   const handleEditCancel = () => setEditOpen(false);
//   const showOverlay = () => setOverlayOpen(true);
//   const handleOverlayClose = () => setOverlayOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const [formData, setFormData] = useState({
//     age: data.user.age,
//     gender: data.user.gender,
//     education: data.user.education,
//     mobile: data.user.mobile,
//     DOB: data.user.DOB,
//   });

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateTeacher(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setEditOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;
//   if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

//   const formatDate = (dateString) => {
//     if (!dateString) return "";
//     return new Date(dateString).toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 min-h-screen p-10">

//           {/* Profile Card */}
//           <div
//             onClick={showOverlay}
//             className="max-w-4xl mx-auto relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300 cursor-pointer"
//           >
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               <div className="flex-1 text-center md:text-left">
//                 <div className="flex items-center justify-center md:justify-start gap-3">
//                   <h1 className="text-3xl font-bold text-indigo-900">
//                     {data?.user?.teacherName}
//                   </h1>
//                 </div>
//                 <p className="text-lg text-indigo-700 mt-1">{data?.user?.subject}</p>
//               </div>
//               <Button
//                 onClick={(e) => { e.stopPropagation(); showEditModal(); }}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Sections (Always Visible) */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
//             {/* Personal Info */}
//             <div className="bg-green-50 p-6 rounded-2xl shadow-lg border border-green-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <div className="space-y-3 text-gray-700">
//                 <p><strong>Age:</strong> {data?.user?.age}</p>
//                 <p><strong>Gender:</strong> {data?.user?.gender}</p>
//                 <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
//                 <p><strong>Education:</strong> {data?.user?.education}</p>
//                 <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
//               </div>
//             </div>

//             {/* School Info */}
//             <div className="bg-yellow-50 p-6 rounded-2xl shadow-lg border border-yellow-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
//                 School Information
//               </h2>
//               <div className="space-y-3 text-gray-700">
//                 <p><strong>School:</strong> RGUKT SCHOOL</p>
//                 <p><strong>Address:</strong> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India</p>
//                 <p><strong>Working Hours:</strong> 09:00 AM – 08:00 PM</p>
//               </div>
//             </div>
//           </div>

//           {/* Overlay Modal for Full Info */}
//           <Modal
//             title="Teacher Full Information"
//             open={overlayOpen}
//             onCancel={handleOverlayClose}
//             footer={[
//               <Button key="close" onClick={handleOverlayClose}>
//                 Close
//               </Button>,
//             ]}
//             width={700}
//           >
//             <div className="space-y-4">
//               <div className="flex items-center gap-4">
//                 <img
//                   src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
//                   alt="profile"
//                   className="w-24 h-24 rounded-full border-2 border-gray-200 object-cover"
//                 />
//                 <div>
//                   <h2 className="text-2xl font-bold">{data?.user?.teacherName}</h2>
//                   <p className="text-indigo-700">{data?.user?.subject}</p>
//                 </div>
//               </div>

//               <h3 className="font-semibold text-lg text-green-700">Personal Information</h3>
//               <div className="space-y-2 text-gray-700">
//                 <p><strong>Age:</strong> {data?.user?.age}</p>
//                 <p><strong>Gender:</strong> {data?.user?.gender}</p>
//                 <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
//                 <p><strong>Education:</strong> {data?.user?.education}</p>
//                 <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
//               </div>

//               <h3 className="font-semibold text-lg text-yellow-700 mt-4">School Information</h3>
//               <div className="space-y-2 text-gray-700">
//                 <p><strong>School:</strong> RGUKT SCHOOL</p>
//                 <p><strong>Address:</strong> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India</p>
//                 <p><strong>Working Hours:</strong> 09:00 AM – 08:00 PM</p>
//               </div>
//             </div>
//           </Modal>

//           {/* Edit Modal */}
//           <Modal
//             title="Edit Profile"
//             open={editOpen}
//             confirmLoading={confirmLoading}
//             onCancel={handleEditCancel}
//             footer={[
//               <Button key="back" onClick={handleEditCancel}>Cancel</Button>,
//               <Button key="submit" type="primary" className="bg-indigo-600" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Age</label>
//                 <input
//                   name="age"
//                   value={formData.age}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter your age"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Gender</label>
//                 <select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleFormChange}
//                   className="p-2 border rounded-md"
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Mobile</label>
//                 <input
//                   name="mobile"
//                   value={formData.mobile}
//                   onChange={handleFormChange}
//                   type="number"
//                   placeholder="Enter mobile number"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Education</label>
//                 <input
//                   name="education"
//                   value={formData.education}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter education details"
//                   className="p-2 border rounded-md"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Date of Birth</label>
//                 <input
//                   name="DOB"
//                   value={formData.DOB?.split("T")[0]}
//                   onChange={handleFormChange}
//                   type="date"
//                   placeholder="Select date of birth"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default TeacherProfile;

import React, { useState } from "react";
import { AiFillEdit, AiOutlineClose } from "react-icons/ai";
import { BsFillTelephoneFill } from "react-icons/bs";
import { MdOutlineCastForEducation } from "react-icons/md";
import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
import Sidebar from "../../GlobalFiles/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { Button, message, Modal } from "antd";
import { UpdateTeacher } from "../../../../../Redux/auth/action";
import { Navigate } from "react-router-dom";

const TeacherProfile = () => {
  const { data } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [editOpen, setEditOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const showEditModal = () => setEditOpen(true);
  const handleEditCancel = () => setEditOpen(false);
  const showPreview = () => setPreviewOpen(true);
  const handlePreviewClose = () => setPreviewOpen(false);

  const [messageApi, contextHolder] = message.useMessage();
  const success = (text) => messageApi.success(text);

  const [formData, setFormData] = useState({
    age: data.user.age,
    gender: data.user.gender,
    education: data.user.education,
    mobile: data.user.mobile,
    DOB: data.user.DOB,
  });

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = () => {
    setConfirmLoading(true);
    dispatch(UpdateTeacher(formData, data.user._id));
    setTimeout(() => {
      setConfirmLoading(false);
      setEditOpen(false);
      success("Profile updated successfully!");
    }, 1200);
  };

  if (data?.isAuthenticated === false) return <Navigate to="/" />;
  if (data?.user.userType !== "teacher") return <Navigate to="/dashboard" />;

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      {contextHolder}
      <div className="flex">
        <Sidebar />
        <div className="flex-1 bg-gray-100 min-h-screen p-10">

          {/* Profile Card */}
          <div
            onClick={showPreview}
            className="max-w-4xl mx-auto relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-xl p-8 border border-indigo-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300 cursor-pointer"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img
                src={data?.user?.image || "https://i.pravatar.cc/150?img=12"}
                alt="profile"
                className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover"
              />
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h1 className="text-3xl font-bold text-indigo-900">
                    {data?.user?.teacherName}
                  </h1>
                </div>
                <p className="text-lg text-indigo-700 mt-1">{data?.user?.subject}</p>
              </div>
              <Button
                onClick={(e) => { e.stopPropagation(); showEditModal(); }}
                icon={<AiFillEdit />}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
              >
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Personal Info & School Info Cards */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Personal Info */}
            <div className="bg-green-50 p-6 rounded-2xl shadow-lg border border-green-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
              <div className="space-y-3 text-gray-700">
                <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
                  Personal Information
                </h2>
                <p><strong>Age:</strong> {data?.user?.age}</p>
                <p><strong>Gender:</strong> {data?.user?.gender}</p>
                <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
                <p><strong>Education:</strong> {data?.user?.education}</p>
                <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
              </div>
            </div>

            {/* School Info */}
            <div className="bg-yellow-50 p-6 rounded-2xl shadow-lg border border-yellow-100 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
              <div className="space-y-3 text-gray-700">
                <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
                  School Information
                </h2>
                <p><strong>School:</strong> RGUKT SCHOOL</p>
                <p><strong>Address:</strong> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India</p>
                <p><strong>Working Hours:</strong> 09:00 AM – 08:00 PM</p>
              </div>
            </div>
          </div>

          {/* Overlay for Full Preview Info */}
          {previewOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
                {/* Close Button Top Right */}
                <button
                  onClick={handlePreviewClose}
                  className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-xl"
                >
                  <AiOutlineClose />
                </button>

                <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Age</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{data?.user?.age}</dd>
                    </div>

                    <div>
                      <dt className="text-sm font-medium text-gray-500">Gender</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{data?.user?.gender}</dd>
                    </div>

                    <div>
                      <dt className="text-sm font-medium text-gray-500">Mobile</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{data?.user?.mobile}</dd>
                    </div>

                    <div>
                      <dt className="text-sm font-medium text-gray-500">Education</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{data?.user?.education}</dd>
                    </div>

                    <div>
                      <dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{formatDate(data?.user?.DOB)}</dd>
                    </div>

                    <div>
                      <dt className="text-sm font-medium text-gray-500">School</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">RGUKT SCHOOL</dd>
                    </div>

                    <div className="md:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">Address</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">
                        Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India
                      </dd>
                    </div>

                    <div className="md:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">Working Hours</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">09:00 AM – 08:00 PM</dd>
                    </div>
                  </dl>
                </div>

              </div>
            </div>
          )}

          {/* Edit Modal */}
          <Modal
            title="Edit Profile"
            open={editOpen}
            confirmLoading={confirmLoading}
            onCancel={handleEditCancel}
            footer={[
              <Button key="back" onClick={handleEditCancel}>Cancel</Button>,
              <Button key="submit" type="primary" className="bg-indigo-600" onClick={handleFormSubmit}>
                Save
              </Button>,
            ]}
          >
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Age</label>
                <input
                  name="age"
                  value={formData.age}
                  onChange={handleFormChange}
                  type="number"
                  placeholder="Enter your age"
                  className="p-2 border rounded-md"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleFormChange}
                  className="p-2 border rounded-md"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Mobile</label>
                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleFormChange}
                  type="number"
                  placeholder="Enter mobile number"
                  className="p-2 border rounded-md"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Education</label>
                <input
                  name="education"
                  value={formData.education}
                  onChange={handleFormChange}
                  type="text"
                  placeholder="Enter education details"
                  className="p-2 border rounded-md"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                <input
                  name="DOB"
                  value={formData.DOB?.split("T")[0]}
                  onChange={handleFormChange}
                  type="date"
                  placeholder="Select date of birth"
                  className="p-2 border rounded-md"
                />
              </div>
            </form>
          </Modal>

        </div>
      </div>
    </>
  );
};

export default TeacherProfile;


