
// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import axios from "axios";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // Table columns for notices
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="red" style={{ fontWeight: "bold" }}>
//               Important
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // Fetch notices
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         {/* Overview Stats */}
//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>

//         {/* Gallery Hub */}
//         <div className="gallery-preview" style={{ marginTop: "30px" }}>
//           <h1 style={{ color: "black" }}>Gallery HUB</h1>
//           <div className="gallery-images">
//             {gallery.length > 0 ? (
//               gallery.slice(0, 3).map((img, index) => (
//                 <img
//                   key={index}
//                   src={img.url} // ensure your backend returns {url: "..."} for each image
//                   alt={`gallery-${index}`}
//                   className="gallery-thumb"
//                 />
//               ))
//             ) : (
//               <p>No images uploaded yet.</p>
//             )}
//           </div>

//           {/* Buttons */}
//           <div className="gallery-buttons" style={{ marginTop: "10px" }}>
//             {user?.userType === "admin" && (
//               <button
//                 className="add-photo-btn"
//                 onClick={() => navigate("/add-gallery")}
//               >
//                 Add Photo
//               </button>
//             )}
//             <button
//               className="view-gallery-btn"
//               onClick={() => navigate("/gallery")}
//             >
//               View Full Gallery
//             </button>
//           </div>
//         </div>

//         {/* Notices Section */}
//         <div className="patientDetails" style={{ marginTop: "40px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) =>
//                   index < 3 ? "important-row" : ""
//                 }
//                 pagination={false}
//               />
//             ) : (
//               <p
//                 style={{
//                   textAlign: "center",
//                   padding: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // Table columns for notices
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // Fetch notices
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= Inline Add Photo =================
//   const handleAddPhotoClick = () => {
//     document.getElementById("gallery-file-input").click();
//   };

//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!"); // ✅ toast success
//       fetchGallery(); // refresh gallery
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image."); // ✅ toast error
//     }
//   };

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         {/* Overview Stats */}
//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>

//         {/* Gallery Hub */}
//         <div className="gallery-preview" style={{ marginTop: "30px" }}>
//           <h1 style={{ color: "black" }}>Gallery HUB</h1>
//           <div className="gallery-images">
//             {gallery.length > 0 ? (
//               gallery.slice(0, 3).map((img, index) => (
//                 <img
//                   key={index}
//                   src={img.url} // ensure your backend returns {url: "..."} for each image
//                   alt={`gallery-${index}`}
//                   className="gallery-thumb"
//                 />
//               ))
//             ) : (
//               <p>No images uploaded yet.</p>
//             )}
//           </div>

//           {/* Hidden file input */}
//           <input
//             type="file"
//             id="gallery-file-input"
//             style={{ display: "none" }}
//             onChange={handleFileSelect}
//           />

//           {/* Buttons */}
//           <div className="gallery-buttons" style={{ marginTop: "10px" }}>
//             {user?.userType === "admin" && (
//               <button
//                 className="add-photo-btn"
//                 onClick={handleAddPhotoClick}
//               >
//                 Add Photo
//               </button>
//             )}
//             <button
//               className="view-gallery-btn"
//               onClick={() => navigate("/gallery")}
//             >
//               View Full Gallery
//             </button>
//           </div>
//         </div>

//         {/* Notices Section */}
//         <div className="patientDetails" style={{ marginTop: "40px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) =>
//                   index < 3 ? "new-row" : ""
//                 }
//                 pagination={false}
//               />
//             ) : (
//               <p
//                 style={{
//                   textAlign: "center",
//                   padding: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import { motion } from "framer-motion";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // Table columns for notices
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // Fetch notices
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= Inline Add Photo =================
//   // const handleAddPhotoClick = () => {
//   //   document.getElementById("gallery-file-input").click();
//   // };

//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!"); // ✅ toast success
//       fetchGallery(); // refresh gallery
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image."); // ✅ toast error
//     }
//   };

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         {/* Overview Stats */}
//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>

//         {/* ================= Animated Gallery HUB ================= */}
//         <div className="gallery-preview" style={{ marginTop: "40px", padding: "20px" }}>
//           {/* Toast Notifications */}
//           <ToastContainer
//             position="top-right"
//             autoClose={3000}
//             hideProgressBar={false}
//             newestOnTop={false}
//             closeOnClick
//             rtl={false}
//             pauseOnFocusLoss
//             draggable
//             pauseOnHover
//           />

//           {/* Animated Header */}
//           <motion.h1
//             initial={{ y: -30, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             style={{
//               fontSize: "2.8rem",
//               fontWeight: "800",
//               textAlign: "center",
//               background: "linear-gradient(90deg, #6a11cb, #2575fc)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               marginBottom: "25px",
//             }}
//           >
//             Gallery HUB
//           </motion.h1>

//           {/* Gallery Images: 3 thumbnails */}

//           <div
//             className="gallery-images"
//             style={{
//               display: "flex",
//               justifyContent: "center",
//               gap: "15px",
//               flexWrap: "wrap",
//             }}
//           >
//             {gallery.length > 0 ? (
//               gallery.slice(0, 5).map((img, index) => (
//                 <motion.div
//                   key={img._id || index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   whileHover={{
//                     scale: 1.15,
//                     boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
//                   }}
//                   className="gallery-card"
//                   style={{
//                     position: "relative",
//                     borderRadius: "12px",
//                     overflow: "hidden",
//                     cursor: "pointer",
//                     background: "#fff",
//                     width: "180px",
//                     height: "180px",
//                   }}
//                 >
//                   <img
//                     src={img.url}
//                     alt={`gallery-${index}`}
//                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                   />
//                 </motion.div>
//               ))
//             ) : (
//               <p style={{ textAlign: "center", color: "#555", fontWeight: 500 }}>
//                 No images uploaded yet.
//               </p>
//             )}
//           </div>


