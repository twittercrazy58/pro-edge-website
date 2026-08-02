import { motion } from "framer-motion";

export default function SectionTitle({
    badge,
    title,
    subtitle,
    center = true
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className={`${center ? "text-center" : ""} mb-16`}
        >
            {badge && (
                <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                    {badge}
                </span>
            )}

            <h2 className="text-4xl md:text-5xl font-extrabold mt-5 text-slate-900">
                {title}
            </h2>

            {subtitle && (
                <p className="text-slate-600 mt-5 max-w-2xl mx-auto leading-8">
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}