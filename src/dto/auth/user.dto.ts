export interface RootObject {
  msg: string;
  token: string;
  userData: UserData;
}

export interface UserDataDB extends UserData {
  passwordHash: string;
  _id: string;
  _v: number;
}

export interface UserData {
  city: string;
  config: Config;
  createdAt: Date;
  email: string;
  id: string;
  name: string;
  negocio: string;
  profile: Profile;
  roles: Role[];
  type: string;
  updatedAt: Date;
}

export interface Config {
  categories: Category[];
  company_data: CompanyData;
  notifications: Notifications;
  payment: Payment;
  system: System;
}

export interface Category {
  _id: string;
  name: string;
}

export interface CompanyData {
  cuil: string;
}

export interface Notifications {
  email: string;
  push: string;
}

export interface Payment {
  method: string;
}

export interface System {
  language: string;
  theme: string;
}

export interface Profile {
  address: string;
  city: string;
  country: string;
  email: string;
  photo: string;
  postal_code: string;
  province: string;
  username: string;
}

export interface Role {
  id: string;
  name: string;
}
