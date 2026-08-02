import {
    Globe,
    Palette,
    MonitorCog,
    LaptopMinimal,
    ArrowRight
} from "lucide-react";

import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";

const services = [
    {
        icon: Globe,
        title: "Web Development",
        desc: "Modern, responsive websites built to help your business grow."
    },
    {
        icon: Palette,
        title: "Graphics & Branding",
        desc: "Logos, flyers, social media designs and complete brand identity."
    },
    {
        icon: MonitorCog,
        title: "School Result Management System",
        desc: "Cloud-based result processing platform for schools."
    },
    {
        icon: LaptopMinimal,
        title: "Custom Software",
        desc: "Tailored applications developed specifically for your organization."
    }
];

export default function Services() {

    return (

<section className="bg-slate-50 py-28">

<div className="max-w-7xl mx-auto px-6">

<SectionTitle

badge="Our Services"

title="Everything You Need To Grow Digitally"

subtitle="We provide innovative digital solutions that help schools and businesses achieve more."

/>

<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

{services.map((service,index)=>{

const Icon=service.icon;

return(

<motion.div

key={index}

whileHover={{
    y:-10
}}

className="bg-white rounded-3xl shadow-sm p-8 group hover:shadow-2xl transition"

>

<div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

<Icon
size={30}
className="text-blue-700"
/>

</div>

<h3 className="font-bold text-xl mt-8">

{service.title}

</h3>

<p className="text-slate-500 mt-5 leading-7">

{service.desc}

</p>

<button className="mt-8 flex items-center gap-2 text-blue-700 font-semibold">

Learn More

<ArrowRight
size={18}
/>

</button>

</motion.div>

)

})}

</div>

</div>

</section>

)
}