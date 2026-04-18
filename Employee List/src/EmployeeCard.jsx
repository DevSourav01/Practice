import React from "react";

export default function EmployeeCard({ name, gender, email }) {
  return (
    <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-4 shadow-md">
      <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
      <p className="text-sm text-gray-600">Gender: {gender}</p>
      <p className="text-sm text-gray-600 wrap-break-word">Email: {email}</p>
    </div>
  );
}