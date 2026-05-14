// Data Models and State
const ROLES = {
    TATA_USAHA: 'tata-usaha',
    TU_FAK_A: 'tu-fak-a',
    TU_FAK_B: 'tu-fak-b',
    REKTOR: 'rektor',
    WR1: 'wr1',
    SEKRETARIS: 'sekretaris',
    LPPM: 'lppm',
    DEKAN_FAK_B: 'dekan-fak-b',
    KAPRODI_FAK_B: 'kaprodi-fak-b',
    REQUESTER: 'requester',
    PUBLIC: 'public'
};

const STATE = {
    currentRole: ROLES.TATA_USAHA,
    activeTab: 'dashboard',

    // Rich Dummy Data
    letters: [
        { id: '110/UM/V/2026', sender: 'LLDIKTI Wilayah IX', hal: 'Pemberitahuan Akreditasi Institusi', date: '2026-05-10', status: 'Pending', urgency: 'Segera', type: 'Masuk' },
        { id: '111/UM/V/2026', sender: 'Universitas Muhammadiyah Malang', hal: 'MoU Studi Banding', date: '2026-05-09', status: 'In Disposition', urgency: 'Normal', type: 'Masuk' },
        { id: '045/SK/R/2026', sender: 'Internal (Rektorat)', hal: 'SK Pemberhentian dan Pengangkatan Pejabat', date: '2026-05-08', status: 'In Disposition', urgency: 'Rahasia', type: 'Masuk' },
        { id: 'ST-2026-05-001', sender: 'Fakultas Teknik (Bridged Internal)', hal: 'Surat Tugas Pendampingan Akreditasi', date: '2026-05-10', status: 'Pending', urgency: 'Normal', type: 'Masuk' },
        { id: '001/FAK-A/V/2026', sender: 'Internal (Fakultas A)', hal: 'Undangan Rapat Koordinasi Kurikulum', date: '2026-05-10', status: 'Bridged to Fak B', urgency: 'Normal', type: 'Keluar (Bridged)' },
        { id: '002/FAK-A/V/2026', sender: 'Internal (Fakultas A)', hal: 'Tawaran Pertukaran Mahasiswa', date: '2026-05-09', status: 'Bridged to Fak B', urgency: 'Normal', type: 'Keluar (Bridged)' }
    ],
    inbox: [
        { id: '110/UM/V/2026', sender: 'LLDIKTI Wilayah IX', hal: 'Pemberitahuan Akreditasi Institusi', from: 'Tata Usaha', date: '2026-05-10', instruction: 'Mohon disposisi ke lembaga terkait', status: 'Unread', urgency: 'Segera', isRahasia: false, targetRoles: [ROLES.REKTOR, ROLES.SEKRETARIS] },
        { id: '098/UM/IV/2026', sender: 'Kemenag RI', hal: 'Undangan Sosialisasi Beasiswa', from: 'Rektor', date: '2026-05-02', instruction: 'Tindaklanjuti dan tunjuk perwakilan', status: 'Unread', urgency: 'Normal', isRahasia: false, isOverdue: true, targetRoles: [ROLES.WR1] },
        { id: '045/SK/R/2026', sender: 'Internal (Rektorat)', hal: 'Draf SK Pemberhentian Pejabat Terkait Kasus X', from: 'Rektor', date: '2026-05-08', instruction: 'Mohon dipelajari sebelum rapat terbatas', status: 'Unread', urgency: 'Rahasia', isRahasia: true, targetRoles: [ROLES.SEKRETARIS] }, // ONLY visible to Sekretaris
        
        // Fakultas A to Fakultas B Use Case Data
        { id: '001/FAK-A/V/2026', sender: 'Fakultas A', hal: 'Undangan Rapat Koordinasi Kurikulum', from: 'Tata Usaha Fak B', date: '2026-05-10', instruction: 'Mohon arahan disposisi', status: 'Unread', urgency: 'Normal', isRahasia: false, targetRoles: [ROLES.DEKAN_FAK_B] }, // Pending Dekan action
        { id: '002/FAK-A/V/2026', sender: 'Fakultas A', hal: 'Tawaran Pertukaran Mahasiswa', from: 'Dekan Fakultas B', date: '2026-05-09', instruction: 'Tindaklanjuti untuk prodi masing-masing, siapkan kandidat', status: 'Unread', urgency: 'Normal', isRahasia: false, targetRoles: [ROLES.KAPRODI_FAK_B] } // Pending Kaprodi action
    ],
    signatures: [
        { id: 'ST-2026-05-001', type: 'Surat Tugas', hal: 'Surat Tugas Pendampingan Akreditasi Prodi Mesin', requester: 'Fakultas Teknik', date: '2026-05-10', targetRoles: [ROLES.REKTOR, ROLES.WR1] }
    ],
    requests: [
        { id: 'REQ-001', type: 'Surat Tugas', hal: 'Tugas Penelitian LPDP', date: '2026-05-08', status: 'Signed & Distributed' },
        { id: 'REQ-002', type: 'Surat Izin', hal: 'Izin Kegiatan Mahasiswa (BEM)', date: '2026-05-10', status: 'Pending Signature' }
    ],
    trackingHistory: [
        { date: '2026-05-08 09:15', actor: 'Ahmad (Tata Usaha)', action: 'Registered Incoming Letter', note: 'Surat dari LLDIKTI diterima via email.' },
        { date: '2026-05-08 09:20', actor: 'Ahmad (Tata Usaha)', action: 'Routed to Rektor', note: 'Disposisi awal ke pimpinan.' },
        { date: '2026-05-09 10:30', actor: 'Rektor', action: 'Routed to Wakil Rektor I', note: 'Mohon dipelajari dan disiapkan balasan.' },
        { date: '2026-05-10 14:00', actor: 'Wakil Rektor I', action: 'Completed (Diproses)', note: 'Sudah didelegasikan ke BAAK untuk penyusunan berkas.' },
        
        // Tracking History for Fak A -> Fak B -> Dekan -> Kaprodi
        { date: '2026-05-09 08:00', actor: 'Tata Usaha (Fakultas A)', action: 'Registered Outgoing Letter', note: 'Surat 002/FAK-A/V/2026 ditandatangani dan dikirim.' },
        { date: '2026-05-09 08:05', actor: 'System', action: 'Auto-Bridged to Inbox', note: 'Bridged to Fakultas B Tata Usaha.' },
        { date: '2026-05-09 09:30', actor: 'Tata Usaha (Fakultas B)', action: 'Routed to Dekan', note: 'Initial routing to Dekan Fakultas B.' },
        { date: '2026-05-09 13:00', actor: 'Dekan (Fakultas B)', action: 'Routed to Kaprodi', note: 'Tindaklanjuti untuk prodi masing-masing, siapkan kandidat.' }
    ]
};

