// import React, { useState } from "react";
// import Sidebar from "../../GlobalFiles/Sidebar"; // <-- Make sure this path is correct
// import { FiPlus, FiUsers, FiEdit, FiTrash2, FiSearch } from "react-icons/fi";
// import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

// const sectionColors = {
//   A: "bg-blue-500",
//   B: "bg-green-500",
//   C: "bg-purple-500",
//   D: "bg-yellow-500",
// };

// const Classes = () => {
//   const [classes, setClasses] = useState([
//     { id: "1", name: "Class 10", section: "A", strength: 45, teacher: "Mr. Sharma" },
//     { id: "2", name: "Class 9", section: "B", strength: 42, teacher: "Ms. Gupta" },
//     { id: "3", name: "Class 8", section: "A", strength: 38, teacher: "Mr. Verma" },
//     { id: "4", name: "Class 7", section: "C", strength: 35, teacher: "Ms. Reddy" },
//   ]);

//   const [showForm, setShowForm] = useState(false);
//   const [editingClass, setEditingClass] = useState(null);
//   const [newClass, setNewClass] = useState({
//     name: "",
//     section: "",
//     strength: "",
//     teacher: "",
//   });
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterSection, setFilterSection] = useState("");

//   const handleChange = (e) => setNewClass({ ...newClass, [e.target.name]: e.target.value });

//   const handleAddOrEditClass = () => {
//     if (!newClass.name || !newClass.section || !newClass.teacher) return;

//     if (editingClass) {
//       setClasses(classes.map((cls) =>
//         cls.id === editingClass.id ? { ...editingClass, ...newClass } : cls
//       ));
//     } else {
//       setClasses([...classes, { id: Date.now().toString(), ...newClass, strength: newClass.strength || 0 }]);
//     }

//     setNewClass({ name: "", section: "", strength: "", teacher: "" });
//     setEditingClass(null);
//     setShowForm(false);
//   };

//   const handleEdit = (cls) => {
//     setEditingClass(cls);
//     setNewClass({ name: cls.name, section: cls.section, strength: cls.strength, teacher: cls.teacher });
//     setShowForm(true);
//   };

//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete this class?")) {
//       setClasses(classes.filter((cls) => cls.id !== id));
//     }
//   };

//   const filteredClasses = classes.filter(
//     cls =>
//       cls.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
//       (filterSection ? cls.section === filterSection : true)
//   );

//   const onDragEnd = (result) => {
//     if (!result.destination) return;
//     const items = Array.from(classes);
//     const [reordered] = items.splice(result.source.index, 1);
//     items.splice(result.destination.index, 0, reordered);
//     setClasses(items);
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <div className="flex-1 p-6">
//         {/* Header */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
//           <h2 className="text-3xl font-bold text-black-600">Manage Classes</h2>
//           <button
//             onClick={() => setShowForm(true)}
//             className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg shadow-md font-semibold text-white transition"
//           >
//             <FiPlus /> Add Class
//           </button>
//         </div>

//         {/* Search & Filter */}
//         <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
//           <div className="flex items-center w-full md:w-1/2 bg-white rounded-lg shadow px-3 py-2">
//             <FiSearch className="text-gray-400 mr-2" />
//             <input
//               type="text"
//               placeholder="Search by class or teacher..."
//               className="w-full outline-none text-gray-700"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <select
//             value={filterSection}
//             onChange={(e) => setFilterSection(e.target.value)}
//             className="w-full md:w-1/4 bg-white rounded-lg shadow px-3 py-2 text-gray-700 focus:outline-none"
//           >
//             <option value="">All Sections</option>
//             {[...new Set(classes.map((cls) => cls.section))].map((section) => (
//               <option key={section} value={section}>Section {section}</option>
//             ))}
//           </select>
//         </div>

//         {/* Drag & Drop Grid */}
//         <DragDropContext onDragEnd={onDragEnd}>
//           <Droppable droppableId="classes" direction="horizontal">
//             {(provided) => (
//               <div
//                 className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//                 {...provided.droppableProps}
//                 ref={provided.innerRef}
//               >
//                 {filteredClasses.map((cls, index) => (
//                   <Draggable key={cls.id} draggableId={cls.id} index={index}>
//                     {(provided) => (
//                       <div
//                         ref={provided.innerRef}
//                         {...provided.draggableProps}
//                         {...provided.dragHandleProps}
//                         className="bg-white rounded-2xl shadow-lg hover:shadow-xl p-5 transition transform hover:-translate-y-1 cursor-pointer"
//                       >
//                         <div className="flex justify-between items-center mb-3">
//                           <h3 className="text-xl font-semibold text-black">{cls.name}</h3>
//                           <div className="flex gap-3 text-gray-500">
//                             <button className="hover:text-blue-600" onClick={() => handleEdit(cls)}>
//                               <FiEdit />
//                             </button>
//                             <button className="hover:text-red-500" onClick={() => handleDelete(cls.id)}>
//                               <FiTrash2 />
//                             </button>
//                           </div>
//                         </div>

