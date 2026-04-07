/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Bell, 
  ArrowRight, 
  Smartphone, 
  Globe, 
  Cloud, 
  Home, 
  Settings, 
  Briefcase, 
  Info,
  Hexagon
} from "lucide-react";

const LOGO_URL = "https://lh3.googleusercontent.com/aida/ADBb0uiTq5HAF28fGVEljifgJPk9Bp7bbPc2oY9SY56KUxjU8wme-_B6YDXZbX0L6-GoQs_LOOPBUoyOLym3Vja1TWMkgnMNg-BozaNWRiUD-IuhqxqJQiIthQiGYTNPRB9ZXBLmS2cdRh_o83bmmAIQKvOTh9rnfGYPy8S5w_6JNvoL-6anVF94ICwzmbCfAXFpvBwoUtde6aBy9XJhjOXMINqN1maFxoW2T9Ya6bB1V_Vfv5D4y7mWOTn3RhqWh6v9EpmrMYvwIfDw";
const HERO_BG = "https://lh3.googleusercontent.com/aida-public/AB6AXuDOf5s6JJpHjQmKQ1cJVmgOxJ-lLZOfioJIt0yxkm-SWn3yshqCkRlKMGCWRxaDj8YviWT9NVsnTMi45Y4zt9n5I6DPn0XzL0zay1pdd0LQD0BhVU6jXH-ObX4MlpqrQIYNObjXF9LR7x3J99ZWc8R3JH_GN59ArlglHcWzVwts-OfFhr4UZWjpeH1nPhsZm6YorHhIi-FYAZLRe9XgAVBBv11d89GlQYESQE77tQYuBVmmKF1UkRDkg8vXfwtFtCfTxYLCOq9fC5w";
const UPDATE_1 = "https://lh3.googleusercontent.com/aida-public/AB6AXuDTv-rljTEmrvvPZ-7J6iqhsFpSoVI-NAkDm5IIUlUnRhOmG5Q9oQMmGWpchsfBo1IFSEZWM8QHjFdnAUAia7bM_Y35srYWM5qK55_9be_fA4Oi2zoczqX-nykd__F_actxm8neC7UcZf-Ra3uEKQcYb4C8TTAowoLTppjU0cim3_KnbGtBajgM4MZ0b_zaaGwP4NlxYC7CJQXUH-2DJBZk_2WVm_vsL220Eb8M9Ke6KO2O_9RCAZ13_boVIRIhMfwsYYK0Vy3NVz8";
const UPDATE_2 = "https://lh3.googleusercontent.com/aida-public/AB6AXuA1tRBa2KDz8NyJQgwjckCFrJJUNWt818OARl3zSe7a0_EJ1HCWJB79pheMxEQOlXQepVp8c2gz6Oxzj97cA4EM8zjhAq1kaE6sSZom4udOz2H7U4z7juRy7b6e5JfXGzIoJXiP5z2iq6sECDESk3-TmbR1r-EllHOM1HnRzSNhkGESmxXBeEy2c_F1NofjPubtBoR-F06JVT48W3VrKTAnoqq55t1lUZWX2EjZta__QX_UVruIOWYrcxuwQTokhh5Hiel86nEr3Z0";
const AVATAR_1 = "https://lh3.googleusercontent.com/aida-public/AB6AXuBK_nmG_y5In-QO-tNyPIOrcpyWOuAt7AkfX7OOYjKqEOrmoL9hfI7xrqgYwizuffQ57FEECF91ck80yRfLu3dL7mXb0K-xqGbD_h4X7hXyCxBRdKg_qR8v3sIuOGcf1vzpQv10rzeot6-nLFHmzBwsb_adaXeGC-Jizuj3ReyWaPLWLmVlJ8vsYhBRJe0HtlNTLyHZJJfF7ueEnpqqUv7y6KkY37I4sX2RZwUWSU1-1hNc8r8lgzsCldZ20Idw31YMg3-NSuc3rls";
const AVATAR_2 = "https://lh3.googleusercontent.com/aida-public/AB6AXuCjoYgk8y4TOiqd-OdIWA8cgBSdQcE9mpFlabupDv-cb5NcC7BOcVkV7u3X0q3oC1rWjDAMY2YcvkHz6Tq9_p-7VjmC6yjS1458FxNRDU7RmZvcdy24N2ivZe6a-1PLq9PNq6ulkKG6pItk5H5H_jdsfdU9Kk663LvBWNkAPpVRz8bapv6tRMeoll6ctMxa4KcPzQfRl9zkjNzlUHHygukk54rNIf-E-ECQKDCbKmz3fdJhAQI4957JomarksN_eDWpIq2LoPTZEaQ";