// Navigation Config
const NAV_CONFIG = {
    [ROLES.TATA_USAHA]: [
        { id: 'dashboard', label: '📊 Dashboard' },
        { id: 'register', label: '📥 Register Surat Masuk' },
        { id: 'upload', label: '📤 Upload Surat Keluar' },
    ],
    [ROLES.TU_FAK_A]: [
        { id: 'dashboard', label: '📊 Dashboard Fak A' },
        { id: 'register', label: '📥 Register Surat Masuk' },
        { id: 'upload', label: '📤 Upload Surat Keluar' },
    ],
    [ROLES.TU_FAK_B]: [
        { id: 'dashboard', label: '📊 Dashboard Fak B' },
        { id: 'register', label: '📥 Register Surat Masuk' },
        { id: 'upload', label: '📤 Upload Surat Keluar' },
    ],
    [ROLES.REKTOR]: [
        { id: 'inbox', label: '📬 Inbox Disposisi' },
        { id: 'signatures', label: '✍️ TTE (E-Sign) Queue' },
        { id: 'history', label: '🕰️ History Tindakan' }
    ],
    [ROLES.WR1]: [
        { id: 'inbox', label: '📬 Inbox Disposisi' },
        { id: 'signatures', label: '✍️ TTE (E-Sign) Queue' },
        { id: 'history', label: '🕰️ History Tindakan' }
    ],
    [ROLES.LPPM]: [
        { id: 'inbox', label: '📬 Inbox Disposisi' },
        { id: 'signatures', label: '✍️ TTE (E-Sign) Queue' },
        { id: 'history', label: '🕰️ History Tindakan' }
    ],
    [ROLES.SEKRETARIS]: [
        { id: 'inbox', label: '📬 Inbox Disposisi' },
        { id: 'signatures', label: '✍️ TTE (E-Sign) Queue' },
        { id: 'history', label: '🕰️ History Tindakan' }
    ],
    [ROLES.KAPRODI_FAK_B]: [
        { id: 'inbox', label: '📬 Inbox Disposisi' },
        { id: 'signatures', label: '✍️ TTE (E-Sign) Queue' },
        { id: 'history', label: '🕰️ History Tindakan' }
    ],
    [ROLES.SEKRETARIS]: [
        { id: 'my-requests', label: '📝 My Requests' },
        { id: 'new-request', label: '➕ New Request' }
    ],
    [ROLES.PUBLIC]: [
        { id: 'tracking', label: '🔍 Document Tracking' }
    ]
};

