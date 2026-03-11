# 🛕 DarshanEase — Temple Darshan Booking System

> **Your Sacred Journey Begins Here**

DarshanEase is a full-stack MERN web application that lets devotees discover and book darshan slots at India's most revered temples — no queues, just devotion. Temple organizers can manage their own temples and slots, while admins have full platform control.

---
## ✨ Features

### 🔐 Authentication & Roles
- JWT-based login and registration with 7-day token expiry
- Three roles: **Devotee (USER)**, **Organizer**, **Admin**
- bcryptjs password hashing with 12 salt rounds
- Protected routes on both frontend (React) and backend (Express middleware)
- Admin can create organizer accounts directly from the dashboard

### 🛕 Temple Management
- Browse 15 pre-seeded real Indian temples with images, deity, location, and timings
- Search temples by name or location (live client-side filter)
- Organizers can add new temples and manage their own
- Admins can create, edit, deactivate any temple and manage images

### 🗓️ Darshan Slots
- Each temple has multiple slot types: Morning Aarti, General Darshan, Special Pooja, VIP Darshan, etc.
- Real-time seat availability — auto-decrements on booking, auto-increments on cancellation
- Slot pricing (free or paid per devotee)

### 🎟️ Bookings
- Book a slot, select number of devotees, and confirm instantly
- View full booking history with status badges (CONFIRMED / CANCELLED / PENDING)
- Cancel confirmed bookings — seats are released back automatically
- Unique booking ID for every reservation

### 🪔 Donations
- Donate to any temple with a custom amount or quick-select presets (₹51 / ₹101 / ₹251 / ₹501 / ₹1001)
- Add a personal blessings message
- Full donation history on the devotee dashboard

### 📊 Admin Analytics
- Platform stats: total devotees, organizers, temples, bookings, donations
- Bookings by status (Confirmed / Cancelled / Pending)
- Bookings by temple (bar chart)
- Donations by temple
- Monthly booking trend chart

---

## 🛠️ Tech Stack

### Frontend (`/Client`)
| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 7 | Build tool & dev server |
| React Router DOM | 7 | Client-side routing |
| Axios | 1.x | HTTP client with JWT interceptor |
| Tailwind CSS | 3 | Utility-first styling |
| Google Fonts | — | Playfair Display, Josefin Sans, Cormorant Garamond |

### Backend (`/Server`)
| Technology | Version | Purpose |
|---|---|---|
| Node.js | 18+ | JavaScript runtime |
| Express.js | 4.x | Web framework |
| MongoDB Atlas | — | Cloud database |
| Mongoose | 7.x | ODM + schema validation |
| JSON Web Token | 9.x | Authentication |
| bcryptjs | 2.x | Password hashing |
| Morgan | 1.x | HTTP request logging |
| dotenv | 16.x | Environment variables |
| nodemon | 3.x | Dev auto-restart |

---

## 📁 Project Structure

```
DarshanEase/
│
├── Client/                          # React frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js               # Axios instance + all API functions
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Sticky navbar with role-aware links
│   │   │   ├── Footer.jsx           # Site footer
│   │   │   ├── ProtectedRoute.jsx   # Redirects unauthenticated users
│   │   │   └── GuestRoute.jsx       # Redirects logged-in users away from auth pages
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global auth state (user, login, logout)
│   │   ├── pages/
│   │   │   ├── Home.jsx             # Landing page with hero, features, featured temples
│   │   │   ├── Login.jsx            # Split-panel login form
│   │   │   ├── Register.jsx         # Registration with role selection
│   │   │   ├── Temples.jsx          # Temple listing with live search
│   │   │   ├── TempleDetail.jsx     # Temple info + slot picker + booking panel
│   │   │   ├── Dashboard.jsx        # Devotee personal dashboard
│   │   │   ├── MyBookings.jsx       # Booking history with cancel option
│   │   │   ├── Donate.jsx           # Donation form + history
│   │   │   ├── AdminDashboard.jsx   # Full admin control panel (6 tabs)
│   │   │   └── OrganizerDashboard.jsx # Organizer panel (4 tabs)
│   │   ├── index.css                # Global styles + design tokens
│   │   ├── App.jsx                  # Root router with all routes
│   │   └── main.jsx                 # React app entry point
│   ├── tailwind.config.js           # Custom color palette & fonts
│   ├── vite.config.js               # Vite config with /api proxy → :5000
│   └── package.json
│
├── Server/                          # Node.js + Express backend
│   ├── controllers/
│   │   ├── authController.js        # register, login, getMe
│   │   ├── templeController.js      # CRUD + image management
│   │   ├── slotController.js        # Darshan slot CRUD
│   │   ├── bookingController.js     # Create, view, cancel bookings
│   │   ├── donationController.js    # Create & view donations
│   │   ├── adminController.js       # Dashboard, users, analytics
│   │   └── organizerController.js   # Organizer-scoped data
│   ├── middleware/
│   │   └── authMiddleware.js        # protect() + authorize(...roles)
│   ├── models/
│   │   ├── User.js                  # name, email, password, role, isActive
│   │   ├── Temple.js                # name, location, deity, images, organizer
│   │   ├── DarshanSlot.js           # temple, date, time, capacity, seats, price
│   │   ├── Booking.js               # user, temple, slot, devoteesCount, status
│   │   └── Donation.js              # user, temple, amount, message, status
│   ├── routes/
│   │   ├── authRoutes.js            # /api/auth
│   │   ├── templeRoutes.js          # /api/temples
│   │   ├── slotRoutes.js            # /api/slots
│   │   ├── bookingRoutes.js         # /api/bookings
│   │   ├── donationRoutes.js        # /api/donations
│   │   ├── adminRoutes.js           # /api/admin  (ADMIN only)
│   │   ├── organizerRoutes.js       # /api/organizer  (ORGANIZER + ADMIN)
│   │   └── userRoutes.js            # /api/users
│   ├── seed.js                      # Seeds 15 temples + users + slots + bookings
│   ├── server.js                    # Express app entry point
│   ├── .env                         # Environment variables (not in git)
│   ├── vercel.json                  # Vercel deployment config
│   └── package.json
│
└── README.md
```

