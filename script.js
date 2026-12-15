const def={company:{name:"",phone:"",email:"",address:"",logo:""},employees:[],clients:[],invoices:[],expenses:[],products:[],branches:[{id:1,name:"الفرع الرئيسي",address:"",phone:""}],stockMoves:[],settings:{lang:"ar",color:"#2563eb",currency:"",tax:0}};let D=load(),page="dash";
function load(){try{return {...def,...JSON.parse(localStorage.getItem("pm")||"{}")}}catch(e){return structuredClone(def)}}function save(){localStorage.setItem("pm",JSON.stringify(D));}
function ensureData(){D.products=D.products||[];D.branches=D.branches||[{id:1,name:"الفرع الرئيسي",address:"",phone:""}];D.stockMoves=D.stockMoves||[];D.invoices=D.invoices||[];D.employees=D.employees||[];D.clients=D.clients||[];D.expenses=D.expenses||[];D.settings=D.settings||{lang:"ar",color:"#2563eb",currency:"جنيه",tax:0};}
ensureData();
function money(x){return Number(x||0).toLocaleString(D.settings.lang=="en"?"en-EG":"ar-EG",{minimumFractionDigits:2})+" "+D.settings.currency}function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function go(p){page=p;draw()}function draw(){document.documentElement.lang=D.settings.lang;document.documentElement.dir=D.settings.lang=="ar"?"rtl":"ltr";document.documentElement.style.setProperty("--p",D.settings.color);let t={dash:"لوحة التحكم",inv:"الفواتير",emp:"الموظفون",cli:"العملاء",exp:"المصروفات",rep:"التقارير",set:"الإعدادات",prd:"المخزون والمنتجات",brn:"إدارة الفروع",help:"مركز المساعدة واللغات"};title.textContent=t[page];document.getElementById("companyLogo").innerHTML=D.company.logo?`<img src="${D.company.logo}" alt="Company Logo" style="max-width:120px;max-height:70px;border-radius:10px;background:white;padding:5px">`:"";document.body.setAttribute("data-print-title",t[page]);nav.innerHTML=[["dash","📊 لوحة التحكم"],["inv","🧾 الفواتير"],["emp","👷 الموظفون"],["cli","👥 العملاء"],["exp","💸 المصروفات"],["rep","📈 التقارير"],["set","⚙️ الإعدادات"],["prd","📦 المخزون والمنتجات"],["brn","🏢 إدارة الفروع"],["help","🧭 مركز المساعدة واللغات"]].map(x=>`<button class="${page==x[0]?'on':''}" onclick="go('${x[0]}')">${x[1]}</button>`).join("");({dash:dashboard,inv:invoices,emp:employees,cli:clients,exp:expenses,rep:reports,set:settings,prd:productsPage,brn:branchesPage,help:helpCenter}[page])();translatePage()}

