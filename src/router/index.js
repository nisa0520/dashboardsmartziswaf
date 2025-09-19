import { createRouter, createWebHistory } from "vue-router";
 
// import dashboard from '../pages/master/dashboard'
import DefaultLayout from '../layout/DefaultLayout'

import home from '../pages/home'

// Data Master
import dataMaster from '../pages/dataMaster'
import dataMasjid from "../pages/dataMaster/dataMasjid";
// import editMasjid from "..pages/dataMaster/editMasjid"

import dataUmat from '../pages/dataMaster/dataUmat';
import jenisKurban from "../pages/dataMaster/jenisKurban";
import cluster from "../pages/dataMaster/cluster";

// Manajemen Zakat
import manajemenZakat from "../pages/manajemenZakat";
import kelolaZakat from "../pages/manajemenZakat/kelolaZakat";
import mustahik from "../pages/manajemenZakat/mustahik";
import hitKalkulasi from "../pages/manajemenZakat/hitKalkulasi";
import kalPembagi from "../pages/manajemenZakat/kalPembagi";
import distZakat from "../pages/manajemenZakat/distZakat";

// Manajemen Kurban
import manajemenKurban from "../pages/manajemenKurban";
import kurban from "../pages/manajemenKurban/kurban";
import distKurban from "../pages/manajemenKurban/distKurban";
import laporanKurban from "../pages/manajemenKurban/laporanKurban";

// Laporan
import laporan from "../pages/laporan";

// Catatan
import catatan from "../pages/catatan";
import pengeluaran from "../pages/catatan/pengeluaran";
import kategori from "../pages/catatan/kategori";

// Pengaturan
import pengaturan from "../pages/pengaturan";
import bahasa from "../pages/pengaturan/bahasa";
import pengCatatan from "../pages/pengaturan/pengCatatan";

import profile from "../pages/profile";
import sandi from '../pages/sandi';
import pin from '../pages/pin';

  const routes = [
    {
      path: '/',
      component: DefaultLayout,
      children: [
         {
          name: 'Beranda',
          path: '',
          component:home,
          meta: { title: 'Beranda' }
        },
        {
          name: 'dataMaster',
          path: '/dataMaster',
          component:dataMaster,
        },
        {
          name: 'dataMasjid',
          path: 'dataMaster/dataMasjid',
          component:dataMasjid,
          meta: { title: 'Data Masjid' }
        },
        // {
        //   name: 'editMasjid',
        //   path: 'dataMaster/editMasjid',
        //   component:editMasjid,
        //   meta: { title: 'Edit Data Masjid' }
        // },
         {
          name: 'dataUmat',
          path: 'dataMaster/dataUmat',
          component:dataUmat,
          meta: { title: 'Data Umat' }
        },
        {
          name: 'jenisKurban',
          path: 'dataMaster/jenisKurban',
          component:jenisKurban,
          meta: { title: 'Jenis Kurban' }
        },
        {
          name: 'cluster',
          path: 'dataMaster/cluster',
          component:cluster,
          meta: { title: 'Cluster/Wilayah' }
        },
        {
          name: 'manajemenZakat',
          path: '/manajemenZakat',
          component:manajemenZakat,
        },
        {
          name: 'kelolaZakat',
          path: 'manajemenZakat/kelolaZakat',
          component:kelolaZakat,
          meta: { title: 'Kelola Zakat Fitrah' }
        },
         {
          name: 'mustahik',
          path: 'manajemenZakat/mustahik',
          component:mustahik,
          meta: { title: 'Kelola Mustahik (Asnaf)' }
        },
        {
          name: 'hitKalkulasi',
          path: 'manajemenZakat/hitKalkulasi',
          component:hitKalkulasi,
          meta: { title: 'Perhitungan Kalkulasi' }
        },
        {
          name: 'kalPembagi',
          path: 'manajemenZakat/kalPembagi',
          component:kalPembagi,
          meta: { title: 'Kalkulasi Pembagian' }
        },
        {
          name: 'distZakat',
          path: 'manajemenZakat/distZakat',
          component:distZakat,
          meta: { title: 'Distribusi Zakat' }
        },
        {
          name: 'manajemenKurban',
          path: '/manajemenKurban',
          component:manajemenKurban,
        },
        {
          name: 'daftar',
          path: '/manajemenKurban/kurban',
          component:kurban,
          meta: { title: 'Daftar Kurban' }
        },
         {
          name: 'distKurban',
          path: '/manajemenKurban/distKurban',
          component:distKurban,
          meta: { title: 'Distribusi Kurban' }
        },
         {
          name: 'laporanKurban',
          path: '/manajemenKurban/laporanKurban',
          component:laporanKurban,
          meta: { title: 'Laporan Kurban' }
        },
         {
          name: 'laporan',
          path: '/laporan',
          component:laporan,
        },
         {
          name: 'catatan',
          path: '/catatan',
          component:catatan,
        },
         {
          name: 'pengeluaran',
          path: '/catatan/pengeluaran',
          component:pengeluaran,
          meta: { title: 'Catatan Pengeluaran' }
        },
         {
          name: 'kategori',
          path: '/catatan/kategori',
          component:kategori,
          meta: { title: 'Kategori Pengeluaran' }
        },
         {
          name: 'pengaturan',
          path: '/pengaturan',
          component:pengaturan,
        },
         {
          name: 'bahasa',
          path: '/pengaturan/bahasa',
          component:bahasa,
          meta: { title: 'Pengaturan Bahasa' }
        },
         {
          name: 'pengCatatan',
          path: '/pengaturan/pengCatatan',
          component:pengCatatan,
          meta: { title: 'Pengaturan Catatan' }
        },
         {
          name: 'profile',
          path: '/profile',
          component:profile,
          meta: { title: 'Profil'}
        },
         {
          name: 'sandi',
          path: '/sandi',
          component:sandi,
          meta: { title: 'Profil'}
        },
         {
          name: 'pin',
          path: '/pin',
          component:pin,
          meta: { title: 'Profil'}
        }
      ]
    },
       
  ];
const router = Router();
export default router;
function Router() {
    const router = new createRouter({
        history: createWebHistory(),
        routes,
    });
    return router;
}
  