export default function App() {
  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl flex justify-between items-center px-6 h-16">
        <div className="flex items-center gap-2">
          <img 
            src={LOGO_URL} 
            alt="Mytechbro Logo" 
            className="h-8 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <button className="p-2 text-on-background/60 hover:text-primary transition-colors">
          <Bell size={24} />
        </button>
      </header>

      <main className="pt-20 px-6 space-y-12 max-w-2xl mx-auto">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-xl h-[420px] flex flex-col justify-end p-8 border border-white/5"
        >
          <div className="absolute inset-0 z-0">
            <img 
              src={HERO_BG} 
              alt="Hero Background" 
              className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          </div>
          
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-label text-[10px] uppercase tracking-widest text-primary font-bold">Innovation Hub</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight leading-[1.1] text-on-background">
              Building the <span className="text-primary">Next</span> Digital Era.
            </h1>
            <p className="text-on-surface-variant/80 text-lg leading-relaxed max-w-xs">
              Elite engineering for high-growth tech ecosystems.
            </p>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="kinetic-gradient text-background font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 w-max shadow-lg shadow-primary/20"
            >
              Start a Project
              <ArrowRight size={20} />
            </motion.button>
          </div>
        </motion.section>

        {/* Expertise Section */}
        <section className="space-y-6">
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-bold tracking-tight">Our Expertise</h2>
            <button className="font-label text-xs text-primary font-bold hover:underline">View all</button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ y: -4 }}
              className="col-span-2 bg-surface-container-low rounded-xl p-6 border border-white/5 space-y-4"
            >
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center">
                <Smartphone className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold">App Development</h3>
                <p className="text-sm text-on-surface-variant/70 mt-1">Native and cross-platform mobile excellence.</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-surface-container-low rounded-xl p-6 border border-white/5 flex flex-col justify-between aspect-square"
            >
              <Globe className="text-primary" size={32} />
              <h3 className="font-bold text-lg">Web Systems</h3>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-surface-container-low rounded-xl p-6 border border-white/5 flex flex-col justify-between aspect-square"
            >
              <Cloud className="text-primary" size={32} />
              <h3 className="font-bold text-lg">Cloud Infrastructure</h3>
            </motion.div>
          </div>
        </section>

        {/* Latest Updates */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">Latest Updates</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 no-scrollbar snap-x">
            {[
              { img: UPDATE_1, tag: "Article", title: "Scaling Microservices with K8s", date: "Oct 24 • 5 min read" },
              { img: UPDATE_2, tag: "Update", title: "New Fintech Portfolio Entry", date: "Oct 21 • 2 min read" }
            ].map((update, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="min-w-[280px] bg-surface-container-highest/30 rounded-xl overflow-hidden border border-white/5 snap-start"
              >
                <img 
                  src={update.img} 
                  alt={update.title} 
                  className="w-full h-32 object-cover grayscale opacity-60 transition-all duration-500 hover:grayscale-0 hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="p-5 space-y-2">
                  <span className="font-label text-[10px] text-primary uppercase tracking-widest font-bold">{update.tag}</span>
                  <h4 className="font-bold leading-snug text-lg">{update.title}</h4>
                  <p className="text-xs text-on-surface-variant/60">{update.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Showcase Section */}
        <motion.section 
          whileHover={{ scale: 1.01 }}
          className="bg-surface-bright rounded-xl p-8 relative overflow-hidden group border border-white/10"
        >
          <div className="relative z-10">
            <h2 className="text-2xl font-black mb-2 italic tracking-tighter">THE SHOWCASE</h2>
            <p className="text-on-surface-variant/80 mb-6 text-sm max-w-xs">
              Explore our award-winning digital products and case studies.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[AVATAR_1, AVATAR_2].map((avatar, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-surface-bright overflow-hidden">
                    <img 
                      src={avatar} 
                      alt="Client" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-surface-bright bg-primary flex items-center justify-center text-[10px] font-bold text-background">
                  +12
                </div>
              </div>
              <span className="text-[10px] font-label opacity-60 uppercase tracking-widest font-bold">Trusted by Global Brands</span>
            </div>
          </div>
          
          <div className="absolute -right-10 -bottom-10 opacity-10 transition-transform group-hover:scale-110 duration-700">
            <Hexagon size={200} strokeWidth={1} className="text-primary" />
          </div>
        </motion.section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-4 bg-background/90 backdrop-blur-2xl rounded-t-2xl z-50 shadow-[0px_-8px_24px_rgba(0,0,0,0.5)] border-t border-white/5">
        <NavItem icon={<Home size={24} />} label="Home" active />
        <NavItem icon={<Settings size={24} />} label="Services" />
        <NavItem icon={<Briefcase size={24} />} label="Portfolio" />
        <NavItem icon={<Info size={24} />} label="About" />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${active ? 'text-primary' : 'text-on-background/40 hover:text-primary/60'}`}>
      <motion.div whileTap={{ scale: 0.8 }}>
        {icon}
      </motion.div>
      <span className="font-label text-[10px] uppercase tracking-widest font-bold">{label}</span>
    </button>
  );
}
