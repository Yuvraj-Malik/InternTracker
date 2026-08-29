import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import DashboardPage from './pages/DashboardPage';
import ApplicationsPage from './pages/ApplicationsPage';
import AddApplicationPage from './pages/AddApplicationPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';
import ApplicationDetailModal from './components/ApplicationDetailModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import { api } from './services/api';
import { supabase } from './services/supabaseClient';
import { CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import './App.css';

export default function App() {
  const [session, setSession] = useState(null);
  const [activePage, setActivePage] = useState('dashboard'); // 'dashboard' | 'applications' | 'add' | 'profile'
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    shortlisted: 0,
    interview: 0,
    selected: 0,
    rejected: 0,
  });

  // Filter & Search states
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'cards'

  // Modal & Edit states
  const [detailApp, setDetailApp] = useState(null);
  const [editingApp, setEditingApp] = useState(null);
  const [deletingApp, setDeletingApp] = useState(null);

  // Loading & Toast states
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null); // { message, type: 'success'|'error' }

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Listen for Supabase Auth state changes
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        setApplications([]);
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch Data function
  const loadUserData = useCallback(async () => {
    if (!session?.user) return;
    try {
      const [statsData, appsData, profileData] = await Promise.all([
        api.getStats(),
        api.getApplications({ search, status: statusFilter, sortBy, sortOrder }),
        api.getProfile(),
      ]);
      setStats(statsData);
      setApplications(appsData);
      setProfile(profileData);
    } catch (err) {
      console.error('Data load error:', err);
    } finally {
      setLoading(false);
    }
  }, [session, search, statusFilter, sortBy, sortOrder]);

  useEffect(() => {
    let isMounted = true;
    if (session) {
      (async () => {
        try {
          const [statsData, appsData, profileData] = await Promise.all([
            api.getStats(),
            api.getApplications({ search, status: statusFilter, sortBy, sortOrder }),
            api.getProfile(),
          ]);
          if (isMounted) {
            setStats(statsData);
            setApplications(appsData);
            setProfile(profileData);
            setLoading(false);
          }
        } catch (err) {
          if (isMounted) {
            console.error('Data load error:', err);
            setLoading(false);
          }
        }
      })();
    }
    return () => {
      isMounted = false;
    };
  }, [session, search, statusFilter, sortBy, sortOrder]);

  const handleSaveProfile = async (updatedProfile) => {
    try {
      const saved = await api.updateProfile(updatedProfile);
      setProfile(saved);
    } catch (err) {
      console.error(err);
      showToast('Failed to save profile', 'error');
    }
  };

  const handleSignOut = async () => {
    try {
      await api.signOut();
      setSession(null);
      showToast('Signed out', 'success');
    } catch (error) {
      console.error(error);
      showToast('Error signing out', 'error');
    }
  };

  // Handle Add / Edit Application
  const handleFormSubmit = async (formData) => {
    try {
      if (editingApp) {
        // Update existing application
        const updated = await api.updateApplication(editingApp.id, formData);
        showToast(`Application for ${updated.company} updated!`, 'success');
        setEditingApp(null);
      } else {
        // Create new application
        const created = await api.createApplication(formData);
        showToast(`Application for ${created.company} added successfully!`, 'success');
      }

      await loadUserData();
      setActivePage('applications');
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    }
  };

  // Handle Inline Status Change
  const handleStatusChange = async (id, newStatus) => {
    try {
      const updated = await api.updateStatus(id, newStatus);
      showToast(`Status updated to ${newStatus} for ${updated.company}`, 'success');

      // Update detail app if open
      if (detailApp && detailApp.id === id) {
        setDetailApp(updated);
      }

      await loadUserData();
    } catch (err) {
      console.error(err);
      showToast('Failed to update status', 'error');
    }
  };

  // Handle Delete Confirm
  const handleDeleteConfirm = async (id) => {
    try {
      await api.deleteApplication(id);
      showToast('Application deleted', 'success');
      setDeletingApp(null);
      if (detailApp && detailApp.id === id) {
        setDetailApp(null);
      }
      await loadUserData();
    } catch (err) {
      console.error(err);
      showToast('Failed to delete application', 'error');
    }
  };

  // Trigger edit action
  const handleEditTrigger = (app) => {
    setEditingApp(app);
    setActivePage('add');
  };

  if (!session) {
    return <AuthPage onAuthSuccess={(sess) => setSession(sess)} showToast={showToast} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-in slide-in-from-bottom-5 duration-300">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-sm font-semibold ${
              toast.type === 'error'
                ? 'bg-rose-900 text-white border-rose-700'
                : 'bg-slate-900 text-white border-slate-700'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={(page) => {
          if (page === 'add' && activePage !== 'add') {
            setEditingApp(null);
          }
          setActivePage(page);
        }}
        stats={stats}
        profile={profile}
        onSignOut={handleSignOut}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Loading overlay for initial load */}
        {loading && applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mb-3" />
            <p className="text-sm font-medium">Loading portal data...</p>
          </div>
        ) : (
          <>
            {activePage === 'dashboard' && (
              <DashboardPage
                stats={stats}
                applications={applications}
                setActivePage={setActivePage}
                setStatusFilter={setStatusFilter}
                onStatusChange={handleStatusChange}
                onViewDetails={(app) => setDetailApp(app)}
              />
            )}

            {activePage === 'applications' && (
              <ApplicationsPage
                applications={applications}
                search={search}
                setSearch={setSearch}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onStatusChange={handleStatusChange}
                onViewDetails={(app) => setDetailApp(app)}
                onEdit={handleEditTrigger}
                onDelete={(app) => setDeletingApp(app)}
                setActivePage={setActivePage}
              />
            )}

            {activePage === 'profile' && (
              <ProfilePage
                profile={profile}
                onSaveProfile={handleSaveProfile}
                showToast={showToast}
                refreshProfile={loadUserData}
              />
            )}

            {activePage === 'add' && (
              <AddApplicationPage
                editingApp={editingApp}
                onSubmit={handleFormSubmit}
                onCancel={() => {
                  setEditingApp(null);
                  setActivePage('dashboard');
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Detail Modal */}
      {detailApp && (
        <ApplicationDetailModal
          app={detailApp}
          onClose={() => setDetailApp(null)}
          onEdit={handleEditTrigger}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingApp && (
        <DeleteConfirmModal
          app={deletingApp}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingApp(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-slate-200/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-semibold text-slate-700">InternTrack &bull; Full Stack Internship Application Manager</p>
          <p className="text-slate-400 font-medium">Built with React, Tailwind CSS & Supabase</p>
        </div>
      </footer>

    </div>
  );
}
