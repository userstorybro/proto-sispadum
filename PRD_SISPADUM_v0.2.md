# Product Requirements Document (PRD)
# SISPADUM — Sistem Informasi Persuratan dan Administrasi Umum
### Refined v0.2 — Based on Real UM Makassar Administrative Documents & Routing Knowledge

---

## Document Header

| Field | Value |
|---|---|
| **Feature Name** | SISPADUM — Sistem Informasi Persuratan dan Administrasi Umum |
| **Status** | Draft |
| **Owner** | Product Manager / IT Division |
| **Created** | 2026-05-10 |
| **Refined** | 2026-05-10 (v0.3) |
| **Target Ship** | TBD |
| **Version** | 0.3 |

> **v0.3 Refinement Notes:** This revision aligns the routing logic and SLAs strictly with the **SOP_Disposisi_Surat_UM_Palu.md** document. Key changes include clarifying that the system auto-generates the digital Lembar Disposisi (no manual upload by Tata Usaha), correcting the initiator of disposition actions (Pejabat, not Tata Usaha), and integrating the official time limits (1x24 hours for disposition, 2 working days for execution).
>
> **v0.2 Refinement Notes:** This revision incorporates insights from two new sources:
> 1. **LOKA KARYA UM MAKASSAR.pdf** — A real official correspondence packet from UM Makassar (April 2026), including an invitation letter (Surat Undangan), two Lembar Disposisi from Universitas Muhammadiyah Palu, and a Surat Tugas. This reveals the actual document types, approval hierarchy, and disposisi workflow used in Muhammadiyah university administration.
> 2. **routing_knowledge.txt** — Domain knowledge explaining the "disposisi" concept, routing workflows, and best practices for document routing in Indonesian office administration.

---

## §1 — Problem Statement

Incoming and outgoing correspondence in Muhammadiyah campus administration currently flows through physical paper documents — including multi-step Lembar Disposisi sheets that are routed manually between the Rektor, Wakil Rektor 1-4, Sekretaris Universitas, and decentralized unit heads (BAADI, LPPM, LPM, Biro Kepegawaian, Faculties, dll) for action instructions. Because each unit operates its own decentralized Tata Usaha, inter-department routing causes severe delays, lost disposition sheets, untraceable action items, and no accountability for follow-up deadlines. With SISPADUM, every letter — whether incoming from external parties or internally routed between faculties — must be digitally received, dispositioned, tracked, acted upon, and archived without any physical paper exchange.

---

## §2 — Goals & Success Criteria

**Goal**

Replace the entire paper-based Lembar Disposisi and surat workflow with a digital system so that every letter is registered, routed to the correct pejabat (official), acted on with clear disposition instructions, and archived — with full traceability at every step.

**Success Criteria**

- A Tata Usaha (administrator) can receive an incoming letter for their specific decentralized unit, register it, and issue a digital Lembar Disposisi to their unit's pejabat within the same session.
- A pejabat (e.g., Wakil Rektor I, Dekan, LPPM head) can view all letters routed to them, read the disposition instructions, and mark their action (Diproses / Ditindaklanjuti / Diarsipkan / etc.) from their dashboard.
- An outgoing letter (e.g., Surat Tugas) is created outside the system (strictly as a PDF) and uploaded. The Tata Usaha uses a drag-and-drop interface to place signature/date fields and assigns registered Pejabat as signers.
- **Strict Separation:** The "Routing/Disposisi" workflow (for acting on incoming letters) and the "Document Signing" workflow (for approving outgoing letters) are treated as two distinct, strictly separated core workflows.
- Any letter can be tracked by document reference number or QR Code and returns its current routing step and action status within 3 seconds.
- The complete disposition history (who routed it, to whom, when, with what instruction) is auditable for any letter.
- All completed letters are archived and retrievable by: document number, sender, date, hal/isi surat, and letter type.

---

## §3 — Non-Goals

**This product does NOT:**

