window.InfoSehat = window.InfoSehat || {};

// Dataset resmi Indonesia, Kalimantan Selatan, Kabupaten Tanah Bumbu, dan Kecamatan Kusan Hilir
window.InfoSehat.DATA = {
    tanbuKecamatan2025: [
        { name: 'Kusan Hilir (Fokus)', hiv: 2, aids: 40, ims: 24, isFocus: true },
        { name: 'Simpang Empat', hiv: 12, aids: 24, ims: 41, isFocus: false },
        { name: 'Kusan Tengah', hiv: 30, aids: 2, ims: 1, isFocus: false },
        { name: 'Satui', hiv: 1, aids: 25, ims: 0, isFocus: false },
        { name: 'Karang Bintang', hiv: 2, aids: 11, ims: 6, isFocus: false },
        { name: 'Angsana', hiv: 4, aids: 6, ims: 7, isFocus: false },
        { name: 'Mantewe', hiv: 2, aids: 6, ims: 1, isFocus: false },
        { name: 'Batulicin', hiv: 2, aids: 5, ims: 5, isFocus: false },
        { name: 'Sungai Loban', hiv: 1, aids: 3, ims: 11, isFocus: false },
        { name: 'Kusan Hulu', hiv: 1, aids: 2, ims: 0, isFocus: false },
        { name: 'Teluk Kepayang', hiv: 0, aids: 2, ims: 0, isFocus: false },
        { name: 'Kuranji', hiv: 0, aids: 0, ims: 0, isFocus: false }
    ],

    tanbuTrend: {
        years: ['2021', '2022', '2023', '2024', '2025'],
        hiv: [30, 25, 31, 54, 57],
        aids: [10, 7, 16, 12, 144]
    },

    kalsel2025: [
        { name: 'Kota Banjarmasin', val: 219, isTanbu: false },
        { name: 'Kota Banjarbaru', val: 75, isTanbu: false },
        { name: 'Kab. Banjar', val: 66, isTanbu: false },
        { name: 'Kab. HST', val: 49, isTanbu: false },
        { name: 'Kab. Tanah Bumbu', val: 48, isTanbu: true },
        { name: 'Kab. HSS', val: 36, isTanbu: false },
        { name: 'Kab. Tabalong', val: 35, isTanbu: false },
        { name: 'Kab. Kotabaru', val: 32, isTanbu: false },
        { name: 'Kab. Tanah Laut', val: 26, isTanbu: false },
        { name: 'Kab. HSU', val: 26, isTanbu: false },
        { name: 'Kab. Tapin', val: 12, isTanbu: false },
        { name: 'Kab. Barito Kuala', val: 4, isTanbu: false },
        { name: 'Kab. Balangan', val: 4, isTanbu: false }
    ],

    kalselTop5Trend: {
        labels: ['Banjarmasin', 'Banjarbaru', 'Kab. Banjar', 'Tanah Bumbu', 'Kab. HST'],
        y2023: [227, 46, 63, 33, 31],
        y2024: [262, 77, 72, 67, 20],
        y2025: [219, 75, 66, 48, 49]
    },

    nasionalCascade2025: {
        labels: ['ODHIV Tahu Status', 'ODHIV dalam Terapi ARV', 'Viral Load Tersupresi'],
        actual: [66, 67, 56],
        target: [95, 95, 95]
    },

    kalselNapsza: {
        years: ['Tahun 2024', 'Tahun 2025'],
        cases: [1743, 1554],
        suspects: [2230, 1842],
        methKg: [313.0, 379.6]
    }
};
