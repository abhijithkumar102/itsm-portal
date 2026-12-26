import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_TICKETS } from '../data/initialData';

const TicketContext = createContext();

// Helper to calculate Priority from Impact and Urgency
export const calculateIncidentPriority = (impactVal, urgencyVal) => {
  const imp = (impactVal || '1 - High').replace(/^\d\s*-\s*/, '').trim();
  const urg = (urgencyVal || '1 - High').replace(/^\d\s*-\s*/, '').trim();

  if (imp === 'High' && urg === 'High') {
    return { priority: 'Critical', priorityCode: '1 - Critical', responseTarget: '1 hour' };
  }
  if ((imp === 'High' && urg === 'Medium') || (imp === 'Medium' && urg === 'High')) {
    return { priority: 'High', priorityCode: '2 - High', responseTarget: '2 hours' };
  }
  if (
    (imp === 'High' && urg === 'Low') ||
    (imp === 'Medium' && urg === 'Medium') ||
    (imp === 'Low' && urg === 'High')
  ) {
    return { priority: 'Medium', priorityCode: '3 - Medium', responseTarget: '4 hours' };
  }
  return { priority: 'Low', priorityCode: '4 - Low', responseTarget: '8 hours' };
};

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('itsm_tickets');
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  const [activeModule, setActiveModule] = useState(null); // 'incident', 'request', 'change', 'problem'
  const [activeTicket, setActiveTicket] = useState(null);
  const [viewMode, setViewMode] = useState('hub'); // 'hub', 'list', 'form'
  const [selectedPriorityFilter, setSelectedPriorityFilter] = useState(null);

  useEffect(() => {
    localStorage.setItem('itsm_tickets', JSON.stringify(tickets));
  }, [tickets]);

  // Generate unique Ticket ID e.g., INC0001212
  const generateTicketNumber = (type) => {
    const prefixes = {
      incident: 'INC',
      request: 'REQ',
      change: 'CHG',
      problem: 'PRB'
    };
    const prefix = prefixes[type] || 'INC';
    const randomNum = Math.floor(1000000 + Math.random() * 9000000);
    return `${prefix}${randomNum}`;
  };

  const createTicket = (ticketData, currentUser) => {
    const ticketType = ticketData.type || activeModule || 'incident';
    const ticketNumber = generateTicketNumber(ticketType);

    let priorityInfo = { priority: 'Medium', priorityCode: '3 - Medium', responseTarget: '4 hours' };
    if (ticketType === 'incident') {
      priorityInfo = calculateIncidentPriority(ticketData.impact, ticketData.urgency);
    } else if (ticketData.priority) {
      const p = ticketData.priority;
      if (p.includes('Critical') || p.includes('1')) {
        priorityInfo = { priority: 'Critical', priorityCode: '1 - Critical', responseTarget: '1 hour' };
      } else if (p.includes('High') || p.includes('2')) {
        priorityInfo = { priority: 'High', priorityCode: '2 - High', responseTarget: '2 hours' };
      } else if (p.includes('Medium') || p.includes('3')) {
        priorityInfo = { priority: 'Medium', priorityCode: '3 - Medium', responseTarget: '4 hours' };
      } else {
        priorityInfo = { priority: 'Low', priorityCode: '4 - Low', responseTarget: '8 hours' };
      }
    }

    const newTicket = {
      id: ticketNumber,
      number: ticketNumber,
      type: ticketType,
      caller: ticketData.caller || currentUser?.name || 'System User',
      employeeId: currentUser?.employeeId || 'EMP001',
      email: currentUser?.email || 'employee@enterprise.com',
      opened: new Date().toISOString().replace('T', ' ').substring(0, 19),
      openedBy: currentUser?.name || 'System Administrator',
      location: ticketData.location || currentUser?.location || 'Grand Rapids',
      category: ticketData.category || 'Hardware',
      subcategory: ticketData.subcategory || 'Workstation / PC',
      configurationItem: ticketData.configurationItem || 'Workstation-Win11',
      impact: ticketData.impact || '1 - High',
      urgency: ticketData.urgency || '1 - High',
      priority: priorityInfo.priority,
      priorityCode: priorityInfo.priorityCode,
      responseTarget: priorityInfo.responseTarget,
      contactType: ticketData.contactType || 'Self-Service Portal',
      state: 'Open',
      assignmentGroup: ticketData.assignmentGroup || 'IT Service Desk',
      assignedTo: ticketData.assignedTo || 'Unassigned',
      shortDescription: ticketData.shortDescription || '',
      detailedDescription: ticketData.detailedDescription || '',
      additionalComments: ticketData.additionalComments || '',
      workNotes: ticketData.workNotes || '',
      changeType: ticketData.changeType || 'Standard',
      approvalStatus: ticketData.approvalStatus || 'Pending',
      plannedStartDate: ticketData.plannedStartDate || '',
      plannedEndDate: ticketData.plannedEndDate || '',
      businessJustification: ticketData.businessJustification || '',
      riskLevel: ticketData.riskLevel || 'Low',
      relatedIncidents: ticketData.relatedIncidents || '',
      symptoms: ticketData.symptoms || '',
      rootCause: ticketData.rootCause || '',
      workaround: ticketData.workaround || '',
      permanentFix: ticketData.permanentFix || '',
      activityLog: [
        {
          id: `act_${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
          author: currentUser?.name || 'System Administrator',
          text: `Ticket created with status 'Open' and priority '${priorityInfo.priorityCode}'.`
        }
      ]
    };

    setTickets((prev) => [newTicket, ...prev]);
    setActiveTicket(newTicket);
    setViewMode('form');
    return newTicket;
  };

  const updateTicket = (ticketId, updatedFields, authorName = 'System Administrator') => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          const activityEntries = [];

          if (updatedFields.state && updatedFields.state !== t.state) {
            activityEntries.push(`Status changed from '${t.state}' to '${updatedFields.state}'`);
          }
          if (updatedFields.assignedTo && updatedFields.assignedTo !== t.assignedTo) {
            activityEntries.push(`Assigned to changed to '${updatedFields.assignedTo}'`);
          }
          if (updatedFields.impact && (updatedFields.impact !== t.impact || updatedFields.urgency !== t.urgency)) {
            const pInfo = calculateIncidentPriority(
              updatedFields.impact || t.impact,
              updatedFields.urgency || t.urgency
            );
            activityEntries.push(
              `Impact/Urgency updated -> Priority auto-recalculated to '${pInfo.priorityCode}'`
            );
            updatedFields.priority = pInfo.priority;
            updatedFields.priorityCode = pInfo.priorityCode;
            updatedFields.responseTarget = pInfo.responseTarget;
          }
          if (updatedFields.workNotes && updatedFields.workNotes !== t.workNotes) {
            activityEntries.push(`Work Note: "${updatedFields.workNotes}"`);
          }
          if (updatedFields.additionalComments && updatedFields.additionalComments !== t.additionalComments) {
            activityEntries.push(`Customer Comment: "${updatedFields.additionalComments}"`);
          }

          const newLogEntries = activityEntries.map((msg, i) => ({
            id: `act_${Date.now()}_${i}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            author: authorName,
            text: msg
          }));

          const updated = {
            ...t,
            ...updatedFields,
            updatedDate: new Date().toISOString().replace('T', ' ').substring(0, 19),
            activityLog: [...newLogEntries, ...t.activityLog]
          };

          if (activeTicket && activeTicket.id === ticketId) {
            setActiveTicket(updated);
          }
          return updated;
        }
        return t;
      })
    );
  };

  const resolveTicket = (ticketId, authorName) => {
    updateTicket(ticketId, { state: 'Resolved' }, authorName);
  };

  const deleteTicket = (ticketId) => {
    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    if (activeTicket && activeTicket.id === ticketId) {
      setActiveTicket(null);
      setViewMode('list');
    }
  };

  const openModule = (moduleName, priorityFilter = null) => {
    setActiveModule(moduleName);
    setSelectedPriorityFilter(priorityFilter);
    setActiveTicket(null);
    setViewMode('list');
  };

  const createNewTicketInModule = (moduleName) => {
    setActiveModule(moduleName);
    setActiveTicket(null);
    setViewMode('form');
  };

  const navigateToHub = () => {
    setActiveModule(null);
    setSelectedPriorityFilter(null);
    setActiveTicket(null);
    setViewMode('hub');
  };

  return (
    <TicketContext.Provider
      value={{
        tickets,
        activeModule,
        activeTicket,
        viewMode,
        selectedPriorityFilter,
        openModule,
        createNewTicketInModule,
        navigateToHub,
        setActiveTicket,
        setViewMode,
        createTicket,
        updateTicket,
        resolveTicket,
        deleteTicket
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => useContext(TicketContext);
