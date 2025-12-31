// Local storage utilities for users and employees

export interface LocalUser {
  id: string;
  email: string;
  fullName: string;
  role: 'admin' | 'hr' | 'employee' | 'manager';
  createdAt: string;
}

export interface LocalEmployee {
  id: string;
  employee_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  hire_date: string;
  salary: number;
  status: string;
  created_at: string;
  created_by: string;
}

const USERS_KEY = 'local_users';
const EMPLOYEES_KEY = 'local_employees';
const CURRENT_USER_KEY = 'current_user';

// User management
export const getUsers = (): LocalUser[] => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users from localStorage:', error);
    return [];
  }
};

export const saveUsers = (users: LocalUser[]) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
    throw new Error('Failed to save users');
  }
};

export const getUserByEmail = (email: string): LocalUser | null => {
  const users = getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
};

export const createUser = (email: string, password: string, fullName: string, role: LocalUser['role'] = 'employee'): LocalUser => {
  const users = getUsers();
  const newUser: LocalUser = {
    id: crypto.randomUUID(),
    email: email.toLowerCase(),
    fullName,
    role,
    createdAt: new Date().toISOString(),
  };
  
  // Store password hash (simple implementation - in production, use proper hashing)
  const userData = {
    ...newUser,
    passwordHash: btoa(password), // Simple base64 encoding (not secure, but works for local)
  };
  
  users.push(newUser);
  saveUsers(users);
  
  // Store password separately (in production, use proper password hashing)
  const passwordKey = `user_password_${newUser.id}`;
  localStorage.setItem(passwordKey, btoa(password));
  
  return newUser;
};

export const verifyPassword = (email: string, password: string): boolean => {
  const user = getUserByEmail(email);
  if (!user) return false;
  
  const passwordKey = `user_password_${user.id}`;
  const storedPassword = localStorage.getItem(passwordKey);
  
  if (!storedPassword) return false;
  
  return atob(storedPassword) === password;
};

// Session management
export const setCurrentUser = (user: LocalUser | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

export const getCurrentUser = (): LocalUser | null => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error reading current user from localStorage:', error);
    return null;
  }
};

// Employee management
export const getEmployees = (): LocalEmployee[] => {
  try {
    const employees = localStorage.getItem(EMPLOYEES_KEY);
    return employees ? JSON.parse(employees) : [];
  } catch (error) {
    console.error('Error reading employees from localStorage:', error);
    return [];
  }
};

export const saveEmployees = (employees: LocalEmployee[]) => {
  try {
    localStorage.setItem(EMPLOYEES_KEY, JSON.stringify(employees));
  } catch (error) {
    console.error('Error saving employees to localStorage:', error);
    throw new Error('Failed to save employees');
  }
};

export const addEmployee = (employee: Omit<LocalEmployee, 'id' | 'created_at'>): LocalEmployee => {
  const employees = getEmployees();
  
  // Check for duplicate employee_id
  if (employees.some(e => e.employee_id === employee.employee_id)) {
    throw new Error(`Employee with ID ${employee.employee_id} already exists`);
  }
  
  // Check for duplicate email
  if (employees.some(e => e.email.toLowerCase() === employee.email.toLowerCase())) {
    throw new Error(`Employee with email ${employee.email} already exists`);
  }
  
  const newEmployee: LocalEmployee = {
    ...employee,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  employees.push(newEmployee);
  saveEmployees(employees);
  return newEmployee;
};

export const updateEmployee = (id: string, updates: Partial<LocalEmployee>): LocalEmployee | null => {
  const employees = getEmployees();
  const index = employees.findIndex(e => e.id === id);
  if (index === -1) return null;
  
  // Check for duplicate employee_id (if being updated)
  if (updates.employee_id) {
    const duplicate = employees.find(e => e.id !== id && e.employee_id === updates.employee_id);
    if (duplicate) {
      throw new Error(`Employee with ID ${updates.employee_id} already exists`);
    }
  }
  
  // Check for duplicate email (if being updated)
  if (updates.email) {
    const duplicate = employees.find(e => e.id !== id && e.email.toLowerCase() === updates.email?.toLowerCase());
    if (duplicate) {
      throw new Error(`Employee with email ${updates.email} already exists`);
    }
  }
  
  employees[index] = { ...employees[index], ...updates };
  saveEmployees(employees);
  return employees[index];
};

export const deleteEmployee = (id: string): boolean => {
  const employees = getEmployees();
  const filtered = employees.filter(e => e.id !== id);
  if (filtered.length === employees.length) return false;
  
  saveEmployees(filtered);
  return true;
};

// Initialize with default admin user if no users exist
export const initializeDefaultAdmin = () => {
  const users = getUsers();
  if (users.length === 0) {
    createUser('admin@example.com', 'admin123', 'Admin User', 'admin');
  }
};

