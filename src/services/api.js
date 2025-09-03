// Mock API - No backend connection
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data
const mockUsers = {
  farmuser: {
    id: 1,
    username: 'farmuser',
    email: 'farmuser@example.com',
    first_name: 'Farm',
    last_name: 'User',
    user_type: 'farm_user',
    is_superuser: false,
    phone_number: '+1234567890',
    assigned_farms: [1, 2]
  },
  admin: {
    id: 2,
    username: 'admin',
    email: 'admin@example.com',
    first_name: 'Admin',
    last_name: 'User',
    user_type: 'admin',
    is_superuser: false,
    phone_number: '+1234567891',
    assigned_farms: []
  }
};

const mockFarms = [
  {
    id: 1,
    name: 'Green Valley Farm',
    location: 'California, USA',
    size_in_acres: 25.5,
    crop_type: 'Tomatoes',
    owner: 'John Doe',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 2,
    name: 'Sunrise Acres',
    location: 'Texas, USA',
    size_in_acres: 40.2,
    crop_type: 'Corn',
    owner: 'Jane Smith',
    created_at: '2024-02-01T09:30:00Z'
  }
];

const mockCropStages = [
  {
    id: 1,
    farm: 1,
    crop_name: 'Tomatoes',
    variety: 'Roma',
    current_stage: 'flowering',
    current_stage_display: 'Flowering Stage',
    days_since_planting: 45,
    expected_harvest_date: '2024-12-15'
  },
  {
    id: 2,
    farm: 2,
    crop_name: 'Corn',
    variety: 'Sweet Corn',
    current_stage: 'vegetative',
    current_stage_display: 'Vegetative Stage',
    days_since_planting: 30,
    expected_harvest_date: '2025-01-20'
  }
];

export const authAPI = {
  login: async (credentials) => {
    await delay(500); // Simulate network delay
    const { username, password } = credentials;
    
    if (username === 'farmuser' && password === 'farmuser') {
      return {
        data: {
          access: 'mock-token-farmuser',
          refresh: 'mock-refresh-token',
          user: mockUsers.farmuser
        }
      };
    } else if (username === 'admin' && password === 'admin12345') {
      return {
        data: {
          access: 'mock-token-admin',
          refresh: 'mock-refresh-token',
          user: mockUsers.admin
        }
      };
    } else {
      throw new Error('Invalid credentials');
    }
  },
  
  getProfile: async () => {
    await delay(300);
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    return { data: currentUser };
  },
  
  updateProfile: async (userData) => {
    await delay(400);
    return { data: { ...userData, id: 1 } };
  },
  
  changePassword: async (passwordData) => {
    await delay(400);
    return { data: { message: 'Password changed successfully' } };
  },
  
  createFarmUser: async (userData) => {
    await delay(500);
    const newUser = { id: Date.now(), ...userData, user_type: 'farm_user' };
    return { data: newUser };
  },
  
  getFarmUsers: async () => {
    await delay(300);
    return { data: Object.values(mockUsers).filter(user => user.user_type === 'farm_user') };
  },
  
  getFarmUser: async (id) => {
    await delay(300);
    const user = Object.values(mockUsers).find(u => u.id === parseInt(id));
    return { data: user || {} };
  },
  
  updateFarmUser: async (id, userData) => {
    await delay(400);
    return { data: { id: parseInt(id), ...userData } };
  },
  
  deleteFarmUser: async (id) => {
    await delay(300);
    return { data: { message: 'User deleted successfully' } };
  },
  
  getAllUsers: async () => {
    await delay(300);
    return { data: Object.values(mockUsers) };
  },
  
  getAdmins: async () => {
    await delay(300);
    return { data: Object.values(mockUsers).filter(user => user.user_type === 'admin') };
  },
  
  createAdmin: async (userData) => {
    await delay(500);
    const newAdmin = { id: Date.now(), ...userData, user_type: 'admin' };
    return { data: newAdmin };
  }
};

