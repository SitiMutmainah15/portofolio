const projects = [
    {
        type: 'web',
        art: 'pos',
        name: [
            'Sistem Informasi POS',
            'POS Information System'
        ],
        role: 'Full-Stack Web Developer',
        year: '2025',
        tags: ['Laravel', 'MySQL'],

        problem: [
            'Pencatatan transaksi, stok, dan laporan penjualan dua outlet Morojoyo belum terintegrasi sehingga pemantauan operasional terpusat sulit.',
            'Transaction, inventory and sales records across two Morojoyo outlets were not integrated, making central monitoring difficult.'
        ],

        desc: [
            'Sistem POS berbasis web untuk transaksi penjualan, pengelolaan stok, pencatatan pengeluaran, serta pemantauan omzet dan kinerja tiap outlet secara terpusat.',
            'A web-based POS for sales, inventory, expense recording and centralized monitoring of each outlet’s revenue and performance.'
        ],

        tasks: [
            [
                'Pengembangan frontend dan backend.',
                'Integrasi basis data dengan aplikasi.'
            ],
            [
                'Frontend and backend development.',
                'Database integration.'
            ]
        ]
    },

    {
        type: 'mobile',
        art: 'mobile',
        name: [
            'EcoPlant AI',
            'EcoPlant AI'
        ],
        role: 'Project Manager & Flutter Mobile Developer',
        year: '2026',
        tags: ['Flutter', 'Machine Learning'],

        problem: [
            'Perubahan warna dan pola daun pisang dapat menunjukkan penyakit, tetapi identifikasi visual tidak selalu mudah.',
            'Changes in banana leaf color and patterns can indicate disease, but visual identification is not always easy.'
        ],

        desc: [
            'Aplikasi Flutter yang dirancang untuk identifikasi awal kondisi daun pisang melalui citra digital dan machine learning: Healthy, Cordana, Pestalotiopsis, dan Sigatoka.',
            'A Flutter application designed for initial banana leaf condition identification using digital images and machine learning: Healthy, Cordana, Pestalotiopsis and Sigatoka.'
        ],

        tasks: [
            [
                'Pengembangan aplikasi dengan Flutter.',
                'Perencanaan, pembagian tugas dan pemantauan proyek.'
            ],
            [
                'Application development with Flutter.',
                'Project planning, task allocation and progress monitoring.'
            ]
        ]
    },

    {
        type: 'web',
        art: 'lab',
        name: [
            'Sistem Informasi Laboratorium Software Engineering',
            'Software Engineering Laboratory Information System'
        ],
        role: 'Web Developer & System Analyst',
        year: '2025',
        tags: ['PHP', 'PostgreSQL', 'Bootstrap'],

        problem: [
            'Informasi profil, personel dan kegiatan laboratorium belum terintegrasi; pendaftaran anggota SE Geeks masih manual.',
            'Laboratory profiles, personnel and activities were not integrated; SE Geeks registration was still manual.'
        ],

        desc: [
            'Sistem informasi web untuk publikasi informasi, pengelolaan personel dan artikel, serta pendaftaran anggota SE Geeks secara terpusat.',
            'A web information system for publishing information, managing personnel and articles, and centralizing SE Geeks registration.'
        ],

        tasks: [
            [
                'Wawancara kebutuhan dan perancangan sistem.',
                'Login, dashboard pengguna dan admin, serta pengaturan admin.',
                'Integrasi, pengujian, debugging dan deployment.'
            ],
            [
                'Requirements interviews and system design.',
                'Login, user and admin dashboards, admin settings.',
                'Integration, testing, debugging and deployment.'
            ]
        ]
    },

    {
        type: 'security',
        art: 'security',
        name: [
            'Sistem Monitoring Keamanan Jaringan',
            'Network Security Monitoring & Alert System'
        ],
        role: 'Academic Project',
        year: '2026',

        tags: [
            'Linux',
            'Docker',
            'DVWA',
            'ELK Stack'
        ],

        problem: [
            'Aktivitas serangan pada aplikasi web perlu dipantau agar dapat diketahui lebih awal. Pemantauan log secara manual dapat menyulitkan proses identifikasi aktivitas mencurigakan.',
            'Web application attacks need to be monitored for early detection. Manual log monitoring can make identifying suspicious activity difficult.'
        ],

        desc: [
            'Sistem monitoring keamanan menggunakan ELK Stack untuk mendeteksi aktivitas serangan XSS pada lingkungan pengujian DVWA dan mengirimkan notifikasi keamanan melalui Telegram.',
            'A security monitoring system using ELK Stack to detect XSS attack activity in a DVWA testing environment and send security alerts through Telegram.'
        ],

        tasks: [
            [
                'Konfigurasi lingkungan pengujian menggunakan Docker.',
                'Melakukan simulasi serangan XSS pada DVWA.',
                'Mengumpulkan log menggunakan Logstash dan Elasticsearch.',
                'Melakukan monitoring dan analisis log melalui Kibana.',
                'Membuat aturan deteksi aktivitas serangan XSS.',
                'Mengintegrasikan notifikasi keamanan melalui Telegram.',
                'Melakukan pengujian dan dokumentasi hasil.'
            ],
            [
                'Configuring the testing environment using Docker.',
                'Simulating XSS attacks on DVWA.',
                'Collecting logs using Logstash and Elasticsearch.',
                'Monitoring and analyzing logs through Kibana.',
                'Creating XSS attack detection rules.',
                'Integrating security alerts through Telegram.',
                'Testing and documenting the results.'
            ]
        ]
    }
];


