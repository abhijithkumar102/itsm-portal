import React, { useState, useEffect } from 'react';
import { useTickets, calculateIncidentPriority } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORY_SUBCATEGORIES } from '../data/initialData';
import {
  ArrowLeft,
  Paperclip,
  Info,
  Star,
  Mail,
  Settings,
  Search,
  Lock,
  UserPlus,
  Trash2,
  CheckCircle,
  Save,
  Clock,
  Sparkles,
  AlertOctagon,
  FileText,
  GitPullRequest,
  HelpCircle,
  Check,
  ChevronRight,
  Shield,
  Plus,
  Layers,
  ShoppingBag,
  CheckSquare,
  Phone,
  User,
  DollarSign,
  Tag
} from 'lucide-react';

export default function TicketForm() {
  const { activeTicket, activeModule, setViewMode, createTicket, updateTicket, resolveTicket, deleteTicket } =
    useTickets();
  const { currentUser } = useAuth();

  const isEditing = !!activeTicket;
  const initialType = activeTicket?.type || activeModule || 'incident';

  // ServiceNow Request Sub-Tab State: 'REQ' | 'RITM' | 'SCTASK'
  const [requestTab, setRequestTab] = useState('REQ');

  // Dynamic Subcategory Map
  const [subMap, setSubMap] = useState(CATEGORY_SUBCATEGORIES);
  const [isCustomSubcategory, setIsCustomSubcategory] = useState(false);
  const [customSubcategoryText, setCustomSubcategoryText] = useState('');

  const [formData, setFormData] = useState({
    number: '',
    type: initialType,
    caller: currentUser?.name || '',
    employeeId: currentUser?.employeeId || '',
    email: currentUser?.email || '',
    opened: new Date().toISOString().replace('T', ' ').substring(0, 19),
    openedBy: currentUser?.name || '',
    location: currentUser?.location || 'Grand Rapids',
    category: 'Hardware',
    subcategory: 'Keyboard (Wired / Wireless)',
    configurationItem: '',
    impact: '1 - High',
    urgency: '1 - High',
    priority: 'Critical',
    priorityCode: '1 - Critical',
    responseTarget: '1 hour',
    contactType: 'Self-Service Portal',
    state: 'Open',
    assignmentGroup: 'IT Service Desk',
    assignedTo: '',
    shortDescription: '',
    detailedDescription: '',
    additionalComments: '',
    workNotes: '',
    changeType: 'Standard',
    approvalStatus: 'Pending',
    plannedStartDate: '',
    plannedEndDate: '',
    businessJustification: '',
    riskLevel: 'Low',
    relatedIncidents: '',
    symptoms: '',
    rootCause: '',
    workaround: '',
    permanentFix: '',

    // ServiceNow Request / RITM / SCTASK Specific Fields
    reqNumber: '',
    ritmNumber: '',
    sctaskNumber: '',
    requestTitle: '',
    requestedItemName: 'Laptop / Hardware Accessories',
    quantity: '1',
    itemPrice: '1200.00',
    itemModel: 'Dell Latitude 5440 / Standard Accessories',
    stage: 'Requested',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
    taskDescription: 'Procure and configure item as per standard service catalog requirement.'
  });

  useEffect(() => {
    if (activeTicket) {
      setFormData({
        ...activeTicket,
        additionalComments: '',
        workNotes: '',
        reqNumber: activeTicket.number || 'REQ0010001',
        ritmNumber: activeTicket.ritmNumber || activeTicket.number?.replace('REQ', 'RITM') || 'RITM0010001',
        sctaskNumber: activeTicket.sctaskNumber || activeTicket.number?.replace('REQ', 'SCTASK') || 'SCTASK0010001'
      });
      const currentList = subMap[activeTicket.category] || [];
      if (activeTicket.subcategory && !currentList.includes(activeTicket.subcategory)) {
        setSubMap((prev) => ({
          ...prev,
          [activeTicket.category]: [...(prev[activeTicket.category] || []), activeTicket.subcategory]
        }));
      }
    } else {
      const type = activeModule || 'incident';
      const defaultCategory = type === 'incident' ? 'Hardware' : type === 'request' ? 'Microsoft 365' : type === 'change' ? 'Server' : 'Network';
      const subList = subMap[defaultCategory] || [];
      const pInfo = calculateIncidentPriority('1 - High', '1 - High');
      const stamp = Date.now().toString().slice(-6);

      setFormData({
        number: '',
        type,
        caller: currentUser?.name || '',
        employeeId: currentUser?.employeeId || '',
        email: currentUser?.email || '',
        opened: new Date().toISOString().replace('T', ' ').substring(0, 19),
        openedBy: currentUser?.name || '',
        location: currentUser?.location || 'Grand Rapids',
        category: defaultCategory,
        subcategory: subList[0] || 'Keyboard (Wired / Wireless)',
        configurationItem: '',
        impact: '1 - High',
        urgency: '1 - High',
        priority: pInfo.priority,
        priorityCode: pInfo.priorityCode,
        responseTarget: pInfo.responseTarget,
        contactType: 'Self-Service Portal',
        state: 'Open',
        assignmentGroup: 'IT Service Desk',
        assignedTo: '',
        shortDescription: '',
        detailedDescription: '',
        additionalComments: '',
        workNotes: '',
        changeType: 'Standard',
        approvalStatus: 'Pending',
        plannedStartDate: '',
        plannedEndDate: '',
        businessJustification: '',
        riskLevel: 'Low',
        relatedIncidents: '',
        symptoms: '',
        rootCause: '',
        workaround: '',
        permanentFix: '',

        reqNumber: `REQ${stamp}`,
        ritmNumber: `RITM${stamp}`,
        sctaskNumber: `SCTASK${stamp}`,
        requestTitle: 'Request for IT Hardware / Laptop',
        requestedItemName: 'Laptop / Hardware Accessories',
        quantity: '1',
        itemPrice: '1200.00',
        itemModel: 'Dell Latitude 5440 / Standard Accessories',
        stage: 'Requested',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
        taskDescription: 'Procure and configure item as per standard catalog requirement.'
      });
      setIsCustomSubcategory(false);
      setCustomSubcategoryText('');
    }
  }, [activeTicket, activeModule, currentUser]);

  const handleCategoryChange = (newCat) => {
    const subList = subMap[newCat] || [];
    setIsCustomSubcategory(false);
    setCustomSubcategoryText('');
    setFormData((prev) => ({
      ...prev,
      category: newCat,
      subcategory: subList[0] || ''
    }));
  };

  const handleAddCustomSubcategory = () => {
    if (!customSubcategoryText.trim()) return;
    const newSub = customSubcategoryText.trim();
    const currentList = subMap[formData.category] || [];

    if (!currentList.includes(newSub)) {
      setSubMap((prev) => ({
        ...prev,
        [formData.category]: [...(prev[formData.category] || []), newSub]
      }));
    }

    setFormData((prev) => ({
      ...prev,
      subcategory: newSub
    }));
    setIsCustomSubcategory(false);
    setCustomSubcategoryText('');
  };

  const handleImpactChange = (newImpact) => {
    const pInfo = calculateIncidentPriority(newImpact, formData.urgency);
    setFormData((prev) => ({
      ...prev,
      impact: newImpact,
      priority: pInfo.priority,
      priorityCode: pInfo.priorityCode,
      responseTarget: pInfo.responseTarget
    }));
  };

  const handleUrgencyChange = (newUrgency) => {
    const pInfo = calculateIncidentPriority(formData.impact, newUrgency);
    setFormData((prev) => ({
      ...prev,
      urgency: newUrgency,
      priority: pInfo.priority,
      priorityCode: pInfo.priorityCode,
      responseTarget: pInfo.responseTarget
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.shortDescription.trim() && !formData.requestTitle.trim()) {
      alert('Please enter a Short Description or Request Title before saving.');
      return;
    }

    if (!formData.shortDescription.trim()) {
      formData.shortDescription = formData.requestTitle;
    }

    if (isEditing) {
      updateTicket(activeTicket.id, formData, currentUser?.name);
      alert(`Record ${activeTicket.number} updated successfully.`);
    } else {
      const created = createTicket(formData, currentUser);
      alert(`Record ${created.number} created successfully!`);
    }
  };

  const handleResolve = () => {
    if (!activeTicket) return;
    resolveTicket(activeTicket.id, currentUser?.name);
    alert(`Ticket ${activeTicket.number} status set to Resolved.`);
  };

  const handleDelete = () => {
    if (!activeTicket) return;
    if (window.confirm(`Are you sure you want to delete record ${activeTicket.number}?`)) {
      deleteTicket(activeTicket.id);
    }
  };

  const currentSubcategories = subMap[formData.category] || [formData.subcategory];

  const typeHeaderTitles = {
    incident: 'Incident Ticket',
    request: 'Service Request',
    change: 'Change Request',
    problem: 'Problem Record'
  };

  const statusSteps = ['Open', 'In Progress', 'On Hold', 'Resolved', 'Closed'];

  return (
    <div className="bg-slate-200 min-h-screen pb-12 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto pt-4 px-2 sm:px-4">
        {/* Header Navigation & Action Bar */}
        <div className="bg-slate-100 border border-slate-300 rounded-t-md px-4 py-2 flex flex-wrap items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setViewMode('list')}
              className="p-1 rounded hover:bg-slate-200 text-slate-700 transition"
              title="Back to List"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <span className="font-bold text-slate-900 text-sm md:text-base">
                {typeHeaderTitles[formData.type]} — {formData.number || formData.reqNumber || 'New Record'}
              </span>
              <span className="ml-2 text-xs font-bold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                {formData.priorityCode}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-3.5 py-1 text-xs rounded shadow-xs flex items-center space-x-1 transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Update Record' : 'Save & Create'}</span>
            </button>

            {isEditing && (
              <>
                <button
                  onClick={handleResolve}
                  disabled={formData.state === 'Resolved' || formData.state === 'Closed'}
                  className={`border font-medium px-3 py-1 text-xs rounded shadow-xs flex items-center space-x-1 ${
                    formData.state === 'Resolved' || formData.state === 'Closed'
                      ? 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700'
                  }`}
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Resolve</span>
                </button>

                <button
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 text-white border border-red-700 font-medium px-3.5 py-1 text-xs rounded shadow-xs flex items-center space-x-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Visual Lifecycle Workflow */}
        <div className="bg-slate-900 text-white px-4 py-3 border-x border-slate-700 text-xs">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {statusSteps.map((step, idx) => {
              const isCurrent = formData.state === step;
              const isPassed = statusSteps.indexOf(formData.state) > idx;

              return (
                <div key={step} className="flex items-center space-x-2">
                  <div
                    className={`flex items-center space-x-1.5 px-3 py-1 rounded-full font-bold transition ${
                      isCurrent
                        ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-400'
                        : isPassed
                        ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {isPassed ? <Check className="w-3.5 h-3.5" /> : null}
                    <span>{step}</span>
                  </div>
                  {idx < statusSteps.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-slate-600 hidden sm:inline" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SPECIAL SERVICENOW 3-STAGE SUB-NAVBAR FOR SERVICE REQUESTS (REQ / RITM / SCTASK) */}
        {formData.type === 'request' && (
          <div className="bg-slate-800 text-white px-4 py-2 border-x border-b border-slate-700 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setRequestTab('REQ')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md font-bold transition ${
                  requestTab === 'REQ'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>1. REQ (Request)</span>
              </button>

              <button
                type="button"
                onClick={() => setRequestTab('RITM')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md font-bold transition ${
                  requestTab === 'RITM'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>2. RITM (Requested Item)</span>
              </button>

              <button
                type="button"
                onClick={() => setRequestTab('SCTASK')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md font-bold transition ${
                  requestTab === 'SCTASK'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>3. SCTASK (Catalog Task)</span>
              </button>
            </div>

            <div className="hidden sm:block text-[11px] text-slate-300 font-mono">
              ServiceNow Fulfillment Structure: REQ ➔ RITM ➔ SCTASK
            </div>
          </div>
        )}

        {/* Form Body */}
        <form
          onSubmit={handleSave}
          autoComplete="off"
          className="bg-white border-x border-b border-slate-300 rounded-b-md p-4 sm:p-6 shadow-sm space-y-6"
        >
          {/* ================= IF SERVICE REQUEST (REQ / RITM / SCTASK TABBED VIEW) ================= */}
          {formData.type === 'request' ? (
            <div>
              {/* ------------ TAB 1: REQ (REQUEST) ------------ */}
              {requestTab === 'REQ' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-3 text-xs">
                    <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mb-2">
                      <h3 className="font-bold text-blue-900 text-sm flex items-center space-x-2">
                        <Layers className="w-4 h-4 text-blue-600" />
                        <span>Request Overview (REQ)</span>
                      </h3>
                      <p className="text-[11px] text-blue-700">Master Service Request header for IT equipment and access provisioning.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Number</label>
                        <input
                          type="text"
                          readOnly
                          value={formData.reqNumber || formData.number || 'REQ0010001'}
                          className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 font-mono font-bold text-slate-800"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">State</label>
                        <select
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 font-bold text-slate-900"
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="On Hold">On Hold</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Opened</label>
                        <input
                          type="text"
                          readOnly
                          value={formData.opened}
                          className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 font-mono text-slate-600"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Assignment group</label>
                        <select
                          value={formData.assignmentGroup}
                          onChange={(e) => setFormData({ ...formData, assignmentGroup: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1"
                        >
                          <option value="IT Service Desk">IT Service Desk</option>
                          <option value="Hardware Fulfillment">Hardware Fulfillment</option>
                          <option value="App Operations">App Operations</option>
                        </select>
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Opened by</label>
                        <input
                          type="text"
                          value={formData.openedBy}
                          onChange={(e) => setFormData({ ...formData, openedBy: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-medium"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Assigned to</label>
                        <input
                          type="text"
                          value={formData.assignedTo}
                          onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                          placeholder="IT Agent Name"
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-medium"
                        />
                      </div>

                      <div className="flex items-center md:col-span-2">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Request Title</label>
                        <input
                          type="text"
                          value={formData.requestTitle || formData.shortDescription}
                          onChange={(e) => setFormData({ ...formData, requestTitle: e.target.value, shortDescription: e.target.value })}
                          placeholder="Request for New Laptop / Accessories"
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-semibold text-slate-900"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Due date</label>
                        <input
                          type="date"
                          value={formData.dueDate}
                          onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 font-mono"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Priority</label>
                        <select
                          value={formData.priorityCode}
                          onChange={(e) => setFormData({ ...formData, priorityCode: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 font-bold"
                        >
                          <option value="1 - Critical">1 - Critical</option>
                          <option value="2 - High">2 - High</option>
                          <option value="3 - Medium">3 - Medium</option>
                          <option value="4 - Low">4 - Low</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="block font-bold text-slate-800 mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={formData.detailedDescription}
                        onChange={(e) => setFormData({ ...formData, detailedDescription: e.target.value })}
                        placeholder="Requesting a new laptop for official work purpose..."
                        className="w-full bg-white border border-slate-300 rounded p-2 text-xs text-slate-900"
                      />
                    </div>
                  </div>

                  {/* SIDE CARD: REQUEST INFORMATION */}
                  <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 text-xs space-y-3 h-fit shadow-2xs">
                    <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-2 flex items-center space-x-1.5">
                      <User className="w-4 h-4 text-blue-600" />
                      <span>Request Information</span>
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <span className="text-slate-400 block font-medium">Requested for</span>
                        <span className="font-bold text-slate-900">{formData.caller || 'Abhijith'}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Employee ID</span>
                        <span className="font-bold text-slate-900 font-mono">{formData.employeeId || 'EMP001'}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Email</span>
                        <span className="text-blue-600 font-medium">{formData.email || 'aabhijithkumarv@gmail.com'}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Phone</span>
                        <span className="text-slate-700 font-medium">+1 (555) 019-2834</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ------------ TAB 2: RITM (REQUESTED ITEM) ------------ */}
              {requestTab === 'RITM' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-3 text-xs">
                    <div className="bg-purple-50 border border-purple-200 p-3 rounded-lg mb-2">
                      <h3 className="font-bold text-purple-900 text-sm flex items-center space-x-2">
                        <ShoppingBag className="w-4 h-4 text-purple-600" />
                        <span>Requested Item Detail (RITM)</span>
                      </h3>
                      <p className="text-[11px] text-purple-700">Catalog Item record linked to Master Request {formData.reqNumber}.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Number</label>
                        <input
                          type="text"
                          readOnly
                          value={formData.ritmNumber || 'RITM0010001'}
                          className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 font-mono font-bold text-purple-900"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Request</label>
                        <input
                          type="text"
                          readOnly
                          value={formData.reqNumber || 'REQ0010001'}
                          className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 font-mono font-bold text-blue-900"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Item</label>
                        <input
                          type="text"
                          value={formData.requestedItemName}
                          onChange={(e) => setFormData({ ...formData, requestedItemName: e.target.value })}
                          placeholder="e.g. Laptop, Keyboard, Monitor"
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-semibold"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Opened by</label>
                        <input
                          type="text"
                          value={formData.openedBy}
                          onChange={(e) => setFormData({ ...formData, openedBy: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Opened</label>
                        <input
                          type="text"
                          readOnly
                          value={formData.opened}
                          className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 font-mono text-slate-600"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Quantity</label>
                        <input
                          type="number"
                          value={formData.quantity}
                          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-bold"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Requested for</label>
                        <input
                          type="text"
                          value={formData.caller}
                          onChange={(e) => setFormData({ ...formData, caller: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-medium"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Price ($)</label>
                        <input
                          type="text"
                          value={formData.itemPrice}
                          onChange={(e) => setFormData({ ...formData, itemPrice: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-bold font-mono"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">State</label>
                        <select
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 font-bold"
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Stage</label>
                        <select
                          value={formData.stage}
                          onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 font-bold text-purple-900"
                        >
                          <option value="Requested">Requested</option>
                          <option value="Fulfillment">Fulfillment</option>
                          <option value="Delivery">Delivery</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* SIDE CARD: ITEM INFORMATION */}
                  <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 text-xs space-y-3 h-fit shadow-2xs">
                    <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-2 flex items-center space-x-1.5">
                      <Tag className="w-4 h-4 text-purple-600" />
                      <span>Item Information</span>
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <span className="text-slate-400 block font-medium">Category</span>
                        <span className="font-bold text-slate-900">{formData.category}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Item</span>
                        <span className="font-bold text-slate-900">{formData.requestedItemName}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Model</span>
                        <span className="text-slate-800 font-medium">{formData.itemModel}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Price</span>
                        <span className="text-emerald-700 font-extrabold font-mono">${formData.itemPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ------------ TAB 3: SCTASK (SERVICE CATALOG TASK) ------------ */}
              {requestTab === 'SCTASK' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-3 text-xs">
                    <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg mb-2">
                      <h3 className="font-bold text-emerald-900 text-sm flex items-center space-x-2">
                        <CheckSquare className="w-4 h-4 text-emerald-600" />
                        <span>Service Catalog Task (SCTASK)</span>
                      </h3>
                      <p className="text-[11px] text-emerald-700">Fulfillment Task for provisioning and configuring requested item.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Number</label>
                        <input
                          type="text"
                          readOnly
                          value={formData.sctaskNumber || 'SCTASK0010001'}
                          className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 font-mono font-bold text-emerald-900"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Requested Item</label>
                        <input
                          type="text"
                          readOnly
                          value={formData.ritmNumber || 'RITM0010001'}
                          className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 font-mono font-bold text-purple-900"
                        />
                      </div>

                      <div className="flex items-center md:col-span-2">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Short description</label>
                        <input
                          type="text"
                          value={formData.shortDescription || 'Procure & Configure Laptop'}
                          onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                          placeholder="Procure Laptop / Configure Equipment"
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-bold text-slate-900"
                        />
                      </div>

                      <div className="flex items-center md:col-span-2">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Description</label>
                        <textarea
                          rows={2}
                          value={formData.taskDescription}
                          onChange={(e) => setFormData({ ...formData, taskDescription: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded p-2 text-xs"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Assignment group</label>
                        <select
                          value={formData.assignmentGroup}
                          onChange={(e) => setFormData({ ...formData, assignmentGroup: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1"
                        >
                          <option value="IT Service Desk">IT Service Desk</option>
                          <option value="Hardware Procurement">Hardware Procurement</option>
                        </select>
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Assigned to</label>
                        <input
                          type="text"
                          value={formData.assignedTo}
                          onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                          placeholder="IT Agent Name"
                          className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 font-medium"
                        />
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">State</label>
                        <select
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 font-bold"
                        >
                          <option value="Open">Open</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </div>

                      <div className="flex items-center">
                        <label className="w-32 font-semibold text-slate-700 text-right pr-2">Due date</label>
                        <input
                          type="date"
                          value={formData.dueDate}
                          onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                          className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SIDE CARD: TASK INFORMATION */}
                  <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 text-xs space-y-3 h-fit shadow-2xs">
                    <h4 className="font-bold text-slate-900 border-b border-slate-200 pb-2 flex items-center space-x-1.5">
                      <CheckSquare className="w-4 h-4 text-emerald-600" />
                      <span>Task Information</span>
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <span className="text-slate-400 block font-medium">Type</span>
                        <span className="font-bold text-slate-900">Service Catalog Task</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Stage</span>
                        <span className="font-bold text-emerald-700">Fulfillment</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Opened</span>
                        <span className="text-slate-800 font-mono">{formData.opened}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Opened by</span>
                        <span className="font-bold text-slate-900">{formData.openedBy || 'Abhijith'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* ================= REGULAR INCIDENT / CHANGE / PROBLEM TICKET FORM ================= */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs">
              {/* LEFT COLUMN */}
              <div className="space-y-3">
                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Ticket Number</label>
                  <input
                    type="text"
                    readOnly
                    value={formData.number || 'Auto-Generated'}
                    className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 text-slate-700 font-mono font-bold"
                  />
                </div>

                {/* Caller / Requester */}
                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Caller / Requester</label>
                  <input
                    type="text"
                    value={formData.caller}
                    onChange={(e) => setFormData({ ...formData, caller: e.target.value })}
                    placeholder="Enter caller name"
                    className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900 focus:border-blue-500 focus:outline-none font-medium"
                  />
                </div>

                {/* Logged in Employee ID */}
                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Employee ID</label>
                  <input
                    type="text"
                    value={formData.employeeId}
                    onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                    placeholder="Enter Employee ID"
                    className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900 font-mono font-bold focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Email Address */}
                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email address"
                    className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-900 font-medium focus:border-blue-500 focus:outline-none"
                  >
                    {Object.keys(subMap).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subcategory */}
                <div className="flex items-start">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3 pt-1">Subcategory *</label>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-2">
                      <select
                        value={isCustomSubcategory ? 'Other / Custom Subcategory' : formData.subcategory}
                        onChange={(e) => {
                          if (e.target.value === 'Other / Custom Subcategory') {
                            setIsCustomSubcategory(true);
                            setCustomSubcategoryText('');
                          } else {
                            setIsCustomSubcategory(false);
                            setFormData({ ...formData, subcategory: e.target.value });
                          }
                        }}
                        className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-900 focus:border-blue-500 focus:outline-none font-medium"
                      >
                        {currentSubcategories.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                        <option value="Other / Custom Subcategory">+ Add / Type Custom Subcategory...</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => setIsCustomSubcategory(!isCustomSubcategory)}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-2 py-1 rounded text-xs font-semibold flex items-center space-x-1"
                      >
                        <Plus className="w-3.5 h-3.5 text-blue-600" />
                        <span>Custom</span>
                      </button>
                    </div>

                    {isCustomSubcategory && (
                      <div className="flex items-center space-x-2 bg-amber-50 p-2 rounded border border-amber-300">
                        <input
                          type="text"
                          autoFocus
                          value={customSubcategoryText}
                          onChange={(e) => {
                            setCustomSubcategoryText(e.target.value);
                            setFormData({ ...formData, subcategory: e.target.value });
                          }}
                          placeholder="Type subcategory name (e.g. Mechanical Keyboard)..."
                          className="flex-1 bg-white border border-amber-400 text-slate-900 font-semibold rounded px-2.5 py-1 text-xs focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddCustomSubcategory}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1 text-xs rounded"
                        >
                          Add
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Configuration Item</label>
                  <input
                    type="text"
                    value={formData.configurationItem}
                    onChange={(e) => setFormData({ ...formData, configurationItem: e.target.value })}
                    placeholder="e.g. Workstation-Win11"
                    className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Impact *</label>
                  <select
                    value={formData.impact}
                    onChange={(e) => handleImpactChange(e.target.value)}
                    className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-900 font-semibold"
                  >
                    <option value="1 - High">1 - High</option>
                    <option value="2 - Medium">2 - Medium</option>
                    <option value="3 - Low">3 - Low</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Urgency *</label>
                  <select
                    value={formData.urgency}
                    onChange={(e) => handleUrgencyChange(e.target.value)}
                    className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-900 font-semibold"
                  >
                    <option value="1 - High">1 - High</option>
                    <option value="2 - Medium">2 - Medium</option>
                    <option value="3 - Low">3 - Low</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Calculated Priority</label>
                  <div className="flex-1 flex items-center space-x-2">
                    <input
                      type="text"
                      readOnly
                      value={formData.priorityCode}
                      className="w-full bg-amber-100 border border-amber-300 rounded px-2.5 py-1 text-slate-900 font-extrabold focus:outline-none"
                    />
                    <span className="text-[10px] font-bold bg-slate-200 text-slate-800 px-2 py-1 rounded whitespace-nowrap">
                      SLA: {formData.responseTarget}
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-3">
                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Opened Date</label>
                  <input
                    type="text"
                    readOnly
                    value={formData.opened}
                    className="flex-1 bg-slate-100 border border-slate-300 rounded px-2.5 py-1 text-slate-600 font-mono"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Opened by</label>
                  <input
                    type="text"
                    value={formData.openedBy}
                    onChange={(e) => setFormData({ ...formData, openedBy: e.target.value })}
                    placeholder="Opened by name"
                    className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Enter location"
                    className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Contact Type</label>
                  <select
                    value={formData.contactType}
                    onChange={(e) => setFormData({ ...formData, contactType: e.target.value })}
                    className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-900"
                  >
                    <option value="Self-Service Portal">Self-Service Portal</option>
                    <option value="Phone">Phone</option>
                    <option value="Email">Email</option>
                    <option value="Monitoring System">Monitoring System</option>
                    <option value="Change Advisory Board">Change Advisory Board</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Ticket Status *</label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-900 font-bold"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="On Hold">On Hold</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Assignment Group</label>
                  <select
                    value={formData.assignmentGroup}
                    onChange={(e) => setFormData({ ...formData, assignmentGroup: e.target.value })}
                    className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-slate-900"
                  >
                    <option value="IT Service Desk">IT Service Desk</option>
                    <option value="Network Engineering">Network Engineering</option>
                    <option value="Database Admin Team">Database Admin Team</option>
                    <option value="Security Operations">Security Operations</option>
                    <option value="App Operations">App Operations</option>
                    <option value="EMSampleGroup">EMSampleGroup</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="w-36 font-semibold text-slate-700 text-right pr-3">Assigned To</label>
                  <input
                    type="text"
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                    placeholder="Enter assignee name"
                    className="flex-1 bg-white border border-slate-300 rounded px-2.5 py-1 text-slate-900"
                  />
                </div>

                {formData.type === 'change' && (
                  <>
                    <div className="flex items-center">
                      <label className="w-36 font-semibold text-amber-800 text-right pr-3">Change Type</label>
                      <select
                        value={formData.changeType}
                        onChange={(e) => setFormData({ ...formData, changeType: e.target.value })}
                        className="flex-1 bg-amber-50 border border-amber-300 rounded px-2 py-1 font-semibold text-slate-900"
                      >
                        <option value="Standard">Standard</option>
                        <option value="Normal">Normal</option>
                        <option value="Emergency">Emergency</option>
                      </select>
                    </div>

                    <div className="flex items-center">
                      <label className="w-36 font-semibold text-amber-800 text-right pr-3">CAB Approval</label>
                      <select
                        value={formData.approvalStatus}
                        onChange={(e) => setFormData({ ...formData, approvalStatus: e.target.value })}
                        className="flex-1 bg-amber-50 border border-amber-300 rounded px-2 py-1 font-semibold text-slate-900"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>
                  </>
                )}

                {formData.type === 'problem' && (
                  <div className="flex items-center">
                    <label className="w-36 font-semibold text-purple-800 text-right pr-3">Related Incidents</label>
                    <input
                      type="text"
                      value={formData.relatedIncidents}
                      onChange={(e) => setFormData({ ...formData, relatedIncidents: e.target.value })}
                      placeholder="INC0000998, INC0001045"
                      className="flex-1 bg-purple-50 border border-purple-300 rounded px-2.5 py-1 font-mono text-slate-900"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {formData.type !== 'request' && (
            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Short Description *</label>
                <input
                  type="text"
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Brief summary of the issue or request..."
                  className="w-full bg-white border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  value={formData.detailedDescription}
                  onChange={(e) => setFormData({ ...formData, detailedDescription: e.target.value })}
                  placeholder="Comprehensive technical details, steps to reproduce, or business justification..."
                  className="w-full bg-white border border-slate-300 rounded p-2.5 text-xs text-slate-900"
                />
              </div>
            </div>
          )}

          <div className="border-t border-slate-200 pt-4 space-y-4">
            <h3 className="text-sm font-bold text-slate-800">Notes & Activity Stream</h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Additional Comments (Customer / Requester Visible)
              </label>
              <textarea
                rows={2}
                value={formData.additionalComments}
                onChange={(e) => setFormData({ ...formData, additionalComments: e.target.value })}
                placeholder="Type update visible to caller/requester..."
                className="w-full bg-white border border-slate-300 rounded p-2 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Work Notes (Internal IT Staff Only)
              </label>
              <textarea
                rows={2}
                value={formData.workNotes}
                onChange={(e) => setFormData({ ...formData, workNotes: e.target.value })}
                placeholder="Internal diagnostic updates, steps taken..."
                className="w-full bg-amber-50/80 border border-amber-300 rounded p-2 text-xs text-slate-900"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded shadow transition flex items-center space-x-1"
              >
                <Save className="w-4 h-4" />
                <span>Save Record & Log Activity</span>
              </button>
            </div>

            {activeTicket?.activityLog && activeTicket.activityLog.length > 0 && (
              <div className="mt-6 border-t border-slate-200 pt-4">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>Activity Stream Timeline</span>
                </h4>

                <div className="space-y-2 bg-slate-100 p-3 rounded border border-slate-200 font-mono text-[11px]">
                  {activeTicket.activityLog.map((log) => (
                    <div key={log.id} className="border-b border-slate-200 pb-2 last:border-0 last:pb-0">
                      <div className="flex items-center space-x-2 text-slate-700 font-bold">
                        <span className="text-blue-700">{log.timestamp}</span>
                        <span>{log.author}</span>
                      </div>
                      <p className="text-slate-800 mt-0.5 font-sans font-medium">
                        {log.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
