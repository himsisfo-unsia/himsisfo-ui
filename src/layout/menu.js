export const features = { kegiatan: false, karya: false, rekrutmen: true }

export const defaultMenu = [
  ['index', 'Beranda'],
  ['akademik', 'Akademik'],
  ['kegiatan', 'Kegiatan'],
  ['redaksi', 'Redaksi'],
  ['karya', 'Karya', 'Karya Mahasiswa'],
  ['tentang', 'Tentang', 'Tentang HIMA'],
  ['pedoman', 'Pedoman', 'Pedoman Sikap'],
].filter(([name]) => features[name] !== false)