export const farmAPI = {
  getFarms: async () => {
    await delay(400);
    return { data: mockFarms };
  },
  
  createFarm: async (farmData) => {
    await delay(500);
    const newFarm = { id: Date.now(), ...farmData, created_at: new Date().toISOString() };
    return { data: newFarm };
  },
  
  getFarm: async (id) => {
    await delay(300);
    const farm = mockFarms.find(f => f.id === parseInt(id));
    return { data: farm || {} };
  },
  
  getCropStages: async (params) => {
    await delay(300);
    return { data: mockCropStages };
  },
  
  createCropStage: async (stageData) => {
    await delay(400);
    const newStage = { id: Date.now(), ...stageData };
    return { data: newStage };
  },
  
  updateCropStage: async (stageId, stageData) => {
    await delay(400);
    return { data: { id: parseInt(stageId), ...stageData } };
  },
  
  deleteCropStage: async (stageId) => {
    await delay(300);
    return { data: { message: 'Crop stage deleted successfully' } };
  },
  
  getDailyTasks: async (params) => {
    await delay(300);
    const mockTasks = [
      {
        id: 1,
        farm_name: 'Green Valley Farm',
        task_type: 'watering',
        description: 'Water tomato plants in greenhouse A',
        assigned_date: new Date().toISOString().split('T')[0],
        status: 'pending',
        priority: 'high'
      },
      {
        id: 2,
        farm_name: 'Sunrise Acres',
        task_type: 'fertilizing',
        description: 'Apply nitrogen fertilizer to corn field',
        assigned_date: new Date().toISOString().split('T')[0],
        status: 'completed',
        priority: 'medium'
      }
    ];
    return { data: mockTasks };
  },
  
  submitDailyTask: async (taskData) => {
    await delay(400);
    return { data: { id: Date.now(), ...taskData, status: 'completed' } };
  },
  
  getFertigations: async (params) => {
    await delay(300);
    const mockFertigations = [
      {
        id: 1,
        farm_name: 'Green Valley Farm',
        crop_zone_name: 'Greenhouse A',
        date_time: '2024-03-15T10:30:00Z',
        operator_name: 'John Doe',
        water_volume: '500L',
        nutrients_used: [
          { product_name: 'NPK 20-20-20', quantity: '2', unit: 'kg' }
        ],
        status: 'completed',
        ec_before: '1.2',
        ph_before: '6.5',
        ec_after: '1.8',
        ph_after: '6.3',
        remarks: 'All systems working normally'
      }
    ];
    return { data: mockFertigations };
  },
  
  createFertigation: async (data) => {
    await delay(500);
    return { data: { id: Date.now(), ...data, status: 'completed' } };
  },
  
  getSpraySchedules: async (params) => {
    await delay(300);
    const mockSchedules = [
      {
        id: 1,
        farm_name: 'Green Valley Farm',
        crop_zone: 'Block A - Tomato Section',
        date_time: '2024-03-15T08:00:00Z',
        product_used: 'Copper Fungicide',
        dose_concentration: '2ml/L',
        reason: 'disease',
        phi_log: 7,
        worker_name: 'Mike Johnson',
        status: 'completed',
        weather_conditions: 'Clear, 22°C',
        area_covered: '2.5'
      }
    ];
    return { data: mockSchedules };
  },
  
  createSpraySchedule: async (data) => {
    await delay(500);
    return { data: { id: Date.now(), ...data, status: 'completed' } };
  },
  
  getIssueReports: async (params) => {
    await delay(300);
    const mockIssues = [
      {
        id: 1,
        farm_name: 'Green Valley Farm',
        issue_type: 'pest',
        title: 'Aphid Infestation',
        description: 'Found aphids on tomato plants in greenhouse B',
        severity: 'medium',
        status: 'pending',
        reported_by: 'Farm Worker',
        created_at: '2024-03-15T14:30:00Z'
      }
    ];
    return { data: mockIssues };
  },
  
  createIssueReport: async (data) => {
    await delay(500);
    return { data: { id: Date.now(), ...data, status: 'pending' } };
  },
  
  getNotifications: async (params) => {
    await delay(300);
    const mockNotifications = [
      {
        id: 1,
        title: 'Daily Task Completed',
        message: 'Watering task completed in Green Valley Farm',
        type: 'task',
        is_read: false,
        created_at: new Date().toISOString(),
        user_name: 'John Doe'
      }
    ];
    return { data: mockNotifications };
  },
  
  markNotificationsAsRead: async (data) => {
    await delay(300);
    return { data: { message: 'Notifications marked as read' } };
  },
  
  getWorkerTasks: async (params) => {
    await delay(300);
    const mockWorkerTasks = [];
    return { data: mockWorkerTasks };
  },
  
  // Add other necessary mock endpoints
  updateFarm: async (id, farmData) => {
    await delay(400);
    return { data: { id: parseInt(id), ...farmData } };
  },
  
  deleteFarm: async (id) => {
    await delay(300);
    return { data: { message: 'Farm deleted successfully' } };
  }
};