// import React, { useState } from "react";
// import "../Teacher/CSS/TeacherProfile.scss";
// import { BiTime } from "react-icons/bi";
// import { GiMeditation } from "react-icons/gi";
// import { AiFillCalendar, AiFillEdit } from "react-icons/ai";
// import { MdMeetingRoom } from "react-icons/md";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { BsHouseFill, BsGenderAmbiguous } from "react-icons/bs";
// import { MdOutlineCastForEducation } from "react-icons/md";
// import { FaRegHospital, FaMapMarkedAlt, FaBirthdayCake } from "react-icons/fa";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateStudent } from "../../../../../Redux/auth/action";
// import "./CSS/Profiles.scss";
// import { Navigate } from "react-router-dom";

// const Nurse_Profile = () => {
//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   const dispatch = useDispatch();

//   const [formData, setFormData] = useState({
//     studentName: user.studentName,
//     age: user.age,
//     gender: user.gender,
//     address: user.address,
//     class: user.class,
//     mobile: user.mobile,
//     DOB: user.DOB,
//   });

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

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFormSubmit = () => {
//     dispatch(UpdateStudent(formData, user._id));
//     success("user updated");
//     handleOk();
//   };
//   const { data } = useSelector((store) => store.auth);

//   if (data?.isAuthenticated === false) {
//     return <Navigate to={"/"} />;
//   }

//   return (
//     <>
//       {contextHolder}
//       <div className="container">
//         <Sidebar />
//         <div className="AfterSideBar">
//           <div className="maindoctorProfile">
//             <div className="firstBox doctorfirstdiv">
//               <div>
//                 <img src={user?.image} alt="docimg" />
//               </div>
//               <hr />
//               <div className="singleitemdiv">
//                 <GiMeditation className="singledivicons" />
//                 <p>{user?.studentName}</p>
//               </div>
//               <div className="singleitemdiv">
//                 <MdMeetingRoom className="singledivicons" />
//                 <p>{user?.class} class</p>
//               </div>
//               <div className="singleitemdiv">
//                 <FaBirthdayCake className="singledivicons" />
//                 <p>{user?.DOB}</p>
//               </div>
//               <div className="singleitemdiv">
//                 <BsFillTelephoneFill className="singledivicons" />
//                 <p>{user?.mobile}</p>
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
//                     name="studentName"
//                     value={formData.studentName}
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
//                     name="address"
//                     value={formData.address}
//                     onChange={handleFormChange}
//                     type="text"
//                     placeholder="Address"
//                   />
//                   <input
//                     name="class"
//                     value={formData.class}
//                     onChange={handleFormChange}
//                     type="text"
//                     placeholder="Class"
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
//                   <p>{user?.gender}</p>
//                 </div>
//                 <div className="singleitemdiv">
//                   <AiFillCalendar className="singledivicons" />
//                   <p>{user?.age}</p>
//                 </div>

//                 <div className="singleitemdiv">
//                   <MdOutlineCastForEducation className="singledivicons" />
//                   <p>{user?.email}</p>
//                 </div>
//                 <div className="singleitemdiv">
//                   <BsHouseFill className="singledivicons" />
//                   <p>{user?.address}</p>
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
//                     Rajiv Gandhi University of Knowledge Technologies,
//                     Basar,Nirmal,Telangana,India.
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

// export default Nurse_Profile;

// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { AiFillEdit } from "react-icons/ai";
// import { BiTime } from "react-icons/bi";
// import { FaBirthdayCake, FaRegHospital, FaMapMarkedAlt } from "react-icons/fa";
// import { BsFillTelephoneFill } from "react-icons/bs";
// import { MdMeetingRoom } from "react-icons/md";
// import { UpdateStudent } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const Nurse_Profile = () => {
//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   const dispatch = useDispatch();

//   const [formData, setFormData] = useState({
//     studentName: user.studentName,
//     age: user.age,
//     gender: user.gender,
//     address: user.address,
//     class: user.class,
//     mobile: user.mobile,
//     DOB: user.DOB,
//   });

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const handleFormChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const [messageApi, contextHolder] = message.useMessage();

//   const success = (text) => {
//     messageApi.success(text);
//   };

//   const handleFormSubmit = () => {
//     dispatch(UpdateStudent(formData, user._id));
//     success("User updated");
//     setOpen(false);
//   };

//   const { data } = useSelector((store) => store.auth);

//   if (data?.isAuthenticated === false) {
//     return <Navigate to={"/"} />;
//   }

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 p-6">
//           <div className="flex flex-col md:flex-row gap-6">
//             {/* Profile Card */}
//             <div className="w-full md:w-1/3 bg-white shadow-lg rounded-2xl p-6 text-center">
//               <img
//                 src={user?.image}
//                 alt="profile"
//                 className="w-32 h-32 rounded-full mx-auto object-cover shadow-md"
//               />
//               <hr className="my-4" />

//               <div className="space-y-3 text-gray-700">
//                 <p className="font-medium text-lg">{user?.studentName}</p>
//                 <div className="flex items-center justify-center gap-2 text-sm">
//                   <MdMeetingRoom /> <span>{user?.class} class</span>
//                 </div>
//                 <div className="flex items-center justify-center gap-2 text-sm">
//                   <FaBirthdayCake /> <span>{user?.DOB}</span>
//                 </div>
//                 <div className="flex items-center justify-center gap-2 text-sm">
//                   <BsFillTelephoneFill /> <span>{user?.mobile}</span>
//                 </div>
//               </div>

//               <button
//                 onClick={showModal}
//                 className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
//               >
//                 <AiFillEdit /> Edit Profile
//               </button>
//             </div>

//             {/* School Info */}
//             <div className="flex-1 bg-white shadow-lg rounded-2xl p-6">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
//                 School Details
//               </h2>
//               <div className="space-y-4 text-gray-700">
//                 <div className="flex items-center gap-3">
//                   <BiTime className="text-lg" />
//                   <span>09:00 AM - 08:00 PM</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <FaRegHospital className="text-lg" />
//                   <span>RGUKT SCHOOL</span>
//                 </div>
//                 <div className="flex items-start gap-3">
//                   <FaMapMarkedAlt className="text-lg mt-1" />
//                   <span>
//                     Rajiv Gandhi University of Knowledge Technologies, Basar,
//                     Nirmal, Telangana, India.
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modal */}
//       <Modal
//         title="Edit details"
//         open={open}
//         onCancel={handleCancel}
//         footer={[
//           <Button key="back" onClick={handleCancel}>
//             Cancel
//           </Button>,
//           <Button key="submit" onClick={handleFormSubmit}>
//             Save
//           </Button>,
//         ]}
//       >
//         <form className="flex flex-col gap-3">
//           <input
//             name="studentName"
//             value={formData.studentName}
//             onChange={handleFormChange}
//             type="text"
//             placeholder="Full name"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="age"
//             value={formData.age}
//             onChange={handleFormChange}
//             type="number"
//             placeholder="Age"
//             className="border rounded-lg px-3 py-2"
//           />
//           <select
//             name="gender"
//             value={formData.gender}
//             onChange={handleFormChange}
//             className="border rounded-lg px-3 py-2"
//           >
//             <option value="">Select gender</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Others</option>
//           </select>
//           <input
//             name="address"
//             value={formData.address}
//             onChange={handleFormChange}
//             type="text"
//             placeholder="Address"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="class"
//             value={formData.class}
//             onChange={handleFormChange}
//             type="text"
//             placeholder="Class"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="mobile"
//             value={formData.mobile}
//             onChange={handleFormChange}
//             type="number"
//             placeholder="Mobile"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="DOB"
//             value={formData.DOB}
//             onChange={handleFormChange}
//             type="date"
//             className="border rounded-lg px-3 py-2"
//           />
//         </form>
//       </Modal>
//     </>
//   );
// };

