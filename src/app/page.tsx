"use client";

import { motion } from "framer-motion";
import { ShieldCheck, CalendarRange, BookOpen, HardDrive, FileSpreadsheet } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import Countdown from "@/components/landing/Countdown";
import ProgressCircle from "@/components/landing/ProgressCircle";
import Statistics from "@/components/landing/Statistics";
import TimelinePreview from "@/components/landing/TimelinePreview";
import ProkerPreview from "@/components/landing/ProkerPreview";
import GalleryPreview from "@/components/landing/GalleryPreview";
import DashboardPreview from "@/components/landing/DashboardPreview";
import Footer from "@/components/Footer";

export default function Home() {
  const featureList = [
    {
      title: "Logbook Harian Terpusat",
      desc: "Setiap anggota KKN Kelompok 211 dapat mengisi dan memantau logbook harian mereka. Ketua dan dosen pembimbing lapangan dapat memantau secara real-time.",
      icon: BookOpen,
      color: "text-blue-500 bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Manajemen Timeline & Kalender",
      desc: "Menyinkronkan semua rencana agenda, jadwal sosialisasi, posyandu, rapat, hingga kunjungan penting aparat desa ke dalam timeline interaktif.",
      icon: CalendarRange,
      color: "text-purple-500 bg-purple-50 dark:bg-purple-900/20",
    },
    {
      title: "Supabase Database & Storage",
      desc: "Seluruh berkas administrasi desa, notulen rapat mingguan, dan foto dokumentasi lapangan disimpan secara aman dan terstruktur dalam database postgresql.",
      icon: HardDrive,
      color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
      title: "Ekspor Laporan Otomatis",
      desc: "Menghasilkan laporan KKN mingguan atau laporan akhir secara otomatis dalam format PDF dan Excel, menghemat waktu pengerjaan administrasi.",
      icon: FileSpreadsheet,
      color: "text-orange-500 bg-orange-50 dark:bg-orange-900/20",
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Hero Block */}
      <HeroSection />

      {/* Main Section Wrappers */}
      <main className="flex-grow space-y-24 md:space-y-32 pb-24">
        
        {/* Status Hub (Countdown & Circular Progress) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <Countdown />
            <ProgressCircle />
          </div>
        </section>

        {/* Statistics Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Statistics />
        </section>

        {/* App Features Grid */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-900/30 border border-blue-200/40 text-kkn-blue text-xs font-bold uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Solusi Manajemen</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Fitur Utama KKNHub
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Didesain khusus untuk menggantikan pencatatan KKN manual yang rentan hilang, mengintegrasikan seluruh administrasi kelompok ke dalam satu platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featureList.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex gap-5 p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${feat.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white">
                      {feat.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Timeline Preview */}
        <section id="timeline" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <TimelinePreview />
        </section>

        {/* Proker Preview */}
        <section id="proker" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <ProkerPreview />
        </section>

        {/* Dashboard Preview Mockup */}
        <section id="dashboard-preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <DashboardPreview />
        </section>

        {/* Gallery Preview */}
        <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
          <GalleryPreview />
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