// DOM Elements
const roleSelect = document.getElementById('role-select');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('main-content');
const modalOverlay = document.getElementById('modal-overlay');
const modalContainer = document.getElementById('modal-container');

// Initialization
function init() {
    roleSelect.addEventListener('change', (e) => {
        STATE.currentRole = e.target.value;
        STATE.activeTab = NAV_CONFIG[STATE.currentRole][0].id;
        renderSidebar();
        renderContent();
    });

    renderSidebar();
    renderContent();
}

// Render Sidebar
function renderSidebar() {
    const items = NAV_CONFIG[STATE.currentRole];
    sidebar.innerHTML = items.map(item => `
        <div class="nav-item ${STATE.activeTab === item.id ? 'active' : ''}" onclick="switchTab('${item.id}')">
            ${item.label}
        </div>
    `).join('');
}

// Switch Tab
window.switchTab = function (tabId) {
    STATE.activeTab = tabId;
    renderSidebar();
    renderContent();
}

// Render Content
function renderContent() {
    mainContent.innerHTML = ''; // clear

    if ([ROLES.TATA_USAHA, ROLES.TU_FAK_A, ROLES.TU_FAK_B].includes(STATE.currentRole)) {
        if (STATE.activeTab === 'dashboard') renderTUDashboard();
        if (STATE.activeTab === 'register') renderTURegister();
        if (STATE.activeTab === 'upload') renderTUUpload();
    } else if ([ROLES.REKTOR, ROLES.WR1, ROLES.SEKRETARIS, ROLES.LPPM, ROLES.DEKAN_FAK_B, ROLES.KAPRODI_FAK_B].includes(STATE.currentRole)) {
        if (STATE.activeTab === 'inbox') renderPejabatInbox();
        if (STATE.activeTab === 'signatures') renderPejabatSignatures();
        if (STATE.activeTab === 'history') renderPejabatHistory();
    } else if (STATE.currentRole === ROLES.REQUESTER) {
        if (STATE.activeTab === 'my-requests') renderRequesterRequests();
        if (STATE.activeTab === 'new-request') renderRequesterNew();
    } else if (STATE.currentRole === ROLES.PUBLIC) {
        if (STATE.activeTab === 'tracking') renderPublicTracking();
    }
}

// --- Views ---

function renderTUDashboard() {
    const html = `
        <h2>Dashboard Tata Usaha</h2>
        <div class="stats-grid">
            <div class="stat-card">
                <h4>Surat Masuk Hari Ini</h4>
                <div class="value">3</div>
            </div>
            <div class="stat-card">
                <h4>Pending Disposisi</h4>
                <div class="value" style="color: var(--danger)">12</div>
            </div>
            <div class="stat-card">
                <h4>Surat Keluar Selesai</h4>
                <div class="value">45</div>
            </div>
        </div>

        <div class="card">
            <h3>Recent Letters Registered</h3>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>No. Surat</th>
                            <th>Sender</th>
                            <th>Hal</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Urgency</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${STATE.letters.map(l => `
                            <tr>
                                <td>${l.id}</td>
                                <td>${l.sender}</td>
                                <td>${l.hal}</td>
                                <td>${l.date}</td>
                                <td><span class="badge ${l.status === 'Pending' ? 'pending' : 'normal'}">${l.status}</span></td>
                                <td><span class="badge ${l.urgency === 'Segera' ? 'segera' : (l.urgency === 'Rahasia' ? 'rahasia' : 'normal')}">${l.urgency}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    mainContent.innerHTML = html;
}