// export default Nurse_Profile;

// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { AiFillEdit } from "react-icons/ai";
// import { UpdateStudent } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const Nurse_Profile = () => {
//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   const dispatch = useDispatch();

//   const [formData, setFormData] = useState({
//     studentName: user.studentName,
//     age: user.age,
//     gender: user.gender,
//     address: user.address,
//     class: user.class,
//     mobile: user.mobile,
//     DOB: user.DOB,
//   });

//   const [open, setOpen] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const handleFormChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleFormSubmit = () => {
//     dispatch(UpdateStudent(formData, user._id));
//     success("User updated");
//     setOpen(false);
//   };

//   const { data } = useSelector((store) => store.auth);
//   if (data?.isAuthenticated === false) {
//     return <Navigate to={"/"} />;
//   }

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 p-6">
//           {/* Profile Card */}
//           <div className="bg-white shadow-lg rounded-2xl p-6 text-center max-w-md mx-auto">
//             <img
//               src={user?.image}
//               alt="profile"
//               className="w-32 h-32 rounded-full mx-auto object-cover shadow-md"
//             />
//             <h2 className="mt-4 text-xl font-semibold text-gray-800">
//               {user?.studentName}
//             </h2>
//             <p className="text-gray-500">{user?.class} Class</p>

//             <div className="mt-4 space-y-2 text-gray-600 text-sm">
//               <p>Date of Birth: {user?.DOB}</p>
//               <p>Mobile: {user?.mobile}</p>
//             </div>

