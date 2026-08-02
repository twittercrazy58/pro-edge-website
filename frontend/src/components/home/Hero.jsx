import { motion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  BarChart3,
  MonitorSmartphone,
  Users,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-green-100" />

      <div className="max-w-7xl mx-auto px-6 py-36 grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
            Digital Solutions For Schools & Businesses
          </span>

          <h1 className="text-6xl font-black leading-tight mt-8">
            Empowering Schools & Businesses with
            <span className="text-blue-700">Smart Digital Solutions</span>
          </h1>

          <p className="text-gray-600 text-lg mt-8">
            We build modern websites, branding, school management systems and
            custom software that helps organisations grow.
          </p>

          <div className="flex gap-5 mt-10">
            <button className="bg-blue-700 hover:bg-blue-800 transition text-white px-8 py-4 rounded-xl flex items-center gap-2">
              Book Demo
              <ArrowRight size={20} />
            </button>

            <button className="border px-8 py-4 rounded-xl">
              Explore Services
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="flex justify-between">
              <h2 className="font-bold">PROEDGE RMS</h2>

              <div className="bg-green-500 text-white rounded-full px-3">
                Live
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <Card icon={<Users />} title="Students" value="2,415" />

              <Card icon={<GraduationCap />} title="Teachers" value="85" />

              <Card icon={<BarChart3 />} title="Results" value="99.9%" />

              <Card
                icon={<MonitorSmartphone />}
                title="Attendance"
                value="98%"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Card({ icon, title, value }) {
  return (
    <div className="rounded-2xl bg-gray-100 p-5">
      <div className="text-blue-700">{icon}</div>

      <p className="mt-4 text-gray-500">{title}</p>

      <h2 className="text-3xl font-bold">{value}</h2>
    </div>
  );
}
