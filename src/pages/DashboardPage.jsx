import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Eye, MessageSquare, BarChart3, Home,
  CheckCircle, Clock, XCircle, AlertCircle,
  ExternalLink, Loader2,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getSellerListings, withdrawListing } from '../services/listings';
import { getSellerEnquiries } from '../services/contacts';
import { formatPriceFull } from '../data/properties';

// ── Status badge ─────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    active:    { label: 'Active',    cls: 'bg-green-100 text-green-700',  Icon: CheckCircle },
    draft:     { label: 'Draft',     cls: 'bg-amber-100 text-amber-700',  Icon: Clock },
    withdrawn: { label: 'Withdrawn', cls: 'bg-red-100   text-red-700',    Icon: XCircle },
    sold:      { label: 'Sold',      cls: 'bg-blue-100  text-blue-700',   Icon: CheckCircle },
  };
  const { label, cls, Icon } = map[status] ?? map.draft;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cls}`}>
      <Icon size={11} />
      {label}
    </span>
  );
}

// ── Withdraw confirmation modal ───────────────────────────────
function WithdrawModal({ listing, onConfirm, onCancel, isLoading }) {
  return (
    <div
      className="fixed inset-0 z-[90] bg-black/50 flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-2xl max-w-sm w-full p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={24} className="text-red-600" />
        </div>
        <h3 className="text-lg font-bold text-secondary text-center mb-2">Withdraw Listing?</h3>
        <p className="text-sm text-neutral-500 text-center mb-6">
          <strong>{listing.title}</strong> will be hidden from buyers. You can contact support to reactivate it.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 py-2.5 border border-neutral-300 rounded-lg text-sm font-semibold text-secondary hover:bg-neutral-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 py-2.5 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading && <Loader2 size={14} className="animate-spin" />}
            Withdraw
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();

  const [listings, setListings]         = useState([]);
  const [enquiries, setEnquiries]       = useState([]);
  const [isLoading, setIsLoading]       = useState(true);
  const [activeTab, setActiveTab]       = useState('listings');
  const [withdrawTarget, setWithdrawTarget] = useState(null); // listing to withdraw
  const [isWithdrawing, setIsWithdrawing]   = useState(false);

  const displayName = user?.user_metadata?.full_name || user?.email || 'Seller';

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    Promise.all([
      getSellerListings(user.id),
      getSellerEnquiries(),
    ]).then(([l, e]) => {
      if (!cancelled) {
        setListings(l);
        setEnquiries(e);
        setIsLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, [user.id]);

  async function handleWithdraw() {
    if (!withdrawTarget) return;
    setIsWithdrawing(true);
    const { error } = await withdrawListing(withdrawTarget.id);
    setIsWithdrawing(false);
    setWithdrawTarget(null);
    if (!error) {
      setListings((prev) =>
        prev.map((l) => l.id === withdrawTarget.id ? { ...l, status: 'withdrawn' } : l),
      );
    }
  }

  // ── Stats ──────────────────────────────────────────────────
  const activeCount  = listings.filter((l) => l.status === 'active').length;
  const totalViews   = listings.reduce((sum, l) => sum + (l.views ?? 0), 0);
  const totalEnquiries = enquiries.length;

  return (
    <main id="main-content" className="pt-20 bg-accent min-h-screen pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Page header ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <div>
            <h1 className="text-2xl font-bold text-secondary">
              Welcome back, {displayName.split(' ')[0]} 👋
            </h1>
            <p className="text-sm text-neutral-500 mt-1">Manage your listings and track enquiries</p>
          </div>
          <Link
            to="/dashboard/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors shadow-sm"
          >
            <Plus size={18} /> New Listing
          </Link>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Active Listings', value: activeCount,    Icon: Home,         colour: 'text-primary',     bg: 'bg-primary/10' },
            { label: 'Total Views',     value: totalViews,     Icon: Eye,          colour: 'text-blue-600',    bg: 'bg-blue-50' },
            { label: 'Enquiries',       value: totalEnquiries, Icon: MessageSquare,colour: 'text-green-600',   bg: 'bg-green-50' },
          ].map(({ label, value, Icon, colour, bg }) => (
            <div key={label} className="bg-white rounded-xl p-5 border border-neutral-100 shadow-sm">
              <div className={`w-10 h-10 rounded-xl ${bg} ${colour} flex items-center justify-center mb-3`}>
                <Icon size={20} />
              </div>
              <p className="text-2xl font-bold text-secondary">{isLoading ? '—' : value}</p>
              <p className="text-xs text-neutral-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Tabs ── */}
        <div className="flex gap-1 bg-white rounded-xl p-1 border border-neutral-100 shadow-sm mb-6 w-fit">
          {[
            { key: 'listings',  label: 'My Listings',  Icon: Home },
            { key: 'enquiries', label: 'Enquiries',    Icon: MessageSquare },
          ].map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === key
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-neutral-500 hover:text-secondary'
              }`}
            >
              <Icon size={15} /> {label}
              {key === 'enquiries' && totalEnquiries > 0 && (
                <span className={`text-xs rounded-full px-1.5 py-0.5 font-bold ${activeTab === 'enquiries' ? 'bg-white/20' : 'bg-primary/10 text-primary'}`}>
                  {totalEnquiries}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Loading ── */}
        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={28} className="animate-spin text-primary" />
          </div>
        ) : activeTab === 'listings' ? (
          /* ── Listings tab ── */
          listings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm p-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                <Home size={28} />
              </div>
              <h2 className="text-xl font-bold text-secondary mb-2">No listings yet</h2>
              <p className="text-neutral-500 text-sm mb-6 max-w-xs mx-auto">
                Create your first listing to start connecting with buyers.
              </p>
              <Link
                to="/dashboard/create"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors"
              >
                <Plus size={18} /> Create Your First Listing
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white rounded-xl border border-neutral-100 shadow-sm p-4 flex gap-4 items-start"
                >
                  {/* Thumbnail */}
                  <img
                    src={listing.thumbnail}
                    alt={listing.title}
                    className="w-20 h-16 rounded-lg object-cover shrink-0"
                  />

                  {/* Main info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-secondary truncate">{listing.title}</h3>
                      <StatusBadge status={listing.status} />
                    </div>
                    <p className="text-xs text-neutral-500 mb-2">
                      {listing.address.suburb}, {listing.address.state}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500">
                      <span className="font-semibold text-secondary text-sm">{formatPriceFull(listing.price)}</span>
                      <span className="flex items-center gap-1"><Eye size={12} /> {listing.views} views</span>
                      <span className="flex items-center gap-1"><MessageSquare size={12} /> {listing.enquiries} enquiries</span>
                      {listing.listedDate && (
                        <span>Listed {new Date(listing.listedDate).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 shrink-0">
                    {listing.status === 'active' && (
                      <Link
                        to={`/property/${listing.id}`}
                        target="_blank"
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-neutral-200 rounded-lg text-secondary hover:bg-neutral-50 transition-colors"
                      >
                        <ExternalLink size={12} /> View
                      </Link>
                    )}
                    {(listing.status === 'active' || listing.status === 'draft') && (
                      <button
                        onClick={() => setWithdrawTarget(listing)}
                        className="text-xs px-3 py-1.5 border border-red-200 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Withdraw
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          /* ── Enquiries tab ── */
          enquiries.length === 0 ? (
            <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm p-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-4">
                <MessageSquare size={28} />
              </div>
              <h2 className="text-xl font-bold text-secondary mb-2">No enquiries yet</h2>
              <p className="text-neutral-500 text-sm max-w-xs mx-auto">
                Enquiries from interested buyers will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white rounded-xl border border-neutral-100 shadow-sm p-5 flex gap-4 items-start"
                >
                  {/* Buyer avatar */}
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">
                    {(enq.buyer?.full_name ?? '?').charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-secondary">
                      {enq.buyer?.full_name ?? 'Anonymous Buyer'}
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Enquired about{' '}
                      <Link
                        to={`/property/${enq.listing?.id}`}
                        className="text-primary hover:underline font-medium"
                      >
                        {enq.listing?.title ?? 'a listing'}
                      </Link>
                      {enq.listing?.suburb && ` · ${enq.listing.suburb}`}
                    </p>
                  </div>

                  <p className="text-xs text-neutral-400 shrink-0">
                    {new Date(enq.created_at).toLocaleDateString('en-AU', {
                      day: 'numeric', month: 'short', year: 'numeric',
                    })}
                  </p>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {/* Withdraw confirmation modal */}
      {withdrawTarget && (
        <WithdrawModal
          listing={withdrawTarget}
          onConfirm={handleWithdraw}
          onCancel={() => setWithdrawTarget(null)}
          isLoading={isWithdrawing}
        />
      )}
    </main>
  );
}