const translations={
en:{
"لوحة التحكم":"Dashboard","الفواتير":"Invoices","الموظفون":"Employees","العملاء":"Clients","المصروفات":"Expenses","التقارير":"Reports","الإعدادات":"Settings",
"إجراءات سريعة":"Quick Actions","Create فاتورة":"Create Invoice","إضافة موظف":"Add Employee","صافي الربح التقديري":"Estimated Net Profit","Recent الفواتير":"Recent Invoices","لا توجد بيانات":"No data available",
"فاتورة جديدة":"New Invoice","العميل الاسم":"Client Name","العميل الهاتف":"Client Phone","العميل العنوان":"Client Address","التاريخ":"Date","المنتجات / الخدمات":"Products / Services","＋ إضافة منتج آخر":"＋ Add Another Product","الضريبة %":"Tax %","طريقة الدفع":"Payment Method","نقدًا":"Cash","تحويل InstaPay":"InstaPay Transfer","تحويل محفظة":"Wallet Transfer","Vodafone Cash":"Vodafone Cash","VISA":"VISA","Payment الحالة":"Payment Status","مدفوعة":"Paid","غير مدفوعة":"Unpaid","نوع الفاتورة":"Invoice Type","دفع كامل":"Full Payment","تقسيط":"Installments","عدد الأقساط":"Number of Installments","الدفعة المقدمة":"Down Payment","الفترة بين الأقساط (بالأيام)":"Days Between Installments","ملخص الفاتورة":"Invoice Summary","عدد المنتجات:":"Number of Products:","الإجمالي قبل الضريبة:":"Subtotal:","الضريبة:":"Tax:","الإجمالي النهائي:":"Grand Total:","المتبقي:":"Remaining:","قيمة كل قسط تقريبًا:":"Approx. Installment Amount:","حفظ الفاتورة":"Save Invoice","إلغاء":"Cancel","رقم الفاتورة":"Invoice No.","العميل":"Client","الإجمالي":"Total","الحالة":"Status","طباعة":"Print","حذف":"Delete","＋ فاتورة جديدة":"＋ New Invoice",
"الاسم":"Name","الوظيفة":"Job Title","الهاتف":"Phone","الراتب":"Salary","أيام الحضور":"Attendance Days","ملاحظات":"Notes","حفظ":"Save","البريد الإلكتروني":"Email","العنوان":"Address","＋ إضافة عميل":"＋ Add Client","＋ إضافة مصروف":"＋ Add Expense","الوصف":"Description","الفئة":"Category","المبلغ":"Amount",
"تخصيص النظام":"System Customization","Company الاسم":"Company Name","صورة الشركة / الشعار":"Company Logo","لم يتم اختيار صورة":"No image selected","العملة":"Currency","اللغة":"Language","لون النظام":"Theme Color","النسخ الاحتياطي":"Backup","تصدير البيانات":"Export Data","استيراد":"Import","حذف All Data":"Delete All Data",
"المبيعات":"Sales","المبالغ المحصلة":"Collected Amount","صافي الربح":"Net Profit","طباعة Report":"Print Report","جدول الأقساط":"Installment Schedule","القسط":"Installment","تاريخ الاستحقاق":"Due Date","مدفوع":"Paid","غير مدفوع":"Unpaid","العميل:":"Client:","طريقة الدفع:":"Payment Method:"
},
fr:{
"لوحة التحكم":"Tableau de bord","الفواتير":"Factures","الموظفون":"Employés","العملاء":"Clients","المصروفات":"Dépenses","التقارير":"Rapports","الإعدادات":"Paramètres",
"إجراءات سريعة":"Actions rapides","Create فاتورة":"Créer une facture","إضافة موظف":"Ajouter un employé","صافي الربح التقديري":"Bénéfice net estimé","Recent الفواتير":"Factures récentes","لا توجد بيانات":"Aucune donnée",
"فاتورة جديدة":"Nouvelle facture","العميل الاسم":"Nom du client","العميل الهاتف":"Téléphone du client","العميل العنوان":"Adresse du client","التاريخ":"Date","المنتجات / الخدمات":"Produits / Services","＋ إضافة منتج آخر":"＋ Ajouter un produit","الضريبة %":"Taxe %","طريقة الدفع":"Mode de paiement","نقدًا":"Espèces","تحويل InstaPay":"Virement InstaPay","تحويل محفظة":"Transfert portefeuille","Payment الحالة":"État du paiement","مدفوعة":"Payée","غير مدفوعة":"Non payée","نوع الفاتورة":"Type de facture","دفع كامل":"Paiement intégral","تقسيط":"Paiement échelonné","عدد الأقساط":"Nombre de versements","الدفعة المقدمة":"Acompte","الفترة بين الأقساط (بالأيام)":"Intervalle entre versements (jours)","ملخص الفاتورة":"Résumé de la facture","الإجمالي قبل الضريبة:":"Sous-total :","الضريبة:":"Taxe :","الإجمالي النهائي:":"Total final :","المتبقي:":"Restant :","حفظ الفاتورة":"Enregistrer la facture","إلغاء":"Annuler","رقم الفاتورة":"N° de facture","العميل":"Client","الإجمالي":"Total","الحالة":"Statut","طباعة":"Imprimer","حذف":"Supprimer","＋ فاتورة جديدة":"＋ Nouvelle facture",
"الاسم":"Nom","الوظيفة":"Poste","الهاتف":"Téléphone","الراتب":"Salaire","أيام الحضور":"Jours de présence","ملاحظات":"Remarques","حفظ":"Enregistrer","البريد الإلكتروني":"E-mail","العنوان":"Adresse","＋ إضافة عميل":"＋ Ajouter un client","＋ إضافة مصروف":"＋ Ajouter une dépense","الوصف":"Description","الفئة":"Catégorie","المبلغ":"Montant",
"تخصيص النظام":"Personnalisation du système","Company الاسم":"Nom de l’entreprise","صورة الشركة / الشعار":"Logo de l’entreprise","لم يتم اختيار صورة":"Aucune image sélectionnée","العملة":"Devise","اللغة":"Langue","لون النظام":"Couleur du thème","النسخ الاحتياطي":"Sauvegarde","تصدير البيانات":"Exporter les données","استيراد":"Importer","حذف All Data":"Supprimer toutes les données",
"المبيعات":"Ventes","المبالغ المحصلة":"Montants encaissés","صافي الربح":"Bénéfice net","طباعة Report":"Imprimer le rapport","جدول الأقساط":"Échéancier","القسط":"Versement","تاريخ الاستحقاق":"Date d’échéance","مدفوع":"Payé","غير مدفوع":"Non payé"
},
fa:{
"لوحة التحكم":"داشبورد","الفواتير":"فاکتورها","الموظفون":"کارمندان","العملاء":"مشتریان","المصروفات":"هزینه‌ها","التقارير":"گزارش‌ها","الإعدادات":"تنظیمات",
"إجراءات سريعة":"اقدامات سریع","Create فاتورة":"ایجاد فاکتور","إضافة موظف":"افزودن کارمند","صافي الربح التقديري":"سود خالص تخمینی","Recent الفواتير":"فاکتورهای اخیر","لا توجد بيانات":"داده‌ای وجود ندارد",
"فاتورة جديدة":"فاکتور جدید","العميل الاسم":"نام مشتری","العميل الهاتف":"تلفن مشتری","العميل العنوان":"نشانی مشتری","التاريخ":"تاریخ","المنتجات / الخدمات":"محصولات / خدمات","＋ إضافة منتج آخر":"＋ افزودن محصول دیگر","الضريبة %":"مالیات ٪","طريقة الدفع":"روش پرداخت","نقدًا":"نقدی","تحويل InstaPay":"انتقال InstaPay","تحويل محفظة":"انتقال کیف پول","Payment الحالة":"وضعیت پرداخت","مدفوعة":"پرداخت‌شده","غير مدفوعة":"پرداخت‌نشده","نوع الفاتورة":"نوع فاکتور","دفع كامل":"پرداخت کامل","تقسيط":"اقساط","عدد الأقساط":"تعداد اقساط","الدفعة المقدمة":"پیش‌پرداخت","ملخص الفاتورة":"خلاصه فاکتور","الإجمالي قبل الضريبة:":"جمع جزء:","الضريبة:":"مالیات:","الإجمالي النهائي:":"مبلغ نهایی:","المتبقي:":"باقی‌مانده:","حفظ الفاتورة":"ذخیره فاکتور","إلغاء":"لغو","رقم الفاتورة":"شماره فاکتور","العميل":"مشتری","الإجمالي":"مجموع","الحالة":"وضعیت","طباعة":"چاپ","حذف":"حذف","＋ فاتورة جديدة":"＋ فاکتور جدید",
"الاسم":"نام","الوظيفة":"سمت شغلی","الهاتف":"تلفن","الراتب":"حقوق","أيام الحضور":"روزهای حضور","ملاحظات":"یادداشت‌ها","حفظ":"ذخیره","البريد الإلكتروني":"ایمیل","العنوان":"نشانی","＋ إضافة عميل":"＋ افزودن مشتری","＋ إضافة مصروف":"＋ افزودن هزینه","الوصف":"شرح","الفئة":"دسته‌بندی","المبلغ":"مبلغ",
"تخصيص النظام":"شخصی‌سازی سیستم","Company الاسم":"نام شرکت","صورة الشركة / الشعار":"لوگوی شرکت","لم يتم اختيار صورة":"تصویری انتخاب نشده","العملة":"واحد پول","اللغة":"زبان","لون النظام":"رنگ پوسته","النسخ الاحتياطي":"پشتیبان‌گیری","تصدير البيانات":"خروجی گرفتن از داده‌ها","استيراد":"وارد کردن","حذف All Data":"حذف همه داده‌ها",
"المبيعات":"فروش","المبالغ المحصلة":"مبالغ دریافت‌شده","صافي الربح":"سود خالص","جدول الأقساط":"جدول اقساط","القسط":"قسط","تاريخ الاستحقاق":"سررسید","مدفوع":"پرداخت‌شده","غير مدفوع":"پرداخت‌نشده"
},
zh:{
"لوحة التحكم":"仪表板","الفواتير":"发票","الموظفون":"员工","العملاء":"客户","المصروفات":"支出","التقارير":"报告","الإعدادات":"设置",
"إجراءات سريعة":"快捷操作","Create فاتورة":"创建发票","إضافة موظف":"添加员工","صافي الربح التقديري":"预计净利润","Recent الفواتير":"最近的发票","لا توجد بيانات":"暂无数据",
"فاتورة جديدة":"新建发票","العميل الاسم":"客户姓名","العميل الهاتف":"客户电话","العميل العنوان":"客户地址","التاريخ":"日期","المنتجات / الخدمات":"产品 / 服务","＋ إضافة منتج آخر":"＋ 添加其他产品","الضريبة %":"税率 %","طريقة الدفع":"付款方式","نقدًا":"现金","تحويل InstaPay":"InstaPay 转账","تحويل محفظة":"钱包转账","Payment الحالة":"付款状态","مدفوعة":"已付款","غير مدفوعة":"未付款","نوع الفاتورة":"发票类型","دفع كامل":"全额付款","تقسيط":"分期付款","عدد الأقساط":"分期次数","الدفعة المقدمة":"首付款","ملخص الفاتورة":"发票摘要","الإجمالي قبل الضريبة:":"税前合计：","الضريبة:":"税费：","الإجمالي النهائي:":"最终总额：","المتبقي:":"剩余金额：","حفظ الفاتورة":"保存发票","إلغاء":"取消","رقم الفاتورة":"发票编号","العميل":"客户","الإجمالي":"总计","الحالة":"状态","طباعة":"打印","حذف":"删除","＋ فاتورة جديدة":"＋ 新建发票",
"الاسم":"姓名","الوظيفة":"职位","الهاتف":"电话","الراتب":"工资","أيام الحضور":"出勤天数","ملاحظات":"备注","حفظ":"保存","البريد الإلكتروني":"电子邮件","العنوان":"地址","＋ إضافة عميل":"＋ 添加客户","＋ إضافة مصروف":"＋ 添加支出","الوصف":"描述","الفئة":"类别","المبلغ":"金额",
"تخصيص النظام":"系统自定义","Company الاسم":"公司名称","صورة الشركة / الشعار":"公司标志","لم يتم اختيار صورة":"未选择图片","العملة":"货币","اللغة":"语言","لون النظام":"主题颜色","النسخ الاحتياطي":"备份","تصدير البيانات":"导出数据","استيراد":"导入","حذف All Data":"删除所有数据",
"المبيعات":"销售额","المبالغ المحصلة":"已收款金额","صافي الربح":"净利润","جدول الأقساط":"分期付款计划","القسط":"期数","تاريخ الاستحقاق":"到期日期","مدفوع":"已支付","غير مدفوع":"未支付"
},
hi:{
"لوحة التحكم":"डैशबोर्ड","الفواتير":"चालान","الموظفون":"कर्मचारी","العملاء":"ग्राहक","المصروفات":"खर्च","التقارير":"रिपोर्ट","الإعدادات":"सेटिंग्स",
"إجراءات سريعة":"त्वरित कार्रवाई","Create فاتورة":"चालान बनाएँ","إضافة موظف":"कर्मचारी जोड़ें","صافي الربح التقديري":"अनुमानित शुद्ध लाभ","Recent الفواتير":"हाल के चालान","لا توجد بيانات":"कोई डेटा उपलब्ध नहीं",
"فاتورة جديدة":"नया चालान","العميل الاسم":"ग्राहक का नाम","العميل الهاتف":"ग्राहक का फ़ोन","العميل العنوان":"ग्राहक का पता","التاريخ":"तारीख","المنتجات / الخدمات":"उत्पाद / सेवाएँ","＋ إضافة منتج آخر":"＋ एक और उत्पाद जोड़ें","الضريبة %":"कर %","طريقة الدفع":"भुगतान का तरीका","نقدًا":"नकद","تحويل InstaPay":"InstaPay ट्रांसफ़र","تحويل محفظة":"वॉलेट ट्रांसफ़र","Payment الحالة":"भुगतान स्थिति","مدفوعة":"भुगतान किया गया","غير مدفوعة":"भुगतान नहीं हुआ","نوع الفاتورة":"चालान का प्रकार","دفع كامل":"पूरा भुगतान","تقسيط":"किस्तों में भुगतान","عدد الأقساط":"किस्तों की संख्या","الدفعة المقدمة":"अग्रिम भुगतान","ملخص الفاتورة":"चालान सारांश","الإجمالي قبل الضريبة:":"कर से पहले कुल:","الضريبة:":"कर:","الإجمالي النهائي:":"अंतिम कुल:","المتبقي:":"शेष राशि:","حفظ الفاتورة":"चालान सहेजें","إلغاء":"रद्द करें","رقم الفاتورة":"चालान संख्या","العميل":"ग्राहक","الإجمالي":"कुल","الحالة":"स्थिति","طباعة":"प्रिंट","حذف":"हटाएँ","＋ فاتورة جديدة":"＋ नया चालान",
"الاسم":"नाम","الوظيفة":"पद","الهاتف":"फ़ोन","الراتب":"वेतन","أيام الحضور":"उपस्थिति के दिन","ملاحظات":"टिप्पणियाँ","حفظ":"सहेजें","البريد الإلكتروني":"ईमेल","العنوان":"पता","＋ إضافة عميل":"＋ ग्राहक जोड़ें","＋ إضافة مصروف":"＋ खर्च जोड़ें","الوصف":"विवरण","الفئة":"श्रेणी","المبلغ":"राशि",
"تخصيص النظام":"सिस्टम अनुकूलन","Company الاسم":"कंपनी का नाम","صورة الشركة / الشعار":"कंपनी का लोगो","لم يتم اختيار صورة":"कोई चित्र नहीं चुना गया","العملة":"मुद्रा","اللغة":"भाषा","لون النظام":"थीम का रंग","النسخ الاحتياطي":"बैकअप","تصدير البيانات":"डेटा निर्यात करें","استيراد":"आयात करें","حذف All Data":"सभी डेटा हटाएँ",
"المبيعات":"बिक्री","المبالغ المحصلة":"प्राप्त राशि","صافي الربح":"शुद्ध लाभ","جدول الأقساط":"किस्त अनुसूची","القسط":"किस्त","تاريخ الاستحقاق":"देय तिथि","مدفوع":"भुगतान किया गया","غير مدفوع":"भुगतान नहीं हुआ"
}};