function renderTURegister() {
    const html = `
        <h2>Register Surat Masuk & Disposisi</h2>
        <div class="card" style="max-width: 600px;">
            <form onsubmit="event.preventDefault(); alert('Letter registered and routed!'); switchTab('dashboard');">
                <div class="form-row">
                    <div class="form-group">
                        <label>Nomor Surat</label>
                        <input type="text" placeholder="e.g. 123/EXT/2026" required>
                    </div>
                    <div class="form-group">
                        <label>Tanggal Surat</label>
                        <input type="date" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>Asal Instansi (Sender)</label>
                    <input type="text" placeholder="e.g. Kemendikbud" required>
                </div>
                <div class="form-group">
                    <label>Hal / Isi Ringkas</label>
                    <input type="text" placeholder="Brief subject" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Sifat</label>
                        <select>
                            <option>Biasa</option>
                            <option>Segera</option>
                            <option value="rahasia">Rahasia (Confidential)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Upload File (PDF/Image)</label>
                        <input type="file" required>
                    </div>
                </div>
                
                <hr style="margin: 1.5rem 0; border: none; border-top: 1px solid var(--border);">
                <h3>Initial Routing (Auto-Generates Lembar Disposisi)</h3>
                <p style="margin-bottom: 1rem; color: var(--text-muted); font-size: 0.85rem;">
                    The system will automatically generate a digital Lembar Disposisi for this letter. Select the Top Official to initiate the chain of command.
                </p>
                <div class="form-group">
                    <label>Route To Top Official</label>
                    <select required>
                        <option value="">-- Select Official --</option>
                        <option>Rektor</option>
                        <option>Dekan</option>
                        <option>Ketua Lembaga / Biro</option>
                    </select>
                </div>
                
                <button type="submit" class="btn btn-primary btn-block">Register & Route Letter</button>
            </form>
        </div>
    `;
    mainContent.innerHTML = html;
}

function renderTUUpload() {
    const html = `
        <h2>Upload Surat Keluar for Digital Signature</h2>
        <div class="card" style="max-width: 600px;">
            <p style="margin-bottom: 1.5rem; color: var(--text-muted); font-size: 0.9rem;">
                Upload a finalized outgoing document (e.g., Surat Tugas). The system will route it to the designated official for their digital signature and append a verifiable QR code.
            </p>
            <form onsubmit="event.preventDefault(); alert('Document uploaded, configured, and routed for signature! No printing required.'); switchTab('dashboard');">
                <div class="form-group">
                    <label>Upload PDF Document</label>
                    <input type="file" accept=".pdf" required>
                </div>
                <div class="form-group">
                    <label>Jenis Surat</label>
                    <select>
                        <option>Surat Tugas</option>
                        <option>Surat Undangan</option>
                        <option>Surat Keterangan</option>
                    </select>
                </div>

                <hr style="margin: 1.5rem 0; border: none; border-top: 1px solid var(--border);">
                <h3>Signature Routing & Placement</h3>
                
                <div class="form-group">
                    <label>Signers (Sequential Order)</label>
                    <select multiple required style="height: 80px;" title="Hold Ctrl/Cmd to select multiple">
                        <option value="wr1" selected>1. Wakil Rektor I</option>
                        <option value="rektor" selected>2. Rektor</option>
                        <option value="sekretaris">Sekretaris Universitas</option>
                        <option value="kaprodi">Kepala Prodi</option>
                    </select>
                    <small style="color: var(--text-muted); display: block; margin-top: 0.5rem;">Hold Ctrl/Cmd to select multiple. Simulated drag-to-reorder.</small>
                </div>
                
                <div class="form-group">
                    <label>PDF Field Placement (Drag & Drop preview)</label>
                    <div style="border: 2px dashed var(--border); padding: 2.5rem; text-align: center; background: #fafafa; border-radius: 4px; position: relative;">
                        <span style="font-size: 2rem;">📄</span><br>
                        <em>PDF Visual Preview Area</em><br>
                        <small style="color: var(--text-muted);">[Drag & Drop Signature Boxes Here]</small>
                        <div style="position: absolute; bottom: 20px; right: 20px; border: 1px solid var(--primary); padding: 5px; background: rgba(37, 99, 235, 0.1); font-size: 0.7rem; color: var(--primary);">
                            Signature Box: Wakil Rektor I
                        </div>
                        <div style="position: absolute; bottom: 20px; left: 20px; border: 1px solid var(--primary); padding: 5px; background: rgba(37, 99, 235, 0.1); font-size: 0.7rem; color: var(--primary);">
                            Signature Box: Rektor
                        </div>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary btn-block">Configure & Request Signatures</button>
            </form>
        </div>
    `;
    mainContent.innerHTML = html;
}