//           {/* Hidden File Input */}
//           <input
//             type="file"
//             id="gallery-file-input"
//             style={{ display: "none" }}
//             onChange={handleFileSelect}
//           />

//           {/* Buttons */}
//           <div
//             className="gallery-buttons"
//             style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}
//           >
//             {user?.userType === "admin" && (
//               <motion.label
//                 htmlFor="gallery-file-input"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 style={{
//                   padding: "12px 28px",
//                   fontSize: "1rem",
//                   fontWeight: 600,
//                   color: "#fff",
//                   background: "linear-gradient(135deg, #6a11cb, #2575fc)",
//                   borderRadius: "12px",
//                   boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
//                   cursor: "pointer",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 Add Photo
//               </motion.label>
//             )}

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/gallery")}
//               style={{
//                 padding: "12px 28px",
//                 fontSize: "1rem",
//                 fontWeight: 600,
//                 color: "#fff",
//                 background: "linear-gradient(135deg, #fc5c7d, #6a82fb)",
//                 borderRadius: "12px",
//                 boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
//                 cursor: "pointer",
//                 border: "none",
//                 transition: "all 0.3s ease",
//               }}
//             >
//               View Full Gallery
//             </motion.button>
//           </div>
//         </div>

//         {/* Notices Section */}
//         <div className="patientDetails" style={{ marginTop: "40px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) =>
//                   index < 3 ? "new-row" : ""
//                 }
//                 pagination={false}
//               />
//             ) : (
//               <p
//                 style={{
//                   textAlign: "center",
//                   padding: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import { motion } from "framer-motion";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);
//   const [uploading, setUploading] = useState(false); 

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // Table columns for notices
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // Fetch gallery images
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   // Fetch notices
//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       setUploading(true); // start uploading
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!");
//       fetchGallery();
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image.");
//     } finally {
//       setUploading(false); // reset state
//     }
//   };

//   return (
//     <div className="container">
//       <Sidebar />
//       <div className="AfterSideBar">
//         {/* ================= Overview ================= */}
//         <h1 style={{ color: "black" }}>OVERVIEW</h1>

//         <div className="maindiv">
//           <div className="one commondiv">
//             <div>
//               <h1>{data?.teacher || 0}</h1>
//               <p>Teachers</p>
//             </div>
//             <FaChalkboardTeacher className="overviewIcon" />
//           </div>
//           <div className="two commondiv">
//             <div>
//               <h1>{data?.student || 0}</h1>
//               <p>Students</p>
//             </div>
//             <FaUserAlt className="overviewIcon" />
//           </div>
//           <div className="three commondiv">
//             <div>
//               <h1>50</h1>
//               <p>Staffs</p>
//             </div>
//             <RiEmpathizeLine className="overviewIcon" />
//           </div>
//           <div className="four commondiv">
//             <div>
//               <h1>25</h1>
//               <p>Class rooms</p>
//             </div>
//             <SiGoogleclassroom className="overviewIcon" />
//           </div>
//           <div className="five commondiv">
//             <div>
//               <h1>10</h1>
//               <p>School bus</p>
//             </div>
//             <BiBus className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.admin || 0}</h1>
//               <p>Admins</p>
//             </div>
//             <RiAdminLine className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.notice || 0}</h1>
//               <p>Notices</p>
//             </div>
//             <BiNotepad className="overviewIcon" />
//           </div>
//           <div className="six commondiv">
//             <div>
//               <h1>{data?.report || 0}</h1>
//               <p>Reports</p>
//             </div>
//             <MdPayment className="overviewIcon" />
//           </div>
//         </div>

//         {/* ================= Gallery HUB ================= */}
//         <h1 style={{ color: "black", marginTop: "40px" }}>GALLERY HUB</h1>

//         <div
//           className="gallery-preview"
//           style={{
//             marginTop: "20px",
//             padding: "20px",
//             background: "#fff",
//             borderRadius: "12px",
//           }}
//         >
//           {/* Toast Notifications */}
//           <ToastContainer position="top-right" autoClose={3000} />

//           {/* Gallery Images */}
//           <div
//             className="gallery-images"
//             style={{
//               display: "flex",
//               justifyContent: "center",
//               gap: "15px",
//               flexWrap: "wrap",
//               paddingTop:'50px',
//             }}
//           >
//             {gallery.length > 0 ? (
//               gallery.slice(0, 5).map((img, index) => (
//                 <motion.div
//                   key={img._id || index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   whileHover={{
//                     scale: 1.15,
//                     boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
//                   }}
//                   className="gallery-card"
//                   style={{
//                     position: "relative",
//                     borderRadius: "12px",
//                     overflow: "hidden",
//                     cursor: "pointer",
//                     background: "#fff",
//                     width: "180px",
//                     height: "180px",
//                   }}
//                 >
//                   <img
//                     src={img.url}
//                     alt={`gallery-${index}`}
//                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                   />
//                 </motion.div>
//               ))
//             ) : (
//               <p style={{ textAlign: "center", color: "#555", fontWeight: 500 }}>
//                 No images uploaded yet.
//               </p>
//             )}
//           </div>

//           {/* Hidden File Input */}
//           <input
//             type="file"
//             id="gallery-file-input"
//             style={{ display: "none" }}
//             onChange={handleFileSelect}
//           />

