"use client";

import { useEffect, useState, useMemo } from "react";
import {
  BarChart4,
  FileText,
  Download,
  FileSpreadsheet,
  Printer,
  Sparkles,
  Award,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";
import { useAuthStore } from "@/hooks/useAuthStore";
import { useLandingStore } from "@/hooks/useLandingStore";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { createPortal } from "react-dom";

interface MemberRank {
  name: string;
  logbooksCount: number;
  photosCount: number;
  prokerCount: number;
  score: number;
}

export default function LaporanPage() {
  const { user } = useAuthStore();
  const { logbooks, prokers, timelineEvents, notulen } = useLandingStore();

  const [mounted, setMounted] = useState(false);
  const [printMode, setPrintMode] = useState<"none" | "group" | "personal">("none");
  const [draftGenerated, setDraftGenerated] = useState(false);
  const [draftText, setDraftText] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  // 1. Calculations for KPIs
  const prokerStats = useMemo(() => {
    let selesai = 0;
    let berjalan = 0;
    let belumMulai = 0;
    prokers.forEach((p) => {
      if (p.status === "Selesai") selesai++;
      else if (p.status === "Sedang Berjalan") berjalan++;
      else belumMulai++;
    });
    return { total: prokers.length, selesai, berjalan, belumMulai };
  }, [prokers]);

  const activityStats = useMemo(() => {
    let docsCount = 0;
    logbooks.forEach((log) => {
      if (log.status === "Selesai") {
        docsCount += log.photos?.length || 0;
      }
    });
    return {
      logbooks: logbooks.length,
      docs: docsCount,
      meetings: notulen.length,
      timelines: timelineEvents.length,
    };
  }, [logbooks, notulen, timelineEvents]);

  // 2. Member Rankings calculation
  const memberRankings = useMemo<MemberRank[]>(() => {
    // Standard members list (seeded from typical group setup)
    const members = [
      "Fathur Rahman",
      "Aliya Salsabila",
      "Rian Ardiansyah",
      "Dina Marlina",
      "Hadi Prabowo",
      "Siti Aminah",
    ];

    const statsMap: Record<string, Omit<MemberRank, "name" | "score">> = {};
    members.forEach((name) => {
      statsMap[name] = { logbooksCount: 0, photosCount: 0, prokerCount: 0 };
    });

    // Populate logbook and photo counts
    logbooks.forEach((log) => {
      const uploader = log.user_name;
      if (statsMap[uploader]) {
        statsMap[uploader].logbooksCount += 1;
        if (log.status === "Selesai") {
          statsMap[uploader].photosCount += log.photos?.length || 0;
        }
      }
    });

    // Populate proker counts (PIC)
    prokers.forEach((p) => {
      if (statsMap[p.pic]) {
        statsMap[p.pic].prokerCount += 1;
      }
    });

    // Compute contribution score: (Logbooks * 5) + (Photos * 3) + (Prokers * 10)
    return Object.entries(statsMap).map(([name, s]) => {
      const score = s.logbooksCount * 5 + s.photosCount * 3 + s.prokerCount * 10;
      return {
        name,
        ...s,
        score,
      };
    }).sort((a, b) => b.score - a.score);
  }, [logbooks, prokers]);

  // Donut chart colors
  const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];

  // Donut chart data mapping
  const donutData = useMemo(() => {
    return memberRankings.map((item) => ({
      name: item.name.split(" ")[0], // short name
      value: item.score,
    }));
  }, [memberRankings]);

  // Weekly activities count (for Area Chart)
  const weeklyData = [
    { name: "Minggu 1", logbooks: 20, meetings: 2 },
    { name: "Minggu 2", logbooks: 35, meetings: 3 },
    { name: "Minggu 3", logbooks: 48, meetings: 4 },
    { name: "Minggu 4", logbooks: 39, meetings: 3 },
  ];

  // Daily activity log (Line Chart)
  const dailyData = [
    { day: "Sen", count: 12 },
    { day: "Sel", count: 18 },
    { day: "Rab", count: 24 },
    { day: "Kam", count: 15 },
    { day: "Jum", count: 32 },
    { day: "Sab", count: 14 },
    { day: "Min", count: 8 },
  ];

  // 3. Automated Report Generator logic
  const handleGenerateDraft = () => {
    const text = `LAPORAN AKHIR PELAKSANAAN KKN SISDAMAS KELOMPOK 211
DESA SUKALUYU, CIANJUR JAWA BARAT
===================================================

1. PENDAHULUAN
KKN Sisdamas Kelompok 211, Universitas Islam Negeri Sunan Gunung Djati Bandung melaksanakan KKN di Desa Sukaluyu, Cianjur Jawa Barat selama 40 hari. Kegiatan KKN berfokus pada digitalisasi desa, penyuluhan kesehatan balita stunting, dan revitalisasi pojok baca.

2. STATISTIK UTAMA
- Total Program Kerja: ${prokerStats.total} program
- Program Kerja Selesai: ${prokerStats.selesai} (${Math.round((prokerStats.selesai / prokerStats.total) * 100)}%)
- Total Logbook Kegiatan: ${activityStats.logbooks} logbook
- Jumlah Foto Dokumentasi: ${activityStats.docs} foto
- Jumlah Rapat Koordinasi: ${activityStats.meetings} rapat

3. REKAPITULASI PROGRAM KERJA
${prokers.map((p, i) => `${i + 1}. ${p.name} (PIC: ${p.pic}) - Status: ${p.status} (${p.progress}%)`).join("\n")}

4. DOKUMENTASI KEGIATAN UTAMA
Daftar kegiatan KKN kelompok yang berhasil didokumentasikan di posko mencakup opening ceremony, pemetaan UMKM RW 02, pendampingan posyandu, dan penyusunan peta rawan bencana.

5. KONTRIBUSI ANGGOTA TERBAIK (Pencatat Teraktif)
${memberRankings.map((m, i) => `Rank #${i + 1}: ${m.name} - Nilai Kontribusi: ${m.score} poin`).join("\n")}

6. KESIMPULAN
Secara keseluruhan, pelaksanaan program kerja pengabdian KKN kelompok 211 di Desa Sukaluyu berjalan dengan sukses dengan tingkat kelancaran yang sangat tinggi.`;

    setDraftText(text);
    setDraftGenerated(true);
  };

  // 4. Excel Download Simulation
  const handleExportExcel = () => {
    // Generate simple CSV payload
    const headers = "Tanggal,Mahasiswa,Program Kerja,Keterangan,Jam Mulai,Jam Selesai,Lokasi,Status\n";
    const rows = logbooks.map((log) => {
      return `"${log.date}","${log.user_name}","${log.timeline_title}","${log.description.replace(/"/g, '""')}","${log.start_time}","${log.end_time}","${log.location}","${log.status}"`;
    }).join("\n");

    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "laporan_logbook_kkn211.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 5. PDF Export Triggers using print-stylesheets
  const triggerPrint = (type: "group" | "personal") => {
    setPrintMode(type);
    // Defer printing to let the layout render fully
    setTimeout(() => {
      window.print();
      setPrintMode("none");
    }, 300);
  };

  return (
    <div className="space-y-8">
      {/* ----------------- HIDDEN PRINT LAYOUT CONTAINER ----------------- */}
      {printMode !== "none" && mounted && createPortal(
        <div id="print-area" className="fixed inset-0 bg-white text-black p-8 z-[99999] overflow-y-auto block font-serif">
          {printMode === "group" ? (
            <div className="space-y-8">
              {/* Header Title */}
              <div className="text-center border-b-2 border-black pb-4 space-y-2">
                <h1 className="text-xl font-bold uppercase">Laporan Evaluasi Pelaksanaan KKN Sisdamas Kelompok 211</h1>
                <h2 className="text-sm font-bold uppercase">Universitas Islam Negeri Sunan Gunung Djati Bandung</h2>
                <h3 className="text-xs font-bold uppercase">Desa Sukaluyu, Cianjur Jawa Barat</h3>
                <p className="text-[10px]">Dicetak otomatis melalui KKNHub pada tanggal {new Date().toLocaleDateString("id-ID")}</p>
              </div>

              {/* Stats Summary Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase border-b border-black pb-1">1. Rangkuman Kinerja Kelompok</h3>
                <table className="w-full text-xs border border-black border-collapse">
                  <thead>
                    <tr className="border-b border-black bg-slate-100">
                      <th className="border-r border-black p-2 text-left">Metrik Kegiatan</th>
                      <th className="p-2 text-center">Jumlah / Hasil</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-black">
                      <td className="border-r border-black p-2">Total Program Kerja KKN</td>
                      <td className="p-2 text-center">{prokerStats.total} Program</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black p-2">Program Kerja Selesai</td>
                      <td className="p-2 text-center">{prokerStats.selesai} Program</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black p-2">Total Logbook Kegiatan Anggota</td>
                      <td className="p-2 text-center">{activityStats.logbooks} Catatan</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black p-2">Foto Dokumentasi Kegiatan</td>
                      <td className="p-2 text-center">{activityStats.docs} Foto</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black p-2">Notulensi Rapat Posko</td>
                      <td className="p-2 text-center">{activityStats.meetings} Kali</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Prokers listing */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase border-b border-black pb-1">2. Daftar Program Kerja & Progress</h3>
                <table className="w-full text-xs border border-black border-collapse">
                  <thead>
                    <tr className="border-b border-black bg-slate-100">
                      <th className="border-r border-black p-2 text-left">Nama Program</th>
                      <th className="border-r border-black p-2 text-left">PIC</th>
                      <th className="border-r border-black p-2 text-center">Progress</th>
                      <th className="p-2 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prokers.map((p) => (
                      <tr key={p.id} className="border-b border-black">
                        <td className="border-r border-black p-2">{p.name}</td>
                        <td className="border-r border-black p-2">{p.pic}</td>
                        <td className="border-r border-black p-2 text-center">{p.progress}%</td>
                        <td className="p-2 text-center">{p.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Members Contribution List */}
              <div className="space-y-3 page-break">
                <h3 className="text-sm font-bold uppercase border-b border-black pb-1">3. Rangking Kontribusi Pengabdian Anggota KKN</h3>
                <table className="w-full text-xs border border-black border-collapse">
                  <thead>
                    <tr className="border-b border-black bg-slate-100">
                      <th className="border-r border-black p-2 text-center">Rank</th>
                      <th className="border-r border-black p-2 text-left">Nama Lengkap</th>
                      <th className="border-r border-black p-2 text-center">Total Logbook</th>
                      <th className="border-r border-black p-2 text-center">Total Foto</th>
                      <th className="p-2 text-center">Skor Akhir</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memberRankings.map((m, idx) => (
                      <tr key={m.name} className="border-b border-black">
                        <td className="border-r border-black p-2 text-center">#{idx + 1}</td>
                        <td className="border-r border-black p-2">{m.name}</td>
                        <td className="border-r border-black p-2 text-center">{m.logbooksCount}</td>
                        <td className="border-r border-black p-2 text-center">{m.photosCount}</td>
                        <td className="p-2 text-center font-bold">{m.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Personal Logbook PDF Print */}
              <div className="text-center border-b-2 border-black pb-4 space-y-2">
                <h1 className="text-xl font-bold uppercase">Laporan Logbook Harian Individu Mahasiswa KKN</h1>
                <h2 className="text-sm font-bold uppercase">KKN Sisdamas Kelompok 211, Universitas Islam Negeri Sunan Gunung Djati Bandung</h2>
                <h3 className="text-xs font-bold uppercase">Desa Sukaluyu, Cianjur Jawa Barat</h3>
              </div>

              {/* Student Metadata Card */}
              <div className="grid grid-cols-2 gap-4 border border-black p-4 text-xs">
                <div className="space-y-1">
                  <p>Nama Lengkap : <strong className="text-sm font-bold">{user?.full_name}</strong></p>
                  <p>Jabatan / Role : <strong>{user?.role}</strong></p>
                  <p>Lokasi Posko : <strong>Balai Desa Sukaluyu</strong></p>
                </div>
                <div className="space-y-1 text-right">
                  <p>Jumlah Logbook Tuntas: <strong>{logbooks.filter((l) => l.user_id === user?.id && l.status === "Selesai").length} Catatan</strong></p>
                  <p>Tanggal Cetak : <strong>{new Date().toLocaleDateString("id-ID")}</strong></p>
                </div>
              </div>

              {/* Logbooks lists */}
              <div className="space-y-6 pt-4">
                <h3 className="text-sm font-bold uppercase border-b border-black pb-1">Daftar Aktivitas Logbook Harian</h3>
                {logbooks
                  .filter((l) => l.user_id === user?.id)
                  .map((log, idx) => (
                    <div key={log.id} className="border border-black p-4 space-y-3 text-xs break-inside-avoid">
                      <div className="flex justify-between border-b border-slate-300 pb-1 font-bold">
                        <span>Aktivitas #{idx + 1}: {log.timeline_title}</span>
                        <span>{log.date} ({log.start_time} - {log.end_time} WIB)</span>
                      </div>
                      <p className="leading-relaxed"><strong className="block text-[10px] text-slate-500 uppercase">Deskripsi Kegiatan:</strong>{log.description}</p>
                      <p><strong>Lokasi Pelaksanaan:</strong> {log.location} | <strong>Status Catatan:</strong> {log.status}</p>
                      {log.photos && log.photos.length > 0 && (
                        <div className="flex gap-2 pt-2 border-t border-slate-200 mt-2">
                          {log.photos.map((photo, i) => (
                            <div key={i} className="h-16 w-24 border border-black rounded overflow-hidden">
                              <img src={photo} alt="Dokumentasi" className="h-full w-full object-cover" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>,
        document.body
      )}

      {/* ----------------- WEB SCREEN APPLICATION DISPLAY ----------------- */}

      {/* Top Header bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-kkn-blue text-xs font-bold uppercase">
            <BarChart4 className="h-3.5 w-3.5" />
            <span>Laporan & Ekspor</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-800 dark:text-white tracking-tight">
            Laporan Analitik KKN
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Kompilasi rangkuman data kegiatan kelompok, kontribusi harian, grafis visual, serta modul ekspor siap cetak A4.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Analytics dashboards, charts, rankings */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Rank contributions table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Award className="h-5 w-5 text-kkn-blue" />
              <h3 className="text-sm font-extrabold text-slate-850 dark:text-white uppercase tracking-wider">
                Rangking Kontribusi Mahasiswa
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm text-left">
                <thead>
                  <tr className="text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-850 pb-2">
                    <th className="py-2.5 font-extrabold uppercase">Rank</th>
                    <th className="py-2.5 font-extrabold uppercase">Nama Anggota</th>
                    <th className="py-2.5 font-extrabold text-center uppercase">Logbook</th>
                    <th className="py-2.5 font-extrabold text-center uppercase">Foto</th>
                    <th className="py-2.5 font-extrabold text-center uppercase">Proker</th>
                    <th className="py-2.5 font-extrabold text-right uppercase">Skor Kontribusi</th>
                  </tr>
                </thead>
                <tbody>
                  {memberRankings.map((item, idx) => (
                    <tr
                      key={item.name}
                      className="border-b border-slate-100 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-850/40 transition-colors"
                    >
                      <td className="py-3 font-bold text-slate-550">#{idx + 1}</td>
                      <td className="py-3 font-bold text-slate-800 dark:text-white">{item.name}</td>
                      <td className="py-3 text-center font-semibold text-slate-500">{item.logbooksCount}</td>
                      <td className="py-3 text-center font-semibold text-slate-500">{item.photosCount}</td>
                      <td className="py-3 text-center font-semibold text-slate-500">{item.prokerCount}</td>
                      <td className="py-3 text-right font-black text-kkn-blue">{item.score} pt</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Weekly activity trends */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-6">
                Tren Laporan per Minggu
              </h3>
              <div className="h-[220px] w-full">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyData}>
                      <defs>
                        <linearGradient id="colLogbooks" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0" }} />
                      <Area type="monotone" dataKey="logbooks" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colLogbooks)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400">Loading chart...</div>
                )}
              </div>
            </div>

            {/* Contribution shares donut chart */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-6">
                Distribusi Nilai Kontribusi
              </h3>
              <div className="h-[220px] w-full flex items-center justify-center">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={donutData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {donutData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0" }} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400">Loading chart...</div>
                )}
              </div>
            </div>
          </div>

          {/* Daily counts line chart */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-6">
              Distribusi Logbook Harian
            </h3>
            <div className="h-[200px] w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyData}>
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0" }} />
                    <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400">Loading chart...</div>
              )}
            </div>
          </div>

          {/* Automated draft report generator panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-kkn-purple" />
                <h3 className="text-sm font-extrabold text-slate-850 dark:text-white uppercase tracking-wider">
                  Draf Laporan Akhir Otomatis
                </h3>
              </div>

              <Button
                onClick={handleGenerateDraft}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs py-2 px-4 rounded-xl cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Susun Draf Laporan</span>
              </Button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sistem akan merangkum seluruh logbook, statistik program kerja, dan ranking kontribusi mahasiswa ke dalam rancangan laporan akhir yang siap diedit oleh Sekretaris.
            </p>

            {draftGenerated && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-850"
              >
                <textarea
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  rows={10}
                  className="w-full text-xs font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 outline-none resize-y leading-relaxed"
                />
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setDraftGenerated(false)}
                    className="text-xs font-bold rounded-xl"
                  >
                    Tutup
                  </Button>
                  <Button
                    onClick={() => triggerPrint("group")}
                    className="bg-gradient-to-r from-kkn-blue to-kkn-purple hover:opacity-95 font-bold text-white text-xs px-4 rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Cetak Lembar Laporan</span>
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Column: PDF / Excel Action triggers */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl p-6 shadow-sm space-y-5">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-850 pb-2.5">
              Ekspor Berkas & Data
            </h3>

            <div className="flex flex-col gap-3">
              {/* Excel button */}
              <button
                onClick={handleExportExcel}
                className="flex items-center justify-between w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 bg-emerald-500/10 text-emerald-500 rounded-lg flex items-center justify-center">
                    <FileSpreadsheet className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span>Unduh Rekap Excel</span>
                    <span className="text-[9px] text-slate-400 font-semibold uppercase mt-0.5">Seluruh Logbook (.CSV)</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>

              {/* Group PDF button */}
              <button
                onClick={() => triggerPrint("group")}
                className="flex items-center justify-between w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 bg-blue-500/10 text-kkn-blue rounded-lg flex items-center justify-center">
                    <Printer className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span>Laporan Kelompok</span>
                    <span className="text-[9px] text-slate-400 font-semibold uppercase mt-0.5">Ekspor Format PDF A4</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>

              {/* Personal PDF button */}
              <button
                onClick={() => triggerPrint("personal")}
                className="flex items-center justify-between w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 bg-purple-500/10 text-kkn-purple rounded-lg flex items-center justify-center">
                    <FileText className="h-4.5 w-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span>Logbook Pribadi</span>
                    <span className="text-[9px] text-slate-400 font-semibold uppercase mt-0.5">Format Cetak Individu</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