function renderPejabatInbox() {
    // Filter logic: Check if role is in targetRoles
    const filteredInbox = STATE.inbox.filter(letter => {
        return letter.targetRoles.includes(STATE.currentRole);
    });

    const html = `
        <h2>Inbox Disposisi</h2>
        <div class="card">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>No. Surat</th>
                            <th>Sender</th>
                            <th>Hal</th>
                            <th>Routed By</th>
                            <th>Urgency / Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredInbox.length === 0 ? '<tr><td colspan="6">No pending disposisi.</td></tr>' : filteredInbox.map((l, idx) => `
                            <tr>
                                <td>${l.id}</td>
                                <td>${l.sender}</td>
                                <td>
                                    <strong>${l.hal}</strong><br>
                                    <small style="color:var(--text-muted)">Catatan: ${l.instruction}</small>
                                </td>
                                <td>${l.from}</td>
                                <td>
                                    ${l.isRahasia ? '<span class="badge rahasia">RAHASIA</span>' : ''}
                                    ${l.isOverdue ? '<span class="badge overdue">OVERDUE (3 Days)</span>' : ''}
                                    ${!l.isRahasia && !l.isOverdue ? `<span class="badge ${l.urgency === 'Segera' ? 'segera' : 'normal'}">${l.urgency}</span>` : ''}
                                </td>
                                <td>
                                    <button class="btn btn-primary" onclick="openDisposisiModal('${l.id}')">Action</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    mainContent.innerHTML = html;
}

function renderPejabatSignatures() {
    const filteredQueue = STATE.signatures.filter(sig => sig.targetRoles.includes(STATE.currentRole));

    const html = `
        <h2>TTE (E-Sign) Queue</h2>
        <p style="margin-bottom: 1.5rem; color: var(--text-muted);">Documents awaiting your digital signature.</p>
        <div class="card">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Document ID</th>
                            <th>Type</th>
                            <th>Hal</th>
                            <th>Requested By</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filteredQueue.length === 0 ? '<tr><td colspan="5">No documents to sign.</td></tr>' : filteredQueue.map((s, idx) => `
                            <tr>
                                <td>${s.id}</td>
                                <td>${s.type}</td>
                                <td>${s.hal}</td>
                                <td>${s.requester}</td>
                                <td>
                                    <button class="btn btn-success" style="background-color: var(--success); color: white;" onclick="signDocument('${s.id}')">Review & Sign</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    mainContent.innerHTML = html;
}

window.signDocument = function (id) {
    alert(`Applying digital signature to document ${id}...\nA unique verifiable QR Code has been securely appended to the PDF.\nDocument is finalized without printing, and automatically bridged to the target unit's inbox.`);
    STATE.signatures = STATE.signatures.filter(s => s.id !== id);
    renderContent();
}

function renderPejabatHistory() {
    mainContent.innerHTML = `
        <h2>History Tindakan</h2>
        <div class="card">
            <p><strong>110/UM/V/2026</strong> - Diproses (Forwarded to BAAK-DI) - <em>Today at 14:00</em></p>
        </div>
    `;
}

