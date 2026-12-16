export interface UserDetails {
  name: string;
  password: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  country: string;
  mobileNumber: string;
}

export function generateRandomEmail() {
  const random = Math.floor(Math.random() * 10000);
  return `testuser${Date.now()}${random}@test.com`;
}
