MAGNUSBANE - UYGULAMA İÇİ YÖNETİCİ PANELİ

1) Uygulamada yönetici olarak kullanacağın hesapla önce normal kayıt ol.
2) Supabase Dashboard > SQL Editor bölümünü aç.
3) ADMIN_SETUP.sql dosyasını aç. YOUR_ADMIN_EMAIL_HERE yazan yeri kendi kayıt e-posta adresinle değiştir.
4) SQL'i çalıştır.
5) Uygulamadan çıkış yapıp tekrar giriş yap. Alt menüde Yönetim sekmesi görünür.

Bu ilk yönetici paneli sürümü yeni dizi kaydı ekleme arayüzünü içerir. Supabase shows tablosunda title, genre, description ve is_published alanları bulunmalıdır. Şema farklıysa SQL/uygulama alanları uyarlanmalıdır.

GÜVENLİK:
- SUPABASE_SECRET_KEY uygulamaya eklenmez. Sadece publishable key kullanılır.
- Admin yetkisi profiles.is_admin alanından okunur. İstemci arayüzünü gizlemek tek başına güvenlik değildir; yazma işlemleri RLS politikalarıyla korunmalıdır.
- Bölüm/video yükleme, premium erişim kontrolü ve Google Play abonelikleri bu sürümde henüz tamamlanmamıştır.