//           {/* Buttons */}
//           <div
//             className="gallery-buttons"
//             style={{
//               display: "flex",
//               justifyContent: "center",
//               gap: "25px",
//               marginTop: "30px",
//             }}
//           >
//             {/* {user?.userType === "admin" && (
//               <motion.label
//                 htmlFor="gallery-file-input"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 style={{
//                   padding: "12px 28px",
//                   fontSize: "1rem",
//                   fontWeight: 600,
//                   color: "#fff",
//                   background: "linear-gradient(135deg, #6a11cb, #2575fc)",
//                   borderRadius: "12px",
//                   boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
//                   cursor: "pointer",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 Add Photo
//               </motion.label>
//             )} */}
//             {user?.userType === "admin" && (
//               <motion.label
//                 htmlFor="gallery-file-input"
//                 whileHover={{ scale: uploading ? 1 : 1.05 }}
//                 whileTap={{ scale: uploading ? 1 : 0.95 }}
//                 style={{
//                   padding: "12px 28px",
//                   fontSize: "1rem",
//                   fontWeight: 600,
//                   color: "#fff",
//                   background: uploading
//                     ? "linear-gradient(135deg, #999, #bbb)" // greyed out look
//                     : "linear-gradient(135deg, #6a11cb, #2575fc)",
//                   borderRadius: "12px",
//                   boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
//                   cursor: uploading ? "not-allowed" : "pointer",
//                   pointerEvents: uploading ? "none" : "auto",
//                   transition: "all 0.3s ease",
//                 }}
//               >
//                 {uploading ? "Uploading..." : "Add Photo"}
//               </motion.label>
//             )}


//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/gallery")}
//               style={{
//                 padding: "12px 28px",
//                 fontSize: "1rem",
//                 fontWeight: 600,
//                 color: "#fff",
//                 background: "linear-gradient(135deg, #fc5c7d, #6a82fb)",
//                 borderRadius: "12px",
//                 boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
//                 cursor: "pointer",
//                 border: "none",
//                 transition: "all 0.3s ease",
//               }}
//             >
//               View Full Gallery
//             </motion.button>
//           </div>
//         </div>

