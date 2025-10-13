import { createRouter, createWebHistory } from "vue-router";
 
import DefaultLayout from '../layout/DefaultLayout'
import home from '../pages/home'
import Wizard from "../pages/Wizard";
import login from "../components/login";

// Data Master
import dataMaster from '../pages/dataMaster'
import dataMasjid from "../pages/dataMaster/dataMasjid";
// import editMasjid from "..pages/dataMaster/editMasjid"
import lihatUmat from "../pages/dataMaster/lihatUmat"
import dataSampah from "../pages/dataMaster/dataSampah"
import lihatAsnaf from "../pages/dataMaster/lihatAsnaf"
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
import arsipMuzakki from "../pages/manajemenZakat/arsipMuzakki";
import arsipAsnaf from "../pages/manajemenZakat/arsipAsnaf"
import tambahAsnaf from "../pages/manajemenZakat/tambahAsnaf"
import tambahDist from "../pages/manajemenZakat/tambahDist"
import tambahFitrah from "../pages/manajemenZakat/tambahFitrah"
import tambahMal from "../pages/manajemenZakat/tambahMal"

// Manajemen Kurban
import manajemenKurban from "../pages/manajemenKurban";
import kurban from "../pages/manajemenKurban/kurban";
import distKurban from "../pages/manajemenKurban/distKurban";
import laporanKurban from "../pages/manajemenKurban/laporanKurban";
import tambahKurban from "../pages/manajemenKurban/tambahKurban"
import tambahDistKurban from "../pages/manajemenKurban/tambahDistKurban"

// Laporan
import laporan from "../pages/laporan";
import laporanNonFi from "../pages/laporanNonFi";

// Catatan
import catatan from "../pages/catatan";
import pengeluaran from "../pages/catatan/pengeluaran";
import kategori from "../pages/catatan/kategori";
import tambahCatatan from "../pages/catatan/tambahCatatan"
import tambahKate from "../pages/catatan/tambahKate"

// Pengaturan
import pengaturan from "../pages/pengaturan";
import bahasa from "../pages/pengaturan/bahasa";
import pengCatatan from "../pages/pengaturan/pengCatatan";

// Profil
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
        {
          name: 'dataSampah',
          path: 'dataMaster/dataSampah',
          component:dataSampah
        },
         {
          name: 'dataUmat',
          path: 'dataMaster/dataUmat',
          component:dataUmat,
          meta: { title: 'Data Umat' }
        },
        {
          name: 'lihatUmat',
          path: 'dataMaster/lihatUmat',
          component:lihatUmat
        },
        {
          name: 'lihatAsnaf',
          path: 'dataMaster/lihatAsnaf',
          component:lihatAsnaf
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
          name: 'arsipMuzakki',
          path: 'manajemenZakat/arsipMuzakki',
          component:arsipMuzakki
        },
        {
          name: 'kelolaZakat',
          path: 'manajemenZakat/kelolaZakat',
          component:kelolaZakat,
          meta: { title: 'Kelola Zakat Fitrah' }
        },
        {
          name: 'arsipAsnaf',
          path: 'manajemenZakat/arsipAsnaf',
          component:arsipAsnaf
        },
        {
          name: 'tambahAsnaf',
          path: 'manajemenZakat/tambahAsnaf',
          component:tambahAsnaf
        },
        {
          name: 'tambahFitrah',
          path: 'manajemenZakat/tambahFitrah',
          component:tambahFitrah
        },
        {
          name: 'tambahMal',
          path: '/manajemenZakat/tambahMal',
          component:tambahMal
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
          name: 'tambahDist',
          path: 'manajemenZakat/tambahDist',
          component:tambahDist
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
          name: 'tambahKurban',
          path: 'manajemenKurban/tambahKurban',
          component:tambahKurban
        },
         {
          name: 'distKurban',
          path: '/manajemenKurban/distKurban',
          component:distKurban,
          meta: { title: 'Distribusi Kurban' }
        },
        {
          name: 'tambahDistKurban',
          path: '/manajemenKurban/tambahDistKurban',
          component:tambahDistKurban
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
          name: 'laporanNonFi',
          path: '/laporanNonFi',
          component:laporanNonFi,
        },
         {
          name: 'catatan',
          path: '/catatan',
          component:catatan,
        },
        {
          name: 'tambahCatatan',
          path: '/catatan/tambahCatatan',
          component:tambahCatatan,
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
          name: 'tambahKate',
          path: '/catatan/tambahKate',
          component:tambahKate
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
        },
        {
          name: 'Wizard',
          path: '/Wizard',
          component:Wizard
        }
      ]
    },
    {
    path: '/login',
    component: login,
    }
  ];
const router = Router();

// const router = new createRouter({
//   history: createWebHistory(),
//   routes
// });

router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('authUser')
  if (to.path !== '/login' && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router;
function Router() {
    const router = new createRouter({
        history: createWebHistory(),
        routes,
    });
    return router;
}
  