Object.assign(translations.en,{
"Company management system🏢":"Company Management System🏢","الاسم":"Name","الوظيفة":"Job","الهاتف":"Phone","الراتب":"Salary","أيام الحضور":"Attendance Days","ملاحظات":"Notes","البريد الإلكتروني":"Email","العنوان":"Address",
"إضافة عميل":"Add Client","إضافة مصروف":"Add Expense","الوصف":"Description","الفئة":"Category","المبلغ":"Amount","تخصيص النظام":"System Customization","Company الاسم":"Company Name","صورة الشركة / الشعار":"Company Logo","لم يتم اختيار صورة":"No image selected","العملة":"Currency","اللغة":"Language","لون النظام":"System Color","النسخ الاحتياطي":"Backup","تصدير البيانات":"Export Data","استيراد":"Import","حذف All Data":"Delete All Data",
"الإجمالي":"Total","رقم الفاتورة":"Invoice Number","العميل":"Client","الحالة":"Status","القسط":"Installment","تاريخ الاستحقاق":"Due Date","جدول الأقساط":"Installment Schedule","طباعة Report":"Print Report","المبيعات":"Sales","المبالغ المحصلة":"Collected Amount","صافي الربح":"Net Profit","إجراءات سريعة":"Quick Actions","Recent الفواتير":"Recent Invoices",
"الخدمة / المنتج":"Service / Product","الكمية":"Quantity","السعر":"Price","حذف المنتج":"Remove Product","الإجمالي قبل الضريبة:":"Subtotal:","الإجمالي النهائي:":"Grand Total:","عدد المنتجات:":"Number of Products:","قيمة كل قسط تقريبًا:":"Approx. Installment Amount:","الفترة بين الأقساط (بالأيام)":"Days Between Installments","Payment الحالة":"Payment Status","العميل:":"Client:","طريقة الدفع:":"Payment Method:"
});
Object.assign(translations.fr,{
"Company management system🏢":"Système de gestion d’entreprise🏢","الاسم":"Nom","الوظيفة":"Poste","الهاتف":"Téléphone","الراتب":"Salaire","أيام الحضور":"Jours de présence","ملاحظات":"Notes","البريد الإلكتروني":"E-mail","العنوان":"Adresse",
"إضافة عميل":"Ajouter un client","إضافة مصروف":"Ajouter une dépense","الوصف":"Description","الفئة":"Catégorie","المبلغ":"Montant","تخصيص النظام":"Personnalisation du système","Company الاسم":"Nom de l’entreprise","صورة الشركة / الشعار":"Logo de l’entreprise","لم يتم اختيار صورة":"Aucune image sélectionnée","العملة":"Devise","اللغة":"Langue","لون النظام":"Couleur du système","النسخ الاحتياطي":"Sauvegarde","تصدير البيانات":"Exporter les données","استيراد":"Importer","حذف All Data":"Supprimer toutes les données",
"الإجمالي":"Total","رقم الفاتورة":"Numéro de facture","العميل":"Client","الحالة":"Statut","القسط":"Échéance","تاريخ الاستحقاق":"Date d’échéance","جدول الأقساط":"Échéancier","المبيعات":"Ventes","المبالغ المحصلة":"Montants encaissés","صافي الربح":"Bénéfice net",
"الخدمة / المنتج":"Service / Produit","الكمية":"Quantité","السعر":"Prix","حذف المنتج":"Supprimer le produit","الإجمالي النهائي:":"Total final :","عدد المنتجات:":"Nombre de produits :","الفترة بين الأقساط (بالأيام)":"Intervalle entre versements (jours)"
});
Object.assign(translations.fa,{
"Company management system🏢":"سیستم مدیریت شرکت🏢","الاسم":"نام","الوظيفة":"سمت","الهاتف":"تلفن","الراتب":"حقوق","أيام الحضور":"روزهای حضور","ملاحظات":"یادداشت‌ها","البريد الإلكتروني":"ایمیل","العنوان":"نشانی",
"إضافة عميل":"افزودن مشتری","إضافة مصروف":"افزودن هزینه","الوصف":"شرح","الفئة":"دسته","المبلغ":"مبلغ","تخصيص النظام":"تنظیمات سفارشی سیستم","Company الاسم":"نام شرکت","صورة الشركة / الشعار":"لوگوی شرکت","لم يتم اختيار صورة":"تصویری انتخاب نشده","العملة":"واحد پول","اللغة":"زبان","لون النظام":"رنگ سیستم","النسخ الاحتياطي":"پشتیبان‌گیری","تصدير البيانات":"خروجی داده‌ها","استيراد":"وارد کردن","حذف All Data":"حذف همه داده‌ها",
"الإجمالي":"مجموع","رقم الفاتورة":"شماره فاکتور","العميل":"مشتری","الحالة":"وضعیت","القسط":"قسط","تاريخ الاستحقاق":"سررسید","جدول الأقساط":"جدول اقساط","المبيعات":"فروش","المبالغ المحصلة":"مبالغ دریافتی","صافي الربح":"سود خالص",
"الخدمة / المنتج":"خدمت / محصول","الكمية":"تعداد","السعر":"قیمت","حذف المنتج":"حذف محصول","الإجمالي النهائي:":"مبلغ نهایی:","عدد المنتجات:":"تعداد محصولات:"
});
Object.assign(translations.zh,{
"Company management system🏢":"公司管理系统🏢","الاسم":"姓名","الوظيفة":"职位","الهاتف":"电话","الراتب":"工资","أيام الحضور":"出勤天数","ملاحظات":"备注","البريد الإلكتروني":"电子邮件","العنوان":"地址",
"إضافة عميل":"添加客户","إضافة مصروف":"添加支出","الوصف":"描述","الفئة":"类别","المبلغ":"金额","تخصيص النظام":"系统自定义","Company الاسم":"公司名称","صورة الشركة / الشعار":"公司标志","لم يتم اختيار صورة":"未选择图片","العملة":"货币","اللغة":"语言","لون النظام":"系统颜色","النسخ الاحتياطي":"备份","تصدير البيانات":"导出数据","استيراد":"导入","حذف All Data":"删除所有数据",
"الإجمالي":"总计","رقم الفاتورة":"发票编号","العميل":"客户","الحالة":"状态","القسط":"分期","تاريخ الاستحقاق":"到期日期","جدول الأقساط":"分期计划","المبيعات":"销售额","المبالغ المحصلة":"已收款金额","صافي الربح":"净利润",
"الخدمة / المنتج":"服务 / 产品","الكمية":"数量","السعر":"价格","حذف المنتج":"删除产品","الإجمالي النهائي:":"最终总额：","عدد المنتجات:":"产品数量："
});
Object.assign(translations.hi,{
"Company management system🏢":"कंपनी प्रबंधन प्रणाली🏢","الاسم":"नाम","الوظيفة":"पद","الهاتف":"फ़ोन","الراتب":"वेतन","أيام الحضور":"उपस्थिति के दिन","ملاحظات":"टिप्पणियाँ","البريد الإلكتروني":"ईमेल","العنوان":"पता",
"إضافة عميل":"ग्राहक जोड़ें","إضافة مصروف":"खर्च जोड़ें","الوصف":"विवरण","الفئة":"श्रेणी","المبلغ":"राशि","تخصيص النظام":"सिस्टम अनुकूलन","Company الاسم":"कंपनी का नाम","صورة الشركة / الشعار":"कंपनी का लोगो","لم يتم اختيار صورة":"कोई चित्र नहीं चुना गया","العملة":"मुद्रा","اللغة":"भाषा","لون النظام":"सिस्टम का रंग","النسخ الاحتياطي":"बैकअप","تصدير البيانات":"डेटा निर्यात करें","استيراد":"आयात करें","حذف All Data":"सभी डेटा हटाएँ",
"الإجمالي":"कुल","رقم الفاتورة":"चालान संख्या","العميل":"ग्राहक","الحالة":"स्थिति","القسط":"किस्त","تاريخ الاستحقاق":"देय तिथि","جدول الأقساط":"किस्त अनुसूची","المبيعات":"बिक्री","المبالغ المحصلة":"प्राप्त राशि","صافي الربح":"शुद्ध लाभ",
"الخدمة / المنتج":"सेवा / उत्पाद","الكمية":"मात्रा","السعر":"कीमत","حذف المنتج":"उत्पाद हटाएँ","الإجمالي النهائي:":"अंतिम कुल:","عدد المنتجات:":"उत्पादों की संख्या:"
});

