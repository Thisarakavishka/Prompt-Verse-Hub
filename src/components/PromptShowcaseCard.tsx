import { motion } from "framer-motion";

export default function PromptShowcaseCard({
  icon,
  title,
  prompt,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  prompt: string;
  className?: string;
}) {
  return (
    <motion.div
      className={`absolute p-4 bg-white rounded-xl shadow-lg border border-neutral-200/80 w-64 ${className}`}
      variants={{
        hidden: { opacity: 0, scale: 0.8, rotate: 0 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { type: "spring", stiffness: 200, damping: 20 },
        },
      }}
      whileHover={{ scale: 1.05, rotate: 0 }}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h4 className="font-semibold text-sm text-neutral-900">{title}</h4>
        </div>
      </div>
      <p className="mt-3 text-xs text-neutral-600 font-mono bg-neutral-50 p-2 rounded">
        {prompt}
      </p>
    </motion.div>
  );
}
