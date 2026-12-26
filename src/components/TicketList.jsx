import React, { useState, useEffect } from 'react';
import { useTickets } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import {
  PlusCircle,
  Search,
  Filter,
  ArrowLeft,
  Clock,
  ChevronRight,
  Shield,
  User,
  AlertOctagon,
  FileText,
  GitPullRequest,
  HelpCircle,
  ArrowUpDown
} from 'lucide-react';

export default function TicketList() {
  const { tickets, activeModule, selectedPriorityFilter, setActiveTicket, setViewMode, navigateToHub, createNewTicketInModule } =
    useTickets();
  const { currentUser } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [moduleFilter, setModuleFilter] = useState(activeModule || 'ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState(selectedPriorityFilter || 'ALL');
  const [sortOrder, setSortOrder] = useState('newest'); // 'newest' or 'oldest'

  useEffect(() => {
    if (activeModule) {
      setModuleFilter(activeModule);
    }
  }, [activeModule]);

  useEffect(() => {
    if (selectedPriorityFilter) {
      setPriorityFilter(selectedPriorityFilter);
    }
  }, [selectedPriorityFilter]);

  // Filter & Search Logic
  const filteredTickets = tickets.filter((t) => {
    // Search matching
    const search = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !search ||
      t.number.toLowerCase().includes(search) ||
      (t.employeeId && t.employeeId.toLowerCase().includes(search)) ||
      t.caller.toLowerCase().includes(search) ||
      t.shortDescription.toLowerCase().includes(search) ||
      t.category.toLowerCase().includes(search) ||
      (t.assignedTo && t.assignedTo.toLowerCase().includes(search));

    // Module type filter
    const matchesModule =
      moduleFilter === 'ALL' || t.type.toLowerCase() === moduleFilter.toLowerCase();

    // Status filter
    const matchesStatus =
      statusFilter === 'ALL' || t.state.toUpperCase() === statusFilter.toUpperCase();

    // Priority filter
    const matchesPriority =
      priorityFilter === 'ALL' ||
      (t.priorityCode && t.priorityCode.toLowerCase().includes(priorityFilter.toLowerCase())) ||
      (t.priority && t.priority.toLowerCase().includes(priorityFilter.toLowerCase()));

    return matchesSearch && matchesModule && matchesStatus && matchesPriority;
  });

  // Sort Tickets
  const sortedTickets = [...filteredTickets].sort((a, b) => {
    const dateA = new Date(a.opened || a.createdDate || 0);
    const dateB = new Date(b.opened || b.createdDate || 0);
    return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
  });

  const getPriorityBadge = (priorityCodeStr) => {
    const p = priorityCodeStr || '';
    if (p.includes('P1') || p.includes('Critical')) {
      return 'bg-red-100 text-red-800 border-red-300 font-bold';
    }
    if (p.includes('P2') || p.includes('High')) {
      return 'bg-orange-100 text-orange-800 border-orange-300 font-bold';
    }
    if (p.includes('P3') || p.includes('Moderate') || p.includes('Medium')) {
      return 'bg-amber-100 text-amber-800 border-amber-300 font-bold';
    }
    return 'bg-slate-100 text-slate-700 border-slate-300';
  };

  const getStateBadge = (state) => {
    if (state === 'Resolved' || state === 'Closed') {
      return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    }
    if (state === 'In Progress' || state === 'Active') {
      return 'bg-blue-100 text-blue-800 border-blue-300';
    }
    if (state === 'On Hold') {
      return 'bg-amber-100 text-amber-800 border-amber-300';
    }
    return 'bg-slate-100 text-slate-700 border-slate-300';
  };

  const handleRowClick = (ticket) => {
    setActiveTicket(ticket);
    setViewMode('form');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <button
            onClick={navigateToHub}
            className="p-2 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-slate-700 transition shadow-xs"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {moduleFilter !== 'ALL' ? `${moduleFilter.toUpperCase()} Ticket Registry` : 'All IT Tickets'}
            </h1>
            <p className="text-xs text-slate-500">
              Showing {sortedTickets.length} records matching search and criteria
            </p>
          </div>
        </div>

        <button
          onClick={() => createNewTicketInModule(moduleFilter === 'ALL' ? 'incident' : moduleFilter)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-lg shadow flex items-center space-x-2 transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Ticket</span>
        </button>
      </div>

      {/* Filter and Search Bar Container */}
      <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 mb-6 space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Global Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by ticket number, Emp ID, caller, description..."
              className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500 font-sans"
            />
          </div>

          {/* Module Selector Pills */}
          <div className="flex items-center space-x-1.5 w-full md:w-auto overflow-x-auto">
            {['ALL', 'incident', 'request', 'change', 'problem'].map((mod) => (
              <button
                key={mod}
                onClick={() => setModuleFilter(mod)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                  moduleFilter === mod
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {mod}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Filter Row (Status, Priority, Sort Order) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center space-x-4 flex-wrap gap-y-2">
            {/* Status Filter */}
            <div className="flex items-center space-x-1.5">
              <span className="font-semibold text-slate-500">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-slate-800 font-medium focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="On Hold">On Hold</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="flex items-center space-x-1.5">
              <span className="font-semibold text-slate-500">Priority:</span>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-slate-800 font-medium focus:outline-none"
              >
                <option value="ALL">All Priorities</option>
                <option value="Critical">P1 - Critical</option>
                <option value="High">P2 - High</option>
                <option value="Medium">P3 - Moderate</option>
                <option value="Low">P4 - Low</option>
              </select>
            </div>
          </div>

          {/* Sort Order Toggle */}
          <button
            onClick={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
            className="flex items-center space-x-1 text-slate-600 font-medium hover:text-slate-900 bg-slate-100 px-3 py-1 rounded"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>Sort: {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}</span>
          </button>
        </div>
      </div>

      {/* Ticket Registry Table */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 overflow-hidden">
        {sortedTickets.length === 0 ? (
          <div className="p-12 text-center">
            <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">No Ticket Records Match</h3>
            <p className="text-xs text-slate-500 mt-1">
              Try adjusting your search keywords or priority/status filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Ticket #</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Short Description</th>
                  <th className="py-3 px-4">Caller / Emp ID</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Assigned To</th>
                  <th className="py-3 px-4">Opened</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {sortedTickets.map((t) => (
                  <tr
                    key={t.id}
                    onClick={() => handleRowClick(t)}
                    className="hover:bg-blue-50/60 cursor-pointer transition"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-blue-600">{t.number}</td>
                    <td className="py-3 px-4 uppercase text-[10px] font-extrabold text-slate-500">
                      {t.type}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] border ${getPriorityBadge(
                          t.priorityCode || t.priority
                        )}`}
                      >
                        {t.priorityCode || t.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStateBadge(
                          t.state
                        )}`}
                      >
                        {t.state}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900 max-w-xs truncate">
                      {t.shortDescription}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      <div className="font-semibold">{t.caller}</div>
                      <div className="text-[10px] font-mono text-slate-400">{t.employeeId || 'EMP001'}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{t.category}</td>
                    <td className="py-3 px-4 text-slate-600">{t.assignedTo || 'Unassigned'}</td>
                    <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                      {t.opened ? t.opened.substring(0, 10) : '2026-08-19'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-400 inline" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