//             <button
//               onClick={showModal}
//               className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
//             >
//               <AiFillEdit /> Edit Profile
//             </button>
//           </div>

//           {/* Personal Info */}
//           <div className="mt-8 bg-white shadow-md rounded-2xl p-6">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">
//               Personal Info
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
//               <p><span className="font-medium">Full Name:</span> {user?.studentName}</p>
//               <p><span className="font-medium">Age:</span> {user?.age}</p>
//               <p><span className="font-medium">Gender:</span> {user?.gender}</p>
//               <p><span className="font-medium">Mobile:</span> {user?.mobile}</p>
//               <p><span className="font-medium">Date of Birth:</span> {user?.DOB}</p>
//               <p className="md:col-span-2"><span className="font-medium">Address:</span> {user?.address}</p>
//             </div>
//           </div>

//           {/* School Info */}
//           <div className="mt-6 bg-white shadow-md rounded-2xl p-6">
//             <h3 className="text-lg font-semibold text-gray-800 mb-4">
//               School Info
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
//               <p><span className="font-medium">School:</span> RGUKT SCHOOL</p>
//               <p><span className="font-medium">Working Hours:</span> 09:00 AM – 08:00 PM</p>
//               <p className="md:col-span-2">
//                 <span className="font-medium">Address:</span> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modal */}
//       <Modal
//         title="Edit details"
//         open={open}
//         onCancel={handleCancel}
//         footer={[
//           <Button key="back" onClick={handleCancel}>
//             Cancel
//           </Button>,
//           <Button key="submit" onClick={handleFormSubmit}>
//             Save
//           </Button>,
//         ]}
//       >
//         <form className="flex flex-col gap-3">
//           <input
//             name="studentName"
//             value={formData.studentName}
//             onChange={handleFormChange}
//             type="text"
//             placeholder="Full name"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="age"
//             value={formData.age}
//             onChange={handleFormChange}
//             type="number"
//             placeholder="Age"
//             className="border rounded-lg px-3 py-2"
//           />
//           <select
//             name="gender"
//             value={formData.gender}
//             onChange={handleFormChange}
//             className="border rounded-lg px-3 py-2"
//           >
//             <option value="">Select gender</option>
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Others</option>
//           </select>
//           <input
//             name="address"
//             value={formData.address}
//             onChange={handleFormChange}
//             type="text"
//             placeholder="Address"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="class"
//             value={formData.class}
//             onChange={handleFormChange}
//             type="text"
//             placeholder="Class"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="mobile"
//             value={formData.mobile}
//             onChange={handleFormChange}
//             type="number"
//             placeholder="Mobile"
//             className="border rounded-lg px-3 py-2"
//           />
//           <input
//             name="DOB"
//             value={formData.DOB}
//             onChange={handleFormChange}
//             type="date"
//             className="border rounded-lg px-3 py-2"
//           />
//         </form>
//       </Modal>
//     </>
//   );
// };

