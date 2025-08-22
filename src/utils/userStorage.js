const USERS_STORAGE_KEY = 'music-app-users';

export const getRegisteredUsers = () => {
  try {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error getting registered users:', error);
    return [];
  }
};

export const saveRegisteredUsers = (users) => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving registered users:', error);
  }
};

export const registerUser = (userData) => {
  const users = getRegisteredUsers();
  
  const existingUser = users.find(user => user.email === userData.email);
  if (existingUser) {
    throw new Error('User with this email already exists');
  }
  
  const newUser = {
    id: Date.now(),
    name: userData.name,
    email: userData.email,
    password: userData.password,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  saveRegisteredUsers(users);
  
  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email
  };
};

export const authenticateUser = (email, password) => {
  const users = getRegisteredUsers();
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  return {
    id: user.id,
    name: user.name,
    email: user.email
  };
};

export const isUserRegistered = (email) => {
  const users = getRegisteredUsers();
  return users.some(user => user.email === email);
};