//                         <span
//                           className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold mb-2 ${
//                             sectionColors[cls.section] || "bg-gray-500"
//                           }`}
//                         >
//                           Section {cls.section}
//                         </span>

//                         <div className="mb-3">
//                           <div className="flex justify-between text-gray-700 text-sm mb-1">
//                             <span>Strength</span>
//                             <span>{cls.strength}</span>
//                           </div>
//                           <div className="w-full bg-gray-200 h-2 rounded-full">
//                             <div
//                               className="bg-blue-600 h-2 rounded-full"
//                               style={{ width: `${(cls.strength / 50) * 100}%` }}
//                             ></div>
//                           </div>
//                         </div>

//                         <p className="text-gray-700">
//                           <span className="font-semibold">Class Teacher:</span> {cls.teacher}
//                         </p>
//                       </div>
//                     )}
//                   </Draggable>
//                 ))}
//                 {provided.placeholder}
//               </div>
//             )}
//           </Droppable>
//         </DragDropContext>

//         {/* Modal Form */}
//         {showForm && (
//           <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50">
//             <div className="bg-white p-6 rounded-2xl w-96 shadow-xl animate-slideUp">
//               <h3 className="text-2xl font-bold text-blue-600 mb-4">
//                 {editingClass ? "Edit Class" : "Add New Class"}
//               </h3>
//               <input type="text" name="name" value={newClass.name} onChange={handleChange} placeholder="Class Name" className="w-full p-3 mb-3 rounded-lg border border-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-blue-500" />
//               <input type="text" name="section" value={newClass.section} onChange={handleChange} placeholder="Section" className="w-full p-3 mb-3 rounded-lg border border-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-blue-500" />
//               <input type="number" name="strength" value={newClass.strength} onChange={handleChange} placeholder="Strength" className="w-full p-3 mb-3 rounded-lg border border-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-blue-500" />
//               <input type="text" name="teacher" value={newClass.teacher} onChange={handleChange} placeholder="Class Teacher" className="w-full p-3 mb-5 rounded-lg border border-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-blue-500" />

//               <div className="flex justify-between">
//                 <button onClick={() => { setShowForm(false); setEditingClass(null); setNewClass({ name: "", section: "", strength: "", teacher: "" }); }} className="bg-gray-300 hover:bg-gray-400 px-6 py-2 rounded-lg font-semibold">Cancel</button>
//                 <button onClick={handleAddOrEditClass} className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg text-white font-semibold">{editingClass ? "Update" : "Save"}</button>
//               </div>
//             </div>
//           </div>
//         )}

//         <style>{`
//           @keyframes slideUp {
//             0% {transform: translateY(50px); opacity: 0;}
//             100% {transform: translateY(0); opacity: 1;}
//           }
//           .animate-slideUp {
//             animation: slideUp 0.3s ease-out;
//           }
//         `}</style>
//       </div>
//     </div>
//   );
// };

// export default Classes;


import React, { useState } from "react";
import Sidebar from "../../GlobalFiles/Sidebar"; 
import { FiPlus, FiEdit, FiTrash2, FiSearch } from "react-icons/fi";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

const sectionColors = {
  A: "bg-blue-300",
  B: "bg-green-300",
  C: "bg-purple-300",
  D: "bg-yellow-300",
};

