import React from 'react';
import { useTickets } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import {
  AlertOctagon,
  FileText,
  GitPullRequest,
  HelpCircle,
  PlusCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  UserCheck
} from 'lucide-react';

export default function ModuleHub() {
  const { tickets, openModule, createNewTicketInModule } = useTickets();
  const { currentUser } = useAuth();

  const getModuleStats = (type) => {
    const filtered = tickets.filter((t) => t.type === type);
    const active = filtered.filter((t) => t.state !== 'Resolved' && t.state !== 'Closed');
    const highCrit = filtered.filter((t) => {
      const p = t.priorityCode || t.priority || '';
      return p.includes('Critical') || p.includes('High') || p.includes('1') || p.includes('2');
    });

    return {
      total: filtered.length,
      active: active.length,
      highPriority: highCrit.length
    };
  };

  const modules = [
    {
      id: 'incident',
      title: 'Incident Management',
      code: 'INC',
      description: 'Report and handle unplanned interruptions, outages, hardware/software errors, or system alerts.',
      icon: AlertOctagon,
      color: 'border-red-500 hover:border-red-600',
      iconBg: 'bg-red-100 text-red-600',
      tagColor: 'bg-red-100 text-red-800'
    },
    {
      id: 'request',
      title: 'Service Request Management',
      code: 'REQ',
      description: 'Submit formal requests for IT services, software licenses, access permissions, or new equipment.',
      icon: FileText,
      color: 'border-blue-500 hover:border-blue-600',
      iconBg: 'bg-blue-100 text-blue-600',
      tagColor: 'bg-blue-100 text-blue-800'
    },
    {
      id: 'change',
      title: 'Change Management',
      code: 'CHG',
      description: 'Plan, review, and control changes to IT infrastructure, database clusters, and production releases.',
      icon: GitPullRequest,
      color: 'border-amber-500 hover:border-amber-600',
      iconBg: 'bg-amber-100 text-amber-600',
      tagColor: 'bg-amber-100 text-amber-800'
    },
    {
      id: 'problem',
      title: 'Problem Management',
      code: 'PRB',
      description: 'Investigate underlying root causes of recurring incidents to minimize business impact and prevent reoccurrence.',
      icon: HelpCircle,
      color: 'border-purple-500 hover:border-purple-600',
      iconBg: 'bg-purple-100 text-purple-600',
      tagColor: 'bg-purple-100 text-purple-800'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Enterprise Welcome Banner with Logged-in Employee Number */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8 border border-slate-700">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {/* Employee Number Display for Logged-In User */}
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                <UserCheck className="w-4 h-4 text-amber-400" />
                <span>Employee Number: {currentUser?.employeeId || 'EMP001'}</span>
              </span>
              <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Role: {currentUser?.role === 'employee' ? 'Employee' : 'User'}</span>
              </span>
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                <span>{currentUser?.department || 'Operations'}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              ServiceDesk Portal
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Welcome, <span className="text-white font-bold">{currentUser?.name}</span> (Employee #{currentUser?.employeeId}). Select one of the 4 core ITSM modules below to raise or manage a ticket.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-slate-800/90 p-4 rounded-xl border border-slate-700">
            <Clock className="w-6 h-6 text-blue-400" />
            <div className="text-xs">
              <span className="text-slate-400 block font-medium">Active SLA Tickets</span>
              <span className="text-lg font-bold text-white">
                {tickets.filter((t) => t.state !== 'Resolved' && t.state !== 'Closed').length} Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Module Hub Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Choose Module to Raise a Ticket</h2>
          <p className="text-xs text-slate-500">Select among the 4 core IT Service Management areas below</p>
        </div>
      </div>

      {/* 4 Core ITSM Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {modules.map((mod) => {
          const stats = getModuleStats(mod.id);
          const IconComponent = mod.icon;

          return (
            <div
              key={mod.id}
              className={`bg-white rounded-xl shadow-sm border-2 transition-all duration-200 p-6 hover:shadow-md flex flex-col justify-between ${mod.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-xl font-bold ${mod.iconBg}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{mod.title}</h3>
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${mod.tagColor}`}>
                        Prefix: {mod.code}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                  {mod.description}
                </p>

                {/* Dashboard Metrics (Total, Active, High/Critical) */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-lg border border-slate-200 mb-6">
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Total</span>
                    <p className="text-base font-extrabold text-slate-800">{stats.total}</p>
                  </div>
                  <div className="text-center border-x border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Active</span>
                    <p className="text-base font-extrabold text-blue-600">{stats.active}</p>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-400">High / Critical</span>
                    <p className="text-base font-extrabold text-red-600">{stats.highPriority}</p>
                  </div>
                </div>
              </div>

              {/* Module Action Buttons */}
              <div className="flex items-center space-x-3 pt-2">
                <button
                  onClick={() => openModule(mod.id)}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center space-x-2 transition shadow-xs"
                >
                  <span>View Tickets</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => createNewTicketInModule(mod.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-lg flex items-center space-x-1.5 transition shadow"
                >
                  <PlusCircle className="w-4 h-4 text-white" />
                  <span>Raise Ticket</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Incident Priority Breakdown Banner */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <AlertOctagon className="w-5 h-5 text-red-600" />
              <span>Incident Priority & SLA Response Matrix</span>
            </h3>
            <p className="text-xs text-slate-500">
              Automatic priority calculation based on Impact + Urgency inputs
            </p>
          </div>
          <button
            onClick={() => createNewTicketInModule('incident')}
            className="text-xs font-bold text-white bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg transition flex items-center space-x-1 shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Raise Incident</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div
            onClick={() => openModule('incident', 'Critical')}
            className="p-3 bg-red-50 border border-red-200 rounded-lg hover:border-red-400 cursor-pointer transition"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-red-800">1 - Critical</span>
              <span className="text-[10px] bg-red-200 text-red-900 px-1.5 py-0.5 rounded font-mono font-bold">1h SLA</span>
            </div>
            <p className="text-[11px] text-red-700">Impact: 1 - High + Urgency: 1 - High</p>
          </div>

          <div
            onClick={() => openModule('incident', 'High')}
            className="p-3 bg-orange-50 border border-orange-200 rounded-lg hover:border-orange-400 cursor-pointer transition"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-orange-800">2 - High</span>
              <span className="text-[10px] bg-orange-200 text-orange-900 px-1.5 py-0.5 rounded font-mono font-bold">2h SLA</span>
            </div>
            <p className="text-[11px] text-orange-700">Impact: High/Medium + Urgency: Medium/High</p>
          </div>

          <div
            onClick={() => openModule('incident', 'Medium')}
            className="p-3 bg-amber-50 border border-amber-200 rounded-lg hover:border-amber-400 cursor-pointer transition"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-amber-800">3 - Medium</span>
              <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-mono font-bold">4h SLA</span>
            </div>
            <p className="text-[11px] text-amber-700">Impact: Medium + Urgency: Medium</p>
          </div>

          <div
            onClick={() => openModule('incident', 'Low')}
            className="p-3 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-400 cursor-pointer transition"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-slate-800">4 - Low</span>
              <span className="text-[10px] bg-slate-200 text-slate-900 px-1.5 py-0.5 rounded font-mono font-bold">8h SLA</span>
            </div>
            <p className="text-[11px] text-slate-600">Impact: Low + Urgency: Low</p>
          </div>
        </div>
      </div>
    </div>
  );
}