//         {/* ================= Notices ================= */}
//         <div className="patientDetails" style={{ marginTop: "40px" }}>
//           <h1 className="shiny-text" style={{ color: "black" }}>
//             NOTICES
//           </h1>
//           <div className="patientBox">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) => (index < 3 ? "new-row" : "")}
//                 pagination={false}
//               />
//             ) : (
//               <p
//                 style={{
//                   textAlign: "center",
//                   padding: "20px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 No Notice yet
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import {
//   RiEmpathizeLine,
//   RiAdminLine
// } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import { motion } from "framer-motion";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);
//   const [uploading, setUploading] = useState(false);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // ================= TABLE COLUMNS =================
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // ================= FETCH =================
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= FILE UPLOAD =================
//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       setUploading(true);
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!");
//       fetchGallery();
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6 transition-all duration-300">
//         {/* ================= Overview ================= */}
//         <h1 className="text-2xl font-light text-gray-800 mb-6">OVERVIEW</h1>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {[
//             { label: "Teachers", value: data?.teacher || 0, icon: <FaChalkboardTeacher /> },
//             { label: "Students", value: data?.student || 0, icon: <FaUserAlt /> },
//             { label: "Staffs", value: 50, icon: <RiEmpathizeLine /> },
//             { label: "Class rooms", value: 25, icon: <SiGoogleclassroom /> },
//             { label: "School bus", value: 10, icon: <BiBus /> },
//             { label: "Admins", value: data?.admin || 0, icon: <RiAdminLine /> },
//             { label: "Notices", value: data?.notice || 0, icon: <BiNotepad /> },
//             { label: "Reports", value: data?.report || 0, icon: <MdPayment /> },
//           ].map((item, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white shadow-md rounded-xl p-6 flex items-center justify-between transition-all"
//             >
//               <div>
//                 <h1 className="text-2xl font-light text-gray-900">{item.value}</h1>
//                 <p className="text-gray-600">{item.label}</p>
//               </div>
//               <div className="text-blue-600 text-4xl">{item.icon}</div>
//             </motion.div>
//           ))}
//         </div>

//         {/* ================= Gallery ================= */}
//         <h1 className="text-2xl font-light text-gray-800 mt-12">GALLERY HUB</h1>

//         <div className="bg-white shadow-md rounded-xl p-6 mt-6">
//           <ToastContainer position="top-right" autoClose={3000} />

//           <div className="flex flex-wrap justify-center gap-4">
//             {gallery.length > 0 ? (
//               gallery.slice(0, 5).map((img, index) => (
//                 <motion.div
//                   key={img._id || index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   whileHover={{
//                     scale: 1.1,
//                     boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
//                   }}
//                   className="w-40 h-40 rounded-lg overflow-hidden"
//                 >
//                   <img
//                     src={img.url}
//                     alt={`gallery-${index}`}
//                     className="w-full h-full object-cover"
//                   />
//                 </motion.div>
//               ))
//             ) : (
//               <p className="text-gray-600 font-medium">No images uploaded yet.</p>
//             )}
//           </div>

//           {/* Upload + View Buttons */}
//           <input
//             type="file"
//             id="gallery-file-input"
//             style={{ display: "none" }}
//             onChange={handleFileSelect}
//           />
//           <div className="flex justify-center gap-6 mt-6">
//             {user?.userType === "admin" && (
//               <motion.label
//                 htmlFor="gallery-file-input"
//                 whileHover={{ scale: uploading ? 1 : 1.05 }}
//                 whileTap={{ scale: uploading ? 1 : 0.95 }}
//                 className={`px-6 py-3 rounded-lg text-white font-semibold shadow-md cursor-pointer ${
//                   uploading
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-gradient-to-r from-indigo-500 to-blue-600"
//                 }`}
//               >
//                 {uploading ? "Uploading..." : "Add Photo"}
//               </motion.label>
//             )}

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/gallery")}
//               className="px-6 py-3 rounded-lg text-white font-semibold shadow-md bg-gradient-to-r from-pink-500 to-purple-500"
//             >
//               View Full Gallery
//             </motion.button>
//           </div>
//         </div>

//         {/* ================= Notices ================= */}
//         <div className="mt-12">
//           <h1 className="text-2xl font-light text-gray-800">NOTICES</h1>
//           <div className="bg-white shadow-md rounded-xl p-6 mt-4">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) => (index < 3 ? "bg-green-50" : "")}
//                 pagination={false}
//               />
//             ) : (
//               <p className="text-gray-600 font-medium text-center">No Notice yet</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import {
//   RiEmpathizeLine,
//   RiAdminLine
// } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import { motion } from "framer-motion";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);
//   const [uploading, setUploading] = useState(false);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // ================= Table Columns =================
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // ================= Fetch =================
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= File Upload =================
//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       setUploading(true);
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!");
//       fetchGallery();
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-8 transition-all duration-300">
//         <ToastContainer position="top-right" autoClose={3000} />

//         {/* Header */}
//         <h1 className="text-3xl font-bold text-gray-800 mb-8">
//           Dashboard Overview
//         </h1>

//         {/* ================= Overview Cards ================= */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {[
//             { label: "Teachers", value: data?.teacher || 0, icon: <FaChalkboardTeacher /> },
//             { label: "Students", value: data?.student || 0, icon: <FaUserAlt /> },
//             { label: "Staffs", value: 50, icon: <RiEmpathizeLine /> },
//             { label: "Class rooms", value: 25, icon: <SiGoogleclassroom /> },
//             { label: "School bus", value: 10, icon: <BiBus /> },
//             { label: "Admins", value: data?.admin || 0, icon: <RiAdminLine /> },
//             { label: "Notices", value: data?.notice || 0, icon: <BiNotepad /> },
//             { label: "Reports", value: data?.report || 0, icon: <MdPayment /> },
//           ].map((item, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white shadow-lg rounded-2xl p-6 flex items-center justify-between"
//             >
//               <div>
//                 <h1 className="text-2xl font-semibold text-gray-900">{item.value}</h1>
//                 <p className="text-gray-600">{item.label}</p>
//               </div>
//               <div className="text-indigo-600 text-4xl">{item.icon}</div>
//             </motion.div>
//           ))}
//         </div>

//         {/* ================= Gallery ================= */}
//         <h2 className="text-2xl font-bold text-gray-800 mt-12">Gallery Hub</h2>
//         <div className="bg-white shadow-md rounded-2xl p-6 mt-6">
//           <div className="flex flex-wrap justify-center gap-4">
//             {gallery.length > 0 ? (
//               gallery.slice(0, 5).map((img, index) => (
//                 <motion.div
//                   key={img._id || index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.4, delay: index * 0.1 }}
//                   whileHover={{ scale: 1.05 }}
//                   className="w-40 h-40 rounded-xl overflow-hidden shadow-md"
//                 >
//                   <img
//                     src={img.url}
//                     alt={`gallery-${index}`}
//                     className="w-full h-full object-cover"
//                   />
//                 </motion.div>
//               ))
//             ) : (
//               <p className="text-gray-600 font-medium">No images uploaded yet.</p>
//             )}
//           </div>

//           {/* Upload + View Buttons */}
//           <input
//             type="file"
//             id="gallery-file-input"
//             style={{ display: "none" }}
//             onChange={handleFileSelect}
//           />
//           <div className="flex justify-center gap-6 mt-6">
//             {user?.userType === "admin" && (
//               <motion.label
//                 htmlFor="gallery-file-input"
//                 whileHover={{ scale: uploading ? 1 : 1.05 }}
//                 whileTap={{ scale: uploading ? 1 : 0.95 }}
//                 className={`px-6 py-3 rounded-lg text-white font-medium shadow-md cursor-pointer ${
//                   uploading
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-indigo-600 hover:bg-indigo-700"
//                 }`}
//               >
//                 {uploading ? "Uploading..." : "Add Photo"}
//               </motion.label>
//             )}

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => navigate("/gallery")}
//               className="px-6 py-3 rounded-lg text-white font-medium shadow-md bg-pink-600 hover:bg-pink-700"
//             >
//               View Full Gallery
//             </motion.button>
//           </div>
//         </div>

//         {/* ================= Notices ================= */}
//         <div className="mt-12">
//           <h2 className="text-2xl font-bold text-gray-800">Notices</h2>
//           <div className="bg-white shadow-md rounded-2xl p-6 mt-4">
//             {notices.length > 0 ? (
//               <Table
//                 columns={columns}
//                 dataSource={notices}
//                 rowClassName={(record, index) => (index < 3 ? "bg-green-50" : "")}
//                 pagination={false}
//               />
//             ) : (
//               <p className="text-gray-600 font-medium text-center">No Notice yet</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import { Table, Tag } from "antd";
// import React, { useEffect, useState } from "react";
// import {
//   RiEmpathizeLine,
//   RiAdminLine,
// } from "react-icons/ri";
// import { BiNotepad, BiBus } from "react-icons/bi";
// import { FaChalkboardTeacher, FaUserAlt } from "react-icons/fa";
// import { SiGoogleclassroom } from "react-icons/si";
// import { MdPayment } from "react-icons/md";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import "./CommonCSS.scss";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import { motion } from "framer-motion";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);
//   const [uploading, setUploading] = useState(false);

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // ================= TABLE COLUMNS =================
//   const columns = [
//     {
//       title: "Title",
//       dataIndex: "title",
//       key: "title",
//       render: (text, record, index) => (
//         <>
//           {text}{" "}
//           {index < 3 && (
//             <Tag color="green" style={{ fontWeight: "bold" }}>
//               NEW
//             </Tag>
//           )}
//         </>
//       ),
//     },
//     { title: "Details", dataIndex: "details", key: "details" },
//     {
//       title: "Date",
//       dataIndex: "date",
//       key: "date",
//       render: (date) => new Date(date).toISOString().split("T")[0],
//     },
//   ];

