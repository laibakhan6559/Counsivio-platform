import { motion } from 'framer-motion';

function ServiceCard({ title, description, path }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="group rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow transition"
    >
      <h3 className="text-xl font-semibold text-white group-hover:text-violet-300">{title}</h3>
      <p className="mt-3 text-slate-400">{description}</p>
      <a href={path} className="mt-6 inline-flex text-sm font-medium text-violet-300 transition hover:text-violet-200">
        Explore →
      </a>
    </motion.article>
  );
}

export default ServiceCard;
