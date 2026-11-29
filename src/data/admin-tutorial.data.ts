import { IAdminTutorialStat, IAdminTutorial } from "@/types/admin-tutorial.type";

export const DUMMY_ADMIN_TUTORIAL_STATS: IAdminTutorialStat[] = [
  { title: "Total Tutorials", value: "4", description: "All tutorials" },
  { title: "Published Tutorials", value: "3", description: "Visible in patient app" },
  { title: "Featured Tutorials", value: "1", description: "Highlighted" },
  { title: "Draft Tutorials", value: "1", description: "Need review" },
];

export const DUMMY_ADMIN_TUTORIALS: IAdminTutorial[] = [
  {
    id: "1",
    title: "Complete Medical Travel Guide 2026",
    category: "Travel Tips",
    views: "2.5k",
    featured: true,
    status: "Published",
  },
  {
    id: "2",
    title: "How to Book International Hospital Appointment",
    category: "Booking Guide",
    views: "2.5k",
    featured: false,
    status: "Published",
  },
  {
    id: "3",
    title: "Understanding Your Medical Report",
    category: "Consultation Tips",
    views: "1.8k",
    featured: false,
    status: "Published",
  },
  {
    id: "4",
    title: "Medicine Purchasing and Delivery Process",
    category: "Medicine Guide",
    views: "1.2k",
    featured: false,
    status: "Draft",
  },
];
