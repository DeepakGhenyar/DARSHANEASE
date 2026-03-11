const dns = require("dns").promises;
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
require("dotenv").config();

const User       = require("./models/User");
const Temple     = require("./models/Temple");
const DarshanSlot = require("./models/DarshanSlot");
const Booking    = require("./models/Booking");
const Donation   = require("./models/Donation");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    // ─── Clear existing data ─────────────────────────────────
    await Promise.all([
      User.deleteMany(),
      Temple.deleteMany(),
      DarshanSlot.deleteMany(),
      Booking.deleteMany(),
      Donation.deleteMany(),
    ]);
    console.log("🗑️  Cleared existing data");

    // ─── Users ───────────────────────────────────────────────
    const admin = await User.create({
      name: "Super Admin",
      email: "admin@darshanease.com",
      password: "admin123",
      phone: "+91 98000 00001",
      role: "ADMIN",
    });

    const org1 = await User.create({
      name: "Pandit Ramesh Sharma",
      email: "organizer1@darshanease.com",
      password: "organizer123",
      phone: "+91 98000 00002",
      role: "ORGANIZER",
    });

    const org2 = await User.create({
      name: "Swami Krishnananda",
      email: "organizer2@darshanease.com",
      password: "organizer123",
      phone: "+91 98000 00003",
      role: "ORGANIZER",
    });

    const dev1 = await User.create({
      name: "Arjun Mehta",
      email: "devotee1@darshanease.com",
      password: "devotee123",
      phone: "+91 98000 00004",
      role: "USER",
    });

    const dev2 = await User.create({
      name: "Priya Patel",
      email: "devotee2@darshanease.com",
      password: "devotee123",
      phone: "+91 98000 00005",
      role: "USER",
    });

    console.log("👥 Users created");

    // ─── Temples (15 temples, searchable by name) ─────────────
    const temples = await Temple.insertMany([
      {
        name: "Kedarnath Temple",
        location: "Rudraprayag, Uttarakhand",
        description: "One of the twelve Jyotirlingas and the holiest shrines of Lord Shiva, nestled at 3,583 metres in the Garhwal Himalayas. A breathtaking pilgrimage destination open only in summer months.",
        deity: "Lord Shiva",
        openingTime: "04:00 AM",
        closingTime: "09:00 PM",
        organizer: org1._id,
        isActive: true,
        images: [
          "/images/Temples/akshay-syal-5vDTocCCutE-unsplash (1).jpg"
        ],
      },
      {
        name: "Tirupati Balaji Temple",
        location: "Tirupati, Andhra Pradesh",
        description: "Sri Venkateswara Swamy Temple — one of the most visited pilgrimage centers in the world with over 50,000 devotees daily. Dedicated to Lord Venkateswara, an incarnation of Vishnu.",
        deity: "Lord Venkateswara",
        openingTime: "02:30 AM",
        closingTime: "11:00 PM",
        organizer: org1._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-dropshado-12579581.jpg",
        ],
      },
      {
        name: "Somnath Temple",
        location: "Prabhas Patan, Gujarat",
        description: "The first and foremost of the twelve Jyotirlinga shrines of Lord Shiva, located majestically on the western coast of Gujarat overlooking the Arabian Sea. Rebuilt seven times across history.",
        deity: "Lord Shiva",
        openingTime: "06:00 AM",
        closingTime: "09:30 PM",
        organizer: org2._id,
        isActive: true,
        images: [
          "/images/Temples/vishu-kadvatar-5IvA8caom9I-unsplash.jpg",
        ],
      },
      {
        name: "Vaishno Devi Temple",
        location: "Reasi, Jammu & Kashmir",
        description: "Shri Mata Vaishno Devi Temple is one of the holiest Hindu shrines dedicated to the Mother Goddess, nestled at 5,200 feet in the Trikuta Mountains. Draws over 8 million pilgrims annually.",
        deity: "Mata Vaishno Devi",
        openingTime: "05:00 AM",
        closingTime: "10:00 PM",
        organizer: org2._id,
        isActive: true,
        images: [
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
          "https://images.unsplash.com/photo-1591791408165-c81c9c5aa8c5?w=800&q=80",
        ],
      },
      {
        name: "Shirdi Sai Baba Temple",
        location: "Shirdi, Maharashtra",
        description: "One of the most visited pilgrimage sites in India, dedicated to the revered spiritual master Sai Baba of Shirdi. The samadhi mandir is the central structure housing the marble idol of Sai Baba.",
        deity: "Sai Baba",
        openingTime: "04:00 AM",
        closingTime: "11:00 PM",
        organizer: org1._id,
        isActive: true,
        images: [
         "/images/Temples/pexels-saiyuvasena-13444612.jpg",
        ],
      },
      {
        name: "Kashi Vishwanath Temple",
        location: "Varanasi, Uttar Pradesh",
        description: "The most sacred temple dedicated to Lord Shiva and one of the twelve Jyotirlingas. Located on the western bank of the holy Ganges river in Varanasi — the city of light, death and liberation.",
        deity: "Lord Shiva (Vishwanath)",
        openingTime: "03:00 AM",
        closingTime: "11:00 PM",
        organizer: org1._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-a-p-363022294-15142391.jpg",
        ],
      },
      {
        name: "Golden Temple (Harmandir Sahib)",
        location: "Amritsar, Punjab",
        description: "Harmandir Sahib, also known as the Golden Temple, is the holiest Gurdwara and the most important pilgrimage site for Sikhs. The temple is built on a 67-foot square platform in the middle of the Amrit Sarovar.",
        deity: "Waheguru (Almighty)",
        openingTime: "04:00 AM",
        closingTime: "11:00 PM",
        organizer: org2._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-manpreet-singh-2448065-4267471.jpg",
        ],
      },
      {
        name: "Meenakshi Amman Temple",
        location: "Madurai, Tamil Nadu",
        description: "A historic Hindu temple dedicated to Goddess Meenakshi (Parvati) and her consort Lord Sundareswarar (Shiva). One of the largest temple complexes in India with 14 magnificent gateway towers (gopurams).",
        deity: "Goddess Meenakshi",
        openingTime: "05:00 AM",
        closingTime: "10:00 PM",
        organizer: org2._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-vali-rajapalayam-dog-1583098-30373182.jpg",
        ],
      },
      {
        name: "Jagannath Temple",
        location: "Puri, Odisha",
        description: "One of the four sacred dhams of Hindu pilgrimage, dedicated to Lord Jagannath — a form of Vishnu or Krishna. Famous for the annual Rath Yatra (chariot festival) which draws millions of devotees.",
        deity: "Lord Jagannath",
        openingTime: "05:00 AM",
        closingTime: "10:00 PM",
        organizer: org1._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-arpan-ganguly-2154628020-33568311.jpg",
        ],
      },
      {
        name: "Badrinath Temple",
        location: "Chamoli, Uttarakhand",
        description: "One of the most sacred Hindu temples and a key pilgrimage site of the Char Dham yatra. Dedicated to Lord Badrinarayan (Vishnu), situated on the banks of the Alaknanda river in the Garhwal Himalayas.",
        deity: "Lord Badrinarayan (Vishnu)",
        openingTime: "04:30 AM",
        closingTime: "09:00 PM",
        organizer: org2._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-rajesh-s-balouria-1289088-15017640.jpg",
        ],
      },
      {
        name: "Dwarkadheesh Temple",
        location: "Dwarka, Gujarat",
        description: "One of the four sacred Hindu pilgrimage sites (Char Dham) dedicated to Lord Krishna as Dwarkadheesh (King of Dwarka). The five-storeyed main temple is a stunning example of Chalukya style architecture.",
        deity: "Lord Krishna (Dwarkadheesh)",
        openingTime: "06:00 AM",
        closingTime: "08:30 PM",
        organizer: org1._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-rahulp9800-6040175.jpg",
        ],
      },
      {
        name: "Brihadeeswarar Temple",
        location: "Thanjavur, Tamil Nadu",
        description: "A UNESCO World Heritage Site and masterpiece of Dravidian architecture built by Raja Raja Chola I in 1010 CE. The 66-metre vimana (tower) over the sanctum is one of the tallest temple towers in the world.",
        deity: "Lord Shiva (Brihadeeswarar)",
        openingTime: "06:00 AM",
        closingTime: "08:30 PM",
        organizer: org2._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-pravin-kannah-photography-42707363-12752175.jpg",
        ],
      },
      {
        name: "ISKCON Temple",
        location: "Vrindavan, Uttar Pradesh",
        description: "The Sri Krishna Balaram Mandir (ISKCON Temple) in Vrindavan is one of the most beautiful temples in India. Located in the sacred land of Krishna's childhood pastimes, it draws devotees from across the globe.",
        deity: "Lord Krishna & Balaram",
        openingTime: "04:30 AM",
        closingTime: "08:30 PM",
        organizer: org1._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-anindita2005-31472829.jpg",
        ],
      },
      {
        name: "Gangotri Temple",
        location: "Uttarkashi, Uttarakhand",
        description: "One of the four sites in the Char Dham pilgrimage circuit, Gangotri is the origin of the holy River Ganga. The temple is dedicated to Goddess Ganga and sits at an altitude of 3,415 metres.",
        deity: "Goddess Ganga",
        openingTime: "06:00 AM",
        closingTime: "02:00 PM",
        organizer: org2._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-mayur-rawte-1583244.jpg",
        ],
      },
      {
        name: "Akshardham Temple",
        location: "New Delhi, Delhi",
        description: "Swaminarayan Akshardham is a magnificent Hindu temple complex and spiritual cultural campus. Spread over 100 acres, it showcases the essence of India's ancient architecture, traditions and wisdom through art.",
        deity: "Swaminarayan / Lord Vishnu",
        openingTime: "09:30 AM",
        closingTime: "06:30 PM",
        organizer: org1._id,
        isActive: true,
        images: [
          "/images/Temples/pexels-aaruio-14907353.jpg",
        ],
      },
    ]);

    console.log(`🛕 ${temples.length} Temples created`);

    // ─── Darshan Slots for each temple ───────────────────────
    const today    = new Date();
    const d1       = new Date(today); d1.setDate(today.getDate() + 1);
    const d2       = new Date(today); d2.setDate(today.getDate() + 2);
    const d3       = new Date(today); d3.setDate(today.getDate() + 3);
    const nextWeek = new Date(today); nextWeek.setDate(today.getDate() + 7);

    const slotDefs = [];

    for (const temple of temples) {
      slotDefs.push(
        { temple: temple._id, date: d1, startTime: "05:00 AM", endTime: "07:00 AM", poojaType: "Morning Aarti",    totalCapacity: 50,  pricePerDevotee: 0   },
        { temple: temple._id, date: d1, startTime: "09:00 AM", endTime: "12:00 PM", poojaType: "General Darshan",  totalCapacity: 200, pricePerDevotee: 0   },
        { temple: temple._id, date: d1, startTime: "04:00 PM", endTime: "06:00 PM", poojaType: "Special Pooja",    totalCapacity: 30,  pricePerDevotee: 251 },
        { temple: temple._id, date: d1, startTime: "07:00 PM", endTime: "08:00 PM", poojaType: "Evening Aarti",    totalCapacity: 60,  pricePerDevotee: 51  },
        { temple: temple._id, date: d2, startTime: "05:00 AM", endTime: "07:00 AM", poojaType: "Morning Aarti",    totalCapacity: 50,  pricePerDevotee: 0   },
        { temple: temple._id, date: d2, startTime: "09:00 AM", endTime: "12:00 PM", poojaType: "General Darshan",  totalCapacity: 200, pricePerDevotee: 0   },
        { temple: temple._id, date: d3, startTime: "09:00 AM", endTime: "01:00 PM", poojaType: "VIP Darshan",      totalCapacity: 20,  pricePerDevotee: 501 },
        { temple: temple._id, date: nextWeek, startTime: "06:00 AM", endTime: "08:00 AM", poojaType: "Abhishek Pooja", totalCapacity: 15, pricePerDevotee: 1001 },
      );
    }

    const slots = await DarshanSlot.insertMany(slotDefs);
    console.log(`🗓️  ${slots.length} Darshan slots created`);

    // ─── Sample Bookings ──────────────────────────────────────
    await Booking.create({
      user: dev1._id, temple: temples[0]._id, slot: slots[1]._id,
      devoteesCount: 2, totalAmount: 0, status: "CONFIRMED",
    });
    await Booking.create({
      user: dev1._id, temple: temples[1]._id, slot: slots[9]._id,
      devoteesCount: 3, totalAmount: 0, status: "CONFIRMED",
    });
    await Booking.create({
      user: dev2._id, temple: temples[2]._id, slot: slots[17]._id,
      devoteesCount: 1, totalAmount: 251, status: "CONFIRMED",
    });
    await Booking.create({
      user: dev2._id, temple: temples[5]._id, slot: slots[41]._id,
      devoteesCount: 2, totalAmount: 0, status: "CANCELLED",
    });
    console.log("🎟️  Bookings created");

    // ─── Sample Donations ─────────────────────────────────────
    await Donation.insertMany([
      { user: dev1._id, temple: temples[0]._id, amount: 501,  message: "Har Har Mahadev 🙏",    status: "SUCCESS", transactionId: "TXN001" },
      { user: dev1._id, temple: temples[1]._id, amount: 1001, message: "Jai Balaji 🙏",          status: "SUCCESS", transactionId: "TXN002" },
      { user: dev2._id, temple: temples[2]._id, amount: 251,  message: "Om Namah Shivaya",       status: "SUCCESS", transactionId: "TXN003" },
      { user: dev2._id, temple: temples[4]._id, amount: 101,  message: "Sai Ram 🙏",             status: "SUCCESS", transactionId: "TXN004" },
      { user: dev1._id, temple: temples[3]._id, amount: 201,  message: "Jai Mata Di 🙏",         status: "SUCCESS", transactionId: "TXN005" },
      { user: dev2._id, temple: temples[6]._id, amount: 501,  message: "Waheguru Bless Us 🙏",   status: "SUCCESS", transactionId: "TXN006" },
    ]);
    console.log("🪔 Donations created");

    // ─── Summary ──────────────────────────────────────────────
    console.log("\n🎉 Seed completed successfully!\n");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🛕  15 TEMPLES SEEDED (searchable by name):");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    temples.forEach((t, i) => console.log(`  ${i + 1}.  ${t.name} — ${t.location}`));
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🔑  LOGIN CREDENTIALS:");
    console.log("  ADMIN     → admin@darshanease.com      / admin123");
    console.log("  ORGANIZER → organizer1@darshanease.com / organizer123");
    console.log("  ORGANIZER → organizer2@darshanease.com / organizer123");
    console.log("  DEVOTEE   → devotee1@darshanease.com   / devotee123");
    console.log("  DEVOTEE   → devotee2@darshanease.com   / devotee123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seed failed:", err.message);
    process.exit(1);
  }
};

seed();
