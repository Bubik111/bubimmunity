window.InfoSehat = window.InfoSehat || {};

(function (app) {
    let kecIncludeIms = false;
    let kalselView = '2025';
    let nasionalView = 'cascade';
    let isKidsMode = false;
    const chartInstances = { kec: null, trend: null, kalsel: null, nasional: null };

    function getChartTheme() {
        if (isKidsMode) {
            return {
                font: "'Quicksand', sans-serif",
                ink: '#3C3C3C',
                focusLabel: '#2D6A00',
                grid: '#D8D8D8',
                hiv: '#0C75AA',
                hivFocus: '#2D6A00',
                aids: '#D92B2B',
                aidsFocus: '#B31B1B',
                ims: '#B36B00',
                imsFocus: '#8A5200',
                barDefault: '#0C75AA',
                barHighlight: '#3E8E00',
                target: '#767676',
                cascade: '#3E8E00',
                napszaCase: '#042C60',
                napszaSuspect: '#0C75AA',
                napszaKg: '#B36B00',
                y2023: '#767676',
                y2024: '#0C75AA',
                y2025: '#3E8E00'
            };
        }
        return {
            font: "'Inter', sans-serif",
            ink: '#14231D',
            focusLabel: '#2F6E5B',
            grid: '#D8E2DC',
            hiv: '#2F6E5B',
            hivFocus: '#0A7C66',
            aids: '#B84A39',
            aidsFocus: '#8F2D1E',
            ims: '#A87212',
            imsFocus: '#805509',
            barDefault: '#5E6F68',
            barHighlight: '#2F6E5B',
            target: '#7C9287',
            cascade: '#2F6E5B',
            napszaCase: '#2F6E5B',
            napszaSuspect: '#5E6F68',
            napszaKg: '#B84A39',
            y2023: '#7C9287',
            y2024: '#5E6F68',
            y2025: '#2F6E5B'
        };
    }

    function setChartStatus(statusId, state, message) {
        const el = document.getElementById(statusId);
        if (!el) return;
        if (state === 'ready') {
            el.classList.add('is-hidden');
            return;
        }
        el.classList.remove('is-hidden');
        if (state === 'error') {
            el.innerHTML = '<span>' + message + '</span><button type="button" class="btn btn-secondary" data-retry-charts="true">Coba Muat Ulang Grafik</button>';
        } else {
            el.innerHTML = '<span>' + message + '</span>';
        }
    }

    function renderKecamatanChart() {
        const canvas = document.getElementById('chartTanbuKecamatan');
        const rows = app.DATA.tanbuKecamatan2025;
        if (!canvas) return;
        if (!rows || !rows.length) {
            setChartStatus('statusChart1', 'empty', 'Belum ada data kecamatan Tanah Bumbu untuk ditampilkan.');
            return;
        }
        const t = getChartTheme();
        if (chartInstances.kec) chartInstances.kec.destroy();

        const datasets = [
            {
                label: 'HIV (2025)',
                data: rows.map(d => d.hiv),
                backgroundColor: rows.map(d => d.isFocus ? t.hivFocus : t.hiv),
                borderRadius: 4
            },
            {
                label: 'AIDS (2025)',
                data: rows.map(d => d.aids),
                backgroundColor: rows.map(d => d.isFocus ? t.aidsFocus : t.aids),
                borderRadius: 4
            }
        ];
        if (kecIncludeIms) {
            datasets.push({
                label: 'IMS (2025)',
                data: rows.map(d => d.ims),
                backgroundColor: rows.map(d => d.isFocus ? t.imsFocus : t.ims),
                borderRadius: 4
            });
        }

        chartInstances.kec = new Chart(canvas, {
            type: 'bar',
            data: { labels: rows.map(d => d.name), datasets },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: { color: t.grid },
                        ticks: { color: t.ink, font: { family: t.font, size: 11 } },
                        title: { display: true, text: 'Jumlah Kasus (Orang)', color: t.ink, font: { family: t.font, size: 11, weight: '700' } }
                    },
                    y: {
                        grid: { display: false },
                        ticks: {
                            color: (ctx) => (ctx.tick && ctx.tick.label && ctx.tick.label.includes('Kusan Hilir') ? t.focusLabel : t.ink),
                            font: (ctx) => ({
                                family: t.font,
                                size: 11,
                                weight: ctx.tick && ctx.tick.label && ctx.tick.label.includes('Kusan Hilir') ? '700' : '500'
                            })
                        }
                    }
                },
                plugins: {
                    legend: { position: 'bottom', labels: { color: t.ink, font: { family: t.font, size: 12 }, boxWidth: 12 } }
                }
            }
        });
        setChartStatus('statusChart1', 'ready', '');
    }

    function renderTrendChart() {
        const canvas = document.getElementById('chartTanbuTrend');
        const trend = app.DATA.tanbuTrend;
        if (!canvas) return;
        const t = getChartTheme();
        if (chartInstances.trend) chartInstances.trend.destroy();

        chartInstances.trend = new Chart(canvas, {
            type: 'line',
            data: {
                labels: trend.years,
                datasets: [
                    {
                        label: 'Kasus HIV Tanah Bumbu',
                        data: trend.hiv,
                        borderColor: t.hiv,
                        backgroundColor: 'transparent',
                        tension: 0.25,
                        pointRadius: 5,
                        borderWidth: 2.5
                    },
                    {
                        label: 'Kasus AIDS Tanah Bumbu',
                        data: trend.aids,
                        borderColor: t.aids,
                        backgroundColor: 'transparent',
                        tension: 0.25,
                        pointRadius: 5,
                        borderWidth: 2.5
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: t.grid },
                        ticks: { color: t.ink, font: { family: t.font, size: 11 } },
                        title: { display: true, text: 'Jumlah Kasus', color: t.ink, font: { family: t.font, size: 11, weight: '700' } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: t.ink, font: { family: t.font, size: 11 } }
                    }
                },
                plugins: {
                    legend: { position: 'bottom', labels: { color: t.ink, font: { family: t.font, size: 12 }, boxWidth: 12 } }
                }
            }
        });
        setChartStatus('statusChart2', 'ready', '');
    }

    function renderKalselChart() {
        const canvas = document.getElementById('chartKalsel');
        const note = document.getElementById('chartKalselNote');
        if (!canvas) return;
        const t = getChartTheme();
        if (chartInstances.kalsel) chartInstances.kalsel.destroy();

        if (kalselView === '2025') {
            const rows = app.DATA.kalsel2025;
            chartInstances.kalsel = new Chart(canvas, {
                type: 'bar',
                data: {
                    labels: rows.map(d => d.name),
                    datasets: [{
                        label: 'Kasus Baru HIV (2025)',
                        data: rows.map(d => d.val),
                        backgroundColor: rows.map(d => d.isTanbu ? t.barHighlight : t.barDefault),
                        borderRadius: 4
                    }]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        x: {
                            beginAtZero: true,
                            grid: { color: t.grid },
                            ticks: { color: t.ink, font: { family: t.font, size: 11 } },
                            title: { display: true, text: 'Kasus Baru HIV', color: t.ink, font: { family: t.font, size: 11, weight: '700' } }
                        },
                        y: {
                            grid: { display: false },
                            ticks: {
                                color: (ctx) => (ctx.tick && ctx.tick.label && ctx.tick.label.includes('Tanah Bumbu') ? t.focusLabel : t.ink),
                                font: (ctx) => ({
                                    family: t.font,
                                    size: 11,
                                    weight: ctx.tick && ctx.tick.label && ctx.tick.label.includes('Tanah Bumbu') ? '700' : '500'
                                })
                            }
                        }
                    },
                    plugins: { legend: { display: false } }
                }
            });
            if (note) {
                note.textContent = 'Total kasus baru HIV Kalsel: 549 (2023), 690 (2024), dan 632 (2025). Tanah Bumbu berada di peringkat 5 dengan 48 kasus baru pada 2025. Sumber: Dinkes Provinsi Kalsel.';
            }
        } else {
            const top5 = app.DATA.kalselTop5Trend;
            chartInstances.kalsel = new Chart(canvas, {
                type: 'bar',
                data: {
                    labels: top5.labels,
                    datasets: [
                        { label: '2023 (Total: 549)', data: top5.y2023, backgroundColor: t.y2023, borderRadius: 4 },
                        { label: '2024 (Total: 690)', data: top5.y2024, backgroundColor: t.y2024, borderRadius: 4 },
                        { label: '2025 (Total: 632)', data: top5.y2025, backgroundColor: t.y2025, borderRadius: 4 }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: { mode: 'index', intersect: false },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: t.grid },
                            ticks: { color: t.ink, font: { family: t.font, size: 11 } },
                            title: { display: true, text: 'Kasus Baru HIV', color: t.ink, font: { family: t.font, size: 11, weight: '700' } }
                        },
                        x: { grid: { display: false }, ticks: { color: t.ink, font: { family: t.font, size: 11 } } }
                    },
                    plugins: { legend: { position: 'bottom', labels: { color: t.ink, font: { family: t.font, size: 12 }, boxWidth: 12 } } }
                }
            });
            if (note) {
                note.textContent = 'Lonjakan 2024 di Kalsel (549 ke 690, Tanah Bumbu 33 ke 67) didorong perluasan skrining aktif kelompok rentan dan ibu hamil oleh Dinkes Kalsel.';
            }
        }
        setChartStatus('statusChart3', 'ready', '');
    }

    function renderNasionalNapszaChart() {
        const canvas = document.getElementById('chartNasionalNapsza');
        const note = document.getElementById('chartNasionalNapszaNote');
        if (!canvas) return;
        const t = getChartTheme();
        if (chartInstances.nasional) chartInstances.nasional.destroy();

        if (nasionalView === 'cascade') {
            const c = app.DATA.nasionalCascade2025;
            chartInstances.nasional = new Chart(canvas, {
                type: 'bar',
                data: {
                    labels: c.labels,
                    datasets: [
                        { label: 'Capaian Indonesia (2025)', data: c.actual, backgroundColor: t.cascade, borderRadius: 5 },
                        { label: 'Target Nasional (2030)', data: c.target, backgroundColor: t.target, borderRadius: 5 }
                    ]
                },
                options: {
                    indexAxis: 'y',
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: { mode: 'index', intersect: false },
                    scales: {
                        x: {
                            beginAtZero: true,
                            max: 100,
                            grid: { color: t.grid },
                            ticks: { color: t.ink, font: { family: t.font, size: 11 }, callback: v => v + '%' },
                            title: { display: true, text: 'Persentase Capaian (%)', color: t.ink, font: { family: t.font, size: 11, weight: '700' } }
                        },
                        y: { grid: { display: false }, ticks: { color: t.ink, font: { family: t.font, size: 11 } } }
                    },
                    plugins: {
                        legend: { position: 'bottom', labels: { color: t.ink, font: { family: t.font, size: 12 }, boxWidth: 12 } },
                        tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.x}%` } }
                    }
                }
            });
            if (note) {
                note.innerHTML = '<strong>Kemenkes RI (2025):</strong> Dari estimasi ~564.000 ODHIV di Indonesia, sekitar 66% (63–68%) mengetahui statusnya, 67% di antaranya menjalani terapi ARV, dan sekitar 56% (55–56%) mencapai viral load tersupresi menuju target 95-95-95 tahun 2030.';
            }
        } else {
            const n = app.DATA.kalselNapsza;
            chartInstances.nasional = new Chart(canvas, {
                type: 'bar',
                data: {
                    labels: n.years,
                    datasets: [
                        { label: 'Kasus Narkotika (Polda Kalsel)', data: n.cases, backgroundColor: t.napszaCase, borderRadius: 4, yAxisID: 'yCount' },
                        { label: 'Jumlah Tersangka', data: n.suspects, backgroundColor: t.napszaSuspect, borderRadius: 4, yAxisID: 'yCount' },
                        { label: 'Barang Bukti Sabu (kg)', data: n.methKg, backgroundColor: t.napszaKg, borderRadius: 4, yAxisID: 'yKg' }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: { mode: 'index', intersect: false },
                    scales: {
                        yCount: {
                            type: 'linear',
                            position: 'left',
                            beginAtZero: true,
                            grid: { color: t.grid },
                            ticks: { color: t.ink, font: { family: t.font, size: 11 } },
                            title: { display: true, text: 'Kasus / Tersangka', color: t.ink, font: { family: t.font, size: 11, weight: '700' } }
                        },
                        yKg: {
                            type: 'linear',
                            position: 'right',
                            beginAtZero: true,
                            grid: { drawOnChartArea: false },
                            ticks: { color: t.ink, font: { family: t.font, size: 11 } },
                            title: { display: true, text: 'Sabu Disita (kg)', color: t.ink, font: { family: t.font, size: 11, weight: '700' } }
                        },
                        x: { grid: { display: false }, ticks: { color: t.ink, font: { family: t.font, size: 11 } } }
                    },
                    plugins: { legend: { position: 'bottom', labels: { color: t.ink, font: { family: t.font, size: 12 }, boxWidth: 12 } } }
                }
            });
            if (note) {
                note.innerHTML = '<strong>BNNP Kalsel &amp; Tanah Bumbu:</strong> BNNP Kalsel merehabilitasi <strong>2.737</strong> klien (2024) dan mengungkap <strong>24 LKN</strong> (2025). Di Tanah Bumbu, Polres Tanbu rutin menindak jaringan pesisir hingga temuan narkotika jenis baru (NPS <em>cartridge vape</em> etomidate).';
            }
        }
        setChartStatus('statusChart4', 'ready', '');
    }

    function renderAllCharts() {
        if (typeof Chart === 'undefined') {
            const errMsg = 'Pustaka grafik (Chart.js) gagal dimuat. Periksa koneksi internet Anda lalu coba muat ulang.';
            setChartStatus('statusChart1', 'error', errMsg);
            setChartStatus('statusChart2', 'error', errMsg);
            setChartStatus('statusChart3', 'error', errMsg);
            setChartStatus('statusChart4', 'error', errMsg);
            return;
        }
        try {
            renderKecamatanChart();
            renderTrendChart();
            renderKalselChart();
            renderNasionalNapszaChart();
        } catch (err) {
            const errMsg = 'Terjadi kendala saat menggambar grafik. Silakan coba muat ulang.';
            setChartStatus('statusChart1', 'error', errMsg);
            setChartStatus('statusChart2', 'error', errMsg);
            setChartStatus('statusChart3', 'error', errMsg);
            setChartStatus('statusChart4', 'error', errMsg);
        }
    }

    function bindChartControls() {
        document.addEventListener('click', (e) => {
            if (e.target && e.target.matches('[data-retry-charts="true"]')) {
                renderAllCharts();
            }
        });

        const btnKecHivAids = document.getElementById('btnKecHivAids');
        const btnKecWithIms = document.getElementById('btnKecWithIms');
        if (btnKecHivAids && btnKecWithIms) {
            btnKecHivAids.addEventListener('click', () => {
                kecIncludeIms = false;
                btnKecHivAids.setAttribute('aria-pressed', 'true');
                btnKecWithIms.setAttribute('aria-pressed', 'false');
                if (typeof Chart !== 'undefined') renderKecamatanChart();
            });
            btnKecWithIms.addEventListener('click', () => {
                kecIncludeIms = true;
                btnKecWithIms.setAttribute('aria-pressed', 'true');
                btnKecHivAids.setAttribute('aria-pressed', 'false');
                if (typeof Chart !== 'undefined') renderKecamatanChart();
            });
        }

        const btnKalsel2025 = document.getElementById('btnKalsel2025');
        const btnKalselTop5 = document.getElementById('btnKalselTop5');
        if (btnKalsel2025 && btnKalselTop5) {
            btnKalsel2025.addEventListener('click', () => {
                kalselView = '2025';
                btnKalsel2025.setAttribute('aria-pressed', 'true');
                btnKalselTop5.setAttribute('aria-pressed', 'false');
                if (typeof Chart !== 'undefined') renderKalselChart();
            });
            btnKalselTop5.addEventListener('click', () => {
                kalselView = 'top5';
                btnKalselTop5.setAttribute('aria-pressed', 'true');
                btnKalsel2025.setAttribute('aria-pressed', 'false');
                if (typeof Chart !== 'undefined') renderKalselChart();
            });
        }

        const btnViewCascade = document.getElementById('btnViewCascade');
        const btnViewNapsza = document.getElementById('btnViewNapsza');
        if (btnViewCascade && btnViewNapsza) {
            btnViewCascade.addEventListener('click', () => {
                nasionalView = 'cascade';
                btnViewCascade.setAttribute('aria-pressed', 'true');
                btnViewNapsza.setAttribute('aria-pressed', 'false');
                if (typeof Chart !== 'undefined') renderNasionalNapszaChart();
            });
            btnViewNapsza.addEventListener('click', () => {
                nasionalView = 'napsza';
                btnViewNapsza.setAttribute('aria-pressed', 'true');
                btnViewCascade.setAttribute('aria-pressed', 'false');
                if (typeof Chart !== 'undefined') renderNasionalNapszaChart();
            });
        }
    }

    app.Charts = {
        init(kidsModeInitial) {
            isKidsMode = Boolean(kidsModeInitial);
            bindChartControls();
            renderAllCharts();
        },
        setKidsMode(enable) {
            isKidsMode = Boolean(enable);
            if (typeof Chart !== 'undefined') {
                renderAllCharts();
            }
        }
    };
})(window.InfoSehat);
