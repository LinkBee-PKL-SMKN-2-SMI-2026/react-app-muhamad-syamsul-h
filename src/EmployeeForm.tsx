import { useForm, type SubmitHandler } from "react-hook-form";

interface EForminput {
    name: string;
    role: string;
    department: string;
}

export default function EmployeeForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState:{errors},
    } = useForm<EForminput>();

    const onSub: SubmitHandler<EForminput> = (data) => {
        console.log("New Employee Data (biar beda, jadinya pake b inggris, hehe) :", data);
        alert(`Employee ${data.name} Got Added! Check the Console.`);
        reset();
    };

    return (
        <form onSubmit={handleSubmit(onSub)}className="p-6 border rounded-xl shadow-md bg-white max-w-md mt-6">
            <h2 className="text-xl font-bold mb-4">Tambah Pegawai baru</h2>

            {/* inputName */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
                <input {...register("name", {required:"What !? you dont have name !?"})}
                className={`w-full border p-2 rounded ${errors.name ? 'border-red-500':'border-gray-300'}`}
                placeholder="Example : Muhamad Syamsul Halim"/>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* inputRole */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Role</label>
                <input {...register("role", {required: "You Should have Role!"})}
                className="w-full border border-gray-300 p-2 rounded"
                placeholder="Example : FrontEnd Dev"/>
                {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
            </div>

            {/* inputDepartment */}
            <div className="mb-6">
                <label className="block text-sm font-medium mb-1">Department</label>
                <select {...register("department")}
                className="w-full border rounded border-gray-300 p-2 rounded">
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Operations">Operations</option>
                </select>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700">
                Add Data
            </button>
        </form>
    );
}