
export interface BrandInfo {
  id: string;
  name: string;
  website: string;
  email: string;
  phone: string;
  address: string;
  wholesaleUrl: string;
  mapPolicy: string;
  amazonPolicy: string;
  contactPerson: string;
  linkedinUrl: string;
  sources: string[];
  status: 'pending' | 'processing' | 'completed' | 'failed';
  error?: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}
