import { create } from "zustand";

export interface Proker {
  id: string;
  name: string;
  pic: string;
  deadline: string;
  status: "Belum Mulai" | "Sedang Berjalan" | "Selesai";
  progress: number; // 0 to 100
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  category: "Umum" | "Program Kerja" | "Kesehatan" | "Pendidikan";
  location?: string;
  pic?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface LogbookEntry {
  id: string;
  user_id: string;
  user_name: string;
  timeline_id: string;
  timeline_title: string;
  date: string;
  start_time: string;
  end_time: string;
  description: string;
  location: string;
  status: "Draft" | "Selesai";
  photos: string[];
  created_at: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  category: string;
  size: string;
  uploadDate: string;
  fileUrl: string;
  uploadedBy: string;
}

export interface NotulenItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: string;
  agenda: string;
  results: string;
  decisions: string;
  actions: string;
}

interface LandingStore {
  prokers: Proker[];
  timelineEvents: TimelineEvent[];
  galleryItems: GalleryItem[];
  logbooks: LogbookEntry[];
  documents: DocumentItem[];
  notulen: NotulenItem[];
  totalMembers: number;
  totalLogbooks: number;
  totalDocs: number;
  targetEndDate: string; // ISO String
  getAverageProgress: () => number;
  addTimelineEvent: (event: Omit<TimelineEvent, "id">) => void;
  updateTimelineEvent: (id: string, updates: Partial<TimelineEvent>) => void;
  deleteTimelineEvent: (id: string) => void;
  updateProker: (id: string, progress: number, status: Proker["status"]) => void;
  addProker: (proker: Omit<Proker, "id">) => void;
  addLogbook: (entry: Omit<LogbookEntry, "id" | "created_at">) => void;
  updateLogbook: (id: string, updates: Partial<LogbookEntry>) => void;
  deleteLogbook: (id: string) => void;
  addDocument: (doc: Omit<DocumentItem, "id" | "uploadDate">) => void;
  deleteDocument: (id: string) => void;
  renameDocument: (id: string, newName: string) => void;
  addNotulen: (note: Omit<NotulenItem, "id">) => void;
  updateNotulen: (id: string, updates: Partial<NotulenItem>) => void;
  deleteNotulen: (id: string) => void;
}

