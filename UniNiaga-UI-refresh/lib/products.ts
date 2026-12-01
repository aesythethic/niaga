export type Product = { id:string; name:string; category:string; price:number; oldPrice?:number; badge?:string; image:string; tone:string; description:string; seller:string };
export const products:Product[] = [
 {id:'p1',name:'Kuki coklat buatan sendiri',category:'Makanan',price:12,badge:'Pilihan kampus',image:'photo-1499636136210-6f4ee915583e',tone:'sand',description:'Kuki coklat rangup dibakar segar oleh peniaga kampus.',seller:'Dapur Hani'},
 {id:'p2',name:'Set buku rujukan pengurusan',category:'Buku',price:35,image:'photo-1507842217343-583bb7270b66',tone:'sage',description:'Buku rujukan terpakai dalam keadaan baik untuk pelajar.',seller:'Aina Sofea'},
 {id:'p3',name:'Rekaan poster & slaid',category:'Servis',price:20,image:'photo-1498050108023-c5249f4df085',tone:'blue',description:'Servis reka bentuk poster dan slaid untuk tugasan dan acara.',seller:'Studio Faris'},
 {id:'p4',name:'Beg harian kampus',category:'Barangan',price:18,image:'photo-1553062407-98eeb64c6a62',tone:'cream',description:'Beg serbaguna yang ringan untuk kelas dan hujung minggu.',seller:'Nurin Craft'},
 {id:'p5',name:'Kelas asas pengaturcaraan',category:'Servis',price:25,oldPrice:30,image:'photo-1516321318423-f06f85e504b3',tone:'pink',description:'Sesi bimbingan asas pengaturcaraan secara dalam talian.',seller:'Studio Faris'},
 {id:'p6',name:'Kalkulator saintifik terpakai',category:'Barangan',price:40,image:'photo-1509228468518-180dd4864904',tone:'lavender',description:'Kalkulator saintifik terpakai yang telah diuji dan berfungsi.',seller:'Aina Sofea'},
 {id:'p7',name:'Novel untuk hujung minggu',category:'Buku',price:15,image:'photo-1519682337058-a94d519337bc',tone:'blue',description:'Novel pilihan untuk berehat selepas minggu kuliah.',seller:'Pusat Pelajar'},
 {id:'p8',name:'Bowl makan tengah hari',category:'Makanan',price:14,badge:'Buatan lokal',image:'photo-1512621776951-a57141f2eefd',tone:'sage',description:'Hidangan segar daripada dapur komuniti kampus.',seller:'Dapur Hani'}
];
export const categories=['Semua','Makanan','Buku','Barangan','Servis'];
