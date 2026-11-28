export interface ICountryComparisonData {
  country: string;
  countryCode: string;
  costUSD: number;
  costBDT?: number;
  priceRangeUSD?: string;
  priceRangeBDT?: string;
  isLowerCost?: boolean;
  successRate?: string;
  accreditedHospitals?: string;
  hospitalStay?: string;
  recoveryTime?: string;
  fitToFly?: string;
  fullRecovery?: string;
  medicalVisaProcessing?: string;
  mainCities?: string;
  popularHospitals?: string[];

  // Budget
  budgetTreatmentPackage?: string;
  budgetRoomMeals?: string;
  budgetRoomMealsDuration?: string;
  budgetFlightsVisa?: string;
  budgetTotalUSD?: string;
  budgetTotalBDT?: string;

  // Recovery Timeline
  timelineHospitalStay?: string;
  timelinePostDischargeStay?: string;
  timelineFlyHome?: string;
  timelineFullRecovery?: string;

  // Visa, Travel & Stay
  visaType?: string;
  visaProcessing?: string;
  flightDuration?: string;
  airports?: string;
  hotelCosts?: string;
  dailyLiving?: string;
  visaDocumentsUrl?: string;
}

export interface IComparisonItem {
  _id: string;
  treatmentName: string;
  slug: string;
  category?: string;
  firstCountry: ICountryComparisonData;
  secondCountry: ICountryComparisonData;
  savingText?: string;
  savingsPercentage?: number;
  isPopular: boolean;
  status: "draft" | "published";
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetComparisonsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: IComparisonItem[];
}

export interface IComparisonStatsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    totalTreatments: number;
    totalCountries: number;
    totalComparisons: number;
    maxPossibleSaving: string;
  };
}

export interface ICreateComparisonPayload {
  treatmentName: string;
  category?: string;
  firstCountry: ICountryComparisonData;
  secondCountry: ICountryComparisonData;
  savingText?: string;
  savingsPercentage?: number;
  isPopular?: boolean;
  status?: "draft" | "published";
  description?: string;
}

export interface IUpdateComparisonPayload {
  treatmentName?: string;
  category?: string;
  firstCountry?: Partial<ICountryComparisonData>;
  secondCountry?: Partial<ICountryComparisonData>;
  savingText?: string;
  savingsPercentage?: number;
  isPopular?: boolean;
  status?: "draft" | "published";
  description?: string;
}
