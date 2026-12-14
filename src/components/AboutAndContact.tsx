import React, { useState } from 'react';
import { 
  Sprout, 
  Send, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Globe, 
  ShieldCheck, 
  Sparkles,
  Users,
  Compass,
  Star
} from 'lucide-react';

export const AboutAndContact: React.FC = () => {
  // Contact Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'General Inquiry',
    message: '',
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submissionMsg, setSubmissionMsg] = useState('');

  // Farmer Feedback Rating State
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // FAQ Accordion state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does AgriVision calculate crop recommendations?',
      a: 'AgriVision uses a weighted multi-factor agronomic algorithm based on Food and Agriculture Organization (FAO) crop ecological envelopes. It scores soil texture affinity (25%), soil pH buffer curve (20%), N-P-K nutrient sufficiency (20%), temperature threshold (15%), and moisture availability (20%) to rank top-producing crops.',
    },
    {
      q: 'Is the weather data updated in real-time?',
      a: 'Yes. AgriVision is integrated directly with the Open-Meteo meteorological API, providing hourly and 7-day live satellite forecasts, precipitation probabilities, and wind velocities for any village or coordinate worldwide.',
    },
    {
      q: 'Can AgriBot provide advice for organic and biological farming?',
      a: 'Absolutely. AgriBot’s knowledge base prioritizes Integrated Pest Management (IPM), bio-fertilizers (such as Rhizobium, Azotobacter, and PSB), vermicomposting, and botanical extracts like neem seed kernel extract (NSKE) before recommending calibrated chemical interventions.',
    },
    {
      q: 'Are photographic crop disease diagnoses guaranteed?',
      a: 'No diagnostic tool based solely on photography can guarantee 100% certainty due to overlapping abiotic stresses (e.g., potassium deficiency mimicking blight). AgriVision provides probabilistic guidance and strongly advises confirmation with certified local agricultural extension officers.',
    },
    {
      q: 'Can Farmer Producer Organisations (FPOs) integrate their members into AgriVision?',
      a: 'Yes. Our B2B enterprise architecture supports group management, bulk advisory messaging, collective input ordering, and regional cluster monitoring.',
    },
  ];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Submission failed');
      const data = await res.json();
      setFormStatus('success');
      setSubmissionMsg(data.message || 'Thank you! Your message has been received.');
      setFormData({ name: '', email: '', phone: '', category: 'General Inquiry', message: '' });
    } catch (err) {
      setFormStatus('error');
      setSubmissionMsg('Failed to deliver message. Please try again.');
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* About Us Hero Section */}
      <div className="bg-gradient-to-r from-[#082819] via-[#0d3b24] to-[#082819] rounded-3xl p-8 sm:p-12 text-white border border-emerald-800 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-400/30">
            <Compass className="w-3.5 h-3.5" />
            <span>Our Foundation & Story</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About AgriVision
          </h1>

          <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed font-light">
            AgriVision was founded with a singular conviction: agricultural decisions should be guided by timely scientific insight, not guesswork. By placing precision agronomic intelligence, hyper-local meteorological forecasts, and AI assistance directly into growers' hands, we empower farmers to increase yields, cut preventable losses, and nurture fertile living soils.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-emerald-800/80 text-xs">
            <div className="p-4 rounded-xl bg-black/25 border border-emerald-700/50 space-y-1">
              <span className="font-bold text-emerald-300 uppercase tracking-wider block">Our Mission</span>
              <p className="text-emerald-100/80">
                To make intelligent, actionable, and scientific farming information accessible, understandable, and useful to every farmer worldwide.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/25 border border-emerald-700/50 space-y-1">
              <span className="font-bold text-amber-300 uppercase tracking-wider block">Our Vision</span>
              <p className="text-emerald-100/80">
                To build a smarter, climate-resilient, and sustainable agricultural future where technology bridges tradition with precision ecology.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why AgriVision Was Created & Problems Farmers Face */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">The Context</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
            Why Technology Must Transform Farming
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
            Agriculture sustains life on Earth, yet smallholder and commercial farmers continually face escalating challenges:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="font-bold text-gray-900 text-sm">Fragmented Technical Advice</h3>
            <p className="text-gray-600 leading-relaxed">
              Traditional agricultural advisory is scattered across disjointed channels: local retail fertilizer dealers who may push high-margin chemicals, delayed soil testing results, and generic regional TV weather alerts.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="font-bold text-gray-900 text-sm">Escalating Input Costs & Runoff</h3>
            <p className="text-gray-600 leading-relaxed">
              Over-application of chemical nitrogen acidifies soils and pollutes groundwater while failing to produce yield gains. AgriVision introduces precision NPK balancing and organic replenishment.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="font-bold text-gray-900 text-sm">Climate Extremes & Shifted Seasons</h3>
            <p className="text-gray-600 leading-relaxed">
              Unseasonal downpours, dry spells, and heat stress during critical flowering stages can decimate harvests. Hyper-local satellite radar and smart sowing windows provide predictive defense.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions (Accordion) */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm space-y-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">FAQ & Clarifications</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Answers to common questions regarding data precision, AI advisory, and agronomy methodology.
          </p>
        </div>

        <div className="divide-y divide-gray-100 text-xs">
          {faqs.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => setExpandedFaq(isOpen ? null : idx)}
                  className="w-full text-left font-bold text-sm text-gray-900 hover:text-emerald-700 flex items-center justify-between gap-4 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />}
                </button>
                {isOpen && (
                  <p className="mt-3 text-gray-600 text-xs leading-relaxed animate-in fade-in">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact & Farmer Support Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 7 Columns: Functional Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Farmer Support & Inquiry</span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-1">
              Send a Message to the AgriVision Team
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Have questions regarding agronomy partnerships, FPO integrations, or technical support? Fill out the form below.
            </p>
          </div>

          {formStatus === 'success' && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{submissionMsg}</span>
            </div>
          )}

          {formStatus === 'error' && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs flex items-center gap-3">
              <span>{submissionMsg}</span>
            </div>
          )}

          <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Miller or Rajesh Patel"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Phone Number (Optional)</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (555) 019-2834"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Topic Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Farmer Support">Farmer Technical Support</option>
                  <option value="FPO & Enterprise Partnership">FPO & Agribusiness Partnership</option>
                  <option value="Agronomy Consultation">Agronomy Consultation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">Your Message or Inquiry *</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your farm acreage, crops, or specific questions..."
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={formStatus === 'submitting'}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{formStatus === 'submitting' ? 'Submitting Message...' : 'Send Message'}</span>
            </button>
          </form>
        </div>

        {/* Right 5 Columns: Helplines & Farmer Feedback Form */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Official Helplines Card */}
          <div className="bg-gradient-to-br from-[#082819] to-[#041a0f] rounded-3xl p-6 text-white border border-emerald-800 shadow-sm space-y-4 text-xs">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Farmer Helplines & Contact Info</span>
            </h4>

            <div className="space-y-3 divide-y divide-emerald-900/60">
              <div className="pt-2 flex items-start gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Email Support:</span>
                  <span className="text-emerald-200/80">support@agrivision-tech.org</span>
                  <span className="text-emerald-200/80 block">investors@agrivision-tech.org</span>
                </div>
              </div>

              <div className="pt-3 flex items-start gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Agritech Helpline:</span>
                  <span className="text-emerald-200/80">+1 (800) 555-AGRI (Toll-Free USA/Global)</span>
                  <span className="text-emerald-200/80 block">+91 1800-180-1551 (Kisan Call Centre Toll-Free)</span>
                </div>
              </div>

              <div className="pt-3 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Agritech Innovation Labs:</span>
                  <span className="text-emerald-200/80">Agricultural Research Complex, Silicon Valley & Punjab</span>
                </div>
              </div>
            </div>
          </div>

          {/* Farmer Platform Feedback Form */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4 text-xs">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <h4 className="font-bold text-gray-900 text-sm">Platform Feedback & Suggestions</h4>
            </div>

            {feedbackSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-center space-y-1">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                <p className="font-bold">Thank you for your feedback!</p>
                <p className="text-[11px] text-emerald-700">Your input helps our agronomists refine future updates.</p>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-3">
                <div>
                  <label className="block text-gray-600 font-semibold mb-1">
                    How would you rate AgriVision's usability?
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFeedbackRating(star)}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= feedbackRating
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs text-gray-500 font-bold ml-1">{feedbackRating} / 5</span>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-600 font-semibold mb-1">
                    Any specific crop or feature you want added?
                  </label>
                  <textarea
                    rows={2}
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    placeholder="e.g. Add regional sugarcane varieties, or offline SMS alerts..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white font-bold text-xs shadow-sm transition-all"
                >
                  Submit Farmer Feedback
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
