import { useForm } from "react-hook-form";
// import type { Employee } from "./tipes";

export interface Category {
    id: string;
    name: string;
}

export interface Vehicle {
    id: string;
    name: string;
    brand: string | null;
    plateNumber: string;
    transmission: string;
    category: Category;
}

export interface VFormData {
    name: string;
    brand: string;
    plateNumber: string;
    transmission: "MANUAL" | "AUTOMATIC";
    CategoryName: string;
}

interface VehiclePropsForm {
    AddVehicle: (newVehicle: Vehicle) => void;
}

export default function VehicleForm({ AddVehicle }: VehiclePropsForm) {
    const {
        register,
        handleSubmit,
        reset,
        formState:{errors},
    } = useForm<VFormData>();

    const onSub = (data: VFormData) => {
        const newVehicle: Vehicle = {
            id: crypto.randomUUID(),
            name: data.name,
            brand: data.brand,
            plateNumber: data.plateNumber,
            transmission: data.transmission,
            category: {
                id: crypto.randomUUID(),
                name: data.CategoryName,
            },
        };

        AddVehicle(newVehicle);
        console.log("Data Baru:", data);
        alert(`${data.name} berhasil ditambahkan! Cek Console.`);
        reset();
    };

    return (
    <form
      onSubmit={handleSubmit(onSub)}
      className="p-6 border rounded-xl shadow-md bg-white max-w-md mt-6"
    >
      <h2 className="text-xl font-bold mb-4">Add New Vehicle!</h2>

      {/* inputName */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">
          Vehicle Name!
        </label>
        <input
          {...register("name", { required: "What!? Vehicle name is required!" })}
          className={`w-full border p-2 rounded ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Example : Avanza / Civic"
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* inputBrand */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Brand</label>
        <input
          {...register("brand", { required: "You Should have Brand!" })}
          className={`w-full border p-2 rounded ${
            errors.brand ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Example : Toyota / Honda"
        />
        {errors.brand && (
          <p className="text-red-500 text-xs mt-1">{errors.brand.message}</p>
        )}
      </div>

      {/* inputPlateNumber */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Plate Number</label>
        <input
          {...register("plateNumber", { required: "Plate number's too!" })}
          className={`w-full border p-2 rounded ${
            errors.plateNumber ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Example : B 1234 CD"
        />
        {errors.plateNumber && (
          <p className="text-red-500 text-xs mt-1">
            {errors.plateNumber.message}
          </p>
        )}
      </div>

      {/* inputTransmission */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Transmission</label>
        <select
          {...register("transmission", {
            required: "Choose transmission type!",
          })}
          className="w-full border border-gray-300 p-2 rounded"
        >
          <option value="MANUAL">MANUAL</option>
          <option value="AUTOMATIC">AUTOMATIC</option>
        </select>
        {errors.transmission && (
          <p className="text-red-500 text-xs mt-1">
            {errors.transmission.message}
          </p>
        )}
      </div>

      {/* inputCategory */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-1">Category</label>
        <input
          {...register("CategoryName", { required: " >:( Category is required!" })}
          className={`w-full border p-2 rounded ${
            errors.CategoryName ? "border-red-500" : "border-gray-300"
          }`}
          placeholder="Example : SUV / Sedan / MPV"
        />
        {errors.CategoryName && (
          <p className="text-red-500 text-xs mt-1">
            {errors.CategoryName.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700"
      >
        Add Vehicle
      </button>
    </form>
  );
}