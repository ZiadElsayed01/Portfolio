# Ziad Portfolio

المشروع مقسوم إلى تطبيقين مستقلين:

- `client/`: واجهة React وTanStack Start.
- `server/`: Express API وقاعدة MongoDB.

## التشغيل المحلي

```powershell
cd client
npm.cmd install
npm.cmd run dev
```

```powershell
cd server
npm.cmd install
Copy-Item .env.example .env
# عدّل MONGODB_URI وبيانات المدير في .env
npm.cmd run dev
```

ضع رابط الـAPI المحلي في `client/.env`:

```env
VITE_API_URL=http://localhost:5000
```

لإنشاء مستخدم المدير وبيانات الموقع الأولية، شغّل `npm run seed` من مجلد `server`.
لا تستخدم بيانات المدير الافتراضية في الإنتاج.

## قاعدة البيانات على MongoDB Atlas

1. أنشئ حساباً ومشروعاً ثم Cluster في [MongoDB Atlas](https://www.mongodb.com/atlas).
2. من **Database Access** أنشئ مستخدم قاعدة بيانات بكلمة مرور قوية. لا تستخدم كلمة مرور حساب Atlas.
3. من **Network Access** اسمح باتصال تطبيق Vercel. عند عدم توفر عنوان خروج ثابت، يمكن مؤقتاً إضافة `0.0.0.0/0`؛ هذا يسمح بالاتصال من أي IP، لذلك استخدم كلمة مرور قوية وصلاحيات أقل ما يمكن.
4. من **Database > Connect > Drivers** انسخ connection string. استبدل `<db_password>` واسم قاعدة البيانات، مثلاً:

   ```text
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

   إذا احتوت كلمة المرور على رموز خاصة، قم بعمل URL-encoding لها.

5. أضف `MONGODB_URI` إلى إعدادات متغيرات البيئة في مشروع الـAPI على Vercel، وليس إلى الفرونت أو Git.
6. لتعبئة قاعدة جديدة بالبيانات الأولية، بعد ضبط `.env` المحلي شغّل `npm run seed` من `server`. إذا كانت لديك قاعدة محلية تريد نقل بياناتها، استخدم `mongodump` ثم `mongorestore` مع connection string الخاص بـAtlas.

## النشر على Vercel

أنشئ مشروعين منفصلين من نفس مستودع GitHub. لا تضع أسرار السيرفر في مشروع الفرونت.

### 1. نشر الباك إند

1. في Vercel اختر **Add New > Project** وحدد المستودع.
2. اجعل **Root Directory** هو `server`.
3. اختر **Other** إذا طُلب إطار العمل. أمر البناء `npm run build`، وInstall Command `npm install`. لا تحدد مجلد `dist` كمجلد static output؛ Vercel يشغّل `api/[...path].ts` كـ Serverless Function.
4. أضف متغيرات البيئة التالية إلى **Project Settings > Environment Variables** لبيئات Production، وأضف Preview عند الحاجة:

   - `MONGODB_URI`: connection string من Atlas.
   - `JWT_SECRET`: قيمة عشوائية طويلة وفريدة (مثلاً ناتج مولّد أسرار آمن).
   - `ADMIN_EMAIL`: بريد المدير.
   - `ADMIN_PASSWORD`: كلمة مرور قوية مؤقتة لإنشاء المدير.
   - `CORS_ORIGIN`: رابط الفرونت النهائي، مثل `https://your-client.vercel.app`، ويمكن إضافة أكثر من origin مفصولة بفواصل.

5. انشر المشروع، ثم شغّل `npm run seed` مرة واحدة من جهازك بعد إعداد `server/.env` الذي يحتوي على نفس متغيرات الإنتاج، أو نفّذ خطوة seed آمنة لمرة واحدة. ينشئ/يحدّث المستخدم الإداري، ويضيف بيانات المشاريع والمهارات والخبرات فقط إذا كانت مجموعاتها فارغة؛ لا تشغّله على كل طلب أو نشر.
6. تحقق من `https://<api-domain>/api/health`؛ المتوقع `{"status":"ok"}`. استخدم هذا الـorigin في `CORS_ORIGIN`، من دون `/api`.

### 2. نشر الفرونت إند

1. أنشئ مشروع Vercel آخر من نفس المستودع واجعل **Root Directory** هو `client`.
2. أمر البناء `npm run build`، وInstall Command `npm install`. إعداد Nitro في `client/vite.config.ts` يبني نسخة Vercel.
3. أضف متغير البيئة `VITE_API_URL` بقيمة رابط API المنشور، مثل `https://your-api.vercel.app`، من دون `/api` أو `/` في النهاية.
4. انشر الفرونت. بعد النشر تأكد أن قيمة `CORS_ORIGIN` في مشروع API تسمح بعنوان الفرونت الفعلي. عند استخدام Preview Deployments أضف عناوينها المطلوبة أيضاً.

## API Collection

استورد [ملف Postman](./server/postman/portfolio-api.postman_collection.json) إلى Postman. غيّر متغير `baseUrl` إلى رابط API، نفّذ **Login** لحفظ الـJWT تلقائياً في `token`، ثم استخدم مجلدات الإدارة. المجموعات المحمية تتطلب تسجيل الدخول.
