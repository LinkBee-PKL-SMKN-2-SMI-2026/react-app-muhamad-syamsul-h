// // src/components/EmployeeCard.tsx
// // 1. Mendefinisikan Tipe Data dengan TypeScript (Interface)
// interface EmployeeProps {
// name: string;
// role: string;
// department: string;
// isActive: boolean;
// }
// const departmentColors: Record<string, string> = {
//   IT: "border-blue-500 text-blue-500",
//   HR: "border-pink-500 text-pink-500",
//   Finance: "border-emerald-500 text-emerald-500",
//   Marketing: "border-purple-500 text-purple-500",
//   Operator: "border-green-500 text-green-500",
//   // ... lanjutkan sendiri untuk departemen lain
// };

// // 2. Membuat Komponen yang menerima Props
// export default function EmployeeCard({ name, role, isActive, department }: EmployeeProps) {

//     const CClas = departmentColors[department] || "border-gray-300 text-gray-500";
// return (

// <div className={`border p-4 rounded-lg shadow-md bg-white ${CClas}`}>
// <h2 className="text-xl font-bold text-gray-800">{name}</h2>
// <p className="text-gray-600">{role}</p>
// <p className={`text-blue-700${CClas}`}>{department}</p>
// {/* Rendering kondisional (If-Else ala React) */}
// <span className={`inline-block mt-2 px-3 py-1 text-sm font-semibold rounded-full ${
// isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
// }`}>
// {isActive ? 'ACTIVE' : 'NONACTIVE'}
// </span>
// </div>
// );
// }