---

## 🔌 API Endpoints

### Auth — `/api/auth`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Protected | Get current logged-in user |

### Temples — `/api/temples`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/temples` | Public | Get all active temples |
| GET | `/api/temples/:id` | Public | Get single temple by ID |
| POST | `/api/temples` | Admin / Organizer | Create new temple |
| PUT | `/api/temples/:id` | Admin / Organizer | Update temple |
| DELETE | `/api/temples/:id` | Admin | Deactivate temple |
| POST | `/api/temples/:id/images` | Admin / Organizer | Add image URL |
| DELETE | `/api/temples/:id/images` | Admin / Organizer | Remove image URL |

### Darshan Slots — `/api/slots`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/slots?temple=:id` | Public | Get slots (optionally by temple) |
| GET | `/api/slots/:id` | Public | Get single slot |
| POST | `/api/slots` | Admin / Organizer | Create slot |
| PUT | `/api/slots/:id` | Admin / Organizer | Update slot |
| DELETE | `/api/slots/:id` | Admin / Organizer | Delete slot |

### Bookings — `/api/bookings`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/bookings` | Protected | Create a booking |
| GET | `/api/bookings/my` | Protected | Get my bookings |
| GET | `/api/bookings/:id` | Protected | Get single booking |
| PUT | `/api/bookings/:id/cancel` | Protected | Cancel a booking |
| GET | `/api/bookings` | Admin / Organizer | Get all bookings |

### Donations — `/api/donations`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/donations` | Protected | Make a donation |
| GET | `/api/donations/my` | Protected | Get my donations |
| GET | `/api/donations` | Admin | Get all donations |

### Admin — `/api/admin` _(Admin only)_
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Stats overview + recent bookings |
| GET | `/api/admin/users` | All users |
| GET | `/api/admin/organizers` | All organizers |
| POST | `/api/admin/organizers` | Create organizer account |
| PUT | `/api/admin/users/:id/role` | Change user role |
| PUT | `/api/admin/users/:id/toggle` | Activate / suspend user |
| DELETE | `/api/admin/users/:id` | Delete user |
| GET | `/api/admin/analytics` | Booking & donation analytics |
| GET | `/api/admin/temples` | All temples (including inactive) |
| GET | `/api/admin/bookings` | All bookings on platform |

### Organizer — `/api/organizer` _(Organizer + Admin)_
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/organizer/dashboard` | Organizer stats |
| GET | `/api/organizer/temples` | My temples |
| GET | `/api/organizer/slots` | My slots |
| GET | `/api/organizer/bookings` | Bookings for my temples |

---

## ⚙️ Environment Variables

Create a `.env` file inside the `Server/` folder:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB Atlas
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/darshanease?retryWrites=true&w=majority&appName=Cluster0

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
```

> ⚠️ Never commit your `.env` file to GitHub. It is already listed in `.gitignore`.

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher
- MongoDB Atlas account (free tier works)
- Git

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DarshanEase.git
cd DarshanEase
```

---

### Step 2 — Setup the Backend

```bash
cd Server
npm install
```

Create your `.env` file (see Environment Variables section above), then:

```bash
# Seed the database with 15 temples, users, and sample data
node seed.js

# Start the backend server
npm run dev
```

Backend runs at: **http://localhost:5000**

---

### Step 3 — Setup the Frontend

```bash
cd Client
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

> The Vite dev server proxies all `/api` requests to `http://localhost:5000` automatically via `vite.config.js`.

---

## 🌱 Database Seeding

Run the seed script to populate the database with ready-to-use data:

```bash
cd Server
node seed.js
```