//   // ================= FETCH =================
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       setNotices(res.data);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= FILE UPLOAD =================
//   const handleFileSelect = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       setUploading(true);
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!");
//       fetchGallery();
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6 transition-all duration-300">
//         {/* ================= HEADER ================= */}
//         <div className="bg-white shadow-md rounded-xl p-6 mb-8">
//           <h1 className="text-2xl font-semibold text-gray-800">
//             Welcome back, {user?.name || "User"} 👋
//           </h1>
//           <p className="text-gray-500 mt-1">
//             Here’s what’s happening at your school today
//           </p>
//         </div>

//         {/* ================= Overview ================= */}
//         <h2 className="text-xl font-semibold text-gray-700 mb-4">Overview</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
//           {[
//             { label: "Teachers", value: data?.teacher || 0, icon: <FaChalkboardTeacher /> },
//             { label: "Students", value: data?.student || 0, icon: <FaUserAlt /> },
//             { label: "Staffs", value: 50, icon: <RiEmpathizeLine /> },
//             { label: "Class rooms", value: 25, icon: <SiGoogleclassroom /> },
//             { label: "School bus", value: 10, icon: <BiBus /> },
//             { label: "Admins", value: data?.admin || 0, icon: <RiAdminLine /> },
//             { label: "Notices", value: data?.notice || 0, icon: <BiNotepad /> },
//             { label: "Reports", value: data?.report || 0, icon: <MdPayment /> },
//           ].map((item, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="bg-white shadow-sm border rounded-xl p-6 flex items-center justify-between"
//             >
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">{item.value}</h1>
//                 <p className="text-gray-500">{item.label}</p>
//               </div>
//               <div className="text-indigo-500 text-4xl">{item.icon}</div>
//             </motion.div>
//           ))}
//         </div>

//         {/* ================= Main Content Grid ================= */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Notices */}
//           <div className="lg:col-span-2">
//             <h2 className="text-xl font-semibold text-gray-700 mb-4">Notices</h2>
//             <div className="bg-white shadow-sm border rounded-xl p-6">
//               {notices.length > 0 ? (
//                 <Table
//                   columns={columns}
//                   dataSource={notices}
//                   rowClassName={(record, index) => (index < 3 ? "bg-green-50" : "")}
//                   pagination={false}
//                 />
//               ) : (
//                 <p className="text-gray-500 text-center">No Notice yet</p>
//               )}
//             </div>
//           </div>

//           {/* Gallery Hub */}
//           <div>
//             <h2 className="text-xl font-semibold text-gray-700 mb-4">Gallery Hub</h2>
//             <div className="bg-white shadow-sm border rounded-xl p-6">
//               <ToastContainer position="top-right" autoClose={3000} />
//               <div className="flex flex-wrap justify-center gap-4">
//                 {gallery.length > 0 ? (
//                   gallery.slice(0, 4).map((img, index) => (
//                     <motion.div
//                       key={img._id || index}
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ duration: 0.5, delay: index * 0.1 }}
//                       whileHover={{
//                         scale: 1.05,
//                         boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
//                       }}
//                       className="w-32 h-32 rounded-lg overflow-hidden"
//                     >
//                       <img
//                         src={img.url}
//                         alt={`gallery-${index}`}
//                         className="w-full h-full object-cover"
//                       />
//                     </motion.div>
//                   ))
//                 ) : (
//                   <p className="text-gray-500 text-center">No images uploaded yet.</p>
//                 )}
//               </div>

//               {/* Upload + View Buttons */}
//               <input
//                 type="file"
//                 id="gallery-file-input"
//                 style={{ display: "none" }}
//                 onChange={handleFileSelect}
//               />
//               <div className="flex justify-center gap-4 mt-6">
//                 {user?.userType === "admin" && (
//                   <motion.label
//                     htmlFor="gallery-file-input"
//                     whileHover={{ scale: uploading ? 1 : 1.05 }}
//                     whileTap={{ scale: uploading ? 1 : 0.95 }}
//                     className={`px-4 py-2 rounded-lg text-white font-semibold shadow-md cursor-pointer ${
//                       uploading
//                         ? "bg-gray-400 cursor-not-allowed"
//                         : "bg-indigo-600 hover:bg-indigo-700"
//                     }`}
//                   >
//                     {uploading ? "Uploading..." : "Add Photo"}
//                   </motion.label>
//                 )}
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   onClick={() => navigate("/gallery")}
//                   className="px-4 py-2 rounded-lg text-white font-semibold shadow-md bg-pink-500 hover:bg-pink-600"
//                 >
//                   View Gallery
//                 </motion.button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= Footer ================= */}
//         <div className="text-center text-gray-400 text-sm mt-10">
//           © {new Date().getFullYear()} Your School Name • Powered by SchoolHub
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;

