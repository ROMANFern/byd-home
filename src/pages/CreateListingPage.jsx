import { useState, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, Check, Upload, X as XIcon,
  Loader2, Home, MapPin, Image, Package,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { createListing } from '../services/listings';
import { PAYMENTS_ENABLED } from '../lib/flags';
import { formatPriceFull } from '../data/properties';

// ── Constants ─────────────────────────────────────────────────

const PROPERTY_TYPES = ['House', 'Apartment', 'Townhouse', 'Villa', 'Land', 'Rural', 'Commercial', 'Other'];
const AU_STATES      = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'];

const ALL_FEATURES = [
  'Air Conditioning', 'Heating', 'Dishwasher', 'Built-in Wardrobes',
  'Garage', 'Carport', 'Swimming Pool', 'Spa / Hot Tub', 'Garden',
  'Balcony', 'Deck / Patio', 'Outdoor Entertaining', 'Fireplace',
  'Alarm System', 'Intercom', 'Solar Panels', 'Water Tank',
  'Study / Office', 'Ensuite', 'Butler\'s Pantry', 'Laundry',
  'Tennis Court', 'Shed / Workshop', 'NBN Connected',
  'Pet Friendly', 'Wheelchair Accessible', 'Ducted Vacuum', 'Gym',
];

const PACKAGES = [
  {
    id:       'basic',
    name:     'Basic',
    price:    299,
    duration: '30 days',
    features: ['5 photos', 'Basic analytics', 'Email support'],
  },
  {
    id:       'premium',
    name:     'Premium',
    price:    599,
    duration: '60 days',
    features: ['15 photos', 'Featured placement', 'Floor plan', 'Advanced analytics', 'Email & Phone support'],
    popular:  true,
  },
  {
    id:       'professional',
    name:     'Professional',
    price:    999,
    duration: '90 days',
    features: ['Unlimited photos', 'Featured placement', 'Social media boost', 'Professional photography', 'Floor plan', 'Advanced analytics', 'Priority support'],
  },
];

const STEPS = [
  { label: 'Details',  Icon: Home },
  { label: 'Location', Icon: MapPin },
  { label: 'Photos',   Icon: Image },
  { label: 'Package',  Icon: Package },
];

const INITIAL_FORM = {
  // Step 1
  title:        '',
  propertyType: 'House',
  price:        '',
  description:  '',
  // Step 2
  street:       '',
  suburb:       '',
  state:        'NSW',
  postcode:     '',
  bedrooms:     3,
  bathrooms:    2,
  parking:      1,
  landSize:     '',
  buildingSize: '',
  yearBuilt:    '',
  // Step 3
  features:     [],
  photos:       [],   // File objects
  // Step 4
  package:      'premium',
};

const PUBLISH_ERROR_MESSAGES = {
  listing: 'Could not create the listing record. Please check your account and try again.',
  photos: 'The listing photos could not be uploaded. Please check the files and try again.',
  features: 'The property features could not be saved. Please try again.',
  publish: 'The listing was saved but could not be published. Please try again.',
};

// ── Sub-components ────────────────────────────────────────────

function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center gap-0 mb-10">
      {STEPS.map(({ label, Icon }, i) => {
        const step = i + 1;
        const done    = step < currentStep;
        const active  = step === currentStep;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  done   ? 'bg-primary border-primary text-white'
                         : active ? 'border-primary bg-white text-primary'
                         : 'border-neutral-200 bg-white text-neutral-400'
                }`}
              >
                {done ? <Check size={18} /> : <Icon size={18} />}
              </div>
              <span className={`text-xs mt-1.5 font-medium hidden sm:block ${active ? 'text-primary' : done ? 'text-secondary' : 'text-neutral-400'}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-0.5 w-12 sm:w-20 mx-1 sm:mx-2 mb-4 transition-colors ${done ? 'bg-primary' : 'bg-neutral-200'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function FieldError({ msg }) {
  if (!msg) return null;
  return <p className="text-xs text-red-500 mt-1">{msg}</p>;
}

function Stepper({ label, value, min = 0, max, step = 1, onChange }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs text-neutral-500 mb-1.5">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - step))}
          disabled={value <= min}
          className="w-8 h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-secondary hover:bg-neutral-50 disabled:opacity-40 transition-colors font-bold"
        >
          −
        </button>
        <span className="w-10 text-center text-sm font-semibold text-secondary">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + step))}
          disabled={max !== undefined && value >= max}
          className="w-8 h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-secondary hover:bg-neutral-50 disabled:opacity-40 transition-colors font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
}

// ── Validation ────────────────────────────────────────────────

function validateStep(step, form) {
  const errs = {};
  if (step === 1) {
    if (!form.title.trim())                      errs.title       = 'Title is required';
    else if (form.title.trim().length < 10)      errs.title       = 'Title must be at least 10 characters';
    if (!form.price || Number(form.price) <= 0)  errs.price       = 'Enter a valid price';
    if (!form.description.trim())                errs.description = 'Description is required';
    else if (form.description.trim().length < 50) errs.description = 'Description must be at least 50 characters';
  }
  if (step === 2) {
    if (!form.street.trim())  errs.street  = 'Street address is required';
    if (!form.suburb.trim())  errs.suburb  = 'Suburb is required';
    if (!form.postcode.trim()) errs.postcode = 'Postcode is required';
    else if (!/^\d{4}$/.test(form.postcode)) errs.postcode = 'Enter a valid 4-digit postcode';
  }
  if (step === 3) {
    if (form.photos.length === 0) errs.photos = 'Please upload at least one photo';
  }
  return errs;
}

// ── Main component ────────────────────────────────────────────

export default function CreateListingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep]             = useState(1);
  const [form, setForm]             = useState(INITIAL_FORM);
  const [errors, setErrors]         = useState({});
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [isSubmitting, setIsSubmitting]   = useState(false);
  const [submitError, setSubmitError]     = useState('');
  const fileInputRef = useRef(null);

  const setField = useCallback((key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => { const e = { ...prev }; delete e[key]; return e; });
  }, []);

  // ── Photo handling ────────────────────────────────────────

  function handleFileSelect(files) {
    const valid = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (!valid.length) return;

    const newPhotos    = [...form.photos,    ...valid];
    const newPreviews  = [...photoPreviews,  ...valid.map((f) => URL.createObjectURL(f))];
    setForm((prev) => ({ ...prev, photos: newPhotos }));
    setPhotoPreviews(newPreviews);
    setErrors((prev) => { const e = { ...prev }; delete e.photos; return e; });
  }

  function removePhoto(index) {
    URL.revokeObjectURL(photoPreviews[index]);
    setForm((prev) => ({ ...prev, photos: prev.photos.filter((_, i) => i !== index) }));
    setPhotoPreviews((prev) => prev.filter((_, i) => i !== index));
  }

  function handleDrop(e) {
    e.preventDefault();
    handleFileSelect(e.dataTransfer.files);
  }

  // ── Step navigation ───────────────────────────────────────

  function goNext() {
    const errs = validateStep(step, form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goBack() {
    setErrors({});
    setStep((s) => s - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Submit ────────────────────────────────────────────────

  async function handleSubmit() {
    setIsSubmitting(true);
    setSubmitError('');

    const { listingId, error } = await createListing(user.id, form);

    setIsSubmitting(false);

    if (error) {
      setSubmitError(
        PUBLISH_ERROR_MESSAGES[error.stage]
          ?? 'Something went wrong publishing your listing. Please try again.',
      );
      console.error('[CreateListingPage] submit error:', error);
      return;
    }

    // Clean up object URLs
    photoPreviews.forEach(URL.revokeObjectURL);
    navigate(`/property/${listingId}`);
  }

  // ── Input class helper ───────────────────────────────────

  const inputCls = (field) =>
    `w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-neutral-200'
    }`;

  // ── Render ────────────────────────────────────────────────

  return (
    <main id="main-content" className="pt-20 pb-16 bg-accent min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="py-8">
          <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-secondary transition-colors mb-4">
            <ChevronLeft size={16} /> Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-secondary">Create a New Listing</h1>
          <p className="text-sm text-neutral-500 mt-1">Fill in the details below to publish your property.</p>
        </div>

        <StepIndicator currentStep={step} />

        <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm p-6 sm:p-8">

          {/* ── Step 1: Property Details ── */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-secondary">Property Details</h2>

              <div>
                <label className="block text-sm font-medium text-secondary mb-1.5">Listing Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setField('title', e.target.value)}
                  placeholder="e.g. Stunning 4BR Family Home with Pool"
                  className={inputCls('title')}
                />
                <FieldError msg={errors.title} />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-1.5">Property Type *</label>
                <select
                  value={form.propertyType}
                  onChange={(e) => setField('propertyType', e.target.value)}
                  className={inputCls('propertyType')}
                >
                  {PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-1.5">Asking Price (AUD) *</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm font-medium">$</span>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setField('price', e.target.value)}
                    placeholder="750000"
                    min={1}
                    className={`${inputCls('price')} pl-7`}
                  />
                </div>
                {form.price > 0 && (
                  <p className="text-xs text-neutral-400 mt-1">
                    {formatPriceFull(Number(form.price))}
                  </p>
                )}
                <FieldError msg={errors.price} />
              </div>

              <div>
                <label className="block text-sm font-medium text-secondary mb-1.5">Description *</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                  placeholder="Describe the property — location highlights, recent renovations, lifestyle features, what makes it special..."
                  rows={6}
                  className={`${inputCls('description')} resize-none`}
                />
                <div className="flex justify-between mt-1">
                  <FieldError msg={errors.description} />
                  <span className="text-xs text-neutral-400 ml-auto">{form.description.length} chars</span>
                </div>
              </div>
            </div>
          )}

          {/* ── Step 2: Location & Specs ── */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-secondary">Location & Specifications</h2>

              <div>
                <label className="block text-sm font-medium text-secondary mb-1.5">Street Address *</label>
                <input
                  type="text"
                  value={form.street}
                  onChange={(e) => setField('street', e.target.value)}
                  placeholder="e.g. 42 Harbour View Road"
                  className={inputCls('street')}
                />
                <FieldError msg={errors.street} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">Suburb *</label>
                  <input
                    type="text"
                    value={form.suburb}
                    onChange={(e) => setField('suburb', e.target.value)}
                    placeholder="e.g. Bondi"
                    className={inputCls('suburb')}
                  />
                  <FieldError msg={errors.suburb} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">State *</label>
                  <select
                    value={form.state}
                    onChange={(e) => setField('state', e.target.value)}
                    className={inputCls('state')}
                  >
                    {AU_STATES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">Postcode *</label>
                  <input
                    type="text"
                    value={form.postcode}
                    onChange={(e) => setField('postcode', e.target.value)}
                    placeholder="2026"
                    maxLength={4}
                    className={inputCls('postcode')}
                  />
                  <FieldError msg={errors.postcode} />
                </div>
              </div>

              <div className="border-t border-neutral-100 pt-5">
                <h3 className="text-sm font-semibold text-secondary mb-4">Property Specifications</h3>
                <div className="grid grid-cols-3 gap-6">
                  <Stepper label="Bedrooms"  value={form.bedrooms}  min={0} max={10} onChange={(v) => setField('bedrooms', v)} />
                  <Stepper label="Bathrooms" value={form.bathrooms} min={0} max={10} step={0.5} onChange={(v) => setField('bathrooms', v)} />
                  <Stepper label="Parking"   value={form.parking}   min={0} max={10} onChange={(v) => setField('parking', v)} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">Land Size (m²)</label>
                  <input
                    type="number"
                    value={form.landSize}
                    onChange={(e) => setField('landSize', e.target.value)}
                    placeholder="600"
                    min={0}
                    className={inputCls('landSize')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">Building (m²)</label>
                  <input
                    type="number"
                    value={form.buildingSize}
                    onChange={(e) => setField('buildingSize', e.target.value)}
                    placeholder="250"
                    min={0}
                    className={inputCls('buildingSize')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary mb-1.5">Year Built</label>
                  <input
                    type="number"
                    value={form.yearBuilt}
                    onChange={(e) => setField('yearBuilt', e.target.value)}
                    placeholder="2005"
                    min={1800}
                    max={new Date().getFullYear()}
                    className={inputCls('yearBuilt')}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── Step 3: Features & Photos ── */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-secondary">Features & Photos</h2>

              {/* Features */}
              <div>
                <label className="block text-sm font-medium text-secondary mb-3">Features & Amenities</label>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_FEATURES.map((feat) => {
                    const checked = form.features.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => {
                          const next = checked
                            ? form.features.filter((f) => f !== feat)
                            : [...form.features, feat];
                          setField('features', next);
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-all text-left ${
                          checked
                            ? 'bg-primary/10 border-primary/30 text-primary font-medium'
                            : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                        }`}
                      >
                        <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${checked ? 'bg-primary border-primary' : 'border-neutral-300'}`}>
                          {checked && <Check size={10} className="text-white" />}
                        </span>
                        {feat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Photos */}
              <div className="border-t border-neutral-100 pt-5">
                <label className="block text-sm font-medium text-secondary mb-1.5">
                  Photos * <span className="text-neutral-400 font-normal">({form.photos.length} uploaded)</span>
                </label>
                <p className="text-xs text-neutral-400 mb-3">Upload clear, high-quality photos. The first photo will be the cover image.</p>

                {/* Drop zone */}
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors hover:bg-neutral-50 ${
                    errors.photos ? 'border-red-400 bg-red-50' : 'border-neutral-200'
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                >
                  <Upload size={28} className="mx-auto text-neutral-400 mb-2" />
                  <p className="text-sm font-medium text-secondary">Click to browse or drag & drop</p>
                  <p className="text-xs text-neutral-400 mt-1">JPG, PNG, WebP — up to 10 MB each</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileSelect(e.target.files)}
                  />
                </div>
                <FieldError msg={errors.photos} />

                {/* Previews */}
                {photoPreviews.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {photoPreviews.map((src, i) => (
                      <div key={i} className="relative group aspect-[4/3]">
                        <img src={src} alt={`Photo ${i + 1}`} className="w-full h-full object-cover rounded-lg" />
                        {i === 0 && (
                          <span className="absolute top-1.5 left-1.5 bg-primary text-white text-xs px-1.5 py-0.5 rounded font-semibold">Cover</span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removePhoto(i); }}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label="Remove photo"
                        >
                          <XIcon size={12} />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-[4/3] border-2 border-dashed border-neutral-200 rounded-lg flex flex-col items-center justify-center text-neutral-400 hover:border-primary hover:text-primary transition-colors"
                    >
                      <Upload size={20} className="mb-1" />
                      <span className="text-xs">Add more</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Step 4: Package & Publish ── */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-secondary">Choose Your Package</h2>

              {!PAYMENTS_ENABLED && (
                <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-800">
                  <span className="text-lg leading-none mt-0.5">🎉</span>
                  <div>
                    <span className="font-bold">All packages are free during our launch period.</span>
                    {' '}Pick the one that suits your needs — pricing will be introduced with 30 days notice.
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setField('package', pkg.id)}
                    className={`w-full text-left rounded-xl border-2 p-5 transition-all ${
                      form.package === pkg.id
                        ? 'border-primary bg-primary/5'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${form.package === pkg.id ? 'border-primary' : 'border-neutral-300'}`}>
                          {form.package === pkg.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                        </div>
                        <div>
                          <span className="font-bold text-secondary">{pkg.name}</span>
                          {pkg.popular && (
                            <span className="ml-2 px-2 py-0.5 bg-primary text-white text-xs rounded-full font-semibold">Popular</span>
                          )}
                          <p className="text-xs text-neutral-500 mt-0.5">{pkg.duration} listing</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        {PAYMENTS_ENABLED ? (
                          <span className="text-xl font-bold text-secondary">${pkg.price}</span>
                        ) : (
                          <div>
                            <span className="text-xl font-bold text-green-600">Free</span>
                            <p className="text-xs text-neutral-400 line-through">${pkg.price}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <ul className="flex flex-wrap gap-2 pl-8">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-center gap-1 text-xs text-neutral-600">
                          <Check size={11} className="text-success shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>

              {/* Summary */}
              <div className="border-t border-neutral-100 pt-5">
                <h3 className="text-sm font-semibold text-secondary mb-3">Listing Summary</h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <dt className="text-neutral-500 w-28 shrink-0">Title</dt>
                    <dd className="text-secondary font-medium">{form.title || '—'}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-neutral-500 w-28 shrink-0">Type</dt>
                    <dd className="text-secondary">{form.propertyType}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-neutral-500 w-28 shrink-0">Price</dt>
                    <dd className="text-secondary font-semibold">{form.price ? formatPriceFull(Number(form.price)) : '—'}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-neutral-500 w-28 shrink-0">Address</dt>
                    <dd className="text-secondary">{form.suburb ? `${form.suburb}, ${form.state} ${form.postcode}` : '—'}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-neutral-500 w-28 shrink-0">Specs</dt>
                    <dd className="text-secondary">
                      {[
                        form.bedrooms  > 0 ? `${form.bedrooms} bed`  : null,
                        form.bathrooms > 0 ? `${form.bathrooms} bath` : null,
                        form.parking   > 0 ? `${form.parking} car`   : null,
                      ].filter(Boolean).join(' · ') || '—'}
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-neutral-500 w-28 shrink-0">Photos</dt>
                    <dd className="text-secondary">{form.photos.length} uploaded</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-neutral-500 w-28 shrink-0">Features</dt>
                    <dd className="text-secondary">{form.features.length} selected</dd>
                  </div>
                </dl>
              </div>

              {submitError && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  {submitError}
                </p>
              )}
            </div>
          )}

          {/* ── Navigation buttons ── */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-neutral-100">
            {step > 1 && (
              <button
                type="button"
                onClick={goBack}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-5 py-2.5 border border-neutral-300 rounded-xl text-sm font-semibold text-secondary hover:bg-neutral-50 transition-colors disabled:opacity-50"
              >
                <ChevronLeft size={16} /> Back
              </button>
            )}
            <div className="flex-1" />
            {step < STEPS.length ? (
              <button
                type="button"
                onClick={goNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors"
              >
                Continue <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <><Loader2 size={16} className="animate-spin" /> Publishing…</>
                ) : (
                  <><Check size={16} /> Publish Listing</>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Step counter */}
        <p className="text-center text-xs text-neutral-400 mt-4">
          Step {step} of {STEPS.length}
        </p>
      </div>
    </main>
  );
}