// Riwayat pendidikan dan pengalaman

const events = [
    [
        '2024 – now',
        'Politeknik Negeri Malang',
        'D-IV Teknik Informatika / GPA 3.68',
        'Semester 5 · Diterima jalur SNBT 2024.',
        'Fifth semester · Admitted through SNBT 2024.'
    ],

    [
        '2024 – now',
        'UKM Bhakti Karya Mahasiswa',
        'Community Service Department',
        'Penanggung jawab humas, pemateri dan pembawa acara program kerja.',
        'Public relations lead, speaker and event host.'
    ],

    [
        '2022 / Jun – Dec',
        'Selecta Grafika',
        'Graphic Designer & Customer Service',
        'Desain digital printing dengan CorelDRAW, Adobe dan Canva; konsultasi pelanggan, pemesanan dan revisi desain.',
        'Digital printing design using CorelDRAW, Adobe and Canva; customer consultation, orders and design revisions.'
    ],

    [
        '2021 – 2024',
        'SMK Negeri 1 Rembang',
        'Teknik Komputer dan Jaringan',
        'Peringkat pertama siswa eligible angkatan TKJ 2024.',
        'Ranked first among eligible students in the 2024 computer and network engineering cohort.'
    ]
];


// Keahlian
const skills = [
    [
        'Pemrograman & Pengembangan Aplikasi',
        'Programming & Application Development',
        'Python, Java, JavaScript, PHP, Dart, HTML, CSS, Laravel, React.js, Flutter, Tailwind CSS, Bootstrap, REST API.'
    ],
    [
        'Jaringan Komputer',
        'Computer Networking',
        'Cisco Paket Tracer, MikroTik, TCP/IP, IPv4, IPv6, IP Address Configuration, DHCP Server & Client, Routing, NAT, Firewall, Hotspot, VLAN, DNS, LAN, Bandwidth Management, Network Troubleshooting.'
    ],
    [
        'Infrastruktur IT & Administrasi Sistem',
        'IT Infrastructure & System Administration',
        'Linux, Debian, SSH, VirtualBox, Computer Hardware.'
    ],
    [
        'Keamanan Jaringan',
        'Network Security',
        'MikroTik Firewall, DVWA, XSS Testing, ELK Stack.'
    ],
    [
        'Basis Data & Integrasi Data',
        'Database & Data Integration',
        'MySQL, PostgreSQL, SQL, Database Design, Pentaho Data Integration, ETL.'
    ],
    [
        'Analisis Data & Machine Learning',
        'Data Analytics & Machine Learning',
        [
            'Power BI, Pandas, NumPy, dan Scikit-learn, Random Forest, SVM, Data Preprocessing, Model Evaluation.',
            'Power BI, Pandas, NumPy, Scikit-learn, Random Forest, SVM, Data Preprocessing, Model Evaluation.'
        ]
    ],
    [
        'Tools & Teknologi',
        'Tools & Technologies',
        'Git, GitHub, Figma, CorelDRAW, Canva, Jupyter Notebook, Google Colab, Microsoft Excel, Google Sheets, Postman.'
    ],
    [
        'Kemampuan Interpersonal',
        'Interpersonal Skills',
        [
            'Kerja sama tim, komunikasi, pemecahan masalah, manajemen waktu baik, cepat beradaptasi.',
            'Teamwork, communication, problem-solving, time management, adaptability.'
        ]
    ],
    [
        'Bahasa',
        'Languages',
        [
            'Bahasa Indonesia (Aktif), Bahasa Inggris (Dasar).',
            'Indonesian (Active), English (Basic).'
        ]
    ]
];

export { projects, events, skills };