**What gets seeded:**
- ✅ 5 user accounts (1 Admin, 2 Organizers, 2 Devotees)
- ✅ 15 real Indian temples with names, locations, deity info, and images
- ✅ 120 darshan slots (8 slots × 15 temples across 4 upcoming dates)
- ✅ 4 sample bookings
- ✅ 6 sample donations

> ⚠️ The seed script **clears all existing data** before inserting. Do not run it on a live production database.

---

## 🔑 Default Login Credentials

After seeding, use these accounts to explore the platform:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@darshanease.com | admin123 |
| **Organizer** | organizer1@darshanease.com | organizer123 |
| **Organizer** | organizer2@darshanease.com | organizer123 |
| **Devotee** | devotee1@darshanease.com | devotee123 |
| **Devotee** | devotee2@darshanease.com | devotee123 |

---

## 👤 User Role Permissions

| Feature | Devotee | Organizer | Admin |
|---------|---------|-----------|-------|
| Browse temples | ✅ | ✅ | ✅ |
| Search temples by name | ✅ | ✅ | ✅ |
| Book darshan slot | ✅ | ✅ | ✅ |
| Cancel booking | ✅ | ✅ | ✅ |
| Make donations | ✅ | ✅ | ✅ |
| Devotee dashboard | ✅ | ✅ | ✅ |
| Create / manage own temples | ❌ | ✅ | ✅ |
| Create / manage darshan slots | ❌ | ✅ | ✅ |
| View own temple bookings | ❌ | ✅ | ✅ |
| Organizer dashboard | ❌ | ✅ | ✅ |
| Manage all users | ❌ | ❌ | ✅ |
| Create organizer accounts | ❌ | ❌ | ✅ |
| View platform analytics | ❌ | ❌ | ✅ |
| Deactivate any temple | ❌ | ❌ | ✅ |
| Admin dashboard | ❌ | ❌ | ✅ |

---

## 🛡️ Security

- **JWT Authentication** — every protected route validates the Bearer token via `protect()` middleware
- **Role-based Authorization** — `authorize(...roles)` middleware blocks unauthorized role access
- **Password Hashing** — bcryptjs with 12 salt rounds; passwords are never stored in plain text
- **No Self-Elevation** — users cannot assign themselves ADMIN or ORGANIZER at registration
- **Frontend Guards** — `ProtectedRoute` and `GuestRoute` components enforce auth at the React layer
- **Mongoose Validation** — schema-level type, required, and enum checks on every model
- **Centralized Error Handling** — all controllers use try/catch with consistent JSON error responses

---

## 🏛️ 15 Seeded Temples

| # | Temple Name | Location | Deity |
|---|-------------|----------|-------|
| 1 | Kedarnath Temple | Rudraprayag, Uttarakhand | Lord Shiva |
| 2 | Tirupati Balaji Temple | Tirupati, Andhra Pradesh | Lord Venkateswara |
| 3 | Somnath Temple | Prabhas Patan, Gujarat | Lord Shiva |
| 4 | Vaishno Devi Temple | Reasi, Jammu & Kashmir | Mata Vaishno Devi |
| 5 | Shirdi Sai Baba Temple | Shirdi, Maharashtra | Sai Baba |
| 6 | Kashi Vishwanath Temple | Varanasi, Uttar Pradesh | Lord Shiva |
| 7 | Golden Temple (Harmandir Sahib) | Amritsar, Punjab | Waheguru |
| 8 | Meenakshi Amman Temple | Madurai, Tamil Nadu | Goddess Meenakshi |
| 9 | Jagannath Temple | Puri, Odisha | Lord Jagannath |
| 10 | Badrinath Temple | Chamoli, Uttarakhand | Lord Badrinarayan |
| 11 | Dwarkadheesh Temple | Dwarka, Gujarat | Lord Krishna |
| 12 | Brihadeeswarar Temple | Thanjavur, Tamil Nadu | Lord Shiva |
| 13 | ISKCON Temple | Vrindavan, Uttar Pradesh | Lord Krishna & Balaram |
| 14 | Gangotri Temple | Uttarkashi, Uttarakhand | Goddess Ganga |
| 15 | Akshardham Temple | New Delhi, Delhi | Lord Vishnu / Swaminarayan |

---

## ☁️ Deployment

### Backend on Render

1. Push the `Server/` folder to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repository
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Add environment variables (PORT, MONGO_URI, JWT_SECRET, JWT_EXPIRES_IN)
7. Deploy — your API will be live at `https://your-app.onrender.com`

### Frontend on Vercel / Netlify

1. Update `Client/src/api/api.js` — set the `baseURL` to your deployed backend URL
2. Push the `Client/` folder to GitHub
3. Connect to Vercel or Netlify and deploy
4. Set build command: `npm run build`
5. Set output directory: `dist`

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "Add: your feature description"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is built for educational purposes.

---

<div align="center">

**Developed with 🙏 — DarshanEase**

*Skip the queue. Embrace the divine.*

</div>
