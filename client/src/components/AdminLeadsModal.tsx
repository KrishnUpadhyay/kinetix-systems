import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Trash2, Shield, Eye, AlertCircle } from 'lucide-react';
import { kinetixConfig } from '../config/kinetixConfig';

interface InquiryRecord {
  id: number;
  referenceCode: string;
  fullName: string;
  businessName?: string;
  email: string;
  phone?: string;
  service: string;
  budget?: string;
  description: string;
  status: string;
  createdAt: string;
  ipAddress?: string;
}

interface AdminLeadsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLeadsModal: React.FC<AdminLeadsModalProps> = ({ isOpen, onClose }) => {
  const [adminKey, setAdminKey] = useState('kinetix2026');
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(null);

  const fetchLeads = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${kinetixConfig.api.inquiriesEndpoint}?adminKey=${adminKey}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setInquiries(data.inquiries || []);
      } else {
        setError(data.error || 'Authentication failed or server error');
      }
    } catch {
      setError('Unable to connect to backend server. Make sure API server is running on port 5000.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen]);

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`${kinetixConfig.api.inquiriesEndpoint}/${id}/status?adminKey=${adminKey}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        fetchLeads();
        if (selectedInquiry && selectedInquiry.id === id) {
          setSelectedInquiry({ ...selectedInquiry, status });
        }
      }
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this inquiry record?')) return;
    try {
      const res = await fetch(`${kinetixConfig.api.inquiriesEndpoint}/${id}?adminKey=${adminKey}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchLeads();
        if (selectedInquiry && selectedInquiry.id === id) {
          setSelectedInquiry(null);
        }
      }
    } catch (err) {
      console.error('Failed to delete inquiry', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md">
      <div
        className="relative w-full max-w-5xl bg-[#323232] border border-[#DDD0C8]/30 shadow-2xl p-6 sm:p-8 my-8 text-left max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#DDD0C8]/15 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-[#262626] border border-[#DDD0C8]/25 flex items-center justify-center text-[#DDD0C8]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#DDD0C8] font-condensed uppercase flex items-center gap-2">
                Inquiries &amp; Leads Database
                <span className="text-[10px] font-mono px-2 py-0.5 bg-[#DDD0C8]/15 text-[#DDD0C8] border border-[#DDD0C8]/25">
                  SQLite Live Persistence
                </span>
              </h3>
              <p className="text-xs font-mono text-[#A69D97]">
                Real-time review of inquiries submitted via the KINETIX contact engine.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="password"
              placeholder="Admin Key"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              className="px-2.5 py-1 text-xs font-mono bg-[#262626] border border-[#DDD0C8]/20 text-[#DDD0C8] w-28 focus:outline-none focus:border-[#DDD0C8]"
              title="Admin Authentication Key"
            />
            <button
              onClick={fetchLeads}
              disabled={isLoading}
              className="p-2 bg-[#262626] text-[#A69D97] hover:text-[#DDD0C8] transition-colors"
              title="Refresh leads"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#A69D97] hover:text-[#DDD0C8] hover:bg-[#262626] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mt-4 p-3 bg-[#262626] border border-[#DDD0C8]/30 text-[#DDD0C8] text-xs flex items-center space-x-2 font-mono">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Main Table */}
        <div className="mt-4 overflow-y-auto flex-1">
          {inquiries.length === 0 ? (
            <div className="text-center py-16 text-[#A69D97] space-y-3 font-mono">
              <p className="text-sm">No inquiries found in the SQLite database yet.</p>
              <p className="text-xs text-[#A69D97]">
                Submit a project inquiry on Section 07 to view it appear here instantly!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#A69D97] border-collapse">
                <thead>
                  <tr className="border-b border-[#DDD0C8]/15 text-[#DDD0C8] font-mono uppercase bg-[#262626]">
                    <th className="p-3">Ref Code</th>
                    <th className="p-3">Client / Business</th>
                    <th className="p-3">Contact</th>
                    <th className="p-3">Discipline &amp; Budget</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Date</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDD0C8]/10 font-sans">
                  {inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-[#262626]/60 transition-colors">
                      <td className="p-3 font-mono text-[#DDD0C8] font-medium">
                        {inq.referenceCode}
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-[#DDD0C8]">{inq.fullName}</div>
                        {inq.businessName && (
                          <div className="text-[11px] text-[#A69D97] font-mono">{inq.businessName}</div>
                        )}
                      </td>
                      <td className="p-3 font-mono">
                        <div>{inq.email}</div>
                        {inq.phone && (
                          <div className="text-[11px] text-[#A69D97]">{inq.phone}</div>
                        )}
                      </td>
                      <td className="p-3">
                        <div className="text-[#DDD0C8] font-medium">{inq.service}</div>
                        <div className="text-[11px] text-[#A69D97] font-mono">{inq.budget}</div>
                      </td>
                      <td className="p-3">
                        <select
                          value={inq.status}
                          onChange={(e) => handleUpdateStatus(inq.id, e.target.value)}
                          className="bg-[#262626] border border-[#DDD0C8]/20 text-xs text-[#DDD0C8] px-2 py-1 focus:outline-none font-mono"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                      <td className="p-3 font-mono text-[11px] text-[#A69D97]">
                        {inq.createdAt ? inq.createdAt.split('T')[0] : 'Just now'}
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          type="button"
                          onClick={() => setSelectedInquiry(inq)}
                          className="p-1.5 hover:bg-[#262626] text-[#DDD0C8]"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(inq.id)}
                          className="p-1.5 hover:bg-[#262626] text-[#A69D97] hover:text-[#DDD0C8]"
                          title="Delete Lead"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Selected Detail Sub-panel */}
        {selectedInquiry && (
          <div className="mt-4 p-4 bg-[#262626] border border-[#DDD0C8]/25 text-xs space-y-2 shrink-0">
            <div className="flex items-center justify-between font-mono">
              <span className="font-semibold text-[#DDD0C8]">
                SCOPE SPECIFICATION: {selectedInquiry.referenceCode}
              </span>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-[#A69D97] hover:text-[#DDD0C8]"
              >
                Close Spec
              </button>
            </div>
            <p className="text-[#DDD0C8] whitespace-pre-line bg-[#323232] p-3 border border-[#DDD0C8]/15 font-light">
              {selectedInquiry.description}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-[#DDD0C8]/15 flex items-center justify-between text-xs font-mono text-[#A69D97] shrink-0">
          <span>TOTAL LEADS: {inquiries.length}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#262626] text-[#DDD0C8] hover:bg-[#DDD0C8] hover:text-[#323232] transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
