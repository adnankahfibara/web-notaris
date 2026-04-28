/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Client, Activity, WaitingClient } from './types';

export const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Ananda Dwi Putra',
    address: 'Jl. Sudirman No. 45, Jakarta Selatan',
    phone: '+62 812 3456 7890',
    email: 'ananda.dwi@email.com',
    serviceType: 'Akta Jual Beli',
    createdAt: '12 Okt 2023',
    initials: 'AD',
  },
  {
    id: '2',
    name: 'Siti Rahayu',
    address: 'Komp. Permata Hijau Blok C/12, Bandung',
    phone: '+62 856 9876 5432',
    email: 'siti.rahayu@gmail.com',
    serviceType: 'Pendirian PT',
    createdAt: '15 Okt 2023',
    initials: 'SR',
  },
  {
    id: '3',
    name: 'Hendra Pratama',
    address: 'Ruko Gading Serpong No. 8, Tangerang',
    phone: '+62 821 1122 3344',
    email: 'h.pratama@outlook.com',
    serviceType: 'Legalitas Dokumen',
    createdAt: '18 Okt 2023',
    initials: 'HP',
  },
  {
    id: '4',
    name: 'Maya Lestari',
    address: 'Jl. Merdeka No. 1, Yogyakarta',
    phone: '+62 878 5544 3322',
    email: 'maya.lestari@perusahaan.id',
    serviceType: 'Perjanjian Kerjasama',
    createdAt: '20 Okt 2023',
    initials: 'ML',
  },
  {
    id: '5',
    name: 'Rizky Wahyudi',
    address: 'Jl. Diponegoro Kav. 5, Surabaya',
    phone: '+62 813 9988 7766',
    email: 'rizky.w@gmail.com',
    serviceType: 'Warisan',
    createdAt: '22 Okt 2023',
    initials: 'RW',
  },
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: '1',
    type: 'Akte Jual Beli Selesai',
    details: 'Klien: Bapak Raharjo',
    time: '2 jam yang lalu',
    color: 'bg-primary',
  },
  {
    id: '2',
    type: 'Validasi Dokumen Pajak',
    details: 'Layanan: BPHTB',
    time: '5 jam yang lalu',
    color: 'bg-secondary',
  },
  {
    id: '3',
    type: 'Penjadwalan Ulang',
    details: 'Pertemuan: PT Maju Jaya',
    time: 'Kemarin',
    color: 'bg-error',
  },
];

export const MOCK_WAITING_LIST: WaitingClient[] = [
  {
    id: '1',
    name: 'Anisa Safitri',
    docType: 'Akte Pendirian PT',
    status: 'MENDESAK',
    initials: 'AS',
  },
  {
    id: '2',
    name: 'Bambang Wijaya',
    docType: 'Perjanjian Sewa',
    status: 'REVIEW',
    initials: 'BW',
  },
];
