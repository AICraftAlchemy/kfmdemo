import React, { useState, useEffect } from 'react';
import { farmAPI } from '../services/api';
import Layout from '../components/Layout';
import toast from 'react-hot-toast';

const WorkerTaskManagement = () => {
  const [activeTab, setActiveTab] = useState('tasks');
  const [loading, setLoading] = useState(false);
  
  // Data states
  const [tasks, setTasks] = useState([]);
  
  // Modal states
  const [showWorkerModal, setShowWorkerModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showTaskUpdateModal, setShowTaskUpdateModal] = useState(false);
  
  // Edit states
  const [editingWorker, setEditingWorker] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  
  // Form states
  const [workerForm, setWorkerForm] = useState({
    name: '',
    phone_number: '',
    email: '',
    hire_date: '',
    daily_rate: '',
    skills: '',
    farm: '',
    notes: ''
  });
  
  const [taskForm, setTaskForm] = useState({
    worker_name: '',
    task_type: '',
    custom_task: '',
    assigned_date: new Date().toISOString().split('T')[0]
  });
  
  const [taskUpdateForm, setTaskUpdateForm] = useState({
    status: '',
    remarks: '',
    issue_description: ''
  });
  

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async (filters = {}) => {
    try {
      const response = await farmAPI.getWorkerTasks(filters);
      setTasks(response.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    }
  };


  const handleCreateWorker = async () => {
    try {
      await farmAPI.createWorker(workerForm);
      toast.success('Worker created successfully');
      setShowWorkerModal(false);
      setWorkerForm({
        name: '', phone_number: '', email: '', hire_date: '',
        daily_rate: '', skills: '', farm: '', notes: ''
      });
      fetchTasks();
    } catch (error) {
      toast.error('Failed to create worker');
    }
  };

  const handleCreateTask = async () => {
    try {
      const taskDescription = taskForm.task_type === 'others' ? taskForm.custom_task : taskForm.task_type;
      const taskData = {
        worker_name: taskForm.worker_name,
        task_description: taskDescription,
        assigned_date: taskForm.assigned_date,
        status: 'pending'
      };
      await farmAPI.createWorkerTask(taskData);
      toast.success('Task noted successfully');
      setShowTaskModal(false);
      setTaskForm({
        worker_name: '',
        task_type: '',
        custom_task: '',
        assigned_date: new Date().toISOString().split('T')[0]
      });
      fetchTasks();
    } catch (error) {
      toast.error('Failed to note task');
    }
  };

  const handleUpdateTask = async () => {
    try {
      await farmAPI.updateWorkerTask(editingTask.id, taskUpdateForm);
      toast.success('Task updated successfully');
      setShowTaskUpdateModal(false);
      setEditingTask(null);
      setTaskUpdateForm({
        status: '',
        remarks: '',
        issue_description: ''
      });
      fetchTasks();
    } catch (error) {
      toast.error('Failed to update task');
    }
  };



  const renderWorkers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Workers Management</h2>
        <button 
          onClick={() => setShowWorkerModal(true)}
          className="btn-primary"
        >
          Add New Worker
        </button>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="table-modern">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Farm</th>
                <th>Daily Rate</th>
                <th>Task Completion</th>
                <th>Active Tasks</th>
                <th>Issues</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {[]?.map((worker) => (
                <tr key={worker.id}>
                  <td>
                    <div>
                      <p className="font-medium">{worker.name}</p>
                      <p className="text-sm text-gray-500">{worker.skills}</p>
                    </div>
                  </td>
                  <td>{worker.phone_number}</td>
                  <td>{worker.farm_name}</td>
                  <td>₹{worker.daily_rate}</td>
                  <td>
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${worker.task_completion_rate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{worker.task_completion_rate}%</span>
                    </div>
                  </td>
                  <td>{worker.active_tasks_count}</td>
                  <td>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      worker.unresolved_issues_count > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {worker.unresolved_issues_count}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => {
                        setEditingWorker(worker);
                        setWorkerForm(worker);
                        setShowWorkerModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-800 mr-2"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Add useEffect at component level for tasks
  useEffect(() => {
    if (activeTab === 'tasks') {
      fetchTasks();
    }
  }, [activeTab]);

  const renderTasks = () => {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Worker Tasks</h2>
          <button 
            onClick={() => setShowTaskModal(true)}
            className="btn-primary"
          >
            Note Task
          </button>
        </div>

        {/* Task Filters */}
        <div className="card p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select className="input">
              <option value="">All Workers</option>
            </select>
            <select className="input">
              <option value="">All Status</option>
              <option value="assigned">Assigned</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="overdue">Overdue</option>
            </select>
            <select className="input">
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
            <input type="date" className="input" placeholder="Date" />
          </div>
        </div>

        <div className="card">
          <div className="overflow-x-auto">
            <table className="table-modern">
              <thead>
                <tr>
                  <th>Worker</th>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <p className="font-medium">{task.worker_name}</p>
                    </td>
                    <td>
                      <p className="text-sm text-gray-900">{task.task_description}</p>
                    </td>
                    <td>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        task.status === 'completed' ? 'bg-green-100 text-green-800' :
                        task.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        task.status === 'issue' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td>
                      {new Date(task.assigned_date).toLocaleDateString()}
                    </td>
                    <td>
                      <button 
                        onClick={() => {
                          setEditingTask(task);
                          setTaskUpdateForm({
                            status: task.status || '',
                            remarks: task.remarks || '',
                            issue_description: task.issue_description || ''
                          });
                          setShowTaskUpdateModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };



  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <div className="loading-spinner"></div>
          <p className="ml-4 text-slate-600">Loading worker management...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Worker Task Management</h1>
          <p className="text-gray-600">Assign tasks to workers and track their progress</p>
        </div>

        {/* Content */}
        {renderTasks()}

        {/* Worker Modal */}
        {showWorkerModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h3 className="text-lg font-semibold mb-4">
                {editingWorker ? 'Edit Worker' : 'Add New Worker'}
              </h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Worker Name"
                  className="input w-full"
                  value={workerForm.name}
                  onChange={(e) => setWorkerForm({...workerForm, name: e.target.value})}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="input w-full"
                  value={workerForm.phone_number}
                  onChange={(e) => setWorkerForm({...workerForm, phone_number: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  className="input w-full"
                  value={workerForm.email}
                  onChange={(e) => setWorkerForm({...workerForm, email: e.target.value})}
                />
                <select
                  className="input w-full"
                  value={workerForm.farm}
                  onChange={(e) => setWorkerForm({...workerForm, farm: e.target.value})}
                >
                  <option value="">Select Farm</option>
                </select>
                <input
                  type="date"
                  placeholder="Hire Date"
                  className="input w-full"
                  value={workerForm.hire_date}
                  onChange={(e) => setWorkerForm({...workerForm, hire_date: e.target.value})}
                />
                <input
                  type="number"
                  placeholder="Daily Rate (₹)"
                  className="input w-full"
                  value={workerForm.daily_rate}
                  onChange={(e) => setWorkerForm({...workerForm, daily_rate: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Skills (comma-separated)"
                  className="input w-full"
                  value={workerForm.skills}
                  onChange={(e) => setWorkerForm({...workerForm, skills: e.target.value})}
                />
                <textarea
                  placeholder="Notes"
                  className="input w-full"
                  rows={3}
                  value={workerForm.notes}
                  onChange={(e) => setWorkerForm({...workerForm, notes: e.target.value})}
                />
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowWorkerModal(false);
                    setEditingWorker(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button onClick={handleCreateWorker} className="btn-primary">
                  {editingWorker ? 'Update' : 'Create'} Worker
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Task Assignment Modal */}
        {showTaskModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h3 className="text-lg font-semibold mb-4">Note Worker Task</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Worker Name"
                  className="input w-full"
                  value={taskForm.worker_name}
                  onChange={(e) => setTaskForm({...taskForm, worker_name: e.target.value})}
                />
                
                <select
                  className="input w-full"
                  value={taskForm.task_type}
                  onChange={(e) => setTaskForm({...taskForm, task_type: e.target.value})}
                >
                  <option value="">Select Task</option>
                  <option value="irrigation">Irrigation</option>
                  <option value="spraying">Spraying</option>
                  <option value="weeding">Weeding</option>
                  <option value="pruning">Pruning</option>
                  <option value="harvesting">Harvesting</option>
                  <option value="planting">Planting</option>
                  <option value="fertilization">Fertilization</option>
                  <option value="cleaning">Cleaning</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="monitoring">Field Monitoring</option>
                  <option value="others">Others</option>
                </select>

                {taskForm.task_type === 'others' && (
                  <textarea
                    placeholder="Enter custom task details"
                    className="input w-full"
                    rows={3}
                    value={taskForm.custom_task}
                    onChange={(e) => setTaskForm({...taskForm, custom_task: e.target.value})}
                  />
                )}

                <input
                  type="date"
                  className="input w-full"
                  value={taskForm.assigned_date}
                  onChange={(e) => setTaskForm({...taskForm, assigned_date: e.target.value})}
                />
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowTaskModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button onClick={handleCreateTask} className="btn-primary">
                  Note Task
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Task Update Modal */}
        {showTaskUpdateModal && editingTask && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full mx-auto transform animate-scaleIn">
              
              {/* Modal Content */}
              <div className="p-6 space-y-5">
                
                {/* Header */}
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">✏️</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">Update Task</h3>
                  <div className="space-y-1">
                    <p className="text-base font-semibold text-gray-700">
                      {editingTask.worker_name || 'Worker'}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed px-2">
                      {editingTask.task_description}
                    </p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  
                  {/* Status Field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide">
                      Status
                    </label>
                    <select
                      className="w-full px-3 py-2.5 bg-gray-50 border-0 rounded-full text-sm text-gray-800 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all duration-200"
                      value={taskUpdateForm.status}
                      onChange={(e) => setTaskUpdateForm({...taskUpdateForm, status: e.target.value})}
                    >
                      <option value="">Choose status...</option>
                      <option value="completed">✅ Completed</option>
                      <option value="pending">⏳ Pending</option>
                      <option value="issue">⚠️ Issue</option>
                    </select>
                  </div>

                  {/* Issue Description - Conditional */}
                  {taskUpdateForm.status === 'issue' && (
                    <div className="space-y-1.5 animate-slideDown">
                      <label className="block text-xs font-medium text-red-600 uppercase tracking-wide">
                        Issue Details
                      </label>
                      <textarea
                        placeholder="What went wrong? 🤔"
                        className="w-full px-3 py-2.5 bg-red-50 border-0 rounded-2xl text-sm text-gray-800 placeholder-red-400 focus:ring-2 focus:ring-red-200 focus:bg-white transition-all duration-200 resize-none"
                        rows={3}
                        value={taskUpdateForm.issue_description}
                        onChange={(e) => setTaskUpdateForm({...taskUpdateForm, issue_description: e.target.value})}
                      />
                    </div>
                  )}

                  {/* Remarks Field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-gray-600 uppercase tracking-wide">
                      Remarks
                    </label>
                    <textarea
                      placeholder="Any additional notes? 💭"
                      className="w-full px-3 py-2.5 bg-gray-50 border-0 rounded-2xl text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all duration-200 resize-none"
                      rows={2}
                      value={taskUpdateForm.remarks}
                      onChange={(e) => setTaskUpdateForm({...taskUpdateForm, remarks: e.target.value})}
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2 pt-2">
                  <button 
                    onClick={handleUpdateTask} 
                    className="w-full px-4 py-3 bg-gradient-to-r from-green-400 to-emerald-400 text-white font-medium rounded-full hover:from-green-500 hover:to-emerald-500 focus:outline-none focus:ring-2 focus:ring-green-300 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl text-sm animate-bounce-gentle"
                  >
                    Update Task ✨
                  </button>
                  <button
                    onClick={() => {
                      setShowTaskUpdateModal(false);
                      setEditingTask(null);
                    }}
                    className="w-full px-4 py-2.5 bg-gray-100 text-gray-600 font-medium rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all duration-200 text-sm"
                  >
                    Cancel
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
};

export default WorkerTaskManagement;