// Realistic dummy data for DonateChain — frontend only, no backend.
export type Status = "Completed" | "In Progress" | "Pending" | "Failed";

export interface Campaign {
  id: string;
  title: string;
  ngo: string;
  category: string;
  raised: number;
  goal: number;
  donors: number;
  image: string;
  description: string;
  location: string;
}

export interface Donation {
  id: string;
  date: string;
  campaign: string;
  ngo: string;
  amount: number;
  status: Status;
  method: "UPI" | "Credit Card" | "Crypto";
  txHash: string;
}

export interface NGO {
  id: string;
  name: string;
  focus: string;
  location: string;
  verified: boolean;
  raised: number;
  projects: number;
}

export const campaigns: Campaign[] = [
  {
    id: "c-001",
    title: "Clean Water for Rural Rajasthan",
    ngo: "WaterAid India",
    category: "Water & Sanitation",
    raised: 1247500,
    goal: 2000000,
    donors: 1842,
    image:
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1200&q=70",
    description:
      "Install 40 solar-powered water pumps across 12 villages in Barmer district, bringing clean drinking water to over 8,000 people.",
    location: "Barmer, Rajasthan",
  },
  {
    id: "c-002",
    title: "School Meals for 500 Children",
    ngo: "Akshaya Patra Foundation",
    category: "Education & Nutrition",
    raised: 875200,
    goal: 1200000,
    donors: 2103,
    image:
      "https://images.unsplash.com/photo-1497375638960-ca368c7231e4?auto=format&fit=crop&w=1200&q=70",
    description:
      "Provide one nutritious mid-day meal every school day for a full academic year to 500 government school children.",
    location: "Bengaluru, Karnataka",
  },
  {
    id: "c-003",
    title: "Reforest the Western Ghats",
    ngo: "SayTrees",
    category: "Climate & Environment",
    raised: 612000,
    goal: 1500000,
    donors: 934,
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=70",
    description:
      "Plant 25,000 native saplings across 30 hectares in Coorg, restoring biodiversity and sequestering carbon for decades.",
    location: "Coorg, Karnataka",
  },
  {
    id: "c-004",
    title: "Free Cancer Care for Underprivileged",
    ngo: "Tata Memorial Hospital Trust",
    category: "Healthcare",
    raised: 3120000,
    goal: 5000000,
    donors: 4210,
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=70",
    description:
      "Fund chemotherapy cycles and follow-up care for 120 patients from low-income families this quarter.",
    location: "Mumbai, Maharashtra",
  },
  {
    id: "c-005",
    title: "Digital Classrooms for Girls",
    ngo: "Educate Girls",
    category: "Education",
    raised: 452800,
    goal: 800000,
    donors: 671,
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=70",
    description:
      "Set up 15 tablet-based digital classrooms in rural schools, reaching 1,200 adolescent girls with STEM curriculum.",
    location: "Ajmer, Rajasthan",
  },
  {
    id: "c-006",
    title: "Winter Shelter Kits for Delhi",
    ngo: "Goonj",
    category: "Disaster Relief",
    raised: 189400,
    goal: 300000,
    donors: 512,
    image:
      "https://images.unsplash.com/photo-1518398046578-8cca57782e17?auto=format&fit=crop&w=1200&q=70",
    description:
      "Distribute 1,500 winter kits with blankets, warm clothes and hygiene essentials to homeless families in Delhi NCR.",
    location: "Delhi NCR",
  },
];

export const ngos: NGO[] = [
  { id: "n1", name: "WaterAid India", focus: "Water & Sanitation", location: "New Delhi", verified: true, raised: 42_500_000, projects: 87 },
  { id: "n2", name: "Akshaya Patra Foundation", focus: "Child Nutrition", location: "Bengaluru", verified: true, raised: 128_400_000, projects: 156 },
  { id: "n3", name: "SayTrees", focus: "Environment", location: "Bengaluru", verified: true, raised: 18_900_000, projects: 64 },
  { id: "n4", name: "Educate Girls", focus: "Girls Education", location: "Mumbai", verified: true, raised: 76_300_000, projects: 112 },
  { id: "n5", name: "Goonj", focus: "Disaster Relief", location: "New Delhi", verified: true, raised: 54_700_000, projects: 98 },
];