// import React, { useEffect, useState } from "react";
// import Sidebar from "./Sidebar";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";
// import {
//   FaChalkboardTeacher,
//   FaUserAlt,
// } from "react-icons/fa";
// import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
// import { SiGoogleclassroom } from "react-icons/si";
// import { BiBus, BiNotepad } from "react-icons/bi";
// import { MdPayment } from "react-icons/md";

// const FrontPage = () => {
//   const [gallery, setGallery] = useState([]);
//   const [notices, setNotices] = useState([]);
//   const [uploading, setUploading] = useState(false);
//   const [visibleCount, setVisibleCount] = useState(10);
//   const [expanded, setExpanded] = useState(null);
//   const [search, setSearch] = useState("");
//   const [showUpload, setShowUpload] = useState(false);
//   const [uploadForm, setUploadForm] = useState({
//     title: "",
//     description: "",
//     file: null,
//   });

//   const { user } = useSelector((state) => state.auth.data);
//   const {
//     dashboard: { data },
//   } = useSelector((store) => store.data);

//   const navigate = useNavigate();

//   // ================= FETCH =================
//   const fetchGallery = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/gallery");
//       setGallery(res.data);
//     } catch (err) {
//       console.error("Error fetching gallery:", err);
//     }
//   };

//   const fetchNotices = async () => {
//     try {
//       const res = await axios.get("http://localhost:7000/notices");
//       const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
//       setNotices(sorted);
//     } catch (err) {
//       console.error("Error fetching notices:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGallery();
//     fetchNotices();
//   }, []);

//   // ================= FILE UPLOAD =================
//   const handleFileChange = (e) => {
//     setUploadForm({ ...uploadForm, file: e.target.files[0] });
//   };

//   const handleUpload = async () => {
//     if (!uploadForm.file || !uploadForm.title) {
//       toast.error("Please provide at least a title and file.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("image", uploadForm.file);
//     formData.append("title", uploadForm.title);
//     formData.append("description", uploadForm.description);

//     try {
//       setUploading(true);
//       await axios.post("http://localhost:7000/gallery", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       toast.success("Image successfully added!");
//       fetchGallery();
//       setShowUpload(false);
//       setUploadForm({ title: "", description: "", file: null });
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to upload image.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   // ================= FILTERED NOTICES =================
//   const filteredNotices = notices.filter((notice) =>
//     notice.title.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6 flex flex-col">
//         {/* ================= Overview ================= */}
//         <h1 className="text-2xl font-semibold text-gray-800 mb-6">
//           Dashboard Overview
//         </h1>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
//                     {[
//             { label: "Teachers", value: data?.teacher || 0, icon: <FaChalkboardTeacher className="text-indigo-500 text-2xl" /> },
//             { label: "Students", value: data?.student || 0, icon: <FaUserAlt className="text-blue-500 text-2xl" /> },
//             { label: "Staffs", value: 50, icon: <RiEmpathizeLine className="text-green-500 text-2xl" /> },
//             { label: "Classrooms", value: 25, icon: <SiGoogleclassroom className="text-yellow-500 text-2xl" /> },
//             { label: "School Bus", value: 10, icon: <BiBus className="text-red-500 text-2xl" /> },
//             { label: "Admins", value: data?.admin || 0, icon: <RiAdminLine className="text-purple-500 text-2xl" /> },
//             { label: "Notices", value: data?.notice || 0, icon: <BiNotepad className="text-pink-500 text-2xl" /> },
//             { label: "Reports", value: data?.report || 0, icon: <MdPayment className="text-teal-500 text-2xl" /> },
//           ].map((item, index) => (
//             <div
//               key={index}
//               className="bg-white border rounded-lg p-4 shadow-sm flex items-center gap-3 
//                         hover:shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
//             >
//               <div className="p-2 bg-gray-100 rounded-full">{item.icon}</div>
//               <div>
//                 <h2 className="text-lg font-bold text-gray-800">{item.value}</h2>
//                 <p className="text-sm text-gray-500">{item.label}</p>
//               </div>
//             </div>
//           ))}

//         </div>

//         {/* ================= Main Split ================= */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-grow">
//           {/* ========== Notices ========== */}
//           <div className="lg:col-span-2 bg-white border rounded-lg shadow-sm p-4 flex flex-col">
//             <h2 className="text-lg font-semibold text-gray-700 mb-4">E-Notices</h2>

//             {/* Search */}
//             <div className="flex items-center mb-4">
//               <input
//                 type="text"
//                 placeholder="Search notices..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="flex-1 border px-3 py-2 rounded-md text-sm focus:ring focus:ring-gray-300"
//               />
//             </div>

//             {/* Notices List */}
//             <div className="space-y-3 overflow-y-auto flex-grow">
//               {filteredNotices.slice(0, visibleCount).map((notice, index) => (
//                 <div
//                   key={notice._id || index}
//                   className="border rounded-md p-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition"
//                   onClick={() => setExpanded(expanded === index ? null : index)}
//                 >
//                   <div className="flex justify-between items-center">
//                     <span className="text-xs font-medium text-gray-500">
//                       {new Date(notice.date).toLocaleDateString("en-GB", {
//                         day: "2-digit",
//                         month: "short",
//                         year: "numeric",
//                       })}
//                     </span>
//                     <h3 className="text-sm font-semibold text-gray-700 flex-1 ml-3">
//                       {notice.title}
//                     </h3>
//                     <span className="text-gray-400">
//                       {expanded === index ? "−" : "+"}
//                     </span>
//                   </div>
//                   {expanded === index && (
//                     <p className="mt-2 text-gray-600 text-sm">{notice.details}</p>
//                   )}
//                 </div>
//               ))}