function translatePage(){
 const lang=D.settings.lang||"ar", dict=translations[lang]||null;
 const rtl=(lang==="ar"||lang==="fa");
 document.documentElement.lang=lang==="zh"?"zh-CN":lang;
 document.documentElement.dir=rtl?"rtl":"ltr";
 document.querySelector(".side").style.left=rtl?"auto":"0";
 document.querySelector(".side").style.right=rtl?"0":"auto";
 document.querySelector(".side").style.direction=rtl?"rtl":"ltr";
 document.querySelector(".nav").style.direction=rtl?"rtl":"ltr";
 document.querySelector(".nav").querySelectorAll("button").forEach(b=>b.style.textAlign=rtl?"right":"left");
 document.querySelector(".main").style.marginRight=rtl?"245px":"0";
 document.querySelector(".main").style.marginLeft=rtl?"0":"245px";
 if(window.innerWidth<=800){
   document.querySelector(".side").style.position="static";
   document.querySelector(".side").style.width="100%";
   document.querySelector(".main").style.margin="0";
   document.querySelector(".main").style.width="100%";
 }else{
   document.querySelector(".side").style.position="fixed";
   document.querySelector(".side").style.width="245px";
   document.querySelector(".main").style.width="calc(100% - 245px)";
 }
 const brand=document.querySelector(".side h2");
 if(brand)brand.textContent=lang==="ar"?"نظام إدارة الشركات 🏢":(dict&&dict["Company management system🏢"]||"Company Management System🏢");
 document.title=lang==="ar"?"نظام إدارة الشركات":(dict&&dict["Company management system🏢"]||"Company Management System");
 if(!dict)return;
 const keys=Object.keys(dict).sort((x,y)=>y.length-x.length);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{
   let value=n.nodeValue;
   keys.forEach(k=>{if(value.includes(k))value=value.split(k).join(dict[k]);});
   n.nodeValue=value;
 });
 document.querySelectorAll("input,textarea").forEach(el=>{
   const key=el.getAttribute("placeholder");if(key&&dict[key])el.setAttribute("placeholder",dict[key]);
 });
}
function dashboard(){let s=D.invoices.reduce((a,x)=>a+x.total,0),e=D.expenses.reduce((a,x)=>a+x.amount,0);content.innerHTML=`<div class="grid">${stat("🧾","الفواتير",D.invoices.length)}${stat("💰","المبيعات",money(s))}${stat("👷","الموظفون",D.employees.length)}${stat("💸","المصروفات",money(e))}</div><div class="grid2"><div class="card"><h3>إجراءات سريعة</h3><button class="btn p" onclick="invoiceForm()">Create فاتورة</button> <button class="btn ok" onclick="employeeForm()">إضافة موظف</button></div><div class="card"><h3>صافي الربح التقديري</h3><div class="num">${money(s-e)}</div></div></div><div class="card"><h3>Recent الفواتير</h3>${invoiceTable(D.invoices.slice(-5).reverse())}</div>`}function stat(i,l,n){return `<div class="card"><div>${i}</div><div class="num">${n}</div><div class="muted">${l}</div></div>`}
function invoiceTable(a){if(!a.length)return"<p class='muted'>لا توجد بيانات</p>";return`<table class=table><tr><th>رقم الفاتورة</th><th>العميل</th><th>التاريخ</th><th>الإجمالي</th><th>المسدّد</th><th>المتبقي</th><th>الحالة</th><th>الإجراءات</th></tr>${a.map(x=>{let paid=invoicePaid(x),balance=Math.max(0,(+x.total||0)-paid);return`<tr><td>${esc(x.no)}</td><td>${esc(x.client)}</td><td>${x.date}</td><td>${money(x.total)}</td><td>${money(paid)}</td><td>${money(balance)}</td><td><span class="badge ${balance<=0?"paid":"unpaid"}">${balance<=0?"مدفوعة بالكامل":paid>0?"مدفوعة جزئيًا":"غير مدفوعة"}</span></td><td><button class="btn p" onclick="recordPayment('${x.id}')">تسجيل سداد</button> <button class="btn d" onclick="cancelPayment('${x.id}')">إلغاء سداد</button> <button class="btn o" onclick="printInv('${x.id}')">طباعة</button> <button class="btn p" onclick="invoiceForm('${x.id}')">تعديل</button> <button class="btn d" onclick="del('invoices','${x.id}')">حذف</button></td></tr>`}).join("")}</table>`}
function invoicePaid(inv){return (inv.payments||[]).filter(p=>!p.canceled).reduce((sum,p)=>sum+(+p.amount||0),0)}
function recordPayment(id){let inv=D.invoices.find(x=>String(x.id)===String(id));if(!inv)return;let balance=Math.max(0,(+inv.total||0)-invoicePaid(inv));if(balance<=0){alert("الفاتورة مسددة بالكامل بالفعل");return}let amount=prompt("أدخل مبلغ السداد. المتبقي: "+money(balance),String(balance));if(amount===null)return;amount=+amount;if(!Number.isFinite(amount)||amount<=0||amount>balance){alert("المبلغ غير صحيح أو أكبر من المبلغ المتبقي");return}let method=prompt("طريقة السداد (نقدًا / InstaPay / محفظة / Vodafone Cash / VISA):",inv.paymentMethod||"نقدًا");if(method===null)return;inv.payments=inv.payments||[];inv.payments.push({id:Date.now(),date:new Date().toISOString().slice(0,10),amount,method:method.trim(),canceled:false});let paid=invoicePaid(inv);inv.status=paid>=inv.total?"paid":paid>0?"partial":"unpaid";inv.amountPaid=paid;inv.balance=Math.max(0,inv.total-paid);save();draw();alert("تم تسجيل السداد بنجاح")}
function cancelPayment(id){let inv=D.invoices.find(x=>String(x.id)===String(id));if(!inv)return;let active=(inv.payments||[]).filter(p=>!p.canceled);if(!active.length){alert("لا توجد عمليات سداد فعالة لإلغائها");return}let list=active.map((p,i)=>`${i+1}) ${p.date} — ${money(p.amount)} — ${p.method}`).join("\n");let choice=prompt("اختر رقم عملية السداد المراد إلغاؤها:\n"+list,"1");if(choice===null)return;let payment=active[+choice-1];if(!payment){alert("اختيار غير صحيح");return}if(!confirm("تأكيد إلغاء السداد بقيمة "+money(payment.amount)+"؟"))return;payment.canceled=true;let paid=invoicePaid(inv);inv.amountPaid=paid;inv.balance=Math.max(0,inv.total-paid);inv.status=paid>=inv.total?"paid":paid>0?"partial":"unpaid";save();draw();alert("تم إلغاء عملية السداد وتحديث رصيد الفاتورة")}

