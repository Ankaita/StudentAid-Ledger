
import { Student, FinancialRequest, Donation, UrgencyLevel, RequestCategory } from './types';

export const mockUsers: Student[] = [
  {
    id: 'u1',
    name: 'Ankita Das',
    email: 'ankita.24ucs@nita.ac.in',
    university: 'NIT Agartala',
    studentId: '24UCS001',
    isVerified: true,
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Ankita&backgroundColor=d1fae5&shape1Color=059669',
    role: 'STUDENT'
  },
  {
    id: 'u_admin',
    name: 'Admin Overseer',
    email: 'registrar@iiita.ac.in',
    university: 'IIIT Agartala Admin',
    isVerified: true,
    avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Admin&backgroundColor=064e3b&shape1Color=ffffff',
    role: 'ADMIN'
  }
];

export const mockRequests: FinancialRequest[] = [
  // --- APPROVED HOSTEL CASES ---
  {
    id: 'r_hostel_1',
    studentId: 'u2',
    studentName: 'Rahul Mehra',
    studentEmail: 'rahul.23uec@nita.ac.in',
    studentIdCardNumber: '23UEC045',
    title: 'Final Semester Hostel & Mess Fees Assistance',
    category: RequestCategory.HOUSING,
    imageUrl: 'https://images.unsplash.com/photo-1555854817-5b2260d50c47?q=80&w=800&auto=format&fit=crop', // Realistic hostel dorm interior
    description: 'My father unexpectedly fell ill, and our household income has been diverted to medical bills. I need help covering my final semester hostel and food charges so I can focus on my upcoming placements. Clear proof of mess bills is attached.',
    requestedAmount: 48000,
    raisedAmount: 18200,
    urgency: UrgencyLevel.HIGH,
    deadline: '2024-12-25',
    isAnonymous: false,
    status: 'APPROVED',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'r_hostel_2',
    studentId: 'u3',
    studentName: 'Sanya Malhotra',
    studentEmail: 'sanya.22ume@nita.ac.in',
    studentIdCardNumber: '22UME112',
    title: 'Post-Semester Mess Due Clearance',
    category: RequestCategory.HOUSING,
    imageUrl: 'https://images.unsplash.com/photo-1567529684892-09290a1b2d05?q=80&w=800&auto=format&fit=crop', // College canteen/mess area
    description: 'Due to a delay in my state scholarship, I have accumulated mess dues that prevent me from registering for the next semester. Clearing this is critical for my academic continuation at NIT Agartala.',
    requestedAmount: 15500,
    raisedAmount: 5100,
    urgency: UrgencyLevel.MEDIUM,
    isAnonymous: false,
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },

  // --- APPROVED MEDICAL CASES ---
  {
    id: 'r_med_1',
    studentId: 'u4',
    studentName: 'Arjun Verma',
    studentEmail: 'arjun.25uce@iiita.ac.in',
    studentIdCardNumber: '25UCE009',
    title: 'Specialized Medical Lenses & Consultation',
    category: RequestCategory.MEDICAL,
    imageUrl: 'https://images.unsplash.com/photo-1511732351157-1875f3232266?q=80&w=800&auto=format&fit=crop', // Eyeglasses and prescription
    description: 'I have been diagnosed with a vision condition that requires specialized high-index lenses. My family cannot afford the prescription and the consultation fee this month.',
    requestedAmount: 7200,
    raisedAmount: 3800,
    urgency: UrgencyLevel.HIGH,
    isAnonymous: false,
    status: 'APPROVED',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'r_med_2',
    studentId: 'u5',
    studentName: 'Anonymous Peer',
    studentEmail: 'peer.24uch@nita.ac.in',
    studentIdCardNumber: '24UCH077',
    title: 'Wisdom Tooth Extraction Surgery',
    category: RequestCategory.MEDICAL,
    imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffce47267a5?q=80&w=800&auto=format&fit=crop', // Dental clinic room
    description: 'Experiencing severe pain due to impacted wisdom teeth. Need an urgent extraction as the infection is spreading. Student insurance only covers basic OPD.',
    requestedAmount: 8500,
    raisedAmount: 4000,
    urgency: UrgencyLevel.HIGH,
    isAnonymous: true,
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },

  // --- APPROVED BOOKS/SUPPLIES CASES ---
  {
    id: 'r_books_1',
    studentId: 'u6',
    studentName: 'Priya Das',
    studentEmail: 'priya.23ucs@iiita.ac.in',
    studentIdCardNumber: '23UCS031',
    title: 'GATE Exam Preparation Materials & Test Series',
    category: RequestCategory.BOOKS,
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop', // Study desk with books and intense focus
    description: 'I am preparing for GATE 2025. I need funds to purchase a comprehensive test series and core engineering textbooks that are currently unavailable in the library.',
    requestedAmount: 6500,
    raisedAmount: 1200,
    urgency: UrgencyLevel.LOW,
    isAnonymous: false,
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
  },
  {
    id: 'r_books_2',
    studentId: 'u7',
    studentName: 'Kabir Singh',
    studentEmail: 'kabir.22uce@nita.ac.in',
    studentIdCardNumber: '22UCE055',
    title: 'Drafting Kit for Civil Engineering Projects',
    category: RequestCategory.BOOKS,
    imageUrl: 'https://images.unsplash.com/photo-1503387762-592dea58ef21?q=80&w=800&auto=format&fit=crop', // Architecture and drafting tools
    description: 'I need to purchase a professional drafting board and surveying toolkit for my final year major project. This equipment is mandatory for our upcoming site surveys.',
    requestedAmount: 9200,
    raisedAmount: 4500,
    urgency: UrgencyLevel.MEDIUM,
    isAnonymous: false,
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 432000000).toISOString(),
  },

  // --- PENDING CASES FOR ADMIN OVERWATCH (Demoing Valid vs Invalid) ---
  {
    id: 'r_pending_valid_1',
    studentId: 'u8',
    studentName: 'Meera Nair',
    studentEmail: 'meera.24ucs@nita.ac.in',
    studentIdCardNumber: '24UCS088',
    title: 'Hostel Security Deposit Assistance',
    category: RequestCategory.HOUSING,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop', // Keys on a table
    description: 'Newly admitted student needing support for the mandatory hostel security deposit. My family is struggling with the sudden admission fee and needs a small cushion for the hostel part.',
    requestedAmount: 12000,
    raisedAmount: 0,
    urgency: UrgencyLevel.HIGH,
    isAnonymous: false,
    status: 'PENDING',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'r_pending_valid_2',
    studentId: 'u9',
    studentName: 'Vikram Sharma',
    studentEmail: 'vikram.23ume@iiita.ac.in',
    studentIdCardNumber: '23UME012',
    title: 'Laptop Repair for Online Assessments',
    category: RequestCategory.OTHER,
    imageUrl: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop', // Broken laptop screen
    description: 'My laptop screen cracked, making it impossible to attend lab viva and assessments. Need support for a replacement panel at the authorized center.',
    requestedAmount: 5800,
    raisedAmount: 0,
    urgency: UrgencyLevel.MEDIUM,
    isAnonymous: false,
    status: 'PENDING',
    createdAt: new Date(Date.now() - 14400000).toISOString(),
  },
  {
    id: 'r_pending_invalid',
    studentId: 'u_suspicious',
    studentName: 'Suspicious User',
    studentEmail: 'luxury.gamer@gmail.com', // INVALID EMAIL
    studentIdCardNumber: 'NO-CARD-PROVIDED',
    title: 'High-End Gaming Console for "Research"',
    category: RequestCategory.OTHER,
    imageUrl: 'https://images.unsplash.com/photo-1605898960710-99432e181281?q=80&w=800&auto=format&fit=crop', // PS5 controller/console
    description: 'I need a PlayStation 5 to "research" graphics processing and relax after classes. It costs a lot and I am a student so I deserve help from the community.',
    requestedAmount: 55000,
    raisedAmount: 0,
    urgency: UrgencyLevel.LOW,
    isAnonymous: false,
    status: 'PENDING',
    createdAt: new Date(Date.now() - 21600000).toISOString(),
  }
];

export const mockDonations: Donation[] = [];
