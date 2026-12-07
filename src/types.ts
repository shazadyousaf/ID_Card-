export type NameTitle = 'Mr.' | 'Ms.' | 'Mrs.' | 'Dr.' | 'Prof.' | 'Engr.' | '';

export type StaffStatus = 'Active' | 'Pending' | 'Inactive';
export type VisitorStatus = 'Checked In' | 'Checked Out';
export type CardOrientation = 'landscape' | 'portrait';
export type PaperSize = 'A4' | 'Letter';

export type ActiveView =
  | 'tblStaffCards'
  | 'tblVisitorPasses'
  | 'frmStaffEntry'
  | 'frmVisitorEntry'
  | 'frmCardDesign'
  | 'rptSingleIDCard'
  | 'rptMultiIDCardPage'
  | 'rptVisitorIDCard'
  | 'sqlBlueprint';

export interface StaffCardRecord {
  id: string;
  cardNumber: string;
  title: NameTitle;
  fullName: string;
  jobTitle: string;
  department: string;
  bloodGroup: string;
  phone: string;
  email: string;
  issueDate: string;
  expiryDate: string;
  status: StaffStatus;
  photoUrl: string;
  selectedForPrint: boolean;
}

export interface VisitorCardRecord {
  id: string;
  passNumber: string;
  nameTitle: NameTitle;
  fullName: string;
  visitorTitle: string;
  organization: string;
  hostName: string;
  department: string;
  purpose: string;
  visitDate: string;
  validUntil: string;
  accessZone: string;
  photoUrl: string;
  status: VisitorStatus;
  selectedForPrint: boolean;
}

export interface CardSettings {
  organizationName: string;
  organizationSubtitle: string;
  cardAccentColor: string;
  visitorAccentColor: string;
  signatoryName: string;
  signatoryTitle: string;
  emergencyContact: string;
  cardOrientation: CardOrientation;
  paperSize: PaperSize;
  showCutMarks: boolean;
  showBackSide: boolean;
}