function invoices(){content.innerHTML=`<div class=card><button class="btn p" onclick="invoiceForm()">＋ فاتورة جديدة</button><div style="overflow:auto;margin-top:15px">${invoiceTable(D.invoices.slice().reverse())}</div></div>`}
function invoiceForm(editId=null){
window.editingInvoiceId=editId;
let old=editId?D.invoices.find(x=>String(x.id)===String(editId)):null;
box.innerHTML=`<h2>🧾 ${old?"تعديل الفاتورة":"فاتورة جديدة"}</h2>
<form onsubmit="addفاتورة(event)">
<div class=form>
<div class=field><label>العميل الاسم</label><input id=fc required value="${esc(old?.client||"")}"></div>
<div class=field><label>العميل الهاتف</label><input id=fphone type=tel value="${esc(old?.phone||"")}"></div>
<div class=field><label>العميل العنوان</label><input id=faddr value="${esc(old?.address||"")}"></div>
<div class=field><label>التاريخ</label><input id=fd type=date value="${old?.date||new Date().toISOString().slice(0,10)}"></div>
</div>

<h3 style="margin:18px 0 8px">المنتجات / الخدمات</h3>
<div id="invoiceItems"></div>
<button type="button" class="btn o" onclick="addInvoiceItem()">＋ إضافة منتج آخر</button>

<div class=form style="margin-top:12px">
<div class=field><label>الضريبة %</label><input id=ft type=number value="${old?((old.tax/(old.subtotal||1))*100):D.settings.tax}" min=0></div>
<div class=field><label>طريقة الدفع</label><select id=fpm>
<option value="نقدًا">نقدًا</option>
<option value="تحويل InstaPay">تحويل InstaPay</option>
<option value="تحويل محفظة">تحويل محفظة</option>
<option value="Vodafone Cash">Vodafone Cash</option>
<option value="VISA">VISA</option>
</select></div>
<div class=field><label>Payment الحالة</label><select id=fs>
<option value=paid ${old?.status==="paid"?"selected":""}>مدفوعة</option><option value=unpaid ${old?.status==="unpaid"?"selected":""}>غير مدفوعة</option>
</select></div>
<div class=field><label>نوع الفاتورة</label><select id=installmentEnabled onchange="toggleInstallments()">
<option value="no" ${!old?.installment?"selected":""}>دفع كامل</option>
<option value="yes" ${old?.installment?"selected":""}>تقسيط</option>
</select></div>
<div id="installmentFields" class="full" style="display:none">
<div class="form">
<div class=field><label>عدد الأقساط</label><input id=installmentCount type=number min=2 value="${old?.installmentCount||3}"></div>
<div class=field><label>الدفعة المقدمة</label><input id=downPayment type=number min=0 step=.01 value="${old?.downPayment||0}"></div>
<div class=field><label>الفترة بين الأقساط (بالأيام)</label><input id=installmentDays type=number min=1 value="${old?.installmentDays||30}"></div>
</div>
</div>
</div>
<div id="invoicePreview" class="card" style="margin-top:12px"></div>
<br><button class="btn p">${old?"حفظ التعديلات":"حفظ الفاتورة"}</button>
<button type=button class="btn o" onclick=closeM()>إلغاء</button>
</form>`;
openM();
if(old){old.items.forEach(item=>{addInvoiceItem();let el=document.querySelector(".invoice-item:last-child");el.querySelector(".item-desc").value=item.desc;el.querySelector(".item-qty").value=item.qty;el.querySelector(".item-price").value=item.price;});document.getElementById("installmentEnabled").value=old.installment?"yes":"no";toggleInstallments();fpm.value=old.paymentMethod||"نقدًا";updateInvoicePreview();}
else addInvoiceItem();
}

function addInvoiceItem(){
let wrap=document.getElementById("invoiceItems");
let id=Date.now()+Math.floor(Math.random()*10000);
wrap.insertAdjacentHTML("beforeend",`
<div class="invoice-item card" data-item="${id}" style="margin-bottom:8px;padding:12px">
<div class=form>
<div class=field><label>الخدمة / المنتج</label><input class="item-desc" required oninput="updateInvoicePreview()"></div>
<div class=field><label>الكمية</label><input class="item-qty" type=number value=1 min=1 step=1 oninput="updateInvoicePreview()"></div>
<div class=field><label>السعر</label><input class="item-price" type=number min=0 step=.01 required oninput="updateInvoicePreview()"></div>
<div class=field style="display:flex;align-items:end">
<button type="button" class="btn d" onclick="this.closest('.invoice-item').remove();updateInvoicePreview()">حذف المنتج</button>
</div>
</div>
</div>`);
updateInvoicePreview();
}

function toggleInstallments(){
document.getElementById("installmentFields").style.display =
document.getElementById("installmentEnabled").value==="yes" ? "block" : "none";
updateInvoicePreview();
}

function getInvoiceItems(){
return [...document.querySelectorAll(".invoice-item")].map(el=>({
desc:el.querySelector(".item-desc").value.trim(),
qty:+el.querySelector(".item-qty").value||0,
price:+el.querySelector(".item-price").value||0
})).filter(x=>x.desc && x.qty>0);
}

function updateInvoicePreview(){
let items=getInvoiceItems();
let sub=items.reduce((a,x)=>a+x.qty*x.price,0);
let tax=sub*(+(document.getElementById("ft")?.value)||0)/100;
let total=sub+tax;
let installment = document.getElementById("installmentEnabled")?.value==="yes";
let down=+(document.getElementById("downPayment")?.value)||0;
let count=Math.max(2,+(document.getElementById("installmentCount")?.value)||2);
let remaining=Math.max(0,total-down);
let per=remaining/count;
let preview=document.getElementById("invoicePreview");
if(!preview)return;
preview.innerHTML=`<strong>ملخص الفاتورة</strong>
<div style="margin-top:8px">عدد المنتجات: ${items.length}</div>
<div>الإجمالي قبل الضريبة: ${money(sub)}</div>
<div>الضريبة: ${money(tax)}</div>
<div style="font-size:18px;font-weight:bold;margin-top:5px">الإجمالي النهائي: ${money(total)}</div>
${installment?`<div style="margin-top:8px">الدفعة المقدمة: ${money(down)}</div>
<div>المتبقي: ${money(remaining)}</div>
<div>عدد الأقساط: ${count}</div>
<div>قيمة كل قسط تقريبًا: ${money(per)}</div>`:""}`;
}