//               {/* Load More */}
//               {visibleCount < filteredNotices.length && (
//                 <div className="flex justify-center mt-3">
//                   <button
//                     onClick={() => setVisibleCount((prev) => prev + 10)}
//                     className="px-4 py-2 text-sm bg-gray-700 hover:bg-gray-800 text-white rounded-md"
//                   >
//                     Load More
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* ========== Gallery ========== */}
//           <div className="bg-white border rounded-lg shadow-sm p-4 flex flex-col">
//             <h2 className="text-lg font-semibold text-gray-700 mb-4">Gallery Hub</h2>
//             <ToastContainer position="top-right" autoClose={3000} />

//             {/* Gallery Grid */}
//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 flex-grow overflow-y-auto">
//               {gallery.length > 0 ? (
//                 gallery.map((img, index) => (
//                   <div
//                     key={img._id || index}
//                     className="overflow-hidden rounded-md border hover:shadow-md hover:scale-105 transition-transform duration-200 aspect-square"
//                   >
//                     <img
//                       src={img.url}
//                       alt={`gallery-${index}`}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-gray-500 text-sm">No images uploaded yet.</p>
//               )}
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-4 mt-4">
//               {user?.userType === "admin" && (
//                 <button
//                   onClick={() => setShowUpload(true)}
//                   className="px-4 py-2 text-sm bg-gray-700 hover:bg-gray-800 text-white rounded-md"
//                 >
//                   Add Photo
//                 </button>
//               )}
//               <button
//                 onClick={() => navigate("/gallery")}
//                 className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md"
//               >
//                 View Full Gallery
//               </button>
//             </div>
//           </div>

//         </div>

//         {/* ================= Upload Modal ================= */}
//         {showUpload && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//             <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
//               <h3 className="text-lg font-semibold mb-4">Upload New Photo</h3>
//               <div
//                 className="border-2 border-dashed rounded-md p-4 text-center mb-3"
//               >
//                 <input type="file" onChange={handleFileChange} className="hidden" id="fileInput" />
//                 <label htmlFor="fileInput" className="cursor-pointer text-sm text-gray-600">
//                   {uploadForm.file ? uploadForm.file.name : "Drag & drop or click to upload"}
//                 </label>
//               </div>
//               <input
//                 type="text"
//                 placeholder="Title"
//                 value={uploadForm.title}
//                 onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
//                 className="w-full border px-3 py-2 rounded-md mb-3 text-sm"
//               />
//               <textarea
//                 placeholder="Description"
//                 value={uploadForm.description}
//                 onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
//                 className="w-full border px-3 py-2 rounded-md mb-3 text-sm"
//               />
//               <div className="flex justify-end gap-3">
//                 <button
//                   onClick={() => setShowUpload(false)}
//                   className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-md text-gray-700"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   onClick={handleUpload}
//                   disabled={uploading}
//                   className={`px-4 py-2 text-sm rounded-md text-white ${
//                     uploading ? "bg-gray-400" : "bg-gray-700 hover:bg-gray-800"
//                   }`}
//                 >
//                   {uploading ? "Uploading..." : "Upload"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* ================= Footer ================= */}
//         <footer className="mt-6 py-4 text-center text-sm text-gray-500 border-t">
//           © {new Date().getFullYear()} SchoolHub. All rights reserved.
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default FrontPage;


import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import {
  FaChalkboardTeacher,
  FaUserAlt,
} from "react-icons/fa";
import { RiEmpathizeLine, RiAdminLine } from "react-icons/ri";
import { SiGoogleclassroom } from "react-icons/si";
import { BiBus, BiNotepad } from "react-icons/bi";
import { MdPayment } from "react-icons/md";

