import React, { useState } from "react";
import useFetch from "./useFetch";
import EmployeeCard from "./EmployeeCard";

export default function App() {
  const { data, loading, error } = useFetch();
  const [search, setSearch] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const filteredEmployees = data.filter((employee) => {
    const matchesSearch = employee.firstName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesSelected =
      selectedEmployee === "" || employee.firstName === selectedEmployee;

    return matchesSearch && matchesSelected;
  });

  return (
    <div className="border flex justify-center items-center flex-col min-h-screen gap-5 p-5">
      <h1 className="text-2xl font-bold">Employee List</h1>

      <div className="flex w-full justify-center items-center flex-col sm:flex-row gap-4 p-4">
        <input
          type="text"
          placeholder="Enter Employee Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={selectedEmployee}
          onChange={(e) => setSelectedEmployee(e.target.value)}
          className="w-full sm:w-60 px-4 py-2 border border-gray-300 rounded-lg shadow-sm"
        >
          <option value="">Select Employee</option>
          {data.map((employee) => (
            <option key={employee.id} value={employee.firstName}>
              {employee.firstName}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredEmployees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.firstName}
            gender={employee.gender}
            email={employee.email}
          />
        ))}
      </div>
    </div>
  );
}
