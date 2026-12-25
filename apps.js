// The apps on the main page. Texts by language: lang/<code>.js; English is
// the fallback for any missing text.
window.APPS = [
  { id: 'shutthebox', status: 'testing', kind: 'casual', page: 'apps/shut-the-box.html',
    name: 'Shut the Box: Dice Game Online' },
  { id: 'woodwork', status: 'play', kind: 'tools', page: 'apps/build-furniture.html',
    name: 'Build Furniture: Cut List, 3D', play: 'com.eclecticartlines.woodwork' },
  { id: 'totalproof', status: 'play', kind: 'utility', page: 'apps/totalproof.html',
    name: 'TotalProof: AI Prompt Builder', play: 'com.eclecticartlines.totalproof' },
  { id: 'levelruler', status: 'play', kind: 'tools', page: 'apps/bubble-level.html',
    name: 'Bubble Level, Ruler, Ring Size', play: 'com.eclecticartlines.levelruler' },
  { id: 'palette', status: 'play', kind: 'design', page: 'apps/palette.html',
    name: 'Color Palette from Image', play: 'com.eclecticartlines.palette' },
  { id: 'lossproof', status: 'play', kind: 'utility', page: 'apps/lossproof.html',
    name: 'LossProof: Home Inventory', play: 'com.eclecticartlines.lossproof' },
  { id: 'houseproof', status: 'play', kind: 'utility', page: 'apps/houseproof.html',
    name: 'Home Maintenance Tracker', play: 'com.eclecticartlines.houseproof' },
  { id: 'transvoice', status: 'play', kind: 'reader', page: 'apps/book-translator.html',
    name: 'Translate Book to Audiobook', play: 'com.eclecticartlines.transvoice' },
  { id: 'altin', status: 'play', kind: 'utility', page: 'apps/altin-takip-defteri.html',
    name: 'Altın Takip Defteri', play: 'com.eclecticartlines.cekmecem' },
  { id: 'kuyumcu', status: 'play', kind: 'business', page: 'apps/kuyumcu.html',
    name: 'Kuyumcu Altın Stok Defteri', play: 'com.eclecticartlines.kuyumcu' },
  { id: 'reader', status: 'play', kind: 'reader', page: 'apps/photo-voice.html',
    name: 'Scan Book or PDF to Audiobook', play: 'com.eclecticartlines.reader' },
  { id: 'masallar', status: 'play', kind: 'stories', page: 'apps/masallar.html',
    name: '412 Sesli Masal İnternetsiz', play: 'com.eclecticartlines.turkmasallari' },
  { id: 'cozyclean', status: 'play', kind: 'casual', page: 'apps/cozy-clean.html',
    name: 'Cozy Clean: ASMR Cleaning Game', play: 'com.tanyadoncova.cleanreveal' },
  { id: 'coloring', status: 'play', kind: 'coloring', page: 'apps/smart-coloring.html',
    name: 'Detailed Adult Coloring Book', play: 'com.tanyadoncova.eclecticartlines.coloring' },
  { id: 'puzzle', status: 'play', kind: 'puzzle', page: 'apps/art-jigsaw.html',
    name: 'Art Jigsaw: Photo Puzzle Maker', play: 'com.tanyadoncova.eclecticartlines' },
];

// Built for outside clients.
window.FAMILY = [
  { id: 'geometry', status: 'play', kind: 'education',
    name: '3D Geometry: Photo to Model', play: 'com.pandalalka.geometry' },
  { id: 'spacehabit', status: 'play', kind: 'utility',
    name: '100 Day Challenge: Space Habit', play: 'com.norkatanya.spacehabit' },
  { id: 'spacenote', status: 'play', kind: 'utility',
    name: 'Space Note: Private Notes', play: 'com.norkatanya.spacenote' },
];