export const useLandingStore = create<LandingStore>((set, get) => ({
  prokers: [
    {
      id: "proker-1",
      name: "Digitalisasi Administrasi & Web Profil Desa",
      pic: "Rian Ardiansyah",
      deadline: "2026-08-15",
      status: "Sedang Berjalan",
      progress: 65,
    },
    {
      id: "proker-2",
      name: "Pemberdayaan UMKM Sukaluyu Mandiri",
      pic: "Budi Santoso",
      deadline: "2026-07-28",
      status: "Selesai",
      progress: 100,
    },
    {
      id: "proker-3",
      name: "Sosialisasi Kesehatan Lingkungan & Stunting",
      pic: "Siti Rahma",
      deadline: "2026-08-05",
      status: "Sedang Berjalan",
      progress: 40,
    },
    {
      id: "proker-4",
      name: "Bimbingan Belajar Kreatif & Pojok Baca",
      pic: "Dewi Lestari",
      deadline: "2026-08-20",
      status: "Belum Mulai",
      progress: 0,
    },
    {
      id: "proker-5",
      name: "Pemasangan Tempat Sampah Organik & Anorganik",
      pic: "Fajar Nugraha",
      deadline: "2026-07-30",
      status: "Selesai",
      progress: 100,
    },
    {
      id: "proker-6",
      name: "Peta Bahaya Longsor Desa Sukaluyu",
      pic: "Hasan Basri",
      deadline: "2026-08-10",
      status: "Sedang Berjalan",
      progress: 80,
    },
  ],
  timelineEvents: [
    {
      id: "event-1",
      title: "Opening Ceremony KKN 211 Desa Sukaluyu",
      date: "14 Jul 2026",
      time: "09:00 WIB",
      description: "Penyambutan formal mahasiswa KKN oleh Kepala Desa Sukaluyu dan perangkat desa di Balai Desa.",
      category: "Umum",
    },
    {
      id: "event-2",
      title: "Sosialisasi Program Kerja & Pemetaan UMKM",
      date: "17 Jul 2026",
      time: "13:30 WIB",
      description: "Rapat koordinasi bersama para Ketua RT/RW dan pemilik UMKM setempat untuk pendataan awal.",
      category: "Program Kerja",
    },
    {
      id: "event-3",
      title: "Pemeriksaan Kesehatan Gratis & Posyandu Lansia",
      date: "22 Jul 2026",
      time: "08:00 WIB",
      description: "Kolaborasi bersama Puskesmas setempat untuk posyandu lansia dan pemeriksaan kesehatan gratis warga.",
      category: "Kesehatan",
    },
  ],
  galleryItems: [
    {
      id: "gal-1",
      title: "Penyambutan KKN 211 Sukaluyu",
      description: "Tim KKN berdiskusi ramah dengan aparat Desa Sukaluyu di hari pertama.",
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: "gal-2",
      title: "Sosialisasi Program UMKM",
      description: "Pendataan dan diskusi digitalisasi dengan pemilik industri rumah tangga setempat.",
      imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: "gal-3",
      title: "Pojok Baca & Edukasi Anak",
      description: "Kegiatan belajar mengajar ceria bersama anak-anak usia sekolah dasar Desa Sukaluyu.",
      imageUrl: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: "gal-4",
      title: "Kerja Bakti Lingkungan",
      description: "Aksi gotong royong membersihkan jalan dan penanaman pohon untuk penghijauan.",
      imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: "gal-5",
      title: "Penyusunan Peta Desa",
      description: "Pemetaan manual dan survei elevasi untuk analisis kerawanan longsor wilayah sawah.",
      imageUrl: "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: "gal-6",
      title: "Penyuluhan Gizi Balita",
      description: "Membantu bidan desa melaksanakan posyandu balita dan sosialisasi pencegahan stunting.",
      imageUrl: "https://images.unsplash.com/photo-1531206713007-ae7c90dd29d0?w=800&auto=format&fit=crop&q=80",
    },
  ],
  logbooks: [
    {
      id: "log-1",
      user_id: "mock-uuid-anggota",
      user_name: "Fathur Rahman",
      timeline_id: "event-1",
      timeline_title: "Opening Ceremony KKN 211 Desa Sukaluyu",
      date: "2026-07-14",
      start_time: "09:00",
      end_time: "12:00",
      description: "Menghadiri serah terima mahasiswa KKN dari universitas kepada kepala desa beserta perangkatnya. Mempersiapkan materi perkenalan.",
      location: "Balai Desa Sukaluyu",
      status: "Selesai",
      photos: ["https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400"],
      created_at: new Date().toISOString()
    },
    {
      id: "log-2",
      user_id: "mock-uuid-anggota",
      user_name: "Fathur Rahman",
      timeline_id: "event-2",
      timeline_title: "Sosialisasi Program Kerja & Pemetaan UMKM",
      date: "2026-07-17",
      start_time: "13:30",
      end_time: "16:00",
      description: "Melakukan pendataan pelaku UMKM di RW 02 dan mendiskusikan rencana profil web.",
      location: "Balai RW 02 Desa Sukaluyu",
      status: "Selesai",
      photos: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=400"],
      created_at: new Date().toISOString()
    },
    {
      id: "log-3",
      user_id: "mock-uuid-sekretaris",
      user_name: "Aliya Salsabila",
      timeline_id: "event-1",
      timeline_title: "Opening Ceremony KKN 211 Desa Sukaluyu",
      date: "2026-07-14",
      start_time: "08:30",
      end_time: "12:30",
      description: "Mendokumentasikan seluruh rangkaian acara penyambutan KKN 211 oleh kepala desa dan melakukan koordinasi administrasi awal posko.",
      location: "Balai Desa Sukaluyu",
      status: "Selesai",
      photos: ["https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400"],
      created_at: new Date().toISOString()
    }
  ],
  documents: [
    {
      id: "doc-1",
      name: "Surat Tugas KKN Cianjur.pdf",
      category: "Surat Tugas",
      size: "1.2 MB",
      uploadDate: "2026-07-10",
      fileUrl: "#",
      uploadedBy: "Aliya Salsabila"
    },
    {
      id: "doc-2",
      name: "Buku Panduan KKN Sukaluyu v2.pdf",
      category: "Panduan KKN",
      size: "4.5 MB",
      uploadDate: "2026-07-12",
      fileUrl: "#",
      uploadedBy: "Aliya Salsabila"
    },
    {
      id: "doc-3",
      name: "Proposal Pemberdayaan UMKM Sukaluyu.pdf",
      category: "Proposal",
      size: "2.8 MB",
      uploadDate: "2026-07-15",
      fileUrl: "#",
      uploadedBy: "Rian Ardiansyah"
    }
  ],
  notulen: [
    {
      id: "note-1",
      title: "Rapat Koordinasi Perangkat Desa Sukaluyu",
      date: "2026-07-14",
      time: "19:00 - 21:00 WIB",
      location: "Balai Desa Sukaluyu",
      attendees: "Aliya Salsabila, Fathur Rahman, Rian Ardiansyah, Kades Sukaluyu, Bidan Desa",
      agenda: "Sinkronisasi program kerja digitalisasi administrasi desa, pencegahan stunting, dan revitalisasi pojok baca.",
      results: "Kepala desa menyetujui program kerja yang diajukan kelompok KKN 211. Bidan desa meminta pendampingan posyandu balita setiap hari rabu.",
      decisions: "1. Profil web desa diluncurkan pertengahan Agustus. 2. Posyandu stunting didampingi 4 anggota KKN bergantian.",
      actions: "Fathur (web profil), Rian (posyandu koordinasi), Aliya (buat Tor resmi)."
    }
  ],
  totalMembers: 18,
  totalLogbooks: 142,
  totalDocs: 78,
  // Target date calculated as 40 days from today (July 13, 2026 -> August 22, 2026)
  targetEndDate: new Date(new Date().getTime() + 40 * 24 * 60 * 60 * 1000).toISOString(),
  getAverageProgress: () => {
    const prokers = get().prokers;
    if (prokers.length === 0) return 0;
    const sum = prokers.reduce((acc, curr) => acc + curr.progress, 0);
    return Math.round(sum / prokers.length);
  },
  addTimelineEvent: (event) => {
    const newEvent = { ...event, id: `event-${Date.now()}` };
    set((state) => ({ timelineEvents: [...state.timelineEvents, newEvent] }));
  },
  updateTimelineEvent: (id, updates) => {
    set((state) => ({
      timelineEvents: state.timelineEvents.map((evt) =>
        evt.id === id ? { ...evt, ...updates } : evt
      ),
    }));
  },
  deleteTimelineEvent: (id) => {
    set((state) => ({
      timelineEvents: state.timelineEvents.filter((evt) => evt.id !== id),
    }));
  },
  updateProker: (id, progress, status) => {
    set((state) => ({
      prokers: state.prokers.map((p) =>
        p.id === id ? { ...p, progress, status } : p
      ),
    }));
  },
  addProker: (proker) => {
    const newProker = { ...proker, id: `proker-${Date.now()}` };
    set((state) => ({ prokers: [...state.prokers, newProker] }));
  },
  addLogbook: (entry) => {
    const newLog = { ...entry, id: `log-${Date.now()}`, created_at: new Date().toISOString() };
    set((state) => ({
      logbooks: [...state.logbooks, newLog],
      totalLogbooks: state.totalLogbooks + 1,
      totalDocs: entry.status === "Selesai" ? state.totalDocs + entry.photos.length : state.totalDocs,
    }));
  },
  updateLogbook: (id, updates) => {
    set((state) => {
      const oldLog = state.logbooks.find((l) => l.id === id);
      const wasDraft = oldLog?.status === "Draft";
      const isSelesai = updates.status === "Selesai" || (oldLog?.status === "Selesai" && updates.status !== "Draft");
      
      let docDiff = 0;
      if (wasDraft && isSelesai && updates.photos) {
        docDiff = updates.photos.length;
      }
      
      return {
        logbooks: state.logbooks.map((l) => (l.id === id ? { ...l, ...updates } : l)),
        totalDocs: state.totalDocs + docDiff,
      };
    });
  },
  deleteLogbook: (id) => {
    set((state) => {
      const log = state.logbooks.find((l) => l.id === id);
      const isSelesai = log?.status === "Selesai";
      const docCount = log?.photos?.length || 0;
      return {
        logbooks: state.logbooks.filter((l) => l.id !== id),
        totalLogbooks: state.totalLogbooks - 1,
        totalDocs: isSelesai ? Math.max(0, state.totalDocs - docCount) : state.totalDocs,
      };
    });
  },
  addDocument: (doc) => {
    const newDoc = {
      ...doc,
      id: `doc-${Date.now()}`,
      uploadDate: new Date().toISOString().split("T")[0]
    };
    set((state) => ({ documents: [...state.documents, newDoc] }));
  },
  deleteDocument: (id) => {
    set((state) => ({ documents: state.documents.filter((d) => d.id !== id) }));
  },
  renameDocument: (id, newName) => {
    set((state) => ({
      documents: state.documents.map((d) => (d.id === id ? { ...d, name: newName } : d))
    }));
  },
  addNotulen: (note) => {
    const newNote = { ...note, id: `note-${Date.now()}` };
    set((state) => ({ notulen: [...state.notulen, newNote] }));
  },
  updateNotulen: (id, updates) => {
    set((state) => ({
      notulen: state.notulen.map((n) => (n.id === id ? { ...n, ...updates } : n))
    }));
  },
  deleteNotulen: (id) => {
    set((state) => ({ notulen: state.notulen.filter((n) => n.id !== id) }));
  },
}));