// export default Nurse_Profile;



// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateStudent } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const Nurse_Profile = () => {
//   const {
//     data: { user },
//   } = useSelector((state) => state.auth);

//   const dispatch = useDispatch();

//   const [formData, setFormData] = useState({
//     studentName: user.studentName,
//     age: user.age,
//     gender: user.gender,
//     address: user.address,
//     class: user.class,
//     mobile: user.mobile,
//     DOB: user.DOB,
//   });

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const showModal = () => setOpen(true);
//   const handleOk = () => {
//     setConfirmLoading(true);
//     setTimeout(() => {
//       setOpen(false);
//       setConfirmLoading(false);
//     }, 1500);
//   };

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);
//   const handleCancel = () => setOpen(false);

//   const handleFormChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleFormSubmit = () => {
//     dispatch(UpdateStudent(formData, user._id));
//     success("Profile updated successfully!");
//     handleOk();
//   };

//   const { data } = useSelector((store) => store.auth);
//   if (data?.isAuthenticated === false) return <Navigate to={"/"} />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />

//         {/* Main Content */}
//         <div className="flex-1 p-6 bg-gray-50 min-h-screen">
//           <div className="flex flex-col md:flex-row gap-6">
//             {/* Left Profile Card */}
//             <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center md:w-1/3">
//               <img
//                 src={user?.image}
//                 alt="profile"
//                 className="w-28 h-28 rounded-full object-cover border-4 border-gray-200"
//               />
//               <h2 className="mt-4 text-xl font-semibold text-gray-800">
//                 {user?.studentName}
//               </h2>
//               <p className="text-gray-500">{user?.class} Class</p>
//               <p className="text-gray-500">{user?.DOB}</p>
//               <p className="text-gray-500">{user?.mobile}</p>
//               <Button
//                 type="primary"
//                 onClick={showModal}
//                 className="mt-4 rounded-lg bg-blue-600 hover:bg-blue-700"
//               >
//                 Edit Profile
//               </Button>
//             </div>

//             {/* Right Side Info Section */}
//             <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Personal Info */}
//               <div className="bg-white rounded-2xl shadow-md p-6">
//                 <h3 className="text-lg font-semibold text-gray-700 mb-4">
//                   Personal Info
//                 </h3>
//                 <div className="space-y-2 text-gray-600">
//                   <p>
//                     <span className="font-medium">Gender:</span> {user?.gender}
//                   </p>
//                   <p>
//                     <span className="font-medium">Age:</span> {user?.age}
//                   </p>
//                   <p>
//                     <span className="font-medium">Address:</span>{" "}
//                     {user?.address}
//                   </p>
//                   <p>
//                     <span className="font-medium">Date of Birth:</span>{" "}
//                     {user?.DOB}
//                   </p>
//                   <p>
//                     <span className="font-medium">Mobile:</span> {user?.mobile}
//                   </p>
//                 </div>
//               </div>