const Classes = () => {
  const [classes, setClasses] = useState([
    { id: "1", name: "Class 10", section: "A", strength: 45, teacher: "Mr. Sharma" },
    { id: "2", name: "Class 9", section: "B", strength: 42, teacher: "Ms. Gupta" },
    { id: "3", name: "Class 8", section: "A", strength: 38, teacher: "Mr. Verma" },
    { id: "4", name: "Class 7", section: "C", strength: 35, teacher: "Ms. Reddy" },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [newClass, setNewClass] = useState({
    name: "",
    section: "",
    strength: "",
    teacher: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSection, setFilterSection] = useState("");

  const handleChange = (e) => setNewClass({ ...newClass, [e.target.name]: e.target.value });

  const handleAddOrEditClass = () => {
    if (!newClass.name || !newClass.section || !newClass.teacher) return;

    if (editingClass) {
      setClasses(classes.map((cls) =>
        cls.id === editingClass.id ? { ...editingClass, ...newClass } : cls
      ));
    } else {
      setClasses([...classes, { id: Date.now().toString(), ...newClass, strength: newClass.strength || 0 }]);
    }

    setNewClass({ name: "", section: "", strength: "", teacher: "" });
    setEditingClass(null);
    setShowForm(false);
  };

  const handleEdit = (cls) => {
    setEditingClass(cls);
    setNewClass({ name: cls.name, section: cls.section, strength: cls.strength, teacher: cls.teacher });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      setClasses(classes.filter((cls) => cls.id !== id));
    }
  };

  const filteredClasses = classes.filter(
    cls =>
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterSection ? cls.section === filterSection : true)
  );

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(classes);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setClasses(items);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h2 className="text-2xl font-semibold text-gray-700">Manage Classes</h2>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-blue-300 hover:bg-blue-400 px-4 py-2 rounded-md shadow-sm font-medium text-gray-800 transition"
          >
            <FiPlus /> Add Class
          </button>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
          <div className="flex items-center w-full md:w-1/2 bg-white rounded-md shadow-sm px-3 py-2">
            <FiSearch className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search by class or teacher..."
              className="w-full outline-none text-gray-700"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            value={filterSection}
            onChange={(e) => setFilterSection(e.target.value)}
            className="w-full md:w-1/4 bg-white rounded-md shadow-sm px-3 py-2 text-gray-700 focus:outline-none"
          >
            <option value="">All Sections</option>
            {[...new Set(classes.map((cls) => cls.section))].map((section) => (
              <option key={section} value={section}>Section {section}</option>
            ))}
          </select>
        </div>

        {/* Drag & Drop Grid */}
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="classes" direction="horizontal">
            {(provided) => (
              <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                {filteredClasses.map((cls, index) => (
                  <Draggable key={cls.id} draggableId={cls.id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="bg-white rounded-md shadow-sm hover:shadow-md p-5 transition transform hover:-translate-y-1 cursor-pointer"
                      >
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="text-lg font-medium text-gray-700">{cls.name}</h3>
                          <div className="flex gap-2 text-gray-400">
                            <button className="hover:text-blue-400" onClick={() => handleEdit(cls)}>
                              <FiEdit />
                            </button>
                            <button className="hover:text-red-400" onClick={() => handleDelete(cls.id)}>
                              <FiTrash2 />
                            </button>
                          </div>
                        </div>

                        <span
                          className={`inline-block px-2 py-1 rounded-md text-gray-800 text-sm font-medium mb-2 ${
                            sectionColors[cls.section] || "bg-gray-300"
                          }`}
                        >
                          Section {cls.section}
                        </span>

                        <div className="mb-3">
                          <div className="flex justify-between text-gray-600 text-sm mb-1">
                            <span>Strength</span>
                            <span>{cls.strength}</span>
                          </div>
                          <div className="w-full bg-gray-200 h-2 rounded">
                            <div
                              className="bg-blue-300 h-2 rounded"
                              style={{ width: `${(cls.strength / 50) * 100}%` }}
                            ></div>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm">
                          <span className="font-medium">Class Teacher:</span> {cls.teacher}
                        </p>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {/* Modal Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black/10 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-96 shadow-md animate-slideUp">
              <h3 className="text-xl font-semibold text-blue-400 mb-4">
                {editingClass ? "Edit Class" : "Add New Class"}
              </h3>
              <input type="text" name="name" value={newClass.name} onChange={handleChange} placeholder="Class Name" className="w-full p-2 mb-3 rounded-md border border-gray-300 text-black focus:outline-none focus:ring-1 focus:ring-blue-300" />
              <input type="text" name="section" value={newClass.section} onChange={handleChange} placeholder="Section" className="w-full p-2 mb-3 rounded-md border border-gray-300 text-black focus:outline-none focus:ring-1 focus:ring-blue-300" />
              <input type="number" name="strength" value={newClass.strength} onChange={handleChange} placeholder="Strength" className="w-full p-2 mb-3 rounded-md border border-gray-300 text-black focus:outline-none focus:ring-1 focus:ring-blue-300" />
              <input type="text" name="teacher" value={newClass.teacher} onChange={handleChange} placeholder="Class Teacher" className="w-full p-2 mb-4 rounded-md border border-gray-300 text-black focus:outline-none focus:ring-1 focus:ring-blue-300" />

              <div className="flex justify-between">
                <button onClick={() => { setShowForm(false); setEditingClass(null); setNewClass({ name: "", section: "", strength: "", teacher: "" }); }} className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md font-medium">Cancel</button>
                <button onClick={handleAddOrEditClass} className="bg-blue-300 hover:bg-blue-400 px-4 py-2 rounded-md text-gray-800 font-medium">{editingClass ? "Update" : "Save"}</button>
              </div>
            </div>
          </div>
        )}

        <style>{`
          @keyframes slideUp {
            0% {transform: translateY(30px); opacity: 0;}
            100% {transform: translateY(0); opacity: 1;}
          }
          .animate-slideUp {
            animation: slideUp 0.25s ease-out;
          }
        `}</style>
      </div>
    </div>
  );
};

export default Classes;