function addفاتورة(e){
e.preventDefault();
let items=getInvoiceItems();
if(!items.length){alert("أضف منتجًا واحدًا على الأقل");return;}

let sub=items.reduce((a,x)=>a+x.qty*x.price,0);
let tax=sub*(+ft.value||0)/100;
let total=sub+tax;
let isInstallment=installmentEnabled.value==="yes";
let down=isInstallment ? Math.min(Math.max(0,+downPayment.value||0),total) : total;
let count=isInstallment ? Math.max(2,+installmentCount.value||2) : 1;
let days=isInstallment ? Math.max(1,+installmentDays.value||30) : 0;
let remaining=Math.max(0,total-down);
let per=isInstallment ? remaining/count : 0;
let installments=[];

if(isInstallment){
let base=new Date(fd.value+"T00:00:00");
for(let i=1;i<=count;i++){
let d=new Date(base);
d.setDate(d.getDate()+days*i);
let amount=i===count ? remaining-per*(count-1) : per;
installments.push({
number:i,
dueDate:d.toISOString().slice(0,10),
amount:amount,
paid:false
});
}
}

let invoiceData={
id:window.editingInvoiceId||Date.now(),
no:window.editingInvoiceId?(D.invoices.find(x=>String(x.id)===String(window.editingInvoiceId))?.no||"INV-"+String(D.invoices.length).padStart(5,"0")):"INV-"+String(D.invoices.length+1).padStart(5,"0"),
client:fc.value,
phone:fphone.value,
address:faddr.value,
date:fd.value,
items:items,
desc:items.map(x=>x.desc).join("، "),
qty:items.reduce((a,x)=>a+x.qty,0),
price:sub,
tax:tax,
subtotal:sub,
total:total,
status:fs.value,
paymentMethod:fpm.value,
installment:isInstallment,
downPayment:down,
remaining:remaining,
installmentCount:count,
installmentDays:days,
installmentAmount:per,
installments:installments
};
if(window.editingInvoiceId){let idx=D.invoices.findIndex(x=>String(x.id)===String(window.editingInvoiceId));if(idx>=0)D.invoices[idx]=invoiceData;}
else D.invoices.push(invoiceData);
window.editingInvoiceId=null;
save();closeM();draw();
if(window.invoiceF1Print){window.invoiceF1Print=false;printInv(invoiceData.id);setTimeout(()=>document.getElementById("invoicePrintBtn")?.focus(),80);}
}
function employees(){content.innerHTML=`<div class=card><button class="btn p" onclick="employeeForm()">＋ إضافة موظف</button><table class=table><tr><th>الاسم</th><th>الوظيفة</th><th>الهاتف</th><th>الراتب</th><th></th></tr>${D.employees.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.job)}</td><td>${esc(x.phone)}</td><td>${money(x.salary)}</td><td><button class="btn p" onclick="employeeForm(${x.id})">تعديل</button> <button class="btn d" onclick="del('employees',${x.id})">حذف</button></td></tr>`).join("")}</table></div>`}
function employeeForm(editId=null){let old=editId?D.employees.find(x=>x.id==editId):null;box.innerHTML=`<h2>👷 ${old?"تعديل موظف":"إضافة موظف"}</h2><form onsubmit="addEmployee(event,${editId||"null"})"><div class=form><div class=field><label>الاسم</label><input id=en required value="${esc(old?.name||"")}"></div><div class=field><label>الوظيفة</label><input id=ej required value="${esc(old?.job||"")}"></div><div class=field><label>الهاتف</label><input id=ep value="${esc(old?.phone||"")}"></div><div class=field><label>الراتب</label><input id=es type=number value="${old?.salary||0}"></div><div class=field><label>أيام الحضور</label><input id=ea type=number value="${old?.attendance||0}"></div><div class=field><label>ملاحظات</label><input id=eno value="${esc(old?.note||"")}"></div></div><br><button class="btn p">حفظ</button></form>`;openM()}
function addEmployee(e,editId=null){e.preventDefault();let data={id:editId||Date.now(),name:en.value,job:ej.value,phone:ep.value,salary:+es.value||0,attendance:+ea.value||0,note:eno.value};if(editId){let i=D.employees.findIndex(x=>x.id==editId);if(i>=0)D.employees[i]=data}else D.employees.push(data);save();closeM();draw()}
function clients(){content.innerHTML=`<div class=card><button class="btn p" onclick="clientForm()">＋ إضافة عميل</button><table class=table><tr><th>الاسم</th><th>الهاتف</th><th>البريد الإلكتروني</th><th>العنوان</th><th></th></tr>${D.clients.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.phone)}</td><td>${esc(x.email)}</td><td>${esc(x.address)}</td><td><button class="btn p" onclick="clientForm(${x.id})">تعديل</button> <button class="btn d" onclick="del('clients',${x.id})">حذف</button></td></tr>`).join("")}</table></div>`}
function clientForm(editId=null){let old=editId?D.clients.find(x=>x.id==editId):null;box.innerHTML=`<h2>👥 ${old?"تعديل عميل":"إضافة عميل"}</h2><form onsubmit="addClient(event,${editId||"null"})"><div class=form><div class=field><label>الاسم</label><input id=cn required value="${esc(old?.name||"")}"></div><div class=field><label>الهاتف</label><input id=cp value="${esc(old?.phone||"")}"></div><div class=field><label>البريد الإلكتروني</label><input id=ce value="${esc(old?.email||"")}"></div><div class=field><label>العنوان</label><input id=ca value="${esc(old?.address||"")}"></div></div><br><button class="btn p">حفظ</button></form>`;openM()}function addClient(e,editId=null){e.preventDefault();let data={id:editId||Date.now(),name:cn.value,phone:cp.value,email:ce.value,address:ca.value};if(editId){let i=D.clients.findIndex(x=>x.id==editId);if(i>=0)D.clients[i]=data}else D.clients.push(data);save();closeM();draw()}
function expenses(){content.innerHTML=`<div class=card><button class="btn p" onclick="expenseForm()">＋ إضافة مصروف</button><table class=table><tr><th>الوصف</th><th>الفئة</th><th>التاريخ</th><th>المبلغ</th><th></th></tr>${D.expenses.map(x=>`<tr><td>${esc(x.desc)}</td><td>${esc(x.cat)}</td><td>${x.date}</td><td>${money(x.amount)}</td><td><button class="btn p" onclick="expenseForm(${x.id})">تعديل</button> <button class="btn d" onclick="del('expenses',${x.id})">حذف</button></td></tr>`).join("")}</table></div>`}
function expenseForm(editId=null){let old=editId?D.expenses.find(x=>x.id==editId):null;box.innerHTML=`<h2>💸 ${old?"تعديل مصروف":"إضافة مصروف"}</h2><form onsubmit="addExpense(event,${editId||"null"})"><div class=form><div class=field><label>الوصف</label><input id=xd required value="${esc(old?.desc||"")}"></div><div class=field><label>الفئة</label><input id=xc value="${esc(old?.cat||"")}"></div><div class=field><label>التاريخ</label><input id=xdate type=date value="${old?.date||new Date().toISOString().slice(0,10)}"></div><div class=field><label>المبلغ</label><input id=xa type=number min=0 step=.01 required value="${old?.amount||""}"></div></div><br><button class="btn p">حفظ</button></form>`;openM()}function addExpense(e,editId=null){e.preventDefault();let data={id:editId||Date.now(),desc:xd.value,cat:xc.value,date:xdate.value,amount:+xa.value};if(editId){let i=D.expenses.findIndex(x=>x.id==editId);if(i>=0)D.expenses[i]=data}else D.expenses.push(data);save();closeM();draw()}
function reports(){let s=D.invoices.reduce((a,x)=>a+x.total,0),e=D.expenses.reduce((a,x)=>a+x.amount,0),p=D.invoices.filter(x=>x.status=="paid").reduce((a,x)=>a+x.total,0);content.innerHTML=`<div class=grid>${stat("💰","المبيعات",money(s))}${stat("✅","المبالغ المحصلة",money(p))}${stat("💸","المصروفات",money(e))}${stat("📌","الالصافي",money(p-e))}</div><div class=card><button class="btn p" onclick=print()>🖨️ طباعة Report</button></div>`}
function settings(){content.innerHTML=`<div class=grid2><div class=card><h3>⚙️ تخصيص النظام</h3><form onsubmit="saveSet(event)"><div class=form><div class=field><label>Company الاسم</label><input id=sn value="${esc(D.company.name)}"></div><div class=field><label>الهاتف</label><input id=sp value="${esc(D.company.phone)}"></div><div class=field><label>البريد الإلكتروني</label><input id=se value="${esc(D.company.email)}"></div><div class=field><label>العنوان</label><input id=sa value="${esc(D.company.address)}"></div><div class=field><label>صورة الشركة / الشعار</label><input id=slogo type=file accept="image/*" onchange="previewLogo(event)"></div><div class="field full"><div id="logoPreview" style="margin-top:5px">${D.company.logo?`<img src="${D.company.logo}" alt="Company Logo" style="max-width:160px;max-height:90px;border:1px solid var(--border);border-radius:10px;padding:6px">`:"<span class=muted>لم يتم اختيار صورة</span>"}</div></div><div class=field><label>العملة</label><input id=sc value="${esc(D.settings.currency)}"></div><div class=field><label>الضريبة %</label><input id=st type=number value="${D.settings.tax}"></div><div class=field><label>اللغة</label><select id=sl><option value=ar ${D.settings.lang=="ar"?"selected":""}>العربية — العربية</option><option value=en ${D.settings.lang=="en"?"selected":""}>English — الإنجليزية</option><option value=fr ${D.settings.lang=="fr"?"selected":""}>Français — الفرنسية</option><option value=fa ${D.settings.lang=="fa"?"selected":""}>فارسی — الفارسية</option><option value=zh ${D.settings.lang=="zh"?"selected":""}>中文 — الصينية</option><option value=hi ${D.settings.lang=="hi"?"selected":""}>हिन्दी — الهندية</option></select></div><div class=field><label>لون النظام</label><input id=co type=color value="${D.settings.color}"></div></div><br><button class="btn p">حفظ</button></form></div><div class=card><h3>💾 النسخ الاحتياطي</h3><button class="btn p" onclick=backup()>تصدير البيانات</button><label class="btn o">استيراد<input type=file accept=.json onchange=restore(event) hidden></label><hr><button class="btn d" onclick=resetAll()>حذف All Data</button></div></div>`}
function previewLogo(e){let f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/")){alert("اختر صورة فقط");return}let r=new FileReader();r.onload=()=>{document.getElementById("logoPreview").innerHTML=`<img src="${r.result}" alt="Company Logo" style="max-width:160px;max-height:90px;border:1px solid var(--border);border-radius:10px;padding:6px">`};r.readAsDataURL(f)}
function saveSet(e){e.preventDefault();let finish=logo=>{D.company={name:sn.value,phone:sp.value,email:se.value,address:sa.value,logo:logo||D.company.logo||""};D.settings={...D.settings,currency:sc.value,tax:+st.value||0,lang:sl.value,color:co.value};save();draw()};let f=slogo.files[0];if(f){let r=new FileReader();r.onload=()=>finish(r.result);r.readAsDataURL(f)}else finish(D.company.logo||"")}
function del(k,i){if(confirm("هل أنت متأكد من رغبتك في الحذف؟")){D[k]=D[k].filter(x=>x.id!=i);save();draw()}}function openM(){modal.classList.add("show");translatePage()}function closeM(){modal.classList.remove("show")}
function backup(){let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(D,null,2)],{type:"application/json"}));a.download="نسخة-احتياطية-الشركة.json";a.click()}
function restore(e){let r=new FileReader();r.onload=()=>{try{D=JSON.parse(r.result);save();draw()}catch(x){alert("ملف غير صالح")}};r.readAsText(e.target.files[0])}
function resetAll(){if(confirm("حذف all data?")){localStorage.removeItem("pm");D=structuredClone(def);draw()}}
function printInv(i){
let x=D.invoices.find(a=>a.id==i);
let items=x.items || [{desc:x.desc,qty:x.qty,price:x.price}];
let rows=items.map(it=>`<tr>
<td>${esc(it.desc)}</td><td>${it.qty}</td><td>${money(it.price)}</td><td>${money(it.qty*it.price)}</td>
</tr>`).join("");

let installmentHtml="";
if(x.installment){
installmentHtml=`<h3>جدول الأقساط</h3>
<p>الدفعة المقدمة: ${money(x.downPayment)} — المتبقي: ${money(x.remaining)}</p>
<table class=table><tr><th>القسط</th><th>تاريخ الاستحقاق</th><th>المبلغ</th><th>الحالة</th></tr>
${x.installments.map(a=>`<tr><td>${a.number}</td><td>${a.dueDate}</td><td>${money(a.amount)}</td><td>${a.paid?"مدفوع":"غير مدفوع"}</td></tr>`).join("")}
</table>`;
}

box.innerHTML=`<div>
${D.company.logo?`<img src="${D.company.logo}" alt="Company Logo" style="max-width:140px;max-height:80px;display:block;margin-bottom:8px">`:""}<h1>${esc(D.company.name)}</h1>
<h2>فاتورة ${x.no}</h2>
<p>العميل: ${esc(x.client)}<br>الهاتف: ${esc(x.phone||"")}<br>العنوان: ${esc(x.address||"")}<br>التاريخ: ${x.date}</p>
<table class=table>
<tr><th>المنتج / الخدمة</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr>${rows}
</table>
<h3>الإجمالي قبل الضريبة: ${money(x.subtotal ?? x.total-(x.tax||0))}</h3>
<h3>الضريبة: ${money(x.tax||0)}</h3>
<h2>الإجمالي: ${money(x.total)}</h2>
<p>طريقة الدفع: ${esc(x.paymentMethod||"")}</p>
${installmentHtml}
${x.payments?.length?`<h3>سجل السداد</h3><table class=table><tr><th>التاريخ</th><th>المبلغ</th><th>الطريقة</th><th>الحالة</th></tr>${x.payments.map(p=>`<tr><td>${p.date}</td><td>${money(p.amount)}</td><td>${esc(p.method)}</td><td>${p.canceled?"ملغي":"فعال"}</td></tr>`).join("")}</table><p>إجمالي المسدد: ${money(invoicePaid(x))} — المتبقي: ${money(Math.max(0,x.total-invoicePaid(x)))}</p>`:""}
</div><br><button id="invoicePrintBtn" class="btn p" onclick=print() autofocus>طباعة</button>`;
openM();
}
// Help center and multilingual website translation (Google Translate requires internet access)
const languageCodes=`af sq am ar hy az eu be bn bs bg my ca ceb zh zh-CN zh-TW co hr cs da nl en eo et tl fi fr fy gl ka de el gu ht ha haw he hi hmn hu is ig id ga it ja jw kn kk km rw ko ku ky lo la lv lt lb mk mg ms ml mt mi mr mn ne no ny or ps fa pl pt pa ro ru sm gd sr st sn sd si sk sl so es su sw sv tg ta te th tr uk ur uz vi cy xh yi yo zu ab ace ach ada ady agq ak aln alt an ang arc arn arp as ast av awa ay bal ban bar ba bh bho bi br bra bug bue bzh ch chm cho chr chy ckb cv dz ee efi eml enm esu ext fan fat fj fo fon frp fur gaa gag gan gcr gil glk gn gom gor got grc gsw gv hak hil ho hsb hsn hu hup ia iba ido igb ik ilo inh io iu jbo jpr jrb kaa kab kac kam kbd kcg kfo kg ki kj kk kl kln kok kr krc kri krl ks ksh ku kum kv kw lad lah lam lb lez lfn lg li lij lkt lmo ln lo lrc lt lu lua lui lun luo lus luy lv mai mak man mdf men mfe mg mhk mi min mk ml mn mnc mni moh mos mr ms mt mua mul mus mwl my mzn na nah nap naq nb nd nds ne new ng nia niu nl nn nnh no nog non nqo nr nso nv nw ny nyn oc oj om or os osa ota pa pag pal pam pap pau pcd pdc pdt peo pfl pi pl pms pnt pon prg pro ps pt qu quc rm rn ro roa ru rup rw sa sah sat sc scn sco sd se sei sel sga sgn sh sn so sq sr ss st su sv sw syc syr szl ta tcy te tem teo tet tg th ti tig tk tl tlh tn to tpi tr ts tt tum tw tyv udm ug uk umb ur uz vai ve vec vep vi vls vo vot wa war was wo wuu xal xh xmf yao yap ybb yi yo yue za zgh zh zho zu`.split(/\s+/);
function languageOptions(){const dn=new Intl.DisplayNames(['en'],{type:'language'});return [...new Set(languageCodes)].map(c=>({code:c,name:dn.of(c)||c})).sort((a,b)=>a.name.localeCompare(b.name));}
function googleTranslateElementInit(){try{new google.translate.TranslateElement({pageLanguage:'ar',autoDisplay:false},'google_translate_element');}catch(e){}}
function loadGoogleTranslate(){if(window.google?.translate?.TranslateElement)return; if(document.getElementById('google-translate-script'))return;let sc=document.createElement('script');sc.id='google-translate-script';sc.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';sc.onerror=()=>{let el=document.getElementById('translateStatus');if(el)el.textContent='تعذر تحميل خدمة الترجمة. تحقق من اتصال الإنترنت أو استخدم قائمة اللغة داخل الإعدادات.'};document.head.appendChild(sc);}
function applyGoogleLanguage(code){let combo=document.querySelector('.goog-te-combo');if(combo){combo.value=code;combo.dispatchEvent(new Event('change'));}else{let status=document.getElementById('translateStatus');if(status)status.textContent='خدمة الترجمة تُحمّل الآن. بعد ظهور قائمة Google Translate، اختر اللغة منها أو أعد اختيارها هنا.';}}
function helpCenter(){let langs=languageOptions();content.innerHTML=`<section class="card"><h2>🧭 مركز المساعدة — دليل استخدام الموقع</h2><p>هذا المركز يشرح أقسام نظام إدارة الشركة، ويوفر اختيارًا واسعًا للغات لترجمة واجهة الموقع. استخدم زر القسم من القائمة الجانبية للوصول إليه.</p><h3>شرح أقسام الموقع</h3><div class="help-grid"><article><h4>📊 لوحة التحكم</h4><p>ملخص سريع لحركة العمل، والإحصاءات والإجراءات المختصرة المتاحة.</p></article><article><h4>🧾 الفواتير</h4><p>إنشاء الفواتير وتعديلها، إضافة المنتجات والخدمات والكميات والأسعار والضريبة، وتحديد الدفع الكامل أو التقسيط، ثم حفظ الفاتورة أو طباعتها. يمكن تسجيل دفعات وإلغاء دفعة مسجلة من جدول الفواتير.</p></article><article><h4>👷 الموظفون</h4><p>إضافة بيانات الموظفين مثل الاسم والوظيفة والهاتف والراتب وأيام الحضور والملاحظات، مع إمكانية التعديل والحذف.</p></article><article><h4>👥 العملاء</h4><p>حفظ بيانات العملاء الأساسية كالأسماء وأرقام الهاتف والبريد والعنوان، والرجوع إليها لتحديثها.</p></article><article><h4>💸 المصروفات</h4><p>تسجيل المصروفات مع الوصف والفئة والتاريخ والقيمة، ومراجعتها أو تعديلها.</p></article><article><h4>📈 التقارير</h4><p>عرض ملخصات وتقارير عن المبيعات والمبالغ المحصلة والمصروفات وصافي الربح، مع خيارات الطباعة حسب الشاشة المتاحة.</p></article><article><h4>⚙️ الإعدادات</h4><p>تخصيص اسم الشركة وبيانات الاتصال والشعار والعملة والضريبة ولون النظام واللغة، وكذلك تصدير نسخة احتياطية أو استيراد ملف بيانات.</p></article><article><h4>📦 المخزون والمنتجات</h4><p>إدارة المنتجات ورموز SKU وأسعار الشراء والبيع وكميات المخزون وحد التنبيه، وتسجيل التوريدات وحركات المخزون والبحث عن المنتجات.</p></article><article><h4>🏢 إدارة الفروع</h4><p>إضافة الفروع وتعديل بياناتها ومراجعة المنتجات المرتبطة بها، مع إمكانية تنفيذ تحويلات مخزون أساسية بين الفروع.</p></article></div><h3>خطوات بداية الاستخدام</h3><ol><li>افتح الإعدادات واكتب بيانات الشركة وحدد العملة والضريبة واللون واللغة.</li><li>أضف العملاء والموظفين والفروع والمنتجات التي تحتاجها.</li><li>سجّل المخزون الافتتاحي للمنتجات وتابع حد التنبيه للكميات المنخفضة.</li><li>أنشئ الفواتير وسجّل الدفعات والمصروفات، ثم راجع التقارير.</li><li>صدّر نسخة احتياطية من بياناتك بشكل دوري واحفظها في مكان آمن.</li></ol><div class="notice"><b>تنبيه مهم:</b> النسخة الحالية تعمل داخل المتصفح وتخزن البيانات محليًا في LocalStorage. البيانات لا تتزامن تلقائيًا بين أجهزة أو مستخدمين، ولا تحتوي على تسجيل دخول أو قاعدة بيانات مشتركة أو صلاحيات آمنة. لا تستخدمها لحفظ بيانات حساسة على أنها نظام إنتاج متعدد المستخدمين.</div></section><section class="card"><h2>🌐 ترجمة الموقع إلى أكثر من 200 لغة</h2><p>اللغات الست الموجودة في إعدادات النظام (العربية، الإنجليزية، الفرنسية، الفارسية، الصينية، والهندية) ما زالت متاحة. ويمكن استخدام خدمة Google Translate لاختيار لغات إضافية كثيرة؛ تحتاج الخدمة إلى اتصال بالإنترنت، وقد تختلف الترجمة الآلية في دقتها.</p><label for="wideLanguage"><b>اختر لغة من القائمة الموسعة (${langs.length} خيارًا لغويًا)</b></label><select id="wideLanguage" style="width:100%;max-width:520px;padding:12px;margin:10px 0" onchange="applyGoogleLanguage(this.value)"><option value="">-- اختر اللغة --</option>${langs.map(x=>`<option value="${esc(x.code)}">${esc(x.name)} (${esc(x.code)})</option>`).join('')}</select><div id="google_translate_element" style="margin:12px 0"></div><p id="translateStatus" class="muted">اضغط على القائمة أو استخدم أداة Google Translate الظاهرة لترجمة الصفحة. يلزم اتصال بالإنترنت.</p><button class="btn p" onclick="loadGoogleTranslate()">تحميل أداة الترجمة</button></section>`;loadGoogleTranslate();}

document.addEventListener("keydown",e=>{
if(e.key==="F1"){
const form=document.querySelector("#modal.show form[onsubmit*=addفاتورة]");
if(form){e.preventDefault();window.invoiceF1Print=true;form.requestSubmit();}
}
});
modal.onclick=e=>{if(e.target===modal)closeM()};draw();

// Inventory and branch module added to the original application
function productsPage(){
 content.innerHTML=`<div class="card"><button class="btn p" onclick="productForm()">＋ إضافة منتج</button>
 <input id="productSearch" placeholder="بحث بالاسم أو الكود" oninput="renderProducts()" style="padding:10px;border:1px solid var(--border);border-radius:8px;margin:10px;width:min(320px,100%)">
 <div id="productsTable"></div></div><div class="card"><h3>حركة المخزون</h3><div style="overflow:auto"><table class="table"><tr><th>التاريخ</th><th>المنتج</th><th>الفرع</th><th>الحركة</th><th>الكمية</th><th>ملاحظة</th></tr>${D.stockMoves.slice().reverse().map(m=>`<tr><td>${m.date}</td><td>${esc(m.productName)}</td><td>${esc(m.branchName)}</td><td>${esc(m.type)}</td><td>${m.qty}</td><td>${esc(m.note||"")}</td></tr>`).join("")}</table></div></div>`;
 renderProducts();
}
function renderProducts(){let q=(document.getElementById("productSearch")?.value||"").toLowerCase();let list=D.products.filter(p=>(p.name+" "+p.sku).toLowerCase().includes(q));document.getElementById("productsTable").innerHTML=`<table class="table"><tr><th>الكود</th><th>المنتج</th><th>سعر الشراء</th><th>سعر البيع</th><th>المخزون</th><th>حد التنبيه</th><th>الفرع</th><th>إجراءات</th></tr>${list.map(p=>`<tr><td>${esc(p.sku)}</td><td>${esc(p.name)}</td><td>${money(p.cost)}</td><td>${money(p.price)}</td><td><b>${p.stock}</b> ${p.stock<=p.min?"<span class='badge unpaid'>مخزون منخفض</span>":""}</td><td>${p.min}</td><td>${esc(D.branches.find(b=>b.id==p.branchId)?.name||"غير محدد")}</td><td><button class="btn p" onclick="productForm(${p.id})">تعديل</button> <button class="btn o" onclick="receiveStock(${p.id})">توريد</button> <button class="btn d" onclick="deleteProduct(${p.id})">حذف</button></td></tr>`).join("")}</table>`}
function productForm(id=null){let p=id?D.products.find(x=>x.id==id):null;box.innerHTML=`<h2>${p?"تعديل منتج":"إضافة منتج"}</h2><form onsubmit="saveProduct(event,${id||"null"})"><div class=form><div class=field><label>اسم المنتج</label><input id=pn required value="${esc(p?.name||"")}"></div><div class=field><label>الكود / SKU</label><input id=psku required value="${esc(p?.sku||"")}"></div><div class=field><label>الوصف</label><input id=pd value="${esc(p?.desc||"")}"></div><div class=field><label>سعر الشراء</label><input id=pc type=number min=0 step=.01 value="${p?.cost||0}"></div><div class=field><label>سعر البيع</label><input id=pp type=number min=0 step=.01 value="${p?.price||0}"></div><div class=field><label>الكمية الحالية</label><input id=pstock type=number min=0 step=1 value="${p?.stock||0}"></div><div class=field><label>حد المخزون المنخفض</label><input id=pmin type=number min=0 step=1 value="${p?.min||0}"></div><div class=field><label>الفرع</label><select id=pbranch>${D.branches.map(b=>`<option value="${b.id}" ${p?.branchId==b.id?"selected":""}>${esc(b.name)}</option>`).join("")}</select></div></div><br><button class="btn p">حفظ</button> <button type=button class="btn o" onclick=closeM()>إلغاء</button></form>`;openM()}
function saveProduct(e,id){e.preventDefault();let sku=psku.value.trim();if(D.products.some(p=>p.sku.toLowerCase()==sku.toLowerCase()&&p.id!=id)){alert("كود المنتج مستخدم بالفعل");return}let old=id?D.products.find(p=>p.id==id):null;let p={id:id||Date.now(),name:pn.value.trim(),sku,desc:pd.value,cost:+pc.value||0,price:+pp.value||0,stock:Math.max(0,+pstock.value||0),min:Math.max(0,+pmin.value||0),branchId:+pbranch.value};if(old){let diff=p.stock-old.stock;if(diff)stockMove(p,diff>0?"تعديل زيادة":"تعديل نقص",Math.abs(diff),"تعديل رصيد المنتج");Object.assign(old,p)}else{D.products.push(p);if(p.stock)stockMove(p,"رصيد افتتاحي",p.stock,"إضافة منتج")}save();closeM();draw()}
function stockMove(p,type,qty,note){D.stockMoves.push({id:Date.now()+Math.random(),date:new Date().toISOString().slice(0,10),productId:p.id,productName:p.name,branchId:p.branchId,branchName:D.branches.find(b=>b.id==p.branchId)?.name||"",type,qty,note})}
function receiveStock(id){let p=D.products.find(x=>x.id==id);let n=prompt("كمية التوريد:", "1");if(n===null)return;n=Math.floor(+n);if(n<=0){alert("أدخل كمية موجبة");return}p.stock+=n;stockMove(p,"توريد",n,"توريد مخزون");save();draw()}
function deleteProduct(id){if(D.invoices.some(i=>(i.items||[]).some(it=>it.productId==id))){alert("لا يمكن حذف منتج مرتبط بفواتير. يمكنك تعديل بياناته أو إيقاف استخدامه.");return}if(confirm("حذف المنتج؟")){D.products=D.products.filter(p=>p.id!=id);save();draw()}}
function branchesPage(){content.innerHTML=`<div class="card"><button class="btn p" onclick="branchForm()">＋ إضافة فرع</button><table class=table><tr><th>اسم الفرع</th><th>العنوان</th><th>الهاتف</th><th>المنتجات بالمخزون</th><th></th></tr>${D.branches.map(b=>`<tr><td>${esc(b.name)}</td><td>${esc(b.address)}</td><td>${esc(b.phone)}</td><td>${D.products.filter(p=>p.branchId==b.id).length}</td><td><button class="btn p" onclick="branchForm(${b.id})">تعديل</button> <button class="btn o" onclick="transferStock(${b.id})">تحويل مخزون</button></td></tr>`).join("")}</table></div>`}
function branchForm(id=null){let b=id?D.branches.find(x=>x.id==id):null;box.innerHTML=`<h2>${b?"تعديل فرع":"إضافة فرع"}</h2><form onsubmit="saveBranch(event,${id||"null"})"><div class=form><div class=field><label>اسم الفرع</label><input id=bn required value="${esc(b?.name||"")}"></div><div class=field><label>الهاتف</label><input id=bp value="${esc(b?.phone||"")}"></div><div class=field full><label>العنوان</label><input id=ba value="${esc(b?.address||"")}"></div></div><br><button class="btn p">حفظ</button></form>`;openM()}
function saveBranch(e,id){e.preventDefault();let b={id:id||Date.now(),name:bn.value.trim(),phone:bp.value,address:ba.value};if(id)Object.assign(D.branches.find(x=>x.id==id),b);else D.branches.push(b);save();closeM();draw()}
function transferStock(fromId){let candidates=D.products.filter(p=>p.branchId==fromId&&p.stock>0);if(!candidates.length){alert("لا توجد منتجات متاحة للتحويل من هذا الفرع");return}let productId=prompt("أدخل رقم المنتج من القائمة: "+candidates.map(p=>p.id+" — "+p.name+" (متاح "+p.stock+")").join("\\n"));let p=D.products.find(x=>x.id==+productId&&x.branchId==fromId);if(!p)return;let toId=+prompt("رقم الفرع المستلم: "+D.branches.filter(b=>b.id!=fromId).map(b=>b.id+" — "+b.name).join("\\n"));let target=D.branches.find(b=>b.id==toId&&b.id!=fromId);if(!target)return;let qty=Math.floor(+prompt("الكمية للتحويل:", "1"));if(qty<=0||qty>p.stock){alert("كمية غير صحيحة أو أكبر من المتاح");return}p.stock-=qty;let copy=D.products.find(x=>x.sku==p.sku&&x.branchId==toId);if(copy)copy.stock+=qty;else D.products.push({...p,id:Date.now(),branchId:toId,stock:qty});stockMove(p,"تحويل صادر",qty,"إلى "+target.name);stockMove({...p,branchId:toId},"تحويل وارد",qty,"من "+D.branches.find(b=>b.id==fromId).name);save();draw()}