const donors = [
  "Ananya Sharma", "Rohan Mehta", "Priya Iyer", "Arjun Patel", "Sneha Reddy",
  "Vikram Nair", "Kavya Rao", "Aditya Verma", "Meera Krishnan", "Kabir Singh",
  "Ishaan Gupta", "Rhea Kapoor", "Aarav Joshi", "Diya Banerjee", "Neel Desai",
];

function pick<T>(arr: T[], i: number): T { return arr[i % arr.length]; }
function hash(seed: number): string {
  const chars = "0123456789abcdef";
  let s = "0x";
  let x = seed * 9301 + 49297;
  for (let i = 0; i < 12; i++) { x = (x * 1103515245 + 12345) & 0x7fffffff; s += chars[x % 16]; }
  return s;
}

export const donations: Donation[] = Array.from({ length: 42 }, (_, i) => {
  const c = pick(campaigns, i);
  const statuses: Status[] = ["Completed", "Completed", "Completed", "In Progress", "Pending", "Failed"];
  const methods: Donation["method"][] = ["UPI", "Credit Card", "Crypto"];
  const amount = [250, 500, 1000, 2500, 5000, 10000][i % 6];
  const d = new Date(2026, 6, 19);
  d.setDate(d.getDate() - i * 3 - (i % 5));
  return {
    id: `DC-${(10000 + i).toString()}`,
    date: d.toISOString().slice(0, 10),
    campaign: c.title,
    ngo: c.ngo,
    amount,
    status: pick(statuses, i),
    method: pick(methods, i),
    txHash: hash(i + 1),
  };
});

export const recentDonations = donations.slice(0, 8).map((d, i) => ({
  ...d,
  donor: pick(donors, i),
}));

export const impactStories = [
  {
    id: "s1",
    title: "8,200 people gained clean water access",
    quote:
      "Before the pumps arrived, my daughters walked 4 km every morning. Now they walk to school instead.",
    author: "Kamla Devi",
    role: "Village elder, Barmer",
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=70",
  },
  {
    id: "s2",
    title: "12,000 school meals delivered this month",
    quote:
      "The children eat properly for the first time in years. Attendance has jumped from 62% to 94%.",
    author: "Sunita M.",
    role: "Headmistress, GPS Yelahanka",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=70",
  },
  {
    id: "s3",
    title: "18,500 native trees planted in Coorg",
    quote:
      "You can already hear birds we hadn't heard in years. The forest is coming back.",
    author: "Manu Kariappa",
    role: "Field lead, SayTrees",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=70",
  },
];

export const testimonials = [
  { name: "Rhea Kapoor", role: "Monthly donor since 2023", text: "For the first time I can see exactly where my money goes. The timeline view is game-changing." },
  { name: "Aditya Verma", role: "Corporate CSR lead", text: "We routed our entire annual CSR through DonateChain. The audit trail alone saved us weeks of work." },
  { name: "Priya Iyer", role: "Individual donor", text: "The impact reports feel personal. I know Kamla Devi's name because of DonateChain." },
];

export const faqs = [
  { q: "How does DonateChain track my donation?", a: "Every rupee is stamped onto an immutable ledger from the moment you donate through six transparent stages until impact is delivered on the ground." },
  { q: "Are the NGOs verified?", a: "Yes. Every partner NGO undergoes a 60-point due-diligence check covering FCRA status, financial audits, board composition and past project outcomes." },
  { q: "Can I get a tax-exemption receipt?", a: "All donations to registered 80G partners generate an instant PDF receipt available from your Donation History." },
  { q: "What payment methods are supported?", a: "UPI, credit and debit cards, net banking, and select cryptocurrencies. All processed with zero platform fees." },
  { q: "How is impact verified?", a: "Field partners upload geo-tagged photos, expense receipts and beneficiary lists at each project milestone, all viewable on the Track page." },
];

