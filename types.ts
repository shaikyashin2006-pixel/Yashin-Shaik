
export interface Contact {
  id: string;
  name: string;
  number: string;
  isPersonal: boolean;
  avatar: string;
}

export enum CallState {
  IDLE = 'IDLE',
  INCOMING = 'INCOMING',
  AUTHENTICATING = 'AUTHENTICATING',
  ACTIVE = 'ACTIVE',
  ENDED = 'ENDED'
}

export interface CallInfo {
  contact: Contact;
  startTime?: number;
}
