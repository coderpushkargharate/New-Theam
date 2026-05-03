'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import { supabase, SessionInquiry } from '@/lib/supabase';
import { ClipboardList, Phone, Calendar, Filter, Search, CircleCheck as CheckCircle, Loader as Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  converted: 'bg-green-100 text-green-700',
  closed: 'bg-slate-100 text-slate-600',
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<SessionInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    const { data } = await supabase
      .from('session_inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    setInquiries(data || []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('session_inquiries').update({ status }).eq('id', id);
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status: status as any } : i));
  };

  const filtered = inquiries.filter(inq => {
    const matchSearch = inq.full_name.toLowerCase().includes(search.toLowerCase()) ||
      inq.phone.includes(search) ||
      (inq.pain_category || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || inq.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="admin" />

      <main className="flex-1 p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Session Inquiries</h1>
            <p className="text-slate-500 text-sm mt-1">Manage and respond to patient inquiries</p>
          </div>

          <div className="flex gap-3 mb-6">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search inquiries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-10 rounded-xl border-slate-200"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-10 w-40 rounded-xl border-slate-200">
                <Filter className="w-3.5 h-3.5 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="converted">Converted</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card className="border-slate-100 shadow-sm">
            <CardContent className="p-0">
              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-6 h-6 animate-spin text-orange-500" />
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-16">
                  <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500">No inquiries found</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filtered.map((inq) => (
                    <div key={inq.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
                      <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center font-bold text-orange-600">
                        {inq.full_name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 text-sm">{inq.full_name}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {inq.phone}
                          </span>
                          {inq.pain_category && (
                            <span className="text-xs text-slate-500">{inq.pain_category}</span>
                          )}
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(inq.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[inq.status]}`}>
                          {inq.status}
                        </span>
                        {inq.status === 'new' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus(inq.id, 'contacted')}
                            className="rounded-xl text-xs border-green-200 text-green-600 hover:bg-green-50 gap-1"
                          >
                            <CheckCircle className="w-3 h-3" /> Mark Contacted
                          </Button>
                        )}
                        {inq.status === 'contacted' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus(inq.id, 'converted')}
                            className="rounded-xl text-xs border-blue-200 text-blue-600 hover:bg-blue-50"
                          >
                            Convert
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