function renderRequesterRequests() {
    const html = `
        <h2>My Letter Requests</h2>
        <div class="card">
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Req ID</th>
                            <th>Type</th>
                            <th>Hal</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${STATE.requests.map(r => `
                            <tr>
                                <td>${r.id}</td>
                                <td>${r.type}</td>
                                <td>${r.hal}</td>
                                <td>${r.date}</td>
                                <td><span class="badge ${r.status.includes('Pending') ? 'pending' : 'normal'}">${r.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    mainContent.innerHTML = html;
}

function renderRequesterNew() {
    mainContent.innerHTML = `
        <h2>New Request</h2>
        <div class="card" style="max-width: 600px;">
            <p style="margin-bottom: 1.5rem; color: var(--text-muted); font-size: 0.9rem;">Submit a request for an internal letter or authorization.</p>
            <form onsubmit="event.preventDefault(); alert('Request submitted!'); switchTab('my-requests');">
                <div class="form-group">
                    <label>Jenis Permintaan</label>
                    <select>
                        <option>Surat Tugas / SPPD</option>
                        <option>Surat Izin Penelitian</option>
                        <option>SK Pembimbing</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Keperluan / Hal</label>
                    <textarea rows="3" required></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Submit Request</button>
            </form>
        </div>
    `;
}

function renderPublicTracking() {
    const html = `
        <h2>Document Tracking</h2>
        <div class="card" style="max-width: 600px;">
            <form onsubmit="event.preventDefault(); document.getElementById('tracking-result').style.display='block';">
                <div class="form-row" style="align-items: flex-end;">
                    <div class="form-group" style="margin-bottom: 0;">
                        <label>Enter Reference Number or Scan QR</label>
                        <input type="text" placeholder="e.g. 110/UM/V/2026" required value="110/UM/V/2026">
                    </div>
                    <button type="submit" class="btn btn-primary">Track</button>
                </div>
            </form>
        </div>
        
        <div id="tracking-result" class="card" style="display: none; max-width: 600px;">
            <h3>Routing History: 002/FAK-A/V/2026</h3>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Subject: Tawaran Pertukaran Mahasiswa (Cross-Faculty Flow)</p>
            
            <div class="timeline">
                ${STATE.trackingHistory.slice(4).map(entry => `
                    <div class="timeline-item">
                        <div class="timeline-dot"></div>
                        <div class="timeline-content">
                            <div class="timeline-date">${entry.date}</div>
                            <div class="timeline-title">${entry.actor} &mdash; ${entry.action}</div>
                            <div class="timeline-note">"${entry.note}"</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <hr style="margin: 2rem 0; border: none; border-top: 1px solid var(--border);">
            
            <h3>Routing History: 110/UM/V/2026</h3>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Subject: Pemberitahuan Akreditasi Institusi</p>
            
            <div class="timeline">
                ${STATE.trackingHistory.slice(0, 4).map(entry => `
                    <div class="timeline-item">
                        <div class="timeline-dot"></div>
                        <div class="timeline-content">
                            <div class="timeline-date">${entry.date}</div>
                            <div class="timeline-title">${entry.actor} &mdash; ${entry.action}</div>
                            <div class="timeline-note">"${entry.note}"</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    mainContent.innerHTML = html;
}

// Modal Logic
window.openDisposisiModal = function (id) {
    const letter = STATE.inbox.find(l => l.id === id);
    if (!letter) return;

    const html = `
        <div class="modal-header">
            <h3>Disposisi Action: ${letter.id}</h3>
            <button class="close-btn" onclick="closeModal()">&times;</button>
        </div>
        <div style="margin-bottom: 1.5rem; padding: 1rem; background: #f3f4f6; border-radius: 4px; font-size: 0.875rem;">
            <strong>Hal:</strong> ${letter.hal}<br>
            <strong>From:</strong> ${letter.from}<br>
            <strong>Instruction:</strong> ${letter.instruction}
        </div>
        <form onsubmit="event.preventDefault(); submitDisposisi('${letter.id}');">
            <div class="form-group">
                <label>Pilih Tindakan</label>
                <div class="disposisi-checkboxes">
                    <label class="checkbox-label"><input type="checkbox"> Diproses</label>
                    <label class="checkbox-label"><input type="checkbox"> Ditindaklanjuti</label>
                    <label class="checkbox-label"><input type="checkbox"> Diberi Pertimbangan</label>
                    <label class="checkbox-label"><input type="checkbox"> Diarsipkan</label>
                </div>
            </div>
            <div class="form-group">
                <label>Catatan / Instruksi</label>
                <textarea rows="3" placeholder="Tulis instruksi..."></textarea>
            </div>
            <div class="form-group">
                <label>Teruskan Ke (Optional)</label>
                <select>
                    <option value="">-- Selesai di sini --</option>
                    <option>Kepala Prodi</option>
                    <option>Sekretaris Universitas</option>
                </select>
            </div>
            <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <button type="button" class="btn btn-secondary" style="flex:1" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary" style="flex:1">Simpan Tindakan</button>
            </div>
        </form>
    `;
    modalContainer.innerHTML = html;
    modalOverlay.classList.add('active');
}

window.closeModal = function () {
    modalOverlay.classList.remove('active');
}

window.submitDisposisi = function (id) {
    alert('Disposisi updated successfully!\nAudit trail (RoutingLog) has been permanently appended.');
    STATE.inbox = STATE.inbox.filter(l => l.id !== id);
    closeModal();
    renderContent();
}

// Boot up
init();
