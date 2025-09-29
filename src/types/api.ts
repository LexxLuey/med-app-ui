export interface Claim {
  id: number;
  claim_id: string;
  encounter_type?: string;
  service_date?: string;
  national_id?: string;
  member_id?: string;
  facility_id?: string;
  unique_id?: string;
  diagnosis_codes?: string;
  service_code?: string;
  paid_amount_aed?: number;
  approval_number?: string;
  status?: string;
  error_type?: string;
  error_explanation?: string;
  recommended_action?: string;
}

export interface UserLogin {
  username: string;
  password: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface HealthCheck {
  status: string;
  message: string;
}

export interface FileUploadResponse {
  filename: string;
  message: string;
  records_processed: number;
}

export interface ValidationResult {
  claim_id: string;
  status: string;
  error_type: string;
  error_explanation: string;
  recommended_action: string;
}

export interface TaskStatus {
  id: number;
  task_id: string;
  task_type: string;
  status: string;
  progress: number;
  message: string;
  created_at: string;
  updated_at: string;
  user_id: string;
  details: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
  }[];
}

export interface WaterfallData {
  category: string;
  count: number;
  amount?: number;
}

export interface ValidationClaim {
  id: number;
  claim_id: string;
  status: string;
  error_type: string;
  error_explanation: string;
  recommended_action: string;
  paid_amount_aed?: number;
  service_date?: string;
  encounter_type?: string;
}

export interface ValidationClaimsResponse {
  claims: ValidationClaim[];
  pagination: {
    total: number;
    skip: number;
    limit: number;
    has_more: boolean;
  };
  filters: {
    available_error_types: string[];
  };
}

export interface ApiError {
  detail: string;
}
