export enum Role {
  SUPER_ADMIN = "SUPER_ADMIN",
  PRODUCT_MANAGER = "PRODUCT_MANAGER",
  ORDER_MANAGER = "ORDER_MANAGER",
  INVENTORY_MANAGER = "INVENTORY_MANAGER",
  CUSTOMER_SUPPORT = "CUSTOMER_SUPPORT",
  FINANCE_ANALYST = "FINANCE_ANALYST",
}

export interface RegisterUserDTO {
  name: string;
  email: string;
  password: string;
  role?: Role;  // Optional, default CUSTOMER_SUPPORT
}

export interface LoginDTO {
  email: string;
  password: string;
}