# صدى SADA — متجر سماعات إلكتروني مبرمج بالكامل

متجر إلكتروني عربي (RTL) من 10 صفحات، برمجته **شركة رؤية** كنموذج قدرات: ليس واجهة ثابتة، بل نظام متجر يعمل فعليًا داخل المتصفح — مخزون حي، سلة وطلبات محفوظة، إتمام شراء بتحقق كامل، تتبع طلبات، ولوحة إدارة بمؤشرات حقيقية.

**المعاينة الحية:** https://roieaapps-collab.github.io/sada-store/

## لقطات من النظام

![المتجر](docs/sada-store.svg)

![لوحة الإدارة](docs/sada-admin.svg)

![منظومة المتجر](docs/sada-system.svg)

## المميزات المبرمجة

- **مخزون حي**: كل منتج يعرض كميته المتوفرة («متوفر: X» / «آخر X قطع» / «نفدت الكمية»)، وزر الإضافة يتعطل عند النفاد. تأكيد الطلب ينقص المخزون فورًا، وإلغاء الطلب من لوحة الإدارة يعيده، وزر «إعادة تعبئة +10» يرفع المخزون وينعكس في المتجر.
- **متجر كامل**: بحث فوري بعدّاد نتائج، فلترة فئات بعدّادات، ترتيب (السعر/الاسم)، وعرض سريع للمنتج.
- **سلة ذكية**: محفوظة بين الصفحات، حدود كمية بالمخزون، كوبون خصم SADA10 (10%)، حساب ضريبة القيمة المضافة والشحن، وشريط تقدم «باقي X ر.س للشحن المجاني».
- **إتمام شراء**: تحقق لكل حقل (جوال سعودي 05xxxxxxxx، مدينة، عنوان)، ملخص طلب حي بكميات قابلة للتعديل، دفع عند الاستلام أو بطاقة محاكاة بتنسيق تلقائي، ورقم طلب SADA-2026-XXXX.
- **تتبع الطلبات**: خط زمني بحالة الطلب وتوقيت كل مرحلة، يتحقق برقم الطلب والجوال.
- **لوحة إدارة**: مؤشرات (عدد الطلبات، الإيرادات، قيد الانتظار، تنبيهات مخزون منخفض ≤3)، جدول طلبات بتغيير حالة (تم الاستلام/قيد التجهيز/تم الشحن/تم التوصيل/ملغي)، إدارة مخزون، ورسائل عملاء من نموذج الدعم.
- **تجربة**: عربي RTL بخط Readex Pro، روابط حقيقية بين الصفحات، تنبيهات فورية، ومتجاوب بالكامل مع الجوال.

## حدود النسخة التجريبية (بصراحة)

- المنتجات والعلامة خيالية لغرض العرض؛ الدفع بالبطاقة محاكاة موسومة «تجريبي» ولا تُخصم مبالغ حقيقية.
- البيانات (المخزون/السلة/الطلبات/الرسائل) محفوظة في localStorage بمتصفح الزائر — نسخة عرض ثابتة بدون خادم.
- في مشاريع العملاء تُبنى نفس المنظومة على خادم وقاعدة بيانات وبوابات دفع حقيقية.

## التقنية

HTML/CSS/JavaScript بدون خطوات بناء — يعمل من GitHub Pages مباشرة. أعد البناء بـ `python3 build.py` (يولّد الصفحات من `src/` والصور من `img/`).

---

# SADA — Fully Programmed Headphones E-Commerce Store

An Arabic RTL e-commerce store (10 pages) programmed by **Roeia** as a capability showcase: a working store system in the browser — live inventory, persistent cart/orders, validated checkout, order tracking, and an admin dashboard with real KPIs.

## Programmed features

- **Live inventory**: per-product stock labels, add-to-cart disabled at zero; orders decrement stock, admin cancellations restore it, +10 restock reflects instantly in the store.
- **Store**: live search with result counts, category chips with counts, price/name sorting, quick-view modal.
- **Smart cart**: persists across pages, stock-capped quantities, SADA10 coupon (10%), VAT + shipping math, free-shipping progress bar.
- **Checkout**: per-field validation (Saudi mobile 05xxxxxxxx, city, address), live order summary with editable quantities, COD or simulated card with auto-formatting, order numbers SADA-2026-XXXX.
- **Order tracking**: status timeline with per-stage timestamps, verified by order number + phone.
- **Admin dashboard**: KPI cards (orders, revenue, pending, low-stock alerts ≤3), orders table with status changes, inventory restock, customer messages.

## Demo limits (honest)

Fictional brand/products for showcase; card payment is a labeled simulation; data persists in the visitor's localStorage (static demo, no server). Client projects run the same system on a server + database with real payment gateways.
