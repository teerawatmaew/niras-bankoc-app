# Niras Bankoc Cultural Hostel — Web App

A responsive Next.js recreation of the [Wix demo site](https://teerawatmaew.wixstudio.com/nirasbankoc).

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · lucide-react

---

## Pages

| Route | File | Status |
|---|---|---|
| `/` | `src/app/page.tsx` | ✅ Scaffold done |
| `/rooms` | `src/app/rooms/page.tsx` | ✅ Scaffold done |
| `/facilities` | `src/app/facilities/page.tsx` | ✅ Scaffold done |
| `/gallery` | `src/app/gallery/page.tsx` | ✅ Scaffold done |
| `/booking` | `src/app/booking/page.tsx` | ✅ Placeholder done |
| `/contact` | `src/app/contact/page.tsx` | ✅ Scaffold done |

---

## How to Add Images

Drop files into `public/images/` per the structure below — no code changes needed:

```
public/images/
├── logo.png                     ← Niras logo (navbar)
├── hero/
│   ├── hero-bg.jpg              ← Full-bleed hero background
│   └── about-photo.jpg          ← "Vintage Stay" section photo
├── rooms/
│   ├── 4-bed-private-ensuite.jpg
│   ├── double-ensuite.jpg
│   ├── twin-room-ensuite.jpg
│   ├── superior-double-shared.jpg
│   ├── triple-private-shared.jpg
│   ├── double-budget-shared.jpg
│   ├── deluxe-double-shared.jpg
│   ├── 8-bed-mixed-dorm.jpg
│   └── 6-bed-dorm.jpg
├── gallery/
│   └── gallery-01.jpg ... gallery-12.jpg
├── facilities/
│   ├── common-area.jpg
│   ├── luggage.jpg
│   └── lazy-lounge.jpg
├── awards/
│   ├── guardian.png
│   ├── hoscar.jpg
│   ├── booking.jpg
│   ├── hostelworld.jpg
│   └── tripadvisor.png
└── decorations/                 ← optional cultural icons overlay on hero
    ├── monkey.png
    └── kite.png
```

---

## TODO — UI Fidelity

### High Priority
- [ ] **Hero** — ใส่รูป `hero-bg.jpg` จริง + ปรับ overlay opacity ให้ตรง
- [ ] **Navbar** — ใส่ `logo.png` จริง, พิจารณา transparent-on-top → dark-on-scroll behavior
- [ ] **Rooms** — ใส่รูปห้องครบทุกห้อง
- [ ] **Gallery** — ใส่รูปจริงและพิจารณา lightbox (e.g. `yet-another-react-lightbox`)
- [ ] **Footer** — ใส่ award logos จริง

### Medium Priority
- [ ] **Typography** — ตรวจสอบขนาด / weight ของ Playfair Display ให้ตรงต้นฉบับ
- [ ] **Color palette** — ตรวจสอบ gold (`#c9a84c`) ว่าตรงกับ Wix version
- [ ] **Hero decorations** — เพิ่ม Monkey / Kite / Demon cultural illustrations overlay
- [ ] **River divider** — เพิ่ม decorative river illustration ใน footer เหมือนต้นฉบับ
- [ ] **Animations** — fade-in on scroll (`react-intersection-observer`)
- [ ] **Mobile nav** — ทดสอบ hamburger menu ทุก breakpoint

### Low Priority / Future
- [ ] **Booking integration** — เชื่อม Booking.com widget หรือสร้าง inquiry form จริง
- [ ] **i18n** — รองรับภาษาไทย (next-intl)
- [ ] **SEO** — เพิ่ม Open Graph image ต่อหน้า
- [ ] **Analytics** — Google Analytics / Plausible

---

## Dev Commands

```bash
npm run dev      # localhost:3100
npm run build    # production build
npm run lint     # ESLint
```