//               {/* School Info */}
//               <div className="bg-white rounded-2xl shadow-md p-6">
//                 <h3 className="text-lg font-semibold text-gray-700 mb-4">
//                   School Info
//                 </h3>
//                 <div className="space-y-2 text-gray-600">
//                   <p>
//                     <span className="font-medium">Timing:</span> 09:00 AM -
//                     20:00 PM
//                   </p>
//                   <p>
//                     <span className="font-medium">School:</span> RGUKT SCHOOL
//                   </p>
//                   <p>
//                     <span className="font-medium">Location:</span> Rajiv Gandhi
//                     University of Knowledge Technologies, Basar, Telangana,
//                     India
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Edit Modal */}
//           <Modal
//             title="Edit Details"
//             open={open}
//             onOk={handleOk}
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
//                 name="studentName"
//                 value={formData.studentName}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Full Name"
//                 className="border rounded-md p-2"
//               />
//               <input
//                 name="age"
//                 value={formData.age}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Age"
//                 className="border rounded-md p-2"
//               />
//               <select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleFormChange}
//                 className="border rounded-md p-2"
//               >
//                 <option value="">Select Gender</option>
//                 <option value="male">Male</option>
//                 <option value="female">Female</option>
//                 <option value="other">Other</option>
//               </select>
//               <input
//                 name="address"
//                 value={formData.address}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Address"
//                 className="border rounded-md p-2"
//               />
//               <input
//                 name="class"
//                 value={formData.class}
//                 onChange={handleFormChange}
//                 type="text"
//                 placeholder="Class"
//                 className="border rounded-md p-2"
//               />
//               <input
//                 name="mobile"
//                 value={formData.mobile}
//                 onChange={handleFormChange}
//                 type="number"
//                 placeholder="Mobile"
//                 className="border rounded-md p-2"
//               />
//               <input
//                 name="DOB"
//                 value={formData.DOB}
//                 onChange={handleFormChange}
//                 type="date"
//                 className="border rounded-md p-2"
//               />
//             </form>
//           </Modal>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Nurse_Profile;


