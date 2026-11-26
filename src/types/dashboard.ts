/* eslint-disable @typescript-eslint/no-explicit-any */

export interface ICardStat {
  total: number;
  published?: number;
  active?: number;
  upcoming?: number;
  pending?: number;
  open?: number;
  thisMonth?: number;
}

export interface IDashboardStats {
  doctors?: ICardStat;
  hospitals?: ICardStat;
  patients?: ICardStat;
  appointments?: ICardStat;
  medicineRequests?: ICardStat;
  medicalReports?: ICardStat;
  travelRequests?: ICardStat;
  hotels?: ICardStat;
  healthTips?: ICardStat;
  tutorials?: ICardStat;
  supportTickets?: ICardStat;
  revenue?: ICardStat;

  totalDoctors?: number;
  publishedDoctors?: number;
  totalHospitals?: number;
  publishedHospitals?: number;
  totalPatients?: number;
  activePatients?: number;
  totalAppointments?: number;
  upcomingAppointments?: number;
  totalMedicineRequests?: number;
  pendingMedicineRequests?: number;
  totalReports?: number;
  totalMedicalReports?: number;
  pendingReports?: number;
  totalTravelRequests?: number;
  activeTravelRequests?: number;
  totalHotels?: number;
  publishedHotels?: number;
  totalHealthTips?: number;
  publishedHealthTips?: number;
  totalTutorials?: number;
  publishedTutorials?: number;
  totalSupportTickets?: number;
  openSupportTickets?: number;
  totalRevenue?: number;
  thisMonthRevenue?: number;
  [key: string]: any;
}

export interface IDashboardStatsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IDashboardStats;
}

export interface IModuleItem {
  total: number;
  pending: number;
}

export interface IModuleOverviewData {
  doctors?: IModuleItem;
  hospitals?: IModuleItem;
  patients?: IModuleItem;
  appointments?: IModuleItem;
  medicines?: IModuleItem;
  reports?: IModuleItem;
  travel?: IModuleItem;
  hotels?: IModuleItem;
  healthTips?: IModuleItem;
  tutorials?: IModuleItem;
  support?: IModuleItem;
  payments?: IModuleItem;
  [key: string]: IModuleItem | any;
}

export interface IModuleOverviewResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IModuleOverviewData;
}