// ================= Gallery Carousel Component =================
const GalleryCarousel = ({ gallery }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const latestImages = gallery.slice(-6).reverse(); // latest 6 images

  useEffect(() => {
    if (latestImages.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % latestImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [latestImages]);

  if (latestImages.length === 0)
    return <p className="text-gray-500 text-sm">No images uploaded yet.</p>;

  return (
    <div className="flex flex-col gap-4 flex-grow">
      {/* Large Image with Title & Description Overlay */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden rounded-md border shadow-sm">
        <img
          src={latestImages[currentIndex].url}
          alt={`carousel-${currentIndex}`}
          className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
        />
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-3 text-white">
          <h3 className="text-lg font-semibold">
            {latestImages[currentIndex].title || "Untitled"}
          </h3>
          {latestImages[currentIndex].description && (
            <p className="text-sm mt-1 line-clamp-2">
              {latestImages[currentIndex].description}
            </p>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {latestImages.map((img, index) => (
          <div
            key={img._id || index}
            className={`overflow-hidden rounded-md border cursor-pointer ${
              index === currentIndex ? "ring-2 ring-indigo-500" : ""
            }`}
            onClick={() => setCurrentIndex(index)}
          >
            <img
              src={img.url}
              alt={`thumb-${index}`}
              className="w-full h-20 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

// ================= FrontPage Component =================
const FrontPage = () => {
  const [gallery, setGallery] = useState([]);
  const [notices, setNotices] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    file: null,
  });

  const { user } = useSelector((state) => state.auth.data);
  const {
    dashboard: { data },
  } = useSelector((store) => store.data);

  const navigate = useNavigate();

  // ================= FETCH =================
  const fetchGallery = async () => {
    try {
      const res = await axios.get("http://localhost:7000/gallery");
      setGallery(res.data);
    } catch (err) {
      console.error("Error fetching gallery:", err);
    }
  };

  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:7000/notices");
      const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
      setNotices(sorted);
    } catch (err) {
      console.error("Error fetching notices:", err);
    }
  };

  useEffect(() => {
    fetchGallery();
    fetchNotices();
  }, []);

  // ================= FILE UPLOAD =================
  const handleFileChange = (e) => {
    setUploadForm({ ...uploadForm, file: e.target.files[0] });
  };

  const handleUpload = async () => {
    if (!uploadForm.file || !uploadForm.title) {
      toast.error("Please provide at least a title and file.");
      return;
    }

    const formData = new FormData();
    formData.append("image", uploadForm.file);
    formData.append("title", uploadForm.title);
    formData.append("description", uploadForm.description);

    try {
      setUploading(true);
      await axios.post("http://localhost:7000/gallery", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Image successfully added!");
      fetchGallery();
      setShowUpload(false);
      setUploadForm({ title: "", description: "", file: null });
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  // ================= FILTERED NOTICES =================
  const filteredNotices = notices.filter((notice) =>
    notice.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col">
        {/* ================= Overview ================= */}
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">
          Dashboard Overview
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Teachers", value: data?.teacher || 10, icon: <FaChalkboardTeacher className="text-indigo-500 text-2xl" /> },
            { label: "Students", value: data?.student || 20, icon: <FaUserAlt className="text-blue-500 text-2xl" /> },
            { label: "Staffs", value: 50, icon: <RiEmpathizeLine className="text-green-500 text-2xl" /> },
            { label: "Classrooms", value: 25, icon: <SiGoogleclassroom className="text-yellow-500 text-2xl" /> },
            { label: "School Bus", value: 10, icon: <BiBus className="text-red-500 text-2xl" /> },
            { label: "Admins", value: data?.admin || 2, icon: <RiAdminLine className="text-purple-500 text-2xl" /> },
            { label: "Notices", value: data?.notice || 9, icon: <BiNotepad className="text-pink-500 text-2xl" /> },
            { label: "Reports", value: data?.report || 4, icon: <MdPayment className="text-teal-500 text-2xl" /> },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white border rounded-lg p-4 shadow-sm flex items-center gap-3 
                        hover:shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <div className="p-2 bg-gray-100 rounded-full">{item.icon}</div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">{item.value}</h2>
                <p className="text-sm text-gray-500">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ================= Main Split ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-grow">
          {/* ========== Notices ========== */}
          <div className="lg:col-span-2 bg-white border rounded-lg shadow-sm p-4 flex flex-col">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">E-Notices</h2>

            {/* Search */}
            <div className="flex items-center mb-4">
              <input
                type="text"
                placeholder="Search notices..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 border px-3 py-2 rounded-md text-sm focus:ring focus:ring-gray-300"
              />
            </div>

            {/* Notices List */}
            <div className="space-y-3 overflow-y-auto flex-grow">
              {filteredNotices.slice(0, visibleCount).map((notice, index) => (
                <div
                  key={notice._id || index}
                  className="border rounded-md p-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition"
                  onClick={() => setExpanded(expanded === index ? null : index)}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-blue-500">
                      {new Date(notice.date).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <h3 className="text-sm font-semibold text-gray-700/90 flex-1 ml-3">
                      {notice.title}
                    </h3>
                    <span className="text-gray-400">
                      {expanded === index ? "−" : "+"}
                    </span>
                  </div>
                  {expanded === index && (
                    <p className="mt-2 text-gray-600 text-sm">{notice.details}</p>
                  )}
                </div>
              ))}

              {/* Load More */}
              {visibleCount < filteredNotices.length && (
                <div className="flex justify-center mt-3">
                  <button
                    onClick={() => setVisibleCount((prev) => prev + 10)}
                    className="px-4 py-2 text-sm bg-gray-700 hover:bg-gray-800 text-white rounded-md"
                  >
                    Load More
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ========== Gallery Carousel ========== */}
          <div className="bg-white border rounded-lg shadow-sm p-4 flex flex-col">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Gallery Hub</h2>
            <ToastContainer position="top-right" autoClose={3000} />

            <GalleryCarousel gallery={gallery} />

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-4">
              {user?.userType === "admin" && (
                <button
                  onClick={() => setShowUpload(true)}
                  className="px-4 py-2 text-sm bg-gray-700 hover:bg-gray-800 text-white rounded-md"
                >
                  Add Photo
                </button>
              )}
              <button
                onClick={() => navigate("/gallery")}
                className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md"
              >
                View Full Gallery
              </button>
            </div>
          </div>
        </div>

        {/* ================= Upload Modal ================= */}
        {showUpload && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Upload New Photo</h3>
              <div
                className="border-2 border-dashed rounded-md p-4 text-center mb-3"
              >
                <input type="file" onChange={handleFileChange} className="hidden" id="fileInput" />
                <label htmlFor="fileInput" className="cursor-pointer text-sm text-gray-600">
                  {uploadForm.file ? uploadForm.file.name : "Drag & drop or click to upload"}
                </label>
              </div>
              <input
                type="text"
                placeholder="Title"
                value={uploadForm.title}
                onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                className="w-full border px-3 py-2 rounded-md mb-3 text-sm"
              />
              <textarea
                placeholder="Description"
                value={uploadForm.description}
                onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                className="w-full border px-3 py-2 rounded-md mb-3 text-sm"
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowUpload(false)}
                  className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-md text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className={`px-4 py-2 text-sm rounded-md text-white ${
                    uploading ? "bg-gray-400" : "bg-gray-700 hover:bg-gray-800"
                  }`}
                >
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= Footer ================= */}
        <footer className="mt-6 py-4 text-center text-sm text-gray-500 border-t">
          © {new Date().getFullYear()} SchoolHub. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default FrontPage;







