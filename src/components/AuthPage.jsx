import React, { useState } from 'react';
import { useAuth, validatePassword } from '../context/AuthContext';
import { ROLE_DEFINITIONS } from '../data/initialData';
import {
  Shield,
  User,
  Lock,
  Eye,
  EyeOff,
  Check,
  X,
  UserPlus,
  LogIn,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export default function AuthPage({ onToast }) {
  const { login, register, forgotPassword } = useAuth();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [selectedRole, setSelectedRole] = useState('user'); // 'user' or 'employee'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  // Login inputs - ALWAYS 100% EMPTY ON INITIAL LOAD
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Registration inputs
  const [empId, setEmpId] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Feedback State
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [forgotInput, setForgotInput] = useState('');
  const [forgotResult, setForgotResult] = useState('');

  // Password Validation
  const pwdCheck = validatePassword(regPassword);
  const isConfirmMatching = confirmPassword.length > 0 && confirmPassword === regPassword;
  const isFormValid =
    empId.trim() !== '' &&
    fullName.trim() !== '' &&
    email.trim() !== '' &&
    pwdCheck.isValid &&
    isConfirmMatching;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const res = login(loginIdentifier, loginPassword, selectedRole);
    if (!res.success) {
      setErrorMsg(res.message);
    } else if (onToast) {
      onToast(`Logged in as ${res.user.name} (${ROLE_DEFINITIONS[res.user.role]?.name})`, 'success');
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isFormValid) {
      setErrorMsg('Please satisfy all password criteria and fill in required fields.');
      return;
    }

    const res = register({
      employeeId: empId,
      name: fullName,
      email,
      phone,
      department,
      jobRole,
      password: regPassword,
      role: selectedRole
    });

    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      setSuccessMsg('Account registered successfully! Redirecting...');
      if (onToast) onToast('Account registered successfully!', 'success');
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotResult('');
    const res = forgotPassword(forgotInput);
    if (!res.success) {
      setForgotResult(`Error: ${res.message}`);
    } else {
      setForgotResult(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      {/* Background Graphic elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900/90 p-6 text-center border-b border-slate-700">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white font-bold mb-3 shadow-lg shadow-blue-500/30">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Enterprise ServiceDesk</h1>
          <p className="text-xs text-slate-400 mt-1">
            {isRegisterMode ? 'Create New Account' : 'User & Employee Login Portal'}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-950/70 border border-red-700/80 text-red-200 text-xs rounded-lg flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-emerald-950/70 border border-emerald-700/80 text-emerald-200 text-xs rounded-lg flex items-start space-x-2">
              <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {!isRegisterMode ? (
            /* ================= LOGIN FORM ================= */
            <form onSubmit={handleLoginSubmit} autoComplete="off" className="space-y-4">
              {/* Select Role: User vs Employee */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Select Role
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 font-semibold"
                >
                  <option value="user">👤 User (Standard User)</option>
                  <option value="employee">🧑‍💻 Employee (IT Support Staff)</option>
                </select>
              </div>

              {/* Account / Employee ID or Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  {selectedRole === 'employee' ? 'Employee ID / Email' : 'User ID / Email'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    name="login_id_field"
                    autoComplete="off"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder={selectedRole === 'employee' ? 'Enter Employee ID or Email' : 'Enter User ID or Email'}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(true)}
                    className="text-[11px] text-blue-400 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    name="login_pwd_field"
                    autoComplete="new-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-10 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 bg-slate-900 border-slate-700 rounded text-blue-600 focus:ring-0"
                  />
                  <span className="text-xs text-slate-300">Remember me</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-lg text-sm transition shadow-lg shadow-blue-900/30 flex items-center justify-center space-x-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Log In</span>
              </button>

              <div className="pt-3 border-t border-slate-700 text-center">
                <p className="text-xs text-slate-400">
                  New registration required?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      setIsRegisterMode(true);
                    }}
                    className="text-blue-400 font-semibold hover:underline"
                  >
                    Create New Account
                  </button>
                </p>
              </div>
            </form>
          ) : (
            /* ================= REGISTRATION FORM ================= */
            <form onSubmit={handleRegisterSubmit} autoComplete="off" className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Account Type
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500 font-semibold"
                >
                  <option value="user">👤 User Account</option>
                  <option value="employee">🧑‍💻 Employee Account</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    {selectedRole === 'employee' ? 'Employee Number *' : 'User ID *'}
                  </label>
                  <input
                    type="text"
                    required
                    name="reg_emp_id"
                    autoComplete="off"
                    value={empId}
                    onChange={(e) => setEmpId(e.target.value)}
                    placeholder={selectedRole === 'employee' ? 'e.g. EMP003' : 'e.g. USR102'}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="reg_name"
                    autoComplete="off"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    name="reg_email"
                    autoComplete="off"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@enterprise.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="reg_phone"
                    autoComplete="off"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 012-3456"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    name="reg_dept"
                    autoComplete="off"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Finance & Operations"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Job Title
                  </label>
                  <input
                    type="text"
                    name="reg_job"
                    autoComplete="off"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    placeholder="Analyst"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    name="reg_password"
                    autoComplete="new-password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-3 pr-10 py-1.5 text-xs text-white focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {regPassword.length > 0 && (
                  <div className="mt-2 flex items-center space-x-2">
                    <div className="flex-1 bg-slate-900 h-1.5 rounded-full overflow-hidden flex">
                      <div
                        className={`h-full transition-all duration-300 ${
                          pwdCheck.strength === 'Strong'
                            ? 'w-full bg-emerald-500'
                            : pwdCheck.strength === 'Medium'
                            ? 'w-2/3 bg-amber-500'
                            : 'w-1/3 bg-red-500'
                        }`}
                      ></div>
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        pwdCheck.strength === 'Strong'
                          ? 'text-emerald-400'
                          : pwdCheck.strength === 'Medium'
                          ? 'text-amber-400'
                          : 'text-red-400'
                      }`}
                    >
                      {pwdCheck.strength}
                    </span>
                  </div>
                )}

                {/* Password Requirements Checklist */}
                <div className="mt-2 p-2 bg-slate-900/90 rounded border border-slate-700 text-[11px] grid grid-cols-2 gap-x-2 gap-y-1">
                  <div className="flex items-center space-x-1.5">
                    {pwdCheck.criteria.length ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <X className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    )}
                    <span className={pwdCheck.criteria.length ? 'text-emerald-300' : 'text-slate-400'}>
                      6–12 Characters
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {pwdCheck.criteria.uppercase ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <X className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    )}
                    <span className={pwdCheck.criteria.uppercase ? 'text-emerald-300' : 'text-slate-400'}>
                      1 Uppercase (A-Z)
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {pwdCheck.criteria.lowercase ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <X className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    )}
                    <span className={pwdCheck.criteria.lowercase ? 'text-emerald-300' : 'text-slate-400'}>
                      1 Lowercase (a-z)
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {pwdCheck.criteria.number ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <X className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    )}
                    <span className={pwdCheck.criteria.number ? 'text-emerald-300' : 'text-slate-400'}>
                      1 Number (0-9)
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5 col-span-2">
                    {pwdCheck.criteria.special ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <X className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    )}
                    <span className={pwdCheck.criteria.special ? 'text-emerald-300' : 'text-slate-400'}>
                      1 Special Char (@ # $ % ! *)
                    </span>
                  </div>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Confirm Password *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    name="reg_confirm"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-3 pr-10 py-1.5 text-xs text-white focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-2 text-slate-400 hover:text-white"
                  >
                    {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {confirmPassword.length > 0 && (
                  <p
                    className={`text-[10px] mt-1 font-semibold flex items-center space-x-1 ${
                      isConfirmMatching ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {isConfirmMatching ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Passwords match</span>
                      </>
                    ) : (
                      <>
                        <X className="w-3 h-3" />
                        <span>Passwords do not match</span>
                      </>
                    )}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!isFormValid}
                className={`w-full py-2.5 rounded-lg text-xs font-bold text-white transition shadow-lg flex items-center justify-center space-x-2 mt-2 ${
                  isFormValid
                    ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/30'
                    : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Account</span>
              </button>

              <div className="pt-2 border-t border-slate-700 text-center">
                <p className="text-xs text-slate-400">
                  Already registered?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMsg('');
                      setIsRegisterMode(false);
                    }}
                    className="text-blue-400 font-semibold hover:underline"
                  >
                    Back to Login
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-base font-bold text-white mb-2 flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-blue-400" />
              <span>Password Recovery</span>
            </h3>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              Enter your ID or registered Email address to receive password recovery instructions.
            </p>
            <form onSubmit={handleForgotSubmit} autoComplete="off" className="space-y-3">
              <input
                type="text"
                required
                name="forgot_id"
                autoComplete="off"
                value={forgotInput}
                onChange={(e) => setForgotInput(e.target.value)}
                placeholder="ID or email@enterprise.com"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
              />
              {forgotResult && (
                <div className="p-2 bg-slate-900 border border-slate-700 rounded text-xs text-amber-300 font-medium">
                  {forgotResult}
                </div>
              )}
              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded text-xs transition"
                >
                  Send Recovery Link
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotModal(false);
                    setForgotResult('');
                  }}
                  className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold py-2 px-3 rounded text-xs transition"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
