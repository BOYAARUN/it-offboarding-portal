export interface Employee {
  id: string;
  displayName: string;
  email: string;
  department: string;
  manager: string;
  title: string;
  mailboxType: string;
  accountEnabled: boolean;
  mfaEnabled: boolean;
  licenses: string[];
}