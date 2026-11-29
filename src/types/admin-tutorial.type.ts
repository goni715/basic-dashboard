export interface IAdminTutorialStat {
  title: string;
  value: string;
  description: string;
}

export interface ITutorialStep {
  step: number;
  title: string;
  desc: string;
}

export interface IAdminTutorial {
  _id?: string;
  id?: string;
  title: string;
  category: string;
  videoUrl?: string;
  thumbnail?: string;
  shortDesc?: string;
  fullDesc?: string;
  steps?: ITutorialStep[];
  tags?: string[];
  views: number | string;
  featured: boolean;
  status: "Published" | "Draft" | "Archive" | string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ITutorialStats {
  total: number;
  published: number;
  featured: number;
  draft: number;
}

export interface IGetTutorialsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: IAdminTutorial[];
}

export interface IGetTutorialStatsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: ITutorialStats;
}
