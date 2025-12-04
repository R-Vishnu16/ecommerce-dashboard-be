export interface CreateCustomerDTO {
  name: string;
  email: string;
  phone: string;
  segment?: "REGULAR" | "VIP" | "NEW";
  status?: "ACTIVE" | "INACTIVE";
  totalSpent?: number;
}

export interface UpdateCustomerDTO {
  name?: string;
  email?: string;
  phone?: string;
  segment?: "REGULAR" | "VIP" | "NEW";
  status?: "ACTIVE" | "INACTIVE";
  totalSpent?: number;
}
