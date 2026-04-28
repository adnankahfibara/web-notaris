/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ViewType = 'dashboard' | 'clients' | 'add-client' | 'login';

export interface Client {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  serviceType: string;
  createdAt: string;
  initials: string;
}

export interface Activity {
  id: string;
  type: string;
  details: string;
  time: string;
  color: string;
}

export interface WaitingClient {
  id: string;
  name: string;
  docType: string;
  status: 'MENDESAK' | 'REVIEW';
  initials: string;
}
