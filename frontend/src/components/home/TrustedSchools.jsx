import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";

const schools = [
    "ECWA Gospel Academy",
    "Elijah & Elisha Academy",
    "Future Leaders Academy",
    "Divine Grace School",
    "Kings College",
    "Victory International School",
];

export default function TrustedSchools() {
    return (
        <section className="py-24 bg-white overflow-hidden">

            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    badge="Trusted Across Nigeria"
                    title="Schools Growing with ProEdge"
                    subtitle="Schools trust ProEdge RMS to simplify result processing, improve efficiency and save valuable time."
                />

                <div className="relative overflow-hidden">

                    <motion.div
                        className="flex gap-6 w-max"
                        animate={{
                            x: ["0%", "-50%"]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 25,
                            ease: "linear"
                        }}
                    >
                        {[...schools, ...schools].map((school, index) => (

                            <div
                                key={index}
                                className="min-w-[280px] rounded-2xl bg-white border shadow-sm hover:shadow-xl transition-all p-8"
                            >

                                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xl">

                                    {school.charAt(0)}

                                </div>

                                <h3 className="font-bold mt-6 text-lg">

                                    {school}

                                </h3>

                                <p className="text-gray-500 mt-2">

                                    Using ProEdge RMS

                                </p>

                            </div>

                        ))}
                    </motion.div>

                </div>

            </div>

        </section>
    );
}