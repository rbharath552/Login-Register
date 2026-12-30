import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [leaveData, setLeaveData] = useState({
    name: "",
    fromDate: "",
    toDate: "",
    reason: "",
  });

  const handleChange = (e) => {
    setLeaveData({
      ...leaveData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(leaveData);

    alert("Leave Applied Successfully!");

    setLeaveData({
      name: "",
      fromDate: "",
      toDate: "",
      reason: "",
    });
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10">
      <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-green-600 mb-6">
          Leave Application
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="font-medium">Employee Name</label>
            <input
              type="text"
              name="name"
              value={leaveData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full mt-2 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="font-medium">From Date</label>
            <input
              type="date"
              name="fromDate"
              value={leaveData.fromDate}
              onChange={handleChange}
              required
              className="w-full mt-2 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="font-medium">To Date</label>
            <input
              type="date"
              name="toDate"
              value={leaveData.toDate}
              onChange={handleChange}
              required
              className="w-full mt-2 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="font-medium">Reason</label>
            <textarea
              name="reason"
              value={leaveData.reason}
              onChange={handleChange}
              rows="4"
              placeholder="Enter reason for leave"
              required
              className="w-full mt-2 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
          >
            Apply Leave
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>

        </form>
      </div>
    </div>
  );
}