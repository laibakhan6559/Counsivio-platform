function ContactUs() {
  const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeeu9rlXD7akbvuQ9PE6wJQnpJrlHKDWDwo-ZJ_LS6Iiy1mjg/viewform?usp=publish-editor';

  return (
    <div className="space-y-12">
      <section className="rounded-[2.5rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),transparent_35%),linear-gradient(135deg,#020617_0%,#111827_100%)] p-10 shadow-glow sm:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-violet-300">Get in Touch</p>
          <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">Contact Us</h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
            If you want to contact us, need any information, or have any queries, feel free to reach out.
          </p>
          <a
            href={googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-violet-500 px-10 py-4 text-base font-semibold text-white transition hover:bg-violet-400"
          >
            Contact Us
          </a>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-glow">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Reach Out</p>
            <p className="mt-4 text-slate-300">We're here to answer your questions and provide the support you need.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Prompt Response</p>
            <p className="mt-4 text-slate-300">Your inquiry is important to us. We will get back to you as soon as possible.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-6 text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-violet-300">Confidential</p>
            <p className="mt-4 text-slate-300">Your information is secure and handled with complete privacy and respect.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;
