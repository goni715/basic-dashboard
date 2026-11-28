export type TTestReportStatus = "verified" | "review_needed" | "pending" | string;

export interface ITestResultItem {
  parameterName: string;
  value: string;
  unit?: string;
  normalRange?: string;
}

export interface ITestReportItem {
  _id: string;
  id?: string;
  testId: string;
  reportCode?: string;
  reportName: string;
  hospitalName: string;
  reportDate: string;
  patientName: string;
  patientPhoneNumber: string;
  patientAge: string;
  patientGender: string;
  doctorUserId?: string;
  doctorId?: string;
  doctorName?: string;
  doctorEmail?: string;
  doctorPhone?: string;
  doctorTitle?: string;
  doctorSpecialization?: string;
  doctorHospital?: string;
  doctorDesignation?: string;
  doctor?: {
    _id?: string;
    fullName?: string;
    email?: string;
    phone?: string;
    profileImg?: string;
    title?: string;
    specialization?: string;
    hospital?: string;
    designation?: string;
  };
  testResults?: ITestResultItem[];
  summary?: string;
  status: TTestReportStatus;
  fileUrl?: string;
  createdAt: string;
  updatedAt: string;

  // UI normalized aliases
  patient?: string;
  hospital?: string;
  reportType?: string;
  uploadDate?: string;
  fileSize?: string;
  patientInfo?: {
    dob?: string;
    age?: string;
    gender?: string;
  };
  relatedReports?: string[];
}

export interface ITestReportPaginationMeta {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface IGetTestReportsResponse {
  success: boolean;
  message: string;
  meta: ITestReportPaginationMeta;
  data: ITestReportItem[];
}

export interface IGetSingleTestReportResponse {
  success: boolean;
  message: string;
  data: ITestReportItem;
}

export interface ITestReportQueryParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  status?: string;
  doctorId?: string;
  patientPhoneNumber?: string;
  reportDate?: string;
  startDate?: string;
  endDate?: string;
}