export const timelineTemplate = [
  {
    key: "created",
    title: "Donation Created",
    icon: "wallet",
    date: "2026-07-05  09:12",
    detail: "You initiated a donation of ₹5,000 towards Clean Water for Rural Rajasthan.",
    meta: [
      { label: "Reference", value: "DC-10231" },
      { label: "Payment method", value: "UPI" },
    ],
  },
  {
    key: "confirmed",
    title: "Payment Confirmed",
    icon: "check",
    date: "2026-07-05  09:12",
    detail: "Payment successfully processed. Transaction hash recorded on the ledger.",
    meta: [
      { label: "Tx hash", value: "0x8f2a91cd4b7e" },
      { label: "Gateway", value: "Razorpay UPI" },
    ],
  },
  {
    key: "received",
    title: "NGO Received Funds",
    icon: "building",
    date: "2026-07-06  14:38",
    detail: "WaterAid India received the funds in their pooled campaign wallet.",
    meta: [
      { label: "NGO", value: "WaterAid India" },
      { label: "Balance in campaign", value: "₹12,47,500" },
    ],
  },
  {
    key: "started",
    title: "Project Started",
    icon: "hammer",
    date: "2026-07-09  07:00",
    detail: "Site survey completed in Chohtan block. Procurement of solar pumps initiated.",
    meta: [
      { label: "GPS", value: "25.4922° N, 71.0392° E" },
      { label: "Site engineer", value: "R. Chaudhary" },
    ],
  },
  {
    key: "utilized",
    title: "Funds Utilized",
    icon: "receipt",
    date: "2026-07-14  16:20",
    detail: "3 of 40 pumps installed. Expense breakdown uploaded and audited.",
    meta: [
      { label: "Spent", value: "₹4,20,000" },
      { label: "Remaining", value: "₹8,27,500" },
    ],
  },
  {
    key: "delivered",
    title: "Impact Delivered",
    icon: "heart",
    date: "2026-07-17  11:05",
    detail: "612 people in 3 villages now have 24×7 clean water access. Photos and beneficiary list uploaded.",
    meta: [
      { label: "Beneficiaries", value: "612" },
      { label: "Villages", value: "Sanawara, Bhinde ki Dhani, Ratrai" },
    ],
  },
];

export const notificationsSeed = [
  { id: 1, type: "success" as const, title: "Donation Successful", body: "₹5,000 to Clean Water for Rural Rajasthan.", time: "2 min ago", read: false },
  { id: 2, type: "info" as const, title: "NGO Updated Progress", body: "WaterAid India uploaded 4 new site photos.", time: "1 h ago", read: false },
  { id: 3, type: "success" as const, title: "Campaign Completed", body: "School Meals — Batch 42 hit its goal.", time: "Yesterday", read: false },
  { id: 4, type: "info" as const, title: "Receipt Generated", body: "80G receipt for DC-10230 is ready to download.", time: "2 d ago", read: true },
  { id: 5, type: "info" as const, title: "New Impact Report", body: "SayTrees Q2 impact report is now live.", time: "3 d ago", read: true },
];

export const badges = [
  { name: "First Drop", desc: "Your first donation", icon: "💧", unlocked: true },
  { name: "Consistent Giver", desc: "3 months in a row", icon: "🔥", unlocked: true },
  { name: "Community Builder", desc: "5+ campaigns supported", icon: "🌱", unlocked: true },
  { name: "Impact Champion", desc: "₹1L+ cumulative", icon: "🏆", unlocked: false },
  { name: "Transparency Advocate", desc: "Verified 10+ receipts", icon: "🔍", unlocked: true },
  { name: "Climate Hero", desc: "Fund 100 trees", icon: "🌳", unlocked: false },
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);