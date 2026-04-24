import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ReportPage() {
  const [report, setReport] = useState([]);
  const [allTasks, setAllTasks] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/tasks/report').then(res => setReport(res.data));
    axios.get('http://localhost:5000/tasks').then(res => setAllTasks(res.data));
  }, []);

  const todayCompleted = report.filter(t => t.completed).length;
  const todayPending = report.filter(t => !t.completed).length;
  const totalCompleted = allTasks.filter(t => t.completed).length;
  const totalPending = allTasks.filter(t => !t.completed).length;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Daily Report</h1>
      <p className="text-gray-600 mb-6">Track today's progress and overall task statistics.</p>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-700">{report.length}</div>
          <div className="text-sm text-blue-600">Created Today</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-green-700">{todayCompleted}</div>
          <div className="text-sm text-green-600">Completed Today</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-purple-700">{totalCompleted}</div>
          <div className="text-sm text-purple-600">Total Completed</div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-amber-700">{totalPending}</div>
          <div className="text-sm text-amber-600">Total Pending</div>
        </div>
      </div>

      {/* Today's Tasks */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100">
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-700">Today's Tasks // Raporo y'umunsi</h2>
        </div>
        {report.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No tasks created today.
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {report.map(t => (
              <li key={t._id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${t.completed ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                  <span className={t.completed ? 'line-through text-gray-400' : 'text-gray-800'}>
                    {t.title}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  {t.createdAt ? new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mt-8 bg-white shadow-md rounded-2xl p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Overall Progress</h2>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="bg-blue-600 h-4 rounded-full transition-all duration-500"
            style={{ width: allTasks.length > 0 ? `${(totalCompleted / allTasks.length) * 100}%` : '0%' }}
          ></div>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>{allTasks.length > 0 ? Math.round((totalCompleted / allTasks.length) * 100) : 0}% Complete</span>
          <span>{totalCompleted} of {allTasks.length} tasks</span>
        </div>
      </div>
    </div>
  );
}

