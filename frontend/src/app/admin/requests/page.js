"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/admin/requests').then(res => setRequests(res.data));
  }, []);

  const handleDecision = async (id, status) => {
    await axios.patch(`http://localhost:3000/admin/approve/${id}`, { status });
    // Reload the page or remove the item from the list
    setRequests(requests.filter(req => req.id !== id));
    alert(`User ${status}`);
  };

  return (
    <div className="p-4 md:p-10">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">Pending Admin Requests</h1>
      
      <div className="grid gap-4">
        {requests.map((req) => (
          <div key={req.id} className="p-5 border rounded-xl bg-white flex flex-col md:flex-row justify-between items-start md:items-center shadow-sm gap-4">
            <div>
              <p className="font-bold text-lg text-gray-800">{req.name}</p>
              <p className="text-gray-500">{req.email}</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <button onClick={() => handleDecision(req.id, 'APPROVED')} className="flex-1 md:flex-none bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
                Approve
              </button>
              <button onClick={() => handleDecision(req.id, 'REJECTED')} className="flex-1 md:flex-none bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">
                Reject
              </button>
            </div>
          </div>
        ))}
        
        {requests.length === 0 && (
           <p className="text-gray-500">No pending requests.</p>
        )}
      </div>
    </div>
  );
}