- Replace the campus academic system (grades, transcripts, academic records, attendance).
- Handle financial transactions, tuition, or payroll.
- Provide real-time chat or messaging between officials.
- Support multi-campus federation (e.g., UM Makassar routing directly into UM Palu's system) in v1 — each campus operates its own SISPADUM instance.
- Automate the content or decision of a disposition — the system routes the letter; the pejabat writes the disposition instruction.
- Integrate with external government portals (e.g., SRIKANDI/e-Office Kemendikbud) in v1.

**Deferred to next iteration:**

- Inter-campus digital correspondence (e.g., UM Makassar sends a digital surat directly into UM Palu's SISPADUM inbox).
- Mobile native app (Android/iOS) with push notifications — v1 ships as a responsive PWA.
- AI-assisted disposition suggestion based on letter content and historical routing patterns.
- Legally binding digital signature integration (e.g., PeruriSign / BSSN-certified e-sign).
- Bulk letter generation for mass-distribution announcements.

---

## §4 — User Stories

### As a Tata Usaha (Decentralized Unit Administrator)

- As a **Tata Usaha**, I want to **view and manage only the correspondence belonging to my specific organizational unit** so that **I am not overwhelmed by or accessing letters from other faculties**.

- As a **Tata Usaha**, I want to **register an incoming letter (surat masuk) with a document number, date received, sender, and hal/isi surat** so that **the letter is formally logged before being dispositioned**.
  - Edge: If the same document number already exists, the system shall warn of a duplicate before allowing registration.

- As a **Tata Usaha**, I want the **system to automatically generate the digital Lembar Disposisi** upon registering a letter, and I want to **route it directly to the Top Official (e.g., Rektor or Dekan)** so that **the formal chain of command is initiated without me uploading any physical disposisi form or selecting action instructions**.

- As a **Tata Usaha**, I want to **upload an outgoing letter document (strictly as a PDF)** so that **it can be prepared for digital signature**.
- As a **Tata Usaha**, I want to **drag and drop signature boxes, initials, dates, checkboxes, and text fields onto the PDF preview** so that **signers know exactly where to apply their digital signature/QR code**.
- As a **Tata Usaha**, I want to **assign registered Pejabat as signers ("Just Me", "Me + Others", "Just Others") and set a signing order** so that **multi-party approvals are handled sequentially**.
- As a **Tata Usaha**, I want to **send the signature request** so that **assigned signers receive an automated email link to review and sign**.

- As a **Tata Usaha**, I want to **log a tembusan (copy) list for any outgoing letter** so that **all CC recipients are tracked in the system**.

- As a **Tata Usaha**, I want an **internal outgoing letter (Surat Keluar) signed by my Pejabat to automatically bridge into the target unit's Tata Usaha inbox** so that **inter-department correspondence is instant and paperless**.

### As a Pejabat (Rektor / Wakil Rektor / Dekan / Unit Head)

- As a **pejabat**, I want to **receive an email link for a signature request and open the document review interface**.
- As a **pejabat**, I want to **approve and sign the document, which automatically places my unique, verifiable QR Code at the designated signature box**, so that **my approval is permanently recorded with an audit trail**.

- As a **pejabat**, I want to **see all letters currently in my routing queue with their hal/isi surat, sender, date received, and urgency level (Segera / Rahasia)** so that **I can prioritize which letters to act on first**.

- As a **pejabat**, I want to **add my disposition note/catatan (e.g., "Buat surat tugas 1. WR I & Rektor")**, **select the disposition action(s) from a checklist**, and **select the next routing target** (e.g., forward to Sekretaris, Warek II, Warek III) so that **the letter continues its routing chain correctly**.
  - Disposition actions: Diproses, Ditindaklanjuti, Dibuatkan surat tugas/izin, Diketahui, Digandakan, Diedarkan, Diarsipkan, Dibuatkan laporan.

- As a **pejabat**, I want to **mark a letter as "Diteruskan ke Warek II / III / IV" or to any specific unit** so that **the system automatically routes it to the next person's inbox**.

- As a **Rektor**, I want to **have a "For my review → Process" flow** where the letter first lands in my inbox and I route it to the correct Wakil Rektor with my disposition note** so that **the chain of command is preserved digitally exactly as it is on paper**.

### As a Staff / Lecturer (Letter Requester)

- As a **staff member or lecturer**, I want to **submit a request for an internal letter (e.g., Surat Tugas, Surat Izin Penelitian, SK Pembimbing)** so that **I don't have to physically visit the administration office**.
  - Edge: If required attachments are missing, the system shows a checklist of what is needed before allowing submission.
  - Edge: If my request is rejected, I receive a notification with the Tata Usaha's rejection reason.

- As a **requester**, I want to **track the status of my letter request by document number or QR Code** so that **I know exactly which pejabat currently holds it and what action has been taken**.

- As a **requester**, I want to **download the final, approved letter as a PDF** so that **I can submit it to external parties**.

### As a System Administrator (Super Admin)

- As a **super admin**, I want to **manage the organizational structure** (units, jabatan hierarchy, routing rules per letter type) so that **the disposition routing logic always reflects the campus's real org chart**.

- As a **super admin**, I want to **manage digital signature settings and routing rules** so that **uploaded documents are processed securely and correctly**.

---

## §5 — Functional Requirements

| ID | Requirement |
|---|---|
| **FR-01** | The system shall allow Tata Usaha to register an incoming letter (surat masuk) with: document number (auto-generated or manual), date received, urgency flag (Segera / Rahasia), sender name, sender institution, hal/isi surat, and optional file attachment (scanned letter). |
| **FR-02** | The system shall automatically generate a system-native digital Lembar Disposisi for every registered incoming letter. Tata Usaha shall only need to select the initial top official (e.g., Rektor) to receive the letter, without uploading any physical disposisi forms. |
| **FR-03** | The system shall route the letter and its auto-generated Lembar Disposisi to the inbox of the designated initial official immediately upon submission. |
| **FR-04** | The system shall allow a pejabat to fill out the digital Lembar Disposisi from their inbox by: selecting one or more next recipient pejabat, selecting one or more disposition action(s) from a standardized checklist, and writing a free-text disposition note/catatan. |
| **FR-05** | The system shall support multi-hop routing chains — a letter can pass through multiple pejabat sequentially (e.g., Rektor → Wakil Rektor I → Sekretaris) and each hop is recorded. |
| **FR-06** | The system shall mark a Lembar Disposisi step as complete when the pejabat takes an explicit action (selects a disposition action and optionally adds a catatan). |
| **FR-07** | The system shall allow Tata Usaha to upload outgoing letters (surat keluar) strictly in PDF format. |
| **FR-07b** | The system shall provide a visual drag-and-drop editor for Tata Usaha to place signature fields, dates, checkboxes, and text boxes with absolute X/Y coordinate mapping to the PDF pages. |
| **FR-07c** | The system shall allow Tata Usaha to assign one or more registered Pejabat to the signature fields, configure a sequential signing order, and dispatch the signing request. |
| **FR-08** | The system shall support applying digital signatures by authorized pejabat. Upon approval, the system shall permanently stamp a unique QR Code onto the PDF at the exact coordinates defined by the Tata Usaha. |
| **FR-08b** | The system shall automatically route a digitally signed internal outgoing letter (Surat Keluar) from Unit A directly into the incoming queue of Unit B's Tata Usaha. The letter shall retain its original Nomor Surat as the reference number in Unit B. |
| **FR-09** | The system shall generate a unique document reference number and QR Code for every registered surat masuk and every registered surat keluar. |
| **FR-10** | The system shall allow any authenticated user to scan or enter a document reference number/QR Code and view the letter's current routing step, all completed disposition actions, and the complete routing history. |
| **FR-11** | The system shall send in-app and email notifications when: (a) a letter is routed to a pejabat's inbox, (b) a disposition step is completed, (c) a letter request is approved or rejected. |
| **FR-12** | The system shall enforce role-based access control (RBAC) — each user can only see letters routed to their role/unit; requesters can only see their own requests. |
| **FR-13** | The system shall support a "Tembusan" (CC) field on outgoing letters — all tembusan recipients can view the letter but cannot act on the disposition chain. |
| **FR-14** | The system shall allow marking letters with urgency levels: **Segera** (urgent) and **Rahasia** (confidential). Rahasia letters shall only be visible to the Tata Usaha and the explicitly designated recipients. |
| **FR-15** | The system shall provide an admin dashboard showing: total surat masuk today, pending disposition items per pejabat, overdue items (violating SOP SLAs: > 1x24 hours for disposisi, > 2 working days for action), total surat keluar this month. |
| **FR-16** | The system shall allow letters to be archived with the following closure actions: Diarsipkan (archived), and store the final letter document or reference for retrieval. |
| **FR-17** | The system shall log all routing transitions with: actor identity, timestamp, action taken, catatan/note, and routing target — as a permanent, non-deletable audit trail. |
| **FR-18** | The system shall return a descriptive error if a form is submitted with missing required fields, specifying each missing field by name. |
| **FR-19** | The system shall allow a pejabat to view their complete disposition history — all letters they have acted on — filterable by date range and letter type. |
| **FR-20** | The system shall track SLA deadlines per SOP (1x24 hours for disposition steps, 2 working days for execution/tindak lanjut, 1 working day for Surat Tugas generation) and flag items as overdue if deadlines are missed. |

---

## §6 — Data Model

### Core Entities

**User**
```
id              UUID, PK
name            varchar(255)     — full name
email           varchar(255)     — campus email, unique
nbm             varchar(50)      — Nomor Baku Muhammadiyah (staff ID)
nim             varchar(50)      — student ID (nullable for staff)
role            enum             — [student, lecturer, staff, tata_usaha, pejabat, super_admin]
jabatan         varchar(255)     — e.g., "Wakil Rektor 1", "Kabag Pendidikan"
unit_id         UUID, FK         — organizational unit the user belongs to
created_at      timestamp
```

**OrganizationalUnit**
```
id              UUID, PK
name            varchar(255)     — e.g., "Biro Akademik, Data & Informasi", "LPPM", "Fakultas Teknik"
parent_unit_id  UUID, FK, null   — for hierarchical org chart
type            enum             — [universitas, fakultas, lembaga, unit, biro]
```

**LetterType**
```
id              UUID, PK
name            varchar(255)     — e.g., "Surat Tugas", "Surat Undangan", "SK Pembimbing"
direction       enum             — [masuk (incoming), keluar (outgoing)]
nomor_format    varchar(255)     — e.g., "{seq}/TGS/{unit}/{month}/{year}"
required_fields JSON             — list of required form fields for this letter type
created_at      timestamp
```

**Letter**
```
id              UUID, PK
nomor_surat     varchar(255)     — official document number, unique, indexed
qr_code         varchar(255)     — unique QR identifier, indexed
letter_type_id  UUID, FK         — references LetterType
direction       enum             — [masuk, keluar]
hal_isi         text             — subject/content summary
sender_name     varchar(255)     — for masuk: external sender name
sender_inst     varchar(255)     — for masuk: sender institution
urgency         enum             — [normal, segera, rahasia]
status          enum             — [registered, in_disposition, in_progress, completed, archived]
requester_id    UUID, FK, null   — if initiated by internal staff request
file_path       varchar(500)     — scanned incoming letter or uploaded outgoing letter
tanggal_surat   date             — date on the letter itself
tanggal_terima  date             — date received (for masuk)
tembusan        JSON             — array of tembusan recipient names/units
created_by      UUID, FK         — references User (Tata Usaha who registered it)
created_at      timestamp
updated_at      timestamp
```

**DisposisiSheet**
```
id              UUID, PK
letter_id       UUID, FK         — references Letter
issued_by       UUID, FK         — references User (Tata Usaha or pejabat who routed)
step            integer          — routing hop number (1 = first disposition)
status          enum             — [pending, acted, forwarded, closed]
created_at      timestamp
```

**DisposisiRecipient**
```
id              UUID, PK
disposisi_id    UUID, FK         — references DisposisiSheet
recipient_id    UUID, FK         — references User (pejabat)
actions         JSON             — array of selected disposition actions (e.g., ["Diproses", "Dibuatkan surat tugas"])
catatan         text             — free-text note from the routing pejabat
next_routing_to UUID, FK, null   — references User (for further forwarding)
acted_at        timestamp, null  — when the recipient took action
acted_action    enum, null       — [acknowledged, forwarded, completed, archived]
```

**RoutingLog**
```
id              UUID, PK
letter_id       UUID, FK         — references Letter
actor_id        UUID, FK         — references User
from_unit       varchar(255)     — source unit/role label
to_unit         varchar(255)     — destination unit/role label
action          varchar(255)     — human-readable action taken
catatan         text             — disposition note at this step
timestamp       timestamp        — immutable, non-deletable
```

### Schema Changes (New Tables)
- `users`, `organizational_units`, `letter_types`, `letters`, `disposisi_sheets`, `disposisi_recipients`, `routing_logs`, `document_fields`, `signature_requests`

---

## §7 — Integration Points

### Internal Systems

- **Auth Service**: Campus SSO (LDAP/Active Directory) or local JWT auth. Role + jabatan + unit are loaded on login and determine inbox scope.
- **Notification Service**: Email + in-app alerts triggered on: new disposisi received, action completed, overdue reminders. Background queue (e.g., Redis + worker).
- **Digital Signature Service**: Service to append digital signatures and verifiable QR codes to uploaded PDF documents.
- **File Storage**: Scanned incoming letters and uploaded PDFs stored in internal file server or S3-compatible storage (MinIO). Referenced by path in DB.
- **QR Code Generator**: Server-side QR generation (no external API). QR encodes a URL pointing to the letter's tracking page.

### External APIs

- **SMTP Relay** (campus mail server): Sends email notifications on status changes — authenticated via SMTP credentials.

### Events

- Emits: `letter.registered` when a new surat masuk is logged
- Emits: `disposisi.issued` when a Lembar Disposisi is created and recipients are notified
- Emits: `disposisi.acted` when a pejabat takes action on their disposisi item
- Emits: `letter.completed` when all disposisi steps are closed and letter is archived
- Consumes: `user.login` to load role/unit/jabatan for dashboard scoping

### Feature Flags

- `rahasia_access_strict`: when `true`, Rahasia letters are hidden from all users except designated recipients and super_admin; when `false`, Tata Usaha can also view.
- `public_qr_tracking`: when `true`, unauthenticated users can view letter status via QR; when `false`, login is required.
- `overdue_reminders_enabled`: when `true`, system sends reminder notifications after the SLA deadline (e.g., 24 hours for disposisi) is missed.

---

## §8 — Technical Constraints

**Performance**
- QR / document number tracking page shall load within **3 seconds** at p95.
- Admin and pejabat dashboards shall load within **2 seconds** at p99 with up to 200 concurrent users.
- Applying digital signatures to an uploaded PDF shall complete within **10 seconds** per document.
- Routing log writes shall be synchronous and confirmed before the UI shows "action saved."

**Security**
- All API endpoints require JWT authentication, except the public QR tracking page (if feature flag is on).
- RBAC enforced at the **API layer** — not only the UI. A Tata Usaha token cannot access another unit's Rahasia letters.
- File uploads: allowed types are PDF, JPG, PNG only; max 10 MB per file.
- RoutingLog records are **append-only** — no UPDATE or DELETE operations are permitted on this table.
- Rahasia letter file paths must not be guessable (use UUID-based paths, not sequential).

**Compliance**
- Nomor surat format must follow UM Makassar's official convention (e.g., `0525/05/D.1-II/IV/1447/2026`).
- All RoutingLog entries retained for a minimum of **5 years**.
- Uploaded letters that receive a digital signature must include a verifiable QR code indicating the signing pejabat's NBM and timestamp.

**Stack Preferences (if greenfield)**
- Backend: Laravel (PHP) — aligns with common campus IT stacks in Indonesia.
- Frontend: Vue.js or React.js, responsive/mobile-first (min 375px viewport).
- Database: PostgreSQL.
- File storage: MinIO (self-hosted S3-compatible) or campus NAS.
- Queue: Laravel Queues with Redis for notification jobs.

---

## §9 — Open Questions

| # | Question | Owner | Due | Status |
|---|---|---|---|---|
| Q1 | Does the campus have an existing SSO system (LDAP/Active Directory) that SISPADUM must integrate with, or will a standalone auth system be built? | IT Division Lead | 2026-05-24 | **Open** |
| Q2 | What is the complete list of organizational units and pejabat roles to be loaded into the system? (Required to configure disposition routing targets.) | Administration Head | 2026-05-24 | **Closed** (Refer to `structure_org.md`) |
| Q3 | What is the official nomor surat format for each letter type at this campus? (e.g., the real UM Makassar format: `0525/05/D.1-II/IV/1447/2026`) | Tata Usaha Head | 2026-05-24 | **Open** |
| Q4 | Should the QR tracking page be publicly accessible (no login required), or restricted to authenticated campus members only? | Product Manager | 2026-05-24 | **Open** |
| Q5 | What is the preferred hosting environment — on-premise campus server or cloud VPS? | IT Division Lead | 2026-05-31 | **Open** |
| Q6 | What digital signature standard/library should be used for signing PDFs within the system? | IT Division Lead | 2026-05-24 | **Open** |
| Q7 | How many business days before a disposisi item is considered "overdue" and triggers a reminder notification? | Administration Head | 2026-05-31 | **Closed** (1x24 hours for disposisi, 2 days for action per SOP) |

---

## §10 — Definition of Done

This feature is complete when:

- A Tata Usaha can register an incoming surat masuk, the system auto-generates the digital Lembar Disposisi, and routes it to the top official — end-to-end without any paper or form uploads.
- A pejabat can log in, view their disposisi queue, select a disposition action, write a catatan, and forward to the next pejabat.
- An outgoing letter strictly in PDF format can be uploaded, prepared with drag-and-drop fields, routed sequentially to registered officials, digitally signed with a QR code placement, and finalized without ever being printed.
- An internal letter sent from Unit A automatically appears in Unit B's Tata Usaha inbox for disposition, retaining Unit A's original Nomor Surat.
- Any letter can be tracked by document number or QR Code and returns the complete routing history within 3 seconds.
- Rahasia letters are only visible to designated recipients — verified by attempting access with a non-designated account and receiving a 403.
- The overdue reminder notification fires correctly when a disposisi item has no action after the configured number of business days.
- All Functional Requirements (§5, FR-01 through FR-19) have corresponding passing automated tests.
- The RoutingLog is append-only — verified by confirming no DELETE or UPDATE path exists in the codebase for that table.
- All digitally signed outgoing letters include a verifiable QR code linking to the signature record.
- Application is responsive and usable on mobile devices (min 375px viewport).
- Observability: application logs, error tracking, and uptime monitoring are live.
- Code reviewed and merged to main branch.
- PRD Status updated to **Archived** and file moved to `/docs/archive/prd/`.

---

## Agent Guidance *(Machine-readable — not for human review)*

| Field | Value |
|---|---|
| **Tracer Bullet** | Schema migration (core tables including disposisi_sheets + routing_logs) → Auth + Role/Jabatan loading → Register surat masuk form (Tata Usaha) → Digital Lembar Disposisi creation → Pejabat inbox view → QR tracking page stub |
| **Context Budget** | ~80k tokens per issue |
| **Issue Priority** | critical bugs > auth/RBAC > surat masuk registration > disposisi routing > pejabat inbox > surat keluar upload > QR tracking > dashboard + notifications |
| **Modules Touched** | `src/auth` — new; `src/letters` — new; `src/disposisi` — new; `src/routing` — new; `src/notifications` — new; `src/signature` — new; `src/storage` — new; `src/org` — new |
| **Blocked By** | Q1 (SSO), Q3 (nomor surat format), Q6 (digital signature approach) |
| **Blocks** | Inter-campus routing (deferred), AI disposition suggestion (deferred), certified e-sign (deferred) |
| **Test Strategy** | Unit: disposition routing logic, RBAC enforcement, nomor surat generation, Rahasia access control / Integration: surat masuk → disposisi → pejabat action → archive flow / E2E: Tata Usaha registers letter → Rektor receives disposisi → routes to Warek I → Warek I acts → letter archived |
| **DO NOT** | Do not allow DELETE or UPDATE on routing_logs table. Do not expose Rahasia letter file paths in any public URL. Do not modify academic records tables. |

---

> **Archive Reminder:** When all DoD checkboxes are met, change Status to `Archived`, move this file to `/docs/archive/prd/`, and close the epic in your project tracker.
