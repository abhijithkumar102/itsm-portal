import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USERS, ROLE_DEFINITIONS } from '../data/initialData';

const AuthContext = createContext();

// Password Requirements Helper
export const validatePassword = (pwd) => {
  if (!pwd) return { isValid: false, criteria: {} };

  const criteria = {
    length: pwd.length >= 6 && pwd.length <= 12,
    uppercase: /[A-Z]/.test(pwd),
    lowercase: /[a-z]/.test(pwd),
    number: /[0-9]/.test(pwd),
    special: /[@#$%!*]/.test(pwd)
  };

  const isValid = Object.values(criteria).every(Boolean);

  let score = 0;
  if (criteria.length) score++;
  if (criteria.uppercase) score++;
  if (criteria.lowercase) score++;
  if (criteria.number) score++;
  if (criteria.special) score++;

  let strength = 'Weak';
  if (score >= 5) strength = 'Strong';
  else if (score >= 3) strength = 'Medium';

  return { isValid, criteria, strength, score };
};

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('itsm_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('itsm_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('itsm_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('itsm_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('itsm_current_user');
    }
  }, [currentUser]);

  // Login by Employee ID or Email
  const login = (identifier, password, selectedRole = null) => {
    if (!identifier || !password) {
      return { success: false, message: 'Please enter both Employee ID / Email and Password.' };
    }

    const cleanId = identifier.trim().toLowerCase();
    const found = users.find(
      (u) =>
        (u.employeeId && u.employeeId.toLowerCase() === cleanId) ||
        (u.email && u.email.toLowerCase() === cleanId)
    );

    if (!found) {
      return { success: false, message: 'Invalid Account ID / Email or Password.' };
    }

    if (found.password !== password) {
      return { success: false, message: 'Invalid Account ID / Email or Password.' };
    }

    if (selectedRole && found.role !== selectedRole) {
      const targetRoleDef = ROLE_DEFINITIONS[found.role] || { name: found.role };
      return {
        success: false,
        message: `Account is registered as '${targetRoleDef.name}', not '${ROLE_DEFINITIONS[selectedRole]?.name}'. Please switch role tab.`
      };
    }

    setCurrentUser(found);
    return { success: true, user: found };
  };

  // Register New Account with Role selection
  const register = (registrationData) => {
    const { employeeId, name, email, phone, department, jobRole, password, role = 'user' } = registrationData;

    // Check Duplicate Employee ID or Email
    const existingId = users.find(
      (u) => u.employeeId && u.employeeId.toLowerCase() === employeeId.trim().toLowerCase()
    );
    if (existingId) {
      return { success: false, message: `Account ID '${employeeId}' is already registered!` };
    }

    const existingEmail = users.find(
      (u) => u.email && u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (existingEmail) {
      return { success: false, message: `Email address '${email}' is already registered!` };
    }

    // Password Validation
    const pwdValidation = validatePassword(password);
    if (!pwdValidation.isValid) {
      return {
        success: false,
        message: 'Password does not meet all security requirements. Please check requirements.'
      };
    }

    const newUser = {
      id: employeeId.trim().toUpperCase(),
      employeeId: employeeId.trim().toUpperCase(),
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : '',
      password,
      role: role || 'user',
      department: department || 'General IT Operations',
      jobRole: jobRole || 'Team Specialist',
      location: 'Grand Rapids'
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const forgotPassword = (identifier) => {
    const cleanId = identifier.trim().toLowerCase();
    const found = users.find(
      (u) =>
        (u.employeeId && u.employeeId.toLowerCase() === cleanId) ||
        (u.email && u.email.toLowerCase() === cleanId)
    );

    if (!found) {
      return { success: false, message: 'No account found matching that ID or Email.' };
    }

    return {
      success: true,
      message: `Password recovery link sent to ${found.email}.`
    };
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        roleDefinitions: ROLE_DEFINITIONS,
        login,
        register,
        logout,
        forgotPassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
