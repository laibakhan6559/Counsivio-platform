import { useState } from 'react';

function BookingForm({ compact = false }) {
  const [formState, setFormState] = useState({ name: '', email: '', service: '', time: '', message: '' });
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('info');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus('');
    setStatusType('info');

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      });
      const result = await response.json();
      if (result.success) {
        setStatusType('success');
        setStatus('Your session request is booked. Check your inbox for confirmation.');
        setFormState({ name: '', email: '', service: '', time: '', message: '' });
      } else {
        setStatusType('error');
        setStatus('We could not complete your booking. Try again later.');
      }
    } catch (error) {
      setStatusType('error');
      setStatus('Network issue. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={compact ? 'space-y-4' : 'space-y-6'}>
      {!compact && (
        <div className="rounded-3xl bg-slate-950/90 p-5 shadow-lg shadow-violet-600/10">
          <h3 className="text-xl font-semibold text-white">Schedule a session</h3>
          <p className="mt-2 text-sm text-slate-400">Choose your preferred service and let us help you move forward with clarity.</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm text-slate-300">Name</span>
            <input
              required
              name="name"
              value={formState.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-500"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Email</span>
            <input
              required
              type="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-500"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm text-slate-300">Counseling Type</span>
            <select
              required
              name="service"
              value={formState.service}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-500"
            >
              <option value="">Choose a type</option>
              <option>Student Counseling</option>
              <option>Job Counseling</option>
              <option>Couple Counseling</option>
              <option>Stress & Anxiety</option>
              <option>Teenage Counseling</option>
              <option>Family Therapy</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Preferred time</span>
            <input
              required
              type="datetime-local"
              name="time"
              value={formState.time}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-500"
            />
          </label>
        </div>
        <label className="block">
          <span className="text-sm text-slate-300">Problem description</span>
          <textarea
            required
            name="message"
            value={formState.message}
            onChange={handleChange}
            rows="4"
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-violet-500"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading && <span className="h-4 w-4 rounded-full border-2 border-white/70 border-t-transparent spinner" />}
          {loading ? 'Sending...' : 'Book Session'}
        </button>
        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl border px-4 py-3 text-sm ${
              statusType === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                : statusType === 'error'
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                : 'border-slate-500/20 bg-slate-900/70 text-slate-200'
            }`}
          >
            {status}
          </div>
        )}
      </form>
    </div>
  );
}

export default BookingForm;
