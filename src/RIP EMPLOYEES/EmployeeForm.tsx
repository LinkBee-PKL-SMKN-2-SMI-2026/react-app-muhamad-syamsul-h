// import { useForm, type SubmitHandler } from "react-hook-form";
// // import type { Employee } from "./tipes";

// interface EForminput {
//     name: string;
//     role: string;
//     department: string;
// }

// interface EmployeePropsForm {
//     AddEmployee: (newEmployee: Employee) => void;
// }

// export default function EmployeeForm({ AddEmployee }: EmployeePropsForm) {
//     const {
//         register,
//         handleSubmit,
//         reset,
//         formState:{errors},
//     } = useForm<EForminput>();

//     const onSub: SubmitHandler<EForminput> = (data) => {
//         const newEmployee: Employee = {
//             id: Date.now(),
//             name: data.name,
//             role: data.role,
//             department: data.department,
//             isActive: true,
//         };

//         AddEmployee(newEmployee);
//         console.log("Data Pegawai Baru:", data);
//         alert(`Pegawai ${data.name} berhasil ditambahkan! Cek Console.`);
//         reset();
//     };

//     return (
//         <form onSubmit={handleSubmit(onSub)}className="p-6 border rounded-xl shadow-md bg-white max-w-md mt-6">
//             <h2 className="text-xl font-bold mb-4">Add New Employee!</h2>

//             {/* inputName */}
//             <div className="mb-4">
//                 <label className="block text-sm font-medium mb-1">Full name!</label>
//                 <input {...register("name", {required:"What !? you dont have name !?"})}
//                 className={`w-full border p-2 rounded ${errors.name ? 'border-red-500':'border-gray-300'}`}
//                 placeholder="Example : Muhamad Syamsul Halim"/>
//                 {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
//             </div>

//             {/* inputRole */}
//             <div className="mb-4">
//                 <label className="block text-sm font-medium mb-1">Role</label>
//                 <input {...register("role", {required: "You Should have Role!"})}
//                 className="w-full border border-gray-300 p-2 rounded"
//                 placeholder="Example : FrontEnd Dev"/>
//                 {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
//             </div>

//             {/* inputDepartment */}
//             <div className="mb-6">
//                 <label className="block text-sm font-medium mb-1">Department</label>
//                 <select {...register("department", {required: "choose the department!"})}
//                 className="w-full border rounded border-gray-300 p-2 rounded">
//                     <option value="IT">IT</option>
//                     <option value="HR">HR</option>
//                     <option value="Finance">Finance</option>
//                     <option value="Marketing">Marketing</option>
//                     <option value="Operations">Operations</option>
//                 </select>
//                 {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department.message}</p>}
//             </div>

//             <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700">
//                 Add Data
//             </button>
//         </form>
//     );
// }