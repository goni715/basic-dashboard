export interface IAdminHotelStat {
  title: string;
  value: string;
  description: string;
}

export interface IHotelRoomItem {
  id?: string;
  name: string;
  price: number;
  capacity?: string;
  bedType?: string;
  features?: string[];
}

export interface IAdminHotel {
  _id?: string;
  id: string;
  name: string;
  slug?: string;
  type?: string;
  city: string;
  country: string;
  location?: string;
  nearbyHospital: string;
  distance: string;
  distanceValueMeters?: number;
  price: number | string;
  currency?: string;
  rating: number | string;
  reviewsCount?: number;
  description?: string;
  fullAbout?: string;
  locationNote?: string;
  featured?: boolean;
  bestValue?: boolean;
  image?: string;
  gallery?: string[];
  amenities: string[];
  amenityNames?: string[];
  address?: string;
  phone?: string;
  email?: string;
  checkIn?: string;
  checkOut?: string;
  hospitalTransferAvailable?: boolean;
  rooms?: IHotelRoomItem[];
  status: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IGetHotelsResponse {
  success: boolean;
  message?: string;
  meta: {
    page: number;
    limit: number;
    totalPages: number;
    total: number;
  };
  data: IAdminHotel[];
}

export interface IGetHotelStatsResponse {
  success: boolean;
  message?: string;
  data: {
    totalHotels: number;
    publishedHotels: number;
    nearHospitals: number;
    draftHotels: number;
  };
}