// import React, { useState } from "react";
// import { AiFillEdit } from "react-icons/ai";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateStudent } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const Nurse_Profile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [formData, setFormData] = useState({
//     studentName: data?.user?.studentName || "",
//     age: data?.user?.age || "",
//     gender: data?.user?.gender || "",
//     education: data?.user?.education || "",
//     mobile: data?.user?.mobile || "",
//     DOB: data?.user?.DOB || "",
//     subject: data?.user?.subject || "",
//   });

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const handleFormChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateStudent(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   const formatDate = (date) => {
//     if (!date) return "N/A";
//     try {
//       return new Date(date).toLocaleDateString("en-GB", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       });
//     } catch {
//       return date;
//     }
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gray-100 min-h-screen p-10">

//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-200 rounded-2xl shadow-xl p-8 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=47"}
//                 alt="profile"
//                 className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <h1 className="text-3xl font-bold text-purple-900">
//                   {data?.user?.studentName}
//                 </h1>
//                 <p className="text-lg text-purple-700 mt-1">
//                   {data?.user?.subject}
//                 </p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Cards */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
//             {/* Personal Info */}
//             <div className="bg-green-50 p-6 rounded-2xl shadow-lg border border-green-100 transition hover:shadow-xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <p><strong>Age:</strong> {data?.user?.age}</p>
//               <p><strong>Gender:</strong> {data?.user?.gender}</p>
//               <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
//               <p><strong>Education:</strong> {data?.user?.education}</p>
//               <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
//             </div>

//             {/* School Info */}
//             <div className="bg-yellow-50 p-6 rounded-2xl shadow-lg border border-yellow-100 transition hover:shadow-xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
//                 School Information
//               </h2>
//               <p><strong>School:</strong> RGUKT SCHOOL</p>
//               <p><strong>Address:</strong> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India</p>
//               <p><strong>Working Hours:</strong> 09:00 AM – 08:00 PM</p>
//             </div>
//           </div>

//           {/* Edit Modal */}
//           <Modal
//             title="Edit Profile"
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" className="bg-purple-600" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Full Name</label>
//                 <input
//                   name="studentName"
//                   value={formData.studentName}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter full name"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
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
//                 <label className="text-sm font-medium text-gray-700">Education</label>
//                 <input
//                   name="education"
//                   value={formData.education}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter education"
//                   className="p-2 border rounded-md"
//                 />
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
//                 <label className="text-sm font-medium text-gray-700">Date of Birth</label>
//                 <input
//                   name="DOB"
//                   value={formData.DOB?.split("T")[0]}
//                   onChange={handleFormChange}
//                   type="date"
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

// export default Nurse_Profile;

// import React, { useState } from "react";
// import { AiFillEdit } from "react-icons/ai";
// import Sidebar from "../../GlobalFiles/Sidebar";
// import { useDispatch, useSelector } from "react-redux";
// import { Button, message, Modal } from "antd";
// import { UpdateStudent } from "../../../../../Redux/auth/action";
// import { Navigate } from "react-router-dom";

// const Nurse_Profile = () => {
//   const { data } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();

//   const [formData, setFormData] = useState({
//     studentName: data?.user?.studentName || "",
//     age: data?.user?.age || "",
//     gender: data?.user?.gender || "",
//     education: data?.user?.education || "",
//     address: data?.user?.address || "",
//     class: data?.user?.class || "",
//     mobile: data?.user?.mobile || "",
//     DOB: data?.user?.DOB || "",
//     subject: data?.user?.subject || "",
//   });

//   const [open, setOpen] = useState(false);
//   const [confirmLoading, setConfirmLoading] = useState(false);

//   const [messageApi, contextHolder] = message.useMessage();
//   const success = (text) => messageApi.success(text);

//   const showModal = () => setOpen(true);
//   const handleCancel = () => setOpen(false);

//   const handleFormChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleFormSubmit = () => {
//     setConfirmLoading(true);
//     dispatch(UpdateStudent(formData, data.user._id));
//     setTimeout(() => {
//       setConfirmLoading(false);
//       setOpen(false);
//       success("Profile updated successfully!");
//     }, 1200);
//   };

//   const formatDate = (date) => {
//     if (!date) return "N/A";
//     try {
//       return new Date(date).toLocaleDateString("en-GB", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       });
//     } catch {
//       return date;
//     }
//   };

//   if (data?.isAuthenticated === false) return <Navigate to="/" />;

//   return (
//     <>
//       {contextHolder}
//       <div className="flex">
//         <Sidebar />
//         <div className="flex-1 bg-gray-100 min-h-screen p-10">

//           {/* Profile Card */}
//           <div className="max-w-4xl mx-auto relative bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-200 rounded-2xl shadow-xl p-8 transition hover:shadow-2xl hover:scale-[1.01] duration-300">
//             <div className="flex flex-col md:flex-row items-center gap-8">
//               {/* Profile Image */}
//               <img
//                 src={data?.user?.image || "https://i.pravatar.cc/150?img=47"}
//                 alt="profile"
//                 className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
//               />
//               {/* Name & Subject */}
//               <div className="flex-1 text-center md:text-left">
//                 <h1 className="text-3xl font-bold text-purple-900">
//                   {data?.user?.studentName}
//                 </h1>
//                 <p className="text-lg text-purple-700 mt-1">
//                   {data?.user?.subject}
//                 </p>
//                 <p className="text-gray-600">{data?.user?.class} Class</p>
//               </div>
//               {/* Edit Button */}
//               <Button
//                 onClick={showModal}
//                 icon={<AiFillEdit />}
//                 className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
//               >
//                 Edit Profile
//               </Button>
//             </div>
//           </div>

//           {/* Info Cards */}
//           <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
//             {/* Personal Info */}
//             <div className="bg-green-50 p-6 rounded-2xl shadow-lg border border-green-100 transition hover:shadow-xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
//                 Personal Information
//               </h2>
//               <p><strong>Age:</strong> {data?.user?.age}</p>
//               <p><strong>Gender:</strong> {data?.user?.gender}</p>
//               <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
//               <p><strong>Education:</strong> {data?.user?.education}</p>
//               <p><strong>Address:</strong> {data?.user?.address}</p>
//               <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
//             </div>

//             {/* School Info */}
//             <div className="bg-yellow-50 p-6 rounded-2xl shadow-lg border border-yellow-100 transition hover:shadow-xl hover:scale-[1.01] duration-300">
//               <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
//                 School Details
//               </h2>
//               <p><strong>Class:</strong> {data?.user?.class}</p>
//               <p><strong>School:</strong> RGUKT SCHOOL</p>
//               <p><strong>Address:</strong> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India</p>
//               <p><strong>Working Hours:</strong> 09:00 AM – 08:00 PM</p>
//             </div>
//           </div>

//           {/* Overlay for Full Preview Info */}
                   

//           {/* Edit Modal */}
//           <Modal
//             title="Edit Profile"
//             open={open}
//             confirmLoading={confirmLoading}
//             onCancel={handleCancel}
//             footer={[
//               <Button key="back" onClick={handleCancel}>
//                 Cancel
//               </Button>,
//               <Button key="submit" type="primary" className="bg-purple-600" onClick={handleFormSubmit}>
//                 Save
//               </Button>,
//             ]}
//           >
//             <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Full Name</label>
//                 <input
//                   name="studentName"
//                   value={formData.studentName}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter full name"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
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
//                 <label className="text-sm font-medium text-gray-700">Education</label>
//                 <input
//                   name="education"
//                   value={formData.education}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter education"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Address</label>
//                 <input
//                   name="address"
//                   value={formData.address}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter address"
//                   className="p-2 border rounded-md"
//                 />
//               </div>
//               <div className="flex flex-col">
//                 <label className="text-sm font-medium text-gray-700">Class</label>
//                 <input
//                   name="class"
//                   value={formData.class}
//                   onChange={handleFormChange}
//                   type="text"
//                   placeholder="Enter class"
//                   className="p-2 border rounded-md"
//                 />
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
//                 <label className="text-sm font-medium text-gray-700">Date of Birth</label>
//                 <input
//                   name="DOB"
//                   value={formData.DOB?.split("T")[0]}
//                   onChange={handleFormChange}
//                   type="date"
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

// export default Nurse_Profile;


import React, { useState } from "react";
import { AiFillEdit, AiOutlineClose } from "react-icons/ai";
import Sidebar from "../../GlobalFiles/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { Button, message, Modal } from "antd";
import { UpdateStudent } from "../../../../../Redux/auth/action";
import { Navigate } from "react-router-dom";

const Nurse_Profile = () => {
  const { data } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    studentName: data?.user?.studentName || "",
    age: data?.user?.age || "",
    gender: data?.user?.gender || "",
    education: data?.user?.education || "",
    address: data?.user?.address || "",
    class: data?.user?.class || "",
    mobile: data?.user?.mobile || "",
    DOB: data?.user?.DOB || "",
    subject: data?.user?.subject || "",
  });

  const [editOpen, setEditOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const [messageApi, contextHolder] = message.useMessage();
  const success = (text) => messageApi.success(text);

  const showEditModal = () => setEditOpen(true);
  const handleCancel = () => setEditOpen(false);

  const showPreview = () => setPreviewOpen(true);
  const handlePreviewClose = () => setPreviewOpen(false);

  const handleFormChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFormSubmit = () => {
    setConfirmLoading(true);
    dispatch(UpdateStudent(formData, data.user._id));
    setTimeout(() => {
      setConfirmLoading(false);
      setEditOpen(false);
      success("Profile updated successfully!");
    }, 1200);
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    try {
      return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return date;
    }
  };

  if (data?.isAuthenticated === false) return <Navigate to="/" />;

  return (
    <>
      {contextHolder}
      <div className="flex">
        <Sidebar />
        <div className="flex-1 bg-gray-100 min-h-screen p-10">

          {/* Profile Card */}
          <div
            onClick={showPreview}
            className="max-w-4xl mx-auto relative bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-200 rounded-2xl shadow-xl p-8 transition hover:shadow-2xl hover:scale-[1.01] duration-300 cursor-pointer"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Profile Image */}
              <img
                src={data?.user?.image || "https://i.pravatar.cc/150?img=47"}
                alt="profile"
                className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover"
              />
              {/* Name & Subject */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-purple-900">
                  {data?.user?.studentName}
                </h1>
                <p className="text-lg text-purple-700 mt-1">
                  {data?.user?.subject}
                </p>
                <p className="text-gray-600">{data?.user?.class} Class</p>
              </div>
              {/* Edit Button */}
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  showEditModal();
                }}
                icon={<AiFillEdit />}
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg px-4 py-2 shadow-md transition transform hover:scale-105"
              >
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Info Cards */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Personal Info */}
            <div className="bg-green-50 p-6 rounded-2xl shadow-lg border border-green-100 transition hover:shadow-xl hover:scale-[1.01] duration-300">
              <h2 className="text-xl font-semibold mb-4 text-green-800 border-b pb-2">
                Personal Information
              </h2>
              <p><strong>Age:</strong> {data?.user?.age}</p>
              <p><strong>Gender:</strong> {data?.user?.gender}</p>
              <p><strong>Mobile:</strong> {data?.user?.mobile}</p>
              <p><strong>Education:</strong> {data?.user?.education}</p>
              <p><strong>Address:</strong> {data?.user?.address}</p>
              <p><strong>Date of Birth:</strong> {formatDate(data?.user?.DOB)}</p>
            </div>

            {/* School Info */}
            <div className="bg-yellow-50 p-6 rounded-2xl shadow-lg border border-yellow-100 transition hover:shadow-xl hover:scale-[1.01] duration-300">
              <h2 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-2">
                School Details
              </h2>
              <p><strong>Class:</strong> {data?.user?.class}</p>
              <p><strong>School:</strong> RGUKT SCHOOL</p>
              <p><strong>Address:</strong> Rajiv Gandhi University of Knowledge Technologies, Basar, Telangana, India</p>
              <p><strong>Working Hours:</strong> 09:00 AM – 08:00 PM</p>
            </div>
          </div>

          {/* Overlay for Full Preview */}
          {previewOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
                {/* Close Button */}
                <button
                  onClick={handlePreviewClose}
                  className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-xl"
                >
                  <AiOutlineClose />
                </button>

                <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{data?.user?.studentName}</dd>
                    </div>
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
                      <dt className="text-sm font-medium text-gray-500">Class</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{data?.user?.class}</dd>
                    </div>
                    <div className="md:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">Address</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{data?.user?.address}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">{formatDate(data?.user?.DOB)}</dd>
                    </div>
                    <div className="md:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">School</dt>
                      <dd className="mt-1 text-base font-semibold text-gray-900">RGUKT SCHOOL</dd>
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
            onCancel={handleCancel}
            footer={[
              <Button key="back" onClick={handleCancel}>
                Cancel
              </Button>,
              <Button
                key="submit"
                type="primary"
                className="bg-purple-600"
                onClick={handleFormSubmit}
              >
                Save
              </Button>,
            ]}
          >
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleFormChange}
                  type="text"
                  placeholder="Enter full name"
                  className="p-2 border rounded-md"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Age</label>
                <input
                  name="age"
                  value={formData.age}
                  onChange={handleFormChange}
                  type="number"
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
                <label className="text-sm font-medium text-gray-700">Education</label>
                <input
                  name="education"
                  value={formData.education}
                  onChange={handleFormChange}
                  type="text"
                  className="p-2 border rounded-md"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Address</label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleFormChange}
                  type="text"
                  className="p-2 border rounded-md"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Class</label>
                <input
                  name="class"
                  value={formData.class}
                  onChange={handleFormChange}
                  type="text"
                  className="p-2 border rounded-md"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700">Mobile</label>
                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleFormChange}
                  type="number"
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

export default Nurse_Profile;
