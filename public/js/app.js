(() => {
'use strict';
document.documentElement.setAttribute('data-skin', 'alt'); // unified platform identity
function skinPicker() {
  const alt = document.documentElement.getAttribute('data-skin') === 'alt';
  return h('label', {class:'f'}, 'النسخة', h('select', {onchange:e => {
    const next = e.target.value === 'alt' ? 'alt' : 'base';
    if (next === 'alt') document.documentElement.setAttribute('data-skin', 'alt'); else document.documentElement.removeAttribute('data-skin');
    try { localStorage.setItem('hcm-skin', next); } catch (err) {}
    const menu = document.querySelector('.account-menu'); const open = menu?.open;
    render();
    if (open) { const m = document.querySelector('.account-menu'); if (m) { m.open = true; const st = m.querySelector('.settings'); if (st) st.open = true; } }
  }}, h('option', {value:'base', selected:!alt}, 'النسخة الأساسية'), h('option', {value:'alt', selected:alt}, 'النسخة البديلة')));
}
const languageKey = 'hcm-language';
let language = 'ar';
try { if (localStorage.getItem(languageKey) === 'en') language = 'en'; } catch (e) {}
const english = {
  'الحساب الشخصي':'Account', 'النسخة':'Version', 'النسخة الأساسية':'Primary version', 'النسخة البديلة':'Alternative version', 'الإعدادات':'Settings', 'اللغة':'Language', 'المظهر':'Appearance', 'تسجيل الخروج':'Sign out', 'تجربة الأدوار ببيانات تجريبية':'Try roles with sample data', 'العودة إلى المنصة الفعلية':'Back to the live platform', 'تبديل الدور':'Switch role', 'الدخول إلى المنصة':'Enter the platform', 'حساب العمل المسجّل':'Signed-in work account',
  'التبديل إلى الوضع الداكن':'Switch to dark mode', 'التبديل إلى الوضع الفاتح':'Switch to light mode',
  'مجموعة السلام القابضة':'Al Salam Holding Group', 'منصة امتثال رأس المال البشري':'Human Capital Compliance',
  'الامتثال الحكومي لشركات المجموعة':'Government compliance across group companies',
  'التنقل الرئيسي':'Main navigation', 'الرئيسية':'Home', 'لوحة المجموعة':'Group dashboard',
  'الاعتمادات':'Approvals', 'الإدارة والصلاحيات':'Administration & access',
  'مدير رأس المال البشري':'Head of Human Capital', 'مدير الشركة':'Company manager', 'ممثل الموارد البشرية':'HR representative',
  'قيادة المجموعة':'Group leadership', 'حساب بلا صلاحية':'Account without access', 'بدون صلاحية':'No access',
  'مستخدم':'User', 'تسجيل الدخول':'Sign in', 'اختر تجربة المستخدم':'Choose a user role', 'الدخول إلى المعاينة':'Open preview',
  'تبديل الدور':'Switch role', 'طلب صلاحية':'Request access', 'إعادة التحقق':'Check again',
  'جارٍ التحقق من الجلسة':'Checking your session', 'يتم التحقق من حساب العمل ونطاق الوصول.':'Verifying your account and access.',
  'استخدم حساب العمل للوصول إلى ملفات الامتثال المصرّح لك بها.':'Use your work account to access authorized compliance files.',
  'حسابك مسجّل، وتحتاج إلى تعيين دور ونطاق شركات. تواصل مع مسؤول المنصة لطلب الصلاحية.':'Your account needs a role and company access. Contact the platform administrator.',
  'هذه معاينة محلية ببيانات افتراضية. التغييرات تُحفظ في الذاكرة أثناء المعاينة وتزول عند إعادة تحميل الملف.':'This local preview uses sample data. Changes are kept in memory and reset when you reload.',
  'معاينة محلية · بيانات تجريبية':'Local preview · Sample data',
  'إدارة الصلاحيات والاعتماد النهائي لجميع الشركات.':'Manage access and final approvals across all companies.',
  'إعداد ملفات شركة المقاولات ورفع أدلتها وإرسالها.':'Prepare and submit Contracting Company reports and evidence.',
  'مراجعة ملفات شركة التجارة واعتمادها أو إعادتها.':'Review Trading Company reports and endorse or return them.',
  'الاطلاع على لوحة المجموعة ومؤشرات الشركات.':'View the group dashboard and company metrics.',
  'معاينة شاشة طلب الصلاحية.':'Preview the access request screen.',
  'الشركة القابضة':'Holding Company', 'شركة المقاولات':'Contracting Company', 'شركة التجارة':'Trading Company',
  'شركة الخدمات اللوجستية':'Logistics Company', 'شركة التقنية':'Technology Company',
  'نظرة عامة':'Overview', 'البيانات الشهرية':'Monthly reports', 'السجل':'History', 'الفريق':'Team',
  'سجل التدقيق':'Audit log', 'الشركة':'Company', 'الشركات':'Companies', 'الفترة':'Period', 'الحالة':'Status',
  'المؤشر':'Metric', 'المنصة':'Platform', 'هذا الشهر':'This month', 'الشهر السابق':'Previous month', 'التغيّر':'Change',
  'المرفقات':'Attachments', 'الملفات':'Files', 'الشهادات النظامية':'Regulatory certificates',
  'أرقام الشهر':'Monthly figures', 'حفظ مسودة':'Save draft', 'إرسال للاعتماد':'Submit for approval',
  'إرسال لمدير الشركة':'Send to company manager', 'فحص المطابقة':'Validation', 'فحص المطابقة الآلي':'Automated validation',
  'معتمد':'Approved', 'مسودة':'Draft', 'لم يبدأ':'Not started', 'معاد للتعديل':'Returned',
  'بانتظار مدير الشركة':'Awaiting company manager', 'بانتظار الاعتماد النهائي':'Awaiting final approval',
  'اعتماد نهائي':'Final approval', 'الاعتماد النهائي':'Final approval', 'اعتماد مدير الشركة':'Company manager endorsement',
  'إعادة للتعديل':'Return for changes', 'إعادة فتح بإصدار جديد':'Reopen as new revision',
  'اعتماد ورفع للاعتماد النهائي':'Endorse and submit for final approval',
  'الوقت':'Time', 'المستخدم':'User', 'الإجراء':'Action', 'التفاصيل':'Details', 'فتح':'Open', 'معاينة':'Preview', 'إزالة':'Remove',
  'إجمالي الموظفين':'Total employees', 'لون النطاق':'Nitaqat band', 'العقود الموثقة (%)':'Documented contracts (%)',
  'الالتزام بحماية الأجور (%)':'Wage protection compliance (%)', 'المشتركون في التأمينات':'GOSI subscribers',
  'السعوديون المحتسبون في نطاقات':'Saudis counted in Nitaqat', 'سعوديون غير محتسبين':'Saudis not counted',
  'نسبة التوطين المطلوبة (%)':'Required localization rate (%)', 'مخالفات مفتوحة':'Open violations',
  'رخص عمل تنتهي خلال 30 يوماً':'Work permits expiring within 30 days',
  'الإدخال والإرسال':'Preparation and submission', 'التوطين':'Localization', 'العودة للرئيسية':'Back to home',
  'إقامات تنتهي خلال 30 يوماً':'Residency permits expiring within 30 days',
  'المستحقات والغرامات (ر.س)':'Dues and fines (SAR)', 'تغطية التأمين الطبي (%)':'Medical coverage (%)',
  'دعم هدف المستحق (ر.س)':'HRDF support due (SAR)', 'الفترات':'Reporting periods'
};
Object.assign(english, {"مسؤول المنصة": "Platform admin", "مسؤولو المنصة": "Platform admins", "لهم صلاحيات مدير رأس المال البشري كاملة: إضافة المستخدمين وتعيين أدوارهم، والإعدادات، والاعتماد النهائي. يُشارَك معهم الرابط بصلاحية «محرر».": "They have the full powers of the Head of Human Capital: adding users and assigning roles, settings, and final approval. Share the link with them as \"Editor\".", "إضافة المسؤولين وإزالتهم متاحة لمالك المنصة فقط.": "Only the platform owner can add or remove admins.", "إضافة مسؤول منصة": "Platform admin added", "إزالة مسؤول منصة": "Platform admin removed", "مسؤولاً للمنصة": "as platform admin", "الإدارة متاحة لمدير رأس المال البشري ومسؤولي المنصة": "Administration is available to the Head of Human Capital and platform admins", "خطوتان لكل مستخدم: شارك المنصة معه من زر المشاركة، ثم أضفه هنا بالدور المناسب. صلاحية المشاركة «مساهم» تكفي لممثل الموارد البشرية ومدير الشركة وقيادة المجموعة، وتُمنح «محرر» لمسؤولي المنصة فقط. الصلاحيات هنا تحدد ما يظهر لكل مستخدم داخل المنصة، والاعتماد النهائي والإدارة لك ولمسؤولي المنصة.": "Two steps per user: share the platform with them from the Share button, then add them here with the right role. \"Contributor\" sharing is enough for HR representatives, company managers and group leadership; give \"Editor\" to platform admins only. Access here decides what each user sees in the platform; final approval and administration belong to you and the platform admins.", "عرض": "View", "تنزيل": "Download", "إغلاق": "Close", "تعذّر فتح الملف": "Could not open the file", "تعذّرت المعاينة، نزّل الملف": "Preview unavailable, download the file", "الملف أكبر من 10 ميجابايت:": "File larger than 10 MB:", "تعذّر الاتصال بالبيانات": "Could not reach the data"}, {"منصة امتثال رأس المال البشري": "Human Capital Compliance Platform", "— منصة امتثال رأس المال البشري": "— Human Capital Compliance Platform", "الامتثال الحكومي لشركات المجموعة": "Government compliance across group companies", "مجموعة السلام القابضة": "Al Salam Holding Group", "السلام للمقاولات والديكورات": "Al Salam Contracting & Decorations", "شركة السلام": "Al Salam Company", "أسوة": "OSMA", "السلام للبحث والتطوير": "Al Salam Research & Development", "الشركة القابضة": "Holding Company", "شركة المقاولات": "Contracting Company", "شركة التجارة": "Trading Company", "شركة الخدمات اللوجستية": "Logistics Company", "شركة التقنية": "Technology Company", "قوى": "Qiwa", "مدد": "Mudad", "التأمينات الاجتماعية": "GOSI", "مقيم / أبشر أعمال": "Muqeem / Absher Business", "مجلس الضمان الصحي": "Council of Health Insurance", "هدف": "HRDF", "أخرى": "Other", "بلاتيني": "Platinum", "أخضر مرتفع": "High Green", "أخضر متوسط": "Medium Green", "أخضر منخفض": "Low Green", "أحمر": "Red", "شهادة السعودة": "Saudization certificate", "شهادة التأمينات": "GOSI certificate", "شهادة الزكاة": "Zakat certificate", "هيئة الزكاة والضريبة": "ZATCA", "السجل التجاري": "Commercial registration", "المركز السعودي للأعمال": "Saudi Business Center", "وثيقة التأمين الطبي": "Medical insurance policy", "رخصة البلدية": "Municipal license", "بلدي": "Balady", "شهادة الدفاع المدني": "Civil defense certificate", "سلامة": "Salamah", "لون النطاق": "Nitaqat band", "إجمالي الموظفين": "Total employees", "السعوديون المحتسبون في نطاقات": "Saudis counted in Nitaqat", "سعوديون غير محتسبين": "Saudis not counted", "نسبة التوطين كما تظهر في قوى (%)": "Saudization rate as shown in Qiwa (%)", "نسبة التوطين كما تظهر في قوى": "Saudization rate as shown in Qiwa", "نسبة التوطين المطلوبة (%)": "Required Saudization rate (%)", "نسبة التوطين المطلوبة": "required Saudization rate", "العقود الموثقة (%)": "Documented contracts (%)", "مخالفات مفتوحة": "Open violations", "رخص عمل تنتهي خلال 30 يوماً": "Work permits expiring within 30 days", "الالتزام بحماية الأجور (%)": "Wage protection compliance (%)", "المشتركون في التأمينات": "GOSI subscribers", "المستحقات والغرامات (ر.س)": "Dues and fines (SAR)", "إقامات تنتهي خلال 30 يوماً": "Iqamas expiring within 30 days", "تغطية التأمين الطبي (%)": "Medical insurance coverage (%)", "دعم هدف المستحق (ر.س)": "HRDF support due (SAR)", "ر.س": "SAR", "مدير رأس المال البشري": "Head of Human Capital", "قيادة المجموعة": "Group leadership", "مدير الشركة": "Company manager", "ممثل الموارد البشرية": "HR representative", "بدون صلاحية": "No access", "حساب بلا صلاحية": "Account without access", "حفظ مسودة": "Save draft", "إرسال": "Submit", "لم يبدأ": "Not started", "مسودة": "Draft", "بانتظار مدير الشركة": "Awaiting company manager", "بانتظار الاعتماد النهائي": "Awaiting final approval", "معاد للتعديل": "Returned for changes", "معتمد": "Approved", "الإدخال والإرسال": "Entry & submission", "اعتماد مدير الشركة": "Company manager endorsement", "الاعتماد النهائي": "Final approval", "مراحل الاعتماد": "Approval stages", "متأخر": "Late", "دون توصية": "Without endorsement", "التوطين": "Saudization", "والمطلوب": "and required", "من": "of", "(أنت)": "(you)", "أنت": "You", "مستخدم": "User", "شعار": "Logo", "تغيّر": "changed", "عن": "from", "تنتهي خلال": "expires within", "يوماً": "days", "يوم": "day", "أيام": "days", "اليوم": "Today", "شركة": "company", "شركات": "companies", "شركات.": "companies.", "ملف": "file", "ملفات": "files", "إجراء": "action", "إجراءات": "actions", "نعم": "Yes", "إلغاء": "Cancel", "حذف": "Delete", "إضافة": "Add", "إلى": "to", "فتح": "Open", "معاينة": "Preview", "إزالة": "Remove", "نقطة": "pts", "الإصدار": "Version", "ملاحظة": "Note", "اختر": "Choose", "أرقام": "Figures for", "تجريبي": "Sample", "تجريبية": "Sample", "(تجريبي)": "(sample)", "لا شيء.": "Nothing.", "لا نتائج": "No results", "· ضيف": "· guest", "متابعة": "Tracking", "تعذّر تسجيل إجراء في سجل التدقيق": "Could not record an action in the audit log", "تعديل الإعدادات يتطلب صلاحية تحرير": "Changing settings requires edit access", "حُفظ الإعداد": "Settings saved", "تعذّر حفظ الإعداد، حاول مرة أخرى": "Could not save settings, try again", "لم يحدّد مدير رأس المال البشري نسبة التوطين المطلوبة لهذه الشركة بعد": "The Head of Human Capital has not set the required Saudization rate for this company yet", "حقل ناقص:": "Missing field:", ": قيمة غير صالحة": ": invalid value", ": النسبة يجب أن تكون بين 0 و100": ": the percentage must be between 0 and 100", ": يجب أن يكون رقماً صحيحاً غير سالب": ": must be a non-negative whole number", ": المبلغ لا يكون سالباً": ": the amount cannot be negative", "نسبة قوى المُدخلة": "The entered Qiwa rate", "تختلف عن الحساب التقريبي من الأعداد": "differs from the approximate calculation from headcounts", "تأكد من الرقم في قوى": "check the figure in Qiwa", "مجموع السعوديين المحتسبين وغير المحتسبين أكبر من إجمالي الموظفين": "Saudis counted plus not counted exceed total employees", "لا يوجد مرفق من": "No attachment from", "لا يطابقون إجمالي الموظفين في قوى": "do not match total employees in Qiwa", "التوطين الفعلي": "Actual Saudization", "أقل من المطلوب، لكن النطاق المُدخل": "is below the requirement, but the entered band is", "التوطين الفعلي يحقق المطلوب، لكن النطاق المُدخل «أحمر»": "Actual Saudization meets the requirement, but the entered band is \"Red\"", "الالتزام بحماية الأجور": "Wage protection compliance", "أقل من الحد": "is below the limit", "لا توجد ملاحظات": "No issues", "رفع الملفات يتطلب صلاحية محرر على هذه الصفحة": "Uploading files requires Editor access to this page", "نوع غير مدعوم:": "Unsupported type:", "(المسموح: صور، PDF، إكسل، CSV)": "(allowed: images, PDF, Excel, CSV)", "الملف أكبر من 20 ميجابايت:": "File larger than 20 MB:", "امتلأت مساحة التخزين": "Storage is full", "تعذّر رفع": "Could not upload", "، حاول مرة أخرى": ", try again", "حاول مرة أخرى": "try again", "تم رفع": "Uploaded", "ملف وحفظ المسودة": "file(s) and saved the draft", "رُفعت الملفات لكن تعذّر حفظ المسودة، اضغط «حفظ مسودة»": "Files uploaded but the draft could not be saved, press \"Save draft\"", "تعذّرت المعاينة، افتح الملف": "Preview unavailable, open the file", "التوطين الفعلي مقابل المطلوب": "Actual vs required Saudization", "الفعلي": "Actual", "المطلوب": "Required", "لا توجد فترات معتمدة بعد.": "No approved periods yet.", "اتجاه نسبة التوطين": "Saudization trend", "الرئيسية": "Home", "لوحة المجموعة": "Group dashboard", "الاعتمادات": "Approvals", "الإدارة والصلاحيات": "Administration & access", "دليل الاستخدام": "User guide", "الحساب الشخصي": "Account", "الإعدادات": "Settings", "المظهر": "Appearance", "اللغة": "Language", "العربية": "العربية", "النسخة": "Version", "النسخة الأساسية": "Primary version", "النسخة البديلة": "Alternative version", "التبديل بين النسختين": "Switch between versions", "تجربة الأدوار ببيانات تجريبية": "Try roles with sample data", "تسجيل الخروج": "Sign out", "الوضع الفاتح": "light mode", "الوضع الداكن": "dark mode", "التبديل إلى": "Switch to", "التبديل إلى الوضع الداكن": "Switch to dark mode", "التبديل إلى الوضع الفاتح": "Switch to light mode", "صباح الخير": "Good morning", "مساء الخير": "Good evening", "لديك صلاحية على": "You have access to", "· فترة": "· period", "مفتوحة للإدخال": "is open for entry", "يوم على آخر موعد": "day to the deadline", "أيام على آخر موعد": "days to the deadline", "آخر يوم للإرسال": "Last day to submit", "انتهت مهلة الإرسال": "Submission deadline passed", "الوقت المنقضي من مهلة الإرسال": "Time elapsed in the submission window", "· بانتظار القرار": "· awaiting decision", "· آخر موعد": "· deadline", "لا توجد لديك صلاحية على أي شركة بعد": "You do not have access to any company yet", "أرسل اسمك": "Send your name", "إلى مدير رأس المال البشري ليضيفك إلى شركتك بالدور المناسب.": "to the Head of Human Capital so they can add you to your company with the right role.", "الملف معاد للتعديل، راجع الملاحظة وأعد الإرسال": "The file was returned for changes; review the note and resubmit", "أدخل بيانات": "Enter the data for", "وأرسلها": "and submit it", "بانتظار اعتمادك كمدير للشركة": "is awaiting your endorsement as company manager", "بانتظار اعتمادك النهائي": "is awaiting your final approval", "مطلوب منك ·": "Your actions ·", "لا توجد إجراءات مطلوبة منك": "No actions required from you", "كل ملفاتك في الفترة المفتوحة محدثة": "All your files for the open period are up to date", "الأرقام المعتمدة لكل الشركات ومقارنة التوطين": "Approved figures for all companies and Saudization comparison", "دورة الاعتماد": "Approval cycle", "إدخال ← مدير الشركة ← الاعتماد النهائي": "Entry → Company manager → Final approval", "كل الإجراءات المطلوبة": "All required actions", "في الفترة المفتوحة": "In the open period", "الشركات": "Companies", "اضغط على أي شركة لفتح مساحتها · الحلقة نسبة التوطين والعلامة البرتقالية المطلوب في قوى": "Click a company to open its space · the ring shows Saudization and the orange mark the Qiwa requirement", "المجموعة": "Group", "آخر فترة معتمدة:": "Latest approved period:", "لا توجد فترات معتمدة": "No approved periods", "تظهر هنا أرقام المجموعة بعد أول اعتماد": "Group figures appear here after the first approval", "موظف · فجوة التوطين": "employees · Saudization gap", "· آخر اعتماد": "· last approved", "النطاق:": "Band:", "حماية الأجور": "Wage protection", "الفجوة": "Gap", "لا توجد بيانات معتمدة بعد": "No approved data yet", "عرض الشركة": "View company", "لوحة المجموعة متاحة لمدير رأس المال البشري وقيادة المجموعة": "The group dashboard is available to the Head of Human Capital and group leadership", "تظهر الأرقام هنا بعد اعتماد ملفات الشركات.": "Figures appear here once company files are approved.", "لوحة المجموعة ·": "Group dashboard ·", "بيانات تجريبية": "Sample data", "شركات معتمدة تحتاج تدخلاً، وفجوة التوطين": "approved companies need attention, and the Saudization gap is", "موظفاً سعودياً.": "Saudi employees.", "لم تُعتمد بعد": "Not yet approved:", "تصدير إلى إكسل": "Export to Excel", "الفترة": "Period", "مؤشرات المجموعة": "Group indicators", "الشركات المعتمدة · قوى": "Approved companies · Qiwa", "نسبة التوطين": "Saudization rate", "السعوديون المحتسبون": "Saudis counted", "فجوة التوطين": "Saudization gap", "سعوديون مطلوبون": "Saudis needed", "متوسط مرجّح · مدد": "Weighted average · Mudad", "تنتهي خلال 30 يوماً": "Expiring within 30 days", "إقامات ورخص عمل": "Iqamas and work permits", "مستحقات التأمينات": "GOSI dues", "حالة الشركات": "Company status", "الأرقام المعتمدة فقط · انقر اسم الشركة لفتح مساحتها": "Approved figures only · click a company name to open its space", "الشركة": "Company", "الاعتماد": "Approval", "النطاق": "Band", "الموظفون": "Employees", "العقود الموثقة": "Documented contracts", "مخالفات": "Violations", "إقامات 30 يوماً": "Iqamas 30 days", "رخص 30 يوماً": "Permits 30 days", "· الأحمر أقل من المطلوب": "· red is below the requirement", "دون المطلوب": "Below required", "كل الفترات المعتمدة": "All approved periods", "الشركة غير موجودة": "Company not found", "العودة للرئيسية": "Back to home", "لا تملك صلاحية على": "You do not have access to", "اطلب الصلاحية من مدير رأس المال البشري.": "Request access from the Head of Human Capital.", "نظرة عامة": "Overview", "البيانات الشهرية": "Monthly data", "السجل": "History", "الفريق": "Team", "لا توجد بيانات معتمدة لهذه الشركة بعد": "No approved data for this company yet", "تظهر المؤشرات بعد اعتماد أول ملف شهري.": "Indicators appear after the first monthly file is approved.", "آخر بيانات معتمدة ·": "Latest approved data ·", "اعتُمدت في": "Approved on", "اتجاه التوطين": "Saudization trend", "الفعلي مقابل المطلوب عبر الفترات المعتمدة": "Actual vs required across approved periods", "مؤشرات أخرى": "Other indicators", "الشهادات والوثائق النظامية": "Regulatory certificates and documents", "الأقرب انتهاءً أولاً": "Soonest to expire first", "الشهادة": "Certificate", "الجهة": "Authority", "تاريخ الانتهاء": "Expiry date", "الأيام المتبقية": "Days left", "منتهية": "Expired", "لا توجد شهادات مسجّلة.": "No certificates recorded.", "(مفتوحة)": "(open)", "الحالة": "Status", "أُعيد للتعديل من": "Returned for changes by", "أُعيد للتعديل": "Returned for changes", "انتهت مهلة الإدخال لهذه الفترة": "The entry window for this period has closed", "آخر موعد كان": "The deadline was", ". اطلب من مدير رأس المال البشري فتح الفترة للإدخال المتأخر.": ". Ask the Head of Human Capital to open the period for late entry.", "اطلب من مدير رأس المال البشري فتح الفترة للإدخال المتأخر.": "Ask the Head of Human Capital to open the period for late entry.", "انتهت مهلة هذه الفترة. الإدخال متاح لك بصفتك مدير رأس المال البشري، ويُسجَّل الإرسال متأخراً.": "This period's deadline has passed. Entry is available to you as Head of Human Capital, and the submission is recorded as late.", "لم يبدأ ممثل الموارد البشرية إدخال هذه الفترة": "The HR representative has not started this period", "الملف قيد الإعداد لدى ممثل الموارد البشرية": "The HR representative is preparing the file", "يظهر هنا بعد إرساله.": "It appears here once submitted.", "صلاحيتك على هذه الصفحة عرض فقط. اطلب صلاحية محرر لإدخال البيانات.": "You have view-only access to this page. Request Editor access to enter data.", "مرفق إلزامي": "Attachment required", "تحددها إدارة رأس المال البشري حسب متطلبات قوى": "Set by Human Capital according to Qiwa requirements", "· اختياري": "· optional", "· تحددها الإدارة": "· set by management", "+ إضافة شهادة": "+ Add certificate", "الشهادات النظامية": "Regulatory certificates", "تُنقل تلقائياً من آخر شهر معتمد، حدّث تواريخ ما تجدّد منها.": "Carried over from the last approved month; update the dates of any that were renewed.", "المرفقات": "Attachments", "لقطات شاشة أو PDF أو إكسل من كل منصة. ملفات الإكسل تتحول إلى جداول قابلة للمعاينة، ورقة لكل ملف.": "Screenshots, PDF or Excel from each platform. Excel files become previewable tables, one per sheet.", "حماية البيانات الشخصية": "Personal data protection", "ارفع ما يثبت الأرقام فقط. أخفِ أو قصّ أرقام الهوية والإقامة والأسماء والرواتب الفردية قبل الرفع، فالمرفقات يطّلع عليها كل من لديه صلاحية على المنصة.": "Upload only what proves the figures. Hide or crop ID and iqama numbers, names and individual salaries before uploading — attachments are visible to everyone with access to the platform.", "أقرّ بأن الملفات لا تتضمن بيانات شخصية غير لازمة، أو أنني أخفيتها": "I confirm the files contain no unnecessary personal data, or that I have hidden it", "المنصة": "Platform", "الملفات": "Files", "جارٍ الرفع…": "Uploading…", "رفع الملفات يتطلب صلاحية «محرر» على هذه الصفحة. اطلبها من مدير رأس المال البشري.": "Uploading files requires \"Editor\" access to this page. Request it from the Head of Human Capital.", "لا توجد مرفقات بعد.": "No attachments yet.", "حُفظت المسودة": "Draft saved", "تعذّر الحفظ، تحقق من صلاحيتك وحاول مرة أخرى": "Could not save; check your access and try again", "أكمل": "Resolve", "ملاحظات حمراء قبل الإرسال": "red issues before submitting", "إرسال الملف الشهري": "Monthly file submitted", "أُرسل إلى مدير الشركة": "Sent to the company manager", "أُرسل للاعتماد النهائي": "Sent for final approval", "تعذّر الإرسال، حاول مرة أخرى": "Could not submit, try again", "إرسال لمدير الشركة": "Send to company manager", "إرسال للاعتماد": "Submit for approval", "أرقام الشهر": "Monthly figures", "من واقع كل منصة حكومية كما في نهاية": "From each government platform as at the end of", "فحص المطابقة": "Validation", "الأحمر يمنع الإرسال، والبرتقالي يحتاج توضيحاً": "Red blocks submission; orange needs clarification", "اعتماد نهائي": "Final approval", "إعادة فتح ملف معتمد": "Reopened an approved file", "إعادة من مدير رأس المال البشري": "Returned by Head of Human Capital", "إعادة من مدير الشركة": "Returned by company manager", "لا توجد بيانات لهذه الفترة": "No data for this period", "يتطلب الاعتماد مستخدماً مستقلاً عن معدّي الملف.": "Approval requires a user independent of the file's preparers.", "يتطلب الاعتماد النهائي مسار مراجعة مكتمل وهوية موثقة للمرسل ومعتمداً مستقلاً.": "Final approval requires a completed review path, a verified submitter and an independent approver.", "أرسله": "Submitted by", "اعتمده مدير الشركة": "Endorsed by company manager", "اعتمده نهائياً": "Final approval by", "المؤشر": "Metric", "هذا الشهر": "This month", "الشهر السابق": "Previous month", "التغيّر": "Change", "افتح كل ملف وقارن أرقامه بالجدول": "Open each file and compare its figures with the table", "لا توجد مرفقات.": "No attachments.", "ملاحظة للشركة (إلزامية عند الإعادة أو إعادة الفتح)": "Note to the company (required when returning or reopening)", "اكتب سبب الإعادة أو إعادة الفتح": "Write the reason for returning or reopening", "أُعيد فتح الملف وحُفظ الإصدار السابق": "File reopened and the previous version kept", "حُفظ القرار وسجل التدقيق": "Decision and audit log saved", "تعذّر حفظ القرار. حدّث الملف وتحقق من صلاحية تنفيذ المعاملة.": "Could not save the decision. Refresh the file and check your access.", "تنفيذ القرار يتطلب دعم المعاملات في بيئة الاستضافة.": "This decision requires transaction support in the hosting environment.", "اعتماد ورفع للاعتماد النهائي": "Endorse and send for final approval", "اطلعت على الأرقام والمرفقات وأؤكد صحتها": "I have reviewed the figures and attachments and confirm they are correct", "إعادة للتعديل": "Return for changes", "مطابقة للمرفق": "match the attachment", "معتمد · الإصدار": "Approved · version", "اعتُمد في": "Approved on", "· تحفظ إعادة الفتح الإصدار الحالي وتعيد الملف للتعديل.": "· Reopening keeps the current version and returns the file for changes.", "اعتمد بعد تأكيد مطابقة المنصات الإلزامية": "Approve after confirming the required platforms match", "إعادة فتح بإصدار جديد": "Reopen as a new version", "هذه البيانات معتمدة نهائياً.": "This data is fully approved.", "اعتمدها مدير الشركة، وبانتظار الاعتماد النهائي.": "Endorsed by the company manager and awaiting final approval.", "أُرسلت وبانتظار": "Submitted and awaiting", "اعتماد مدير الشركة.": "company manager endorsement.", "الاعتماد النهائي.": "final approval.", "الأرقام المرسلة مقابل آخر شهر معتمد": "Submitted figures vs the last approved month", "ملاحظة مدير الشركة:": "Company manager note:", "فحص المطابقة الآلي": "Automated validation", "يُحسب من الأرقام والمرفقات": "Calculated from the figures and attachments", "الفترات": "Periods", "آخر 12 شهراً · انقر الفترة لفتحها": "Last 12 months · click a period to open it", "سجل التدقيق": "Audit log", "كل إجراء على ملفات هذه الشركة وصلاحياتها": "Every action on this company's files and access", "الوقت": "Time", "المستخدم": "User", "الإجراء": "Action", "التفاصيل": "Details", "لا توجد أحداث مسجّلة بعد.": "No events recorded yet.", "لم يُضف أحد": "Nobody added", "يطّلع على بيانات الشركة ويعتمد الملف الشهري قبل رفعه": "Views company data and endorses the monthly file before it goes up", "يُدخل البيانات ويرفق ملفات المنصات": "Enters the data and attaches platform files", "تعديل الصلاحيات من صفحة الإدارة": "Edit access from the administration page", "لتعديل الفريق تواصل مع مدير رأس المال البشري.": "To change the team, contact the Head of Human Capital.", "هذه الصفحة لمدير رأس المال البشري": "This page is for the Head of Human Capital", "فتح الملف": "Open file", "الملفات التي تنتظر قرارك، وما زال عند الشركات": "Files awaiting your decision, and those still with the companies", "اعتمدها مدير الشركة، أو لا يوجد مدير معيّن للشركة": "Endorsed by the company manager, or the company has no manager assigned", "لا توجد ملفات تنتظرك.": "No files awaiting you.", "قيد الإجراء لدى الشركات": "In progress at the companies", "بانتظار مدير الشركة أو معادة للتعديل": "Awaiting the company manager or returned for changes", "آخر موعد للإرسال": "Submission deadline", "ابحث بالاسم لإضافة شخص": "Search by name to add a person", "كيف تعمل الدورة الشهرية، وما المطلوب من كل دور": "How the monthly cycle works and what each role does", "الدورة الشهرية": "The monthly cycle", "في اليوم الأول من كل شهر ميلادي تُفتح فترة الشهر المنتهي. آخر موعد للإرسال يوم": "On the first day of each Gregorian month the period for the month just ended opens. The submission deadline is day", "من الشهر، وبعده تُقفل الفترة إلا إذا فتحها مدير رأس المال البشري.": "of the month; after that the period locks unless the Head of Human Capital opens it.", "المرحلة": "Stage", "المسؤول": "Responsible", "ما يحدث": "What happens", "إدخال أرقام المنصات الحكومية وإرفاق ما يثبتها، ثم الإرسال": "Enter the government platform figures, attach the proof, then submit", "الاطلاع على الأرقام والمرفقات، ثم الاعتماد أو الإعادة بملاحظة": "Review the figures and attachments, then endorse or return with a note", "مطابقة كل منصة إلزامية مع مرفقها، ثم الاعتماد فتظهر الأرقام في اللوحات": "Match each required platform against its attachment, then approve so the figures appear in the dashboards", "تدخل بيانات شركتك فقط": "You enter your own company's data only", "افتح شركتك من الرئيسية، ثم تبويب «البيانات الشهرية». الفترة المفتوحة الآن:": "Open your company from Home, then the \"Monthly data\" tab. The open period now:", "أدخل الأرقام كما تظهر في كل منصة، ومنها «نسبة التوطين كما تظهر في قوى». نسبة التوطين المطلوبة يحددها مدير رأس المال البشري.": "Enter the figures as they appear in each platform, including \"Saudization rate as shown in Qiwa\". The required rate is set by the Head of Human Capital.", "ارفع ما يثبت الأرقام من قوى ومدد والتأمينات ومقيم: لقطة شاشة أو PDF أو إكسل. أخفِ البيانات الشخصية قبل الرفع.": "Upload proof of the figures from Qiwa, Mudad, GOSI and Muqeem: a screenshot, PDF or Excel. Hide personal data before uploading.", "تابع «فحص المطابقة»: الأحمر يمنع الإرسال، والبرتقالي يحتاج تأكيداً.": "Watch \"Validation\": red blocks submission, orange needs confirmation.", "احفظ مسودة متى شئت، ثم اضغط «إرسال». إذا أُعيد الملف تظهر الملاحظة أعلى الصفحة، فعدّل وأعد الإرسال.": "Save a draft any time, then press \"Submit\". If the file is returned, the note appears at the top; make the changes and resubmit.", "تعتمد ملف شركتك قبل رفعه": "You endorse your company's file before it goes up", "تصلك الملفات المرسلة في «مطلوب منك» على الرئيسية.": "Submitted files reach you under \"Your actions\" on Home.", "قارن الأرقام بالشهر السابق وافتح المرفقات للتأكد.": "Compare the figures with the previous month and open the attachments to check.", "أكّد أنك اطلعت على الأرقام والمرفقات، ثم اعتمد ليُرفع الملف للاعتماد النهائي، أو أعده مع كتابة السبب.": "Confirm you reviewed the figures and attachments, then endorse to send the file for final approval, or return it with a reason.", "لا يمكنك اعتماد ملف شاركت في إعداده.": "You cannot endorse a file you helped prepare.", "الاعتماد النهائي والإدارة": "Final approval and administration", "الملفات الجاهزة لقرارك في «الاعتمادات».": "Files ready for your decision are under \"Approvals\".", "أشّر على مطابقة كل منصة إلزامية مع مرفقها، ثم اعتمد. كل اعتماد يأخذ رقم إصدار ويُحفظ في الأرشيف.": "Tick that each required platform matches its attachment, then approve. Each approval gets a version number and is archived.", "لتصحيح ملف معتمد استخدم «إعادة فتح بإصدار جديد»، فيبقى الإصدار السابق محفوظاً.": "To correct an approved file use \"Reopen as a new version\"; the previous version is kept.", "من «الإدارة والصلاحيات»: الشركات والشعارات، والأدوار، ونسب التوطين المطلوبة، وفتح الفترات للإدخال المتأخر، وسجل التدقيق.": "From \"Administration & access\": companies and logos, roles, required Saudization rates, opening periods for late entry, and the audit log.", "لتصدير البيانات المعتمدة إلى إكسل استخدم زر «تصدير إلى إكسل» في لوحة المجموعة.": "To export approved data to Excel, use the \"Export to Excel\" button on the group dashboard.", "اطلاع على كل الشركات": "View access to all companies", "لوحة المجموعة تعرض الأرقام المعتمدة فقط، مع مقارنة التوطين بين الشركات.": "The group dashboard shows approved figures only, with a Saudization comparison across companies.", "افتح أي شركة لمؤشراتها واتجاه التوطين وشهاداتها.": "Open any company for its indicators, Saudization trend and certificates.", "يمكنك تصدير البيانات المعتمدة إلى إكسل من لوحة المجموعة.": "You can export approved data to Excel from the group dashboard.", "أسئلة متكررة": "Frequently asked questions", "لماذا لا أستطيع الإرسال؟": "Why can't I submit?", "تحقق من الملاحظات الحمراء في فحص المطابقة: حقل ناقص، أو مرفق إلزامي غير موجود، أو رقم خارج النطاق، أو أن نسبة التوطين المطلوبة لم تُحدد بعد.": "Check the red issues in Validation: a missing field, a missing required attachment, a value out of range, or the required Saudization rate not yet set.", "ماذا يحدث لملف الإكسل؟": "What happens to an Excel file?", "يتحول كل ورقة فيه إلى جدول يمكن معاينته داخل المنصة. الملف الأصلي لا يُحفظ، فاحتفظ بنسخته لديك.": "Each sheet becomes a table you can preview in the platform. The original file is not kept, so keep your own copy.", "انتهت المهلة ولم أرسل": "The deadline passed and I did not submit", "تُقفل الفترة بعد آخر موعد. اطلب من مدير رأس المال البشري فتحها للإدخال المتأخر.": "The period locks after the deadline. Ask the Head of Human Capital to open it for late entry.", "من يرى ملفات شركتي؟": "Who can see my company's files?", "ممثل الموارد البشرية ومدير الشركة، ومدير رأس المال البشري، وقيادة المجموعة.": "The HR representative, the company manager, the Head of Human Capital and group leadership.", "التصدير غير متاح في هذا العرض": "Export is not available in this view", "تعذّر تحميل أداة إكسل، حاول مرة أخرى": "Could not load the Excel tool, try again", "تصدير البيانات المعتمدة": "Exported approved data", "تعذّر حفظ الملف": "Could not save the file", "الإدارة متاحة لمالك المنصة": "Administration is available to the platform owner", "الشركات وشعاراتها، ومن يرى ماذا، ونسب التوطين، ودورة التحديث": "Companies and logos, who sees what, Saudization rates and the update cycle", "خطوتان لكل مستخدم: شارك المنصة معه من زر المشاركة، ثم أضفه هنا بالدور المناسب. صلاحية المشاركة «مساهم» تكفي لممثل الموارد البشرية ومدير الشركة وقيادة المجموعة، وتُمنح «محرر» لمسؤولي المنصة فقط. الصلاحيات هنا تحدد ما يظهر لكل مستخدم داخل المنصة، والاعتماد النهائي والإدارة لك ولمسؤولي المنصة.": "Two steps per user: share the platform with them from the Share button (\"Editor\" for HR representatives to upload files, \"Contributor\" is enough for company managers and group leadership), then add them here to their company with the right role. Access here decides what each user sees inside the platform; final approval and administration are yours alone.", "الشركات والأدوار": "Companies and roles", "الشعار يظهر في الصفحة الرئيسية. مدير الشركة يعتمد قبل رفع الملف إليك": "The logo appears on Home. The company manager endorses before the file reaches you", "أُزيل": "Removed", "أُضيف": "Added", "رفع الشعار يتطلب صلاحية محرر": "Uploading a logo requires Editor access", "حُدّث شعار": "Logo updated for", "تحديث الشعار": "Logo updated", "الشعار كبير الحجم": "The logo is too large", "تعذّر رفع الشعار": "Could not upload the logo", "أُزيل الشعار": "Logo removed", "إزالة الشعار": "Logo removed", "اسم الشركة": "Company name", "حُفظ الاسم": "Name saved", "تعديل اسم الشركة": "Company name changed", "الشعار": "Logo", "يطّلعون على كل الشركات ولوحة المجموعة، دون إدخال أو اعتماد": "They view all companies and the group dashboard, without entry or approval", "إزالة من قيادة المجموعة": "Removed from group leadership", "إضافة إلى قيادة المجموعة": "Added to group leadership", "نسب التوطين المطلوبة": "Required Saudization rates", "كما تظهر في نطاقات قوى حسب نشاط كل شركة وحجمها. تُطبَّق على الفترات المفتوحة، وتُحفظ مع كل ملف عند اعتماده.": "As shown in Qiwa Nitaqat for each company's activity and size. Applied to open periods and stored with each file when approved.", "النسبة المطلوبة (%)": "Required rate (%)", "المرجع في قوى": "Qiwa reference", "آخر توطين معتمد": "Latest approved Saudization", "آخر تحديث": "Last updated", "حُفظت نسبة": "Rate saved for", "تحديث نسبة التوطين المطلوبة": "Required Saudization rate updated", "النسبة المطلوبة لـ": "Required rate for", "النسبة بين 0 و100": "The rate must be between 0 and 100", "حذف النسبة": "Rate removed", "مثال: مقاولات · كبيرة فئة أ": "e.g. Contracting · Large category A", "المرجع لـ": "Reference for", "المرجع:": "Reference:", "إضافة ممثل الموارد البشرية": "Added HR representative", "إزالة ممثل الموارد البشرية": "Removed HR representative", "إضافة مدير الشركة": "Added company manager", "إزالة مدير الشركة": "Removed company manager", "الإدخال المتأخر": "Late entry", "بعد آخر موعد تُقفل الفترة أمام ممثلي الموارد البشرية. افتح الفترة هنا للسماح بالإدخال المتأخر، ويُوسم الإرسال بأنه متأخر. الملفات المعادة للتعديل تبقى مفتوحة دائماً.": "After the deadline the period locks for HR representatives. Open the period here to allow late entry; the submission is marked late. Files returned for changes always stay open.", "آخر موعد": "Deadline", "مفتوحة للإدخال المتأخر": "Open for late entry", "مقفلة": "Locked", "أُقفلت الفترة": "Period locked", "فُتحت الفترة للإدخال المتأخر": "Period opened for late entry", "إقفال فترة": "Period locked", "فتح فترة للإدخال المتأخر": "Period opened for late entry", "إقفال": "Lock", "فتح للإدخال المتأخر": "Open for late entry", "دورة التحديث": "Update cycle", "تُفتح فترة الشهر المنتهي تلقائياً في اليوم الأول من كل شهر ميلادي": "The period for the month just ended opens automatically on the first day of each Gregorian month", "آخر يوم للإرسال من كل شهر": "Last submission day of each month", "حُفظ الموعد": "Deadline saved", "تعديل موعد الإرسال": "Submission deadline changed", "الحد الأدنى لحماية الأجور (%)": "Wage protection minimum (%)", "حُفظ الحد": "Limit saved", "تعديل حد حماية الأجور": "Wage protection limit changed", "آخر الإجراءات على مستوى المنصة": "Latest actions across the platform", "لا توجد أحداث بعد.": "No events yet.", "البيانات التجريبية": "Sample data", "توجد": "There are", "ملفات معتمدة تجريبية لتوضيح اللوحات. احذفها قبل بدء الدورة الفعلية.": "sample approved files illustrating the dashboards. Delete them before the real cycle starts.", "حذف كل البيانات التجريبية نهائياً؟": "Permanently delete all sample data?", "حذف البيانات التجريبية": "Delete sample data", "حُذفت البيانات التجريبية": "Sample data deleted", "تعذّر الحذف": "Could not delete", "نعم، احذف": "Yes, delete", "جارٍ التحقق من الجلسة": "Checking your session", "يتم التحقق من حساب العمل ونطاق الوصول.": "Verifying your work account and access.", "تسجيل الدخول": "Sign in", "استخدم حساب العمل للوصول إلى ملفات الامتثال المصرّح لك بها.": "Use your work account to access the compliance files you are authorized for.", "طلب صلاحية": "Request access", "حسابك مسجّل، وتحتاج إلى تعيين دور ونطاق شركات. تواصل مع مسؤول المنصة لطلب الصلاحية.": "Your account is registered but needs a role and company access. Contact the platform administrator.", "تعذّر تحميل نطاق الشركة": "Could not load company access", "تحتاج الاستضافة إلى دعم الاستعلام المقيّد بالشركة والسماح لحسابك بقراءة سجلاتها. تواصل مع مسؤول المنصة.": "The hosting needs company-scoped queries and read access for your account. Contact the platform administrator.", "تعذّر الاتصال بالمنصة": "Could not reach the platform", "تحقق من توفر بيئة التشغيل ثم أعد المحاولة.": "Check the runtime is available, then try again.", "إعادة التحقق": "Check again", "هذه معاينة محلية ببيانات افتراضية. التغييرات تُحفظ في الذاكرة أثناء المعاينة وتزول عند إعادة تحميل الملف.": "This is a local preview with sample data. Changes are kept in memory and reset when the file reloads.", "اختر تجربة المستخدم": "Choose a user role", "حساب العمل المسجّل": "Signed-in work account", "الدخول إلى المنصة": "Enter the platform", "الدخول إلى المعاينة": "Open preview", "العودة إلى المنصة الفعلية": "Back to the live platform", "تبديل الدور": "Switch role", "تجربة الأدوار · بيانات تجريبية لا تمس بيانات المنصة": "Role trial · sample data that does not touch the platform's data", "معاينة محلية · بيانات تجريبية": "Local preview · sample data", "تعذّر تسجيل إجراء في سجل التدقيق خلال هذه الجلسة. راجع مسؤول المنصة للتحقق من السجل.": "An action could not be recorded in the audit log this session. Ask the platform administrator to check the log.", "إدارة الصلاحيات والاعتماد النهائي لجميع الشركات.": "Manage access and final approval for all companies.", "إعداد ملفات السلام للمقاولات والديكورات ورفع أدلتها وإرسالها.": "Prepare Al Salam Contracting & Decorations files, upload their proof and submit them.", "مراجعة ملفات شركة السلام واعتمادها أو إعادتها.": "Review Al Salam Company files and endorse or return them.", "الاطلاع على لوحة المجموعة ومؤشرات الشركات.": "View the group dashboard and company indicators.", "معاينة شاشة طلب الصلاحية.": "Preview the access request screen.", "مدير الشركة التجريبي": "Sample company manager", "ممثل الموارد البشرية التجريبي": "Sample HR representative", "مستخدم بلا صلاحية": "User without access", "إثبات تجريبي ·": "Sample proof ·", "يرجى مراجعة إثبات حماية الأجور.": "Please review the wage protection proof.", "الإصدار 1 · اعتماد تجريبي": "Version 1 · sample approval", "متبقٍ على آخر موعد": "Left until the deadline", "معتمد / بانتظار": "Approved / pending", "بانتظار القرار": "Awaiting decision", "آخر اعتماد:": "Last approved:", "ابدأ بإدخال بيانات": "Start by entering data for", "عرض": "View", "قراءة المزيد": "Read more", "اعتماد نهائي دون توصية مدير الشركة": "Final approval without company manager endorsement", "اعتماد نهائي دون توصية": "Final approval without endorsement", "إلغاء الاعتماد وإعادة": "Approval cancelled and returned", "إعادة للتعديل من مدير الشركة": "Returned by company manager", "تعذّرت الإعادة، حاول مرة أخرى": "Could not return, try again", "تعذّر الاعتماد، حاول مرة أخرى": "Could not approve, try again"});
Object.assign(english, {"المستخدمون": "Users", "أضف المستخدمين وعدّل بياناتهم وصلاحياتهم والشركات التي يعملون عليها": "Add users and edit their details, permissions and companies", "+ إضافة مستخدم": "+ Add user", "إضافة مستخدم": "Add user", "تعديل المستخدم": "Edit user", "إدارة المستخدمين غير متاحة في تجربة الأدوار.": "User management is not available in role preview.", "جارٍ تحميل المستخدمين…": "Loading users…", "ابحث بالاسم أو البريد أو المسمى": "Search by name, email or title", "بحث في المستخدمين": "Search users", "بلا صلاحية": "No access", "عدد المستخدمين": "Users", "الاسم": "Name", "البريد الإلكتروني": "Email", "المسمى الوظيفي": "Job title", "الصلاحية": "Permission", "الشركة": "Company", "الحالة": "Status", "معطّل": "Disabled", "نشط": "Active", "تعديل": "Edit", "جميع الشركات": "All companies", "جميع الشركات (اطلاع)": "All companies (view only)", "مخصص حسب الشركة": "Custom per company", "يُستخدم لتسجيل الدخول": "Used to sign in", "كلمة المرور": "Password", "كلمة مرور جديدة": "New password", "8 أحرف على الأقل": "At least 8 characters", "اتركها فارغة للإبقاء على الحالية": "Leave empty to keep the current one", "أرسلها للمستخدم ليغيّرها لاحقًا": "Share it with the user", "مثال: أخصائي موارد بشرية": "e.g. HR specialist", "إضافة المستخدم": "Add user", "حفظ التغييرات": "Save changes", "إلغاء": "Cancel", "تعطيل الحساب": "Disable account", "تفعيل الحساب": "Enable account", "اختر شركة واحدة على الأقل": "Choose at least one company", "مالك المنصة: صلاحيات كاملة على جميع الشركات": "Platform owner: full access to all companies", "تعديل مسؤولي المنصة متاح للمالك فقط": "Only the owner can change platform admins", "ممثل الموارد البشرية": "HR representative", "ممثلي الموارد البشرية": "HR representatives", "لممثل الموارد البشرية": "for the HR representative", "إغلاق": "Close"});
Object.assign(english, {"الشركات": "Companies", "+ إضافة شركة": "+ Add company", "إضافة شركة": "Add company", "تعديل الشركة": "Edit company", "إضافة الشركة": "Add company", "بيانات كل شركة ونسبة التوطين المطلوبة وحد حماية الأجور الخاص بها": "Each company's details, required Saudization rate and its own wage-protection threshold", "التوطين المطلوب": "Required rate", "آخر توطين معتمد": "Last approved rate", "حد حماية الأجور": "WPS threshold", "غير محدد": "Not set", "لم يُحدَّد المرجع في قوى": "Qiwa reference not set", "الحد الأدنى لحماية الأجور (%)": "Minimum wage protection (%)", "ينبَّه إذا قلّ التزام الشركة عنه": "Flagged when the company falls below it", "نسبة التوطين المطلوبة (%)": "Required Saudization (%)", "كما تظهر في نطاقات قوى": "As shown in Qiwa Nitaqat", "المرجع في قوى": "Qiwa reference", "النشاط والحجم كما في نطاقات": "Activity and size as in Nitaqat", "الشعار": "Logo", "إزالة الشعار": "Remove logo", "بلا شعار": "No logo", "اسم الشركة": "Company name", "حذف الشركة": "Delete company", "لا يمكن حذف شركة لها ملفات مسجّلة": "A company with recorded files cannot be deleted", "المستخدمون النشطون": "Active users", "بانتظار تعيين دور": "Awaiting a role", "آخر موعد للإرسال": "Submission deadline", "من كل شهر ميلادي": "of every month", "دورة الإدخال": "Entry cycle", "سجل التدقيق": "Audit log", "أقسام الإدارة": "Admin sections", "ملخص الإدارة": "Admin summary", "المستخدمون وصلاحياتهم، والشركات ونسبها، ودورة الإدخال الشهرية": "Users and permissions, companies and their rates, and the monthly cycle", "كلها محددة النسبة": "All rates set"});
Object.assign(english, {"عن المنصة": "About", "سياسة الخصوصية": "Privacy policy", "شروط الاستخدام": "Terms of use", "روابط التذييل": "Footer links", "مجموعة السلام القابضة. جميع الحقوق محفوظة.": "Al Salam Holding Group. All rights reserved.", "كيف تعمل الدورة الشهرية، وما المطلوب منك خطوة بخطوة": "How the monthly cycle works and what you need to do, step by step", "الفترة المفتوحة": "Open period", "خطوات كل دور": "Steps for each role", "(دورك)": "(your role)", "الأدوار": "Roles", "نسيت كلمة المرور": "Forgot my password"});
Object.assign(english, {"تركيبة القوى العاملة": "Workforce composition", "سعوديون محتسبون": "Counted Saudis", "غير سعوديين": "Non-Saudis", "الفعلي مقابل المطلوب": "Actual vs required", "التوطين الفعلي": "Actual rate", "كما في قوى": "As in Qiwa", "لا توجد فجوة": "No gap", "عبر الفترات المعتمدة": "Across approved periods", "مؤشرات الالتزام": "Compliance indicators", "الخط الأسود على الدائرة هو الحد المطلوب": "The dark tick on each ring marks the required level", "التأمين الطبي": "Medical insurance", "التسجيل في التأمينات": "GOSI registration", "تحتاج متابعة": "Needs follow-up", "خلال 30 يوماً القادمة": "In the next 30 days", "إقامات تنتهي": "Iqamas expiring", "رخص عمل تنتهي": "Work permits expiring", "الجانب المالي": "Financials", "التأمينات الاجتماعية وصندوق هدف": "GOSI and HRDF", "تطور عدد الموظفين": "Headcount over time", "بقية الموظفين": "Other employees", "الأيام المتبقية حتى الانتهاء · الأقرب أولاً": "Days until expiry · soonest first", "منتهية": "Expired"});
Object.assign(english, {"توطين المهن": "Profession Saudization", "بيانات توطين المهن المؤثرة على المنشأة": "Profession Saudization affecting the company", "توطين المهن المؤثرة على المنشأة": "Profession Saudization affecting the company", "المجموعة المهنية": "Profession group", "حالة الالتزام": "Compliance status", "ملتزمة بالتوطين": "Compliant", "غير ملتزمة بالتوطين": "Not compliant", "تفاصيل المهنة": "Profession details", "+ إضافة مهنة": "+ Add profession", "إحصائيات العمالة على المهنة": "Workforce statistics for the profession", "إحصائيات توطين المهنة المطلوبة": "Required Saudization statistics", "عدد السعوديين الإجمالي": "Total Saudis", "عدد العاملين غير السعوديين": "Non-Saudi workers", "عدد العاملين الإجمالي": "Total workers", "عدد السعوديين الملتزمين بالحد الأدنى للأجور": "Saudis meeting the minimum wage", "عدد السعوديين المسجلين في هيئة الاعتماد": "Saudis registered with the accreditation body", "عدد السعوديين المطلوب": "Required Saudis", "عدد السعوديين الفعلي": "Actual Saudis", "عدد السعوديين المتبقي": "Remaining Saudis", "مرفق إلزامي عند إضافة مهن": "Attachment required when professions are added"});
Object.assign(english, {"أقسام الملف": "File sections", "المراجعة والإرسال": "Review & submit", "ملخص الملف والإرسال": "File summary and submission", "ناقص": "missing", "اختياري": "optional", "تنبيه": "warnings", "مكتمل": "Complete", "جاهز للإرسال": "Ready to submit", "ملاحظات هذا القسم": "Notes for this section", "كل الملاحظات": "All notes", "لا توجد ملاحظات في هذا القسم": "No notes in this section", "تغييرات غير محفوظة": "Unsaved changes", "لم يُحفظ بعد": "Not saved yet", "اختر ملفات": "Choose files", "لا توجد مرفقات في هذا القسم بعد.": "No attachments in this section yet.", "لا يوجد شهر معتمد سابق": "No previous approved month", "بدون تغيير": "No change", "بانتظار المطابقة": "Awaiting match", "مطابق للمرفق": "Matches attachment", "الملخص": "Summary", "كل الأرقام والملاحظات": "All figures and notes", "مطلوبة للاعتماد النهائي": "Required for final approval", "التالي للمطابقة": "Next to match", "لا توجد مهن موطّنة تؤثر على الشركة هذا الشهر": "No Saudized professions affect the company this month", "مرفقات أخرى": "Other attachments", "المطابقة": "Matching", "فحص المطابقة الآلي": "Automatic checks"});
Object.assign(english, {"الإشعارات": "Notifications", "تعليم الكل كمقروء": "Mark all as read", "لا توجد إشعارات بعد.": "No notifications yet.", "غير مقروء": "unread", "الآن": "Just now", "تغيير كلمة المرور": "Change password", "كلمة المرور الحالية": "Current password", "كلمة المرور الجديدة · 8 أحرف على الأقل": "New password · at least 8 characters", "تأكيد كلمة المرور الجديدة": "Confirm new password", "حفظ كلمة المرور": "Save password", "النظام": "System", "النسخ الاحتياطي": "Backups", "إنشاء نسخة الآن": "Back up now", "البريد الإلكتروني": "Email", "الاتصال الآمن (HTTPS)": "Secure connection (HTTPS)", "مفعّل": "Enabled", "غير مفعّل": "Not enabled", "إرسال رسالة تجريبية لي": "Send me a test email", "الأحدث": "Latest", "تنزيل": "Download"});
Object.assign(english, {"ملفك لشهر": "Your file for", "ابدأ الإدخال": "Start entry", "أكمل الملف": "Continue the file", "عدّل وأعد الإرسال": "Edit and resubmit", "عرض الملف": "View file", "بانتظار اعتمادك كمدير للشركة": "Waiting for your endorsement", "ملفات شركتك": "Your company files", "راجع واعتمد": "Review and approve", "صفحة الاعتمادات ←": "Approvals page ←", "لوحة المجموعة ←": "Group dashboard ←", "مصفوفة الامتثال": "Compliance matrix", "سليم": "OK", "يحتاج انتباه": "Needs attention", "مخالفة أو دون المطلوب": "Breach or below requirement", "لا ينطبق": "Not applicable", "تقرير للطباعة": "Printable report", "طباعة / حفظ PDF": "Print / save PDF", "تقرير امتثال رأس المال البشري": "Human capital compliance report", "تاريخ الإعداد": "Prepared on", "المؤشرات التفصيلية": "Detailed indicators", "أعدّه": "Prepared by", "راجعه": "Reviewed by", "اعتمده": "Approved by", "الاسم والتوقيع والتاريخ": "Name, signature and date", "لا توجد ملفات تنتظرك": "No files waiting for you", "قيد الإجراء لدى الشركات": "In progress at companies", "فحص المطابقة": "Checks", "جارٍ التحميل": "Loading"});
Object.assign(english, {"مسار التنقل": "Breadcrumb", "التبديل إلى شركة أخرى": "Switch company", "الحالية": "Current", "بحث سريع": "Quick search", "ابحث عن شركة أو صفحة أو قسم…": "Search for a company, page or section…", "لا توجد نتائج": "No results", "للتنقل": "to move", "للفتح": "to open", "لفتح البحث": "to open search", "تابع من حيث توقفت: ": "Continue where you left off: ", "تخطي": "Skip", "ابدأ": "Start", "الجولة التعريفية": "Intro tour", "تفضيلات الإشعارات": "Notification preferences", "حفظ التفضيلات": "Save preferences", "أرسل لي بالبريد عند": "Email me when", "طريقة الإرسال": "Delivery", "فورًا · رسالة لكل حدث": "Instantly · one email per event", "ملخص يومي · رسالة واحدة صباح كل يوم": "Daily digest · one email each morning", "عرض بجانب الأرقام": "View beside the figures", "تنزيل قالب إكسل": "Download Excel template", "استيراد من القالب": "Import from template", "جارٍ الحفظ…": "Saving…", "تغييرات لم تُحفظ بعد": "Unsaved changes", "كل ملاحظات المراجعة": "All review notes", "ملاحظات المراجعة على هذا القسم": "Review notes on this section", "اكتب ملاحظة على هذا القسم…": "Write a note on this section…", "لا توجد ملاحظات بعد.": "No notes yet.", "إرسال": "Send", "كل الاعتمادات": "All approvals", "تكبير": "Zoom", "عرض المرفق": "Attachment view", "إغلاق العرض": "Close view"});
Object.assign(english, {"المهن الهندسية": "Engineering professions", "وظائف هندسة الاتصالات وتقنية المعلومات": "Telecom engineering & IT jobs", "المهن المحاسبية": "Accounting professions", "المهن القانونية": "Legal professions", "مهن التسويق": "Marketing professions", "المهن الإدارية المساندة": "Administrative support professions", "مهن إدارة المشاريع": "Project management professions", "مهن المشتريات": "Procurement professions", "مهن المبيعات": "Sales professions", "مهن خدمة العملاء": "Customer service professions", "المهن الصحية": "Health professions", "مهن الصيدلة": "Pharmacy professions", "مهن طب الأسنان": "Dentistry professions", "المهن الفنية الهندسية": "Engineering technician professions", "مهن السياحة والضيافة": "Tourism & hospitality professions", "نسبة قوى المُدخلة (": "The entered Qiwa rate (", ") تختلف عن الحساب التقريبي من الأعداد (": ") differs from the estimate calculated from the counts (", "). تأكد من الرقم في قوى": "). Check the figure in Qiwa", "المشتركون في التأمينات (": "GOSI subscribers (", ") لا يطابقون إجمالي الموظفين في قوى (": ") do not match the total employees in Qiwa (", " أقل من المطلوب، لكن النطاق المُدخل «": " is below the requirement, but the entered band \"", "المهنة ": "Profession ", "اكتب اسم المجموعة المهنية للمهنة ": "Enter the professional group name for profession ", "» مكررة": "\" is duplicated", ": نسبة التوطين المطلوبة بين 0 و100": ": required Saudization rate between 0 and 100", ": اختر حالة الالتزام كما في قوى": ": choose the compliance status as shown in Qiwa", " يجب أن يكون رقمًا صحيحًا غير سالب": " must be a whole non-negative number", ": أدخل عدد السعوديين المطلوب والفعلي من تفاصيل المهنة": ": enter the required and actual Saudis from the profession details", ": السعوديون وغير السعوديين لا يساوون إجمالي العاملين": ": Saudis plus non-Saudis do not equal total workers", ": الحالة «ملتزمة» لكن المتبقي ": ": status is \"Compliant\" but remaining is ", " سعودي": " Saudi", ": غير ملتزمة بالتوطين": ": not compliant with Saudization", " · المتبقي ": " · remaining ", "لا يوجد مرفق لتوطين المهن (صور تفاصيل المهن من قوى)": "No attachment for profession Saudization (screenshots of the profession details in Qiwa)", "أضف المهن الموطّنة، أو أكّد أنه لا توجد مهن موطّنة تؤثر على الشركة": "Add the Saudized professions, or confirm that none affect the company", ": أدخل تاريخ الانتهاء": ": enter the expiry date", "رجوع إلى ": "Back to ", "الإجراءات": "Actions", "التقويم": "Calendar", "التحقق بخطوتين": "Two-step verification", "ثُبّتت المنصة كتطبيق": "The platform is installed as an app", "تثبيت التطبيق على هذا الجهاز": "Install the app on this device", "بحث سريع (Ctrl + K)": "Quick search (Ctrl + K)", "بحث سريع · Ctrl + K": "Quick search · Ctrl + K", "تقرير المجموعة للطباعة": "Printable group report", "نظرة عامة · ": "Overview · ", " · البيانات الشهرية": " · Monthly data", " · قسم": " · Section", "ملف الشهر بأقسام": "A sectioned monthly file", "كل منصة في قسم مستقل: قوى، توطين المهن، مدد، التأمينات، مقيم… القائمة الجانبية توضح المكتمل والناقص.": "Each platform has its own section: Qiwa, profession Saudization, Mudad, GOSI, Muqeem… The side list shows what is complete and what is missing.", "وفّر وقتك": "Save time", "زر «ابدأ من أرقام الشهر السابق» يعبّئ الخانات الفارغة، أو نزّل قالب إكسل وعبّئه ثم استورده. والحفظ تلقائي أثناء الكتابة.": "\"Start from last month's figures\" fills the empty fields, or download the Excel template, fill it and import it. Saving is automatic while you type.", "المرفق بجانب الأرقام": "Attachment next to the figures", "ارفع إثبات كل منصة داخل قسمها، واضغط «عرض بجانب الأرقام» لتطابق وأنت تُدخل.": "Upload each platform's proof inside its section, and press \"View next to the figures\" to compare while you enter.", "اعتماد ملف شركتك": "Endorse your company's file", "تصلك الملفات المرسلة في الرئيسية والجرس. راجع كل قسم بأرقامه ومرفقاته، ثم اعتمد أو أعد الملف.": "Submitted files reach you on the home page and the bell. Review each section's figures and attachments, then endorse or return the file.", "ملاحظات على كل قسم": "Notes on each section", "اكتب ملاحظتك على القسم المعني مباشرة، ويرد عليها ممثل الموارد البشرية في نفس المكان.": "Write your note on the relevant section directly, and the HR representative replies in the same place.", "صفحة الاعتمادات تعرض كل ملف ينتظرك. طابق كل منصة مع مرفقها داخل قسمها، وبعد الاعتماد ينقلك زر «الملف التالي» مباشرة.": "The Approvals page lists every file waiting for you. Match each platform with its attachment inside its section; after approving, \"Next file\" takes you straight on.", "صورة المجموعة": "The group picture", "لوحة المجموعة فيها مصفوفة الامتثال، وتقرير جاهز للطباعة أو PDF.": "The group dashboard has the compliance matrix and a report ready to print or save as PDF.", "الإدارة": "Administration", "المستخدمون وصلاحياتهم، والشركات ونسبها، والنسخ الاحتياطي من «الإدارة والصلاحيات».": "Users and permissions, companies and their rates, and backups are in \"Administration & access\".", "الأرقام المعتمدة لكل الشركات، ومصفوفة الامتثال، والتقرير للطباعة.": "Approved figures for all companies, the compliance matrix and the printable report.", "بانتظار الصلاحية": "Waiting for access", "سيعيّن لك مسؤول المنصة دورك وشركتك، وتظهر لك الملفات بعدها.": "The platform admin will assign your role and company, then your files will appear.", "أهلًا": "Welcome", " في منصة الامتثال": " to the compliance platform", "جولة سريعة على أهم ما تحتاجه. تقدر تعيدها في أي وقت من «الإعدادات» ← «الجولة التعريفية».": "A quick tour of what you need most. You can replay it any time from the account menu.", "الوصول السريع": "Quick access", "اضغط Ctrl + K (أو /) واكتب اسم شركة أو قسم لتنتقل إليه مباشرة. والجرس أعلى الصفحة يخبرك بكل ما يخصك.": "Press Ctrl + K (or /) and type a company or section name to jump to it. The bell at the top tells you about everything that concerns you.", "السابق": "Previous", "التالي": "Next", "جولة تعريفية": "Welcome tour", "ملف بانتظار اعتمادك": "File awaiting your endorsement", "ملف جاهز للاعتماد النهائي": "File ready for final approval", "ملف أُعيد للتعديل": "File returned for changes", "ملف اعتُمد": "File approved", "ملاحظة جديدة على ملف": "New note on a file", "إجراء تصحيحي مسند إليك أو تحديث عليه": "Corrective action assigned to you or updated", "تذكير بآخر موعد": "Deadline reminder", "التزام حكومي قريب": "Upcoming government obligation", "شهادة قريبة من الانتهاء": "Certificate about to expire", "إقامة أو رخصة قريبة من الانتهاء": "Iqama or permit about to expire", "الإشعارات الفورية على هذا الجهاز": "Instant notifications on this device", "غير متاحة في هذا الاتصال. تعمل عند فتح المنصة عبر HTTPS بشهادة موثوقة (من قسم تقنية المعلومات)، ثم تثبيتها كتطبيق.": "Not available on this connection. They work when the platform is opened over HTTPS with a trusted certificate (from IT), then installed as an app.", "✓ مفعّلة: تصلك الإشعارات على هذا الجهاز حتى والمنصة مغلقة.": "✓ On: notifications reach this device even when the platform is closed.", "الإشعارات محظورة في إعدادات المتصفح لهذا الموقع.": "Notifications are blocked in this browser's settings for this site.", "فعّلها ليصلك كل إشعار فورًا على هذا الجهاز.": "Turn them on to get every notification instantly on this device.", "أُرسل إشعار تجريبي": "Test notification sent", "إرسال إشعار تجريبي": "Send a test notification", "إيقاف على هذا الجهاز": "Turn off on this device", "فُعّلت الإشعارات الفورية": "Instant notifications turned on", "تفعيل على هذا الجهاز": "Turn on for this device", "حُفظت تفضيلات الإشعارات": "Notification preferences saved", "تعذّر الحفظ": "Could not save", "إشعارات الجرس داخل المنصة تصلك دائمًا. هنا تختار ما يصلك بالبريد الإلكتروني.": "Bell notifications inside the platform always reach you. Here you choose what you also get by email.", " (البريد غير مفعّل في المنصة حاليًا، وستُطبّق التفضيلات عند تفعيله.)": " (Email is not set up on the platform yet; these preferences apply once it is.)", " دقيقة": " min ago", " ساعة": " h ago", "تفعيل": "Turn on", "تفعيل التحقق بخطوتين": "Turn on two-step verification", "التحقق بخطوتين إلزامي لحسابات المسؤولين في هذه المنصة. فعّله للمتابعة.": "Two-step verification is required for admin accounts on this platform. Turn it on to continue.", "ثبّت تطبيق مصادقة على جوالك: Google Authenticator أو Microsoft Authenticator.": "Install an authenticator app on your phone: Google Authenticator or Microsoft Authenticator.", "امسح الرمز بالتطبيق، أو أدخل المفتاح يدويًا.": "Scan the code with the app, or enter the key manually.", "اكتب الرمز المكوّن من 6 أرقام الظاهر في التطبيق.": "Enter the 6-digit code shown in the app.", "الرمز من التطبيق": "Code from the app", "رموز الاسترداد": "Recovery codes", "احفظ هذه الرموز في مكان آمن. كل رمز يُستخدم مرة واحدة للدخول إذا فقدت جوالك. لن تظهر مرة أخرى.": "Keep these codes somewhere safe. Each code signs you in once if you lose your phone. They will not be shown again.", "رموز الاسترداد — منصة الامتثال\\n": "Recovery codes — Compliance platform\n", "تنزيل الرموز": "Download codes", "فُعّل التحقق بخطوتين": "Two-step verification turned on", "حفظتها، إنهاء": "Saved them, finish", "✓ التحقق بخطوتين مفعّل على حسابك.": "✓ Two-step verification is on for your account.", "لإيقافه اكتب كلمة المرور": "To turn it off, enter your password", "أُوقف التحقق بخطوتين": "Two-step verification turned off", "إيقاف التحقق بخطوتين": "Turn off two-step verification", "كلمة المرور الجديدة يجب ألا تقل عن 8 أحرف": "The new password must be at least 8 characters", "كلمتا المرور غير متطابقتين": "The passwords do not match", "تم تغيير كلمة المرور": "Password changed", "تعذّر تغيير كلمة المرور": "Could not change the password", "منذ يوم": "1 day ago", "اليوم آخر موعد": "Today is the deadline", "بعد الموعد بـ": "Late by ", "ملاحظة المراجع: ": "Reviewer note: ", " أقسام": " sections", "اعتُمد الملف نهائيًا.": "The file has final approval.", "أُرسل ": "Submitted ", " وهو قيد المراجعة.": " and under review.", "لم يُرسل بعد": "Not submitted yet", "لدى مدير الشركة": "With the company manager", "ملف بانتظار اعتمادك النهائي": "file awaiting your final approval", "ملفات بانتظار اعتمادك النهائي": "files awaiting your final approval", "، ": ", ", "المجموعة · آخر بيانات معتمدة ": "Group · latest approved data ", " شركات معتمدة": " companies approved", "تظهر الأرقام هنا بعد اعتماد أول ملفات الشركات.": "Figures appear here once the first company files are approved.", "إجراءات مسندة إليك": "Actions assigned to you", " متأخرة": " overdue", " مفتوحة": " open", "كل ملفاتك في الفترة المفتوحة محدّثة": "All your files in the open period are up to date", "يوم بعد الموعد · الإدخال المتأخر مفتوح": "days past the deadline · late entry is open", "يوم بعد آخر موعد": "days past the deadline", "تعذّر قراءة الملف": "Could not read the file", "ارفع تقرير ": "Upload the ", " كما تصدّره المنصة (إكسل أو CSV).": " report as exported by the platform (Excel or CSV).", " لديك ربط محفوظ من شهر سابق، وسيُطبّق تلقائيًا.": " A saved mapping from a previous month will be applied automatically.", " ثم اختر لكل بند الخلية التي فيها قيمته.": " Then choose, for each item, the cell that holds its value.", "١. اختر البند": "1. Choose the item", "غير مقروءة": "Unread", "لم تُحدد": "Not set", "٢. اضغط الخلية التي فيها القيمة": "2. Click the cell that holds the value", "أرفق هذا الملف كإثبات لقسم ": "Attach this file as proof for section ", "ارفع ملف التقرير أولًا": "Upload the report file first", "عُبّئت ": "Filled ", " قيمة · لإرفاق الملف وافق على إقرار حماية البيانات في قسم المرفقات": " values · to attach the file, accept the data-protection statement in the attachments area", "تعبئة الخانات وحفظ الربط": "Fill the fields and save the mapping", "قراءة تقرير المنصة": "Read the platform report", "قراءة تقرير ": "Read report: ", "الالتزام": "Obligation", "يوم الشهر": "Day of month", "الالتزامات الحكومية الشهرية": "Monthly government obligations", "تظهر في التقويم ويصل تذكير لممثلي الموارد البشرية قبلها بثلاثة أيام": "Shown in the calendar; HR representatives get a reminder three days before", "+ إضافة التزام": "+ Add obligation", "حُفظت الالتزامات": "Obligations saved", "تعديل الالتزامات الحكومية": "Edit government obligations", " التزامات": " obligations", "حفظ": "Save", "اسم الموظف": "Employee name", "إقامة": "Iqama", "رخصة عمل": "Work permit", "تأشيرة": "Visa", "مثال: قيد التجديد": "e.g. renewal in progress", "الاسم وتاريخ الانتهاء مطلوبان": "Name and expiry date are required", "آخر 4 أرقام فقط من رقم الإقامة": "Last 4 digits of the iqama number only", "حُفظ": "Saved", "إضافة وثيقة": "Add document", "تعديل الوثيقة": "Edit document", "آخر 4 أرقام من الإقامة": "Last 4 digits of the iqama", "لا تدخل الرقم كاملًا": "Do not enter the full number", "النوع": "Type", "حذف الوثيقة؟": "Delete the document?", "وثيقة": "Document", "الميزة غير مفعّلة": "This feature is off", "يفعّلها مدير رأس المال البشري من الإدارة ← النظام.": "The Head of Human Capital can turn it on in Administration ← System.", "رخص": "Permits", "تأشير": "Visas", "أُضيفت ": "Added ", " وثيقة": " documents", "الإقامات ورخص العمل": "Iqamas and work permits", "متابعة تواريخ الانتهاء بالأسماء · يطّلع عليها فريق الشركة ومدير رأس المال البشري فقط": "Expiry tracking by name · visible only to the company team and the Head of Human Capital", " استيراد (الاسم، آخر 4 أرقام، النوع، تاريخ الانتهاء)": " Import (name, last 4 digits, type, expiry date)", "+ إضافة": "+ Add", "الوثائق المسجّلة": "Registered documents", "إقامات ورخص": "Iqamas & permits", "تحتاج تجديدًا": "Need renewal", "تجاوزت التاريخ": "Past the date", "الرقم": "Number", "المتبقي": "Remaining", "منتهية منذ ": "Expired ", "لا توجد وثائق مسجّلة": "No documents registered", "أضف الإقامات ورخص العمل لتصلك التذكيرات قبل انتهائها.": "Add iqamas and work permits to get reminders before they expire.", "سداد اشتراكات التأمينات الاجتماعية": "Pay GOSI contributions", "رفع ملف حماية الأجور في مدد": "Upload the wage protection file in Mudad", "آخر موعد لإرسال ملف ": "Deadline to submit the file for ", "كل الشركات": "All companies", " تنتهي": " expires", "استحقاق إجراء: ": "Action due: ", " وثيقة تنتهي": " document expires", " وثائق تنتهي": " documents expire", "تقويم الامتثال": "Compliance calendar", "المواعيد الحكومية وانتهاء الشهادات واستحقاق الإجراءات": "Government deadlines, certificate expiries and action due dates", "الشهر التالي": "Next month", "التزام حكومي": "Government obligation", "شهادة": "Certificate", "إجراء تصحيحي": "Corrective action", "السبت": "Saturday", "الأحد": "Sunday", "الاثنين": "Monday", "الثلاثاء": "Tuesday", "الأربعاء": "Wednesday", "الخميس": "Thursday", "الجمعة": "Friday", "القادم": "Upcoming", "لا توجد مواعيد قادمة.": "No upcoming dates.", "التأمينات": "GOSI", "المخالفات": "Violations", "الشهادات": "Certificates", "الإقامات والرخص": "Iqamas & permits", "مفتوح": "Open", "قيد التنفيذ": "In progress", "ملغى": "Cancelled", "اختر المسؤول": "Choose the owner", "مثال: توظيف سعوديين لسد فجوة التوطين": "e.g. hire Saudis to close the Saudization gap", "الخطوات المطلوبة والهدف": "Required steps and target", "أضف تحديثًا على سير الإجراء (اختياري)": "Add an update on progress (optional)", "إنشاء الإجراء": "Create action", "اكتب عنوان الإجراء": "Enter the action title", "اختر المسؤول عن التنفيذ": "Choose who will carry it out", "حدد تاريخ الاستحقاق": "Set the due date", "تغيّرت الحالة إلى «": "Status changed to \"", "إنشاء إجراء تصحيحي": "Create corrective action", "تحديث إجراء تصحيحي": "Update corrective action", "أُنشئ الإجراء وأُبلغ المسؤول": "Action created and owner notified", "حُفظ الإجراء": "Action saved", "تعذّر الحفظ، تحقق من صلاحيتك": "Could not save; check your permissions", "إجراء تصحيحي جديد": "New corrective action", "الإجراء التصحيحي": "Corrective action", "العنوان": "Title", "المجال": "Area", "المسؤول عن التنفيذ": "Owner", "تاريخ الاستحقاق": "Due date", "الوصف": "Description", "سير الإجراء": "Progress", "تحديث جديد": "New update", "حذف هذا الإجراء نهائيًا؟": "Delete this action permanently?", "حذف إجراء تصحيحي": "Delete corrective action", "الاستحقاق": "Due", " · متأخر": " · overdue", "تصفية الإجراءات": "Filter actions", "المفتوحة": "Open", "المتأخرة": "Overdue", "المكتملة": "Completed", "الكل": "All", "لا توجد إجراءات متأخرة": "No overdue actions", "لا توجد إجراءات هنا": "No actions here", "أنشئ إجراءً تصحيحيًا عند وجود مؤشر دون المطلوب، وتابعه حتى يكتمل.": "Create a corrective action when an indicator is below requirement, and follow it until done.", "الإجراءات التصحيحية": "Corrective actions", "خطوات معالجة ما دون المطلوب، بمسؤول وتاريخ استحقاق": "Steps to fix what is below requirement, with an owner and a due date", "+ إجراء تصحيحي": "+ Corrective action", "هذه الصفحة لمدير رأس المال البشري وقيادة المجموعة": "This page is for the Head of Human Capital and group leadership", "كل إجراءات معالجة الامتثال في شركات المجموعة": "All compliance actions across the group companies", "مفتوحة": "Open", "قيد المتابعة": "In progress", "متأخرة": "Overdue", "تجاوزت الاستحقاق": "Past the due date", "مكتملة": "Completed", "منذ البداية": "Since the start", "لديها إجراءات مفتوحة": "with open actions", "الحد ": "Limit ", "مستحقات": "Dues", "نسبة التسجيل": "Registration rate", "ملتزمة": "Compliant", "تنتهي قريبًا": "Expiring soon", "سارية": "Valid", " · كل خلية حالة مؤشر في شركة": " · each cell is an indicator's status in a company", "معالجة ": "Fix ", " · اضغط لإنشاء إجراء تصحيحي": " · click to create a corrective action", "لم يُعتمد ملف هذه الفترة بعد": "This period's file has not been approved yet", "التقرير غير متاح لصلاحيتك": "The report is not available for your role", "لا توجد بيانات معتمدة لإعداد التقرير": "No approved data to build the report", "يُعدّ التقرير من الملفات المعتمدة نهائيًا فقط.": "The report is built from files with final approval only.", "التقرير": "Report", "مجموعة السلام القابضة · ": "Al Salam Holding Group · ", "متوسط مرجّح": "Weighted average", "النسبة المطلوبة": "Required rate", "الفعلي من المطلوب": "Actual vs required", "شهادات تنتهي خلال 60 يومًا": "Certificates expiring within 60 days", "أُعدّ هذا التقرير آليًا من البيانات المعتمدة نهائيًا في منصة امتثال رأس المال البشري.": "This report was generated automatically from finally approved data in the Human Capital Compliance Platform.", "تظهر أرقام المجموعة هنا بعد اعتماد ملفات الشركات.": "Group figures appear here once company files are approved.", "نسبة التوطين بعد التغيير": "Saudization rate after the change", " · المطلوبة ": " · required ", "لا توجد": "None", "النطاق التقديري": "Estimated band", "للوصول إلى «أخضر مرتفع» تقديريًا": "To reach \"High Green\" (estimate)", "توظيف ": "Hire ", " سعودي إضافي": " more Saudis", "محقق": "Achieved", "محاكي التوطين": "Saudization simulator", "جرّب أثر التوظيف أو المغادرة قبل تنفيذه": "Try the effect of hiring or leaving before it happens", "توظيف سعوديين": "Hire Saudis", "مغادرة سعوديين": "Saudis leaving", "توظيف غير سعوديين": "Hire non-Saudis", "مغادرة غير سعوديين": "Non-Saudis leaving", "النطاق تقديري بنسبة التوطين إلى المطلوب، والنطاق الرسمي يُحسب في قوى حسب النشاط والحجم.": "The band is estimated from the Saudization rate against the requirement; the official band is calculated in Qiwa by activity and size.", "بطاقة الأداء السنوية": "Annual scorecard", "كل مؤشر عبر أشهر السنة من الملفات المعتمدة": "Each indicator across the months of the year, from approved files", "السنة": "Year", "يناير": "January", "فبراير": "February", "مارس": "March", "أبريل": "April", "مايو": "May", "يونيو": "June", "يوليو": "July", "أغسطس": "August", "سبتمبر": "September", "أكتوبر": "October", "نوفمبر": "November", "ديسمبر": "December", "تظهر المؤشرات والرسوم بعد اعتماد أول ملف شهري.": "Indicators and charts appear after the first monthly file is approved.", "إذا استمر الاتجاه الحالي قد تنزل نسبة التوطين عن المطلوب (": "If the current trend continues, the Saudization rate may fall below the requirement (", ") في ": ") in ", "الالتزام بحماية الأجور يتجه للنزول عن الحد (": "Wage protection compliance is trending below the limit (", "تنبيه مبكر:": "Early warning:", "خطة وقائية: ": "Preventive plan: ", "+ إجراء وقائي": "+ Preventive action", "حسب قوى · ": "Per Qiwa · ", "موظف": "Employees", " موظف": " employees", "مع توقع للأشهر الثلاثة القادمة": "with a forecast for the next three months", "المتوقع": "Forecast", " · مدد": " · Mudad", "المستهدف 100% · قوى": "Target 100% · Qiwa", "المستهدف 100% · الضمان الصحي": "Target 100% · health insurance", "لا يوجد": "None", "المستحقات والغرامات": "Dues and fines", "دعم هدف المستحق": "HRDF support due", "آخر ": "Last ", " فترات معتمدة": " approved periods", "ملتزمة ": "Compliant in ", " مهن · الفعلي مقابل المطلوب من السعوديين": " professions · actual vs required Saudis", " سعودي مطلوب": " required Saudis", "تنتهي ": "Expires ", "النطاق والتوطين والعقود والمخالفات": "Band, Saudization, contracts and violations", "المهن الموطّنة المؤثرة على المنشأة": "Saudized professions affecting the company", "المشتركون والمستحقات": "Subscribers and dues", "الإقامات": "Iqamas", "التغطية الطبية · اختياري": "Medical coverage · optional", "الدعم المستحق · اختياري": "Support due · optional", "تواريخ انتهاء الشهادات": "Certificate expiry dates", "تعذّر عرض الملف.": "Could not display the file.", "المرفق السابق": "Previous attachment", "المرفق التالي": "Next attachment", "ملاحظة على قسم": "Note on section", "الملف": "The file", "الملف عامة": "The file in general", "ملاحظة جديدة": "New note", "أُضيفت الملاحظة": "Note added", "تعذّر إضافة الملاحظة": "Could not add the note", "تُتاح الملاحظات بعد حفظ الملف أول مرة.": "Notes are available after the file is saved for the first time.", "التغييرات عن الإصدار ": "Changes from approved version ", "الحالي": "Current", "لا توجد تغييرات في أرقام المؤشرات.": "No changes in the indicator figures.", "تغيّرت بيانات توطين المهن عن الإصدار السابق.": "Profession Saudization data changed from the previous version.", "تعذّر تحميل أداة إكسل": "Could not load the Excel tool", "الرمز": "Code", "البند": "Item", "القيمة": "Value", "قيمة ": "Value ", "نسبة من 0 إلى 100": "Percentage from 0 to 100", "أحد: ": "One of: ", "بالريال": "In SAR", "عدد صحيح": "Whole number", "غير ملتزمة": "Not compliant", "تاريخ الانتهاء (YYYY-MM-DD)": "Expiry date (YYYY-MM-DD)", "البيانات": "Data", "قالب-": "template-", "نُزّل القالب · عبّئه ثم ارفعه بزر «استيراد من القالب»": "Template downloaded · fill it, then upload it with \"Import from template\"", "تعذّر تنزيل القالب": "Could not download the template", "غير": "Not", "تعذّر الحفظ التلقائي · احفظ يدويًا": "Autosave failed · save manually", "حُفظ تلقائيًا ": "Saved automatically ", "آخر حفظ ": "Last saved ", "✓ لا توجد ملاحظات في هذا القسم": "✓ No issues in this section", "مرفقات ": "Attachments: ", "إلزامي": "Required", "قبل الرفع: ": "Before uploading: ", "أقرّ بأن الملفات لا تتضمن بيانات شخصية غير لازمة (أرقام الهوية والإقامة والأسماء والرواتب الفردية)، أو أنني أخفيتها.": "I confirm the files contain no unnecessary personal data (ID and iqama numbers, names, individual salaries), or that I have masked it.", "+ اختر ملفات": "+ Choose files", "صور أو PDF أو إكسل أو CSV · حتى 10 ميجابايت للملف": "Images, PDF, Excel or CSV · up to 10 MB per file", "عدد السعوديين المتبقي · يُحسب تلقائيًا": "Remaining Saudis · calculated automatically", "اختر أو اكتب": "Choose or type", "من قوى ← توطين المهن. أدخل كل مجموعة مهنية ونسبتها وحالة التزامها، ثم أرقام صفحة «تفاصيل» لكل مهنة.": "From Qiwa ← Profession Saudization. Enter each professional group, its rate and compliance status, then the figures from each profession's \"Details\" page.", "بعد ": "In ", "تُنقل تلقائيًا من آخر شهر معتمد، حدّث تواريخ ما تجدّد منها.": "Carried over from the last approved month; update the dates of any that were renewed.", " مرفق": " attachments", " شهادة": " certificates", " قيمة من تقرير ": " values from the report: ", " · راجعها قبل الإرسال": " · review them before submitting", "لم تُقرأ قيم · تحقق من الخلايا المختارة": "No values read · check the selected cells", " قراءة تقرير ": " Read report: ", "نُسخت ": "Copied ", " قيمة من ": " values from ", " · راجعها وعدّل ما تغيّر": " · review and change what is different", " انسخ أرقام ": " Copy figures from ", " للخانات الفارغة (": " into empty fields (", "التالي: ": "Next: ", "استُوردت ": "Imported ", " قيمة": " values", " · تحقق من: ": " · check: ", "لم يُعثر على قيم في الملف · استخدم القالب الذي تنزّله المنصة": "No values found in the file · use the template the platform provides", "تعذّر قراءة الملف · استخدم قالب المنصة": "Could not read the file · use the platform template", "بيانات ": "Data for ", "ينسخ الأرقام إلى الخانات الفارغة فقط": "Copies figures into empty fields only", " · راجع كل قسم وعدّل ما تغيّر": " · review each section and change what is different", " ابدأ من أرقام ": " Start from the figures of ", " · اضغط على المهنة لعرض تفاصيلها": " · click a profession to see its details", "المطلوبة ": "Required ", " / المطلوب ": " / required ", "غير محددة": "Not set", " ملاحظة تمنع الاعتماد": " issues block approval", "لا توجد ملاحظات حمراء": "No red issues", " ناقص · ": " missing · ", "راجع الأقسام من القائمة ثم قرّر": "Review the sections from the list, then decide", "طابق كل منصة مع مرفقها من داخل قسمها": "Match each platform with its attachment inside its section", " ملاحظة حمراء": " red issues", "اعتُمد الملف نهائيًا": "File finally approved", "اعتمدت الملف ورُفع للاعتماد النهائي": "You endorsed the file and sent it for final approval", "أُعيد الملف للتعديل": "File returned for changes", "حُفظ القرار": "Decision saved", "الملف التالي: ": "Next file: ", "لا توجد ملفات أخرى بانتظارك الآن.": "No other files are waiting for you right now.", "المهن": "Professions", "أكّد المُعدّ عدم وجود مهن موطّنة تؤثر على الشركة.": "The preparer confirmed no Saudized professions affect the company.", "لا توجد بيانات توطين مهن.": "No profession Saudization data.", "اختيارية": "Optional", "التالي للمطابقة: ": "Next to match: ", "لم يعتمد بعد": "Not approved yet", "تظهر هنا الملفات بعد اعتماد مدير الشركة، أو مباشرة إذا لم يكن للشركة مدير.": "Files appear here after the company manager endorses them, or directly if the company has no manager.", "لا توجد ملفات لدى مديري الشركات أو معادة للتعديل.": "No files with company managers or returned for changes.", "المراحل": "Stages", "الفترة المفتوحة: ": "Open period: ", "آخر موعد للإرسال: ": "Submission deadline: ", " من كل شهر": " of every month", "يدخل أرقام المنصات الحكومية ويرفق ما يثبتها ثم يرسل": "Enters the government platforms' figures, attaches proof and submits", "اعتماد الشركة": "Company endorsement", "يراجع الأرقام والمرفقات، فيعتمد أو يعيد بملاحظة": "Reviews the figures and attachments, then endorses or returns with a note", "يطابق كل منصة مع مرفقها ويعتمد، فتظهر الأرقام في اللوحات": "Matches each platform with its attachment and approves, so the figures appear on the dashboards", "في اليوم الأول من كل شهر ميلادي تُفتح فترة الشهر المنتهي، وبعد آخر موعد تُقفل إلا إذا فتحها مدير رأس المال البشري.": "On the first day of every month the past month's period opens; after the deadline it closes unless the Head of Human Capital reopens it.", "تُدخل بيانات شركتك وترسلها": "You enter and submit your company's data", "افتح شركتك": "Open your company", "من الرئيسية اختر شركتك، ثم تبويب «البيانات الشهرية». الفترة المفتوحة الآن: ": "From the home page choose your company, then the \"Monthly data\" tab. Open period now: ", "أدخل الأرقام": "Enter the figures", "كما تظهر في كل منصة، ومنها «نسبة التوطين كما تظهر في قوى». النسبة المطلوبة يحددها مدير رأس المال البشري.": "As shown on each platform, including \"Saudization rate as shown in Qiwa\". The required rate is set by the Head of Human Capital.", "ارفع الإثباتات": "Upload the proof", "لقطة شاشة أو PDF أو إكسل من قوى ومدد والتأمينات ومقيم. أخفِ البيانات الشخصية قبل الرفع.": "A screenshot, PDF or Excel from Qiwa, Mudad, GOSI and Muqeem. Mask personal data before uploading.", "راجع فحص المطابقة": "Check the validation", "الملاحظة الحمراء تمنع الإرسال، والبرتقالية تحتاج تأكيدًا منك.": "A red issue blocks submission; an orange one needs your confirmation.", "احفظ ثم أرسل": "Save, then submit", "احفظ مسودة متى شئت، ثم اضغط «إرسال». إذا أُعيد الملف تظهر الملاحظة أعلى الصفحة فعدّل وأعد الإرسال.": "Save a draft whenever you like, then press \"Submit\". If the file is returned, the note appears at the top: edit and resubmit.", "تابع ما يصلك": "Follow what reaches you", "الملفات المرسلة تظهر في «مطلوب منك» على الرئيسية.": "Submitted files appear under \"Waiting for you\" on the home page.", "راجع الأرقام": "Review the figures", "قارنها بالشهر السابق وافتح المرفقات للتأكد.": "Compare them with last month and open the attachments to check.", "قرّر": "Decide", "اعتمد ليُرفع الملف للاعتماد النهائي، أو أعده مع كتابة السبب.": "Endorse to send the file for final approval, or return it with the reason.", "الاعتماد النهائي وإدارة المنصة": "Final approval and platform administration", "الملفات الجاهزة لقرارك تظهر في تبويب «الاعتمادات».": "Files ready for your decision appear in the \"Approvals\" tab.", "طابق ثم اعتمد": "Match, then approve", "أشّر على مطابقة كل منصة إلزامية مع مرفقها. كل اعتماد يأخذ رقم إصدار ويُحفظ في الأرشيف.": "Tick that each required platform matches its attachment. Every approval gets a version number and is archived.", "التصحيح": "Corrections", "لتصحيح ملف معتمد استخدم «إعادة فتح بإصدار جديد»، ويبقى الإصدار السابق محفوظًا.": "To correct an approved file use \"Reopen as a new version\"; the previous version stays archived.", "المستخدمون وصلاحياتهم، والشركات ونسب التوطين وحدود حماية الأجور، وفتح الفترات للإدخال المتأخر، وسجل التدقيق.": "Users and permissions, companies, Saudization rates and wage-protection limits, reopening periods for late entry, and the audit log.", "التصدير": "Export", "صدّر البيانات المعتمدة إلى إكسل من «لوحة المجموعة».": "Export approved data to Excel from the \"Group dashboard\".", "تعرض الأرقام المعتمدة فقط، مع مقارنة التوطين بين الشركات.": "Shows approved figures only, with a Saudization comparison across companies.", "تفاصيل الشركة": "Company details", "صدّر البيانات المعتمدة إلى إكسل من لوحة المجموعة.": "Export approved data to Excel from the group dashboard.", "تتحول كل ورقة فيه إلى جدول يمكن معاينته داخل المنصة. الملف الأصلي لا يُحفظ، فاحتفظ بنسخته لديك.": "Each sheet becomes a table you can preview inside the platform. The original file is not stored, so keep your copy.", "تواصل مع مدير رأس المال البشري أو مسؤول المنصة لتعيين كلمة مرور جديدة من «الإدارة والصلاحيات».": "Contact the Head of Human Capital or a platform admin to set a new password from \"Administration & access\".", "منصة امتثال رأس المال البشري لشركات مجموعة السلام القابضة": "The Human Capital Compliance Platform for Al Salam Holding Group companies", "ما هي المنصة": "What the platform is", "منصة داخلية تجمع بيانات الامتثال الحكومي لشركات المجموعة في مكان واحد: التوطين ونطاقات قوى، وحماية الأجور في مدد، والتأمينات الاجتماعية، والإقامات ورخص العمل في مقيم، والتغطية الطبية.": "An internal platform that brings the group companies' government compliance data into one place: Saudization and Qiwa bands, wage protection in Mudad, social insurance (GOSI), iqamas and work permits in Muqeem, and medical coverage.", "لماذا": "Why", "توحيد طريقة رفع الأرقام الشهرية وإثباتها، ومراجعتها على مرحلتين قبل اعتمادها، حتى تعكس اللوحات أرقامًا موثقة يمكن الرجوع إليها.": "To unify how monthly figures and their proof are submitted, and to review them in two stages before approval, so the dashboards show documented figures you can rely on.", "كيف تعمل": "How it works", "يدخل ممثل الموارد البشرية بيانات شركته ويرفق إثباتاتها، ثم يعتمدها مدير الشركة، ثم يعتمدها مدير رأس المال البشري نهائيًا. كل اعتماد يُحفظ بإصدار، وكل إجراء يُسجَّل في سجل التدقيق.": "The HR representative enters the company's data and attaches proof, the company manager endorses it, then the Head of Human Capital gives final approval. Every approval is saved as a version, and every action is recorded in the audit log.", "التواصل": "Contact", "للاستفسارات وطلبات الصلاحيات تواصل مع إدارة رأس المال البشري في مجموعة السلام القابضة.": "For questions and access requests, contact Human Capital at Al Salam Holding Group.", "كيف تتعامل المنصة مع البيانات": "How the platform handles data", "البيانات التي نجمعها": "Data we collect", "بيانات حسابك: الاسم والبريد الإلكتروني والمسمى الوظيفي.": "Your account details: name, email and job title.", "بيانات الامتثال الشهرية لكل شركة والمرفقات التي تُرفع لإثباتها.": "Monthly compliance data for each company and the attachments uploaded as proof.", "سجل بالإجراءات التي تتم على المنصة: من نفّذها ومتى.": "A log of the actions taken on the platform: who did them and when.", "كيف نستخدمها": "How we use it", "لإدارة دورة الإدخال والاعتماد الشهرية، وعرض المؤشرات المعتمدة لأصحاب الصلاحية، والرجوع إلى سجل التدقيق عند الحاجة.": "To run the monthly entry and approval cycle, show approved indicators to those with access, and refer to the audit log when needed.", "من يطّلع عليها": "Who can see it", "يرى كل مستخدم بيانات الشركات المعيّن عليها فقط حسب دوره. مدير رأس المال البشري ومسؤولو المنصة وقيادة المجموعة يطّلعون على جميع الشركات.": "Each user sees only the companies they are assigned to, according to their role. The Head of Human Capital, platform admins and group leadership see all companies.", "يجب إخفاء البيانات الشخصية للموظفين (مثل أرقام الهوية والرواتب الفردية) قبل رفع أي مرفق، ما لم يكن ذلك مطلوبًا للإثبات.": "Employees' personal data (such as ID numbers and individual salaries) must be masked before uploading any attachment, unless it is required as proof.", "الحفظ والحماية": "Storage and protection", "تُحفظ البيانات على خوادم المجموعة، وكلمات المرور مشفّرة ولا يمكن لأحد الاطلاع عليها. تستخدم المنصة ملف ارتباط واحدًا لإبقاء جلسة الدخول فقط.": "Data is stored on group servers, and passwords are encrypted so no one can read them. The platform uses a single cookie, only to keep you signed in.", "عند استخدامك المنصة فأنت توافق على ما يلي": "By using the platform you agree to the following", "الاستخدام المصرّح به": "Authorized use", "المنصة مخصصة لموظفي مجموعة السلام القابضة وشركاتها ممن مُنحوا صلاحية، ولأغراض العمل فقط.": "The platform is for employees of Al Salam Holding Group and its companies who have been granted access, for work purposes only.", "الحساب": "Account", "الحساب شخصي ولا يجوز مشاركته أو استخدام حساب غيرك. حافظ على سرية كلمة المرور، وأبلغ مسؤول المنصة فورًا عند الاشتباه في استخدام حسابك.": "Your account is personal and must not be shared, and you must not use someone else's. Keep your password secret and tell a platform admin immediately if you suspect misuse.", "صحة البيانات": "Data accuracy", "أنت مسؤول عن دقة الأرقام التي تدخلها ومطابقتها للمنصات الحكومية في تاريخها، وعن صحة المرفقات التي ترفعها.": "You are responsible for the accuracy of the figures you enter and that they match the government platforms on that date, and for the attachments you upload.", "السرية": "Confidentiality", "بيانات المنصة سرية، ولا يجوز نسخها أو مشاركتها خارج نطاق العمل دون إذن.": "Platform data is confidential and must not be copied or shared outside work without permission.", "المتابعة": "Monitoring", "تُسجَّل الإجراءات على المنصة في سجل التدقيق، وقد يُوقف الحساب عند إساءة الاستخدام.": "Actions on the platform are recorded in the audit log, and an account may be suspended for misuse.", "تاريخ الاعتماد": "Approval date", "التوطين المعتمد للحساب (%)": "Approved Saudization for calculation (%)", "لا توجد بيانات معتمدة": "No approved data", "البيانات المعتمدة": "Approved data", "لا توجد شهادات": "No certificates", "لا توجد بيانات توطين مهن": "No profession Saudization data", "تعذّر تنفيذ الطلب": "Could not complete the request", "عدد المستخدمين: ": "Users: ", " · بلا صلاحية: ": " · without access: ", "التحقق بخطوتين مفعّل": "Two-step verification on", "الدور في ": "Role in ", "تفعيل مستخدم": "Enable user", "تعطيل مستخدم": "Disable user", "فُعّل الحساب": "Account enabled", "عُطّل الحساب": "Account disabled", "كلمة المرور يجب ألا تقل عن 8 أحرف": "Password must be at least 8 characters", "حُفظت صلاحيات ": "Permissions saved for ", "تعديل صلاحيات مستخدم": "Edit user permissions", "تعديل بيانات مستخدم": "Edit user details", " · إعادة تعيين كلمة المرور": " · password reset", "حُفظت بيانات ": "Details saved for ", "التحقق بخطوتين مفعّل لهذا المستخدم.": "Two-step verification is on for this user.", "إعادة تعيين التحقق بخطوتين لـ": "Reset two-step verification for ", "؟ سيُطلب منه إعداده من جديد.": "? They will be asked to set it up again.", "إعادة تعيين التحقق بخطوتين": "Reset two-step verification", "أُعيد التعيين": "Reset done", "إعادة تعيين (فقد جواله)": "Reset (lost phone)", " ك.ب": " KB", " م.ب": " MB", "إعدادات النظام غير متاحة في تجربة الأدوار.": "System settings are not available in role preview.", "الأمان": "Security", "التحقق بخطوتين وجلسات الدخول": "Two-step verification and sign-in sessions", "أصبح التحقق بخطوتين إلزاميًا للمسؤولين": "Two-step verification is now required for admins", "أُلغي إلزام التحقق بخطوتين": "Two-step verification is no longer required", "تعديل إعدادات الأمان": "Edit security settings", "إلزام التحقق بخطوتين للمسؤولين": "Require two-step verification for admins", "إلغاء الإلزام": "Remove the requirement", "إلزام التحقق بخطوتين لمدير رأس المال البشري ومسؤولي المنصة": "Require two-step verification for the Head of Human Capital and platform admins", " · يغيّره المالك فقط": " · only the owner can change this", "تنتهي الجلسة بعد ساعة من عدم النشاط (الإعداد SESSION_IDLE_MINUTES)، وكلمات المرور الجديدة يجب أن تحتوي على حروف وأرقام.": "Sessions end after an hour without activity (setting SESSION_IDLE_MINUTES), and new passwords must contain letters and digits.", "سجل الدخول · آخر ": "Sign-in log · last ", " محاولة": " attempts", "الطريقة": "Method", "النتيجة": "Result", "رمز التحقق": "Verification code", "إعداد التحقق": "Verification setup", "فُعّل": "Turned on", "أُوقف": "Turned off", "نجح": "Success", "فشل · ": "Failed · ", "كلمة مرور خاطئة": "Wrong password", "بريد غير مسجّل": "Unknown email", "حساب معطّل": "Disabled account", "رمز خاطئ": "Wrong code", "نطاق غير مسموح": "Domain not allowed", "لا يوجد حساب": "No account", "سجل الأخطاء": "Error log", "أخطاء الخادم والمتصفح التي حدثت أثناء الاستخدام": "Server and browser errors that happened during use", "مُسح السجل": "Log cleared", "مسح السجل": "Clear log", "المتصفح": "Browser", "الخادم": "Server", "✓ لا توجد أخطاء مسجّلة.": "✓ No errors recorded.", "الميزات الاختيارية": "Optional features", "ميزات تضيف بيانات شخصية، فعّلها بعد مراجعة متطلبات حماية البيانات": "Features that add personal data; turn them on after reviewing data-protection requirements", "فُعّلت متابعة الإقامات والرخص": "Iqama and permit tracking turned on", "أُوقفت متابعة الإقامات والرخص": "Iqama and permit tracking turned off", "تعديل الميزات": "Edit features", "إيقاف": "Turn off", " متابعة الإقامات والرخص بالأسماء": " iqama and permit tracking by name", "متابعة الإقامات ورخص العمل بأسماء الموظفين": "Track iqamas and work permits by employee name", "تُحفظ آخر 4 أرقام فقط من رقم الإقامة، ويطّلع عليها فريق الشركة ومدير رأس المال البشري فقط، وتُرسل تذكيرات قبل الانتهاء بـ 30 و7 أيام.": "Only the last 4 digits of the iqama number are stored; only the company team and the Head of Human Capital can see them, and reminders are sent 30 and 7 days before expiry.", "حُفظ إعداد التقرير الشهري": "Monthly report settings saved", "تعديل التقرير الشهري التلقائي": "Edit the automatic monthly report", "موقوف": "Off", "التقرير الشهري التلقائي": "Automatic monthly report", "ملخص بالبريد لقيادة المجموعة بأرقام الشركات المعتمدة": "An email summary of the companies' approved figures for group leadership", "يحتاج تفعيل البريد": "Needs email to be set up", "إرسال التقرير تلقائيًا": "Send the report automatically", "متى": "When", "عند اعتماد كل الشركات": "When all companies are approved", "في يوم محدد من الشهر": "On a set day of the month", "المستلمون": "Recipients", "معاينة الرسالة": "Preview the message", "أُرسل تقرير ": "Report sent: ", " مستلم": " recipients", "إرسال الآن": "Send now", "ملف أدلة المراجعين": "Evidence pack for auditors", "ملف مضغوط فيه البيانات المعتمدة ومرفقاتها ومسار الاعتماد وسجل التدقيق لفترة": "A ZIP with the approved data, its attachments, the approval trail and the audit log for a period", "جارٍ تجهيز الملف…": "Preparing the file…", " تنزيل الملف": " Download the file", "حُفظت مدة الاحتفاظ": "Retention period saved", "تعديل سياسة الاحتفاظ": "Edit the retention policy", " شهرًا": " months", "سياسة الاحتفاظ بالمرفقات": "Attachment retention policy", "حذف مرفقات الملفات المعتمدة القديمة مع بقاء الأرقام وسجل التدقيق": "Delete attachments of old approved files, keeping the figures and the audit log", "احتفظ بالمرفقات لمدة": "Keep attachments for", "فُعّل الحذف التلقائي": "Automatic deletion turned on", "أُوقف الحذف التلقائي": "Automatic deletion turned off", "تفعيل الحذف التلقائي": "Turn on automatic deletion", "تطبيق تلقائي يوميًا": "Apply automatically every day", "ينطبق الآن على ": "Applies now to ", " مرفق (": " attachments (", ") من فترات قبل ": ") from periods before ", "لا توجد مرفقات أقدم من ": "No attachments older than ", "جارٍ الحساب…": "Calculating…", " مرفق نهائيًا؟ تبقى الأرقام المعتمدة وسجل التدقيق، وتبقى المرفقات في النسخ الاحتياطية السابقة.": " attachments permanently? Approved figures and the audit log stay, and the attachments remain in earlier backups.", "حُذف ": "Deleted ", "تطبيق الآن": "Apply now", "يُنصح بمراجعة المدة مع الشؤون القانونية وفق نظام حماية البيانات الشخصية. التطبيق للمالك فقط.": "Review the period with Legal under the Personal Data Protection Law. Only the owner can apply it.", "نسخة تلقائية يوميًا من قاعدة البيانات والملفات، ويُحتفظ بآخر ": "An automatic daily backup of the database and files, keeping the last ", " نسخة": " copies", "أُنشئت نسخة احتياطية": "Backup created", "نسخة احتياطية يدوية": "Manual backup", "جارٍ النسخ…": "Backing up…", "مكان الحفظ: ": "Location: ", " · للحماية من تلف الجهاز اجعل المكان قرصًا آخر أو مجلدًا متزامنًا (OneDrive) عبر الإعداد ": " · to protect against device failure, use another drive or a synced folder (OneDrive) via the setting ", "التاريخ": "Date", "الحجم": "Size", "لا توجد نسخ بعد. تُنشأ أول نسخة تلقائيًا بعد تشغيل الخادم بدقائق.": "No backups yet. The first one is created automatically a few minutes after the server starts.", "لإرسال الإشعارات ورسائل استعادة كلمة المرور": "To send notifications and password reset emails", "وضع التجربة (يُطبع في نافذة الخادم)": "Test mode (printed in the server window)", "أُرسلت رسالة تجريبية إلى ": "Test email sent to ", "رابط المنصة في الرسائل: ": "Platform link in emails: ", "حدّد APP_URL حتى تحتوي الرسائل على رابط المنصة": "Set APP_URL so emails include the platform link", "أضف هذه الإعدادات في ملف ": "Add these settings to the file ", " داخل مجلد المنصة ثم أعد التشغيل:": " in the platform folder, then restart:", "اطلب من قسم تقنية المعلومات حساب بريد مخصصًا للمنصة وإعدادات SMTP الخاصة بخادمكم.": "Ask IT for an email account dedicated to the platform and your server's SMTP settings.", "يشفّر البيانات بين الأجهزة والخادم على الشبكة": "Encrypts data between devices and the server on the network", "الاتصال مشفّر. إذا ظهر تحذير الشهادة في جهاز جديد فاختر «متقدم» ثم «متابعة» مرة واحدة.": "The connection is encrypted. If a certificate warning appears on a new device, choose \"Advanced\" then \"Proceed\" once.", "للتفعيل: أغلق نافذة المنصة وشغّل الملف ": "To turn it on: close the platform window and run ", " بدل ": " instead of ", ". تُنشأ شهادة تلقائيًا ويصبح الرابط:": ". A certificate is created automatically and the link becomes:", "استبدل الرقم بعنوان جهاز الخادم كما يظهر في نافذة المنصة.": "Replace the number with the server computer's address as shown in the platform window.", "أول مرة في كل جهاز يظهر تحذير لأن الشهادة ذاتية التوقيع: اختر «متقدم» ثم «متابعة». ولشهادة رسمية بدون تحذير اطلبها من قسم تقنية المعلومات وحدّد مسارها في HTTPS_CERT وHTTPS_KEY.": "The first time on each device a warning appears because the certificate is self-signed: choose \"Advanced\" then \"Proceed\". For an official certificate without warnings, ask IT and set its path in HTTPS_CERT and HTTPS_KEY.", "مثال: السلام للتجارة": "e.g. Al Salam Trading", "مثال: 32": "e.g. 32", " من المنصة؟": " from the platform?", "حُذفت ": "Deleted ", "حذف شركة": "Delete company", "اسم الشركة مطلوب": "Company name is required", "توجد شركة بنفس الاسم": "A company with this name already exists", "نسبة التوطين بين 0 و100": "Saudization rate between 0 and 100", "حد حماية الأجور بين 50 و100": "Wage protection limit between 50 and 100", "رفع الشعار غير متاح": "Logo upload is not available", "تعديل بيانات شركة": "Edit company details", " · حماية الأجور ": " · wage protection ", "PNG أو JPG أو SVG": "PNG, JPG or SVG", "المعيّنون على الشركة: ": "Assigned to the company: ", " · تُدار الصلاحيات من تبويب المستخدمين": " · permissions are managed in the Users tab", "لا يوجد أحد معيّن على هذه الشركة بعد · عيّن الأشخاص من تبويب المستخدمين": "No one is assigned to this company yet · assign people in the Users tab", "من أصل ": "of ", " بلا نسبة توطين": " without a Saudization rate", "ينا": "Jan", "فبر": "Feb", "مار": "Mar", "أبر": "Apr", "ماي": "May", "يون": "Jun", "يول": "Jul", "أغس": "Aug", "سبت": "Sep", "أكت": "Oct", "نوف": "Nov", "ديس": "Dec", "الشهادات: سارية": "Certificates: valid", "أُسند إليك إجراء تصحيحي · ": "Corrective action assigned to you · ", "إجراء تصحيحي متأخر · ": "Overdue corrective action · ", "تحديث على إجراء تصحيحي · ": "Update on corrective action · ", "اكتمل إجراء تصحيحي · ": "Corrective action completed · ", "أُلغي إجراء تصحيحي · ": "Corrective action cancelled · "});
Object.assign(english, {"جولة سريعة على أهم ما تحتاجه. تقدر تعيدها في أي وقت من «الإعدادات» ← «الجولة التعريفية».": "A quick tour of what you need most. You can replay it any time from Settings ← Welcome tour.", "الوضع الداكن": "Dark mode", "إنهاء التجربة": "End preview", "المجموعة": "Group", "الإدارة": "Admin"});
Object.assign(english, {"اختيار الشهر": "Choose month", "السنة السابقة": "Previous year", "السنة التالية": "Next year", "الشهر السابق": "Previous month", "الحالي": "Current", "عدد المواعيد في الشهر": "dates in the month", "موعد": "date", "مواعيد": "dates", "اليوم": "Today", "الشركات المعتمدة في الفترة": "companies approved in the period", "الفترة المفتوحة": "Open period", "مفتوحة": "Open", "قيد المراجعة": "Under review", "معاد": "Returned", "مسودة": "Draft", "لم يبدأ": "Not started", "معتمد": "Approved"});
Object.assign(english, {"لم يبدأ": "Not started", "متبقٍ": "remaining", "القسم مكتمل": "Section complete", "كل الحقول معبّأة": "All fields filled", "أول حقل فارغ": "First empty field", "مطلوب": "Required", "لم تُحدَّد بعد": "Not set yet", "اختياري": "Optional", "تحددها الإدارة": "Set by management", "السابق": "Previous", "ما يلزم قبل الإرسال": "Before you submit", "اذهب إلى القسم": "Go to section", "الملف جاهز للإرسال": "The file is ready to submit", "المرفق غير مرفوع": "attachment not uploaded", "حقل ناقص": "missing field", "حقول ناقصة": "missing fields", "المرفق اختياري": "Attachment optional", "اسحب الملفات وأفلتها هنا، أو اختر من جهازك": "Drag files here, or choose from your device", "أكّد الإقرار أعلاه لتفعيل الرفع": "Confirm the statement above to enable uploads", "حتى 10 ميجابايت للملف": "up to 10 MB per file", "نوع الملف غير مدعوم": "File type not supported", "حذف المهنة": "Delete profession", "تفاصيل المهنة": "Profession details", "قالب إكسل": "Excel template", "تنزيل القالب لتعبئته": "Download the template to fill in", "استيراد القالب بعد تعبئته": "Import the filled template", "تحقق من": "Check", "تنبيه": "warning"});
Object.assign(english, {"بلا موعد": "No due date", "يستحق اليوم": "Due today", "اكتمل": "Done", "ملغى": "Cancelled", "خلال 7 أيام": "Within 7 days", "تستحق قريبًا": "Due soon", "إلغاء التصفية": "Clear filter", "ابحث في الإجراءات": "Search actions", "كل الشركات": "All companies", "كل المسؤولين": "All owners", "إجراءاتي": "My actions", "كل المجالات": "All areas", "مسح التصفية": "Clear filters", "طريقة العرض": "View", "لوحة": "Board", "قائمة": "List", "مفتوح": "Open", "قيد التنفيذ": "In progress", "مكتمل": "Done", "اسحب بطاقة إلى هنا لتغيير حالتها": "Drag a card here to change its status", "لا توجد إجراءات تطابق التصفية": "No actions match the filters", "غيّر التصفية أو امسحها لعرض كل الإجراءات.": "Change or clear the filters to see all actions.", "لا توجد إجراءات بعد": "No actions yet", "تعذّر تحديث الحالة": "Could not update the status", "نهاية الشهر": "End of month", "+7 أيام": "+7 days", "+14 يومًا": "+14 days", "لا توجد تحديثات بعد.": "No updates yet.", "تحديث": "update", "آخر تحديث": "Last update"});
Object.assign(english, {"الإدارة": "Admins", "مديرو الشركات": "Company managers", "ممثلو الموارد البشرية": "HR representatives", "معطّلون": "Disabled", "تصفية حسب الصلاحية": "Filter by role", "المستخدم": "User", "آخر دخول": "Last sign-in", "لم يدخل بعد": "Never signed in", "يظهر": "Showing", "التحقق بخطوتين غير مفعّل": "Two-step verification off", "تعديل بيانات الشركة": "Edit company details", "لا يوجد · الملفات تذهب للاعتماد النهائي مباشرة": "None · files go straight to final approval", "لا يوجد من يُدخل البيانات": "No one enters the data", "دورة الإدخال الشهرية": "Monthly entry cycle", "كيف تُفتح فترة كل شهر وتُقفل": "How each month’s period opens and closes", "اليوم 1": "Day 1", "بعد الموعد": "After the deadline", "آخر موعد لإرسال الملفات": "Submission deadline", "تُقفل الفترة إلا إذا فتحتها للإدخال المتأخر أدناه": "The period closes unless you open it for late entry below", "من كل شهر ميلادي": "of every month", "انتهى موعدها": "Deadline was", "إقفال الفترة": "Close the period", "فتح للإدخال المتأخر": "Open for late entry", "القادم": "Next", "حذف الالتزام": "Delete obligation", "مثال: سداد اشتراكات التأمينات": "e.g. Pay GOSI contributions", "كل ما يحدث على المنصة: من فعل ماذا ومتى": "Everything that happens on the platform: who did what and when", "تصدير CSV": "Export CSV", "ابحث في السجل": "Search the log", "كل المستخدمين": "All users", "كل الإجراءات": "All actions", "أمس": "Yesterday", "إجراء": "actions", "لا توجد إجراءات تطابق التصفية.": "No entries match the filters.", "لا توجد إجراءات مسجّلة بعد.": "No entries yet.", "عرض المزيد": "Show more", "حالة النظام": "System status", "بنود تحتاج انتباهك": "items need your attention", "كل شيء يعمل كما ينبغي": "Everything is working", "إلزامي للمسؤولين": "Required for admins", "وضع التجربة": "Test mode", "الاتصال الآمن": "Secure connection", "آخر نسخة": "Last backup", "لا توجد نسخ": "No backups", "خطأ مسجّل": "errors logged", "لا توجد أخطاء": "No errors", "البريد": "Email"});
Object.assign(english, {"يحتاج انتباهك": "Needs your attention", "لا يوجد ما يحتاج انتباهك الآن": "Nothing needs your attention right now", "إجراء تصحيحي مسند إليك": "Corrective action assigned to you", "متأخرة": "Overdue", "المواعيد القادمة": "Upcoming dates", "التقويم": "Calendar", "لا توجد مواعيد قريبة.": "No dates coming up.", "آخر النشاط": "Recent activity", "فُتحت الفترة": "Period opened", "لا يوجد اعتماد سابق": "No previous approval", "أخرى · افتح التقويم": "more · open the calendar", "وصل اليوم": "Arrived today"});
Object.assign(english, {"اضغط على أي شركة لفتح مساحتها · الشريط نسبة التوطين والعلامة البرتقالية المطلوب في قوى": "Click a company to open its space · the bar shows Saudization and the orange mark the Qiwa requirement", "فتح": "Open", "الفجوة": "Gap", "النطاق": "Band", "آخر اعتماد": "Last approved"});
Object.assign(english, {"أبرز ما يحتاج متابعة": "What needs follow-up", "دون تغيير": "No change", "نقطة": "pts", "الأرقام التفصيلية لكل شركة": "Detailed figures per company", "الملاحظات": "Notes", "العقود الموثقة": "Documented contracts", "لا توجد ملاحظات · كل الشركات ضمن المتطلبات في": "No notes · all companies meet the requirements in", "مقارنة بـ": "Compared with", "منتهية": "expired"});
Object.assign(english, {"بانتظار اعتمادك": "Awaiting your approval", "لدى الشركات": "With companies", "معتمدة": "Approved", "لم تُرسل بعد": "Not submitted yet", "لا شيء ينتظرك": "Nothing is waiting for you", "يومين": "2 days", "يوم واحد": "1 day", "وصلت اليوم": "Arrived today", "عند المدير أو معادة للتعديل": "With the manager or returned for changes", "اليوم آخر موعد": "Today is the deadline", "ملخص الاعتمادات": "Approvals summary", "الأقدم أولًا": "Oldest first", "فحص المطابقة سليم": "Checks passed", "ملاحظة حمراء واحدة": "1 red note", "ملاحظتان حمراوان": "2 red notes", "تنبيه واحد": "1 warning", "تنبيهان": "2 warnings", "لا توجد ملفات تنتظرك الآن. تظهر هنا بعد اعتماد مدير الشركة، أو مباشرة إذا لم يكن للشركة مدير.": "No files are waiting for you. They appear here after the company manager approves, or directly when the company has no manager.", "الملف الآن عند": "File is now with", "تذكير": "Remind", "أُرسل التذكير": "Reminder sent", "سبق إرسال تذكير لهذا الملف اليوم": "A reminder was already sent for this file today", "تعذّر إرسال التذكير": "Could not send the reminder", "لدى مدير الشركة": "With the company manager", "معادة للتعديل": "Returned for changes", "التقدم": "Progress", "آخر تحديث": "Last update", "فتح": "Open", "آخر ما اعتُمد": "Recently approved", "آخر الملفات المعتمدة نهائيًا · انقر الملف لفتحه": "The latest final approvals · click a file to open it", "متبقٍ للمطابقة": "Left to verify", "عالج الملاحظات الحمراء أولًا ليتفعّل الاعتماد": "Resolve the red notes first to enable approval", "يتفعّل الاعتماد النهائي بعد مطابقة كل المنصات": "Final approval unlocks once every platform is verified"});
Object.assign(english, {"إضافة إلى تقويمي": "Add to my calendar", "نُزّل ملف التقويم. افتحه لإضافة المواعيد إلى Outlook أو Google Calendar": "Calendar file downloaded. Open it to add the dates to Outlook or Google Calendar", "ملف (ics) بمواعيد الأشهر الثلاثة القادمة لـ Outlook أو Google Calendar": ".ics file with the next 3 months of dates for Outlook or Google Calendar", "أنواع المواعيد": "Date types", "موعد واحد": "1 date", "موعدان": "2 dates", "متأخر واحد": "1 overdue", "متأخران": "2 overdue", "لا توجد مواعيد في هذا اليوم.": "Nothing scheduled on this day.", "خلال 30 يومًا": "Within 30 days", "لاحقًا": "Later", "تنتهي اليوم": "Expires today", "آخر موعد": "Deadline", "شهادة": "Certificate", "لا توجد مواعيد قادمة للتصدير": "No upcoming dates to export", "لا توجد مواعيد قادمة.": "No upcoming dates."});
Object.assign(english, {"كل الإعدادات": "All settings", "حسابك والمظهر والإشعارات والأمان في مكان واحد": "Your account, appearance, notifications and security in one place", "أقسام الإعدادات": "Settings sections", "الحساب": "Account", "المظهر واللغة": "Appearance & language", "الأمان وتسجيل الدخول": "Security & sign-in", "التطبيق والمساعدة": "App & help", "أدوات المسؤول": "Admin tools", "صلاحية كاملة على كل الشركات": "Full access to all companies", "صلاحياتك في الشركات": "Your role in each company", "إدارة المستخدمين والصلاحيات من صفحة الإدارة": "Manage users and access from the Admin page", "لتعديل اسمك أو صلاحياتك تواصل مع مدير رأس المال البشري.": "To change your name or access, contact the HC manager.", "تُحفظ على هذا الجهاز": "Saved on this device", "المظهر": "Appearance", "فاتح": "Light", "خلفية بيضاء": "White background", "داكن": "Dark", "أريح للعين ليلًا": "Easier on the eyes at night", "حسب الجهاز": "Match device", "يتبع إعداد النظام": "Follows the system setting", "من اليمين إلى اليسار": "Right to left", "إشعارات الجرس داخل المنصة تصلك دائمًا. اختر هنا ما يصلك بالبريد الإلكتروني أيضًا.": "Bell notifications in the platform always reach you. Choose what also comes by e-mail.", "البريد غير مفعّل في المنصة حاليًا. تُحفظ اختياراتك وتُطبّق عند تفعيله.": "E-mail is not enabled on the platform yet. Your choices are saved and apply once it is.", "الحدث": "Event", "داخل المنصة": "In the platform", "البريد": "E-mail", "الملفات والاعتماد": "Files & approval", "المتابعة والمواعيد": "Follow-up & dates", "قرب الانتهاء": "Expiring soon", "تصل دائمًا داخل المنصة": "Always delivered in the platform", "تشغيل الكل": "Turn all on", "إيقاف الكل": "Turn all off", "حُفظ": "Saved", "جارٍ الحفظ…": "Saving…", "تعذّر الحفظ": "Could not save", "طريقة الإرسال بالبريد": "E-mail delivery", "فورًا · رسالة لكل حدث": "Instant · one e-mail per event", "ملخص يومي · صباح كل يوم": "Daily digest · every morning", "الإشعارات الفورية على هذا الجهاز": "Push notifications on this device", "مفعّلة": "On", "غير مفعّلة": "Off", "محظورة في المتصفح": "Blocked in the browser", "غير متاحة": "Not available", "تعمل عند فتح المنصة عبر HTTPS بشهادة موثوقة.": "Works when the platform is opened over HTTPS with a trusted certificate.", "تصلك الإشعارات على هذا الجهاز حتى والمنصة مغلقة.": "Notifications reach this device even when the platform is closed.", "اسمح بالإشعارات لهذا الموقع من إعدادات المتصفح ثم فعّلها.": "Allow notifications for this site in the browser settings, then turn them on.", "فعّلها ليصلك كل إشعار فورًا على هذا الجهاز.": "Turn them on to get every notification instantly on this device.", "كلمة المرور": "Password", "8 أحرف على الأقل تجمع حروفًا وأرقامًا": "At least 8 characters mixing letters and numbers", "يُطلب رمز من تطبيق المصادقة في جوالك عند كل دخول.": "A code from the authenticator app on your phone is asked at every sign-in.", "أضف حماية برمز من تطبيق المصادقة في جوالك عند الدخول.": "Add protection with a code from an authenticator app on your phone.", "أضف حماية برمز من تطبيق المصادقة في جوالك عند الدخول. إلزامي لحسابك.": "Add protection with a code from an authenticator app on your phone. Required for your account.", "مفعّل": "On", "غير مفعّل": "Off", "إدارة": "Manage", "تفعيل": "Turn on", "الجلسات": "Sessions", "تسجيل الخروج من الأجهزة الأخرى": "Sign out other devices", "سُجّل الخروج من الأجهزة الأخرى": "Signed out of the other devices", "لا توجد أجهزة أخرى": "No other devices", "آخر عمليات الدخول إلى حسابك": "Recent sign-ins to your account", "تسجيل دخول بكلمة المرور": "Signed in with password", "تسجيل دخول عبر Google": "Signed in with Google", "رمز التحقق بخطوتين": "Two-step code", "تفعيل التحقق بخطوتين": "Two-step verification turned on", "إيقاف التحقق بخطوتين": "Two-step verification turned off", "ناجح": "Succeeded", "كلمة مرور خاطئة": "wrong password", "رمز خاطئ": "wrong code", "الحساب معطّل": "account disabled", "نطاق بريد غير مسموح": "e-mail domain not allowed", "لا يوجد حساب": "no account", "إذا رأيت دخولًا لا تعرفه فغيّر كلمة المرور فورًا وأبلغ مسؤول المنصة.": "If you see a sign-in you do not recognise, change your password now and tell the platform admin.", "جولة قصيرة على أهم أجزاء المنصة": "A short tour of the main parts of the platform", "إعادة الجولة": "Replay the tour", "الدورة الشهرية وما المطلوب من كل دور": "The monthly cycle and what each role does", "فتح الدليل": "Open the guide", "التطبيق على هذا الجهاز": "App on this device", "المنصة مثبّتة كتطبيق على هذا الجهاز.": "The platform is installed as an app on this device.", "ثبّت المنصة لتفتح من سطح المكتب أو الشاشة الرئيسية.": "Install the platform to open it from the desktop or home screen.", "من قائمة المتصفح اختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية».": "From the browser menu choose \"Install\" or \"Add to home screen\".", "تثبيت": "Install", "البحث السريع": "Quick search", "اضغط Ctrl + K من أي صفحة للوصول إلى أي شركة أو صفحة": "Press Ctrl + K on any page to jump to a company or page", "تجربة الأدوار": "Role preview", "شاهد المنصة كما يراها كل دور ببيانات تجريبية لا تمس البيانات الحقيقية": "See the platform as each role does, with sample data that does not touch real data", "بدء التجربة": "Start preview", "المستخدمون والشركات والدورة الشهرية وإعدادات النظام": "Users, companies, the monthly cycle and system settings", "فتح الإدارة": "Open admin", "كلمة المرور الجديدة": "New password", "8 أحرف على الأقل": "At least 8 characters", "حروف وأرقام معًا": "Letters and numbers", "ليست سهلة التخمين": "Not easy to guess", "مطابقة لحقل التأكيد": "Matches the confirmation", "ضعيفة": "Weak", "متوسطة": "Fair", "قوية": "Strong", "إظهار كلمات المرور": "Show passwords"});
Object.assign(english, {"صور": "Images", "إكسل": "Excel"});
Object.assign(english, {"استخدام الشعارات المعتمدة": "Use the approved logos", "طُبّقت الشعارات المعتمدة": "Approved logos applied", "الشعار المعتمد": "Approved logo", "تحديث الشعارات المعتمدة": "Approved logos updated"});
Object.assign(english, {"إعدادات النظام غير متاحة.": "System settings are not available."});
Object.assign(english, {"آخر موعد للإرسال": "Submission deadline", "الإدخال المتأخر مفتوح": "Late entry is open", "اليوم آخر يوم للإرسال": "Today is the last day to submit",
  "معتمدة نهائيًا": "fully approved", "افتح لوحة المجموعة": "Open the group dashboard", "مراحل الملف": "File stages", "التوطين مقابل المطلوب": "Saudization vs required",
  "لا توجد فجوة": "No gap", "متوسط مرجّح": "Weighted average", "الشركات المعتمدة": "Approved companies", "باقي يوم واحد": "1 day left", "باقي يومان": "2 days left",
  "راجع الملف بانتظار اعتمادك": "Review the file awaiting your approval", "راجع ملفين بانتظار اعتمادك": "Review 2 files awaiting your approval", "الوقت المنقضي من مهلة الإرسال": "Time elapsed in the submission window"});
Object.assign(english, {"غيّر كلمة مرورك من الإعدادات": "Change your password in Settings", "تُطلب كلمة المرور الحالية": "Your current password is required",
  "غيّر كلمة مرورك من «الإعدادات» ← «تغيير كلمة المرور» (تُطلب كلمة المرور الحالية)": "Change your own password in Settings → Change password (your current password is required)"});
Object.assign(english, {"عنوان IP": "IP address", "بانتظار اعتماد مدير الشركة": "Awaiting company manager endorsement", "إضافة فريق الموارد البشرية": "Added HR representative", "إدارة المستخدمين متاحة لمدير رأس المال البشري ومسؤولي المنصة فقط": "User management is available to the Head of Human Capital and platform admins only", "إعادة التعيين بالبريد غير مفعّلة. تواصل مع مسؤول المنصة.": "Email reset is not enabled. Contact a platform admin.", "اشتراك غير صالح": "Invalid subscription", "الاسم مطلوب (2–80 حرفًا)": "Name is required (2–80 characters)", "البريد أو كلمة المرور غير صحيحة": "Incorrect email or password", "البريد الإلكتروني غير صالح": "Invalid email address", "البريد غير مفعّل": "Email is not set up", "التحقق بخطوتين إلزامي للمسؤولين ولا يمكن إيقافه": "Two-step verification is required for admins and cannot be turned off", "التسجيل مغلق. اطلب من مسؤول المنصة إنشاء حسابك.": "Sign-up is closed. Ask a platform admin to create your account.", "الحساب غير متاح": "Account not available", "الرابط غير صالح أو منتهي. اطلب رابطًا جديدًا.": "The link is invalid or expired. Request a new one.", "الرمز غير صحيح": "Incorrect code", "الرمز غير صحيح، تأكد من وقت الجوال وحاول مرة أخرى": "Incorrect code; check your phone's clock and try again", "المستخدم غير موجود": "User not found", "المسمى الوظيفي طويل جدًا": "Job title is too long", "انتهت مهلة التحقق، سجّل الدخول من جديد": "Verification timed out; sign in again", "تطبيق سياسة الاحتفاظ للمالك فقط": "Only the owner can apply the retention policy", "تعذّر الإرسال، راجع إعدادات SMTP": "Could not send; check the SMTP settings", "فترة غير صالحة": "Invalid period", "كلمة المرور الحالية غير صحيحة": "Current password is incorrect", "كلمة المرور غير صحيحة": "Incorrect password", "لا يعدّل حساب المالك إلا المالك نفسه": "Only the owner can edit the owner account", "لا يمكن تعطيل حساب المالك": "The owner account cannot be disabled", "لا يمكنك تعطيل حسابك": "You cannot disable your own account", "محاولات كثيرة، حاول بعد 15 دقيقة": "Too many attempts; try again in 15 minutes", "يوجد حساب آخر بهذا البريد": "Another account uses this email", "يوجد حساب بهذا البريد": "An account with this email already exists", "كلمة المرور سهلة التخمين، اختر غيرها": "This password is easy to guess; choose another", "كلمة المرور طويلة جدًا": "Password is too long", "كلمة المرور يجب ألا تقل عن 8 أحرف": "Password must be at least 8 characters", "كلمة المرور يجب أن تحتوي على حروف وأرقام": "Password must contain letters and digits", "أُلغي الدخول بحساب Google": "Google sign-in was cancelled", "الحساب معطّل": "The account is disabled", "الدخول بحساب Google غير مفعّل": "Google sign-in is not enabled", "انتهت صلاحية طلب الدخول، حاول مرة أخرى": "The sign-in request expired; try again", "بريد حساب Google غير موثّق": "The Google account email is not verified", "تعذّر التحقق من حساب Google": "Could not verify the Google account", "تعذّر الدخول بحساب Google": "Could not sign in with Google", "رمز الدخول من Google غير صالح": "Invalid sign-in token from Google", "لا يوجد حساب بهذا البريد في المنصة. اطلب من مسؤول المنصة إضافتك.": "There is no account with this email on the platform. Ask a platform admin to add you.", "يُسمح فقط ببريد العمل: ": "Only work email is allowed: ", "يُسمح فقط بحسابات: ": "Only these accounts are allowed: "});
const AR_RE = /[\u0600-\u06FF]/;
const trEsc = k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Word boundaries: Arabic letters and diacritics only, so a phrase still matches before «،» or «؟».
const AR_L = '[\\u0620-\\u065F\\u066E-\\u06D3\\u06FA-\\u06FF]';
const trMk = keys => new RegExp('(?<!' + AR_L + ')(?:' + keys.map(trEsc).join('|') + ')(?!' + AR_L + ')', 'g');
// Keys are matched without their surrounding spaces (the spaces of the real text are kept), so pieces such as
// 'رجوع إلى ' still match when the next word is Arabic.
const TRM = {};
for (const k of Object.keys(english)) { const kt = k.trim(); if (kt && AR_RE.test(kt) && (!Object.hasOwn(TRM, kt) || k === kt)) TRM[kt] = String(english[k]).trim(); }
const trKeys = Object.keys(TRM).sort((a, b) => b.length - a.length);
// Single words (such as «من» or «ملف») are only swapped when the whole sentence ends up in English;
// inside a sentence that keeps Arabic (names, free text) they would produce mixed, unreadable text.
const TR_SAFE = new Set(['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
  'السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'قوى', 'مدد', 'مقيم', 'هدف']);
const trRe = trMk(trKeys);
const trRePhrase = trMk(trKeys.filter(k => /\s/.test(k) || TR_SAFE.has(k)));
const AR_N = '(?!' + AR_L + ')';
const DAYS = '(?:يومًا|أيام|يوم)' + AR_N;
// Sentences built from pieces (numbers, names, dates) whose word order differs in English.
const TR_PATTERNS = [
  [/^باقي (\d+) (?:أيام|يومًا)$/, '$1 days left'], [/^انتهت المهلة قبل يوم واحد$/, 'The deadline passed 1 day ago'], [/^انتهت المهلة قبل يومين$/, 'The deadline passed 2 days ago'],
  [/^انتهت المهلة قبل (\d+) (?:أيام|يومًا)$/, 'The deadline passed $1 days ago'], [/^راجع (\d+) (?:ملفات|ملفًا) بانتظار اعتمادك$/, 'Review $1 files awaiting your approval'],
  [/^دورة (.+) · (\d+) شركات$/, '$1 cycle · $2 companies'], [/^دورة (.+) · شركة$/, '$1 cycle · 1 company'], [/^دورة (.+)$/, '$1 cycle'], [/^فُتحت (.+)$/, 'Opened $1'], [/^الموعد (.+)$/, 'Due $1'],
  [/^ملف (.+) لشهر (.+)$/, '$1 file for $2'],
  [/^الشعارات المعتمدة جاهزة لـ(.+)\.$/, 'The approved logos are ready for $1.'],
  [/^جدول كامل بالأرقام المعتمدة لـ(.+)$/, 'Full table of approved figures for $1'], [/^ملاحظة المراجع:$/, "Reviewer's note:"],
  [/^كل الحقول معبّأة ومرفق (.+) مرفوع$/, 'All fields filled and the $1 attachment uploaded'],
  [/^أنت مسجّل الدخول على (\d+) (?:أجهزة|جهازًا) · تنتهي الجلسة تلقائيًا بعد (\d+) دقيقة من عدم النشاط\.$/, 'You are signed in on $1 devices · sessions end after $2 minutes without activity.'],
  [/^أنت مسجّل الدخول على جهاز واحد · تنتهي الجلسة تلقائيًا بعد (\d+) دقيقة من عدم النشاط\.$/, 'You are signed in on 1 device · sessions end after $1 minutes without activity.'],
  [/^أنت مسجّل الدخول على جهازين · تنتهي الجلسة تلقائيًا بعد (\d+) دقيقة من عدم النشاط\.$/, 'You are signed in on 2 devices · sessions end after $1 minutes without activity.'],
  [/^فشل · (.+)$/, 'Failed · $1'],
  [/^(\d+) مواعيد في (.+)$/, '$1 dates in $2'], [/^(\d+) موعدًا في (.+)$/, '$1 dates in $2'], [/^موعد واحد في (.+)$/, '1 date in $1'], [/^موعدان في (.+)$/, '2 dates in $1'],
  [/^(\d+) متأخرة$/, '$1 overdue'], [/^(\d+) متأخرًا$/, '$1 overdue'], [/^الملفات المرسلة (.+)$/, 'Files submitted $1'],
  [/^قبل (يوم واحد|يومين|\d+ أيام|\d+ يومًا)$/, '$1 ago'], [/^متأخر (يوم واحد|يومين|\d+ أيام|\d+ يومًا)$/, 'Overdue $1'], [/^منتهية منذ (يوم واحد|يومين|\d+ أيام|\d+ يومًا)$/, 'Expired $1 ago'],
  [/^(\d+) مواعيد$/, '$1 dates'], [/^(\d+) موعدًا$/, '$1 dates'], [/^\+(\d+) أخرى$/, '+$1 more'], [/^إظهار (.+)$/, 'Show $1'], [/^إخفاء (.+)$/, 'Hide $1'],
  [/^منذ يوم واحد$/, '1 day ago'], [/^منذ يومين$/, '2 days ago'], [/^منذ (\d+) يومًا$/, '$1 days ago'], [/^(\d+) تنبيهات$/, '$1 warnings'], [/^(\d+) تنبيهًا$/, '$1 warnings'],
  [/^(\d+) ملاحظات حمراء$/, '$1 red notes'], [/^(\d+) ملاحظة حمراء$/, '$1 red notes'],
  [/^أقدمها منذ (.+)$/, 'Oldest waiting $1'], [/^آخر موعد بعد (.+)$/, 'Deadline in $1'], [/^تجاوز الموعد بـ(.+)$/, 'Deadline passed $1 ago'],
  [/^أُرسل التذكير إلى (.+)$/, 'Reminder sent to $1'], [/^اعتمده (.+) · (.+)$/, 'Approved by $1 · $2'],
  [/^التوطين (.+) أقل من المطلوب (.+) · الفجوة (.+)$/, 'Saudization $1 is below the required $2 · gap $3'], [/^حماية الأجور (.+) دون الحد (.+)$/, 'Wage protection $1 is below the limit $2'],
  [/^مستحقات تأمينات (.+) ر\.س$/, 'GOSI dues $1 SAR'], [/^مهنة واحدة غير ملتزمة بالتوطين$/, '1 profession not compliant'], [/^مهنتان غير ملتزمتين$/, '2 professions not compliant'],
  [/^(\d+) (?:مهن غير ملتزمة بالتوطين|مهنةً غير ملتزمة)$/, '$1 professions not compliant'], [/^مخالفة واحدة مفتوحة$/, '1 open violation'], [/^مخالفتان مفتوحتان$/, '2 open violations'],
  [/^(\d+) (?:مخالفات مفتوحة|مخالفةً مفتوحة)$/, '$1 open violations'], [/^أقل من 98% في (.+)$/, 'Below 98% in $1'], [/^لم يُعتمد ملف (.+) بعد$/, 'The $1 file is not approved yet'],
  [/^ينتظر منذ (\d+) (?:أيام|يومًا)$/, 'waiting $1 days'], [/^ينتظر منذ يومين$/, 'waiting 2 days'], [/^ينتظر منذ يوم واحد$/, 'waiting 1 day'],
  [new RegExp('قبل (\\d+) دقيقة', 'g'), '$1 min ago'], [new RegExp('قبل (\\d+) ساعة', 'g'), '$1 h ago'],
  [new RegExp('منذ (\\d+) ' + DAYS, 'g'), '$1 days ago'], [new RegExp('بعد الموعد بـ ?(\\d+) ' + DAYS, 'g'), '$1 days late'],
  [new RegExp('باقي (\\d+) ' + DAYS, 'g'), '$1 days left'], [new RegExp('(^|[\\s(])بعد (\\d+) ' + DAYS, 'g'), '$1in $2 days'],
  [new RegExp('تنتهي خلال (\\d+) ' + DAYS, 'g'), 'expires in $1 days'], [/ تنتهي اليوم$/, ' expires today'], [/ منتهية$/, ' has expired'],
  [/ لـ(?=\S)/g, ' for '],
  [/اكتمل (\d+) من (\d+) أقسام/g, '$1 of $2 sections complete'], [/(\d+) من (\d+) موظف/g, '$1 of $2 employees'],
  [/(\d+) من (\d+) سعودي مطلوب/g, '$1 of $2 required Saudis'], 
  [/^أهلًا (.+) في منصة الامتثال$/, 'Welcome to the compliance platform, $1'], [/تنتهي (\d{4}-\d{2}-\d{2})/g, 'Expires $1'],
  [/^ملف (.+) جاهز للاعتماد النهائي$/, '$1 file is ready for final approval'], [/^ملف (.+) بانتظار اعتمادك$/, '$1 file is awaiting your endorsement'],
  [/^أُعيد ملف (.+) للتعديل$/, '$1 file was returned for changes'], [/^اعتُمد ملف (.+)$/, '$1 file approved'],
  [/^ملاحظة على ملف (.+)$/, 'Note on the $1 file'], [/^تذكير: آخر موعد لإرسال ملف (.+)$/, 'Reminder: submission deadline for $1'],
  [/^بعد 3 أيام: (.+)$/, 'In 3 days: $1'], [/^اليوم: (.+)$/, 'Today: $1'],
  [/^(\d+) (?:أخطاء مسجّلة|خطأً مسجّلًا)$/, '$1 errors logged'], [/^خطآن مسجّلان$/, '2 errors logged'], [/^خطأ واحد مسجّل$/, '1 error logged'], [/^(\d+) (?:بنود تحتاج|بندًا يحتاج) انتباهك$/, '$1 items need your attention'], [/^بندان يحتاجان انتباهك$/, '2 items need your attention'], [/^بند واحد يحتاج انتباهك$/, '1 item needs your attention'],
  [/^ملف (.+) بانتظار اعتمادك النهائي$/, '$1 file awaiting your final approval'], [/^ملف (.+) بانتظار اعتمادك كمدير للشركة$/, '$1 file awaiting your endorsement'], [/^أدخل بيانات (.+) وأرسلها$/, 'Enter and submit the $1 data'],
  [/^و(\d+) أخرى · افتح التقويم$/, '$1 more · open the calendar'], [/^(\d+) (?:إجراءات تصحيحية متأخرة|إجراءً تصحيحيًا متأخرًا)$/, '$1 overdue corrective actions'], [/^إجراءان تصحيحيان متأخران$/, '2 overdue corrective actions'], [/^إجراء تصحيحي واحد متأخر$/, '1 overdue corrective action'], [/^باقي (يوم واحد|يومين)$/, m => m.includes('واحد') ? '1 day left' : '2 days left'],
  [/^(▲|▼) ([\d.]+) نقطة$/, '$1 $2 pts'], [/^ عن (.+)$/, ' vs $1'], [/^و(\d+) ملاحظات أخرى في المصفوفة أدناه$/, '$1 more notes in the matrix below'],
  [/التغييرات عن الإصدار (\d+) المعتمد/, 'Changes from approved version $1'], [/^متأخر (\d+) (?:أيام|يومًا)$/, '$1 days overdue'], [/^متأخر يومين$/, '2 days overdue'], [/^متأخر يوم واحد$/, '1 day overdue'], [/^بعد يومين$/, 'in 2 days'], [/^بعد يوم واحد$/, 'tomorrow'], [/الإصدار (\d+)/g, 'Version $1'],
  [/\(أنت\)/g, '(you)'], [/^أرسله /, 'Submitted by '],
  [/ملتزمة (\d+) من (\d+) مهن · الفعلي مقابل المطلوب من السعوديين/, 'Compliant in $1 of $2 professions · actual vs required Saudis'], [/ملتزمة (\d+) من (\d+) مهن/g, 'Compliant in $1 of $2 professions'],
  [/^(\d+) من (\d+) شركات معتمدة تحتاج تدخلاً، وفجوة التوطين (\d+) موظفاً سعودياً\.(?: لم تُعتمد بعد (\d+) شركات\.)?$/,
    (m, a, b, g, n) => a + ' of ' + b + ' approved companies need attention; the Saudization gap is ' + g + ' Saudi employees.' + (n ? ' ' + n + ' companies are not approved yet.' : '')],
  [new RegExp('(\\d+) ' + DAYS, 'g'), '$1 days'], [new RegExp('(\\d+) شهرًا' + AR_N, 'g'), '$1 months']
];
// In English (left to right) «forward» points right, so the arrows swap.
const trPunct = s => s.replace(/،/g, ',').replace(/؟/g, '?').replace(/[«»]/g, '"').replace(/[←→]/g, a => a === '←' ? '→' : '←');
const trText = str => {
  if (language !== 'en' || !str || !/[\u0600-\u06FF«»،؟←→]/.test(str)) return str;
  const key = str.trim();
  if (Object.hasOwn(english, key)) return trPunct(str.replace(key, () => english[key]));
  let s = str;
  for (const [re, rep] of TR_PATTERNS) s = s.replace(re, rep);
  const full = s.replace(trRe, m => TRM[m]);
  if (!AR_RE.test(full)) return trPunct(full);
  // Still mostly Arabic: this is text people wrote (a note, a file name), so it is shown exactly as written.
  const part = s.replace(trRePhrase, m => TRM[m]);
  const ar = (part.match(/[\u0600-\u06FF]/g) || []).length, lat = (part.match(/[A-Za-z]/g) || []).length;
  return ar > lat ? str : trPunct(part);
};
const TR_ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
// nodes → the text the translator put there
const trSeen = new WeakMap(), trSeenAttr = new WeakMap();
function translateTree(node) {
  if (language !== 'en' || !node) return;
  if (node.nodeType === 3) {
    const p = node.parentNode;
    if (p && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
    if (p && p.closest && p.closest('[data-raw]')) return; // text people wrote (an action title…) is shown exactly as written
    if (trSeen.get(node) === node.nodeValue) return; // text this translator wrote itself
    const v = trText(node.nodeValue);
    if (v !== node.nodeValue) { node.nodeValue = v; trSeen.set(node, v); }
    return;
  }
  if (node.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(node.nodeName)) return;
  const seen = trSeenAttr.get(node) || {};
  for (const a of TR_ATTRS) if (node.hasAttribute(a) && seen[a] !== node.getAttribute(a)) { const v = trText(node.getAttribute(a)); if (v !== node.getAttribute(a)) { node.setAttribute(a, v); seen[a] = v; trSeenAttr.set(node, seen); } }
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let n = walker.nextNode();
  while (n) { if (n !== node) translateTree(n); n = walker.nextNode(); }
}
const trObserver = new MutationObserver(list => {
  if (language !== 'en') return;
  for (const m of list) {
    if (m.type === 'characterData') translateTree(m.target);
    else if (m.type === 'attributes') translateTree(m.target);
    else m.addedNodes.forEach(translateTree);
  }
});
function startTranslator() {
  trObserver.disconnect();
  if (language === 'en') { translateTree(document.body); document.title = trText(document.title); }
  trObserver.observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:TR_ATTRS});
}
const t = value => language === 'en' && typeof value === 'string' && Object.hasOwn(english, value) ? english[value] : value;
function applyLanguage() {
  document.documentElement.setAttribute('lang', language);
  document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
  document.querySelector('.app')?.setAttribute('lang', language);
  document.title = t('منصة امتثال رأس المال البشري');
  if (typeof startTranslator === 'function') queueMicrotask(startTranslator);
  document.querySelector('.brand b')?.replaceChildren(t('منصة امتثال رأس المال البشري'));
  document.querySelector('.brand small')?.replaceChildren(t('الامتثال الحكومي لشركات المجموعة'));
}
function languagePicker() {
  return h('label', {class:'f'}, 'اللغة', h('select', {onchange:e => {
    const accountOpen = document.querySelector('.account-menu')?.open;
    language = e.target.value === 'en' ? 'en' : 'ar';
    try { localStorage.setItem(languageKey, language); } catch (e) {}
    applyLanguage();
    render();
    if (accountOpen) {
      const menu = document.querySelector('.account-menu');
      if (menu) menu.open = true;
      const settings = document.querySelector('.account-menu .settings');
      if (settings) { settings.open = true; settings.querySelector('select')?.focus(); }
    }
  }}, h('option', {value:'ar', selected:language === 'ar', lang:'ar'}, 'العربية'),
      h('option', {value:'en', selected:language === 'en', lang:'en'}, 'English')));
}
const themeKey = 'hcm-color-mode';
const themeRoot = document.documentElement;
try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'light' || savedTheme === 'dark') themeRoot.setAttribute('data-theme', savedTheme);
} catch (e) {}

function darkSwitch() {
  const isDark = () => (themeRoot.getAttribute('data-theme') || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  return h('input', {type:'checkbox', role:'switch', class:'switch', checked:isDark(), 'aria-label':'الوضع الداكن', onchange:e => {
    const next = e.target.checked ? 'dark' : 'light';
    themeRoot.setAttribute('data-theme', next);
    try { localStorage.setItem(themeKey, next); } catch (err) {}
  }});
}
function setLanguage(l) {
  if (language === l) return;
  language = l;
  try { localStorage.setItem(languageKey, language); } catch (e) {}
  applyLanguage();
  render();
  const menu = document.querySelector('.account-menu'); if (menu) menu.open = true;
}
function themeButton() {
  const prefersDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches === true;
  const dark = () => (themeRoot.getAttribute('data-theme') || (prefersDark() ? 'dark' : 'light')) === 'dark';
  const button = h('button', {type:'button', class:'skin-btn theme-icon', onclick:() => {
    const next = dark() ? 'light' : 'dark';
    themeRoot.setAttribute('data-theme', next);
    try { localStorage.setItem(themeKey, next); } catch (e) {}
    label();
  }});
  function label() {
    const target = dark() ? 'الوضع الفاتح' : 'الوضع الداكن';
    const symbol = dark()
      ? 'M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M19.07 4.93l-1.42 1.42m-11.3 11.3-1.42 1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z'
      : 'M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35z';
    button.replaceChildren(svgEl('svg', {viewBox:'0 0 24 24', width:20, height:20,
      fill:'none', stroke:'currentColor', 'stroke-width':1.8, 'stroke-linecap':'round', 'aria-hidden':'true'},
      svgEl('path', {d:symbol})));
    button.setAttribute('title', t('التبديل إلى ' + target));
    button.setAttribute('aria-label', t('التبديل إلى ' + target));
  }
  label();
  return button;
}

/* ================= constants ================= */
const DEFAULT_COMPANIES = [
  {key:'holding', name:'مجموعة السلام القابضة', logo:'7fae0a00b834aa5a9877625477c61cb8'},
  {key:'contracting', name:'السلام للمقاولات والديكورات', logo:'94ba595883f3332eeda2d64c148724d1'},
  {key:'trading', name:'شركة السلام', logo:'a23dd6e6a91ed5064eca9c0cffd62a58'},
  {key:'logistics', name:'أسوة', logo:'88aefc5e8cf7311e57df8031717c2a86'},
  {key:'tech', name:'السلام للبحث والتطوير', logo:'3e796898106d4e959e7b360bf42931f9'}
];
const PLATFORMS = {
  qiwa:{name:'قوى', req:true}, mudad:{name:'مدد', req:true}, gosi:{name:'التأمينات الاجتماعية', req:true},
  muqeem:{name:'مقيم / أبشر أعمال', req:true}, chi:{name:'مجلس الضمان الصحي'}, hadaf:{name:'هدف'}, professions:{name:'توطين المهن'}, other:{name:'أخرى'}
};
const REQ_PLATFORMS = Object.keys(PLATFORMS).filter(k => PLATFORMS[k].req);
// platforms whose attachment must be matched before final approval for this file
const reqPlatformsFor = d => (d?.professions || []).length ? [...REQ_PLATFORMS, 'professions'] : REQ_PLATFORMS;
const PROF_NAMES = ['المهن الهندسية', 'وظائف هندسة الاتصالات وتقنية المعلومات', 'المهن المحاسبية', 'المهن القانونية', 'مهن التسويق', 'المهن الإدارية المساندة',
  'مهن إدارة المشاريع', 'مهن المشتريات', 'مهن المبيعات', 'مهن خدمة العملاء', 'المهن الصحية', 'مهن الصيدلة', 'مهن طب الأسنان', 'المهن الفنية الهندسية', 'مهن السياحة والضيافة'];
const PROF_FIELDS = [
  {k:'saudis_total', label:'عدد السعوديين الإجمالي', g:'stats'},
  {k:'non_saudi', label:'عدد العاملين غير السعوديين', g:'stats'},
  {k:'total_workers', label:'عدد العاملين الإجمالي', g:'stats'},
  {k:'saudis_min_wage', label:'عدد السعوديين الملتزمين بالحد الأدنى للأجور', g:'stats'},
  {k:'saudis_accredited', label:'عدد السعوديين المسجلين في هيئة الاعتماد', g:'stats'},
  {k:'required_saudis', label:'عدد السعوديين المطلوب', g:'req'},
  {k:'actual_saudis', label:'عدد السعوديين الفعلي', g:'req'}];
const profRemaining = x => x.required_saudis == null || x.actual_saudis == null ? null : Math.max(0, x.required_saudis - x.actual_saudis);
const PROF_STATUS = {compliant:'ملتزمة بالتوطين', non:'غير ملتزمة بالتوطين'};
const BANDS = ['بلاتيني','أخضر مرتفع','أخضر متوسط','أخضر منخفض','أحمر'];
const FIELDS = [
  {k:'band', label:'لون النطاق', p:'qiwa', t:'band'},
  {k:'total_employees', label:'إجمالي الموظفين', p:'qiwa', t:'int'},
  {k:'saudi_counted', label:'السعوديون المحتسبون في نطاقات', p:'qiwa', t:'int'},
  {k:'saudi_not_counted', label:'سعوديون غير محتسبين', p:'qiwa', t:'int'},
  {k:'qiwa_rate', label:'نسبة التوطين كما تظهر في قوى (%)', p:'qiwa', t:'pct'},
  {k:'required_rate', label:'نسبة التوطين المطلوبة (%)', p:'qiwa', t:'pct', admin:true},
  {k:'contracts_documented', label:'العقود الموثقة (%)', p:'qiwa', t:'pct'},
  {k:'open_violations', label:'مخالفات مفتوحة', p:'qiwa', t:'int'},
  {k:'permits_exp_30', label:'رخص عمل تنتهي خلال 30 يوماً', p:'qiwa', t:'int'},
  {k:'wps_compliance', label:'الالتزام بحماية الأجور (%)', p:'mudad', t:'pct'},
  {k:'gosi_subscribers', label:'المشتركون في التأمينات', p:'gosi', t:'int'},
  {k:'gosi_due_sar', label:'المستحقات والغرامات (ر.س)', p:'gosi', t:'sar'},
  {k:'iqama_exp_30', label:'إقامات تنتهي خلال 30 يوماً', p:'muqeem', t:'int'},
  {k:'medical_coverage', label:'تغطية التأمين الطبي (%)', p:'chi', t:'pct', opt:true},
  {k:'hadaf_support_sar', label:'دعم هدف المستحق (ر.س)', p:'hadaf', t:'sar', opt:true}
];
const CERTS = [
  ['شهادة السعودة','قوى'], ['شهادة التأمينات','التأمينات الاجتماعية'], ['شهادة الزكاة','هيئة الزكاة والضريبة'],
  ['السجل التجاري','المركز السعودي للأعمال'], ['وثيقة التأمين الطبي','مجلس الضمان الصحي'], ['رخصة البلدية','بلدي'], ['شهادة الدفاع المدني','سلامة']
];
const ROLE_T = {admin:'مسؤول المنصة', owner:'مدير رأس المال البشري', group:'قيادة المجموعة', manager:'مدير الشركة', hr:'ممثل الموارد البشرية'};
const COLORS = ['var(--c1)','var(--c2)','var(--c3)','var(--c4)','var(--c5)','var(--c6)'];

/* ================= state ================= */
const S = {
  auth:'loading', auditFailed:false, db:null, user:null, assets:null, me:null, myName:'', isOwner:false, canWrite:null,
  config:null, subs:new Map(), approved:new Map(), actions:new Map(), expiries:new Map(), audit:[], names:new Map(),
  route:{page:'home', co:null}, coTab:'overview', coPeriod:null, dashPeriod:null,
  draft:null, draftId:null, dirty:false, busy:false, confirmSample:false
};

/* ================= helpers ================= */
const h = (tag, attrs, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'value') el.value = v;
    else if (k === 'checked') el.checked = !!v;
    else el.setAttribute(k, v === true ? '' : ['title','aria-label','placeholder'].includes(k) ? t(v) : v);
  }
  for (const kid of kids.flat(9)) { if (kid == null || kid === false) continue; el.append(kid instanceof Node ? kid : String(t(kid))); }
  return el;
};
const pad = n => String(n).padStart(2, '0');
const fmtInt = v => v == null || isNaN(v) ? '—' : new Intl.NumberFormat('en').format(Math.round(v));
const fmtPct = (v, d = 1) => v == null || isNaN(v) ? '—' : (v * 100).toFixed(d).replace(/\.0+$/, '') + '%';
const fmtSar = v => v == null || isNaN(v) ? '—' : new Intl.NumberFormat('en').format(Math.round(v)) + ' ر.س';
const fmtVal = (f, v) => f.t === 'pct' ? fmtPct(v) : f.t === 'sar' ? fmtSar(v) : f.t === 'band' ? (v || '—') : fmtInt(v);
const mkFmt = (opts, cal = 'gregory') => ({format:d => new Intl.DateTimeFormat(language === 'en' ? 'en-GB-u-ca-' + cal : 'ar-SA-u-ca-' + cal + '-nu-latn', opts).format(d)});
const monthFmt = mkFmt({month:'long', year:'numeric'});
const dayFmt = mkFmt({day:'numeric', month:'long', year:'numeric'});
const dtFmt = mkFmt({day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'});
const fmtDay = iso => iso ? dayFmt.format(new Date(iso)) : '—';
const periodLabel = p => { const [y, m] = String(p || '').split('-').map(Number); return y && m >= 1 && m <= 12 ? monthFmt.format(new Date(y, m - 1, 1)) : '—'; };
const openPeriod = () => { const d = new Date(); const x = new Date(d.getFullYear(), d.getMonth() - 1, 1); return x.getFullYear() + '-' + pad(x.getMonth() + 1); };
const recentPeriods = n => { const d = new Date(); const out = []; for (let i = 1; i <= n; i++) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(x.getFullYear() + '-' + pad(x.getMonth() + 1)); } return out; };
const deadlineOf = p => { const [y, m] = p.split('-').map(Number); return new Date(y, m, cfg().deadlineDay || 5); };
const docId = (p, c) => p + '_' + c;
const periodLocked = p => leftDays(p) < 0 && !((cfg().unlocked || {})[p]);
const leftDays = p => { const d = deadlineOf(p); return Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(new Date().toDateString())) / 86400000); };
const clone = o => JSON.parse(JSON.stringify(o ?? null));
const sameDoc = (a, b) => { const norm = v => Array.isArray(v) ? v.map(norm) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, norm(v[k])])) : v; return JSON.stringify(norm(a ?? null)) === JSON.stringify(norm(b ?? null)); };
const nowIso = () => new Date().toISOString();
const cfg = () => S.config || {companies:DEFAULT_COMPANIES, access:{}, groupViewers:[], targets:{}, deadlineDay:5, wpsLimit:0.95};
const companies = () => (cfg().companies && cfg().companies.length ? cfg().companies : DEFAULT_COMPANIES);
const coByKey = k => companies().find(c => c.key === k);
const wpsLimitOf = k => { const t = cfg().targets?.[k]; return t?.wps != null ? t.wps : (cfg().wpsLimit ?? 0.95); };
const coName = k => (coByKey(k) || {}).name || k;
const coIndex = k => Math.max(0, companies().findIndex(c => c.key === k));
const daysTo = iso => Math.ceil((new Date(iso + 'T00:00:00') - new Date(new Date().toDateString())) / 86400000);
const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 3400); };
const calcRate = v => v && v.total_employees > 0 ? v.saudi_counted / v.total_employees : null;
const actualRate = v => v && v.qiwa_rate != null ? v.qiwa_rate : calcRate(v);
const gapOf = v => v && v.total_employees > 0 && v.required_rate != null ? Math.max(0, Math.ceil(v.required_rate * v.total_employees - 1e-9) - v.saudi_counted) : null;
const prevApproved = (p, c) => { let best = null; for (const a of S.approved.values()) if (a.company === c && a.period < p && (!best || a.period > best.period)) best = a; return best; };
const latestApproved = c => prevApproved('9999-12', c);
const targetOf = k => { const t = cfg().targets?.[k]; return t && t.rate != null ? t.rate : null; };
const withTarget = (values, k) => { const t = targetOf(k); return t == null ? {...(values || {})} : {...(values || {}), required_rate:t}; };
const initials = name => { const w = name.replace(/^(شركة|الشركة|مؤسسة)\s+/, '').split(/\s+/).filter(Boolean).map(x => x.replace(/^ال(?=..)/, '')); return (w[0] || '?').slice(0, 1) + (w[1] ? w[1].slice(0, 1) : ''); };
const BUILTIN_LOGOS = new Set(DEFAULT_COMPANIES.map(x => x.logo));
// a built-in company saved without a logo (older or seeded settings) still shows its own logo
const BUILTIN_BY_KEY = Object.fromEntries(DEFAULT_COMPANIES.map(x => [x.key, x.logo]));
const withLogo = co => co && !co.logo && BUILTIN_BY_KEY[co.key] ? {...co, logo:BUILTIN_BY_KEY[co.key]} : co;
const logoEl = c0 => { const co = withLogo(c0); return logoElRaw(co); };
const logoElRaw = co => co && co.logo ? (BUILTIN_LOGOS.has(co.logo)
  ? h('span', {class:'lg-pair'}, h('img', {class:'lg-l', src:'/_blob/' + co.logo, alt:'شعار ' + co.name}), h('img', {class:'lg-d', src:'/_blob/' + co.logo + '?theme=dark', alt:'', 'aria-hidden':'true'}))
  : h('img', {src:'/_blob/' + encodeURIComponent(co.logo), alt:'شعار ' + co.name})) : h('span', {class:'mono', style:'background:' + COLORS[coIndex(co?.key) % COLORS.length], 'aria-hidden':'true'}, initials(co?.name || '?'));

/* ================= permissions ================= */
const access = () => {
  const c = cfg(), a = clone(c.access || {});
  for (const co of companies()) a[co.key] = {managers:(a[co.key]?.managers || []), hr:(a[co.key]?.hr || [])};
  for (const [k, ids] of Object.entries(c.assignments || {})) if (a[k]) a[k].hr = [...new Set([...a[k].hr, ...ids])];
  return a;
};
const roleIn = k => { const a = access()[k]; if (!a) return null; if (a.managers.includes(S.me)) return 'manager'; if (a.hr.includes(S.me)) return 'hr'; return null; };
const isGroupViewer = () => (cfg().groupViewers || []).includes(S.me);
const seesAll = () => S.isOwner || isGroupViewer();
const canView = k => seesAll() || !!roleIn(k);
const canEnter = k => S.auth === 'ready' && (S.isOwner || roleIn(k) === 'hr');
const hasManagers = k => (access()[k]?.managers || []).length > 0;
const canEndorse = k => S.auth === 'ready' && S.canWrite !== false && roleIn(k) === 'manager';
const preparedBy = sub => new Set([
  sub?.submittedBy, sub?.updatedBy, ...(sub?.preparers || []),
  ...(sub?.attachments || []).map(a => a.by),
  ...(sub?.history || []).filter(e => ['حفظ مسودة', 'إرسال'].includes(e.action)).map(e => e.by)
].filter(Boolean));
const canApprove = (key, sub) => S.auth === 'ready' && S.isOwner && S.canWrite !== false && sub?.submittedBy &&
  !preparedBy(sub).has(S.me) && sub.endorsedBy !== S.me &&
  ((sub.status === 'endorsed' && sub.endorsedBy && !preparedBy(sub).has(sub.endorsedBy)) ||
    (sub.status === 'submitted' && !hasManagers(key)));
const myRoleLabel = k => S.isRealOwner ? ROLE_T.owner : S.isOwner ? ROLE_T.admin : roleIn(k) ? ROLE_T[roleIn(k)] : isGroupViewer() ? ROLE_T.group : '';
const visibleCompanies = () => companies().filter(c => canView(c.key));
const editingEntry = () => S.route.page === 'co' && S.coTab === 'monthly' && (S.dirty || !!document.activeElement?.closest?.('.me-main, .me-viewer, .cm-box'));
function myGlobalRole() {
  if (S.isRealOwner) return ROLE_T.owner;
  if (S.isOwner) return ROLE_T.admin;
  const roles = [...new Set(companies().map(c => roleIn(c.key)).filter(Boolean))];
  if (roles.length) return roles.map(r => ROLE_T[r]).join(' · ');
  return isGroupViewer() ? ROLE_T.group : 'بلا صلاحية';
}

/* ================= status ================= */
const statusOf = (p, c) => S.approved.has(docId(p, c)) ? 'approved' : (S.subs.get(docId(p, c))?.status || 'none');
const statusInfo = (st, k) => ({
  none:{t:'لم يبدأ', c:'p-mute'}, draft:{t:'مسودة', c:'p-info'},
  submitted:{t:hasManagers(k) ? 'بانتظار مدير الشركة' : 'بانتظار الاعتماد النهائي', c:'p-warn'},
  endorsed:{t:'بانتظار الاعتماد النهائي', c:'p-warn'}, returned:{t:'معاد للتعديل', c:'p-bad'}, approved:{t:'معتمد', c:'p-ok'}
}[st] || {t:'لم يبدأ', c:'p-mute'});
const pill = (st, k) => { const i = statusInfo(st, k); return h('span', {class:'pill ' + i.c}, i.t); };
const steps = (st, k) => {
  const seq = [['الإدخال والإرسال', ['submitted', 'endorsed', 'approved']], ...(hasManagers(k) ? [['اعتماد مدير الشركة', ['endorsed', 'approved']]] : []), ['الاعتماد النهائي', ['approved']]];
  const nowIdx = st === 'none' || st === 'draft' || st === 'returned' ? 0 : st === 'submitted' ? 1 : st === 'endorsed' ? (hasManagers(k) ? 2 : 1) : -1;
  return h('ol', {class:'stepper', 'aria-label':'مراحل الاعتماد'}, seq.map(([t, done], i) => {
    const cls = done.includes(st) ? 'done' : i === nowIdx ? (st === 'returned' ? 'back' : 'now') : '';
    return h('li', {class:cls || null}, h('span', {class:'b'}, cls === 'done' ? '✓' : String(i + 1)), h('span', {}, t));
  }));
};
function ring(act, req, size = 96) {
  const r = size / 2 - 8, C = 2 * Math.PI * r, cx = size / 2;
  const svg = svgEl('svg', {viewBox:`0 0 ${size} ${size}`, width:size, height:size, class:'ring', role:'img', 'aria-label':'التوطين ' + fmtPct(act) + ' والمطلوب ' + fmtPct(req)});
  svg.append(svgEl('circle', {cx, cy:cx, r, fill:'none', stroke:'var(--soft)', 'stroke-width':9}));
  if (act != null) {
    const ok = req == null || act >= req;
    svg.append(svgEl('circle', {cx, cy:cx, r, fill:'none', stroke:ok ? 'var(--purple)' : 'var(--bad)', 'stroke-width':9, 'stroke-linecap':'round', 'stroke-dasharray':`${Math.max(0.001, Math.min(1, act)) * C} ${C}`, transform:`rotate(-90 ${cx} ${cx})`}));
  }
  if (req != null) {
    const a = -Math.PI / 2 + Math.min(1, req) * 2 * Math.PI;
    svg.append(svgEl('line', {x1:cx + (r - 8) * Math.cos(a), y1:cx + (r - 8) * Math.sin(a), x2:cx + (r + 8) * Math.cos(a), y2:cx + (r + 8) * Math.sin(a), stroke:'var(--gold)', 'stroke-width':3.5, 'stroke-linecap':'round'}));
  }
  svg.append(svgEl('text', {x:cx, y:cx - (req != null ? 4 : 0), 'text-anchor':'middle', 'dominant-baseline':'middle', 'font-size':Math.round(size * 0.19), 'font-weight':700, fill:'var(--ink)', direction:'ltr', 'font-family':'Almarai, sans-serif'}, act == null ? '—' : (act * 100).toFixed(1) + '%'));
  if (req != null) svg.append(svgEl('text', {x:cx, y:cx + size * 0.16, 'text-anchor':'middle', 'dominant-baseline':'middle', 'font-size':Math.round(size * 0.11), fill:'var(--muted)', direction:'rtl', 'font-family':'Almarai, sans-serif'}, 'من ' + (req * 100).toFixed(0) + '%'));
  return svg;
}

/* ================= names ================= */
let namesPending = false;
const nameOf = id => !id ? '—' : id === S.me ? (S.myName ? S.myName + ' (أنت)' : 'أنت') : (S.names.get(id) || 'مستخدم');
async function resolveNames(ids) {
  if (!S.user) return;
  const need = [...new Set(ids.filter(id => id && id !== S.me && !S.names.has(id)))];
  if (!need.length || namesPending) return;
  namesPending = true;
  try { const ps = await S.user.profiles(need); for (const id of need) S.names.set(id, (ps && ps[id] && ps[id].name) || 'مستخدم'); }
  catch (e) { for (const id of need) S.names.set(id, 'مستخدم'); }
  namesPending = false;
  if (!editingEntry()) render();
}

/* ================= writes & audit ================= */
let chain = Promise.resolve();
const tabId = (() => { try { return crypto.randomUUID(); } catch (e) { return String(Math.random()).slice(2); } })();
async function runAtomic(lockId, execute) {
  if (typeof S.db.runTransaction === 'function') return S.db.runTransaction(execute);
  const lock = S.db.doc('locks/' + lockId);
  const lease = await lock.acquire({holder:(S.me || 'user') + ':' + tabId, ttlMs:20000});
  if (!lease.acquired) throw new Error('Busy');
  const writes = [];
  await execute({
    get:ref => ref.get(),
    set:(ref, data) => writes.push(() => ref.set(data)),
    update:(ref, data) => writes.push(() => ref.update(data)),
    delete:ref => writes.push(() => ref.delete())
  });
  for (const write of writes) await write();
}
const queue = fn => (chain = chain.then(fn, fn));
function logEvent(action, company, period, detail) {
  if (!S.db) return;
  queue(() => S.db.collection('audit').add(clone({at:nowIso(), by:S.me, action, company:company || null, period:period || null, detail:detail || null}))).catch(() => {
    S.auditFailed = true;
    toast('تعذّر تسجيل إجراء في سجل التدقيق');
    render();
  });
}
async function saveConfig(next, msg, auditAction) {
  if (!S.isRealOwner) next.admins = clone(cfg().admins || []);
  if (S.auth !== 'ready' || !S.isOwner || S.canWrite !== true) { toast('تعديل الإعدادات يتطلب صلاحية تحرير'); return; }
  delete next.assignments;
  try { await queue(() => S.db.doc('config/app').set(clone(next))); toast(msg || 'حُفظ الإعداد'); if (auditAction) logEvent(auditAction[0], auditAction[1], null, auditAction[2]); }
  catch (e) { toast('تعذّر حفظ الإعداد، حاول مرة أخرى'); }
}
async function saveSub(period, company, status, extra = {}) {
  const id = docId(period, company), prev = S.subs.get(id) || {};
  if (!canEnter(company) || S.canWrite === false ||
      !['none', 'draft', 'returned'].includes(statusOf(period, company))) throw new Error('Invalid edit');
  const history = (prev.history || []).slice(-40);
  if (extra.action) history.push({at:nowIso(), by:S.me, action:extra.action});
  const resubmit = status === 'submitted';
  const body = clone({
    period, company, status,
    values:S.draft.values, certificates:S.draft.certificates, professions:S.draft.professions || [], noProfessions:!!S.draft.noProfessions, attachments:S.draft.attachments,
    updatedAt:nowIso(), updatedBy:S.me, preparers:[...new Set([...preparedBy(prev), S.me])],
    late:resubmit ? leftDays(period) < 0 : (prev.late || false),
    submittedAt:resubmit ? nowIso() : (prev.submittedAt || null), submittedBy:resubmit ? S.me : (prev.submittedBy || null),
    endorsedAt:resubmit ? null : (prev.endorsedAt || null), endorsedBy:resubmit ? null : (prev.endorsedBy || null), endorseNote:resubmit ? null : (prev.endorseNote || null),
    reviewNote:prev.reviewNote || null, reviewedBy:prev.reviewedBy || null, reviewedAt:prev.reviewedAt || null,
    lastApprovedVersion:prev.lastApprovedVersion || 0, history, comments:prev.comments || []
  });
  await queue(async () => {
    if (!canEnter(company) || S.canWrite !== true) throw new Error('Access denied');
    const ref = S.db.doc('subs/' + id);
    await runAtomic(id, async tx => {
      const current = await tx.get(ref);
      const approved = await tx.get(S.db.doc('approved/' + id));
      if (!canEnter(company) || S.canWrite !== true || approved.exists ||
          !sameDoc(current.exists ? current.data() : {}, prev))
        throw new Error('File changed');
      tx.set(ref, body);
    });
  });
  S.subs.set(id, body); // the live snapshot confirms this shortly
  S.dirty = false;
}

/* ================= checks ================= */
function runChecks(d, period, company) {
  const v = d.values || {}, out = [];
  const add = (lvl, msg, sec, fk, kind) => out.push([lvl, msg, sec, fk, kind]); // fk: field key · kind: missing | invalid | attach
  for (const f of FIELDS) if (!f.opt && (v[f.k] == null || v[f.k] === '')) add('e', f.admin ? 'لم يحدّد مدير رأس المال البشري نسبة التوطين المطلوبة لهذه الشركة بعد' : 'حقل ناقص: ' + f.label, f.p, f.k, 'missing');
  for (const f of FIELDS) {
    const x = v[f.k];
    if (x == null || x === '' || f.t === 'band') continue;
    if (typeof x !== 'number' || !isFinite(x)) add('e', f.label + ': قيمة غير صالحة', f.p, f.k, 'invalid');
    else if (f.t === 'pct' && (x < 0 || x > 1)) add('e', f.label + ': النسبة يجب أن تكون بين 0 و100', f.p, f.k, 'invalid');
    else if (f.t === 'int' && (x < 0 || !Number.isInteger(x))) add('e', f.label + ': يجب أن يكون رقماً صحيحاً غير سالب', f.p, f.k, 'invalid');
    else if (f.t === 'sar' && x < 0) add('e', f.label + ': المبلغ لا يكون سالباً', f.p, f.k, 'invalid');
  }
  if (v.qiwa_rate != null && calcRate(v) != null && Math.abs(v.qiwa_rate - calcRate(v)) > 0.02)
    add('w', 'نسبة قوى المُدخلة (' + fmtPct(v.qiwa_rate) + ') تختلف عن الحساب التقريبي من الأعداد (' + fmtPct(calcRate(v)) + '). تأكد من الرقم في قوى', 'qiwa');
  if (v.total_employees != null && v.saudi_counted != null && v.saudi_not_counted != null && v.saudi_counted + v.saudi_not_counted > v.total_employees)
    add('e', 'مجموع السعوديين المحتسبين وغير المحتسبين أكبر من إجمالي الموظفين', 'qiwa');
  for (const pk of REQ_PLATFORMS) if (!(d.attachments || []).some(a => a.platform === pk)) add('e', 'لا يوجد مرفق من ' + PLATFORMS[pk].name, pk, null, 'attach');
  if (v.gosi_subscribers != null && v.total_employees != null && v.gosi_subscribers !== v.total_employees)
    add('w', 'المشتركون في التأمينات (' + fmtInt(v.gosi_subscribers) + ') لا يطابقون إجمالي الموظفين في قوى (' + fmtInt(v.total_employees) + ')', 'gosi');
  const ar = actualRate(v);
  if (ar != null && v.required_rate != null && v.band) {
    if (ar < v.required_rate && v.band !== 'أحمر') add('w', 'التوطين الفعلي ' + fmtPct(ar) + ' أقل من المطلوب، لكن النطاق المُدخل «' + v.band + '»', 'qiwa');
    if (ar >= v.required_rate && v.band === 'أحمر') add('w', 'التوطين الفعلي يحقق المطلوب، لكن النطاق المُدخل «أحمر»', 'qiwa');
  }
  if (v.wps_compliance != null && v.wps_compliance < wpsLimitOf(company)) add('w', 'الالتزام بحماية الأجور ' + fmtPct(v.wps_compliance) + ' أقل من الحد ' + fmtPct(wpsLimitOf(company), 0), 'mudad');
  const prev = prevApproved(period, company);
  if (prev) for (const k of ['total_employees', 'saudi_counted', 'gosi_subscribers']) {
    const a = prev.values?.[k], b = v[k], f = FIELDS.find(x => x.k === k);
    if (a > 0 && b != null && Math.abs(b - a) / a > 0.15) add('w', f.label + ' تغيّر ' + fmtPct((b - a) / a, 0) + ' عن ' + periodLabel(prev.period), f.p);
  }
  const profs = d.professions || [], seen = new Set();
  for (const [i, x] of profs.entries()) {
    const nm = (x.name || '').trim(), tag = nm || ('المهنة ' + (i + 1));
    if (!nm) add('e', 'اكتب اسم المجموعة المهنية للمهنة ' + (i + 1), 'professions');
    else if (seen.has(nm)) add('e', '«' + nm + '» مكررة', 'professions');
    seen.add(nm);
    if (x.rate == null || !(x.rate >= 0 && x.rate <= 1)) add('e', tag + ': نسبة التوطين المطلوبة بين 0 و100', 'professions');
    if (!PROF_STATUS[x.status]) add('e', tag + ': اختر حالة الالتزام كما في قوى', 'professions');
    for (const f of PROF_FIELDS) if (x[f.k] != null && !(Number.isInteger(x[f.k]) && x[f.k] >= 0)) add('e', tag + ': ' + f.label + ' يجب أن يكون رقمًا صحيحًا غير سالب', 'professions');
    if (x.required_saudis == null || x.actual_saudis == null) add('e', tag + ': أدخل عدد السعوديين المطلوب والفعلي من تفاصيل المهنة', 'professions');
    if (x.saudis_total != null && x.non_saudi != null && x.total_workers != null && x.saudis_total + x.non_saudi !== x.total_workers)
      add('w', tag + ': السعوديون وغير السعوديين لا يساوون إجمالي العاملين', 'professions');
    const rem = profRemaining(x);
    if (x.status === 'compliant' && rem > 0) add('w', tag + ': الحالة «ملتزمة» لكن المتبقي ' + fmtInt(rem) + ' سعودي', 'professions');
    if (x.status === 'non') add('w', tag + ': غير ملتزمة بالتوطين' + (rem ? ' · المتبقي ' + fmtInt(rem) + ' سعودي' : ''), 'professions');
  }
  if (profs.length && !(d.attachments || []).some(a => a.platform === 'professions')) add('e', 'لا يوجد مرفق لتوطين المهن (صور تفاصيل المهن من قوى)', 'professions');
  if (!profs.length && !d.noProfessions) add('w', 'أضف المهن الموطّنة، أو أكّد أنه لا توجد مهن موطّنة تؤثر على الشركة', 'professions');
  for (const c of d.certificates || []) {
    if (!c.expiry_date) add('e', c.certificate + ': أدخل تاريخ الانتهاء', 'certs');
    else if (daysTo(c.expiry_date) <= 30) add('w', c.certificate + (daysTo(c.expiry_date) < 0 ? ' منتهية' : ' تنتهي خلال ' + fmtInt(daysTo(c.expiry_date)) + ' يوماً'), 'certs');
  }
  if (!out.length) out.push(['o', 'لا توجد ملاحظات', null]);
  return out;
}

// Give each cell its column name so tables can turn into cards on narrow screens.
function cardTable(wrap) {
  const t = wrap.querySelector('table'); if (!t) return wrap;
  const heads = [...t.querySelectorAll('thead th')].map(th => th.textContent.trim());
  for (const tr of t.querySelectorAll('tbody tr')) [...tr.children].forEach((td, i) => { if (heads[i]) td.setAttribute('data-label', heads[i]); });
  wrap.classList.add('tbl-cards');
  return wrap;
}
const skeleton = (rows = 3) => h('div', {class:'skel', 'aria-busy':'true', 'aria-label':'جارٍ التحميل'}, Array.from({length:rows}, (_, i) => h('span', {style:'width:' + [92, 76, 84, 60][i % 4] + '%'})));
const emptyState = (ic, title, text, action) => h('div', {class:'card empty'}, h('span', {class:'empty-ic', 'aria-hidden':'true'}, icon(ic, 30)), h('h3', {}, title), text ? h('p', {}, text) : null, action || null);
function crumbs(trail, current) {
  const back = trail[trail.length - 1];
  return h('nav', {class:'crumbs', 'aria-label':'مسار التنقل'},
    h('a', {class:'crumb-back', href:back[1], 'aria-label':'رجوع إلى ' + back[0], title:'رجوع إلى ' + back[0]}, icon('back', 18)),
    h('ol', {}, trail.map(([t2, href]) => h('li', {}, h('a', {href}, t2))), h('li', {'aria-current':'page'}, current)));
}
function companySwitcher(key) {
  const co = coByKey(key), list = visibleCompanies();
  if (list.length < 2) return h('span', {class:'crumb-cur'}, co.name);
  const box = h('details', {class:'co-switch', onkeydown:e => { if (e.key === 'Escape') box.open = false; }},
    h('summary', {'aria-label':'التبديل إلى شركة أخرى'}, h('span', {}, co.name), icon('down', 16)),
    h('div', {class:'co-switch-menu', role:'menu'}, list.map(c => h('a', {role:'menuitem', href:'#co-' + c.key, 'aria-current':c.key === key ? 'true' : null, onclick:() => { box.open = false; }},
      h('span', {class:'pc-logo'}, logoEl(c)), h('span', {}, c.name), c.key === key ? h('small', {}, 'الحالية') : h('small', {}, statusInfo(statusOf(openPeriod(), c.key), c.key).t)))));
  return box;
}
const checksList = items => h('ul', {class:'checks'}, items.map(([t, m]) => h('li', {class:t}, m)));

/* ================= files ================= */
let xlsxLoading = null;
const loadXlsx = () => xlsxLoading || (xlsxLoading = new Promise((res, rej) => {
  if (window.XLSX) return res(window.XLSX);
  const s = document.createElement('script');
  s.src = '/vendor/xlsx.full.min.js';
  s.onload = () => res(window.XLSX); s.onerror = () => { xlsxLoading = null; rej(new Error('xlsx')); };
  document.head.append(s);
}));
const IMG = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
// Pieces stay well under 128 KB per request: hosting firewalls (ModSecurity on cPanel and similar) often
// refuse or stall bigger request bodies. Several pieces go up at once to keep the total time short.
const CHUNK = 60000, MAX_FILE = 10 * 1024 * 1024, PARALLEL = 4, PIECE_TIMEOUT = 45000;
const b64FromBuf = buf => { const bytes = new Uint8Array(buf); let out = ''; for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(out); };
async function compressImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const sc = Math.min(1, 1800 / Math.max(img.width, img.height));
    const cv = document.createElement('canvas'); cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
    const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
    return await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.85));
  } finally { URL.revokeObjectURL(url); }
}
// Runs task(i) for i = 0..n-1, at most `limit` at a time; stops at the first failure.
async function runPool(n, limit, task) {
  let next = 0, failed = null;
  const worker = async () => { while (!failed && next < n) { const i = next++; try { await task(i); } catch (e) { failed = failed || e; } } };
  await Promise.all(Array.from({length:Math.min(limit, n)}, worker));
  if (failed) throw failed;
}
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => { const e = new Error('timeout'); e.code = 'timeout'; rej(e); }, ms))]);
const sleepMs = ms => new Promise(r => setTimeout(r, ms));
// onProgress(done, total) is called after each piece.
async function storeBlob(blob, onProgress) {
  if (blob.size > MAX_FILE) { const e = new Error('too_large'); e.code = 'too_large'; throw e; }
  const fid = crypto.randomUUID();
  const b64 = b64FromBuf(await blob.arrayBuffer());
  const n = Math.max(1, Math.ceil(b64.length / CHUNK));
  let done = 0;
  await runPool(n, PARALLEL, async i => {
    const piece = {d:b64.slice(i * CHUNK, (i + 1) * CHUNK), i, n, by:S.me};
    for (let attempt = 1; ; attempt++) {
      try { await withTimeout(S.db.doc('filechunks/' + fid + '_' + i).set(piece), PIECE_TIMEOUT); break; }
      catch (e) {
        if (/immutable/.test(e.message || '')) break; // an earlier try that timed out did arrive
        if (attempt >= 3 || e.message === 'unauthenticated' || (e.status && e.status !== 408 && e.status < 500 && e.status !== 429)) throw e;
        await sleepMs(1500 * attempt);
      }
    }
    done++; if (onProgress) onProgress(done, n);
  });
  return {fid, chunks:n, size:blob.size};
}
const fileCache = new Map();
// the type an attachment is opened as comes from its kind (never what the record claims), so it can never open as a web page
const safeType = a => a.kind === 'pdf' ? 'application/pdf' : a.kind === 'image' ? (/^image\/(jpeg|png|webp|gif)$/.test(a.contentType || '') ? a.contentType : 'image/jpeg')
  : (a.kind === 'csv' || a.kind === 'excel') ? 'text/csv' : 'application/octet-stream';
const isPdfBlob = async blob => String.fromCharCode(...new Uint8Array(await blob.slice(0, 5).arrayBuffer())) === '%PDF-';
async function fileBlob(a) {
  if (a.id) return (await fetch('/_blob/' + encodeURIComponent(a.id))).blob();
  if (fileCache.has(a.fid)) return fileCache.get(a.fid);
  const parts = new Array(a.chunks);
  await runPool(a.chunks, PARALLEL, async i => { const snap = await S.db.doc('filechunks/' + a.fid + '_' + i).get(); if (!snap.exists) throw new Error('missing'); parts[i] = snap.data().d; });
  const bin = atob(parts.join('')), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const blob = new Blob([u], {type:safeType(a)});
  fileCache.set(a.fid, blob);
  return blob;
}
const fileName = a => { const ext = a.kind === 'pdf' ? '.pdf' : a.kind === 'image' ? '.jpg' : '.csv'; const base = a.name.replace(/\.(xlsx|xls|csv|pdf|png|jpe?g|webp|gif)(?=\s|$)/ig, '').replace(/[\\/:*?"<>|·]+/g, ' ').replace(/\s+/g, ' ').trim() || 'file'; return base + ext; };
async function openFile(a) {
  try {
    const blob = await fileBlob(a);
    if (a.kind === 'image') {
      const url = URL.createObjectURL(blob);
      const close = () => { box.remove(); URL.revokeObjectURL(url); };
      const box = h('div', {class:'lightbox', role:'dialog', 'aria-label':a.name, onclick:close}, h('img', {src:url, alt:a.name}), h('button', {type:'button', class:'lb-close', onclick:close}, 'إغلاق'));
      document.body.append(box);
      return;
    }
    const dl = await use('downloads');
    if (dl) await dl.save({filename:fileName(a), data:blob});
    else { const url = URL.createObjectURL(blob); const link = h('a', {href:url, download:fileName(a), target:'_blank'}); document.body.append(link); link.click(); link.remove(); }
  } catch (e) { if (!e || e.code !== 'declined') toast('تعذّر فتح الملف'); }
}
async function uploadFiles(fileList, platform, period, company) {
  if (!S.db) { toast('تعذّر الاتصال بالبيانات'); return; }
  S.busy = true; S.upMsg = 'جارٍ الرفع…'; render();
  // progress is written straight into the drop zone's label, so the page is not redrawn for every piece
  const say = t => { S.upMsg = t; const b = document.querySelector('.me-drop.busy b'); if (b) b.textContent = t; };
  const added = [];
  try {
    for (const [k, file] of fileList.entries()) {
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const base = {platform, by:S.me, at:nowIso(), privacyAck:true};
      const label = fileList.length > 1 ? ' (' + (k + 1) + ' من ' + fileList.length + ')' : '';
      const prog = (d, n) => say('جارٍ رفع ' + file.name + label + '… ' + Math.round(d / n * 100) + '%');
      say('جارٍ تجهيز ' + file.name + label + '…');
      try {
        if (ext === 'xlsx' || ext === 'xls') {
          const X = await loadXlsx();
          const wb = X.read(await file.arrayBuffer(), {type:'array'});
          for (const sn of wb.SheetNames) {
            const csv = X.utils.sheet_to_csv(wb.Sheets[sn]);
            if (!csv.replace(/[,\s]/g, '')) continue;
            const r = await storeBlob(new Blob(['﻿' + csv], {type:'text/csv'}), prog);
            added.push({...base, ...r, name:file.name + ' · ' + sn, kind:'excel', contentType:'text/csv'});
          }
        } else if (ext === 'csv') {
          const r = await storeBlob(file, prog);
          added.push({...base, ...r, name:file.name, kind:'csv', contentType:'text/csv'});
        } else if (ext === 'pdf' || IMG.includes(file.type)) {
          const isPdf = ext === 'pdf';
          const r = await storeBlob(isPdf ? file : (await compressImage(file)) || file, prog);
          added.push({...base, ...r, name:file.name, kind:isPdf ? 'pdf' : 'image', contentType:isPdf ? 'application/pdf' : 'image/jpeg'});
        } else toast('نوع غير مدعوم: ' + file.name + ' (المسموح: صور، PDF، إكسل، CSV)');
      } catch (e) {
        const code = e && e.code, st = e && e.status;
        console.error('[upload]', file.name, e);
        toast(code === 'too_large' ? 'الملف أكبر من 10 ميجابايت: ' + file.name
          : code === 'quota_or_state' ? 'امتلأت مساحة التخزين'
          : code === 'timeout' ? 'انقطع الاتصال أثناء رفع ' + file.name + '، تحقق من الإنترنت وحاول مرة أخرى'
          : st === 403 || st === 413 ? 'رفض الخادم رفع ' + file.name + ' (رمز ' + st + ')، حاول مرة أخرى أو تواصل مع مسؤول المنصة'
          : 'تعذّر رفع ' + file.name + '، حاول مرة أخرى');
      }
    }
    if (added.length) {
      say('جارٍ حفظ المسودة…');
      S.draft.attachments = [...(S.draft.attachments || []), ...added];
      const st = S.subs.get(docId(period, company))?.status;
      try { await saveSub(period, company, st === 'returned' ? 'returned' : 'draft'); toast('تم رفع ' + added.length + ' ملف وحفظ المسودة'); }
      catch (e) { toast('رُفعت الملفات لكن تعذّر حفظ المسودة، اضغط «حفظ مسودة»'); S.dirty = true; }
    }
  } catch (e) {
    console.error('[upload]', e);
    toast('تعذّر إكمال الرفع، حاول مرة أخرى');
  } finally {
    // whatever happens, the page never stays stuck on «جارٍ الرفع…»
    S.busy = false; S.upMsg = null; render();
  }
}
function parseCsv(text) {
  const rows = []; let row = [], cur = '', q = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; if (rows.length > 40) break; }
    else cur += ch;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
function fileCard(a, opts = {}) {
  const thumb = h('div', {class:'thumb', onclick:opts.onView ? () => opts.onView(a) : null, style:opts.onView ? 'cursor:zoom-in' : null}, a.kind === 'image' ? '…' : a.kind === 'pdf' ? 'PDF' : a.kind === 'excel' ? 'EXCEL' : 'CSV');
  if (a.kind === 'image') fileBlob(a).then(blob => { thumb.replaceChildren(h('img', {src:URL.createObjectURL(blob), alt:a.name})); }).catch(() => { thumb.textContent = 'IMG'; });
  const prev = h('div');
  const card = h('div', {class:'file'}, thumb, h('div', {class:'nm', 'data-raw':'1'}, a.name), h('span', {class:'pill p-mute plain'}, PLATFORMS[a.platform]?.name || 'أخرى'),
    h('div', {class:'row'},
      opts.onView ? h('button', {class:'link', type:'button', onclick:() => opts.onView(a)}, 'عرض بجانب الأرقام') : h('button', {class:'link', type:'button', onclick:() => openFile(a)}, a.kind === 'image' ? 'عرض' : 'تنزيل'),
      opts.onView ? h('button', {class:'link', type:'button', onclick:() => openFile(a)}, 'تنزيل') : null,
      (a.kind === 'csv' || a.kind === 'excel') ? h('button', {class:'link', type:'button', onclick:async () => {
        if (prev.childNodes.length) { prev.replaceChildren(); return; }
        try { const rows = parseCsv(await (await fileBlob(a)).text()).slice(0, 25);
          prev.replaceChildren(h('div', {class:'preview'}, h('table', {}, h('tbody', {}, rows.map(r => h('tr', {}, r.slice(0, 12).map(c => h('td', {}, c))))))));
        } catch (e) { prev.replaceChildren(h('p', {class:'small muted'}, 'تعذّرت المعاينة، نزّل الملف')); }
      }}, 'معاينة') : null,
      opts.onRemove ? h('button', {class:'link', type:'button', onclick:opts.onRemove}, 'إزالة') : null));
  return h('div', {style:'display:contents'}, card, prev);
}

/* ================= charts ================= */
const svgEl = (tag, attrs, ...kids) => { const el = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v); for (const kid of kids) el.append(kid); return el; };
function tipFor(box) { let t = box.querySelector('.tip'); if (!t) { t = h('div', {class:'tip', hidden:true}); box.append(t); } return t; }
function showTip(box, t, lines, x, y) { t.replaceChildren(...lines.map((l, i) => h('div', {style:i ? '' : 'color:var(--muted)'}, l))); t.hidden = false; const W = box.clientWidth; t.style.left = Math.max(0, Math.min(W - t.offsetWidth, x - t.offsetWidth / 2)) + 'px'; t.style.top = Math.max(0, y - t.offsetHeight - 8) + 'px'; }
function drawBars(box, data) {
  box.replaceChildren();
  if (!data.length) return;
  const W = Math.max(300, box.clientWidth), H = 240, mT = 22, mB = 30, mY = 40;
  const max = Math.max(0.1, ...data.map(d => Math.max(d.act, d.req || 0))) * 1.15;
  const y = v => H - mB - (v / max) * (H - mT - mB);
  const svg = svgEl('svg', {viewBox:`0 0 ${W} ${H}`, role:'img', 'aria-label':'التوطين الفعلي مقابل المطلوب'});
  const step = max > 0.4 ? 0.1 : 0.05;
  for (let t = 0; t <= max; t += step) {
    svg.append(svgEl('line', {x1:8, x2:W - mY, y1:y(t), y2:y(t), stroke:'var(--line)'}));
    svg.append(svgEl('text', {x:W - mY + 6, y:y(t) + 4, 'font-size':11, fill:'var(--muted)', 'text-anchor':'start', direction:'ltr'}, Math.round(t * 100) + '%'));
  }
  const bandW = (W - mY - 8) / data.length, bw = Math.min(34, bandW * 0.5);
  data.forEach((d, i) => {
    const cx = W - mY - bandW * (i + 0.5), low = d.req != null && d.act < d.req;
    svg.append(svgEl('rect', {x:cx - bw / 2, y:y(d.act), width:bw, height:y(0) - y(d.act), rx:4, fill:low ? 'var(--bad)' : 'var(--accent)', 'fill-opacity':low ? 1 : 0.7}));
    if (d.req != null) svg.append(svgEl('line', {x1:cx - bw / 2 - 6, x2:cx + bw / 2 + 6, y1:y(d.req), y2:y(d.req), stroke:'var(--ink)', 'stroke-width':2, 'stroke-dasharray':'4 3'}));
    svg.append(svgEl('text', {x:cx, y:y(Math.max(d.act, d.req || 0)) - 7, 'text-anchor':'middle', 'font-size':11, fill:'var(--ink)', direction:'ltr'}, (d.act * 100).toFixed(1) + '%'));
    svg.append(svgEl('text', {x:cx, y:H - 10, 'text-anchor':'middle', 'font-size':11, fill:'var(--muted)'}, d.n));
    const hit = svgEl('rect', {x:cx - bandW / 2, y:0, width:bandW, height:H, fill:'transparent'});
    hit.addEventListener('mousemove', () => { const s = box.clientWidth / W; showTip(box, tipFor(box), [d.full, 'الفعلي ' + fmtPct(d.act), 'المطلوب ' + fmtPct(d.req)], cx * s, y(Math.max(d.act, d.req || 0)) * s); });
    hit.addEventListener('mouseleave', () => { tipFor(box).hidden = true; });
    svg.append(hit);
  });
  svg.append(svgEl('line', {x1:8, x2:W - mY, y1:y(0), y2:y(0), stroke:'var(--muted)'}));
  box.prepend(svg);
}
function drawLines(box, periods, series) {
  box.replaceChildren();
  series = series.filter(s => s.pts.length);
  if (!series.length || !periods.length) { box.append(h('p', {class:'muted small'}, 'لا توجد فترات معتمدة بعد.')); return; }
  const rtl = document.documentElement.dir === 'rtl';
  const W = Math.max(300, box.clientWidth), H = 240, mT = 14, mB = 30, mL = rtl ? 16 : 44, mR = rtl ? 44 : 16;
  const max = Math.max(0.1, ...series.flatMap(s => s.pts.map(p => p.v))) * 1.12;
  const x = p => { if (periods.length < 2) return (mL + W - mR) / 2; const f = periods.indexOf(p) / (periods.length - 1); return rtl ? W - mR - f * (W - mL - mR) : mL + f * (W - mL - mR); };
  const y = v => H - mB - (v / max) * (H - mT - mB);
  const svg = svgEl('svg', {viewBox:`0 0 ${W} ${H}`, role:'img', 'aria-label':'اتجاه نسبة التوطين'});
  const step = max > 0.4 ? 0.1 : 0.05;
  for (let t = 0; t <= max; t += step) {
    svg.append(svgEl('line', {x1:mL, x2:W - mR, y1:y(t), y2:y(t), stroke:'var(--line)'}));
    svg.append(svgEl('text', {x:rtl ? W - mR + 6 : mL - 6, y:y(t) + 4, 'font-size':11, fill:'var(--muted)', 'text-anchor':rtl ? 'start' : 'end', direction:'ltr'}, Math.round(t * 100) + '%'));
  }
  const every = W < 420 ? Math.ceil(periods.length / 3) : 1;
  periods.forEach((p, i) => { if ((periods.length - 1 - i) % every === 0) svg.append(svgEl('text', {x:x(p), y:H - 10, 'text-anchor':'middle', 'font-size':11, fill:'var(--muted)', direction:'ltr'}, p.slice(5) + '/' + p.slice(2, 4))); });
  for (const s of series) {
    svg.append(svgEl('path', {d:s.pts.map((pt, i) => (i ? 'L' : 'M') + x(pt.p) + ' ' + y(pt.v)).join(' '), fill:'none', stroke:s.color, 'stroke-width':2, 'stroke-linecap':'round', 'stroke-linejoin':'round', 'stroke-dasharray':s.dashed ? '5 4' : 'none'}));
    if (!s.dashed) { const last = s.pts[s.pts.length - 1]; svg.append(svgEl('circle', {cx:x(last.p), cy:y(last.v), r:3.5, fill:s.color})); }
  }
  const rule = svgEl('line', {y1:mT, y2:H - mB, stroke:'var(--muted)', visibility:'hidden'});
  svg.append(rule);
  const hit = svgEl('rect', {x:mL, y:0, width:W - mL - mR, height:H, fill:'transparent'});
  hit.addEventListener('mousemove', ev => {
    const r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) * W / r.width;
    let best = periods[0]; for (const p of periods) if (Math.abs(x(p) - px) < Math.abs(x(best) - px)) best = p;
    rule.setAttribute('x1', x(best)); rule.setAttribute('x2', x(best)); rule.setAttribute('visibility', 'visible');
    showTip(box, tipFor(box), [periodLabel(best), ...series.map(s => { const pt = s.pts.find(q => q.p === best); return s.name + ': ' + (pt ? fmtPct(pt.v) : '—'); })], x(best) * box.clientWidth / W, 110);
  });
  hit.addEventListener('mouseleave', () => { tipFor(box).hidden = true; rule.setAttribute('visibility', 'hidden'); });
  svg.append(hit);
  box.prepend(svg);
}
const approvedPeriods = () => [...new Set([...S.approved.values()].map(a => a.period))].sort();

/* ================= header ================= */
const ICONS = {menu:'M4 6h16M4 12h16M4 18h16', edit:'M4 20h4L18.5 9.5a2.1 2.1 0 0 0-4-4L4 16zM13.5 6.5l4 4', mail:'M3 5h18v14H3zM3 6l9 7 9-7', cloud:'M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 8.5zM9 13l2 2 4-4', trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3', check:'M20 6 9 17l-5-5', chevR:'M10 7l5 5-5 5', cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', x:'M6 6l12 12M18 6 6 18', shield:'M12 3l8 3v6c0 5-3.4 8.3-8 9-4.6-.7-8-4-8-9V6zM9 12l2 2 4-4', compass:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z', download:'M12 4v11M7 10l5 5 5-5M5 20h14', logout:'M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M9 8l-4 4 4 4M5 12h11', moon:'M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35z', globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z', 
  home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  group:'M4 20V11M10 20V5M16 20v-8M21 20H3',
  approvals:'M9 12l2 2 4-4M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z',
  admin:'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
  building:'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M8 8h3M8 12h3M8 16h3M3 21h18',
  arrow:'M15 6l-6 6 6 6',
  book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7M8 11h7',
  ext:'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  task:'M9 11l2 2 4-4M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
  chev:'M14 7l-5 5 5 5',
  bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
  lock:'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  people:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7',
  percent:'M19 5 5 19M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  gap:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11h5',
  clock:'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  wallet:'M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zM16 14.5h1',
  flag:'M5 21V4M5 4h11l-2 4 2 4H5',
  grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  print:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',
  doc:'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  inbox:'M3 13l3-8h12l3 8M3 13v6h18v-6M3 13h5l2 3h4l2-3h5',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.5-4.5',
  back:'M9 6l6 6-6 6',
  down:'M6 9l6 6 6-6',
  copy:'M9 9h11v11H9zM5 15H4V4h11v1',
  excel:'M7 3h7l5 5v13H7zM14 3v5h5M10 12l4 5M14 12l-4 5',
  upload:'M12 16V4M7 9l5-5 5 5M4 20h16',
  chat:'M4 5h16v11H9l-5 4z',
  eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  link:'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1',
  spark:'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
  gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'
};
const KPI_ICON = [[/موظف/, 'people'], [/فجوة|مطلوب/, 'gap'], [/توطين|نسبة/, 'percent'], [/تنتهي|موعد/, 'clock'], [/مستحقات|التأمينات|مالي/, 'wallet'], [/حماية|العقود/, 'approvals'], [/النطاق/, 'flag'], [/مستخدم|صلاحية/, 'people'], [/الشركات/, 'building']];
const kpi = (l, v, s, cls) => { const ic = (KPI_ICON.find(([re]) => re.test(l)) || [])[1];
  return h('div', {class:'kpi'}, h('div', {class:'kpi-h'}, h('div', {class:'l'}, l), ic ? h('span', {class:'kpi-ic', 'aria-hidden':'true'}, icon(ic, 16)) : null), h('div', {class:'v ' + (cls || '')}, v), h('div', {class:'s'}, s)); };
const icon = (name, size = 20) => svgEl('svg', {viewBox:'0 0 24 24', width:size, height:size, fill:'none', stroke:'currentColor', 'stroke-width':1.8, 'stroke-linecap':'round', 'stroke-linejoin':'round', 'aria-hidden':'true'}, svgEl('path', {d:ICONS[name]}));
function myTopRole() { return S.isRealOwner ? ROLE_T.owner : S.isOwner ? ROLE_T.admin : isGroupViewer() ? ROLE_T.group : (() => { const r = companies().map(c => roleIn(c.key)).filter(Boolean); return r.includes('manager') ? ROLE_T.manager : r.includes('hr') ? ROLE_T.hr : 'بدون صلاحية'; })(); }
function renderTop() {
  const items = [['home', 'الرئيسية', 'home', 0]];
  if (seesAll()) items.push(['group', 'لوحة المجموعة', 'group', 0]);
  if (S.isOwner) {
    const waiting = companies().filter(c => { const st = statusOf(openPeriod(), c.key); return st === 'endorsed' || (st === 'submitted' && !hasManagers(c.key)); }).length;
    items.push(['approvals', 'الاعتمادات', 'approvals', waiting], ['admin', 'الإدارة والصلاحيات', 'admin', 0]);
  }
  if (seesAll()) items.push(['actions', 'الإجراءات', 'task', overdueActions().length]);
  if (visibleCompanies().length) items.push(['calendar', 'التقويم', 'clock', 0]);
  if (false) {
  }
  const cur = S.route.page === 'co' ? 'home' : S.route.page;
  const NAV_EN = {group:'Group', admin:'Admin'}; // shorter labels so the English bar fits
  const NAV_SHORT = {group:'المجموعة', admin:'الإدارة'}; // phone bottom bar
  const canAccount = liveRuntime && window.hcmAccount;
  const settings = h('a', {href:'#settings', 'aria-current':cur === 'settings' ? 'page' : null, title:'الإعدادات'}, icon('gear', 17), h('span', {class:'nav-t'}, 'الإعدادات'));
  const label = (k, t) => language === 'en' && NAV_EN[k] ? NAV_EN[k] : t;
  document.getElementById('nav').replaceChildren(...items.map(([k, t, ic, n]) => h('a', {href:'#' + k, 'aria-current':cur === k ? 'page' : null, title:t},
    icon(ic, 17), h('span', {class:'nav-t'}, label(k, t)), NAV_SHORT[k] ? h('span', {class:'nav-s', 'aria-hidden':'true'}, language === 'en' ? label(k, t) : NAV_SHORT[k]) : null,
    n ? h('span', {class:'count'}, n) : null)), settings);
  if (!S.navOutside) { S.navOutside = true; document.addEventListener('click', e => { const d = document.querySelector('.nav-set[open]'); if (d && !d.contains(e.target)) d.open = false; }); }
  const menu = h('details', {class:'account-menu', onkeydown:event => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  }},
    h('summary', {class:'av', 'aria-label':'الحساب الشخصي', title:'الحساب الشخصي'}, icon('user', 19)),
    h('div', {class:'account-panel'},
      h('div', {class:'acct-id'}, h('strong', {class:'account-name'}, S.myName || 'مستخدم'), h('span', {class:'small muted'}, myGlobalRole())),
      h('label', {class:'acct-row'}, h('span', {class:'acct-l'}, icon('moon', 17), 'الوضع الداكن'), darkSwitch()),
      h('div', {class:'acct-row'}, h('span', {class:'acct-l'}, icon('globe', 17), 'اللغة'),
        h('div', {class:'seg', role:'group', 'aria-label':'اللغة'}, ...[['ar', 'العربية'], ['en', 'English']].map(([l, text]) =>
          h('button', {type:'button', lang:l, 'aria-pressed':language === l ? 'true' : 'false', onclick:() => setLanguage(l)}, text)))),
      h('a', {class:'acct-link', href:'#settings', onclick:() => { menu.open = false; }}, h('span', {class:'acct-l'}, icon('gear', 17), 'كل الإعدادات'), icon(language === 'en' ? 'chevR' : 'chev', 15)),
      h('button', {type:'button', class:'acct-out', onclick:() => {
        if (liveRuntime && window.hcmSignOut) { window.hcmSignOut(); return; }
        liveEntered = false; try { sessionStorage.removeItem('hcm-entered'); } catch (e) {}
        location.hash = ''; render();
      }}, icon('logout', 17), 'تسجيل الخروج')));
  document.getElementById('who').replaceChildren(h('span', {class:'who-id'}, h('b', {}, S.myName || 'مستخدم'), h('small', {}, myGlobalRole())), h('button', {type:'button', class:'av search-btn', 'aria-label':'بحث سريع (Ctrl + K)', title:'بحث سريع · Ctrl + K', onclick:openSearch}, icon('search', 18)), bellMenu(), menu);
  paintDrawer([...items, ['settings', 'الإعدادات', 'gear', 0]], cur);
  if (liveRuntime && !S.tourChecked) { S.tourChecked = true; setTimeout(() => showTour(false), 700); }
}

/* ================= phone side menu ================= */
let drawerBack = null;
function drawerOpen(v) {
  const d = document.getElementById('drawer'), b = document.getElementById('burger');
  if (!d || d.classList.contains('open') === v) return;
  if (v) { closePops(); document.querySelector('dialog.qs[open]')?.close(); drawerBack = document.activeElement; }
  d.classList.toggle('open', v); d.setAttribute('aria-hidden', v ? 'false' : 'true');
  document.documentElement.classList.toggle('dr-lock', v);
  b?.setAttribute('aria-expanded', v ? 'true' : 'false');
  if (v) setTimeout(() => d.querySelector('.dr-nav a[aria-current="page"], .dr-nav a')?.focus(), 60);
  else if (drawerBack && document.contains(drawerBack)) drawerBack.focus();
}
function paintDrawer(items, cur) {
  const tb = document.querySelector('.topbar .tb-in');
  if (tb && !document.getElementById('burger')) tb.prepend(h('button', {type:'button', id:'burger', class:'av burger', 'aria-label':'القائمة', title:'القائمة', 'aria-controls':'drawer', 'aria-expanded':'false', onclick:() => drawerOpen(true)}, icon('menu', 20)));
  let d = document.getElementById('drawer');
  if (!d) {
    d = h('div', {id:'drawer', class:'drawer', 'aria-hidden':'true'}, h('div', {class:'drawer-bg', onclick:() => drawerOpen(false)}), h('aside', {class:'drawer-p', role:'dialog', 'aria-modal':'true', 'aria-label':'القائمة'}));
    document.querySelector('.app').append(d);
    const p = d.querySelector('.drawer-p'); let x0 = null;
    p.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive:true});
    p.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (dx > 60) drawerOpen(false); }); // swipe back to the right edge
    p.addEventListener('keydown', e => { // keep the keyboard inside the panel
      if (e.key !== 'Tab') return;
      const f = [...p.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')].filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }
  const name = S.myName || 'مستخدم', initials = name.replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 2).map(w => (w.length > 3 ? w.replace(/^ال/, '') : w)[0]).join(' ');
  const go = () => drawerOpen(false);
  d.querySelector('.drawer-p').replaceChildren(
    h('div', {class:'dr-head'}, h('span', {class:'dr-av', style:'--h:' + hue(S.me || name)}, initials), h('div', {class:'dr-id'}, h('b', {}, name), h('small', {}, myGlobalRole())),
      h('button', {type:'button', class:'dr-x', 'aria-label':'إغلاق القائمة', title:'إغلاق القائمة', onclick:go}, icon('x', 20))),
    h('nav', {class:'dr-nav', 'aria-label':'التنقل الرئيسي'}, items.map(([k, t, ic, n]) => h('a', {href:'#' + k, 'aria-current':cur === k ? 'page' : null, onclick:go},
      h('span', {class:'dr-ic'}, icon(ic, 19)), h('span', {class:'dr-t'}, t), n ? h('span', {class:'dr-n'}, String(n)) : null))),
    h('div', {class:'dr-sec'},
      h('a', {href:'#guide', class:'dr-link', 'aria-current':cur === 'guide' ? 'page' : null, onclick:go}, h('span', {class:'dr-ic'}, icon('book', 19)), h('span', {class:'dr-t'}, 'دليل الاستخدام')),
      h('label', {class:'dr-row'}, h('span', {class:'dr-ic'}, icon('moon', 19)), h('span', {class:'dr-t'}, 'الوضع الداكن'), darkSwitch()),
      h('div', {class:'dr-row'}, h('span', {class:'dr-ic'}, icon('globe', 19)), h('span', {class:'dr-t'}, 'اللغة'),
        h('div', {class:'seg', role:'group', 'aria-label':'اللغة'}, [['ar', 'العربية'], ['en', 'English']].map(([l, text]) => h('button', {type:'button', lang:l, 'aria-pressed':language === l ? 'true' : 'false', onclick:() => setLanguage(l)}, text))))),
    h('button', {type:'button', class:'dr-out', onclick:() => { drawerOpen(false); document.querySelector('.account-menu .acct-out')?.click(); }}, icon('logout', 19), 'تسجيل الخروج'),
    h('small', {class:'dr-foot'}, '© ' + new Date().getFullYear() + ' مجموعة السلام القابضة'));
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('drawer')?.classList.contains('open')) drawerOpen(false); });
window.addEventListener('hashchange', () => drawerOpen(false));
matchMedia('(min-width:761px)').addEventListener?.('change', e => { if (e.matches) drawerOpen(false); });


/* ================= header pop-ups: one at a time, close on outside click or Esc ================= */
const HDR_POPS = '.account-menu, .bell-menu, .nav-set';
function closePops(except) {
  document.querySelectorAll(HDR_POPS).forEach(d => { if (d !== except && d.open) d.open = false; });
  if (!except || !except.classList.contains('bell-menu')) NOTIF.open = false;
}
// «toggle» does not bubble, so it is caught on the way down
document.addEventListener('toggle', e => {
  const d = e.target;
  if (d.matches?.(HDR_POPS) && d.open) { closePops(d); document.querySelector('dialog.qs[open]')?.close(); }
}, true);
document.addEventListener('pointerdown', e => {
  for (const d of document.querySelectorAll(HDR_POPS)) if (d.open && !d.contains(e.target)) { d.open = false; if (d.classList.contains('bell-menu')) NOTIF.open = false; }
}, true);
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const d = document.querySelector('.account-menu[open], .bell-menu[open], .nav-set[open]');
  if (d) { d.open = false; NOTIF.open = false; d.querySelector('summary')?.focus(); }
});

/* ================= quick search (Ctrl + K) ================= */
const normAr = t2 => String(t2 || '').toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
function searchItems() {
  const p = openPeriod(), out = [];
  const page = (t2, href, ic, sub) => out.push({t:t2, href, ic, sub});
  page('الرئيسية', '#home', 'home');
  if (seesAll()) { page('لوحة المجموعة', '#group', 'group'); page('تقرير المجموعة للطباعة', '#report', 'print'); }
  if (S.isOwner) { page('الاعتمادات', '#approvals', 'approvals'); page('الإدارة والصلاحيات', '#admin', 'admin'); }
  page('دليل الاستخدام', '#guide', 'book');
  for (const c of visibleCompanies()) {
    out.push({t:c.name, href:'#co-' + c.key + '/overview', ic:'building', sub:'نظرة عامة · ' + statusInfo(statusOf(p, c.key), c.key).t});
    out.push({t:c.name + ' · البيانات الشهرية', href:'#co-' + c.key + '/monthly/' + p, ic:'doc', sub:periodLabel(p)});
    for (const sx of SECTIONS) out.push({t:c.name + ' · ' + sx.t, href:'#co-' + c.key + '/monthly/' + p + '/' + sx.k, ic:'doc', sub:periodLabel(p) + ' · قسم', minor:true});
  }
  return out;
}
function openSearch() {
  if (S.auth !== 'ready' || document.querySelector('dialog.qs')) return;
  closePops();
  const input = h('input', {type:'search', placeholder:'ابحث عن شركة أو صفحة أو قسم…', 'aria-label':'بحث سريع', autocomplete:'off'});
  const list = h('ul', {class:'qs-list', role:'listbox'});
  let items = [], sel = 0;
  const paint = () => {
    const q = normAr(input.value.trim()), all = searchItems();
    items = (q ? all.filter(x => normAr(x.t + ' ' + (x.sub || '')).includes(q)) : all.filter(x => !x.minor)).slice(0, 12);
    sel = Math.min(sel, Math.max(0, items.length - 1));
    list.replaceChildren(...(items.length ? items.map((x, i) => h('li', {role:'option', 'aria-selected':i === sel ? 'true' : 'false', onmousemove:() => { if (sel !== i) { sel = i; paint(); } }, onclick:() => go(x)},
      h('span', {class:'qs-ic'}, icon(x.ic, 16)), h('span', {class:'qs-t'}, h('b', {}, x.t), x.sub ? h('small', {}, x.sub) : null))) : [h('li', {class:'qs-empty'}, 'لا توجد نتائج')]));
  };
  const go = x => { dlg.close(); location.hash = x.href.slice(1); };
  input.addEventListener('input', () => { sel = 0; paint(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); paint(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
    else if (e.key === 'Enter' && items[sel]) { e.preventDefault(); go(items[sel]); }
  });
  const dlg = h('dialog', {class:'qs', 'aria-label':'بحث سريع'}, h('div', {class:'qs-in'}, icon('search', 18), input, h('button', {type:'button', class:'qs-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, h('kbd', {}, 'Esc'), icon('x', 18))), list,
    h('div', {class:'qs-foot'}, h('span', {}, h('kbd', {}, '↑'), h('kbd', {}, '↓'), ' للتنقل'), h('span', {}, h('kbd', {}, 'Enter'), ' للفتح'), h('span', {}, h('kbd', {}, 'Ctrl'), '+', h('kbd', {}, 'K'), ' لفتح البحث')));
  dlg.addEventListener('close', () => dlg.remove());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.querySelector('.app').append(dlg);
  paint(); dlg.showModal(); input.focus();
}
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K' || e.code === 'KeyK')) { e.preventDefault(); openSearch(); return; }
  if (e.key === '/' && !e.target.closest('input, textarea, select, [contenteditable]')) { e.preventDefault(); openSearch(); return; }
  // Enter moves to the next field in the monthly file
  if (e.key === 'Enter' && e.target.matches?.('.me-main input:not([type=file]):not([type=checkbox]):not([type=search])')) {
    e.preventDefault();
    const fields = [...document.querySelectorAll('.me-main input:not([type=file]):not([type=checkbox]):not([disabled]):not([hidden]), .me-main select:not([disabled])')].filter(x => x.offsetParent);
    const nxt = fields[fields.indexOf(e.target) + 1];
    if (nxt) { nxt.focus(); if (nxt.select) nxt.select(); } else document.querySelector('.me-foot button.primary')?.focus();
  }
});
window.addEventListener('beforeunload', e => { if (S.dirty) { e.preventDefault(); e.returnValue = ''; } });

/* ================= onboarding tour ================= */
function tourSlides() {
  const role = S.isOwner ? 'owner' : companies().some(c => roleIn(c.key) === 'hr') ? 'hr' : companies().some(c => roleIn(c.key) === 'manager') ? 'manager' : isGroupViewer() ? 'group' : 'none';
  const first = (S.myName || '').split(' ')[0];
  const by = {
    hr:[['doc', 'ملف الشهر بأقسام', 'كل منصة في قسم مستقل: قوى، توطين المهن، مدد، التأمينات، مقيم… القائمة الجانبية توضح المكتمل والناقص.'],
        ['copy', 'وفّر وقتك', 'زر «ابدأ من أرقام الشهر السابق» يعبّئ الخانات الفارغة، أو نزّل قالب إكسل وعبّئه ثم استورده. والحفظ تلقائي أثناء الكتابة.'],
        ['eye', 'المرفق بجانب الأرقام', 'ارفع إثبات كل منصة داخل قسمها، واضغط «عرض بجانب الأرقام» لتطابق وأنت تُدخل.']],
    manager:[['approvals', 'اعتماد ملف شركتك', 'تصلك الملفات المرسلة في الرئيسية والجرس. راجع كل قسم بأرقامه ومرفقاته، ثم اعتمد أو أعد الملف.'],
             ['chat', 'ملاحظات على كل قسم', 'اكتب ملاحظتك على القسم المعني مباشرة، ويرد عليها ممثل الموارد البشرية في نفس المكان.']],
    owner:[['approvals', 'الاعتماد النهائي', 'صفحة الاعتمادات تعرض كل ملف ينتظرك. طابق كل منصة مع مرفقها داخل قسمها، وبعد الاعتماد ينقلك زر «الملف التالي» مباشرة.'],
           ['grid', 'صورة المجموعة', 'لوحة المجموعة فيها مصفوفة الامتثال، وتقرير جاهز للطباعة أو PDF.'],
           ['admin', 'الإدارة', 'المستخدمون وصلاحياتهم، والشركات ونسبها، والنسخ الاحتياطي من «الإدارة والصلاحيات».']],
    group:[['group', 'لوحة المجموعة', 'الأرقام المعتمدة لكل الشركات، ومصفوفة الامتثال، والتقرير للطباعة.']],
    none:[['user', 'بانتظار الصلاحية', 'سيعيّن لك مسؤول المنصة دورك وشركتك، وتظهر لك الملفات بعدها.']]
  };
  return [['spark', 'أهلًا' + (first ? ' ' + first : '') + ' في منصة الامتثال', 'جولة سريعة على أهم ما تحتاجه. تقدر تعيدها في أي وقت من «الإعدادات» ← «الجولة التعريفية».'],
    ...by[role],
    ['search', 'الوصول السريع', 'اضغط Ctrl + K (أو /) واكتب اسم شركة أو قسم لتنتقل إليه مباشرة. والجرس أعلى الصفحة يخبرك بكل ما يخصك.']];
}
function showTour(force) {
  const k = 'hcm-tour-' + S.me;
  if (!force) { try { if (localStorage.getItem(k)) return; } catch (e) { return; } }
  if (document.querySelector('dialog.tour')) return;
  const slides = tourSlides(); let i = 0;
  const box = h('div', {class:'tour-body'});
  const done = () => { try { localStorage.setItem(k, '1'); } catch (e) {} dlg.close(); };
  const paint = () => {
    const [ic, t2, txt] = slides[i];
    box.replaceChildren(h('span', {class:'tour-ic'}, icon(ic, 30)), h('h2', {}, t2), h('p', {}, txt),
      h('div', {class:'tour-dots'}, slides.map((_, j) => h('i', {class:j === i ? 'on' : ''}))),
      h('div', {class:'tour-act'}, h('button', {type:'button', class:'link', onclick:done}, 'تخطي'),
        h('span', {style:'display:flex;gap:8px'}, i ? h('button', {type:'button', onclick:() => { i--; paint(); }}, 'السابق') : null,
          h('button', {type:'button', class:'primary', onclick:() => { if (i < slides.length - 1) { i++; paint(); } else done(); }}, i < slides.length - 1 ? 'التالي' : 'ابدأ'))));
  };
  const dlg = h('dialog', {class:'u-dlg tour', 'aria-label':'جولة تعريفية'}, box);
  dlg.addEventListener('close', () => { try { localStorage.setItem(k, '1'); } catch (e) {} dlg.remove(); });
  document.querySelector('.app').append(dlg);
  paint(); dlg.showModal();
}

/* ================= notification preferences ================= */
const PREF_KINDS = [['submitted', 'ملف بانتظار اعتمادك'], ['endorsed', 'ملف جاهز للاعتماد النهائي'], ['returned', 'ملف أُعيد للتعديل'], ['approved', 'ملف اعتُمد'],
  ['comment', 'ملاحظة جديدة على ملف'], ['action', 'إجراء تصحيحي مسند إليك أو تحديث عليه'], ['deadline', 'تذكير بآخر موعد'], ['obligation', 'التزام حكومي قريب'], ['cert', 'شهادة قريبة من الانتهاء'], ['expiry', 'إقامة أو رخصة قريبة من الانتهاء']];
async function prefsDialog() {
  let prefs = {email:{}, digest:false}, mail = false;
  try { const r = await window.hcmAccount.prefs(); prefs = {email:r.prefs?.email || {}, digest:!!r.prefs?.digest}; mail = r.mail; } catch (e) {}
  const boxes = PREF_KINDS.map(([k2, t2]) => { const cb = h('input', {type:'checkbox', checked:prefs.email[k2] !== false}); return [k2, h('label', {class:'pref-row'}, cb, h('span', {}, t2)), cb]; });
  const digest = h('input', {type:'radio', name:'pref-mode', checked:prefs.digest}), instant = h('input', {type:'radio', name:'pref-mode', checked:!prefs.digest});
  const btn = h('button', {type:'submit', class:'primary'}, 'حفظ التفضيلات');
  // push on this device
  const pushBox = h('fieldset', {class:'pref-set'}, h('legend', {}, 'الإشعارات الفورية على هذا الجهاز'), skeleton(1));
  const paintPush = async () => {
    const st = window.hcmApp ? await window.hcmApp.pushState().catch(() => ({supported:false})) : {supported:false};
    if (!st.supported) { pushBox.replaceChildren(h('legend', {}, 'الإشعارات الفورية على هذا الجهاز'), h('p', {class:'small muted', style:'margin:0'}, 'غير متاحة في هذا الاتصال. تعمل عند فتح المنصة عبر HTTPS بشهادة موثوقة (من قسم تقنية المعلومات)، ثم تثبيتها كتطبيق.')); return; }
    pushBox.replaceChildren(h('legend', {}, 'الإشعارات الفورية على هذا الجهاز'),
      h('p', {class:'small muted', style:'margin:0'}, st.on ? '✓ مفعّلة: تصلك الإشعارات على هذا الجهاز حتى والمنصة مغلقة.' : st.permission === 'denied' ? 'الإشعارات محظورة في إعدادات المتصفح لهذا الموقع.' : 'فعّلها ليصلك كل إشعار فورًا على هذا الجهاز.'),
      h('div', {class:'row', style:'margin:6px 0 0;gap:8px'}, st.on
        ? [h('button', {type:'button', onclick:async () => { await window.hcmApp.testPush(); toast('أُرسل إشعار تجريبي'); }}, 'إرسال إشعار تجريبي'), h('button', {type:'button', onclick:async () => { await window.hcmApp.disablePush(); paintPush(); }}, 'إيقاف على هذا الجهاز')]
        : h('button', {type:'button', class:'btn-soft', onclick:async () => { try { await window.hcmApp.enablePush(); toast('فُعّلت الإشعارات الفورية'); } catch (e2) { toast(e2.message); } paintPush(); }}, 'تفعيل على هذا الجهاز')));
  };
  paintPush();
  const form = h('form', {method:'dialog', class:'u-form', onsubmit:async e => {
    e.preventDefault(); btn.disabled = true;
    const next = {email:Object.fromEntries(boxes.map(([k2, , cb]) => [k2, cb.checked])), digest:digest.checked, push:true};
    try { await window.hcmAccount.savePrefs(next); toast('حُفظت تفضيلات الإشعارات'); dlg.close(); } catch (e2) { toast('تعذّر الحفظ'); btn.disabled = false; }
  }},
    h('div', {class:'u-dlg-h'}, h('h2', {}, 'تفضيلات الإشعارات'), h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18))),
    h('p', {class:'small muted', style:'margin:0'}, 'إشعارات الجرس داخل المنصة تصلك دائمًا. هنا تختار ما يصلك بالبريد الإلكتروني.' + (mail ? '' : ' (البريد غير مفعّل في المنصة حاليًا، وستُطبّق التفضيلات عند تفعيله.)')),
    h('fieldset', {class:'pref-set'}, h('legend', {}, 'أرسل لي بالبريد عند'), boxes.map(x => x[1])),
    pushBox,
    h('fieldset', {class:'pref-set'}, h('legend', {}, 'طريقة الإرسال'),
      h('label', {class:'pref-row'}, instant, h('span', {}, 'فورًا · رسالة لكل حدث')), h('label', {class:'pref-row'}, digest, h('span', {}, 'ملخص يومي · رسالة واحدة صباح كل يوم'))),
    h('div', {class:'u-actions'}, btn, h('button', {type:'button', onclick:() => dlg.close()}, 'إلغاء')));
  const dlg = h('dialog', {class:'u-dlg', style:'width:min(30rem,calc(100vw - 32px))', 'aria-label':'تفضيلات الإشعارات'}, form);
  dlg.addEventListener('close', () => dlg.remove());
  document.querySelector('.app').append(dlg); dlg.showModal();
}

/* ================= notifications (bell) ================= */
const NOTIF = {items:[], unread:0, loaded:false, loading:false, open:false, hooked:false};
async function loadNotifs() {
  if (!window.hcmNotify || NOTIF.loading) return;
  NOTIF.loading = true;
  try { const r = await window.hcmNotify.list(); NOTIF.items = r.items || []; NOTIF.unread = r.unread || 0; NOTIF.loaded = true; } catch (e) {}
  NOTIF.loading = false;
  if (S.auth === 'ready') renderTop();
}
const agoFmt = iso => { const m = Math.round((Date.now() - new Date(iso)) / 60000); return m < 1 ? 'الآن' : m < 60 ? 'قبل ' + m + ' دقيقة' : m < 1440 ? 'قبل ' + Math.round(m / 60) + ' ساعة' : fmtDay(iso); };
const NOTIF_ICON = {submitted:'approvals', endorsed:'approvals', returned:'arrow', approved:'task', deadline:'bell', cert:'book', comment:'chat', action:'task', obligation:'clock', expiry:'doc', backup:'cloud'};
function bellMenu() {
  if (!liveRuntime || !window.hcmNotify) return null;
  if (!NOTIF.hooked) { NOTIF.hooked = true; window.hcmNotify.on(loadNotifs); }
  if (!NOTIF.loaded) loadNotifs();
  const read = async body => { try { await window.hcmNotify.read(body); } catch (e) {} loadNotifs(); };
  const box = h('details', {class:'bell-menu', open:NOTIF.open ? true : null, ontoggle:e => { NOTIF.open = e.target.open; }, onkeydown:e => { if (e.key === 'Escape') { box.open = false; } }},
    h('summary', {class:'av bell', 'aria-label':'الإشعارات' + (NOTIF.unread ? ' · ' + NOTIF.unread + ' غير مقروء' : ''), title:'الإشعارات'}, icon('bell', 19),
      NOTIF.unread ? h('span', {class:'bell-n'}, NOTIF.unread > 9 ? '9+' : String(NOTIF.unread)) : null),
    h('div', {class:'bell-panel'},
      h('div', {class:'bell-h'}, h('b', {}, 'الإشعارات'), NOTIF.unread ? h('button', {type:'button', class:'link small', onclick:() => read({all:true})}, 'تعليم الكل كمقروء') : null),
      NOTIF.items.length ? h('ul', {class:'bell-list'}, NOTIF.items.map(n => h('li', {class:n.readAt ? '' : 'unread'},
        h('button', {type:'button', onclick:() => { box.open = false; NOTIF.open = false; if (!n.readAt) read({ids:[n.id]}); if (n.link) location.hash = n.link; }},
          h('span', {class:'bell-ic ' + n.kind, 'aria-hidden':'true'}, icon(NOTIF_ICON[n.kind] || 'bell', 16)),
          h('span', {class:'bell-t'}, h('b', {}, n.title), n.body ? h('small', {'data-raw':'1'}, n.body) : null, h('small', {class:'bell-at'}, agoFmt(n.at)))))))
        : h('p', {class:'muted small', style:'margin:0;padding:18px 14px;text-align:center'}, 'لا توجد إشعارات بعد.')));
  return box;
}


/* ================= two-step verification ================= */
async function twoFactorDialog(forced) {
  const me = await window.hcmAccount.me();
  const body = h('div', {class:'u-form'});
  const dlg = h('dialog', {class:'u-dlg', style:'width:min(30rem,calc(100vw - 32px))', 'aria-label':'التحقق بخطوتين'}, body);
  if (forced) dlg.addEventListener('cancel', e => e.preventDefault());
  const head = t2 => h('div', {class:'u-dlg-h'}, h('h2', {}, t2), forced ? null : h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18)));
  const err = h('div', {class:'banner bad', role:'alert', hidden:true});
  const fail = m => { err.textContent = m; err.hidden = false; };
  const showSetup = async () => {
    const st = await window.hcmAccount.setup2fa();
    const code = h('input', {inputmode:'numeric', autocomplete:'one-time-code', maxlength:6, dir:'ltr', class:'tf-code', placeholder:'000000'});
    const btn = h('button', {type:'button', class:'primary', onclick:async () => {
      btn.disabled = true; err.hidden = true;
      try { const r = await window.hcmAccount.enable2fa(code.value); showCodes(r.recovery); }
      catch (e) { fail(e.message); btn.disabled = false; }
    }}, 'تفعيل');
    body.replaceChildren(...[head('تفعيل التحقق بخطوتين'),
      forced ? h('div', {class:'banner info'}, h('p', {}, 'التحقق بخطوتين إلزامي لحسابات المسؤولين في هذه المنصة. فعّله للمتابعة.')) : null,
      h('ol', {class:'tf-steps'},
        h('li', {}, 'ثبّت تطبيق مصادقة على جوالك: Google Authenticator أو Microsoft Authenticator.'),
        h('li', {}, 'امسح الرمز بالتطبيق، أو أدخل المفتاح يدويًا.'),
        h('li', {}, 'اكتب الرمز المكوّن من 6 أرقام الظاهر في التطبيق.')),
      h('div', {class:'tf-qr'}, (() => { const d2 = h('div', {class:'tf-svg'}); d2.innerHTML = st.qr; return d2; })(), h('code', {dir:'ltr'}, st.secret)),
      err, h('label', {class:'f'}, 'الرمز من التطبيق', code), h('div', {class:'u-actions'}, btn)].filter(Boolean));
    code.focus();
  };
  const showCodes = codes => {
    body.replaceChildren(head('رموز الاسترداد'),
      h('p', {class:'small', style:'margin:0'}, 'احفظ هذه الرموز في مكان آمن. كل رمز يُستخدم مرة واحدة للدخول إذا فقدت جوالك. لن تظهر مرة أخرى.'),
      h('ul', {class:'tf-rec', dir:'ltr'}, codes.map(c => h('li', {}, c))),
      h('div', {class:'u-actions'}, h('button', {type:'button', onclick:() => { const blob = new Blob(['رموز الاسترداد — منصة الامتثال\n' + codes.join('\n')], {type:'text/plain'}); use('downloads').then(d2 => d2.save({filename:'recovery-codes.txt', data:blob})); }}, 'تنزيل الرموز'),
        h('button', {type:'button', class:'primary', onclick:() => { dlg.close(); toast('فُعّل التحقق بخطوتين'); if (forced) location.reload(); }}, 'حفظتها، إنهاء')));
  };
  const showEnabled = () => {
    const pw = h('input', {type:'password', autocomplete:'current-password', dir:'ltr'});
    body.replaceChildren(head('التحقق بخطوتين'), h('div', {class:'banner ok-b'}, h('p', {}, '✓ التحقق بخطوتين مفعّل على حسابك.')), err,
      h('label', {class:'f'}, 'لإيقافه اكتب كلمة المرور', pw),
      h('div', {class:'u-actions'}, h('button', {type:'button', class:'danger', onclick:async () => { try { await window.hcmAccount.disable2fa(pw.value); toast('أُوقف التحقق بخطوتين'); dlg.close(); } catch (e) { fail(e.message); } }}, 'إيقاف التحقق بخطوتين')));
  };
  dlg.addEventListener('close', () => dlg.remove());
  document.querySelector('.app').append(dlg); dlg.showModal();
  if (me.totp) showEnabled(); else { body.replaceChildren(head('التحقق بخطوتين'), skeleton(3)); showSetup().catch(e => fail(e.message)); }
  if (forced) await new Promise(() => {}); // stays until enabled (the page reloads)
}

/* ================= change password ================= */
const AR_LETTERS = '[A-Za-z' + String.fromCharCode(0x600) + '-' + String.fromCharCode(0x6FF) + ']';
const PW_RULES = [['len', '8 أحرف على الأقل', v => v.length >= 8], ['mix', 'حروف وأرقام معًا', v => new RegExp(AR_LETTERS).test(v) && /\d/.test(v)],
  ['easy', 'ليست سهلة التخمين', v => v.length > 0 && !/^(.)\1+$/.test(v) && !/^(12345678|password|qwerty)/i.test(v)]];
function passwordDialog() {
  const field = (label, input) => h('label', {class:'f'}, label, input);
  const cur = h('input', {type:'password', autocomplete:'current-password', dir:'ltr', required:true});
  const nw = h('input', {type:'password', autocomplete:'new-password', dir:'ltr', required:true});
  const nw2 = h('input', {type:'password', autocomplete:'new-password', dir:'ltr', required:true});
  const err = h('div', {class:'banner bad', role:'alert', hidden:true});
  const btn = h('button', {type:'submit', class:'primary', disabled:true}, 'حفظ كلمة المرور');
  const rules = [...PW_RULES, ['same', 'مطابقة لحقل التأكيد', v => v.length > 0 && v === nw2.value]];
  const list = h('ul', {class:'pw-rules', 'aria-live':'polite'}, rules.map(([k2, t2]) => h('li', {'data-k':k2}, icon('check', 13), t2)));
  const meter = h('div', {class:'pw-meter'}, h('i'), h('span', {}, ''));
  const check = () => {
    const v = nw.value; let all = true;
    rules.forEach(([k2, , fn]) => { const ok = fn(v); all = all && ok; list.querySelector('[data-k="' + k2 + '"]').classList.toggle('ok', ok); });
    const score = !v ? 0 : (v.length >= 8) + (v.length >= 12) + (new RegExp(AR_LETTERS).test(v) && /\d/.test(v)) + /[^A-Za-z0-9\s]/.test(v) + (/[A-Z]/.test(v) && /[a-z]/.test(v));
    meter.className = 'pw-meter s' + Math.min(3, Math.ceil(score * 3 / 5));
    meter.lastChild.textContent = !v ? '' : score <= 2 ? 'ضعيفة' : score <= 3 ? 'متوسطة' : 'قوية';
    btn.disabled = !all || !cur.value;
  };
  [cur, nw, nw2].forEach(x => x.addEventListener('input', check));
  const eye = h('button', {type:'button', class:'pw-eye', 'aria-label':'إظهار كلمات المرور', title:'إظهار كلمات المرور', onclick:() => { const show = nw.type === 'password'; [cur, nw, nw2].forEach(x => { x.type = show ? 'text' : 'password'; }); eye.classList.toggle('on', show); }}, icon('eye', 16));
  const form = h('form', {method:'dialog', class:'u-form', onsubmit:async e => {
    e.preventDefault(); err.hidden = true; check(); if (btn.disabled) return;
    btn.disabled = true;
    try { await window.hcmAccount.changePassword(cur.value, nw.value); toast('تم تغيير كلمة المرور'); dlg.close(); }
    catch (e2) { err.textContent = e2.message || 'تعذّر تغيير كلمة المرور'; err.hidden = false; btn.disabled = false; }
  }},
    h('div', {class:'u-dlg-h'}, h('h2', {}, 'تغيير كلمة المرور'), h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18))),
    err, field('كلمة المرور الحالية', cur), h('div', {class:'pw-new'}, field('كلمة المرور الجديدة', nw), eye), meter, field('تأكيد كلمة المرور الجديدة', nw2), list,
    h('div', {class:'u-actions'}, btn, h('button', {type:'button', onclick:() => dlg.close()}, 'إلغاء')));
  const dlg = h('dialog', {class:'u-dlg', style:'width:min(28rem,calc(100vw - 32px))', 'aria-label':'تغيير كلمة المرور'}, form);
  dlg.addEventListener('close', () => dlg.remove());
  document.querySelector('.app').append(dlg);
  dlg.showModal(); cur.focus();
}

/* ================= settings page ================= */
const SET = {loading:false, data:null, prefs:null, mail:false, err:null, t:null};
async function loadSettings(force) {
  if (!liveRuntime || !window.hcmAccount || SET.loading || (SET.data && !force)) return;
  SET.loading = true;
  try {
    const [me, sec, pr] = await Promise.all([window.hcmAccount.me(), window.hcmAccount.security().catch(() => null), window.hcmAccount.prefs().catch(() => ({prefs:{}, mail:false}))]);
    SET.data = {me, sec}; SET.prefs = {email:pr.prefs?.email || {}, digest:!!pr.prefs?.digest}; SET.mail = !!pr.mail; SET.err = null;
  } catch (e) { SET.err = e.message || 'تعذّر التحميل'; }
  SET.loading = false;
  if (S.route.page === 'settings') render();
}
const afterDialog = fn => setTimeout(() => document.querySelector('dialog.u-dlg[open]')?.addEventListener('close', fn), 60);
const themeNow = () => { try { const v = localStorage.getItem(themeKey); return v === 'light' || v === 'dark' ? v : 'auto'; } catch (e) { return 'auto'; } };
function setTheme(v) {
  if (v === 'auto') { themeRoot.removeAttribute('data-theme'); try { localStorage.removeItem(themeKey); } catch (e) {} }
  else { themeRoot.setAttribute('data-theme', v); try { localStorage.setItem(themeKey, v); } catch (e) {} }
}
function pushBlock() {
  const box = h('div', {class:'set-push'}, skeleton(1));
  const paint = async () => {
    const st = window.hcmApp ? await window.hcmApp.pushState().catch(() => ({supported:false})) : {supported:false};
    const pillOf = st.supported ? (st.on ? ['p-ok', 'مفعّلة'] : st.permission === 'denied' ? ['p-bad', 'محظورة في المتصفح'] : ['p-mute', 'غير مفعّلة']) : ['p-mute', 'غير متاحة'];
    box.replaceChildren(h('div', {class:'set-row2'}, h('span', {class:'set-ic'}, icon('bell', 18)),
      h('div', {class:'set-txt'}, h('b', {}, 'الإشعارات الفورية على هذا الجهاز'), h('small', {}, !st.supported ? 'تعمل عند فتح المنصة عبر HTTPS بشهادة موثوقة.' : st.on ? 'تصلك الإشعارات على هذا الجهاز حتى والمنصة مغلقة.' : st.permission === 'denied' ? 'اسمح بالإشعارات لهذا الموقع من إعدادات المتصفح ثم فعّلها.' : 'فعّلها ليصلك كل إشعار فورًا على هذا الجهاز.')),
      h('span', {class:'pill plain ' + pillOf[0]}, pillOf[1])),
      st.supported ? h('div', {class:'set-btns'}, st.on
        ? [h('button', {type:'button', class:'btn-soft', onclick:async () => { await window.hcmApp.testPush(); toast('أُرسل إشعار تجريبي'); }}, 'إرسال إشعار تجريبي'), h('button', {type:'button', onclick:async () => { await window.hcmApp.disablePush(); paint(); }}, 'إيقاف على هذا الجهاز')]
        : h('button', {type:'button', class:'btn-soft', disabled:st.permission === 'denied', onclick:async () => { try { await window.hcmApp.enablePush(); toast('فُعّلت الإشعارات الفورية'); } catch (e2) { toast(e2.message); } paint(); }}, 'تفعيل على هذا الجهاز')) : null);
  };
  paint();
  return box;
}
const LOGIN_M = {password:'تسجيل دخول بكلمة المرور', google:'تسجيل دخول عبر Google', '2fa':'رمز التحقق بخطوتين'};
const LOGIN_R = {'wrong password':'كلمة مرور خاطئة', 'wrong code':'رمز خاطئ', disabled:'الحساب معطّل', 'domain not allowed':'نطاق بريد غير مسموح', 'no account':'لا يوجد حساب'};
function renderSettings(root) {
  const live = liveRuntime && !!window.hcmAccount;
  if (live && !SET.data && !SET.err) loadSettings();
  const me = SET.data?.me || {}, sec = SET.data?.sec;
  const sections = [['account', 'الحساب', 'user'], ['look', 'المظهر واللغة', 'moon'], ...(live ? [['notify', 'الإشعارات', 'bell'], ['security', 'الأمان وتسجيل الدخول', 'shield']] : []),
    ['app', 'التطبيق والمساعدة', 'compass'], ...(S.isOwner && live ? [['admin', 'أدوات المسؤول', 'gear']] : [])];
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {}, 'الإعدادات'), h('p', {}, 'حسابك والمظهر والإشعارات والأمان في مكان واحد'))));
  const card = (k, title, sub, ...kids) => h('section', {class:'card set-card', id:'set-' + k}, h('div', {class:'set-h'}, h('h3', {}, title), sub ? h('p', {}, sub) : null), ...kids);
  const row = (ic, title, sub, ...end) => h('div', {class:'set-row2'}, h('span', {class:'set-ic'}, icon(ic, 18)), h('div', {class:'set-txt'}, h('b', {}, title), sub ? h('small', {}, sub) : null), ...end);
  const out = [];

  // ST2 account
  const name = S.myName || me.name || 'مستخدم', initials = name.replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 2).map(w => (w.length > 3 ? w.replace(/^ال/, '') : w)[0]).join(' ');
  const roles = companies().map(c => [c, roleIn(c.key)]).filter(([, r]) => r);
  out.push(card('account', 'الحساب', null,
    h('div', {class:'set-id'}, h('span', {class:'set-av', style:'--h:' + hue(S.me || name)}, initials),
      h('div', {class:'set-id-t'}, h('b', {}, name), me.email ? h('span', {class:'set-mail', dir:'ltr'}, me.email) : null, h('span', {class:'pill p-acc plain'}, myGlobalRole()))),
    S.isOwner ? h('p', {class:'set-roles-all'}, icon('building', 15), 'صلاحية كاملة على كل الشركات') : roles.length ? h('div', {class:'set-roles'}, h('small', {}, 'صلاحياتك في الشركات'),
      h('ul', {}, roles.map(([c, r]) => h('li', {}, h('span', {class:'pc-logo'}, logoEl(c)), h('span', {class:'set-co'}, c.name), h('span', {class:'pill p-mute plain'}, ROLE_T[r]))))) : null,
    h('p', {class:'set-note'}, S.isOwner ? h('a', {href:'#admin'}, 'إدارة المستخدمين والصلاحيات من صفحة الإدارة') : 'لتعديل اسمك أو صلاحياتك تواصل مع مدير رأس المال البشري.')));

  // ST3 appearance and language
  const th = themeNow();
  const opt = (on, cls, title, sub, onclick) => h('button', {type:'button', class:'set-opt' + (on ? ' on' : ''), 'aria-pressed':on ? 'true' : 'false', onclick},
    h('span', {class:'set-prev ' + cls}, h('i'), h('i'), h('i')), h('b', {}, title), h('small', {}, sub), on ? h('span', {class:'set-tick'}, icon('check', 13)) : null);
  out.push(card('look', 'المظهر واللغة', 'تُحفظ على هذا الجهاز',
    h('p', {class:'set-lbl'}, 'المظهر'),
    h('div', {class:'set-opts', role:'group', 'aria-label':'المظهر'},
      opt(th === 'light', 'pv-light', 'فاتح', 'خلفية بيضاء', () => { setTheme('light'); render(); }),
      opt(th === 'dark', 'pv-dark', 'داكن', 'أريح للعين ليلًا', () => { setTheme('dark'); render(); }),
      opt(th === 'auto', 'pv-auto', 'حسب الجهاز', 'يتبع إعداد النظام', () => { setTheme('auto'); render(); })),
    h('p', {class:'set-lbl'}, 'اللغة'),
    h('div', {class:'set-opts two', role:'group', 'aria-label':'اللغة'},
      h('button', {type:'button', lang:'ar', class:'set-opt lang' + (language === 'ar' ? ' on' : ''), 'aria-pressed':language === 'ar' ? 'true' : 'false', onclick:() => setLanguage('ar')}, h('span', {class:'set-lang'}, 'ع'), h('b', {}, 'العربية'), h('small', {}, 'من اليمين إلى اليسار'), language === 'ar' ? h('span', {class:'set-tick'}, icon('check', 13)) : null),
      h('button', {type:'button', lang:'en', class:'set-opt lang' + (language === 'en' ? ' on' : ''), 'aria-pressed':language === 'en' ? 'true' : 'false', onclick:() => setLanguage('en')}, h('span', {class:'set-lang'}, 'A'), h('b', {}, 'English'), h('small', {}, 'Left to right'), language === 'en' ? h('span', {class:'set-tick'}, icon('check', 13)) : null))));

  if (live) {
    // ST4 notifications
    const P = SET.prefs || {email:{}, digest:false};
    const isMgr = companies().some(c => roleIn(c.key) === 'manager');
    const kinds = new Map(PREF_KINDS.filter(([k2]) => k2 === 'endorsed' ? S.isOwner : k2 === 'submitted' ? (S.isOwner || isMgr) : k2 === 'expiry' ? expiriesOn() : true));
    const groups = [['الملفات والاعتماد', ['submitted', 'endorsed', 'returned', 'approved', 'comment']], ['المتابعة والمواعيد', ['action', 'deadline', 'obligation']], ['قرب الانتهاء', ['cert', 'expiry']]]
      .map(([t2, ks]) => [t2, ks.filter(k2 => kinds.has(k2))]).filter(g => g[1].length);
    const savedEl = h('span', {class:'set-saved', 'aria-live':'polite'});
    const paintSaved = st => { savedEl.className = 'set-saved ' + (st || ''); savedEl.replaceChildren(...(st === 'ok' ? [icon('check', 13), 'حُفظ'] : st === 'saving' ? ['جارٍ الحفظ…'] : st === 'err' ? ['تعذّر الحفظ'] : [])); };
    const save = () => { clearTimeout(SET.t); paintSaved('saving'); SET.t = setTimeout(async () => { try { await window.hcmAccount.savePrefs({email:P.email, digest:P.digest, push:true}); paintSaved('ok'); } catch (e) { paintSaved('err'); } }, 450); };
    const sw = k2 => h('input', {type:'checkbox', role:'switch', class:'switch', checked:P.email[k2] !== false, 'aria-label':kinds.get(k2), onchange:e => { P.email[k2] = e.target.checked; save(); }});
    const allTo = v => { for (const k2 of kinds.keys()) P.email[k2] = v; save(); render(); };
    out.push(card('notify', 'الإشعارات', 'إشعارات الجرس داخل المنصة تصلك دائمًا. اختر هنا ما يصلك بالبريد الإلكتروني أيضًا.',
      SET.mail ? null : h('div', {class:'banner info set-banner'}, h('p', {}, 'البريد غير مفعّل في المنصة حاليًا. تُحفظ اختياراتك وتُطبّق عند تفعيله.')),
      h('div', {class:'set-nhead'}, h('span', {}, 'الحدث'), h('span', {}, 'داخل المنصة'), h('span', {}, 'البريد')),
      groups.map(([t2, ks]) => h('div', {class:'set-ngrp'}, h('p', {class:'set-gl'}, t2), ks.map(k2 => h('div', {class:'set-nrow'}, h('span', {}, kinds.get(k2)), h('span', {class:'set-always', title:'تصل دائمًا داخل المنصة'}, icon('check', 14)), sw(k2))))),
      h('div', {class:'set-nfoot'}, h('div', {class:'set-btns'}, h('button', {type:'button', class:'link', onclick:() => allTo(true)}, 'تشغيل الكل'), h('button', {type:'button', class:'link', onclick:() => allTo(false)}, 'إيقاف الكل')), savedEl),
      h('p', {class:'set-lbl'}, 'طريقة الإرسال بالبريد'),
      h('div', {class:'seg set-seg', role:'group', 'aria-label':'طريقة الإرسال بالبريد'},
        h('button', {type:'button', 'aria-pressed':!P.digest ? 'true' : 'false', onclick:() => { P.digest = false; save(); render(); }}, 'فورًا · رسالة لكل حدث'),
        h('button', {type:'button', 'aria-pressed':P.digest ? 'true' : 'false', onclick:() => { P.digest = true; save(); render(); }}, 'ملخص يومي · صباح كل يوم')),
      pushBlock()));

    // ST5 security
    const fmtIp = ip => String(ip || '').replace(/^::ffff:/, '').replace(/^::1$/, '127.0.0.1');
    out.push(card('security', 'الأمان وتسجيل الدخول', null,
      row('lock', 'كلمة المرور', '8 أحرف على الأقل تجمع حروفًا وأرقامًا', h('button', {type:'button', class:'btn-soft', onclick:passwordDialog}, 'تغيير كلمة المرور')),
      row('shield', 'التحقق بخطوتين', me.totp ? 'يُطلب رمز من تطبيق المصادقة في جوالك عند كل دخول.' : 'أضف حماية برمز من تطبيق المصادقة في جوالك عند الدخول.' + (sec?.must2fa ? ' إلزامي لحسابك.' : ''),
        h('span', {class:'pill plain ' + (me.totp ? 'p-ok' : 'p-warn')}, me.totp ? 'مفعّل' : 'غير مفعّل'),
        h('button', {type:'button', class:me.totp ? '' : 'primary', onclick:() => { twoFactorDialog(false); afterDialog(() => loadSettings(true)); }}, me.totp ? 'إدارة' : 'تفعيل')),
      sec ? row('people', 'الجلسات', arCount(sec.sessions, 'أنت مسجّل الدخول على جهاز واحد', 'أنت مسجّل الدخول على جهازين', 'أجهزة', 'جهازًا').replace(/^(\d+) (أجهزة|جهازًا)$/, 'أنت مسجّل الدخول على $1 $2') + ' · تنتهي الجلسة تلقائيًا بعد ' + sec.idleMinutes + ' دقيقة من عدم النشاط.',
        h('button', {type:'button', disabled:!sec.others, onclick:async () => { try { const r = await window.hcmAccount.logoutOthers(); toast(r.ended ? 'سُجّل الخروج من الأجهزة الأخرى' : 'لا توجد أجهزة أخرى'); loadSettings(true); } catch (e) { toast('تعذّر تنفيذ الطلب'); } }}, 'تسجيل الخروج من الأجهزة الأخرى')) : null,
      sec?.logins?.length ? h('div', {class:'set-logins'}, h('p', {class:'set-lbl'}, 'آخر عمليات الدخول إلى حسابك'),
        h('ul', {}, sec.logins.slice(0, 5).map(l => h('li', {class:l.ok ? 'ok' : 'bad'}, h('span', {class:'set-li-ic'}, icon(l.ok ? 'check' : 'x', 14)),
          h('span', {class:'set-li-t'}, h('b', {}, l.method === '2fa-setup' ? (l.reason === 'disabled' ? 'إيقاف التحقق بخطوتين' : 'تفعيل التحقق بخطوتين') : LOGIN_M[l.method] || l.method),
            h('small', {}, l.ok ? 'ناجح' : 'فشل · ' + (LOGIN_R[l.reason] || l.reason || ''))),
          h('span', {class:'set-li-at'}, h('span', {}, dtFmt.format(new Date(l.at))), l.ip ? h('small', {dir:'ltr'}, fmtIp(l.ip)) : null)))),
        h('p', {class:'set-note'}, 'إذا رأيت دخولًا لا تعرفه فغيّر كلمة المرور فورًا وأبلغ مسؤول المنصة.')) : null));
  }

  // ST6 app and help
  const standalone = matchMedia('(display-mode: standalone)').matches;
  out.push(card('app', 'التطبيق والمساعدة', null,
    row('compass', 'الجولة التعريفية', 'جولة قصيرة على أهم أجزاء المنصة', h('button', {type:'button', onclick:() => showTour(true)}, 'إعادة الجولة')),
    row('book', 'دليل الاستخدام', 'الدورة الشهرية وما المطلوب من كل دور', h('a', {class:'btn-link', href:'#guide'}, 'فتح الدليل')),
    row('download', 'التطبيق على هذا الجهاز', standalone ? 'المنصة مثبّتة كتطبيق على هذا الجهاز.' : window.hcmApp?.canInstall() ? 'ثبّت المنصة لتفتح من سطح المكتب أو الشاشة الرئيسية.' : 'من قائمة المتصفح اختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية».',
      !standalone && window.hcmApp?.canInstall() ? h('button', {type:'button', class:'btn-soft', onclick:async () => { if (await window.hcmApp.install()) { toast('ثُبّتت المنصة كتطبيق'); render(); } }}, 'تثبيت') : null),
    row('search', 'البحث السريع', 'اضغط Ctrl + K من أي صفحة للوصول إلى أي شركة أو صفحة', h('kbd', {dir:'ltr'}, 'Ctrl + K'))));
  if (S.isOwner && live) out.push(card('admin', 'أدوات المسؤول', null,
    row('admin', 'الإدارة والصلاحيات', 'المستخدمون والشركات والدورة الشهرية وإعدادات النظام', h('a', {class:'btn-link', href:'#admin'}, 'فتح الإدارة'))));

  const nav = h('nav', {class:'set-nav', 'aria-label':'أقسام الإعدادات'}, sections.map(([k2, t2, ic]) => h('a', {href:'#settings', onclick:e => { e.preventDefault(); document.getElementById('set-' + k2)?.scrollIntoView({behavior:'smooth', block:'start'}); }}, icon(ic, 16), h('span', {}, t2))));
  root.append(h('div', {class:'set-wrap'}, nav, h('div', {class:'set-main'}, SET.err ? h('div', {class:'banner bad'}, h('p', {}, SET.err)) : null, live && !SET.data && !SET.err ? skeleton(3) : null, out)));
}

/* ================= home ================= */
const hijriFmt = mkFmt({weekday:'long', day:'numeric', month:'long', year:'numeric'}, 'islamic-umalqura');
const gregFmt = mkFmt({weekday:'long', day:'numeric', month:'long', year:'numeric'});

/* ---- home: what each role needs first ---- */
function fileProgress(p, key) {
  const sub = S.subs.get(docId(p, key));
  const d = sub ? {values:withTarget(sub.values, key), attachments:sub.attachments || [], professions:sub.professions || [], certificates:sub.certificates || [], noProfessions:sub.noProfessions} : {values:withTarget({}, key), attachments:[], professions:[], certificates:[]};
  const checks = runChecks(d, p, key);
  const done = SECTIONS.filter(x => secState(checks, x, d).done).length;
  return {done, total:SECTIONS.length, errors:checks.filter(c => c[0] === 'e').length};
}
const daysAgo = iso => { const n = Math.max(0, Math.round((Date.now() - new Date(iso)) / 86400000)); return n === 0 ? 'اليوم' : n === 1 ? 'منذ يوم' : 'منذ ' + fmtInt(n) + ' أيام'; };
const goFile = (key, p) => () => { S.coTab = 'monthly'; S.coPeriod = p; S.dirty = false; };
// Everything that needs this person now, most urgent first.
function attentionItems(cos, p, todo) {
  const items = [], left = leftDays(p);
  for (const [co, msg] of todo) {
    const st = statusOf(p, co.key), sub = S.subs.get(docId(p, co.key)), deciding = ['submitted', 'endorsed'].includes(st);
    // to decide on: how long it has been waiting · to enter: the deadline
    const since = deciding ? Math.max(0, -daysTo(String((st === 'endorsed' ? sub?.endorsedAt : sub?.submittedAt) || '').slice(0, 10) || todayIso())) : 0;
    items.push({u:st === 'returned' ? 0 : deciding ? (since > 3 ? 1 : 2) : left < 0 ? 1 : 2, ic:'doc', cls:st === 'returned' ? 'bad' : 'brand', t:co.name, s:msg, href:'#co-' + co.key, go:goFile(co.key, p),
      chip:deciding ? {t:since ? 'ينتظر منذ ' + dayWord(since) : 'وصل اليوم', c:since > 3 ? 'warn' : 'mute'}
        : left < 0 ? {t:'متأخر ' + dayWord(-left), c:'bad'} : left === 0 ? {t:'اليوم آخر موعد', c:'warn'} : {t:'باقي ' + dayWord(left), c:left <= 3 ? 'warn' : 'mute'}});
  }
  for (const a of [...S.actions.values()].filter(x => x.owner === S.me && ['open', 'progress'].includes(x.status)))
    items.push({u:isOverdue(a) ? 1 : 3, ic:'task', cls:isOverdue(a) ? 'bad' : 'warn', t:a.title, raw:true, s:'إجراء تصحيحي مسند إليك · ' + coName(a.company), chip:dueInfo(a), act:a});
  if (seesAll()) {
    const late = [...S.actions.values()].filter(a => canView(a.company) && isOverdue(a) && a.owner !== S.me);
    if (late.length) items.push({u:1, ic:'flag', cls:'bad', t:arCount(late.length, 'إجراء تصحيحي واحد متأخر', 'إجراءان تصحيحيان متأخران', 'إجراءات تصحيحية متأخرة', 'إجراءً تصحيحيًا متأخرًا'),
      s:[...new Set(late.map(a => coName(a.company)))].join('، '), chip:{t:'متأخرة', c:'bad'}, href:'#actions', go:() => { actFilter = 'late'; }});
  }
  const now = new Date(), nx = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  for (const e of [...calendarEvents(now.getFullYear(), now.getMonth()), ...calendarEvents(nx.getFullYear(), nx.getMonth())]) {
    if (e.kind === 'action' || e.kind === 'deadline') continue; // already above as files and actions
    const d = daysTo(e.date); if (d < 0 || d > 7) continue;
    items.push({u:d <= 1 ? 2 : 4, ic:e.kind === 'obligation' ? 'clock' : 'flag', cls:d <= 1 ? 'warn' : 'mute', t:e.title, s:e.sub, href:e.href || '#calendar', chip:{t:d === 0 ? 'اليوم' : 'بعد ' + dayWord(d), c:d <= 1 ? 'warn' : 'mute'}});
  }
  return items.sort((x, y) => x.u - y.u);
}
function attentionCard(cos, p, todo) {
  const items = attentionItems(cos, p, todo), shown = items.slice(0, 6), fwd = language === 'en' ? 'chevR' : 'chev';
  return h('section', {class:'card att'},
    h('div', {class:'att-h'}, h('h3', {}, 'يحتاج انتباهك'), items.length ? h('span', {class:'att-n' + (items.some(x => x.cls === 'bad') ? ' bad' : '')}, String(items.length)) : null),
    items.length ? h('ul', {class:'att-list'}, shown.map(it => h('li', {}, h(it.act ? 'button' : 'a', {class:'att-i', type:it.act ? 'button' : null, href:it.act ? null : it.href,
        onclick:e => { if (it.act) actionDialog(it.act); else if (it.go) it.go(e); }},
      h('span', {class:'att-ic c-' + it.cls, 'aria-hidden':'true'}, icon(it.ic, 18)), h('span', {class:'att-t'}, h('b', {'data-raw':it.raw ? '1' : null}, it.t), it.s ? h('small', {}, it.s) : null),
      it.chip ? h('span', {class:'ac-due ' + it.chip.c}, it.chip.t) : null, h('span', {class:'att-go', 'aria-hidden':'true'}, icon(fwd, 16))))))
      : h('p', {class:'att-ok'}, icon('check', 18), 'لا يوجد ما يحتاج انتباهك الآن'),
    items.length > shown.length ? h('a', {class:'att-more', href:'#calendar'}, 'و' + (items.length - shown.length) + ' أخرى · افتح التقويم') : null);
}
// Side column: the next dates and what happened recently
function upcomingCard() {
  const now = new Date(), today = todayIso(), evs = [];
  for (let k = 0; k < 2; k++) { const t2 = new Date(now.getFullYear(), now.getMonth() + k, 1); evs.push(...calendarEvents(t2.getFullYear(), t2.getMonth())); }
  const next = evs.filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  const mon = mkFmt({month:'short'});
  return h('section', {class:'card side-c'}, h('div', {class:'att-h'}, h('h3', {}, 'المواعيد القادمة'), h('a', {href:'#calendar', class:'side-link'}, 'التقويم')),
    next.length ? h('ul', {class:'up-list'}, next.map(e => { const dt = new Date(e.date + 'T12:00:00'), d = daysTo(e.date);
      return h('li', {}, h(e.href ? 'a' : 'div', {class:'up-i', href:e.href || null},
        h('span', {class:'up-d k-' + e.kind}, h('b', {}, String(dt.getDate())), h('small', {}, mon.format(dt))),
        h('span', {class:'up-t'}, h('b', {'data-raw':e.kind === 'action' ? '1' : null}, e.kind === 'action' ? e.short || e.title : e.title), h('small', {}, h('span', {}, d === 0 ? 'اليوم' : 'بعد ' + dayWord(d)), e.sub ? [' · ', h('span', {}, e.sub)] : null))));
    })) : h('p', {class:'muted small', style:'margin:0'}, 'لا توجد مواعيد قريبة.'));
}
function activityCard(cos) {
  const keys = new Set(cos.map(c => c.key)), list = (S.audit || []).filter(a => !a.company || keys.has(a.company)).slice(0, 5);
  if (!list.length) return null;
  resolveNames(list.map(a => a.by));
  return h('section', {class:'card side-c'}, h('div', {class:'att-h'}, h('h3', {}, 'آخر النشاط')),
    h('ul', {class:'feed'}, list.map(a => h('li', {}, h('i', {class:'ac-av', style:'--h:' + hue(a.by), 'aria-hidden':'true'}, (nameOf(a.by) || '؟').trim()[0]),
      h('span', {}, h('b', {}, nameOf(a.by)), ' ', a.action, a.company && cos.length > 1 ? ' · ' + coName(a.company) : '', h('small', {}, agoFmt(a.at)))))));
}
function homeFocus(cos, p, todo) {
  const out = [], left = leftDays(p);
  // HR representative: their file(s) for the open period
  const mineHr = S.isOwner ? [] : cos.filter(c => roleIn(c.key) === 'hr');
  const single = cos.length === 1 && !seesAll();
  if (mineHr.length && !single) out.push(h('section', {class:'focus'}, h('div', {class:'focus-h'}, h('h3', {}, 'ملفك لشهر ' + periodLabel(p)), h('span', {class:'small muted'}, left >= 0 ? (left === 0 ? 'اليوم آخر موعد' : 'باقي ' + fmtInt(left) + (left === 1 ? ' يوم' : ' أيام')) : 'بعد الموعد بـ' + fmtInt(-left) + ' يوم')),
    h('div', {class:'focus-grid'}, mineHr.map(c => {
      const st = statusOf(p, c.key), pr = fileProgress(p, c.key), sub = S.subs.get(docId(p, c.key)), editing = ['none', 'draft', 'returned'].includes(st);
      return h('a', {class:'fcard', href:'#co-' + c.key, onclick:goFile(c.key, p)},
        h('div', {class:'fcard-top'}, h('div', {class:'pc-logo'}, logoEl(c)), pill(st, c.key)),
        h('b', {class:'fcard-t'}, c.name),
        st === 'returned' && sub?.reviewNote ? h('p', {class:'fcard-note'}, h('strong', {}, 'ملاحظة المراجع:'), ' ', h('span', {'data-raw':'1'}, sub.reviewNote)) : null,
        editing ? h('div', {class:'me-prog'}, h('div', {class:'me-prog-h'}, h('span', {class:'small'}, 'اكتمل ' + pr.done + ' من ' + pr.total + ' أقسام'), pr.errors ? h('span', {class:'small', style:'color:var(--bad)'}, pr.errors + ' ناقص') : h('span', {class:'small', style:'color:var(--ok)'}, 'جاهز للإرسال')),
          h('div', {class:'me-bar'}, h('i', {style:'width:' + (pr.done / pr.total * 100).toFixed(0) + '%'}))) : h('p', {class:'small muted', style:'margin:0'}, st === 'approved' ? 'اعتُمد الملف نهائيًا.' : 'أُرسل ' + (sub?.submittedAt ? daysAgo(sub.submittedAt) : '') + ' وهو قيد المراجعة.'),
        h('span', {class:'fcard-cta'}, editing ? (st === 'none' ? 'ابدأ الإدخال' : st === 'returned' ? 'عدّل وأعد الإرسال' : 'أكمل الملف') : 'عرض الملف', ' ←'));
    }))));
  // company manager: files waiting for endorsement
  const toEndorse = cos.filter(c => canEndorse(c.key) && statusOf(p, c.key) === 'submitted');
  const managerOf = cos.filter(c => roleIn(c.key) === 'manager');
  if (managerOf.length && !single) out.push(h('section', {class:'focus'}, h('div', {class:'focus-h'}, h('h3', {}, toEndorse.length ? 'بانتظار اعتمادك كمدير للشركة' : 'ملفات شركتك'), h('span', {class:'small muted'}, periodLabel(p))),
    h('div', {class:'focus-grid'}, managerOf.map(c => { const st = statusOf(p, c.key), sub = S.subs.get(docId(p, c.key)); resolveNames([sub?.submittedBy]);
      return h('a', {class:'fcard' + (st === 'submitted' ? ' hot' : ''), href:'#co-' + c.key, onclick:goFile(c.key, p)},
        h('div', {class:'fcard-top'}, h('div', {class:'pc-logo'}, logoEl(c)), pill(st, c.key)), h('b', {class:'fcard-t'}, c.name),
        h('p', {class:'small muted', style:'margin:0'}, sub?.submittedAt ? 'أرسله ' + nameOf(sub.submittedBy) + ' · ' + daysAgo(sub.submittedAt) : 'لم يُرسل بعد'),
        h('span', {class:'fcard-cta'}, st === 'submitted' ? 'راجع واعتمد' : 'عرض الملف', ' ←')); }))));
  // owners and group leadership: the group's latest approved picture
  if (seesAll()) out.push(groupOverview());
  return out;
}

/* ================= home: top banner and group overview ================= */
const hijriDayFmt = mkFmt({day:'numeric', month:'long', year:'numeric'}, 'islamic-umalqura');
const dueDayFmt = mkFmt({weekday:'long', day:'numeric', month:'long'});
const shortDayFmt = mkFmt({day:'numeric', month:'long'});
const daysLeftTxt = n => n === 1 ? 'باقي يوم واحد' : n === 2 ? 'باقي يومان' : 'باقي ' + fmtInt(n) + (n <= 10 ? ' أيام' : ' يومًا');
const daysAgoTxt = n => 'انتهت المهلة قبل ' + (n === 1 ? 'يوم واحد' : n === 2 ? 'يومين' : fmtInt(n) + (n <= 10 ? ' أيام' : ' يومًا'));
const filesTxt = n => n === 1 ? 'راجع الملف بانتظار اعتمادك' : n === 2 ? 'راجع ملفين بانتظار اعتمادك' : 'راجع ' + fmtInt(n) + (n <= 10 ? ' ملفات' : ' ملفًا') + ' بانتظار اعتمادك';
// the top of the home page: where this month's files stand, the deadline, and the next step
function homeHero(cos, p) {
  const now = new Date(), left = leftDays(p), dl = deadlineOf(p), late = left < 0, unlocked = !!(cfg().unlocked || {})[p];
  const [py, pm] = p.split('-').map(Number), opened = new Date(py, pm, 1);
  const span = Math.max(1, (dl - opened) / 86400000 + 1), done = Math.min(1, Math.max(0, (now - opened) / 86400000 / span));
  const single = cos.length === 1 && !seesAll(), one = cos[0];
  const hi = h('div', {class:'hero-hi'},
    h('small', {class:'hero-date'}, gregFmt.format(now) + ' · ' + hijriDayFmt.format(now)),
    h('h2', {}, (now.getHours() < 12 ? 'صباح الخير' : 'مساء الخير') + (S.myName ? '، ' + S.myName.split(' ')[0] : '')),
    h('p', {class:'hero-sub'}, single ? 'ملف ' + one.name + ' لشهر ' + periodLabel(p) : 'دورة ' + periodLabel(p) + ' · ' + fmtInt(cos.length) + (cos.length === 1 ? ' شركة' : ' شركات')));
  const due = h('div', {class:'hero-due' + (late ? ' late' : left <= 2 ? ' soon' : '')},
    h('span', {class:'hd-l'}, icon('cal', 15), 'آخر موعد للإرسال'),
    h('b', {class:'hd-d'}, dueDayFmt.format(dl)),
    h('span', {class:'hd-s'}, left > 0 ? daysLeftTxt(left) : left === 0 ? 'اليوم آخر يوم للإرسال' : daysAgoTxt(-left)),
    late && unlocked ? h('span', {class:'hd-chip'}, 'الإدخال المتأخر مفتوح') : null,
    late ? null : h('div', {class:'hd-track', role:'progressbar', 'aria-label':'الوقت المنقضي من مهلة الإرسال', 'aria-valuemin':0, 'aria-valuemax':100, 'aria-valuenow':Math.round(done * 100)}, h('i', {style:'width:' + (done * 100).toFixed(1) + '%'})),
    late ? null : h('span', {class:'hd-tl'}, h('span', {}, 'فُتحت ' + shortDayFmt.format(opened)), h('span', {}, 'الموعد ' + shortDayFmt.format(dl))));
  let body, cta = null;
  if (single) {
    // one company: the file's journey, step by step
    const st = statusOf(p, one.key), mgr = hasManagers(one.key), sub = S.subs.get(docId(p, one.key)), editing = ['none', 'draft', 'returned'].includes(st);
    const steps = ['الإدخال والإرسال', ...(mgr ? ['اعتماد مدير الشركة'] : []), 'الاعتماد النهائي'];
    const at = st === 'approved' ? steps.length : editing ? 0 : st === 'submitted' && mgr ? 1 : steps.length - 1;
    const pr = editing && canEnter(one.key) ? fileProgress(p, one.key) : null;
    body = h('div', {class:'hero-body'},
      h('ol', {class:'hero-steps', 'aria-label':'مراحل الملف'}, steps.map((t, i) => h('li', {class:i < at ? 'done' : i === at ? (st === 'returned' ? 'cur bad' : 'cur') : null, 'aria-current':i === at ? 'step' : null},
        h('span', {class:'hs-n'}, i < at ? icon('check', 14) : fmtInt(i + 1)), h('span', {class:'hs-t'}, t)))),
      st === 'returned' && sub?.reviewNote ? h('p', {class:'hero-note'}, h('b', {}, 'ملاحظة المراجع:'), ' ', h('span', {'data-raw':'1'}, sub.reviewNote))
        : pr ? h('p', {class:'hero-meta'}, 'اكتمل ' + pr.done + ' من ' + pr.total + ' أقسام' + (pr.errors ? ' · ' + pr.errors + ' ناقص' : ''))
        : h('p', {class:'hero-meta'}, statusInfo(st, one.key).t));
    const label = editing && canEnter(one.key) ? (st === 'none' ? 'ابدأ الإدخال' : st === 'returned' ? 'عدّل وأعد الإرسال' : 'أكمل الملف') : canEndorse(one.key) && st === 'submitted' ? 'راجع واعتمد' : 'عرض الملف';
    cta = h('a', {class:'hero-cta', href:'#co-' + one.key, onclick:goFile(one.key, p)}, label, icon(language === 'en' ? 'chevR' : 'chev', 16));
  } else {
    // several companies: each company's file this month
    const appr = cos.filter(c => statusOf(p, c.key) === 'approved').length;
    const waitMe = S.isOwner ? cos.filter(c => { const st = statusOf(p, c.key); return st === 'endorsed' || (st === 'submitted' && !hasManagers(c.key)); }).length : 0;
    body = h('div', {class:'hero-body'},
      h('div', {class:'hp-head'}, h('b', {class:'hp-big'}, fmtInt(appr), h('small', {}, ' / ' + fmtInt(cos.length))), h('span', {}, 'معتمدة نهائيًا')),
      h('div', {class:'hp-cos'}, cos.map(c => { const st = statusOf(p, c.key), si = statusInfo(st, c.key);
        return h('a', {class:'hp-co st-' + st, href:'#co-' + c.key, onclick:goFile(c.key, p), title:c.name + ' — ' + si.t}, h('b', {}, c.name), h('small', {}, si.t)); })));
    if (S.isOwner) cta = h('a', {class:'hero-cta' + (waitMe ? '' : ' soft'), href:'#approvals'}, waitMe ? filesTxt(waitMe) : 'صفحة الاعتمادات', icon(language === 'en' ? 'chevR' : 'chev', 16));
    else if (isGroupViewer()) cta = h('a', {class:'hero-cta soft', href:'#group'}, 'افتح لوحة المجموعة', icon(language === 'en' ? 'chevR' : 'chev', 16));
  }
  if (cta) body.append(cta);
  return h('section', {class:'hero', 'aria-label':'دورة ' + periodLabel(p)}, hi, due, body);
}
// the group's latest approved picture (owners and group leadership)
function groupOverview() {
  const ps = approvedPeriods(), lp = ps[ps.length - 1], pp = ps[ps.length - 2], fwd = language === 'en' ? 'chevR' : 'chev';
  const head = sub => h('div', {class:'go-h'}, h('div', {class:'go-ti'}, h('span', {class:'go-ic'}, icon('group', 20)), h('div', {}, h('h3', {}, 'المجموعة'), h('small', {}, sub))),
    h('a', {class:'go-link', href:'#group'}, 'لوحة المجموعة', icon(fwd, 15)));
  if (!lp) return h('section', {class:'card go'}, head('لا توجد بيانات معتمدة بعد'), h('p', {class:'muted small', style:'margin:0'}, 'تظهر أرقام المجموعة هنا بعد اعتماد أول ملفات الشركات.'));
  const cos = companies(), rows = cos.map(c => ({c, v:S.approved.get(docId(lp, c.key))?.values})).filter(r => r.v);
  const prev = pp ? cos.map(c => S.approved.get(docId(pp, c.key))?.values).filter(Boolean) : [];
  const agg = vs => { const emp = vs.reduce((t, v) => t + (+v.total_employees || 0), 0), sau = vs.reduce((t, v) => t + (+v.saudi_counted || 0), 0);
    return {emp, rate:emp ? sau / emp : null, gap:vs.reduce((t, v) => t + (gapOf(v) || 0), 0), wps:emp ? vs.reduce((t, v) => t + v.wps_compliance * v.total_employees, 0) / emp : null}; };
  const now = agg(rows.map(r => r.v)), before = prev.length ? agg(prev) : null;
  const dlt = (n, b, kind, upGood) => { if (!before || n == null || b == null) return null; const d = n - b;
    if (Math.abs(d) < 1e-9) return h('span', {class:'kd same'}, 'دون تغيير');
    return h('span', {class:'kd ' + ((d > 0) === upGood ? 'good' : 'bad'), title:'مقارنة بـ' + periodLabel(pp)}, (d > 0 ? '▲ ' : '▼ ') + (kind === 'pct' ? Math.abs(d * 100).toFixed(1) + ' نقطة' : fmtInt(Math.abs(d)))); };
  const tile = (l, v, sub, cls, d) => h('div', {class:'go-k'}, h('span', {class:'l'}, l), h('b', {class:cls || null}, v), h('span', {class:'s'}, h('span', {}, sub), d));
  const wpsLow = rows.some(r => r.v.wps_compliance < wpsLimitOf(r.c.key));
  const list = rows.map(r => ({...r, ar:actualRate(r.v), rq:r.v.required_rate ?? null})).sort((a, b) => (a.ar - (a.rq ?? 0)) - (b.ar - (b.rq ?? 0)));
  const top = Math.max(0.1, ...list.map(r => Math.max(r.ar || 0, r.rq || 0))) * 1.15;
  return h('section', {class:'card go'},
    head('آخر بيانات معتمدة · ' + periodLabel(lp) + (rows.length < cos.length ? ' · ' + rows.length + ' من ' + cos.length + ' شركات' : '')),
    h('div', {class:'go-kpis'},
      tile('إجمالي الموظفين', fmtInt(now.emp), 'الشركات المعتمدة', '', dlt(now.emp, before?.emp, 'int', true)),
      tile('نسبة التوطين', fmtPct(now.rate), 'السعوديون المحتسبون', '', dlt(now.rate, before?.rate, 'pct', true)),
      tile('فجوة التوطين', fmtInt(now.gap), now.gap ? 'سعوديون مطلوبون' : 'لا توجد فجوة', now.gap > 0 ? 'bad' : 'ok', dlt(now.gap, before?.gap, 'int', false)),
      tile('حماية الأجور', fmtPct(now.wps), 'متوسط مرجّح', wpsLow ? 'warn' : '', dlt(now.wps, before?.wps, 'pct', true))),
    h('div', {class:'go-bars'},
      h('div', {class:'go-bh'}, h('b', {}, 'التوطين مقابل المطلوب'), h('span', {class:'go-leg', 'aria-hidden':'true'}, h('i', {class:'a'}), 'الفعلي', h('i', {class:'r'}), 'المطلوب')),
      list.map(({c, ar, rq}) => { const low = rq != null && ar < rq;
        return h('a', {class:'go-r' + (low ? ' low' : ''), href:'#co-' + c.key, title:c.name},
          h('span', {class:'go-n'}, c.name),
          h('span', {class:'go-t', 'aria-hidden':'true'}, h('i', {style:'width:' + Math.min(100, ar / top * 100).toFixed(1) + '%'}), rq != null ? h('b', {style:'inset-inline-start:' + (rq / top * 100).toFixed(1) + '%'}) : null),
          h('span', {class:'go-v'}, h('b', {}, fmtPct(ar)), h('small', {}, rq != null ? 'المطلوب ' + fmtPct(rq) : ''))); })));
}
function renderHome(root) {
  const cos = visibleCompanies(), p = openPeriod();
  if (cos.length) root.append(homeHero(cos, p));
  if (!cos.length) {
    root.append(h('div', {class:'card empty'}, h('h3', {}, 'لا توجد لديك صلاحية على أي شركة بعد'), h('p', {}, 'أرسل اسمك' + (S.myName ? ' («' + S.myName + '»)' : '') + ' إلى مدير رأس المال البشري ليضيفك إلى شركتك بالدور المناسب.')));
    return;
  }
  const todo = [];
  for (const co of cos) {
    const st = statusOf(p, co.key);
    if (canEnter(co.key) && !S.isOwner && ['none', 'draft', 'returned'].includes(st)) todo.push([co, st === 'returned' ? 'الملف معاد للتعديل، راجع الملاحظة وأعد الإرسال' : 'أدخل بيانات ' + periodLabel(p) + ' وأرسلها']);
    if (canEndorse(co.key) && st === 'submitted') todo.push([co, 'ملف ' + periodLabel(p) + ' بانتظار اعتمادك كمدير للشركة']);
    if (S.isOwner && (st === 'endorsed' || (st === 'submitted' && !hasManagers(co.key)))) todo.push([co, 'ملف ' + periodLabel(p) + ' بانتظار اعتمادك النهائي']);
  }
  const last = memory().last;
  if (last && last.hash && Date.now() - last.at < 14 * 86400000) root.append(h('a', {class:'resume', href:last.hash}, icon('clock', 16), h('span', {}, 'تابع من حيث توقفت: ', h('b', {}, last.label)), h('span', {class:'resume-go'}, '←')));
  root.append(h('div', {class:'home-cols'},
    h('div', {class:'home-main'}, attentionCard(cos, p, todo), ...homeFocus(cos, p, todo)),
    h('aside', {class:'home-side'}, upcomingCard(), activityCard(cos))));
  if (!seesAll() && cos.length === 1) return; // their only company is already in the file card above
  root.append(h('div', {class:'sec'}, h('h3', {}, 'الشركات'), h('span', {class:'hint'}, icon('chev', 16), 'اضغط على أي شركة لفتح مساحتها · الشريط نسبة التوطين والعلامة البرتقالية المطلوب في قوى')));
  const grid = h('div', {class:'pgrid ctiles'});
  const sameRole = new Set(cos.map(c => myRoleLabel(c.key))).size === 1; // the same role on every card says nothing
  const fwd = language === 'en' ? 'chevR' : 'chev';
  for (const co of cos) {
    const st = statusOf(p, co.key), a = latestApproved(co.key), v = a?.values, si = statusInfo(st, co.key), tg = cfg().targets?.[co.key] || {};
    const ar = v ? actualRate(v) : null, rq = v?.required_rate ?? tg.rate ?? null, g = v ? gapOf(v) : null, wl = wpsLimitOf(co.key), low = ar != null && rq != null && ar < rq;
    const top = Math.max(0.0001, ar || 0, rq || 0) * 1.25; // the meter's scale leaves room past the higher of the two
    const sub = [sameRole ? null : myRoleLabel(co.key), tg.note].filter(Boolean).join(' · ');
    grid.append(h('a', {class:'ctile st-' + st, href:'#co-' + co.key, 'aria-label':co.name + ' — ' + si.t},
      h('div', {class:'ct-head'}, h('div', {class:'ct-logo'}, logoEl(co)), h('span', {class:'pill ' + si.c}, si.t)),
      h('div', {class:'ct-name'}, h('b', {title:co.name}, co.name), h('small', {title:sub || null}, sub || ' ')),
      h('div', {class:'ct-meter' + (v ? '' : ' none')},
        h('div', {class:'ct-mh'}, h('span', {}, 'التوطين'), h('b', {class:low ? 'bad' : null}, ar == null ? '—' : fmtPct(ar)), h('small', {}, rq == null ? '' : 'المطلوب ' + fmtPct(rq, Number.isInteger(+(rq * 100).toFixed(4)) ? 0 : 1))),
        h('div', {class:'ct-bar', 'aria-hidden':'true'}, ar != null ? h('i', {class:low ? 'low' : null, style:'width:' + Math.min(100, ar / top * 100).toFixed(1) + '%'}) : null,
          rq != null ? h('b', {style:'inset-inline-start:' + (rq / top * 100).toFixed(1) + '%'}) : null)),
      h('dl', {class:'ct-stats'},
        h('div', {}, h('dt', {}, 'النطاق'), h('dd', {}, v?.band ? h('span', {class:'ct-band b' + BANDS.indexOf(v.band)}, h('i', {'aria-hidden':'true'}), v.band) : '—')),
        h('div', {}, h('dt', {}, 'حماية الأجور'), h('dd', {class:v && v.wps_compliance < wl ? 'bad' : null}, v ? fmtPct(v.wps_compliance, 0) : '—')),
        h('div', {}, h('dt', {}, 'الفجوة'), h('dd', {class:g > 0 ? 'bad' : null}, v ? fmtInt(g) : '—'))),
      h('div', {class:'ct-foot'}, h('span', {}, a ? 'آخر اعتماد ' + periodLabel(a.period) + (a.sample ? ' (تجريبي)' : '') : 'لا يوجد اعتماد سابق'), h('span', {class:'ct-go'}, 'فتح', icon(fwd, 15)))));
  }
  root.append(grid);
}




/* ================= read a government platform report (cell mapping) ================= */
const colName = c => { let s2 = ''; c++; while (c) { const m = (c - 1) % 26; s2 = String.fromCharCode(65 + m) + s2; c = Math.floor((c - 1) / 26); } return s2; };
const cellValue = (raw, f) => {
  if (raw == null || raw === '') return null;
  if (f.t === 'band') { const b = String(raw).trim(); return BANDS.find(x => b.includes(x)) || null; }
  let txt = typeof raw === 'number' ? raw : toLatin(raw).replace(/ر\.?س|ريال|SAR/gi, '').replace(/[,٬\s%]/g, '');
  const n = typeof txt === 'number' ? txt : (/^-?\d*\.?\d+$/.test(txt) ? +txt : NaN);
  if (isNaN(n)) return null;
  if (f.t === 'pct') return typeof raw === 'string' && raw.includes('%') ? n / 100 : n > 1 ? n / 100 : n;
  return n;
};
async function reportImportDialog(period, key, sec, d, onApplied) {
  const fields = secFields(sec.k).filter(f => !f.admin);
  const mapRef = S.db.doc('importmaps/' + key + '_' + sec.k);
  let saved = null; try { const sn = await mapRef.get(); saved = sn.exists ? sn.data() : null; } catch (e) {}
  let wb = null, sheet = null, grid = [], file = null, active = fields[0]?.k;
  const map = clone(saved?.map || {});
  const body = h('div', {class:'ri-body'});
  const attachCb = h('input', {type:'checkbox', checked:true});
  const fileIn = h('input', {type:'file', accept:'.xlsx,.xls,.csv', onchange:async e => { file = e.target.files[0]; if (!file) return; try { const X = await loadXlsx(); wb = X.read(await file.arrayBuffer(), {type:'array'}); pickSheet(saved?.sheet && wb.SheetNames.includes(saved.sheet) ? saved.sheet : wb.SheetNames[0]); } catch (err2) { toast('تعذّر قراءة الملف'); } }});
  const pickSheet = name => { sheet = name; const X = window.XLSX; grid = X.utils.sheet_to_json(wb.Sheets[name], {header:1, raw:true, defval:''}).slice(0, 60).map(r => r.slice(0, 18)); paint(); };
  const valueOf = k => { const m = map[k]; if (!m || !grid.length || (m.sheet && m.sheet !== sheet)) return null; const f = fields.find(x => x.k === k); return cellValue(grid[m.r]?.[m.c], f); };
  const paint = () => {
    if (!wb) { body.replaceChildren(h('div', {class:'ri-start'}, h('p', {}, 'ارفع تقرير ' + PLATFORMS[sec.attach].name + ' كما تصدّره المنصة (إكسل أو CSV).' + (saved ? ' لديك ربط محفوظ من شهر سابق، وسيُطبّق تلقائيًا.' : ' ثم اختر لكل بند الخلية التي فيها قيمته.')), fileIn)); return; }
    const mapped = new Map(Object.entries(map).filter(([, m]) => !m.sheet || m.sheet === sheet).map(([k, m]) => [m.r + ':' + m.c, k]));
    body.replaceChildren(
      h('div', {class:'ri-cols'},
        h('div', {class:'ri-fields'}, h('b', {}, '١. اختر البند'), fields.map(f => { const v2 = valueOf(f.k);
          return h('button', {type:'button', class:'ri-f' + (active === f.k ? ' on' : '') + (map[f.k] ? ' set' : ''), onclick:() => { active = f.k; paint(); }},
            h('span', {}, f.label), h('small', {}, map[f.k] ? colName(map[f.k].c) + (map[f.k].r + 1) + ' ← ' + (v2 == null ? 'غير مقروءة' : fmtVal(f, v2)) : 'لم تُحدد'));
        })),
        h('div', {class:'ri-grid-w'}, h('div', {class:'ri-grid-h'}, h('b', {}, '٢. اضغط الخلية التي فيها القيمة'), wb.SheetNames.length > 1 ? h('select', {onchange:e => pickSheet(e.target.value)}, wb.SheetNames.map(n => h('option', {value:n, selected:n === sheet ? true : null}, n))) : null),
          h('div', {class:'ri-grid'}, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}), (grid[0] || []).map((_, c) => h('th', {}, colName(c))))),
            h('tbody', {}, grid.map((row, r) => h('tr', {}, h('th', {}, String(r + 1)), row.map((v2, c) => {
              const k = mapped.get(r + ':' + c);
              return h('td', {class:(k ? 'mapped' : '') + (v2 === '' ? ' empty' : ''), title:k ? (fields.find(x => x.k === k)?.label || '') : '', onclick:() => { if (!active) return; map[active] = {sheet, r, c}; const i = fields.findIndex(x => x.k === active); active = fields.slice(i + 1).find(x => !map[x.k])?.k || active; paint(); }}, String(v2).slice(0, 24));
            })))))))),
      h('label', {class:'pref-row'}, attachCb, h('span', {}, 'أرفق هذا الملف كإثبات لقسم ' + PLATFORMS[sec.attach].name)));
  };
  const apply = h('button', {type:'button', class:'primary', onclick:async () => {
    if (!wb) { toast('ارفع ملف التقرير أولًا'); return; }
    let n = 0; for (const f of fields) { const v2 = valueOf(f.k); if (v2 != null) { d.values[f.k] = v2; n++; } }
    try { await mapRef.set({company:key, platform:sec.k, sheet, map, updatedBy:S.me, updatedAt:nowIso()}); } catch (e) {}
    dlg.close();
    onApplied(n);
    if (attachCb.checked && file && S.pdplAck) uploadFiles([file], sec.attach, period, key);
    else if (attachCb.checked && file) toast('عُبّئت ' + n + ' قيمة · لإرفاق الملف وافق على إقرار حماية البيانات في قسم المرفقات');
  }}, 'تعبئة الخانات وحفظ الربط');
  const dlg = h('dialog', {class:'u-dlg ri', 'aria-label':'قراءة تقرير المنصة'}, h('div', {class:'u-form'},
    h('div', {class:'u-dlg-h'}, h('h2', {}, 'قراءة تقرير ' + PLATFORMS[sec.attach].name), h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18))),
    body, h('div', {class:'u-actions'}, apply, h('button', {type:'button', onclick:() => dlg.close()}, 'إلغاء'))));
  dlg.addEventListener('close', () => dlg.remove());
  document.querySelector('.app').append(dlg); paint(); dlg.showModal();
}

function obligationsCard() {
  const list = clone(obligations());
  const rows = h('div', {class:'prof-list'});
  const nextOf = day => { const t = new Date(), today = new Date(t.toDateString()); let d = new Date(t.getFullYear(), t.getMonth(), day); if (d < today) d = new Date(t.getFullYear(), t.getMonth() + 1, day); return dayFmt.format(d); };
  const paintRows = () => rows.replaceChildren(...list.map((o, i) => { const nx = h('small', {class:'ob-next'}, icon('clock', 13), 'القادم: ' + nextOf(o.day || 1));
    return h('div', {class:'ob-row'},
      h('label', {class:'f ob-name'}, 'الالتزام', h('input', {value:o.name, maxlength:80, placeholder:'مثال: سداد اشتراكات التأمينات', oninput:e => { o.name = e.target.value; }})),
      h('label', {class:'f ob-day'}, 'يوم الشهر', h('input', {type:'number', min:1, max:31, value:o.day, oninput:e => { o.day = Math.min(31, Math.max(1, +e.target.value || 1)); nx.lastChild.textContent = 'القادم: ' + nextOf(o.day); }})),
      nx,
      h('button', {type:'button', class:'dlg-x', title:'حذف الالتزام', 'aria-label':'حذف الالتزام', onclick:() => { list.splice(i, 1); paintRows(); }}, icon('trash', 16)));
  }));
  paintRows();
  return h('section', {class:'card'}, h('h2', {}, 'الالتزامات الحكومية الشهرية'), h('p', {class:'sub'}, 'تظهر في التقويم ويصل تذكير لممثلي الموارد البشرية قبلها بثلاثة أيام'), rows,
    h('div', {class:'row', style:'margin-top:10px'}, h('button', {type:'button', onclick:() => { list.push({id:crypto.randomUUID().slice(0, 8), name:'', day:1}); paintRows(); }}, '+ إضافة التزام'),
      h('button', {type:'button', class:'primary', onclick:() => { const n = adminCfg(); n.obligations = list.filter(o => o.name.trim()).map(o => ({id:o.id || crypto.randomUUID().slice(0, 8), name:o.name.trim(), day:o.day})); saveConfig(n, 'حُفظت الالتزامات', ['تعديل الالتزامات الحكومية', null, n.obligations.length + ' التزامات']); }}, 'حفظ')));
}

/* ================= iqama / work permit tracker (optional, personal data) ================= */
const expiriesOn = () => !!cfg().features?.expiries;
function expiryDialog(key, x) {
  const isNew = !x, e0 = x ? clone(x) : {company:key, type:'iqama'};
  const field = (label, input, hint) => h('label', {class:'f'}, label, input, hint ? h('span', {class:'small muted', style:'font-weight:400'}, hint) : null);
  const name = h('input', {maxlength:80, value:e0.name || '', placeholder:'اسم الموظف'});
  const ref = h('input', {maxlength:4, inputmode:'numeric', dir:'ltr', value:e0.ref || '', placeholder:'1234'});
  const type = h('select', {}, [['iqama', 'إقامة'], ['permit', 'رخصة عمل'], ['visa', 'تأشيرة'], ['other', 'أخرى']].map(([k, t2]) => h('option', {value:k, selected:k === e0.type ? true : null}, t2)));
  const exp = h('input', {type:'date', value:e0.expiry || ''});
  const note = h('input', {maxlength:120, value:e0.note || '', placeholder:'مثال: قيد التجديد'});
  const err = h('div', {class:'banner bad', role:'alert', hidden:true});
  const form = h('form', {method:'dialog', class:'u-form', onsubmit:async ev => {
    ev.preventDefault();
    if (name.value.trim().length < 2 || !exp.value) { err.textContent = 'الاسم وتاريخ الانتهاء مطلوبان'; err.hidden = false; return; }
    if (ref.value && !/^\d{4}$/.test(toLatin(ref.value))) { err.textContent = 'آخر 4 أرقام فقط من رقم الإقامة'; err.hidden = false; return; }
    const id = x?.id || crypto.randomUUID();
    const next = {...e0, id, company:key, name:name.value.trim(), ref:toLatin(ref.value), type:type.value, expiry:exp.value, note:note.value.trim(), updatedBy:S.me, updatedAt:nowIso()};
    try { await queue(() => S.db.doc('expiries/' + id).set(next)); S.expiries.set(id, next); toast('حُفظ'); dlg.close(); } catch (e2) { err.textContent = 'تعذّر الحفظ'; err.hidden = false; }
  }},
    h('div', {class:'u-dlg-h'}, h('h2', {}, isNew ? 'إضافة وثيقة' : 'تعديل الوثيقة'), h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18))),
    err, h('div', {class:'u-grid'}, field('الاسم', name), field('آخر 4 أرقام من الإقامة', ref, 'لا تدخل الرقم كاملًا'), field('النوع', type), field('تاريخ الانتهاء', exp)), field('ملاحظة', note),
    h('div', {class:'u-actions'}, h('button', {type:'submit', class:'primary'}, 'حفظ'), h('button', {type:'button', onclick:() => dlg.close()}, 'إلغاء'),
      x ? h('span', {style:'margin-inline-start:auto'}, h('button', {type:'button', class:'danger', onclick:async () => { if (!confirm('حذف الوثيقة؟')) return; await queue(() => S.db.doc('expiries/' + x.id).delete()); S.expiries.delete(x.id); dlg.close(); }}, 'حذف')) : null));
  const dlg = h('dialog', {class:'u-dlg', style:'width:min(32rem,calc(100vw - 32px))', 'aria-label':'وثيقة'}, form);
  dlg.addEventListener('close', () => { dlg.remove(); render(); });
  document.querySelector('.app').append(dlg); dlg.showModal(); name.focus();
}
function renderExpiries(root, key) {
  if (!expiriesOn()) { root.append(emptyState('lock', 'الميزة غير مفعّلة', 'يفعّلها مدير رأس المال البشري من الإدارة ← النظام.')); return; }
  const list = [...S.expiries.values()].filter(x => x.company === key).map(x => ({...x, d:daysTo(x.expiry)})).sort((a, b) => a.d - b.d);
  const canEdit = S.canWrite !== false && (S.isOwner || roleIn(key) === 'hr');
  const typeT = {iqama:'إقامة', permit:'رخصة عمل', visa:'تأشيرة', other:'أخرى'};
  const csvIn = h('input', {type:'file', accept:'.csv,.xlsx', hidden:true, onchange:async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try {
      const X = await loadXlsx(), wb = X.read(await f.arrayBuffer(), {type:'array', cellDates:true});
      const rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header:1, defval:''}).slice(1).filter(r => String(r[0]).trim());
      let n = 0;
      for (const r of rows) {
        const dv = r[3] instanceof Date ? new Date(r[3].getTime() - r[3].getTimezoneOffset() * 60000).toISOString().slice(0, 10) : toLatin(r[3]).trim();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dv)) continue;
        const tp = String(r[2]).includes('رخص') ? 'permit' : String(r[2]).includes('تأشير') ? 'visa' : 'iqama';
        const id = crypto.randomUUID(), rec = {id, company:key, name:String(r[0]).trim().slice(0, 80), ref:toLatin(r[1]).replace(/\D/g, '').slice(-4), type:tp, expiry:dv, note:'', updatedBy:S.me, updatedAt:nowIso()};
        await queue(() => S.db.doc('expiries/' + id).set(rec)); S.expiries.set(id, rec); n++;
      }
      toast('أُضيفت ' + n + ' وثيقة'); render();
    } catch (err2) { toast('تعذّر قراءة الملف'); }
  }});
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {style:'font-size:1.1rem'}, 'الإقامات ورخص العمل'), h('p', {}, 'متابعة تواريخ الانتهاء بالأسماء · يطّلع عليها فريق الشركة ومدير رأس المال البشري فقط')),
    canEdit ? h('div', {class:'row', style:'margin:0;gap:8px'}, h('button', {type:'button', class:'btn-soft', onclick:() => csvIn.click()}, icon('upload', 15), ' استيراد (الاسم، آخر 4 أرقام، النوع، تاريخ الانتهاء)'), csvIn, h('button', {type:'button', class:'primary', onclick:() => expiryDialog(key)}, '+ إضافة')) : null));
  const soon = list.filter(x => x.d <= 30).length, expired = list.filter(x => x.d < 0).length;
  root.append(h('section', {class:'kpis'}, kpi('الوثائق المسجّلة', fmtInt(list.length), 'إقامات ورخص'), kpi('تنتهي خلال 30 يوماً', fmtInt(soon - expired), 'تحتاج تجديدًا', soon - expired ? 'warn' : 'ok'), kpi('منتهية', fmtInt(expired), 'تجاوزت التاريخ', expired ? 'bad' : 'ok')));
  root.append(list.length ? cardTable(h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['الاسم', 'الرقم', 'النوع', 'تاريخ الانتهاء', 'المتبقي', 'ملاحظة', ''].map(t2 => h('th', {}, t2)))),
    h('tbody', {}, list.map(x => h('tr', {}, h('td', {}, x.name), h('td', {class:'mute', dir:'ltr'}, x.ref ? '••••' + x.ref : '—'), h('td', {}, typeT[x.type] || '—'), h('td', {}, x.expiry),
      h('td', {class:x.d < 0 ? 'bad' : x.d <= 30 ? 'warn' : null}, x.d < 0 ? 'منتهية منذ ' + fmtInt(-x.d) + ' يوم' : fmtInt(x.d) + ' يوم'), h('td', {class:'mute'}, x.note || '—'),
      h('td', {}, canEdit ? h('button', {type:'button', class:'link', onclick:() => expiryDialog(key, x)}, 'تعديل') : ''))))))) : emptyState('doc', 'لا توجد وثائق مسجّلة', canEdit ? 'أضف الإقامات ورخص العمل لتصلك التذكيرات قبل انتهائها.' : null));
}

/* ================= compliance calendar ================= */
const DEFAULT_OBLIGATIONS = [{id:'gosi', name:'سداد اشتراكات التأمينات الاجتماعية', day:15}, {id:'wps', name:'رفع ملف حماية الأجور في مدد', day:10}];
const obligations = () => cfg().obligations || DEFAULT_OBLIGATIONS;
let calMonth = null;
function calendarEvents(y, m) {
  const ev = [], ym = y + '-' + pad(m + 1), cos = visibleCompanies(), dim = new Date(y, m + 1, 0).getDate();
  const add = (day, kind, title, sub, href, x = {}) => { if (day >= 1 && day <= dim) ev.push({date:ym + '-' + pad(day), kind, title, sub, href, ...x}); };
  const dlP = new Date(y, m - 1, 1).getFullYear() + '-' + pad(new Date(y, m - 1, 1).getMonth() + 1), sent = cos.filter(c => ['submitted', 'endorsed', 'approved'].includes(statusOf(dlP, c.key))).length;
  add(Math.min(cfg().deadlineDay || 5, dim), 'deadline', 'آخر موعد لإرسال ملف ' + periodLabel(dlP), 'الملفات المرسلة ' + sent + '/' + cos.length,
    S.isOwner ? '#approvals' : cos.length === 1 ? '#co-' + cos[0].key : '#home', {short:'آخر موعد للإرسال'});
  for (const o of obligations()) add(Math.min(o.day, dim), 'obligation', o.name, (o.companies?.length ? o.companies.map(coName).join('، ') : 'كل الشركات'), null, {cos:o.companies || []});
  for (const c of cos) {
    const la = latestApproved(c.key);
    for (const x of la?.certificates || []) if (x.expiry_date?.startsWith(ym)) add(+x.expiry_date.slice(8), 'cert', x.certificate + ' تنتهي', c.name, '#co-' + c.key + '/overview', {short:x.certificate, co:c.key, late:x.expiry_date < todayIso()});
  }
  for (const a of S.actions.values()) if (canView(a.company) && a.due?.startsWith(ym) && ['open', 'progress'].includes(a.status)) add(+a.due.slice(8), 'action', 'استحقاق إجراء: ' + a.title, coName(a.company), '#co-' + a.company + '/actions', {short:a.title, co:a.company, late:isOverdue(a)});
  if (expiriesOn()) { const by = {}; for (const x of S.expiries.values()) if (x.expiry?.startsWith(ym)) { const k = x.expiry + '|' + x.company; by[k] = (by[k] || 0) + 1; }
    for (const [k, n] of Object.entries(by)) { const [dt, co] = k.split('|'); add(+dt.slice(8), 'expiry', fmtInt(n) + (n === 1 ? ' وثيقة تنتهي' : ' وثائق تنتهي'), coName(co), '#co-' + co + '/expiries', {co}); } }
  return ev.sort((a, b) => a.date.localeCompare(b.date));
}
const calNavStyle = () => 'grid';
// Month picker: previous / month (opens a picker) / next, and an optional «today» button.
// o.allowed: Set of 'YYYY-MM' that can be chosen (others are disabled; arrows jump between allowed months)
// o.badge(y, m) → {text, cls, title}: the small tag on each month · o.mark(y, m): the outlined month · o.legend: node under the grid
function monthNav(y, m, go, o = {}) {
  const now = new Date(), ny = now.getFullYear(), nm = now.getMonth(), rtl = language !== 'en';
  const key = (yy, mm) => yy + '-' + pad(mm + 1), parse = k => [+k.slice(0, 4), +k.slice(5, 7) - 1];
  const list = o.allowed ? [...o.allowed].sort() : null, cur = key(y, m);
  const ok = (yy, mm) => !list || o.allowed.has(key(yy, mm));
  const chev = back => icon(back === rtl ? 'chevR' : 'chev', 18); // «back» points to where reading starts
  const near = d => { if (!list) { const t2 = new Date(y, m + d, 1); return [t2.getFullYear(), t2.getMonth()]; } const k = list[list.indexOf(cur) + d]; return k ? parse(k) : null; };
  const prev = near(-1), next = near(1);
  const badge = o.badge || ((yy, mm) => { const n = calendarEvents(yy, mm).length; return {text:n ? String(n) : '–', cls:n ? '' : 'zero', title:n + ' ' + (n === 1 ? 'موعد' : 'مواعيد')}; });
  const mark = o.mark || ((yy, mm) => yy === ny && mm === nm);
  const markLabel = o.markLabel || 'الحالي';
  const pick = (yy, mm) => { pop.open = false; go(yy, mm); };
  const monthBtn = (yy, mm, label, cls) => { const sel = yy === y && mm === m, can = ok(yy, mm), b = can ? badge(yy, mm) : null, mk = mark(yy, mm);
    return h('button', {type:'button', class:cls + (sel ? ' sel' : '') + (mk ? ' cur' : ''), disabled:!can, 'aria-current':sel ? 'true' : null, title:mk ? markLabel : null, onclick:() => pick(yy, mm)},
      h('span', {class:'mp-l'}, label), mk ? h('span', {class:'mp-now'}, markLabel) : null,
      b ? h('small', {class:'mp-n ' + (b.cls || ''), title:b.title || null}, b.text) : h('small', {class:'mp-n zero'}, '–')); };
  const legend = o.legend === undefined ? h('p', {class:'mp-foot'}, h('span', {class:'mp-n'}, '3'), 'عدد المواعيد في الشهر') : o.legend;
  const yMin = list ? parse(list[0])[0] : -Infinity, yMax = list ? parse(list[list.length - 1])[0] : Infinity;
  const panel = h('div', {class:'mp-panel', role:'dialog', 'aria-label':'اختيار الشهر'});
  let py = y;
  const paint = () => {
    if (calNavStyle() === 'grid') {
      panel.replaceChildren(
        h('div', {class:'mp-head'},
          h('button', {type:'button', class:'mp-yb', 'aria-label':'السنة السابقة', disabled:py <= yMin, onclick:() => { py--; paint(); }}, chev(true)),
          h('b', {class:'mp-year'}, String(py)),
          h('button', {type:'button', class:'mp-yb', 'aria-label':'السنة التالية', disabled:py >= yMax, onclick:() => { py++; paint(); }}, chev(false))),
        h('div', {class:'mp-grid'}, MONTHS_AR.map((name, mm) => monthBtn(py, mm, name, 'mp-m'))), legend);
    } else {
      const rows = list ? list.map(parse).reverse() : Array.from({length:13}, (_, k) => { const t2 = new Date(y, m + 6 - k, 1); return [t2.getFullYear(), t2.getMonth()]; });
      panel.replaceChildren(h('div', {class:'mp-list', role:'listbox'}, rows.map(([yy, mm]) => monthBtn(yy, mm, MONTHS_AR[mm] + ' ' + yy, 'mp-row'))), legend);
      requestAnimationFrame(() => panel.querySelector('.mp-row.sel')?.scrollIntoView({block:'center'}));
    }
  };
  const pop = h('details', {class:'mp', ontoggle:() => { if (pop.open) { py = y; paint(); } },
    onkeydown:e => { if (e.key === 'Escape') { e.stopPropagation(); pop.open = false; pop.querySelector('summary').focus(); } }},
    h('summary', {class:'mp-trigger', 'aria-haspopup':'dialog', title:'اختيار الشهر'}, icon('cal', 18), h('span', {class:'mp-t'}, MONTHS_AR[m] + ' ' + y),
      o.tag ? h('span', {class:'mp-tag'}, o.tag) : null, h('span', {class:'mp-caret'}, icon('down', 14))),
    panel);
  // composedPath is fixed when the click starts, so re-rendering inside the panel does not count as an outside click
  if (!S.mpOutside) { S.mpOutside = true; document.addEventListener('click', e => { const d = document.querySelector('.mp[open]'); if (d && !e.composedPath().includes(d)) d.open = false; }); }
  const [ty, tm] = o.todayTarget ? parse(o.todayTarget) : [ny, nm];
  return h('div', {class:'mnav'},
    h('div', {class:'mnav-g'},
      h('button', {type:'button', class:'mnav-arrow', disabled:!prev, onclick:() => prev && go(...prev), 'aria-label':'الشهر السابق', title:'الشهر السابق'}, chev(true)),
      pop,
      h('button', {type:'button', class:'mnav-arrow', disabled:!next, onclick:() => next && go(...next), 'aria-label':'الشهر التالي', title:'الشهر التالي'}, chev(false))),
    o.today === false ? null : h('button', {type:'button', class:'mnav-today', disabled:y === ty && m === tm || !ok(ty, tm), onclick:() => go(ty, tm)}, icon('clock', 16), o.todayLabel || 'اليوم'));
}
// The same picker for a period string ('YYYY-MM') limited to the periods that exist.
function periodNav(p, periods, onPick, o = {}) {
  if (!p) return null;
  const [y, m] = [+p.slice(0, 4), +p.slice(5, 7) - 1];
  return monthNav(y, m, (y2, m2) => onPick(y2 + '-' + pad(m2 + 1)), {today:false, mark:() => false, ...o, allowed:new Set(periods)});
}
const groupPeriodOpts = () => ({
  badge:(yy, mm) => { const k = yy + '-' + pad(mm + 1), all = companies().length, n = companies().filter(c => S.approved.has(docId(k, c.key))).length;
    return {text:n + '/' + all, cls:n === all ? 'full' : '', title:n + ' من ' + all + ' شركات معتمدة'}; },
  legend:h('p', {class:'mp-foot'}, h('span', {class:'mp-n full'}, '5/5'), 'الشركات المعتمدة في الفترة')});
const companyPeriodOpts = key => ({
  badge:(yy, mm) => { const st = statusOf(yy + '-' + pad(mm + 1), key); return {text:'', cls:'dot st-' + st, title:statusInfo(st, key).t}; },
  mark:(yy, mm) => yy + '-' + pad(mm + 1) === openPeriod(), markLabel:'مفتوحة',
  tag:null, today:true, todayLabel:'الفترة المفتوحة', todayTarget:openPeriod(),
  legend:h('p', {class:'mp-foot mp-keys'}, [['approved', 'معتمد'], ['submitted', 'قيد المراجعة'], ['returned', 'معاد'], ['draft', 'مسودة'], ['none', 'لم يبدأ']].map(([st, t2]) => h('span', {}, h('i', {class:'mp-n dot st-' + st}), t2)))});
const CAL_KIND = {deadline:['آخر موعد', 'k-dl', 'inbox'], obligation:['التزام حكومي', 'k-ob', 'clock'], cert:['شهادة', 'k-ce', 'doc'], action:['إجراء تصحيحي', 'k-ac', 'task'], expiry:['إقامات ورخص', 'k-ex', 'people']};
let calSel = null, calCo = 'all', calScroll = false;
const calHidden = () => { try { return new Set(JSON.parse(localStorage.getItem('hcm-cal-hide') || '[]')); } catch (e) { return new Set(); } };
const calSaveHidden = set => { try { localStorage.setItem('hcm-cal-hide', JSON.stringify([...set])); } catch (e) {} };
const calCoOk = e => calCo === 'all' || (e.co ? e.co === calCo : !e.cos?.length || e.cos.includes(calCo));
const calState = e => { const d = daysTo(e.date); return e.late ? 'late' : d < 0 ? 'past' : d === 0 ? 'today' : ''; };
const calWhen = e => { const d = daysTo(e.date);
  if (e.late) return e.kind === 'cert' ? 'منتهية منذ ' + dayWord(-d) : 'متأخر ' + dayWord(-d);
  return d === 0 ? (e.kind === 'cert' ? 'تنتهي اليوم' : 'اليوم') : d > 0 ? 'بعد ' + dayWord(d) : 'قبل ' + dayWord(-d); };
const calCount = n => arCount(n, 'موعد واحد', 'موعدان', 'مواعيد', 'موعدًا');
// .ics for Outlook / Google Calendar: all-day events with a stable id so a new import updates instead of duplicating
function calIcs(evs) {
  const esc = t2 => String(t2 || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const enc = new TextEncoder(), fold = line => { let out = '', cur = '', n = 0; for (const ch of line) { const b = enc.encode(ch).length; if (n + b > 73) { out += cur + '\r\n '; cur = ''; n = 1; } cur += ch; n += b; } return out + cur; };
  const ymd = d2 => d2.replace(/-/g, ''), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const nextDay = d2 => { const t2 = new Date(d2 + 'T12:00:00'); t2.setDate(t2.getDate() + 1); return t2.getFullYear() + pad(t2.getMonth() + 1) + pad(t2.getDate()); };
  const hash = str => [...str].reduce((x, ch) => (x * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HCM Compliance Platform//Calendar//AR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + esc('تقويم الامتثال')];
  for (const e of evs) lines.push('BEGIN:VEVENT', 'UID:' + e.kind + '-' + ymd(e.date) + '-' + hash(e.title + '|' + (e.co || '')) + '@hcm-platform', 'DTSTAMP:' + stamp,
    'DTSTART;VALUE=DATE:' + ymd(e.date), 'DTEND;VALUE=DATE:' + nextDay(e.date), 'SUMMARY:' + esc(e.title), 'DESCRIPTION:' + esc(CAL_KIND[e.kind][0] + (e.sub ? ' · ' + e.sub : '')),
    ...(e.href ? ['URL:' + location.origin + '/' + e.href] : []), 'TRANSP:TRANSPARENT', 'END:VEVENT');
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}
function calExport(hide) {
  const now = new Date(), evs = [];
  for (let k = 0; k < 3; k++) { const t2 = new Date(now.getFullYear(), now.getMonth() + k, 1); evs.push(...calendarEvents(t2.getFullYear(), t2.getMonth())); }
  const list = evs.filter(e => e.date >= todayIso() && !hide.has(e.kind) && calCoOk(e));
  if (!list.length) { toast('لا توجد مواعيد قادمة للتصدير'); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([calIcs(list)], {type:'text/calendar;charset=utf-8'}));
  a.download = 'hcm-calendar-' + todayIso() + '.ics'; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast('نُزّل ملف التقويم. افتحه لإضافة المواعيد إلى Outlook أو Google Calendar');
}
function renderCalendar(root) {
  const now = new Date(); if (!calMonth) calMonth = [now.getFullYear(), now.getMonth()];
  const [y, m] = calMonth, ym = y + '-' + pad(m + 1), first = new Date(y, m, 1), dim = new Date(y, m + 1, 0).getDate(), today = todayIso();
  const hide = calHidden(), cos = visibleCompanies();
  if (calCo !== 'all' && !cos.some(c => c.key === calCo)) calCo = 'all';
  const kinds = Object.keys(CAL_KIND).filter(k2 => k2 !== 'expiry' || expiriesOn());
  const all = calendarEvents(y, m).filter(calCoOk), ev = all.filter(e => !hide.has(e.kind));
  if (!calSel || !calSel.startsWith(ym)) calSel = today.startsWith(ym) ? today : (ev[0]?.date || ym + '-01');
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {}, 'تقويم الامتثال'), h('p', {}, 'المواعيد الحكومية وانتهاء الشهادات واستحقاق الإجراءات')),
    h('div', {class:'cal-tools'}, monthNav(y, m, (y2, m2) => { calMonth = [y2, m2]; calSel = null; render(); }),
      h('button', {type:'button', class:'btn-soft cal-ics', title:'ملف (ics) بمواعيد الأشهر الثلاثة القادمة لـ Outlook أو Google Calendar', onclick:() => calExport(hide)}, icon('download', 16), 'إضافة إلى تقويمي'))));

  // CL3 filters + month summary
  const lateN = ev.filter(e => e.late).length;
  root.append(h('div', {class:'cal-bar'},
    h('div', {class:'cal-kinds', role:'group', 'aria-label':'أنواع المواعيد'}, kinds.map(k2 => { const [t2, c2] = CAL_KIND[k2], off = hide.has(k2), n = all.filter(e => e.kind === k2).length;
      return h('button', {type:'button', class:'cal-k' + (off ? ' off' : ''), 'aria-pressed':off ? 'false' : 'true', title:(off ? 'إظهار ' : 'إخفاء ') + t2,
        onclick:() => { off ? hide.delete(k2) : hide.add(k2); calSaveHidden(hide); render(); }}, h('i', {class:'sw ' + c2}), t2, h('small', {}, fmtInt(n))); })),
    cos.length > 1 ? h('select', {class:'cal-co', 'aria-label':'الشركة', onchange:e => { calCo = e.target.value; render(); }},
      h('option', {value:'all'}, 'كل الشركات'), cos.map(c => h('option', {value:c.key, selected:calCo === c.key ? 'selected' : null}, c.name))) : null,
    h('span', {class:'cal-sum'}, calCount(ev.length) + ' في ' + periodLabel(ym), lateN ? h('b', {class:'cal-late'}, arCount(lateN, 'متأخر واحد', 'متأخران', 'متأخرة', 'متأخرًا')) : null)));

  // CL1 / CL5 month grid (each day is a button that opens its details)
  const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const lead = (first.getDay() + 1) % 7, dayFull = mkFmt({weekday:'long', day:'numeric', month:'long', year:'numeric'});
  const cells = [...Array(lead).fill(null), ...Array.from({length:dim}, (_, i) => i + 1)];
  const grid = h('section', {class:'card cal cal2-grid'}, h('div', {class:'cal-grid'}, days.map((d2, i) => h('div', {class:'cal-dow' + (i === 0 || i === 6 ? ' we' : '')}, d2)),
    cells.map((d2, idx) => { if (!d2) return h('div', {class:'cal-c blank'});
      const dt = ym + '-' + pad(d2), es = ev.filter(e => e.date === dt), col = idx % 7;
      return h('button', {type:'button', class:'cal-c' + (dt === today ? ' today' : '') + (dt === calSel ? ' sel' : '') + (col === 0 || col === 6 ? ' we' : '') + (dt < today ? ' gone' : ''),
        'aria-pressed':dt === calSel ? 'true' : 'false', 'aria-label':dayFull.format(new Date(dt + 'T12:00:00')) + (es.length ? ' · ' + calCount(es.length) : ''),
        onclick:() => { calSel = dt; calScroll = true; render(); }},
        h('span', {class:'cal-n'}, String(d2)),
        h('span', {class:'cal-es'}, es.slice(0, 3).map(e => h('span', {class:'cal-e ' + CAL_KIND[e.kind][1] + (calState(e) ? ' st-' + calState(e) : ''), title:e.title + (e.sub ? ' · ' + e.sub : '')},
          icon(e.late ? 'flag' : CAL_KIND[e.kind][2], 11), h('span', {'data-raw':e.kind === 'action' ? '1' : null}, e.short || e.title)))),
        es.length > 3 ? h('small', {class:'cal-more'}, '+' + (es.length - 3)) : null);
    })));

  // CL2 the chosen day
  const selEv = ev.filter(e => e.date === calSel), dd = daysTo(calSel);
  const evRow = e => h(e.href ? 'a' : 'div', {class:'cal-it' + (e.late ? ' late' : ''), href:e.href || null},
    h('span', {class:'cal-ic ' + CAL_KIND[e.kind][1]}, icon(e.late ? 'flag' : CAL_KIND[e.kind][2], 16)),
    h('span', {class:'cal-it-t'}, h('b', {'data-raw':e.kind === 'action' ? '1' : null}, e.kind === 'action' ? e.short : e.title), h('small', {}, h('span', {}, CAL_KIND[e.kind][0]), e.sub ? [' · ', h('span', {}, e.sub)] : null)),
    h('span', {class:'cal-when ' + (calState(e) || 'soon')}, calWhen(e)));
  const dayCard = h('section', {class:'card cal-day', id:'cal-day'},
    h('div', {class:'cal-day-h'}, h('h3', {}, dayFull.format(new Date(calSel + 'T12:00:00'))), h('small', {}, dd === 0 ? 'اليوم' : dd > 0 ? 'بعد ' + dayWord(dd) : 'قبل ' + dayWord(-dd))),
    selEv.length ? h('div', {class:'cal-its'}, selEv.map(evRow)) : h('p', {class:'cal-none'}, 'لا توجد مواعيد في هذا اليوم.'));

  // CL4 upcoming, grouped
  const from = today > ym + '-01' ? today : ym + '-01', pool = [];
  for (let k = 0; k < 3; k++) { const t2 = new Date(+from.slice(0, 4), +from.slice(5, 7) - 1 + k, 1); pool.push(...calendarEvents(t2.getFullYear(), t2.getMonth())); }
  const upc = pool.filter(e => e.date >= from && !e.late && !hide.has(e.kind) && calCoOk(e));
  const lateActs = hide.has('action') ? [] : overdueActions().filter(a => calCoOk({co:a.company})).sort((a, b) => a.due.localeCompare(b.due))
    .map(a => ({date:a.due, kind:'action', title:'استحقاق إجراء: ' + a.title, short:a.title, sub:coName(a.company), href:'#co-' + a.company + '/actions', co:a.company, late:true}));
  const groups = [['late', 'متأخرة', lateActs], ['w', 'خلال 7 أيام', upc.filter(e => daysTo(e.date) <= 6)], ['m', 'خلال 30 يومًا', upc.filter(e => daysTo(e.date) > 6 && daysTo(e.date) <= 30)], ['l', 'لاحقًا', upc.filter(e => daysTo(e.date) > 30)]];
  const mon = mkFmt({month:'short'}); let budget = 14; const total = groups.reduce((t2, g) => t2 + g[2].length, 0);
  const agItem = e => { const dt = new Date(e.date + 'T12:00:00'); return h('li', {}, h(e.href ? 'a' : 'div', {class:'ag-i' + (e.late ? ' late' : ''), href:e.href || null},
    h('span', {class:'up-d k-' + e.kind}, h('b', {}, String(dt.getDate())), h('small', {}, mon.format(dt))),
    h('span', {class:'up-t'}, h('b', {'data-raw':e.kind === 'action' ? '1' : null}, e.kind === 'action' ? e.short : e.title), h('small', {}, h('span', {}, CAL_KIND[e.kind][0]), e.sub ? [' · ', h('span', {}, e.sub)] : null)),
    h('span', {class:'cal-when ' + (calState(e) || 'soon')}, calWhen(e)))); };
  const agenda = h('section', {class:'card cal-ag'}, h('h3', {}, 'المواعيد القادمة'),
    total ? groups.filter(g => g[2].length).map(([k2, t2, list]) => { const shown = list.slice(0, Math.max(0, budget)); budget -= shown.length; if (!shown.length) return null;
      return h('div', {}, h('p', {class:'ag-grp ' + k2}, h('span', {}, t2), h('small', {}, fmtInt(list.length))), h('ul', {class:'ag-list'}, shown.map(agItem))); }) : h('p', {class:'cal-none'}, 'لا توجد مواعيد قادمة.'),
    total > 14 ? h('p', {class:'ag-more'}, '+' + (total - 14) + ' أخرى') : null);

  root.append(h('div', {class:'cal2'}, grid, h('div', {class:'cal2-side'}, dayCard, agenda)));
  if (calScroll) { calScroll = false; setTimeout(() => document.getElementById('cal-day')?.scrollIntoView({behavior:'smooth', block:'nearest'}), 80); }
}

/* ================= corrective actions ================= */
const ACT_SOURCES = [['saudization', 'التوطين'], ['wps', 'حماية الأجور'], ['contracts', 'العقود الموثقة'], ['gosi', 'التأمينات'], ['violations', 'المخالفات'],
  ['professions', 'توطين المهن'], ['certs', 'الشهادات'], ['expiries', 'الإقامات والرخص'], ['other', 'أخرى']];
const ACT_STATUS = {open:['مفتوح', 'p-warn'], progress:['قيد التنفيذ', 'p-info'], done:['مكتمل', 'p-ok'], cancelled:['ملغى', 'p-mute']};
const todayIso = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const isOverdue = a => ['open', 'progress'].includes(a.status) && a.due && a.due < todayIso();
const overdueActions = () => [...S.actions.values()].filter(a => canView(a.company) && isOverdue(a));
const canManageActions = key => S.canWrite !== false && (S.isOwner || ['hr', 'manager'].includes(roleIn(key)));
function assignees(key) {
  const a = access()[key] || {managers:[], hr:[]};
  const ids = [...new Set([...a.managers, ...a.hr, ...(cfg().admins || []), ...(U.list || []).filter(u => u.role === 'owner' && !u.disabled).map(u => u.id), S.me])];
  resolveNames(ids);
  return ids;
}
function actionDialog(act, prefill = {}) {
  const isNew = !act, key0 = act?.company || prefill.company || visibleCompanies().find(c => canManageActions(c.key))?.key;
  const a = act ? clone(act) : {company:key0, source:prefill.source || 'other', title:prefill.title || '', period:prefill.period || null, status:'open', due:'', owner:'', description:prefill.description || '', updates:[]};
  const field = (label, input, hint) => h('label', {class:'f'}, label, input, hint ? h('span', {class:'small muted', style:'font-weight:400'}, hint) : null);
  const coSel = h('select', {disabled:!isNew}, visibleCompanies().filter(c => canManageActions(c.key) || c.key === a.company).map(c => h('option', {value:c.key, selected:c.key === a.company ? true : null}, c.name)));
  const ownerSel = h('select', {});
  const paintOwners = async () => {
    const ids = assignees(coSel.value), need = ids.filter(id => id !== S.me && !S.names.has(id));
    if (need.length && S.user) { try { const ps = await S.user.profiles(need); for (const id of need) S.names.set(id, (ps && ps[id] && ps[id].name) || 'مستخدم'); } catch (e) {} }
    const keep = ownerSel.value || a.owner;
    ownerSel.replaceChildren(h('option', {value:''}, 'اختر المسؤول'), ...ids.map(id => h('option', {value:id, selected:id === keep ? true : null}, nameOf(id).replace(' (أنت)', '') + (id === S.me ? ' (أنت)' : ''))));
  };
  paintOwners(); coSel.addEventListener('change', paintOwners);
  const title = h('input', {maxlength:140, value:a.title, required:true, placeholder:'مثال: توظيف سعوديين لسد فجوة التوطين'});
  const src = h('select', {}, ACT_SOURCES.map(([k, t2]) => h('option', {value:k, selected:k === a.source ? true : null}, t2)));
  const due = h('input', {type:'date', value:a.due || ''});
  const status = h('select', {hidden:true, 'aria-hidden':'true', tabindex:-1}, Object.entries(ACT_STATUS).map(([k, [t2]]) => h('option', {value:k, selected:k === a.status ? true : null}, t2)));
  // status as four buttons instead of a dropdown (the hidden select keeps the saving code unchanged)
  const statusSeg = h('div', {class:'act-seg', role:'radiogroup', 'aria-label':'الحالة'}, Object.entries(ACT_STATUS).map(([k, [t2]]) =>
    h('button', {type:'button', role:'radio', class:'s-' + k, 'aria-checked':k === a.status ? 'true' : 'false', onclick:e => { status.value = k; for (const b2 of statusSeg.children) b2.setAttribute('aria-checked', b2 === e.currentTarget ? 'true' : 'false'); }}, h('i', {'aria-hidden':'true'}), t2)));
  const plusDays = n => { const t2 = new Date(); t2.setDate(t2.getDate() + n); return t2.getFullYear() + '-' + pad(t2.getMonth() + 1) + '-' + pad(t2.getDate()); };
  const monthEnd = () => { const t2 = new Date(); const e2 = new Date(t2.getFullYear(), t2.getMonth() + 1, 0); return e2.getFullYear() + '-' + pad(e2.getMonth() + 1) + '-' + pad(e2.getDate()); };
  const desc = h('textarea', {rows:3, placeholder:'الخطوات المطلوبة والهدف'}, a.description || '');
  const upd = h('textarea', {rows:2, placeholder:'أضف تحديثًا على سير الإجراء (اختياري)'});
  const err = h('div', {class:'banner bad', role:'alert', hidden:true});
  const save = h('button', {type:'submit', class:'primary'}, isNew ? 'إنشاء الإجراء' : 'حفظ');
  resolveNames((a.updates || []).map(u2 => u2.by));
  const form = h('form', {method:'dialog', class:'u-form', onsubmit:async e => {
    e.preventDefault(); err.hidden = true;
    if (title.value.trim().length < 3) { err.textContent = 'اكتب عنوان الإجراء'; err.hidden = false; return; }
    if (!ownerSel.value) { err.textContent = 'اختر المسؤول عن التنفيذ'; err.hidden = false; return; }
    if (!due.value) { err.textContent = 'حدد تاريخ الاستحقاق'; err.hidden = false; return; }
    save.disabled = true;
    const id = act?.id || crypto.randomUUID();
    const next = {...a, id, company:coSel.value, title:title.value.trim(), source:src.value, due:due.value, status:status.value, owner:ownerSel.value, description:desc.value.trim(), updatedAt:nowIso(), updatedBy:S.me};
    if (isNew) next.createdAt = nowIso();
    if (upd.value.trim() || (act && act.status !== status.value)) next.updates = [...(a.updates || []), {at:nowIso(), by:S.me, text:upd.value.trim() || ('تغيّرت الحالة إلى «' + ACT_STATUS[status.value][0] + '»'), status:status.value}];
    if (status.value === 'done' && act?.status !== 'done') next.closedAt = nowIso();
    try {
      await queue(() => S.db.doc('actions/' + id).set(clone(next)));
      S.actions.set(id, next);
      logEvent(isNew ? 'إنشاء إجراء تصحيحي' : 'تحديث إجراء تصحيحي', next.company, next.period, next.title + ' · ' + ACT_STATUS[next.status][0]);
      toast(isNew ? 'أُنشئ الإجراء وأُبلغ المسؤول' : 'حُفظ الإجراء'); dlg.close();
    } catch (e2) { err.textContent = 'تعذّر الحفظ، تحقق من صلاحيتك'; err.hidden = false; save.disabled = false; }
  }},
    h('div', {class:'u-dlg-h'}, h('h2', {}, isNew ? 'إجراء تصحيحي جديد' : 'الإجراء التصحيحي'), h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18))),
    err,
    h('div', {class:isNew ? 'act-dlg-one' : 'act-dlg-grid'},
      h('div', {class:'act-dlg-main'}, field('العنوان', title),
        isNew ? null : h('div', {class:'f'}, 'الحالة', statusSeg, status),
        h('div', {class:'u-grid'}, field('الشركة', coSel), field('المجال', src), field('المسؤول عن التنفيذ', ownerSel),
          h('div', {class:'f'}, 'تاريخ الاستحقاق', due, h('div', {class:'act-quick'}, [['+7 أيام', () => plusDays(7)], ['+14 يومًا', () => plusDays(14)], ['نهاية الشهر', monthEnd]].map(([t2, fn]) =>
            h('button', {type:'button', onclick:() => { due.value = fn(); }}, t2))))),
        field('الوصف', desc)),
      isNew ? null : h('aside', {class:'act-dlg-side'},
        h('div', {class:'act-log2'}, h('b', {}, 'سير الإجراء'), (a.updates || []).length ? h('ol', {}, a.updates.slice().reverse().map(u2 => h('li', {class:'st-' + (u2.status || 'open')}, h('span', {}, nameOf(u2.by) + ' · ' + agoFmt(u2.at)), h('p', {}, u2.text))))
          : h('p', {class:'muted small'}, 'لا توجد تحديثات بعد.')),
        field('تحديث جديد', upd))),
    h('div', {class:'u-actions'}, save, h('button', {type:'button', onclick:() => dlg.close()}, 'إلغاء'),
      act && (S.isOwner || act.createdBy === S.me) ? h('span', {style:'margin-inline-start:auto'}, h('button', {type:'button', class:'danger', onclick:async () => { if (!confirm('حذف هذا الإجراء نهائيًا؟')) return; try { await queue(() => S.db.doc('actions/' + act.id).delete()); S.actions.delete(act.id); logEvent('حذف إجراء تصحيحي', act.company, null, act.title); dlg.close(); } catch (e2) { toast('تعذّر الحذف'); } }}, 'حذف')) : null));
  const dlg = h('dialog', {class:'u-dlg' + (isNew ? '' : ' wide'), 'aria-label':'إجراء تصحيحي'}, form);
  dlg.addEventListener('close', () => { dlg.remove(); render(); });
  document.querySelector('.app').append(dlg); dlg.showModal(); (isNew ? title : statusSeg.querySelector('[aria-checked="true"]') || title).focus();
}
const dayWord = n => n === 1 ? 'يوم واحد' : n === 2 ? 'يومين' : n <= 10 ? n + ' أيام' : n + ' يومًا';
// When it is due, said the way people say it: «متأخر 6 أيام», «بعد 3 أيام», «يستحق اليوم».
const dueInfo = a => {
  if (a.status === 'done') return {t:'اكتمل', c:'ok'};
  if (a.status === 'cancelled') return {t:'ملغى', c:'mute'};
  if (!a.due) return {t:'بلا موعد', c:'mute'};
  const d = daysTo(a.due);
  return d < 0 ? {t:'متأخر ' + dayWord(-d), c:'bad'} : d === 0 ? {t:'يستحق اليوم', c:'warn'} : {t:'بعد ' + dayWord(d), c:d <= 7 ? 'warn' : 'mute'};
};
const hue = id => { let x = 0; for (const ch of String(id || '')) x = (x * 31 + ch.charCodeAt(0)) % 360; return x; };
const ownerTag = id => h('span', {class:'ac-owner'}, h('i', {class:'ac-av', style:'--h:' + hue(id), 'aria-hidden':'true'}, (nameOf(id) || '؟').trim()[0]), nameOf(id));
const srcName = a => (ACT_SOURCES.find(x => x[0] === a.source) || [0, 'أخرى'])[1];
function actionCard(a, showCo, opts = {}) {
  const late = isOverdue(a), di = dueInfo(a), [st, cls] = ACT_STATUS[a.status] || ['—', 'p-mute'], last = (a.updates || []).slice(-1)[0];
  resolveNames([a.owner]);
  const card = h('button', {type:'button', class:'act-card2' + (late ? ' late' : '') + (a.status === 'cancelled' ? ' muted' : ''), 'data-id':a.id, onclick:() => actionDialog(a),
    draggable:opts.drag ? 'true' : null,
    ondragstart:opts.drag ? e => { e.dataTransfer.setData('text/plain', a.id); e.dataTransfer.effectAllowed = 'move'; card.classList.add('dragging'); } : null,
    ondragend:opts.drag ? () => card.classList.remove('dragging') : null},
    h('div', {class:'ac-top'}, h('span', {class:'ac-src'}, srcName(a)), h('span', {class:'ac-due ' + di.c}, icon(late ? 'flag' : di.c === 'ok' ? 'check' : 'clock', 13), di.t)),
    h('b', {class:'ac-t', 'data-raw':'1'}, a.title),
    showCo ? h('span', {class:'ac-co'}, icon('building', 13), coName(a.company)) : null,
    last ? h('p', {class:'ac-last'}, h('span', {}, agoFmt(last.at) + ' · '), last.text) : a.description ? h('p', {class:'ac-last'}, a.description) : null,
    h('div', {class:'ac-foot'}, ownerTag(a.owner), opts.status ? h('span', {class:'pill ' + cls}, st) : null,
      (a.updates || []).length ? h('span', {class:'ac-n', title:a.updates.length + ' تحديث'}, icon('chat', 13), String(a.updates.length)) : null));
  return card;
}
let actFilter = 'all', actQ = '', actCo = '', actOwner = '', actSrc = '';
let actView = (() => { try { return localStorage.getItem('hcm-act-view') === 'list' ? 'list' : 'board'; } catch (e) { return 'board'; } })();
const actSoon = a => ['open', 'progress'].includes(a.status) && a.due && !isOverdue(a) && daysTo(a.due) <= 7;
function actionsBoard(root, list, showCo, newBtn) {
  const counts = {open:list.filter(a => ['open', 'progress'].includes(a.status)).length, late:list.filter(isOverdue).length, soon:list.filter(actSoon).length, done:list.filter(a => a.status === 'done').length};
  root.append(h('div', {class:'act-tiles', role:'group', 'aria-label':'تصفية الإجراءات'}, [['open', 'مفتوحة', 'قيد المتابعة', 'task'], ['late', 'متأخرة', 'تجاوزت الاستحقاق', 'flag'], ['soon', 'خلال 7 أيام', 'تستحق قريبًا', 'clock'], ['done', 'مكتملة', 'منذ البداية', 'check']].map(([k, t2, sub, ic]) =>
    h('button', {type:'button', class:'act-tile t-' + k + (actFilter === k ? ' on' : '') + (counts[k] ? '' : ' zero'), 'aria-pressed':actFilter === k ? 'true' : 'false', title:actFilter === k ? 'إلغاء التصفية' : 'عرض ' + t2 + ' فقط', onclick:() => { actFilter = actFilter === k ? 'all' : k; render(); }},
      h('span', {class:'at-ic'}, icon(ic, 18)), h('span', {class:'at-t'}, h('small', {}, t2), h('b', {}, fmtInt(counts[k]))), h('em', {}, sub)))));
  const owners = [...new Set(list.map(a => a.owner).filter(Boolean))]; resolveNames(owners);
  const sel = (val, set, opts, all) => h('select', {class:'act-sel' + (val ? ' on' : ''), 'aria-label':all, onchange:e => { set(e.target.value); render(); }}, h('option', {value:''}, all), opts.map(([v, t2]) => h('option', {value:v, selected:v === val ? true : null}, t2)));
  const box = h('div', {class:'act-box'});
  const q = h('input', {type:'search', class:'act-q', placeholder:'ابحث في الإجراءات', 'aria-label':'ابحث في الإجراءات', value:actQ, oninput:e => { actQ = e.target.value; paint(); }});
  const filtered = actFilter !== 'all' || actCo || actOwner || actSrc || actQ;
  root.append(h('div', {class:'act-bar2'},
    h('div', {class:'act-filters'}, h('label', {class:'act-qw'}, icon('search', 16), q),
      showCo ? sel(actCo, v => actCo = v, visibleCompanies().map(c => [c.key, c.name]), 'كل الشركات') : null,
      sel(actOwner, v => actOwner = v, [['me', 'إجراءاتي'], ...owners.filter(o => o !== S.me).map(o => [o, nameOf(o)])], 'كل المسؤولين'),
      sel(actSrc, v => actSrc = v, ACT_SOURCES, 'كل المجالات'),
      filtered ? h('button', {type:'button', class:'link act-clear', onclick:() => { actFilter = 'all'; actCo = actOwner = actSrc = actQ = ''; render(); }}, icon('x', 14), 'مسح التصفية') : null),
    h('div', {class:'act-bar-a'},
      h('div', {class:'act-view', role:'group', 'aria-label':'طريقة العرض'}, [['board', 'لوحة', 'grid'], ['list', 'قائمة', 'doc']].map(([k, t2, ic]) =>
        h('button', {type:'button', 'aria-pressed':actView === k ? 'true' : 'false', onclick:() => { actView = k; try { localStorage.setItem('hcm-act-view', k); } catch (e) {} render(); }}, icon(ic, 15), t2))),
      newBtn)), box);
  const paint = () => {
    const ql = actQ.trim();
    const shown = list.filter(a => (actFilter === 'all' || (actFilter === 'late' ? isOverdue(a) : actFilter === 'soon' ? actSoon(a) : actFilter === 'done' ? a.status === 'done' : ['open', 'progress'].includes(a.status)))
      && (!actCo || a.company === actCo) && (!actOwner || a.owner === (actOwner === 'me' ? S.me : actOwner)) && (!actSrc || a.source === actSrc)
      && (!ql || (a.title + ' ' + (a.description || '') + ' ' + coName(a.company) + ' ' + nameOf(a.owner)).includes(ql)))
      .sort((x, y) => (isOverdue(y) - isOverdue(x)) || String(x.due || '9').localeCompare(String(y.due || '9')));
    if (!shown.length) { box.replaceChildren(emptyState('task', list.length ? 'لا توجد إجراءات تطابق التصفية' : 'لا توجد إجراءات بعد', list.length ? 'غيّر التصفية أو امسحها لعرض كل الإجراءات.' : 'أنشئ إجراءً تصحيحيًا عند وجود مؤشر دون المطلوب، وتابعه حتى يكتمل.')); return; }
    if (actView === 'list') { box.replaceChildren(actionsTable(shown, showCo)); return; }
    box.replaceChildren(h('div', {class:'act-board'}, [['open', 'مفتوح'], ['progress', 'قيد التنفيذ'], ['done', 'مكتمل']].map(([k, t2]) => {
      const items = shown.filter(a => k === 'done' ? ['done', 'cancelled'].includes(a.status) : a.status === k);
      const col = h('section', {class:'act-col c-' + k, 'aria-label':t2,
        ondragover:e => { e.preventDefault(); col.classList.add('over'); }, ondragleave:e => { if (!col.contains(e.relatedTarget)) col.classList.remove('over'); },
        ondrop:e => { e.preventDefault(); col.classList.remove('over'); moveAction(e.dataTransfer.getData('text/plain'), k); }},
        h('header', {}, h('i', {class:'act-dot', 'aria-hidden':'true'}), h('b', {}, t2), h('span', {class:'act-cnt'}, String(items.length))),
        h('div', {class:'act-col-b'}, items.length ? items.map(a => actionCard(a, showCo, {drag:canManageActions(a.company)})) : h('p', {class:'act-col-e'}, 'اسحب بطاقة إلى هنا لتغيير حالتها')));
      return col;
    })));
  };
  paint();
}
// Drag a card to another column: same as changing the status in the dialog (recorded in the action's history).
async function moveAction(id, status) {
  const a = S.actions.get(id); if (!a || a.status === status || (status === 'done' && a.status === 'cancelled') || !canManageActions(a.company)) return;
  const next = {...clone(a), status, updatedAt:nowIso(), updatedBy:S.me, updates:[...(a.updates || []), {at:nowIso(), by:S.me, text:'تغيّرت الحالة إلى «' + ACT_STATUS[status][0] + '»', status}]};
  if (status === 'done') next.closedAt = nowIso();
  try { await queue(() => S.db.doc('actions/' + id).set(clone(next))); S.actions.set(id, next); logEvent('تحديث إجراء تصحيحي', next.company, next.period, next.title + ' · ' + ACT_STATUS[status][0]); toast('نُقل إلى «' + ACT_STATUS[status][0] + '»'); render(); }
  catch (e) { toast('تعذّر تحديث الحالة'); }
}
function actionsTable(list, showCo) {
  return h('div', {class:'tbl act-tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['الإجراء', showCo ? 'الشركة' : null, 'المجال', 'المسؤول', 'الاستحقاق', 'الحالة', 'آخر تحديث'].filter(Boolean).map(t2 => h('th', {}, t2)))),
    h('tbody', {}, list.map(a => { const di = dueInfo(a), [st, cls] = ACT_STATUS[a.status] || ['—', 'p-mute'], last = (a.updates || []).slice(-1)[0];
      return h('tr', {class:(isOverdue(a) ? 'late' : '') + (a.status === 'cancelled' ? ' muted' : ''), tabindex:0, onclick:() => actionDialog(a), onkeydown:e => { if (e.key === 'Enter') actionDialog(a); }},
        h('td', {}, h('b', {'data-raw':'1'}, a.title)), showCo ? h('td', {}, coName(a.company)) : null, h('td', {}, srcName(a)), h('td', {}, ownerTag(a.owner)),
        h('td', {}, h('span', {class:'ac-due ' + di.c}, di.t)), h('td', {}, h('span', {class:'pill ' + cls}, st)), h('td', {class:'muted small'}, last ? agoFmt(last.at) : '—')); }))));
}
function actionsList(root, key) {
  const list = [...S.actions.values()].filter(a => a.company === key);
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {style:'font-size:1.1rem'}, 'الإجراءات التصحيحية'), h('p', {}, 'خطوات معالجة ما دون المطلوب، بمسؤول وتاريخ استحقاق'))));
  actionsBoard(root, list, false, canManageActions(key) ? h('button', {type:'button', class:'primary', onclick:() => actionDialog(null, {company:key})}, '+ إجراء تصحيحي') : null);
}
function renderActionsPage(root) {
  if (!seesAll()) { root.append(emptyState('lock', 'هذه الصفحة لمدير رأس المال البشري وقيادة المجموعة')); return; }
  const list = [...S.actions.values()].filter(a => canView(a.company));
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {}, 'الإجراءات التصحيحية'), h('p', {}, 'كل إجراءات معالجة الامتثال في شركات المجموعة'))));
  actionsBoard(root, list, true, S.isOwner || visibleCompanies().some(c => canManageActions(c.key)) ? h('button', {type:'button', class:'primary', onclick:() => actionDialog(null)}, '+ إجراء تصحيحي') : null);
}

/* ---- compliance matrix: companies × indicators ---- */
function matrixCells(c, a) {
  if (!a) return null;
  const v = a.values, ar = actualRate(v), wl = wpsLimitOf(c.key);
  const profs = a.professions || [], nonP = profs.filter(x => x.status !== 'compliant').length;
  const certs = (a.certificates || []).filter(x => x.expiry_date).map(x => daysTo(x.expiry_date));
  const gosiCov = v.total_employees ? v.gosi_subscribers / v.total_employees : null;
  const exp = (v.iqama_exp_30 || 0) + (v.permits_exp_30 || 0);
  return [
    ['التوطين', fmtPct(ar), v.required_rate == null ? 'na' : ar >= v.required_rate * 1.05 ? 'ok' : ar >= v.required_rate ? 'warn' : 'bad', 'المطلوب ' + fmtPct(v.required_rate)],
    ['حماية الأجور', fmtPct(v.wps_compliance), v.wps_compliance >= wl ? 'ok' : v.wps_compliance >= wl - 0.05 ? 'warn' : 'bad', 'الحد ' + fmtPct(wl, 0)],
    ['العقود الموثقة', fmtPct(v.contracts_documented), v.contracts_documented >= 0.98 ? 'ok' : v.contracts_documented >= 0.95 ? 'warn' : 'bad', ''],
    ['التأمينات', v.gosi_due_sar > 0 ? fmtSar(v.gosi_due_sar) : fmtPct(gosiCov), v.gosi_due_sar > 0 ? 'bad' : gosiCov >= 0.995 ? 'ok' : 'warn', v.gosi_due_sar > 0 ? 'مستحقات' : 'نسبة التسجيل'],
    ['المخالفات', fmtInt(v.open_violations || 0), v.open_violations ? 'bad' : 'ok', ''],
    ['تنتهي خلال 30 يوماً', fmtInt(exp), exp ? 'warn' : 'ok', 'إقامات ورخص'],
    ['توطين المهن', profs.length ? (profs.length - nonP) + '/' + profs.length : '—', !profs.length ? 'na' : nonP ? 'bad' : 'ok', profs.length ? 'ملتزمة' : ''],
    ['الشهادات', certs.length ? (certs.some(d => d < 0) ? 'منتهية' : certs.some(d => d <= 30) ? 'تنتهي قريبًا' : 'سارية') : '—', !certs.length ? 'na' : certs.some(d => d < 0) ? 'bad' : certs.some(d => d <= 30) ? 'warn' : 'ok', '']
  ];
}
function complianceMatrix(rows, p) {
  const heads = ['التوطين', 'حماية الأجور', 'العقود الموثقة', 'التأمينات', 'المخالفات', 'تنتهي خلال 30 يوماً', 'توطين المهن', 'الشهادات'];
  return h('section', {class:'card'}, h('h2', {}, 'مصفوفة الامتثال'), h('p', {class:'sub'}, periodLabel(p) + ' · كل خلية حالة مؤشر في شركة'),
    h('div', {class:'legend'}, [['ok', 'سليم'], ['warn', 'يحتاج انتباه'], ['bad', 'مخالفة أو دون المطلوب'], ['na', 'لا ينطبق']].map(([c2, t2]) => h('span', {}, h('i', {class:'sw mx-' + c2}), t2))),
    h('div', {class:'mx-wrap'}, h('table', {class:'mx mx-main'}, h('thead', {}, h('tr', {}, h('th', {}, 'الشركة'), heads.map(t2 => h('th', {}, t2)), h('th', {}, 'الملاحظات'))),
      h('tbody', {}, rows.map(({c, a}) => { const cells = matrixCells(c, a);
        const srcOf = {'التوطين':'saudization', 'حماية الأجور':'wps', 'العقود الموثقة':'contracts', 'التأمينات':'gosi', 'المخالفات':'violations', 'تنتهي خلال 30 يوماً':'expiries', 'توطين المهن':'professions', 'الشهادات':'certs'};
        const act = (t2, val, cls) => (cls === 'bad' || cls === 'warn') && canManageActions(c.key) && !document.querySelector('.report') ? () => actionDialog(null, {company:c.key, source:srcOf[t2], period:p, title:'معالجة ' + t2 + ' (' + val + ')'}) : null;
        return h('tr', {}, h('th', {scope:'row'}, h('a', {href:'#co-' + c.key}, c.name)), cells ? cells.map(([t2, val, cls, sub]) => h('td', {class:'mx-' + cls + (act(t2, val, cls) ? ' mx-act' : ''), title:t2 + ': ' + val + (sub ? ' · ' + sub : '') + (act(t2, val, cls) ? ' · اضغط لإنشاء إجراء تصحيحي' : ''), onclick:act(t2, val, cls)}, h('b', {}, val), sub ? h('small', {}, sub) : null))
          : h('td', {colspan:heads.length, class:'mx-none'}, 'لم يُعتمد ملف هذه الفترة بعد'),
          cells ? (nb => h('td', {class:'mx-sum'}, nb[0] ? h('span', {class:'ms bad'}, String(nb[0])) : null, nb[1] ? h('span', {class:'ms warn'}, String(nb[1])) : null, !nb[0] && !nb[1] ? h('span', {class:'ms ok'}, '✓') : null))([cells.filter(x => x[2] === 'bad').length, cells.filter(x => x[2] === 'warn').length]) : h('td', {class:'mx-none'}, '—'));
      })))));
}

/* ---- printable report ---- */
function renderReport(root, coKey) {
  const single = coKey ? coByKey(coKey) : null;
  if (single ? !canView(coKey) : !seesAll()) { root.append(emptyState('lock', 'التقرير غير متاح لصلاحيتك')); return; }
  const periods = approvedPeriods().filter(pp => single ? S.approved.has(docId(pp, coKey)) : true).reverse();
  if (!periods.length) { root.append(emptyState('doc', 'لا توجد بيانات معتمدة لإعداد التقرير', 'يُعدّ التقرير من الملفات المعتمدة نهائيًا فقط.')); return; }
  if (!periods.includes(S.dashPeriod)) S.dashPeriod = periods[0];
  const p = S.dashPeriod, cos = single ? [single] : companies();
  const rows = cos.map(c => ({c, a:S.approved.get(docId(p, c.key))})), got = rows.filter(r => r.a), vals = got.map(r => r.a.values);
  const sum = k => vals.reduce((t2, v) => t2 + (+v[k] || 0), 0), emp = sum('total_employees');
  root.append(h('div', {class:'report-bar no-print'},
    crumbs([['الرئيسية', '#home'], single ? [single.name, '#co-' + coKey + '/overview'] : ['لوحة المجموعة', '#group']], h('span', {class:'crumb-cur'}, 'التقرير')),
    h('div', {class:'row', style:'margin:0'}, periodNav(p, periods, v => { S.dashPeriod = v; render(); }, single ? {badge:() => ({text:'', cls:'dot st-approved', title:'معتمد'}), legend:null} : groupPeriodOpts()),
      h('button', {type:'button', class:'primary', onclick:() => window.print()}, icon('print', 16), ' طباعة / حفظ PDF'))));
  const sheet = h('article', {class:'report'});
  sheet.append(h('header', {class:'rp-head'}, h('img', {src:'/brand-logo', alt:'ASG'}),
    h('div', {}, h('h1', {}, 'تقرير امتثال رأس المال البشري'), h('p', {}, (single ? single.name : 'مجموعة السلام القابضة · ' + cos.length + ' شركات') + ' · ' + periodLabel(p))),
    h('div', {class:'rp-meta'}, h('span', {}, 'تاريخ الإعداد'), h('b', {}, dayFmt.format(new Date())))));
  sheet.append(h('section', {class:'kpis rp-kpis'},
    kpi('إجمالي الموظفين', fmtInt(emp), 'قوى'), kpi('نسبة التوطين', fmtPct(emp ? sum('saudi_counted') / emp : null), 'السعوديون المحتسبون'),
    kpi('فجوة التوطين', fmtInt(vals.reduce((t2, v) => t2 + (gapOf(v) || 0), 0)), 'سعوديون مطلوبون'),
    kpi('حماية الأجور', fmtPct(emp ? vals.reduce((t2, v) => t2 + v.wps_compliance * v.total_employees, 0) / emp : null), 'متوسط مرجّح'),
    kpi('مستحقات التأمينات', fmtSar(sum('gosi_due_sar')), 'GOSI')));
  sheet.append(complianceMatrix(rows, p));
  sheet.append(h('section', {class:'card'}, h('h2', {}, 'المؤشرات التفصيلية'),
    h('div', {class:'tbl'}, h('table', {class:'rp-table'}, h('thead', {}, h('tr', {}, h('th', {}, 'المؤشر'), cos.map(c => h('th', {}, c.name)))),
      h('tbody', {}, FIELDS.map(f => h('tr', {}, h('td', {}, f.label), rows.map(({a}) => h('td', {}, a ? fmtVal(f, a.values[f.k]) : '—')))))))));
  const profRows = got.flatMap(({c, a}) => (a.professions || []).map(x => [c.name, x]));
  if (profRows.length) sheet.append(h('section', {class:'card'}, h('h2', {}, 'توطين المهن'),
    h('div', {class:'tbl'}, h('table', {class:'rp-table'}, h('thead', {}, h('tr', {}, ['الشركة', 'المجموعة المهنية', 'النسبة المطلوبة', 'الفعلي من المطلوب', 'الحالة'].map(t2 => h('th', {}, t2)))),
      h('tbody', {}, profRows.map(([cn, x]) => h('tr', {}, h('td', {}, cn), h('td', {}, x.name), h('td', {}, fmtPct(x.rate)), h('td', {}, fmtInt(x.actual_saudis) + ' من ' + fmtInt(x.required_saudis)), h('td', {class:x.status === 'compliant' ? null : 'bad'}, PROF_STATUS[x.status] || '—'))))))));
  const certRows = got.flatMap(({c, a}) => (a.certificates || []).filter(x => x.expiry_date && daysTo(x.expiry_date) <= 60).map(x => [c.name, x]));
  if (certRows.length) sheet.append(h('section', {class:'card'}, h('h2', {}, 'شهادات تنتهي خلال 60 يومًا'),
    h('div', {class:'tbl'}, h('table', {class:'rp-table'}, h('thead', {}, h('tr', {}, ['الشركة', 'الشهادة', 'تاريخ الانتهاء', 'المتبقي'].map(t2 => h('th', {}, t2)))),
      h('tbody', {}, certRows.map(([cn, x]) => { const d2 = daysTo(x.expiry_date); return h('tr', {}, h('td', {}, cn), h('td', {}, x.certificate), h('td', {}, x.expiry_date), h('td', {class:d2 <= 30 ? 'bad' : 'warn'}, d2 < 0 ? 'منتهية' : fmtInt(d2) + ' يوم')); }))))));
  sheet.append(h('footer', {class:'rp-sign'}, ['أعدّه', 'راجعه', 'اعتمده'].map(t2 => h('div', {}, h('span', {}, t2), h('i'), h('small', {}, 'الاسم والتوقيع والتاريخ')))),
    h('p', {class:'rp-note'}, 'أُعدّ هذا التقرير آليًا من البيانات المعتمدة نهائيًا في منصة امتثال رأس المال البشري.'));
  root.append(sheet);
}

/* ================= group dashboard ================= */
// The few things leadership should look at this period, worked out from the approved files.
function groupHighlights(rows, p) {
  const items = [];
  for (const {c, a} of rows) {
    if (!a) { items.push(['info', 'clock', c.name, 'لم يُعتمد ملف ' + periodLabel(p) + ' بعد', c.key]); continue; }
    const v = a.values, ar = actualRate(v), g = gapOf(v);
    if (v.required_rate != null && ar < v.required_rate) items.push(['bad', 'percent', c.name, 'التوطين ' + fmtPct(ar) + ' أقل من المطلوب ' + fmtPct(v.required_rate) + ' · الفجوة ' + fmtInt(g), c.key]);
    if (v.wps_compliance < wpsLimitOf(c.key)) items.push(['bad', 'approvals', c.name, 'حماية الأجور ' + fmtPct(v.wps_compliance) + ' دون الحد ' + fmtPct(wpsLimitOf(c.key), 0), c.key]);
    if (v.gosi_due_sar > 0) items.push(['bad', 'wallet', c.name, 'مستحقات تأمينات ' + fmtSar(v.gosi_due_sar), c.key]);
    if (v.open_violations > 0) items.push(['bad', 'flag', c.name, arCount(v.open_violations, 'مخالفة واحدة مفتوحة', 'مخالفتان مفتوحتان', 'مخالفات مفتوحة', 'مخالفةً مفتوحة'), c.key]);
    const non = (a.professions || []).filter(x => x.status !== 'compliant').length;
    if (non) items.push(['warn', 'people', c.name, arCount(non, 'مهنة واحدة غير ملتزمة بالتوطين', 'مهنتان غير ملتزمتين', 'مهن غير ملتزمة بالتوطين', 'مهنةً غير ملتزمة'), c.key]);
    for (const x of a.certificates || []) { if (!x.expiry_date) continue; const d = daysTo(x.expiry_date);
      if (d <= 30) items.push([d < 0 ? 'bad' : 'warn', 'clock', c.name, x.certificate + (d < 0 ? ' منتهية' : d === 0 ? ' تنتهي اليوم' : ' تنتهي بعد ' + dayWord(d)), c.key]); }
  }
  const low = rows.filter(r => r.a && r.a.values.contracts_documented < 0.98);
  if (low.length) items.push(['warn', 'doc', 'العقود الموثقة', 'أقل من 98% في ' + low.map(r => r.c.name).join('، '), null]);
  const rank = {bad:0, warn:1, info:2};
  items.sort((x, y) => rank[x[0]] - rank[y[0]]);
  const shown = items.slice(0, 8);
  return h('section', {class:'card grp-hl'}, h('div', {class:'att-h'}, h('h2', {}, 'أبرز ما يحتاج متابعة'), items.length ? h('span', {class:'att-n' + (items.some(x => x[0] === 'bad') ? ' bad' : '')}, String(items.length)) : null),
    items.length ? h('ul', {class:'hl-list'}, shown.map(([cls, ic, who, what, key]) => h('li', {}, h(key ? 'a' : 'div', {class:'hl-i', href:key ? '#co-' + key : null},
      h('span', {class:'att-ic c-' + (cls === 'info' ? 'brand' : cls), 'aria-hidden':'true'}, icon(ic, 17)), h('span', {class:'hl-t'}, h('b', {}, who), h('small', {}, what))))))
      : h('p', {class:'att-ok'}, icon('check', 18), 'لا توجد ملاحظات · كل الشركات ضمن المتطلبات في ' + periodLabel(p)),
    items.length > shown.length ? h('p', {class:'small muted', style:'margin:8px 0 0'}, 'و' + (items.length - shown.length) + ' ملاحظات أخرى في المصفوفة أدناه') : null);
}
// Horizontal bars: actual Saudization per company with the required mark; long names stay readable.
function drawHBars(box, data) {
  box.replaceChildren();
  if (!data.length) return;
  const top = Math.max(0.1, ...data.map(d => Math.max(d.act, d.req || 0))) * 1.15;
  box.append(h('div', {class:'hbars'}, data.slice().sort((x, y) => y.act - x.act).map(d => { const low = d.req != null && d.act < d.req;
    return h('div', {class:'hb-row', title:d.full + ' · الفعلي ' + fmtPct(d.act) + (d.req != null ? ' · المطلوب ' + fmtPct(d.req) : '')},
      h('span', {class:'hb-n'}, d.full), h('span', {class:'hb-t'}, h('i', {class:low ? 'low' : null, style:'width:' + (d.act / top * 100).toFixed(1) + '%'}), d.req != null ? h('b', {style:'inset-inline-start:' + (d.req / top * 100).toFixed(1) + '%'}) : null),
      h('span', {class:'hb-v' + (low ? ' bad' : '')}, fmtPct(d.act)), h('small', {class:'hb-r'}, d.req != null ? 'المطلوب ' + fmtPct(d.req, 0) : ''));
  })));
}
function renderGroup(root) {
  if (!seesAll()) { root.append(h('div', {class:'card empty'}, h('h3', {}, 'لوحة المجموعة متاحة لمدير رأس المال البشري وقيادة المجموعة'))); return; }
  const periods = approvedPeriods().slice().reverse();
  if (!periods.length) { root.append(emptyState('group', 'لا توجد بيانات معتمدة بعد', 'تظهر أرقام المجموعة هنا بعد اعتماد ملفات الشركات.', S.isOwner ? h('a', {class:'btn-link', href:'#approvals'}, 'صفحة الاعتمادات ←') : null)); return; }
  if (!periods.includes(S.dashPeriod)) S.dashPeriod = periods[0];
  const p = S.dashPeriod, cos = companies();
  const rows = cos.map(c => ({c, a:S.approved.get(docId(p, c.key))})), got = rows.filter(r => r.a), vals = got.map(r => r.a.values);
  const sum = k => vals.reduce((s, v) => s + (+v[k] || 0), 0), emp = sum('total_employees');
  const wps = emp ? vals.reduce((s, v) => s + v.wps_compliance * v.total_employees, 0) / emp : null;
  const gap = vals.reduce((s, v) => s + (gapOf(v) || 0), 0);
  const atRisk = got.filter(({a:{values:v}, c}) => v.band === 'أحمر' || v.band === 'أخضر منخفض' || v.wps_compliance < wpsLimitOf(c.key)).length;
  const wpsBreach = got.some(({a:{values:v}, c}) => v.wps_compliance < wpsLimitOf(c.key));
  root.append(h('div', {class:'page-h'},
    h('div', {}, h('h2', {}, 'لوحة المجموعة ', h('span', {class:'nowrap'}, '· ' + periodLabel(p)), got.some(r => r.a.sample) ? h('span', {class:'pill p-warn', style:'margin-inline-start:8px;font-size:.75rem;vertical-align:middle'}, 'بيانات تجريبية') : null),
      h('p', {}, fmtInt(atRisk) + ' من ' + fmtInt(got.length) + ' شركات معتمدة تحتاج تدخلاً، وفجوة التوطين ' + fmtInt(gap) + ' موظفاً سعودياً.' + (got.length < cos.length ? ' لم تُعتمد بعد ' + (cos.length - got.length) + ' شركات.' : ''))),
    h('div', {class:'row'}, h('a', {class:'btn-link', href:'#report'}, icon('print', 16), 'تقرير للطباعة'), h('button', {type:'button', onclick:exportWorkbook}, 'تصدير إلى إكسل'),
    periodNav(p, periods, v => { S.dashPeriod = v; render(); }, groupPeriodOpts()))));
  const k = kpi;
  // the same figures for the previous approved period, for the change shown on each tile
  const pp = periods[periods.indexOf(p) + 1], pv = pp ? cos.map(c => S.approved.get(docId(pp, c.key))?.values).filter(Boolean) : [];
  const psum = kk2 => pv.reduce((t2, v) => t2 + (+v[kk2] || 0), 0), pemp = psum('total_employees');
  const prevOf = {emp:pemp, rate:pemp ? psum('saudi_counted') / pemp : null, gap:pv.reduce((t2, v) => t2 + (gapOf(v) || 0), 0), wps:pemp ? pv.reduce((t2, v) => t2 + v.wps_compliance * v.total_employees, 0) / pemp : null, exp:psum('iqama_exp_30') + psum('permits_exp_30'), gosi:psum('gosi_due_sar')};
  const delta = (el, now, before, kind, upGood) => {
    if (!pp || now == null || before == null) return el;
    const d = now - before, txt = kind === 'pct' ? Math.abs(d * 100).toFixed(1) + ' نقطة' : kind === 'sar' ? fmtSar(Math.abs(d)) : fmtInt(Math.abs(d));
    el.append(h('span', {class:'kd ' + (Math.abs(d) < 1e-9 ? 'same' : (d > 0) === upGood ? 'good' : 'bad'), title:'مقارنة بـ' + periodLabel(pp)},
      Math.abs(d) < 1e-9 ? 'دون تغيير' : (d > 0 ? '▲ ' : '▼ ') + txt, h('small', {}, ' عن ' + periodLabel(pp))));
    return el;
  };
  const rateNow = emp ? sum('saudi_counted') / emp : null, expNow = sum('iqama_exp_30') + sum('permits_exp_30');
  root.append(h('section', {class:'kpis grp-kpis', 'aria-label':'مؤشرات المجموعة'},
    delta(k('إجمالي الموظفين', fmtInt(emp), 'الشركات المعتمدة · قوى'), emp, prevOf.emp, 'int', true),
    delta(k('نسبة التوطين', fmtPct(rateNow), 'السعوديون المحتسبون'), rateNow, prevOf.rate, 'pct', true),
    delta(k('فجوة التوطين', fmtInt(gap), 'سعوديون مطلوبون', gap > 0 ? 'bad' : ''), gap, prevOf.gap, 'int', false),
    delta(k('حماية الأجور', fmtPct(wps), 'متوسط مرجّح · مدد', wpsBreach ? 'warn' : ''), wps, prevOf.wps, 'pct', true),
    delta(k('تنتهي خلال 30 يوماً', fmtInt(expNow), 'إقامات ورخص عمل'), expNow, prevOf.exp, 'int', false),
    delta(k('مستحقات التأمينات', fmtSar(sum('gosi_due_sar')), 'GOSI', sum('gosi_due_sar') > 0 ? 'bad' : ''), sum('gosi_due_sar'), prevOf.gosi, 'sar', false)));
  root.append(groupHighlights(rows, p));
  root.append(complianceMatrix(rows, p));
  const scg = scorecardCard(cos.map(c => c.key), false); if (scg) root.append(scg);
  const cell = (t, c) => h('td', {class:c || null}, t);
  root.append(h('section', {class:'card', id:'grp-table'}, h('h2', {}, 'حالة الشركات'), h('p', {class:'sub'}, 'الأرقام المعتمدة فقط · انقر اسم الشركة لفتح مساحتها'),
    h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['الشركة', 'الاعتماد', 'النطاق', 'الموظفون', 'التوطين الفعلي', 'المطلوب', 'الفجوة', 'حماية الأجور', 'العقود الموثقة', 'مستحقات التأمينات', 'مخالفات', 'إقامات 30 يوماً', 'رخص 30 يوماً'].map(t => h('th', {}, t)))),
      h('tbody', {}, rows.map(({c, a}) => {
        const nm = h('td', {}, h('a', {href:'#co-' + c.key, style:'color:var(--accent);text-decoration:none'}, c.name));
        if (!a) return h('tr', {}, nm, h('td', {}, pill(statusOf(p, c.key), c.key)), ...Array.from({length:11}, () => cell('—', 'mute')));
        const v = a.values, ar = actualRate(v), g = gapOf(v), bc = v.band === 'أحمر' ? 'p-bad' : v.band === 'أخضر منخفض' ? 'p-warn' : 'p-ok';
        return h('tr', {}, nm, h('td', {}, pill('approved', c.key)), h('td', {}, h('span', {class:'pill ' + bc}, v.band)), cell(fmtInt(v.total_employees)),
          cell(fmtPct(ar), ar < v.required_rate ? 'bad' : ''), cell(fmtPct(v.required_rate)), cell(fmtInt(g), g > 0 ? 'bad' : ''),
          cell(fmtPct(v.wps_compliance), v.wps_compliance < wpsLimitOf(c.key) ? 'bad' : ''), cell(fmtPct(v.contracts_documented), v.contracts_documented < 1 ? 'warn' : ''),
          cell(fmtSar(v.gosi_due_sar), v.gosi_due_sar > 0 ? 'bad' : ''), cell(fmtInt(v.open_violations), v.open_violations > 0 ? 'bad' : ''),
          cell(fmtInt(v.iqama_exp_30), v.iqama_exp_30 > 0 ? 'warn' : ''), cell(fmtInt(v.permits_exp_30), v.permits_exp_30 > 0 ? 'warn' : ''));
      }))))));
  cardTable(root.lastChild.querySelector('.tbl'));
  const bars = h('div', {class:'chart'}), trend = h('div', {class:'chart'});
  root.append(h('div', {class:'grid2', id:'grp-charts'},
    h('section', {class:'card'}, h('h2', {}, 'التوطين الفعلي مقابل المطلوب'), h('p', {class:'sub'}, periodLabel(p) + ' · الأحمر أقل من المطلوب'),
      h('div', {class:'legend'}, h('span', {}, h('i', {class:'sw', style:'background:var(--accent);opacity:.7'}), 'الفعلي'), h('span', {}, h('i', {class:'sw', style:'background:var(--bad)'}), 'دون المطلوب'), h('span', {}, h('i', {class:'sw', style:'height:2px;background:var(--ink)'}), 'المطلوب')), bars),
    h('section', {class:'card'}, h('h2', {}, 'اتجاه نسبة التوطين'), h('p', {class:'sub'}, 'كل الفترات المعتمدة'),
      h('div', {class:'legend'}, cos.map((c, i) => { const lastP = approvedPeriods().slice().reverse().find(pp2 => S.approved.has(docId(pp2, c.key))), la = lastP && S.approved.get(docId(lastP, c.key));
        return h('span', {}, h('i', {class:'sw', style:'background:' + COLORS[i % COLORS.length]}), c.name, la ? h('b', {class:'lg-v'}, fmtPct(actualRate(la.values))) : null); })), trend)));
  // reading order: charts and the scorecard first, then the detailed table (folded, it repeats the matrix)
  const tableSec = root.querySelector('#grp-table'), chartsRow = root.querySelector('#grp-charts'), scoreSec = root.querySelector('.d-score');
  const det = h('details', {class:'card grp-det'}, h('summary', {}, h('span', {}, icon('down', 16), 'الأرقام التفصيلية لكل شركة'), h('small', {}, 'جدول كامل بالأرقام المعتمدة لـ' + periodLabel(p))));
  tableSec.querySelector('h2').remove(); det.append(...tableSec.childNodes); tableSec.remove();
  root.append(chartsRow); if (scoreSec) root.append(scoreSec); root.append(det);
  requestAnimationFrame(() => {
    drawHBars(bars, got.map(({c, a}) => ({n:c.name, full:c.name, act:actualRate(a.values), req:a.values.required_rate})));
    const ps = approvedPeriods();
    drawLines(trend, ps, cos.map((c, i) => ({name:c.name, color:COLORS[i % COLORS.length], pts:ps.map(pp => { const a = S.approved.get(docId(pp, c.key)); return a ? {p:pp, v:actualRate(a.values)} : null; }).filter(Boolean)})));
  });
}

/* ================= company space ================= */
function renderCompany(root, key) {
  const co = coByKey(key);
  if (!co) { root.append(h('div', {class:'card empty'}, h('h3', {}, 'الشركة غير موجودة'), h('p', {}, h('a', {href:'#home'}, 'العودة للرئيسية')))); return; }
  if (!canView(key)) { root.append(h('div', {class:'card empty'}, h('h3', {}, 'لا تملك صلاحية على ' + co.name), h('p', {}, 'اطلب الصلاحية من مدير رأس المال البشري.'))); return; }
  if (!S.coPeriod) S.coPeriod = openPeriod();
  const st = statusOf(openPeriod(), key);
  const openActs = [...S.actions.values()].filter(a => a.company === key && ['open', 'progress'].includes(a.status)).length;
  const tabs = [['overview', 'نظرة عامة'], ['monthly', 'البيانات الشهرية'], ['actions', 'الإجراءات' + (openActs ? ' (' + openActs + ')' : '')], ...(expiriesOn() && (S.isOwner || roleIn(key)) ? [['expiries', 'الإقامات والرخص']] : []), ['history', 'السجل'], ['team', 'الفريق']];
  const la = latestApproved(key);
  root.append(crumbs([['الرئيسية', '#home']], companySwitcher(key)));
  root.append(h('section', {class:'co-hero'},
    h('div', {class:'co-id'}, h('div', {class:'logo'}, logoEl(co)), h('div', {}, h('h2', {}, co.name), h('div', {class:'row', style:'gap:6px'}, h('span', {class:'pill p-mute plain'}, myRoleLabel(key)), pill(st, key), h('span', {class:'pill p-acc plain'}, periodLabel(openPeriod()))))),
    la ? ring(actualRate(la.values), la.values.required_rate, 110) : null,
    steps(st, key)));
  root.append(h('div', {class:'subtabs', role:'tablist'}, tabs.map(([k, t]) => h('button', {type:'button', role:'tab', 'aria-selected':S.coTab === k ? 'true' : 'false', onclick:async () => { if (S.dirty && S.coTab === 'monthly' && k !== 'monthly' && S.flush) await S.flush(); S.dirty = false; S.coTab = k; render(); }}, t))));
  if (S.coTab === 'monthly') renderMonthly(root, key);
  else if (S.coTab === 'history') renderHistory(root, key);
  else if (S.coTab === 'team') renderTeam(root, key);
  else if (S.coTab === 'actions') actionsList(root, key);
  else if (S.coTab === 'expiries') renderExpiries(root, key);
  else renderOverview(root, key);
}

/* ================= forecasting, simulator, scorecard ================= */
function linFit(ys) { // least squares on index → value
  const n = ys.length; if (n < 2) return null;
  const xm = (n - 1) / 2, ym = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0; ys.forEach((y, i) => { num += (i - xm) * (y - ym); den += (i - xm) ** 2; });
  const slope = den ? num / den : 0; return {slope, at:i => ym + slope * (i - xm)};
}
const nextPeriods = (p, n) => Array.from({length:n}, (_, i) => { const [y, m] = p.split('-').map(Number); const d = new Date(y, m + i, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1); });
function forecastOf(key, field, n = 3) {
  const ps = approvedPeriods().filter(pp => S.approved.has(docId(pp, key))).slice(-6);
  const ys = ps.map(pp => { const v = S.approved.get(docId(pp, key)).values; return field === 'rate' ? actualRate(v) : v[field]; }).filter(v => v != null && !isNaN(v));
  if (ys.length < 3) return null;
  const fit = linFit(ys); const fut = nextPeriods(ps[ps.length - 1], n);
  return {last:ps[ps.length - 1], slope:fit.slope, pts:fut.map((pp, i) => ({p:pp, v:Math.max(0, Math.min(1, fit.at(ys.length + i)))}))};
}
const estBand = (rate, req) => req == null ? null : rate >= req * 1.5 ? 'بلاتيني' : rate >= req * 1.15 ? 'أخضر مرتفع' : rate >= req * 1.05 ? 'أخضر متوسط' : rate >= req ? 'أخضر منخفض' : 'أحمر';
function simulatorCard(v) {
  const st = {hs:0, ls:0, hn:0, ln:0};
  const total0 = +v.total_employees || 0, sc0 = +v.saudi_counted || 0, req = v.required_rate;
  const out = h('div', {class:'sim-out'});
  const num = (k, label) => { const i = h('input', {type:'number', min:0, step:1, value:0, dir:'ltr', oninput:e => { st[k] = Math.max(0, Math.floor(+e.target.value || 0)); paint(); }}); return h('label', {class:'f'}, label, i); };
  const paint = () => {
    const sc = Math.max(0, sc0 + st.hs - st.ls), total = Math.max(sc, total0 + st.hs - st.ls + st.hn - st.ln), rate = total ? sc / total : 0;
    const gap = req == null ? null : Math.max(0, Math.ceil(req * total - 1e-9) - sc);
    const needHigh = req == null ? null : (() => { let k = 0; while (k < 5000 && (sc + k) / (total + k) < req * 1.15) k++; return k; })();
    const band = estBand(rate, req), band0 = estBand(total0 ? sc0 / total0 : 0, req);
    out.replaceChildren(
      h('div', {class:'sim-big'}, h('span', {}, 'نسبة التوطين بعد التغيير'), h('b', {class:req != null && rate < req ? 'bad' : 'ok'}, fmtPct(rate)), h('small', {}, 'الحالية ' + fmtPct(total0 ? sc0 / total0 : 0) + ' · المطلوبة ' + fmtPct(req))),
      h('ul', {class:'fcard-meta'},
        h('li', {}, h('span', {}, 'إجمالي الموظفين'), h('b', {}, fmtInt(total0) + ' ← ' + fmtInt(total))),
        h('li', {}, h('span', {}, 'السعوديون المحتسبون'), h('b', {}, fmtInt(sc0) + ' ← ' + fmtInt(sc))),
        h('li', {}, h('span', {}, 'فجوة التوطين'), h('b', {style:gap ? 'color:var(--bad)' : 'color:var(--ok)'}, gap == null ? '—' : gap ? fmtInt(gap) + ' سعودي' : 'لا توجد')),
        h('li', {}, h('span', {}, 'النطاق التقديري'), h('b', {}, (band0 || '—') + ' ← ' + (band || '—'))),
        needHigh != null ? h('li', {}, h('span', {}, 'للوصول إلى «أخضر مرتفع» تقديريًا'), h('b', {}, needHigh ? 'توظيف ' + fmtInt(needHigh) + ' سعودي إضافي' : 'محقق')) : null));
  };
  paint();
  return h('section', {class:'card dcard d-sim'}, h('div', {class:'dcard-h'}, h('h2', {}, 'محاكي التوطين'), h('p', {class:'sub'}, 'جرّب أثر التوظيف أو المغادرة قبل تنفيذه')),
    h('div', {class:'sim'}, h('div', {class:'sim-in'}, num('hs', 'توظيف سعوديين'), num('ls', 'مغادرة سعوديين'), num('hn', 'توظيف غير سعوديين'), num('ln', 'مغادرة غير سعوديين')), out),
    h('p', {class:'small muted', style:'margin:0'}, 'النطاق تقديري بنسبة التوطين إلى المطلوب، والنطاق الرسمي يُحسب في قوى حسب النشاط والحجم.'));
}
let scoreYear = null;
function scorecardCard(keys, single) {
  const years = [...new Set(approvedPeriods().map(pp => pp.slice(0, 4)))].sort().reverse();
  if (!years.length) return null;
  if (!years.includes(scoreYear)) scoreYear = years[0];
  if (!scorecardCard.key || !keys.includes(scorecardCard.key)) scorecardCard.key = keys[0];
  const key = single ? keys[0] : scorecardCard.key, co = coByKey(key);
  const months = Array.from({length:12}, (_, i) => scoreYear + '-' + pad(i + 1));
  const heads = ['التوطين', 'حماية الأجور', 'العقود الموثقة', 'التأمينات', 'المخالفات', 'تنتهي خلال 30 يوماً', 'توطين المهن', 'الشهادات'];
  const cellsBy = months.map(m => { const a = S.approved.get(docId(m, key)); return a ? matrixCells(co, a) : null; });
  return h('section', {class:'card d-score'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'بطاقة الأداء السنوية'), h('p', {class:'sub'}, 'كل مؤشر عبر أشهر السنة من الملفات المعتمدة')),
      h('div', {class:'row', style:'margin:0'}, single ? null : h('label', {class:'f'}, 'الشركة', h('select', {onchange:e => { scorecardCard.key = e.target.value; render(); }}, keys.map(k => h('option', {value:k, selected:k === key ? true : null}, coName(k))))),
        h('label', {class:'f'}, 'السنة', h('select', {onchange:e => { scoreYear = e.target.value; render(); }}, years.map(y => h('option', {value:y, selected:y === scoreYear ? true : null}, y)))))),
    h('div', {class:'mx-wrap'}, h('table', {class:'mx sc'}, h('thead', {}, h('tr', {}, h('th', {}, 'المؤشر'), months.map((m, j) => h('th', {class:cellsBy[j] ? null : 'e'}, MONTHS_AR[+m.slice(5) - 1].slice(0, 3))))),
      h('tbody', {}, heads.map((t2, i) => h('tr', {}, h('th', {scope:'row'}, t2), cellsBy.map((cells, j) => cells ? h('td', {class:'mx-' + cells[i][2], title:periodLabel(months[j]) + ' · ' + t2 + ': ' + cells[i][1]}, h('b', {}, cells[i][1])) : h('td', {class:'sc-empty e'}, ''))))))));
}
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/* ---- overview dashboard: chart helpers ---- */
const pctOf = (x, max) => max > 0 ? Math.max(0, Math.min(1, x / max)) : 0;
function donutChart(segs, center, sub, size = 168) {
  const r = 62, c = 2 * Math.PI * r, total = segs.reduce((t, x) => t + (x.v || 0), 0);
  const svg = svgEl('svg', {viewBox:'0 0 160 160', width:size, height:size, role:'img', 'aria-label':segs.map(x => x.label + ' ' + fmtInt(x.v)).join('، ')});
  svg.append(svgEl('circle', {cx:80, cy:80, r, fill:'none', 'stroke-width':20, style:'stroke:var(--track)'}));
  let off = 0;
  for (const x of segs) {
    if (!x.v || !total) continue;
    const len = x.v / total * c, gap = segs.filter(y => y.v).length > 1 ? 2 : 0;
    const arc = svgEl('circle', {cx:80, cy:80, r, fill:'none', 'stroke-width':20, transform:'rotate(-90 80 80)',
      'stroke-dasharray':Math.max(0, len - gap) + ' ' + (c - Math.max(0, len - gap)), 'stroke-dashoffset':-off, style:'stroke:' + x.color});
    arc.append(svgEl('title', {}, document.createTextNode(t(x.label) + ': ' + fmtInt(x.v) + ' (' + fmtPct(x.v / total) + ')')));
    svg.append(arc); off += len;
  }
  return h('div', {class:'donut', style:'width:' + size + 'px;height:' + size + 'px'}, svg, h('div', {class:'donut-c'}, h('b', {}, center), h('small', {}, sub)));
}
function ringChart(v, target, label, sub, opts = {}) {
  const r = 34, c = 2 * Math.PI * r, val = v == null ? null : Math.max(0, Math.min(1, v));
  const good = val != null && (target == null || val >= target - 1e-9);
  const near = !good && opts.soft && val != null && val >= 0.95; // close to a 100% target: not alarming
  const color = val == null ? 'var(--line)' : good ? 'var(--ok)' : near ? 'var(--d1)' : (opts.soft ? 'var(--warn)' : 'var(--bad)');
  const svg = svgEl('svg', {viewBox:'0 0 84 84', width:96, height:96, 'aria-hidden':'true'});
  svg.append(svgEl('circle', {cx:42, cy:42, r, fill:'none', 'stroke-width':9, style:'stroke:var(--track)'}));
  if (val) svg.append(svgEl('circle', {cx:42, cy:42, r, fill:'none', 'stroke-width':9, 'stroke-linecap':'round', transform:'rotate(-90 42 42)',
    'stroke-dasharray':(val * c) + ' ' + c, style:'stroke:' + color}));
  if (target != null && target > 0 && target < 1) {
    const ang = target * 2 * Math.PI - Math.PI / 2;
    svg.append(svgEl('line', {x1:42 + 28 * Math.cos(ang), y1:42 + 28 * Math.sin(ang), x2:42 + 41 * Math.cos(ang), y2:42 + 41 * Math.sin(ang), 'stroke-width':2.5, style:'stroke:var(--ink)'}));
  }
  return h('div', {class:'ring-m'},
    h('div', {class:'ring-w'}, svg, h('b', {class:'ring-v'}, v == null ? '—' : fmtPct(v, v >= 0.995 || v === 0 ? 0 : 1))),
    h('div', {}, h('div', {class:'ring-l'}, label), h('div', {class:'ring-s ' + (val == null || near ? '' : good ? 'ok' : opts.soft ? 'warn' : 'bad')}, sub)));
}
function gaugeChart(actual, required) {
  const max = 1;
  const R = 80, cx = 100, cy = 96, arcLen = Math.PI * R;
  const pt = f => [cx - R * Math.cos(Math.PI * f), cy - R * Math.sin(Math.PI * f)];
  const svg = svgEl('svg', {viewBox:'0 0 200 112', class:'gauge-svg', 'aria-hidden':'true'});
  const path = 'M ' + (cx - R) + ' ' + cy + ' A ' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy;
  svg.append(svgEl('path', {d:path, fill:'none', 'stroke-width':16, 'stroke-linecap':'round', style:'stroke:var(--track)'}));
  const f = actual == null ? 0 : Math.max(0, Math.min(1, actual / max));
  const ok = required == null || (actual != null && actual >= required);
  if (f > 0) svg.append(svgEl('path', {d:path, fill:'none', 'stroke-width':16, 'stroke-linecap':'round', 'stroke-dasharray':(f * arcLen) + ' ' + arcLen, style:'stroke:' + (ok ? 'var(--d1)' : 'var(--bad)')}));
  if (required != null) {
    const [x1, y1] = [cx - (R - 14) * Math.cos(Math.PI * required), cy - (R - 14) * Math.sin(Math.PI * required)];
    const [x2, y2] = [cx - (R + 13) * Math.cos(Math.PI * required), cy - (R + 13) * Math.sin(Math.PI * required)];
    svg.append(svgEl('line', {x1, y1, x2, y2, 'stroke-width':3, 'stroke-linecap':'round', style:'stroke:var(--ink)'}));
  }
  return svg;
}
function hBars(items, fmt = fmtInt) {
  const max = Math.max(1, ...items.map(x => x.v || 0));
  return h('div', {class:'hbars'}, items.map(x => h('div', {class:'hbar'},
    h('div', {class:'hbar-h'}, h('span', {}, x.label), h('b', {class:x.cls || null}, x.v ? fmt(x.v) : (x.zero || '0'))),
    h('div', {class:'hbar-t'}, h('i', {style:'width:' + (pctOf(x.v || 0, max) * 100).toFixed(1) + '%;background:' + x.color})),
    x.sub ? h('small', {}, x.sub) : null)));
}

function renderOverview(root, key) {
  const a = latestApproved(key);
  if (!a) { root.append(emptyState('doc', 'لا توجد بيانات معتمدة لهذه الشركة بعد', 'تظهر المؤشرات والرسوم بعد اعتماد أول ملف شهري.',
    canEnter(key) ? h('button', {type:'button', class:'primary', onclick:() => { S.coTab = 'monthly'; render(); }}, 'أدخل بيانات ' + periodLabel(openPeriod())) : null)); return; }
  const v = a.values, ar = actualRate(v), g = gapOf(v), wl = wpsLimitOf(key);
  const total = +v.total_employees || 0, sc = +v.saudi_counted || 0, snc = +v.saudi_not_counted || 0, non = Math.max(0, total - sc - snc);
  const k = kpi;
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {style:'font-size:1.1rem'}, 'آخر بيانات معتمدة ', h('span', {class:'nowrap'}, '· ' + periodLabel(a.period)), a.sample ? h('span', {class:'pill p-warn', style:'margin-inline-start:8px;font-size:.72rem;vertical-align:middle'}, 'تجريبية') : null),
    h('p', {}, a.approvedAt ? 'اعتُمدت في ' + fmtDay(a.approvedAt) : '')), h('div', {class:'row', style:'margin:0;gap:8px'}, canManageActions(key) ? h('button', {type:'button', class:'btn-soft', onclick:() => actionDialog(null, {company:key, period:a.period})}, '+ إجراء تصحيحي') : null, h('a', {class:'btn-link', href:'#report-' + key, onclick:() => { S.dashPeriod = a.period; }}, icon('print', 16), 'تقرير للطباعة'))));
  const expiring = (v.iqama_exp_30 || 0) + (v.permits_exp_30 || 0);
  root.append(h('section', {class:'kpis'},
    k('لون النطاق', v.band || '—', 'قوى', v.band === 'أحمر' ? 'bad' : v.band === 'أخضر منخفض' ? 'warn' : 'ok'),
    k('إجمالي الموظفين', fmtInt(total), 'قوى'),
    k('فجوة التوطين', fmtInt(g), g > 0 ? 'سعوديون مطلوبون' : 'لا توجد فجوة', g > 0 ? 'bad' : 'ok'),
    k('تنتهي خلال 30 يوماً', fmtInt(expiring), 'إقامات ورخص عمل', expiring > 0 ? 'warn' : ''),
    k('مستحقات التأمينات', fmtSar(v.gosi_due_sar), 'GOSI', v.gosi_due_sar > 0 ? 'bad' : '')));

  // early warning from the trend of the last approved months
  const warn = [];
  const fr = forecastOf(key, 'rate'), fw = forecastOf(key, 'wps_compliance');
  if (fr && v.required_rate != null && ar >= v.required_rate) { const hit = fr.pts.find(x => x.v < v.required_rate); if (hit) warn.push('إذا استمر الاتجاه الحالي قد تنزل نسبة التوطين عن المطلوب (' + fmtPct(v.required_rate) + ') في ' + periodLabel(hit.p) + '.'); }
  if (fw && v.wps_compliance >= wl) { const hit = fw.pts.find(x => x.v < wl); if (hit) warn.push('الالتزام بحماية الأجور يتجه للنزول عن الحد (' + fmtPct(wl, 0) + ') في ' + periodLabel(hit.p) + '.'); }
  if (warn.length) root.append(h('div', {class:'banner warn early'}, h('strong', {}, 'تنبيه مبكر:'), h('div', {}, warn.map(w => h('p', {style:'margin:0'}, w))),
    canManageActions(key) ? h('button', {type:'button', class:'btn-soft', style:'margin-inline-start:auto', onclick:() => actionDialog(null, {company:key, source:'saudization', title:'خطة وقائية: ' + warn[0].slice(0, 60)})}, '+ إجراء وقائي') : null));
  const dash = h('div', {class:'dash'});
  root.append(dash);
  const card = (cls, title, sub, ...kids) => h('section', {class:'card dcard ' + (cls || '')}, h('div', {class:'dcard-h'}, h('h2', {}, title), sub ? h('p', {class:'sub'}, sub) : null), ...kids);

  // 1 · workforce composition
  const segs = [
    {label:'سعوديون محتسبون', v:sc, color:'var(--d1)'},
    {label:'سعوديون غير محتسبين', v:snc, color:'var(--d3)'},
    {label:'غير سعوديين', v:non, color:'var(--d2)'}];
  dash.append(card('d-comp', 'تركيبة القوى العاملة', 'حسب قوى · ' + periodLabel(a.period),
    h('div', {class:'comp'}, donutChart(segs, fmtInt(total), 'موظف'),
      h('ul', {class:'dlegend'}, segs.map(x => h('li', {}, h('i', {style:'background:' + x.color}), h('span', {}, x.label),
        h('b', {}, fmtInt(x.v)), h('small', {}, total ? fmtPct(x.v / total, 0) : '—')))))));

  // 2 · saudization gauge
  const ok = v.required_rate == null || (ar != null && ar >= v.required_rate);
  dash.append(card('d-gauge', 'نسبة التوطين', 'الفعلي مقابل المطلوب',
    h('div', {class:'gauge'}, gaugeChart(ar, v.required_rate),
      h('div', {class:'gauge-c'}, h('b', {class:ok ? '' : 'bad'}, fmtPct(ar)), h('small', {}, 'التوطين الفعلي'))),
    h('div', {class:'gauge-foot'},
      h('div', {}, h('span', {}, 'المطلوب'), h('b', {}, v.required_rate == null ? '—' : fmtPct(v.required_rate))),
      h('div', {}, h('span', {}, 'كما في قوى'), h('b', {}, fmtPct(v.qiwa_rate))),
      h('div', {}, h('span', {}, 'الفجوة'), h('b', {class:g > 0 ? 'bad' : 'ok'}, g > 0 ? fmtInt(g) + ' موظف' : 'لا توجد')))));

  // 3 · trend with a 3-month forecast
  const trend = h('div', {class:'chart'}), fc = forecastOf(key, 'rate');
  dash.append(card('d-trend', 'اتجاه التوطين', fc ? 'مع توقع للأشهر الثلاثة القادمة' : 'عبر الفترات المعتمدة',
    h('div', {class:'legend'}, h('span', {}, h('i', {class:'sw', style:'background:var(--d1)'}), 'الفعلي'), fc ? h('span', {}, h('i', {class:'sw', style:'height:2px;background:var(--d2)'}), 'المتوقع') : null, h('span', {}, h('i', {class:'sw', style:'height:2px;background:var(--ink)'}), 'المطلوب')), trend));

  // 4 · compliance rings
  const gosiCov = total ? (+v.gosi_subscribers || 0) / total : null;
  dash.append(card('d-rings', 'مؤشرات الالتزام', 'الخط الأسود على الدائرة هو الحد المطلوب',
    h('div', {class:'rings'},
      ringChart(v.wps_compliance, wl, 'حماية الأجور', 'الحد ' + fmtPct(wl, 0) + ' · مدد'),
      ringChart(v.contracts_documented, 1, 'العقود الموثقة', 'المستهدف 100% · قوى', {soft:true}),
      ringChart(v.medical_coverage ?? null, 1, 'التأمين الطبي', 'المستهدف 100% · الضمان الصحي', {soft:true}),
      ringChart(gosiCov, 1, 'التسجيل في التأمينات', fmtInt(v.gosi_subscribers) + ' من ' + fmtInt(total) + ' موظف', {soft:true}))));

  // 5 · follow-ups
  dash.append(card('d-alerts', 'تحتاج متابعة', 'خلال 30 يوماً القادمة',
    hBars([
      {label:'إقامات تنتهي', v:v.iqama_exp_30 || 0, color:'var(--warn)', sub:'مقيم / أبشر أعمال', zero:'لا يوجد', cls:v.iqama_exp_30 ? 'warn' : 'ok'},
      {label:'رخص عمل تنتهي', v:v.permits_exp_30 || 0, color:'var(--warn)', sub:'قوى', zero:'لا يوجد', cls:v.permits_exp_30 ? 'warn' : 'ok'},
      {label:'مخالفات مفتوحة', v:v.open_violations || 0, color:'var(--bad)', sub:'قوى', zero:'لا يوجد', cls:v.open_violations ? 'bad' : 'ok'}])));

  // 6 · financials
  dash.append(card('d-money', 'الجانب المالي', 'التأمينات الاجتماعية وصندوق هدف',
    hBars([
      {label:'المستحقات والغرامات', v:v.gosi_due_sar || 0, color:'var(--bad)', sub:'التأمينات الاجتماعية', zero:'لا يوجد', cls:v.gosi_due_sar ? 'bad' : 'ok'},
      {label:'دعم هدف المستحق', v:v.hadaf_support_sar || 0, color:'var(--d2)', sub:'هدف', zero:'—'}], fmtSar)));

  // 7 · headcount over time (stacked: saudi counted / others)
  const ps = approvedPeriods().filter(pp => S.approved.has(docId(pp, key))).slice(-12);
  const maxT = Math.max(1, ...ps.map(pp => +S.approved.get(docId(pp, key)).values.total_employees || 0));
  dash.append(card('d-cols', 'تطور عدد الموظفين', 'آخر ' + ps.length + ' فترات معتمدة',
    h('div', {class:'legend'}, h('span', {}, h('i', {class:'sw', style:'background:var(--d1)'}), 'سعوديون محتسبون'), h('span', {}, h('i', {class:'sw', style:'background:var(--d2)'}), 'بقية الموظفين')),
    h('div', {class:'cols'}, ps.map(pp => {
      const x = S.approved.get(docId(pp, key)).values, tt = +x.total_employees || 0, ss = Math.min(tt, +x.saudi_counted || 0);
      return h('div', {class:'colc', title:periodLabel(pp) + ': ' + fmtInt(tt) + ' · ' + fmtInt(ss)},
        h('b', {}, fmtInt(tt)),
        h('div', {class:'col-bar', style:'height:' + (tt / maxT * 100).toFixed(1) + '%'},
          h('i', {style:'flex:' + (tt - ss) + ';background:var(--d2)'}), h('i', {style:'flex:' + ss + ';background:var(--d1)'})),
        h('small', {}, periodLabel(pp).replace(/\s*\d{4}$/, '')));
    }))));

  // professions saudization
  const profs = a.professions || [];
  if (profs.length) {
    const okN = profs.filter(x => x.status === 'compliant').length;
    dash.append(card('d-prof', 'توطين المهن المؤثرة على المنشأة', 'ملتزمة ' + okN + ' من ' + profs.length + ' مهن · الفعلي مقابل المطلوب من السعوديين',
      h('div', {class:'prof-bars'}, profs.map(x => {
        const req = x.required_saudis || 0, act = x.actual_saudis || 0, rem = profRemaining(x), good = x.status === 'compliant';
        return h('div', {class:'prof-bar'},
          h('div', {class:'hbar-h'}, h('span', {}, h('b', {style:'font-size:.92rem'}, x.name), h('small', {class:'muted'}, ' · المطلوبة ' + (x.rate == null ? '—' : fmtPct(x.rate, 0)))),
            h('span', {class:'pill ' + (good ? 'p-ok' : 'p-bad')}, PROF_STATUS[x.status] || '—')),
          h('div', {class:'hbar-t'}, h('i', {style:'width:' + (req ? Math.min(100, act / req * 100) : act ? 100 : 0).toFixed(1) + '%;background:' + (good ? 'var(--d1)' : 'var(--bad)')})),
          h('small', {}, fmtInt(act) + ' من ' + fmtInt(req) + ' سعودي مطلوب' + (rem ? ' · المتبقي ' + fmtInt(rem) : '')));
      }))));
  }

  dash.append(simulatorCard(v));
  // 8 · certificates as days-remaining bars
  const certs = (a.certificates || []).filter(x => x.expiry_date).map(x => ({...x, d:daysTo(x.expiry_date)})).sort((x, y) => x.d - y.d);
  dash.append(card('d-certs', 'الشهادات والوثائق النظامية', 'الأيام المتبقية حتى الانتهاء · الأقرب أولاً',
    certs.length ? h('div', {class:'hbars'}, certs.map(x => {
      const cls = x.d <= 30 ? 'bad' : x.d <= 60 ? 'warn' : 'ok';
      return h('div', {class:'hbar'},
        h('div', {class:'hbar-h'}, h('span', {}, x.certificate + ' · ' + x.platform), h('b', {class:cls}, x.d < 0 ? 'منتهية' : fmtInt(x.d) + ' يوم')),
        h('div', {class:'hbar-t'}, h('i', {style:'width:' + (pctOf(Math.max(0, x.d), 365) * 100).toFixed(1) + '%;background:var(--' + cls + ')'})),
        h('small', {}, 'تنتهي ' + x.expiry_date));
    })) : h('p', {class:'muted'}, 'لا توجد شهادات مسجّلة.')));

  const scc = scorecardCard([key], true); if (scc) root.append(scc);
  requestAnimationFrame(() => {
    const all = approvedPeriods().filter(pp => S.approved.has(docId(pp, key)));
    const lastP = all[all.length - 1], lastV = lastP ? actualRate(S.approved.get(docId(lastP, key)).values) : null;
    const axis = fc ? [...all, ...fc.pts.map(x => x.p)] : all;
    drawLines(trend, axis, [
      {name:'الفعلي', color:'var(--d1)', pts:all.map(pp => ({p:pp, v:actualRate(S.approved.get(docId(pp, key)).values)}))},
      ...(fc ? [{name:'المتوقع', color:'var(--d2)', dashed:true, pts:[{p:lastP, v:lastV}, ...fc.pts]}] : []),
      {name:'المطلوب', color:'var(--ink)', dashed:true, pts:all.map(pp => ({p:pp, v:S.approved.get(docId(pp, key)).values.required_rate})).filter(x => x.v != null)}]);
  });
}

/* ---- monthly: entry / endorse / approve / view ---- */
function freshDraft(period, company) {
  const prev = prevApproved(period, company), values = {};
  if (prev) values.band = prev.values.band;
  return {values, certificates:clone(prev?.certificates || []), professions:(prev?.professions || []).map(x => ({name:x.name, rate:x.rate})), attachments:[]};
}
function renderMonthly(root, key) {
  const p = S.coPeriod, id = docId(p, key), sub = S.subs.get(id), appr = S.approved.get(id);
  const st = statusOf(p, key);
  root.append(h('div', {class:'row', style:'justify-content:space-between'},
    periodNav(p, [...new Set([...recentPeriods(12), p])], async v2 => { if (S.dirty && S.flush) await S.flush(); S.coPeriod = v2; S.dirty = false; S.viewer = null; render(); }, companyPeriodOpts(key)),
    h('div', {style:'display:flex;gap:8px;align-items:center'}, 'الحالة', pill(st, key))));
  const editing = ['none', 'draft', 'returned'].includes(st);
  if (editing) {
    if (st === 'returned' && sub?.reviewedBy) resolveNames([sub.reviewedBy]);
    if (st === 'returned' && sub?.reviewNote) root.append(h('div', {class:'banner bad'}, h('strong', {}, 'أُعيد للتعديل' + (sub.reviewedBy ? ' من ' + nameOf(sub.reviewedBy) : '') + ':'), h('p', {}, sub.reviewNote)));
    if (canEnter(key) && periodLocked(p) && st !== 'returned' && !S.isOwner) {
      root.append(h('div', {class:'card empty'}, h('h3', {}, 'انتهت مهلة الإدخال لهذه الفترة'),
        h('p', {}, 'آخر موعد كان ' + dayFmt.format(deadlineOf(p)) + '. اطلب من مدير رأس المال البشري فتح الفترة للإدخال المتأخر.')));
      return;
    }
    if (canEnter(key) && periodLocked(p) && st !== 'returned') root.append(h('div', {class:'banner warn'}, h('p', {}, 'انتهت مهلة هذه الفترة. الإدخال متاح لك بصفتك مدير رأس المال البشري، ويُسجَّل الإرسال متأخراً.')));
    if (canEnter(key)) return renderEntry(root, p, key);
    root.append(h('div', {class:'card empty'}, h('h3', {}, st === 'none' ? 'لم يبدأ ممثل الموارد البشرية إدخال هذه الفترة' : 'الملف قيد الإعداد لدى ممثل الموارد البشرية'), h('p', {}, 'يظهر هنا بعد إرساله.')));
    return;
  }
  const mode = st === 'submitted' && canEndorse(key) ? 'endorse'
    : S.isOwner && (st === 'submitted' || st === 'endorsed') && S.canWrite !== false ? 'approve'
    : S.isOwner && st === 'approved' ? 'approved' : 'view';
  renderDetail(root, p, key, mode);
}

/* ================= monthly file sections ================= */
const SECTIONS = [
  {k:'qiwa', t:'قوى', s:'النطاق والتوطين والعقود والمخالفات', attach:'qiwa'},
  {k:'professions', t:'توطين المهن', s:'المهن الموطّنة المؤثرة على المنشأة', attach:'professions'},
  {k:'mudad', t:'مدد', s:'حماية الأجور', attach:'mudad'},
  {k:'gosi', t:'التأمينات الاجتماعية', s:'المشتركون والمستحقات', attach:'gosi'},
  {k:'muqeem', t:'مقيم / أبشر أعمال', s:'الإقامات', attach:'muqeem'},
  {k:'chi', t:'مجلس الضمان الصحي', s:'التغطية الطبية · اختياري', attach:'chi', opt:true},
  {k:'hadaf', t:'هدف', s:'الدعم المستحق · اختياري', attach:'hadaf', opt:true},
  {k:'certs', t:'الشهادات النظامية', s:'تواريخ انتهاء الشهادات'}];
const secFields = k => FIELDS.filter(f => f.p === k);
function reviewIssues(items, go) {
  const by = new Map();
  for (const c of items) { if (!by.has(c[2])) by.set(c[2], []); by.get(c[2]).push(c); }
  if (!by.size) return h('p', {class:'me-ok'}, '✓ الملف جاهز للإرسال');
  return h('ul', {class:'me-rv'}, [...by].map(([k, list]) => {
    const sec = SECTIONS.find(x => x.k === k) || {t:'أخرى'}, miss = list.filter(c => c[4] === 'missing').length, att = list.some(c => c[4] === 'attach');
    const other = list.filter(c => c[4] !== 'missing' && c[4] !== 'attach'), e = list.some(c => c[0] === 'e');
    const parts = [miss ? miss + (miss === 1 ? ' حقل ناقص' : ' حقول ناقصة') : null, att ? 'المرفق غير مرفوع' : null].filter(Boolean);
    return h('li', {class:e ? 'e' : 'w'}, h('div', {class:'me-rv-h'}, h('b', {}, sec.t), parts.length ? h('span', {}, parts.join(' · ')) : null,
      h('button', {type:'button', class:'link', onclick:() => go(k)}, 'اذهب إلى القسم')), other.length ? checksList(other) : null);
  }));
}
function secState(checks, sec, d, entry) {
  if (entry) return entryState2(checks, sec, d, entry);
  const mine = checks.filter(c => c[2] === sec.k);
  const e = mine.filter(c => c[0] === 'e').length, w = mine.filter(c => c[0] === 'w').length;
  const empty = sec.opt && secFields(sec.k).every(f => d.values?.[f.k] == null) && !(d.attachments || []).some(a => a.platform === sec.attach);
  return {e, w, empty, done:!e, label:e ? e + ' ناقص' : empty ? 'اختياري' : w ? w + ' تنبيه' : 'مكتمل', cls:e ? 'bad' : empty ? 'opt' : w ? 'warn' : 'ok'};
}
// While filling: untouched sections are neutral, partly filled ones show progress, red only for real problems or once visited.
function entryState2(checks, sec, d, entry) {
  const mine = checks.filter(c => c[2] === sec.k), e = mine.filter(c => c[0] === 'e'), w = mine.filter(c => c[0] === 'w').length;
  const req = secFields(sec.k).filter(f => !f.opt && !f.admin), val = x => x != null && !(typeof x === 'number' && isNaN(x));
  const filled = req.filter(f => val(d.values?.[f.k])).length, att = (d.attachments || []).some(a => a.platform === sec.attach);
  const empty = sec.opt && secFields(sec.k).every(f => d.values?.[f.k] == null) && !att;
  const hard = e.filter(c => c[4] !== 'missing' && c[4] !== 'attach').length;
  const base = {e:e.length, w, empty, done:!e.length, filled, total:req.length};
  if (!e.length) return {...base, label:empty ? 'اختياري' : w ? w + ' تنبيه' : 'مكتمل', cls:empty ? 'opt' : w ? 'warn' : 'ok'};
  if (hard || entry.visited?.has(sec.k)) return {...base, label:hard ? 'تحقق من ' + hard : e.length + ' ناقص', cls:'bad'};
  const started = filled > 0 || att || (sec.k === 'professions' && (d.professions || []).length) || (sec.k === 'certs' && (d.certificates || []).length);
  if (!started) return {...base, label:'لم يبدأ', cls:'todo'};
  return {...base, label:req.length ? filled + ' من ' + req.length : e.length + ' متبقٍ', cls:'part', pct:req.length ? filled / req.length : 0.5};
}
const fmtDelta = (f, a, b) => {
  if (f.t === 'band' || a == null || b == null) return null;
  const dl = a - b; if (!dl) return {t:'بدون تغيير', c:''};
  // the signed number is isolated left-to-right, so RTL shows "-1" / "+3" instead of "1-" / "3+"
  const ltr = x => '⁦' + x + '⁩';
  const t = f.t === 'pct' ? ltr((dl > 0 ? '+' : '') + (dl * 100).toFixed(1)) + ' نقطة' : ltr((dl > 0 ? '+' : '') + (f.t === 'sar' ? fmtSar(dl) : fmtInt(dl)));
  return {t, c:b && Math.abs(dl / b) > 0.15 ? 'warn' : ''};
};

/* ================= monthly file helpers: viewer, notes, versions, Excel template ================= */
const toLatin = str => String(str ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g, '.');
const parseNum = str => { const t2 = toLatin(str).replace(/[,٬\s]/g, ''); return t2 === '' ? null : /^-?\d*\.?\d+$/.test(t2) ? +t2 : NaN; };
const groupNum = v => v == null || v === '' || isNaN(v) ? '' : new Intl.NumberFormat('en', {maximumFractionDigits:2}).format(v);

// attachment shown beside the figures
const blobUrls = new Map();
async function blobUrl(a) { const k = a.fid || a.id; if (!blobUrls.has(k)) blobUrls.set(k, URL.createObjectURL(await fileBlob(a))); return blobUrls.get(k); }
function viewerPanel(list) {
  const a = S.viewer; if (!a) return null;
  const key = x => x.fid || x.id, idx = list.findIndex(x => key(x) === key(a));
  const body = h('div', {class:'vw-body'}, skeleton(6));
  (async () => {
    try {
      if (a.kind === 'image') body.replaceChildren(h('img', {src:await blobUrl(a), alt:a.name}));
      else if (a.kind === 'pdf') { if (!(await isPdfBlob(await fileBlob(a)))) throw new Error('not a PDF'); body.replaceChildren(h('iframe', {src:await blobUrl(a), title:a.name})); }
      else { const rows = parseCsv(await (await fileBlob(a)).text()).slice(0, 200); body.replaceChildren(h('div', {class:'preview vw-table'}, h('table', {}, h('tbody', {}, rows.map(r => h('tr', {}, r.slice(0, 20).map(c => h('td', {}, c)))))))); }
    } catch (e) { body.replaceChildren(h('p', {class:'muted'}, 'تعذّر عرض الملف.')); }
  })();
  const go = d2 => { const n = list[(idx + d2 + list.length) % list.length]; if (n) { S.viewer = n; render(); } };
  return h('aside', {class:'me-viewer', 'aria-label':'عرض المرفق'},
    h('div', {class:'vw-head'},
      h('div', {class:'vw-t'}, h('b', {}, a.name), h('small', {}, (PLATFORMS[a.platform]?.name || 'أخرى') + (list.length > 1 && idx >= 0 ? ' · ' + (idx + 1) + ' من ' + list.length : ''))),
      list.length > 1 ? h('button', {type:'button', class:'link', 'aria-label':'المرفق السابق', onclick:() => go(-1)}, '→') : null,
      list.length > 1 ? h('button', {type:'button', class:'link', 'aria-label':'المرفق التالي', onclick:() => go(1)}, '←') : null,
      h('button', {type:'button', class:'link', onclick:() => openFile(a)}, a.kind === 'image' ? 'تكبير' : 'تنزيل'),
      h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق العرض', title:'إغلاق العرض', onclick:() => { S.viewer = null; render(); }}, icon('x', 18))),
    body);
}

// notes on a section, shared between the preparer and the reviewers
const canComment = key => S.canWrite !== false && (canEnter(key) || roleIn(key) === 'manager' || S.isOwner);
async function postComment(period, key, sec, text) {
  const id = docId(period, key), ref = S.db.doc('subs/' + id);
  const note = {id:crypto.randomUUID(), sec, by:S.me, at:nowIso(), text};
  await queue(() => S.db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw new Error('no file');
    tx.update(ref, {comments:[...(snap.data().comments || []), note]});
  }));
  const cur = S.subs.get(id); if (cur) S.subs.set(id, {...cur, comments:[...(cur.comments || []), note]});
  logEvent('ملاحظة على قسم', key, period, ([...SECTIONS, {k:'summary', t:'الملف'}].find(x => x.k === sec) || {t:sec}).t);
}
function commentsBlock(period, key, sec, sub) {
  const all = (sub?.comments || []).filter(c => sec === '*' || c.sec === sec);
  resolveNames(all.map(c => c.by));
  const secName = k => ([...SECTIONS, {k:'summary', t:'الملف عامة'}].find(x => x.k === k) || {t:k}).t;
  const ta = h('textarea', {rows:2, placeholder:'اكتب ملاحظة على هذا القسم…', 'aria-label':'ملاحظة جديدة'});
  const send = h('button', {type:'button', class:'primary', onclick:async () => {
    const text = ta.value.trim(); if (!text) { ta.focus(); return; }
    send.disabled = true;
    try { await postComment(period, key, sec === '*' ? 'summary' : sec, text); ta.value = ''; toast('أُضيفت الملاحظة'); render(); }
    catch (e) { toast('تعذّر إضافة الملاحظة'); send.disabled = false; }
  }}, 'إرسال');
  const approved = S.approved.has(docId(period, key));
  return h('div', {class:'cm-box'},
    h('h3', {}, icon('chat', 16), ' ', sec === '*' ? 'كل ملاحظات المراجعة' : 'ملاحظات المراجعة على هذا القسم', all.length ? h('span', {class:'pill p-acc plain'}, String(all.length)) : null),
    all.length ? h('ul', {class:'cm-list'}, all.map(c => h('li', {class:c.by === S.me ? 'me' : ''},
      h('div', {class:'cm-meta'}, h('b', {}, nameOf(c.by)), h('small', {}, agoFmt(c.at) + (sec === '*' ? ' · ' + secName(c.sec) : ''))), h('p', {}, c.text))))
      : h('p', {class:'muted small', style:'margin:0'}, 'لا توجد ملاحظات بعد.'),
    sub && !approved && canComment(key) ? h('div', {class:'cm-new'}, ta, send) : !sub ? h('p', {class:'muted small', style:'margin:0'}, 'تُتاح الملاحظات بعد حفظ الملف أول مرة.') : null);
}
const commentCount = (sub, sec) => (sub?.comments || []).filter(c => c.sec === sec).length;

// the next file waiting for this user, after a decision
function nextWaiting(exceptId) {
  const list = [...S.subs.values()].filter(x => docId(x.period, x.company) !== exceptId && !S.approved.has(docId(x.period, x.company)) && coByKey(x.company))
    .filter(x => S.isOwner ? (x.status === 'endorsed' || (x.status === 'submitted' && !hasManagers(x.company))) : (x.status === 'submitted' && canEndorse(x.company)));
  list.sort((a, b) => a.period.localeCompare(b.period) || coIndex(a.company) - coIndex(b.company));
  return list[0] || null;
}

// differences against the previous approved version
const VERS = new Map();
function versionCompare(id, cur, baseV) {
  if (!baseV || !S.db) return null;
  const path = 'approvedVersions/' + id + '_v' + baseV;
  if (!VERS.has(path)) { VERS.set(path, 'loading'); S.db.doc(path).get().then(sn => { VERS.set(path, sn.exists ? sn.data() : null); render(); }).catch(() => { VERS.set(path, null); }); }
  const base = VERS.get(path);
  if (base === 'loading') return h('section', {class:'vc'}, skeleton(2));
  if (!base) return null;
  const changed = FIELDS.filter(f => !sameDoc(base.values?.[f.k] ?? null, cur.values?.[f.k] ?? null));
  const profA = JSON.stringify((base.professions || []).map(x => [x.name, x.status, x.actual_saudis, x.required_saudis]));
  const profB = JSON.stringify((cur.professions || []).map(x => [x.name, x.status, x.actual_saudis, x.required_saudis]));
  return h('section', {class:'vc'}, h('h3', {}, 'التغييرات عن الإصدار ' + baseV + ' المعتمد'),
    changed.length ? h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['المؤشر', 'الإصدار ' + baseV, 'الحالي'].map(t2 => h('th', {}, t2)))),
      h('tbody', {}, changed.map(f => h('tr', {class:'vc-row'}, h('td', {}, f.label), h('td', {class:'mute'}, h('s', {}, fmtVal(f, base.values?.[f.k]))), h('td', {}, h('b', {}, fmtVal(f, cur.values?.[f.k]))))))))
      : h('p', {class:'muted small', style:'margin:0'}, 'لا توجد تغييرات في أرقام المؤشرات.'),
    profA !== profB ? h('p', {class:'small', style:'margin:8px 0 0;color:var(--warn)'}, 'تغيّرت بيانات توطين المهن عن الإصدار السابق.') : null);
}

// Excel template for the monthly figures
async function downloadTemplate(period, key, d) {
  let X; try { X = await loadXlsx(); } catch (e) { toast('تعذّر تحميل أداة إكسل'); return; }
  const prev = prevApproved(period, key), co = coByKey(key);
  const data = [['الرمز', 'البند', 'المنصة', 'القيمة', prev ? 'قيمة ' + periodLabel(prev.period) : 'الشهر السابق', 'ملاحظة']];
  for (const f of FIELDS) if (!f.admin) {
    const conv = v => v == null ? '' : f.t === 'pct' ? +(v * 100).toFixed(2) : v;
    data.push([f.k, f.label, PLATFORMS[f.p].name, conv(d.values?.[f.k]), conv(prev?.values?.[f.k]), f.t === 'pct' ? 'نسبة من 0 إلى 100' : f.t === 'band' ? 'أحد: ' + BANDS.join('، ') : f.t === 'sar' ? 'بالريال' : 'عدد صحيح']);
  }
  const profHead = ['المجموعة المهنية', 'نسبة التوطين المطلوبة (%)', 'حالة الالتزام', ...PROF_FIELDS.map(f => f.label)];
  const profs = (d.professions || []).length ? d.professions : (prev?.professions || []).map(x => ({name:x.name, rate:x.rate}));
  const profRows = [profHead, ...profs.map(x => [x.name || '', x.rate == null ? '' : +(x.rate * 100).toFixed(2), x.status === 'compliant' ? 'ملتزمة' : x.status === 'non' ? 'غير ملتزمة' : '', ...PROF_FIELDS.map(f => x[f.k] ?? '')])];
  const certRows = [['الشهادة', 'تاريخ الانتهاء (YYYY-MM-DD)'], ...(d.certificates || []).map(c => [c.certificate, c.expiry_date || ''])];
  const wb = X.utils.book_new(); wb.Workbook = {Views:[{RTL:true}]};
  const ws = X.utils.aoa_to_sheet(data); ws['!cols'] = [{wch:20}, {wch:38}, {wch:22}, {wch:14}, {wch:16}, {wch:30}];
  X.utils.book_append_sheet(wb, ws, 'البيانات');
  const wp = X.utils.aoa_to_sheet(profRows); wp['!cols'] = profHead.map((t2, i) => ({wch:i === 0 ? 34 : 18}));
  X.utils.book_append_sheet(wb, wp, 'توطين المهن');
  X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet(certRows), 'الشهادات');
  const out = X.write(wb, {bookType:'xlsx', type:'array'});
  const dl = await use('downloads');
  try { await dl.save({filename:'قالب-' + co.name + '-' + period + '.xlsx', data:new Blob([out], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}); toast('نُزّل القالب · عبّئه ثم ارفعه بزر «استيراد من القالب»'); }
  catch (e) { toast('تعذّر تنزيل القالب'); }
}
async function importTemplate(file, d) {
  const X = await loadXlsx();
  const wb = X.read(await file.arrayBuffer(), {type:'array', cellDates:true});
  let n = 0; const bad = [];
  const ws = wb.Sheets['البيانات'] || wb.Sheets[wb.SheetNames[0]];
  if (ws) {
    const rng = X.utils.decode_range(ws['!ref'] || 'A1');
    for (let r = 1; r <= rng.e.r; r++) {
      const kc = ws[X.utils.encode_cell({r, c:0})], vc = ws[X.utils.encode_cell({r, c:3})];
      const f = FIELDS.find(x => x.k === String(kc?.v || '').trim()); if (!f || f.admin || !vc || vc.v === '' || vc.v == null) continue;
      if (f.t === 'band') { const b = String(vc.v).trim(); if (BANDS.includes(b)) { d.values.band = b; n++; } else bad.push(f.label); continue; }
      let v = typeof vc.v === 'number' ? vc.v : parseNum(vc.v);
      if (v == null || isNaN(v)) { bad.push(f.label); continue; }
      if (f.t === 'pct') v = typeof vc.v === 'number' && vc.z && String(vc.z).includes('%') ? v : v / 100;
      d.values[f.k] = v; n++;
    }
  }
  const wp = wb.Sheets['توطين المهن'];
  if (wp) {
    const rows = X.utils.sheet_to_json(wp, {header:1, defval:''}), head = rows[0] || [];
    const profs = rows.slice(1).filter(r => String(r[0]).trim()).map(r => {
      const x = {name:String(r[0]).trim()}, rate = parseNum(r[1]);
      if (rate != null && !isNaN(rate)) x.rate = rate > 1 ? rate / 100 : rate;
      const st = String(r[2]).trim(); if (st) x.status = st.startsWith('غير') ? 'non' : 'compliant';
      PROF_FIELDS.forEach(f => { const i = head.indexOf(f.label); const v = i >= 0 ? parseNum(r[i]) : null; if (v != null && !isNaN(v)) x[f.k] = v; });
      return x;
    });
    if (profs.length) { d.professions = profs; d.noProfessions = false; n += profs.length; }
  }
  const wc = wb.Sheets['الشهادات'];
  if (wc) {
    const rows = X.utils.sheet_to_json(wc, {header:1, defval:''}).slice(1).filter(r => String(r[0]).trim());
    const certs = rows.map(r => { const m = CERTS.find(c => c[0] === String(r[0]).trim()); if (!m) return null;
      const dv = r[1] instanceof Date ? new Date(r[1].getTime() - r[1].getTimezoneOffset() * 60000).toISOString().slice(0, 10) : toLatin(r[1]).trim();
      return {certificate:m[0], platform:m[1], expiry_date:/^\d{4}-\d{2}-\d{2}$/.test(dv) ? dv : ''}; }).filter(Boolean);
    if (certs.length) { d.certificates = certs; n += certs.length; }
  }
  return {n, bad};
}

let entryState = {id:null, sec:'qiwa'};
let reviewState = {id:null, sec:'summary', verified:null};

function renderEntry(root, period, key) {
  const id = docId(period, key), sub = S.subs.get(id);
  if (S.draftId !== id || !S.dirty) { S.draft = sub ? clone({values:sub.values || {}, certificates:sub.certificates || [], professions:sub.professions || [], noProfessions:!!sub.noProfessions, attachments:sub.attachments || []}) : freshDraft(period, key); S.draftId = id; S.dirty = false; }
  if (entryState.id !== id) entryState = {id, sec:'qiwa', visited:new Set()};
  entryState.visited = entryState.visited || new Set();
  if (S.pendingSec && [...SECTIONS.map(x => x.k), 'review'].includes(S.pendingSec)) entryState.sec = S.pendingSec;
  S.pendingSec = null;
  const st = sub?.status || 'none';
  const editable = S.canWrite !== false;
  const d = S.draft;
  d.professions = d.professions || []; d.certificates = d.certificates || []; d.attachments = d.attachments || [];
  if (editable) d.values = withTarget(d.values, key);
  const prev = prevApproved(period, key);
  if (S.canWrite === false) root.append(h('div', {class:'banner info'}, h('p', {}, 'صلاحيتك على هذه الصفحة عرض فقط. اطلب صلاحية محرر لإدخال البيانات.')));
  const all = [...SECTIONS, {k:'review', t:'المراجعة والإرسال', s:'ملخص الملف والإرسال'}];
  const cur = all.find(x => x.k === entryState.sec) || all[0];
  S.curSec = cur.k;
  const go = k => { if (k !== entryState.sec) entryState.visited.add(entryState.sec); entryState.sec = k; render(); window.scrollTo(0, 0); }; // a section left once shows what is still missing
  // ---- autosave a few seconds after the last change
  const saveLabel = h('span', {class:'small me-save'}), footSave = h('span', {class:'me-save'});
  const paintSave1 = () => {
    const stt = S.saveState;
    saveLabel.className = 'small me-save ' + (stt || '');
    saveLabel.textContent = stt === 'saving' ? 'جارٍ الحفظ…' : stt === 'error' ? 'تعذّر الحفظ التلقائي · احفظ يدويًا' : S.dirty ? 'تغييرات لم تُحفظ بعد' :
      S.savedAt && S.savedFor === id ? 'حُفظ تلقائيًا ' + new Intl.DateTimeFormat('ar-SA-u-nu-latn', {hour:'numeric', minute:'2-digit'}).format(S.savedAt) : sub?.updatedAt ? 'آخر حفظ ' + fmtDay(sub.updatedAt) : 'لم يُحفظ بعد';
  };
  const paintSave = () => { paintSave1(); footSave.className = 'me-save ' + (S.saveState || ''); footSave.replaceChildren(icon(S.saveState === 'error' ? 'flag' : 'cloud', 15), saveLabel.textContent); };
  const doSave = async () => {
    if (!S.dirty || !editable || S.busy) return;
    const seq = S.editSeq; S.saveState = 'saving'; paintSave();
    try { await saveSub(period, key, st === 'returned' ? 'returned' : 'draft'); S.saveState = 'saved'; S.savedAt = new Date(); S.savedFor = id; }
    catch (e) { S.saveState = 'error'; S.dirty = true; }
    if (S.editSeq !== seq) { S.dirty = true; S.saveState = null; clearTimeout(S.autoT); S.autoT = setTimeout(doSave, 2500); }
    paintSave();
  };
  S.flush = async () => { clearTimeout(S.autoT); if (S.dirty) await doSave(); };

  // live pieces updated on every change without re-rendering inputs
  const navBox = h('nav', {class:'me-nav', 'aria-label':'أقسام الملف'});
  const progBox = h('div', {class:'me-prog'});
  const secChecks = h('div');
  const refresh = () => {
    const checks = runChecks(d, period, key);
    const states = SECTIONS.map(x => secState(checks, x, d, entryState));
    const doneN = states.filter(x => x.done).length;
    progBox.replaceChildren(
      h('div', {class:'me-prog-h'}, h('b', {}, 'اكتمل ' + doneN + ' من ' + SECTIONS.length + ' أقسام'), saveLabel),
      h('div', {class:'me-bar'}, h('i', {style:'width:' + (doneN / SECTIONS.length * 100).toFixed(0) + '%'})));
    const errs = checks.filter(c => c[0] === 'e').length;
    paintSave();
    navBox.replaceChildren(...all.map((x, i) => {
      const stt = x.k === 'review' ? (errs ? {cls:'bad', label:errs + ' ناقص'} : {cls:'ok', label:'جاهز للإرسال'}) : states[i];
      const nc = commentCount(sub, x.k);
      return h('button', {type:'button', class:'me-nav-i ' + stt.cls, 'aria-current':x.k === cur.k ? 'step' : null, onclick:() => go(x.k)},
        h('span', {class:'me-dot', 'aria-hidden':'true'}, stt.cls === 'ok' ? '✓' : stt.cls === 'bad' ? '!' : x.k === 'review' ? '➤' : String(i + 1)),
        h('span', {class:'me-nav-t'}, h('b', {}, x.t), h('small', {}, stt.label), stt.cls === 'part' ? h('i', {class:'me-mini'}, h('b', {style:'width:' + Math.round(stt.pct * 100) + '%'})) : null),
        nc ? h('span', {class:'me-nc', title:nc + ' ملاحظة'}, icon('chat', 12), String(nc)) : null);
    }));
    const fieldSec = !['review', 'professions', 'certs'].includes(cur.k);
    const mine = cur.k === 'review' ? checks.filter(c => c[0] !== 'o') : checks.filter(c => c[2] === cur.k && !(fieldSec && (c[3] || c[4] === 'attach')));
    secChecks.replaceChildren(cur.k === 'review' ? reviewIssues(mine, go) : mine.length ? checksList(mine) : '');
    checksBox.hidden = cur.k !== 'review' && !mine.length;
    // inline messages: wrong values at once, empty required fields once the section was left (or a send was tried)
    const showMissing = entryState.visited.has(cur.k);
    for (const [k, el] of fieldErr) {
      const c = checks.find(x => x[3] === k && (x[4] === 'invalid' || (x[4] === 'missing' && showMissing)));
      el.textContent = c ? (c[4] === 'missing' ? (FIELDS.find(f => f.k === k)?.admin ? 'لم تُحدَّد بعد' : 'مطلوب') : c[1].split(': ').pop()) : '';
      el.closest('.me-f')?.classList.toggle('err', !!c);
    }
    if (fieldSec) sumBar.replaceChildren(...sectionSummary(checks, cur, d, showMissing).filter(Boolean));
    return checks;
  };
  const fieldErr = new Map(), sumBar = h('div', {class:'me-sumbar', role:'status'}), checksBox = h('div', {class:'me-checks'});
  const firstEmpty = () => secFields(cur.k).find(f => !f.opt && !f.admin && (d.values[f.k] == null || (typeof d.values[f.k] === 'number' && isNaN(d.values[f.k]))));
  const sectionSummary = (checks, sec, dd, showMissing) => {
    const st2 = entryState2(checks, sec, dd, entryState), att = sec.attach && (dd.attachments || []).some(a => a.platform === sec.attach), needAtt = REQ_PLATFORMS.includes(sec.attach);
    const fe = firstEmpty(), bad = showMissing && (st2.filled < st2.total || (needAtt && !att));
    sumBar.className = 'me-sumbar ' + (st2.done ? 'ok' : bad ? 'bad' : '');
    if (st2.done && !st2.w) return [icon('check', 18), h('b', {}, 'القسم مكتمل'), h('span', {class:'muted'}, 'كل الحقول معبّأة' + (sec.attach ? ' ومرفق ' + PLATFORMS[sec.attach].name + ' مرفوع' : ''))];
    return [h('span', {class:'me-sb-ring', style:'--p:' + (st2.total ? st2.filled / st2.total : 1)}, h('span', {}, st2.filled + '/' + st2.total)),
      h('div', {class:'me-sb-t'}, h('b', {}, st2.total - st2.filled ? 'متبقٍ ' + (st2.total - st2.filled) + ' من ' + st2.total + (st2.total === 1 ? ' حقل' : st2.total === 2 ? ' حقلين' : st2.total <= 10 ? ' حقول' : ' حقلًا') : 'كل الحقول معبّأة'),
        sec.attach ? h('span', {class:att ? 'okc' : needAtt ? 'need' : 'muted'}, icon(att ? 'check' : 'upload', 13), att ? 'مرفق ' + PLATFORMS[sec.attach].name + ' مرفوع' : needAtt ? 'مرفق ' + PLATFORMS[sec.attach].name + ' مطلوب' : 'المرفق اختياري') : null),
      fe && editable ? h('button', {type:'button', class:'btn-soft', onclick:() => { const el = document.getElementById('f-' + fe.k); el?.scrollIntoView({block:'center', behavior:'smooth'}); setTimeout(() => el?.focus(), 250); }}, 'أول حقل فارغ') : null];
  };
  const touch = () => { S.dirty = true; S.editSeq = (S.editSeq || 0) + 1; S.saveState = null; refresh(); if (editable) { clearTimeout(S.autoT); S.autoT = setTimeout(doSave, 2500); } };

  // ---- attachments of one platform, inside its section
  const attachBlock = pk => {
    const mine = d.attachments.map((a, i) => [a, i]).filter(([a]) => a.platform === pk);
    const fileIn = h('input', {type:'file', multiple:true, disabled:!S.pdplAck || S.busy, accept:'image/png,image/jpeg,image/webp,.pdf,.xlsx,.xls,.csv',
      onchange:e => { const fl = [...e.target.files]; e.target.value = ''; if (fl.length) uploadFiles(fl, pk, period, key); }});
    return h('div', {class:'me-att'},
      h('div', {class:'me-att-h'}, h('h3', {}, 'مرفقات ' + PLATFORMS[pk].name), PLATFORMS[pk].req || (pk === 'professions' && d.professions.length) ? h('span', {class:'pill p-mute plain'}, 'إلزامي') : h('span', {class:'pill p-mute plain'}, 'اختياري')),
      editable && S.db && !S.pdplAck ? h('label', {class:'me-pdpl'}, h('input', {type:'checkbox', onchange:e => { S.pdplAck = e.target.checked; render(); }}),
        h('span', {}, h('b', {}, 'قبل الرفع: '), 'أقرّ بأن الملفات لا تتضمن بيانات شخصية غير لازمة (أرقام الهوية والإقامة والأسماء والرواتب الفردية)، أو أنني أخفيتها.')) : null,
      editable && S.db ? h('label', {class:'me-drop' + (S.pdplAck ? '' : ' off') + (S.busy ? ' busy' : ''),
        ondragover:e => { e.preventDefault(); if (S.pdplAck) e.currentTarget.classList.add('over'); }, ondragleave:e => e.currentTarget.classList.remove('over'),
        ondrop:e => { e.preventDefault(); e.currentTarget.classList.remove('over'); if (!S.pdplAck || S.busy) return;
          const fl = [...e.dataTransfer.files].filter(f2 => /\.(png|jpe?g|webp|pdf|xlsx|xls|csv)$/i.test(f2.name)); if (fl.length) uploadFiles(fl, pk, period, key); else toast('نوع الملف غير مدعوم'); }}, fileIn,
        h('span', {class:'me-drop-ic', 'aria-hidden':'true'}, icon(S.pdplAck ? 'upload' : 'lock', 22)),
        h('b', {}, S.busy ? (S.upMsg || 'جارٍ الرفع…') :S.pdplAck ? 'اسحب الملفات وأفلتها هنا، أو اختر من جهازك' : 'أكّد الإقرار أعلاه لتفعيل الرفع'),
        h('small', {}, ['صور', 'PDF', 'إكسل', 'CSV'].map(x => h('span', {class:'me-type'}, x)), 'حتى 10 ميجابايت للملف')) : null,
      mine.length ? h('div', {class:'files'}, mine.map(([a, i]) => fileCard(a, {onView:x => { S.viewer = x; render(); }, onRemove:editable ? () => { d.attachments.splice(i, 1); if (S.viewer && (S.viewer.fid || S.viewer.id) === (a.fid || a.id)) S.viewer = null; touch(); render(); } : null})))
        : h('p', {class:'muted small', style:'margin:0'}, 'لا توجد مرفقات في هذا القسم بعد.'));
  };

  // ---- one field with last month next to it
  const fieldEl = f => {
    const v = d.values[f.k], pv = prev?.values?.[f.k];
    const hint = h('small', {class:'me-prev'}), errEl = h('small', {class:'me-ferr', 'aria-live':'polite'});
    fieldErr.set(f.k, errEl);
    let useLast = null;
    const paintHint = () => {
      const dl = fmtDelta(f, d.values[f.k], pv), canUse = editable && !f.admin && pv != null && d.values[f.k] !== pv;
      const lastTxt = prev ? periodLabel(prev.period) + ': ' + fmtVal(f, pv) : '';
      hint.replaceChildren(...[!prev ? h('span', {}, 'لا يوجد شهر معتمد سابق')
        : canUse ? h('button', {type:'button', class:'me-prevchip', title:'استخدم قيمة ' + periodLabel(prev.period), onclick:e => { e.preventDefault(); useLast(); }}, icon('copy', 12), lastTxt)
        : h('span', {class:'me-prevtxt'}, lastTxt), dl ? h('span', {class:'me-delta ' + dl.c}, dl.t) : null].filter(Boolean));
    };
    paintHint();
    const input = f.t === 'band'
      ? (() => { const sel = h('select', {id:'f-' + f.k, disabled:!editable, onchange:e => { d.values.band = e.target.value || null; paintHint(); touch(); }}, h('option', {value:''}, 'اختر'), BANDS.map(b => h('option', {value:b, selected:v === b ? true : null}, b)));
          useLast = () => { d.values.band = pv; sel.value = pv; paintHint(); touch(); }; return sel; })()
      : (() => {
          const shown = x => x == null || (typeof x === 'number' && isNaN(x)) ? '' : f.t === 'pct' ? String(+(x * 100).toFixed(2)) : f.t === 'band' ? x : groupNum(x);
          const el = h('input', {id:'f-' + f.k, type:'text', inputmode:'decimal', autocomplete:'off', dir:'ltr', disabled:!editable || f.admin, class:'num-in' + (f.t === 'pct' ? ' pct' : ''),
            title:f.admin ? 'تحددها إدارة رأس المال البشري حسب متطلبات قوى' : null, value:shown(v),
            onfocus:e => { const x = d.values[f.k]; if (x != null && !isNaN(x) && f.t !== 'pct') e.target.value = String(x); },
            onblur:e => { const x = d.values[f.k]; if (x != null && !isNaN(x)) e.target.value = shown(x); },
            oninput:e => { const num = parseNum(e.target.value); if (num == null) delete d.values[f.k]; else d.values[f.k] = isNaN(num) ? NaN : f.t === 'pct' ? num / 100 : num; paintHint(); touch(); }});
          useLast = () => { d.values[f.k] = pv; el.value = shown(pv); paintHint(); touch(); };
          const sfx = f.t === 'pct' ? '%' : f.t === 'sar' ? 'ر.س' : null;
          return h('span', {class:'fx' + (sfx ? ' has-sfx' : '') + (f.admin ? ' locked' : '')}, el, sfx ? h('span', {class:'sfx', 'aria-hidden':'true'}, sfx) : null, f.admin ? h('span', {class:'fx-lock', 'aria-hidden':'true'}, icon('lock', 15)) : null);
        })();
    const label = f.label.replace(/\s*\((%|ر\.س)\)\s*$/, '');
    return h('label', {class:'f me-f', for:'f-' + f.k}, h('span', {class:'me-fl'}, h('span', {}, label), f.opt ? h('em', {class:'me-tag'}, 'اختياري') : null, f.admin ? h('em', {class:'me-tag'}, 'تحددها الإدارة') : null),
      f.t === 'band' ? h('span', {class:'fx'}, input) : input, errEl, hint);
  };

  // ---- section bodies
  const body = h('div', {class:'me-body'});
  const add = (...k) => body.append(...k.filter(x => x != null && x !== false));
  if (cur.k === 'professions') {
    const profBox = h('div', {class:'prof-list'});
    const numIn = (x, k, onChange) => h('input', {type:'number', inputmode:'numeric', min:0, step:1, dir:'ltr', disabled:!editable, value:x[k] == null ? '' : x[k],
      oninput:e => { const raw = e.target.value; if (raw === '') delete x[k]; else x[k] = +raw; onChange && onChange(); touch(); }});
    const firstOpen = () => d.professions.findIndex(x => !x.name || x.required_saudis == null || x.actual_saudis == null);
    const drawProfs = () => profBox.replaceChildren(...[
      h('datalist', {id:'prof-names'}, PROF_NAMES.map(n => h('option', {value:n}))),
      ...d.professions.map((x, i) => {
        const remEl = h('output', {class:'prof-rem'});
        const upd = () => { const r = profRemaining(x); remEl.textContent = r == null ? '—' : fmtInt(r); remEl.className = 'prof-rem' + (r > 0 ? ' bad' : r === 0 ? ' ok' : ''); };
        upd();
        const grp = (g, title) => h('div', {class:'prof-grp'}, h('h4', {}, title), h('div', {class:'fgrid'},
          PROF_FIELDS.filter(f => f.g === g).map(f => h('label', {class:'f'}, f.label, numIn(x, f.k, upd))),
          g === 'req' ? h('div', {class:'f'}, 'عدد السعوديين المتبقي · يُحسب تلقائيًا', remEl) : null));
        return h('div', {class:'prof'},
          h('div', {class:'prof-top'},
            h('span', {class:'prof-n', 'aria-hidden':'true'}, String(i + 1)),
            h('label', {class:'f', style:'flex:2 1 14rem'}, 'المجموعة المهنية', h('input', {list:'prof-names', disabled:!editable, value:x.name || '', placeholder:'اختر أو اكتب', oninput:e => { x.name = e.target.value; touch(); }})),
            h('label', {class:'f', style:'flex:1 1 8rem'}, 'نسبة التوطين المطلوبة (%)', h('input', {type:'number', min:0, max:100, step:'any', dir:'ltr', disabled:!editable, value:x.rate == null ? '' : +(x.rate * 100).toFixed(2),
              oninput:e => { const raw = e.target.value; if (raw === '') delete x.rate; else x.rate = +raw / 100; touch(); }})),
            h('label', {class:'f', style:'flex:1 1 10rem'}, 'حالة الالتزام', h('select', {disabled:!editable, onchange:e => { x.status = e.target.value || undefined; touch(); }},
              h('option', {value:''}, 'اختر'), Object.entries(PROF_STATUS).map(([k2, t2]) => h('option', {value:k2, selected:x.status === k2 ? true : null}, t2)))),
            editable ? h('button', {type:'button', class:'dlg-x prof-del', title:'حذف المهنة', 'aria-label':'حذف المهنة', onclick:() => { if (!confirm('حذف «' + (x.name || 'المهنة ' + (i + 1)) + '» من الملف؟')) return; d.professions.splice(i, 1); touch(); drawProfs(); }}, icon('trash', 16)) : null),
          h('details', {class:'prof-d', open:i === firstOpen() ? true : null}, h('summary', {}, icon('down', 14), 'تفاصيل المهنة',
            (n2 => h('span', {class:'prof-fill' + (n2 === PROF_FIELDS.length ? ' ok' : '')}, n2 + ' من ' + PROF_FIELDS.length))(PROF_FIELDS.filter(f => x[f.k] != null).length)),
            grp('stats', 'إحصائيات العمالة على المهنة'), grp('req', 'إحصائيات توطين المهنة المطلوبة')));
      }),
      d.professions.length ? null : h('label', {class:'me-pdpl'}, h('input', {type:'checkbox', disabled:!editable, checked:!!d.noProfessions, onchange:e => { d.noProfessions = e.target.checked; touch(); }}),
        h('span', {}, 'لا توجد مهن موطّنة تؤثر على الشركة هذا الشهر')),
      editable ? h('div', {}, h('button', {type:'button', onclick:() => { d.professions.push({}); d.noProfessions = false; touch(); drawProfs(); }}, '+ إضافة مهنة')) : null].filter(Boolean));
    drawProfs();
    add(h('p', {class:'small muted', style:'margin:0'}, 'من قوى ← توطين المهن. أدخل كل مجموعة مهنية ونسبتها وحالة التزامها، ثم أرقام صفحة «تفاصيل» لكل مهنة.'), profBox, attachBlock('professions'));
  } else if (cur.k === 'certs') {
    const certBox = h('div', {class:'prof-list'});
    const drawCerts = () => certBox.replaceChildren(...[
      ...d.certificates.map((c, i) => h('div', {class:'prof prof-top'},
        h('label', {class:'f', style:'flex:2 1 12rem'}, 'الشهادة', h('select', {disabled:!editable, onchange:e => { const m = CERTS.find(x => x[0] === e.target.value); c.certificate = m[0]; c.platform = m[1]; touch(); }}, CERTS.map(x => h('option', {value:x[0], selected:c.certificate === x[0] ? true : null}, x[0])))),
        h('label', {class:'f', style:'flex:1 1 10rem'}, 'تاريخ الانتهاء', h('input', {type:'date', disabled:!editable, value:c.expiry_date || '', onchange:e => { c.expiry_date = e.target.value; touch(); drawCerts(); }})),
        h('span', {class:'me-days ' + (!c.expiry_date ? '' : daysTo(c.expiry_date) <= 30 ? 'bad' : daysTo(c.expiry_date) <= 60 ? 'warn' : 'ok')}, !c.expiry_date ? '—' : daysTo(c.expiry_date) < 0 ? 'منتهية' : 'بعد ' + dayWord(daysTo(c.expiry_date))),
        editable ? h('button', {type:'button', class:'dlg-x', title:'حذف الشهادة', 'aria-label':'حذف الشهادة', onclick:() => { if (!confirm('حذف «' + c.certificate + '» من الملف؟')) return; d.certificates.splice(i, 1); touch(); drawCerts(); }}, icon('trash', 16)) : null)),
      d.certificates.length ? null : h('p', {class:'small muted', style:'margin:0'}, 'لا توجد شهادات مسجّلة.'),
      editable ? h('div', {}, h('button', {type:'button', onclick:() => { d.certificates.push({certificate:CERTS[0][0], platform:CERTS[0][1], expiry_date:''}); touch(); drawCerts(); }}, '+ إضافة شهادة')) : null].filter(Boolean));
    drawCerts();
    add(h('p', {class:'small muted', style:'margin:0'}, 'تُنقل تلقائيًا من آخر شهر معتمد، حدّث تواريخ ما تجدّد منها.'), certBox);
  } else if (cur.k === 'review') {
    const checks = runChecks(d, period, key);
    add(h('div', {class:'me-sum'}, SECTIONS.map(x => {
      const stt = secState(checks, x, d), n = d.attachments.filter(a => a.platform === x.attach).length;
      return h('button', {type:'button', class:'me-sum-i ' + stt.cls, onclick:() => go(x.k)}, h('b', {}, x.t), h('span', {}, stt.label), x.attach ? h('small', {}, n + ' مرفق') : h('small', {}, d.certificates.length + ' شهادة'));
    })), versionCompare(id, d, sub?.lastApprovedVersion || 0), attachBlock('other'));
  } else {
    const emptyF = secFields(cur.k).filter(f => !f.admin && d.values[f.k] == null && prev?.values?.[f.k] != null);
    add(editable ? h('div', {class:'me-tools'},
      h('button', {type:'button', class:'btn-soft', onclick:() => reportImportDialog(period, key, cur, d, n => { touch(); render(); toast(n ? 'عُبّئت ' + n + ' قيمة من تقرير ' + PLATFORMS[cur.attach].name + ' · راجعها قبل الإرسال' : 'لم تُقرأ قيم · تحقق من الخلايا المختارة'); })}, icon('excel', 15), ' قراءة تقرير ' + PLATFORMS[cur.attach].name),
      emptyF.length ? h('button', {type:'button', class:'btn-soft', onclick:() => { for (const f of emptyF) d.values[f.k] = prev.values[f.k]; touch(); render(); toast('نُسخت ' + emptyF.length + ' قيمة من ' + periodLabel(prev.period) + ' · راجعها وعدّل ما تغيّر'); }},
      icon('copy', 15), ' انسخ أرقام ' + periodLabel(prev.period) + ' للخانات الفارغة (' + emptyF.length + ')') : null) : null,
      h('div', {class:'fgrid me-grid-f'}, secFields(cur.k).map(fieldEl)), attachBlock(cur.attach));
    body.prepend(sumBar);
  }
  refresh();

  // ---- actions
  const save = async () => { try { await saveSub(period, key, st === 'returned' ? 'returned' : 'draft', {action:'حفظ مسودة'}); toast('حُفظت المسودة'); render(); } catch (e) { toast('تعذّر الحفظ، تحقق من صلاحيتك وحاول مرة أخرى'); } };
  const submit = async () => {
    const errs = runChecks(d, period, key).filter(c => c[0] === 'e');
    if (errs.length) { SECTIONS.forEach(x => entryState.visited.add(x.k)); toast('أكمل ' + errs.length + ' ملاحظات حمراء قبل الإرسال'); go('review'); return; }
    try { await saveSub(period, key, 'submitted', {action:'إرسال'}); logEvent('إرسال الملف الشهري', key, period); toast(hasManagers(key) ? 'أُرسل إلى مدير الشركة' : 'أُرسل للاعتماد النهائي'); render(); } catch (e) { toast('تعذّر الإرسال، حاول مرة أخرى'); }
  };
  const idx = all.findIndex(x => x.k === cur.k), nxt = all[idx + 1], prv = all[idx - 1];
  const back = language === 'en' ? 'chev' : 'chevR', fwd = language === 'en' ? 'chevR' : 'chev';
  const foot = h('div', {class:'me-foot'},
    editable ? footSave : h('span'),
    h('div', {class:'row me-foot-a', style:'margin:0;gap:8px'},
      prv ? h('button', {type:'button', class:'me-back', onclick:() => go(prv.k), title:prv.t}, icon(back, 16), h('span', {}, 'السابق')) : null,
      editable ? h('button', {type:'button', disabled:S.busy, onclick:save}, 'حفظ مسودة') : null,
      cur.k === 'review' ? (editable ? h('button', {type:'button', class:'primary', disabled:S.busy, onclick:submit}, hasManagers(key) ? 'إرسال لمدير الشركة' : 'إرسال للاعتماد') : null)
        : nxt ? h('button', {type:'button', class:'primary me-next', onclick:() => go(nxt.k)}, h('span', {}, 'التالي: ' + nxt.t), icon(fwd, 16)) : null));

  const allEmpty = FIELDS.filter(f => !f.admin && d.values[f.k] == null && prev?.values?.[f.k] != null);
  const importIn = h('input', {type:'file', accept:'.xlsx,.xls', hidden:true, onchange:async e => {
    const f2 = e.target.files[0]; e.target.value = ''; if (!f2) return;
    try { const r = await importTemplate(f2, d); touch(); render(); toast(r.n ? 'استُوردت ' + r.n + ' قيمة' + (r.bad.length ? ' · تحقق من: ' + r.bad.join('، ') : '') : 'لم يُعثر على قيم في الملف · استخدم القالب الذي تنزّله المنصة'); }
    catch (err) { toast('تعذّر قراءة الملف · استخدم قالب المنصة'); }
  }});
  root.append(h('section', {class:'card me-head'},
    h('div', {class:'me-head-t'}, h('div', {}, h('h2', {}, 'بيانات ' + periodLabel(period)), h('p', {class:'sub'}, 'من واقع كل منصة حكومية كما في نهاية ' + periodLabel(period))),
      editable ? h('div', {class:'me-head-a'},
        prev && allEmpty.length ? h('button', {type:'button', class:'btn-soft', title:'ينسخ الأرقام إلى الخانات الفارغة فقط', onclick:() => {
          for (const f of allEmpty) d.values[f.k] = prev.values[f.k];
          if (!d.professions.length && (prev.professions || []).length) d.professions = clone(prev.professions).map(x => ({name:x.name, rate:x.rate}));
          touch(); render(); toast('نُسخت ' + allEmpty.length + ' قيمة من ' + periodLabel(prev.period) + ' · راجع كل قسم وعدّل ما تغيّر');
        }}, icon('copy', 15), ' ابدأ من أرقام ' + periodLabel(prev.period)) : null,
        (menu => menu)(h('details', {class:'mini-menu', ontoggle:fitMiniMenu}, h('summary', {class:'btn-soft'}, icon('excel', 15), 'قالب إكسل', icon('down', 13)),
          h('div', {class:'nav-set-menu mini-menu-p', role:'menu'},
            h('button', {type:'button', role:'menuitem', onclick:e => { e.target.closest('details').open = false; downloadTemplate(period, key, d); }}, icon('excel', 17), h('span', {}, 'تنزيل القالب لتعبئته')),
            h('button', {type:'button', role:'menuitem', onclick:e => { e.target.closest('details').open = false; importIn.click(); }}, icon('upload', 17), h('span', {}, 'استيراد القالب بعد تعبئته'))))), importIn) : null),
    progBox));
  root.append(h('div', {class:'me-wrap'},
    h('aside', {class:'me-side'}, navBox),
    h('section', {class:'card me-main'},
      h('div', {class:'me-sec-h'}, h('h2', {}, cur.t), h('p', {class:'sub'}, cur.s)),
      body,
      (checksBox.replaceChildren(h('h3', {}, cur.k === 'review' ? 'ما يلزم قبل الإرسال' : 'ملاحظات هذا القسم'), secChecks), checksBox),
      commentsBlock(period, key, cur.k === 'review' ? '*' : cur.k, sub),
      foot),
    viewerPanel(d.attachments)));
  if (S.viewer) root.lastChild.classList.add('with-viewer');
}

function commitDecision(period, company, expectedSub, expectedApproved, kind, note, verified = []) {
  const id = docId(period, company);
  const actor = S.me;
  const approvedRef = S.db.doc('approved/' + id);
  const subRef = S.db.doc('subs/' + id);
  const managerDecision = kind === 'endorse' || kind === 'managerReturn';
  return queue(() => runAtomic(id, async tx => {
    const approvedSnap = await tx.get(approvedRef);
    const subSnap = await tx.get(subRef);
    const approved = approvedSnap.exists ? approvedSnap.data() : null;
    const sub = subSnap.exists ? subSnap.data() : null;
    if (!sameDoc(sub, expectedSub || null) || !sameDoc(approved, expectedApproved || null)) throw new Error('File changed');
    if (S.auth !== 'ready' || S.me !== actor || S.canWrite !== true ||
        !(managerDecision ? canEndorse(company) : S.isOwner)) throw new Error('Access denied');
    const reopening = kind === 'reopen';
    const approving = kind === 'approve';
    const endorsing = kind === 'endorse';
    if (reopening ? !approved || approved.sample || !sub || !note : approved || !sub)
      throw new Error('Invalid state');
    if ((managerDecision && sub.status !== 'submitted') ||
        (kind === 'return' && !['submitted', 'endorsed'].includes(sub.status)) ||
        (!approving && !endorsing && !note) ||
        (approving && (!canApprove(company, sub) || reqPlatformsFor(sub).some(p => !verified.includes(p)))) ||
        (endorsing && preparedBy(sub).has(actor)) ||
        ((approving || endorsing) && runChecks({...sub, values:withTarget(sub.values, company)}, period, company).some(c => c[0] === 'e')))
      throw new Error('Invalid decision');

    const version = reopening ? approved.version || 1 : (sub.lastApprovedVersion || 0) + 1;
    const at = nowIso();
    const status = approving ? 'approved' : endorsing ? 'endorsed' : 'returned';
    const action = ({
      approve:'اعتماد نهائي', endorse:'اعتماد مدير الشركة', reopen:'إعادة فتح ملف معتمد',
      return:'إعادة من مدير رأس المال البشري', managerReturn:'إعادة من مدير الشركة'
    })[kind];
    const from = reopening ? 'approved' : sub.status;
    const detail = 'الإصدار ' + version + ' · ' + statusInfo(from, company).t + ' ← ' + statusInfo(status, company).t +
      (note ? ' · ' + note : '');
    const event = {at, by:actor, action, company, period, detail, version, from, to:status};
    const history = [...(sub.history || []).slice(-40), {at, by:actor, action}];
    const revision = approving ? {
      period, company, version, values:withTarget(sub.values, company),
      certificates:sub.certificates || [], professions:sub.professions || [], noProfessions:!!sub.noProfessions, attachments:sub.attachments || [],
      verified, reviewNote:note || null, approvedBy:actor, approvedAt:at,
      submittedBy:sub.submittedBy, submittedAt:sub.submittedAt || null,
      endorsedBy:sub.endorsedBy || null, endorsedAt:sub.endorsedAt || null,
      endorseNote:sub.endorseNote || null, withoutEndorsement:false
    } : null;
    const archiveRef = S.db.doc('approvedVersions/' + id + '_v' + version);
    if (approving || reopening) {
      const archive = await tx.get(archiveRef);
      if (approving && archive.exists) throw new Error('Version already exists');
      if (!archive.exists) tx.set(archiveRef, clone(revision || {...approved, version}));
    }
    if (approving) tx.set(approvedRef, clone(revision));
    if (reopening) tx.delete(approvedRef);
    tx.update(subRef, {
      status, history,
      ...(endorsing ? {endorsedBy:actor, endorsedAt:at, endorseNote:note || null}
        : {reviewedBy:actor, reviewedAt:at, reviewNote:note || null}),
      ...(reopening || approving ? {lastApprovedVersion:version} : {}),
      ...(reopening ? {endorsedBy:null, endorsedAt:null, endorseNote:null} : {})
    });
    tx.set(S.db.doc('audit/' + id + '_' + crypto.randomUUID()), event);
  }));
}

function profTable(list, title = 'توطين المهن المؤثرة على المنشأة') {
  const ok = list.filter(x => x.status === 'compliant').length;
  return h('section', {class:'card'}, h('h2', {}, title), h('p', {class:'sub'}, 'ملتزمة ' + ok + ' من ' + list.length + ' · اضغط على المهنة لعرض تفاصيلها'),
    h('div', {class:'prof-view'}, list.map(x => {
      const rem = profRemaining(x);
      return h('details', {},
        h('summary', {},
          h('b', {}, x.name || '—'),
          h('span', {class:'muted'}, 'المطلوبة ' + (x.rate == null ? '—' : fmtPct(x.rate, Number.isInteger(+(x.rate * 100).toFixed(4)) ? 0 : 1))),
          h('span', {class:'muted'}, 'الفعلي ' + fmtInt(x.actual_saudis) + ' / المطلوب ' + fmtInt(x.required_saudis)),
          h('span', {class:'pill ' + (x.status === 'compliant' ? 'p-ok' : x.status === 'non' ? 'p-bad' : 'p-mute')}, PROF_STATUS[x.status] || 'غير محددة')),
        h('div', {class:'prof-dv'},
          h('div', {}, h('h4', {}, 'إحصائيات العمالة على المهنة'), h('dl', {}, PROF_FIELDS.filter(f => f.g === 'stats').map(f => [h('dt', {}, f.label), h('dd', {}, fmtInt(x[f.k]))]))),
          h('div', {}, h('h4', {}, 'إحصائيات توطين المهنة المطلوبة'), h('dl', {}, PROF_FIELDS.filter(f => f.g === 'req').map(f => [h('dt', {}, f.label), h('dd', {}, fmtInt(x[f.k]))]),
            h('dt', {}, 'عدد السعوديين المتبقي'), h('dd', {class:rem > 0 ? 'bad' : null}, rem == null ? '—' : fmtInt(rem))))));
    })));
}
function renderDetail(root, p, key, mode) {
  const id = docId(p, key), sub = S.subs.get(id), appr = S.approved.get(id), src = appr || sub;
  if (!src) { root.append(h('div', {class:'card empty'}, h('h3', {}, 'لا توجد بيانات لهذه الفترة'))); return; }
  resolveNames([sub?.submittedBy, sub?.endorsedBy, appr?.approvedBy, sub?.reviewedBy]);
  const st = statusOf(p, key), prev = prevApproved(p, key);
  const view = appr ? src : {...src, values:withTarget(src.values, key)};
  const checks = runChecks(view, p, key);
  if ((mode === 'endorse' || mode === 'approve') && preparedBy(sub).has(S.me))
    checks.unshift(['e', 'يتطلب الاعتماد مستخدماً مستقلاً عن معدّي الملف.', null]);
  if (mode === 'approve' && !canApprove(key, sub) && !preparedBy(sub).has(S.me))
    checks.unshift(['e', 'يتطلب الاعتماد النهائي مسار مراجعة مكتمل وهوية موثقة للمرسل ومعتمداً مستقلاً.', null]);
  const errors = checks.filter(c => c[0] === 'e').length;
  if (reviewState.id !== id + ':' + (appr ? 'a' : 's')) reviewState = {id:id + ':' + (appr ? 'a' : 's'), sec:'summary', verified:new Set(appr?.verified || [])};
  const verified = reviewState.verified;
  const reqP = reqPlatformsFor(src);
  const atts = src.attachments || [];
  const approving = mode === 'approve' || mode === 'approved';
  const all = [{k:'summary', t:'الملخص', s:'كل الأرقام والملاحظات'}, ...SECTIONS];
  if (S.pendingSec && all.some(x => x.k === S.pendingSec)) reviewState.sec = S.pendingSec;
  S.pendingSec = null;
  const cur = all.find(x => x.k === reviewState.sec) || all[0];
  S.curSec = cur.k;
  const go = k => { reviewState.sec = k; render(); window.scrollTo(0, 0); };
  const secInfo = x => {
    if (x.k === 'summary') return errors ? {cls:'bad', label:errors + ' ملاحظة تمنع الاعتماد'} : {cls:'ok', label:'لا توجد ملاحظات حمراء'};
    const stt = secState(checks, x, view);
    const needV = approving && x.attach && (reqP.includes(x.attach) || atts.some(a => a.platform === x.attach));
    if (needV && !verified.has(x.attach)) return {cls:stt.e ? 'bad' : 'pend', label:(stt.e ? stt.e + ' ناقص · ' : '') + 'بانتظار المطابقة', need:true};
    if (needV) return {cls:'ok', label:'مطابق للمرفق'};
    return stt;
  };
  const trail = h('div', {class:'small muted', style:'display:flex;flex-wrap:wrap;gap:4px 16px'},
    sub?.submittedAt ? h('span', {}, 'أرسله ' + nameOf(sub.submittedBy) + ' · ' + fmtDay(sub.submittedAt)) : null,
    (appr?.endorsedAt || sub?.endorsedAt) ? h('span', {}, 'اعتمده مدير الشركة ' + nameOf(appr?.endorsedBy || sub?.endorsedBy) + ' · ' + fmtDay(appr?.endorsedAt || sub?.endorsedAt)) : null,
    appr?.approvedAt && !appr.sample ? h('span', {}, 'اعتمده نهائياً ' + nameOf(appr.approvedBy) + ' · ' + fmtDay(appr.approvedAt)) : null);
  const endNote = appr?.endorseNote || sub?.endorseNote;
  const fieldsTable = fs => h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['المؤشر', 'هذا الشهر', prev ? periodLabel(prev.period) : 'الشهر السابق', 'التغيّر'].map(t2 => h('th', {}, t2)))),
    h('tbody', {}, fs.map(f => {
      const a = view.values?.[f.k], b = prev?.values?.[f.k];
      const dl = f.t === 'band' ? (a && b && a !== b ? {t:'تغيّر', c:'warn'} : null) : fmtDelta(f, a, b);
      return h('tr', {}, h('td', {}, f.label), h('td', {}, h('b', {}, fmtVal(f, a))), h('td', {class:'mute'}, fmtVal(f, b)), h('td', {class:dl?.c || null}, dl ? dl.t : '—'));
    }))));
  const filesOf = pk => { const list = atts.filter(a => a.platform === pk); return list.length ? h('div', {class:'files'}, list.map(a => fileCard(a, {onView:x => { S.viewer = x; render(); }}))) : h('p', {class:'muted small', style:'margin:0'}, 'لا توجد مرفقات.'); };

  // ---- decision panel
  let decision;
  const note = h('textarea', {id:'dec-note', placeholder:'ملاحظة للشركة (إلزامية عند الإعادة أو إعادة الفتح)'});
  const transactions = !!S.db;
  let deciding = false;
  const execute = async (kind, ver = []) => {
    if (!transactions || deciding) return;
    const msg = note.value.trim();
    if (['return', 'managerReturn', 'reopen'].includes(kind) && !msg) { toast('اكتب سبب الإعادة أو إعادة الفتح'); note.focus(); return; }
    deciding = true;
    try { await commitDecision(p, key, sub, appr, kind, msg, ver); toast(kind === 'reopen' ? 'أُعيد فتح الملف وحُفظ الإصدار السابق' : 'حُفظ القرار وسجل التدقيق');
      if (kind !== 'reopen') S.afterDecision = {id, kind, next:nextWaiting(id)}; render(); }
    catch (e) { toast('تعذّر حفظ القرار. حدّث الملف وتحقق من صلاحية تنفيذ المعاملة.'); }
    finally { deciding = false; }
  };
  if (mode === 'endorse') {
    const btn = h('button', {type:'button', class:'primary', disabled:true, onclick:() => execute('endorse')}, 'اعتماد ورفع للاعتماد النهائي');
    decision = h('section', {class:'card'}, h('h2', {}, 'اعتماد مدير الشركة'), h('p', {class:'sub'}, 'راجع الأقسام من القائمة ثم قرّر'),
      h('label', {class:'verify'}, h('input', {type:'checkbox', id:'endorse-ok', onchange:e => { btn.disabled = !transactions || !e.target.checked || errors > 0; }}), ' اطلعت على الأرقام والمرفقات وأؤكد صحتها'), note,
      h('div', {class:'row', style:'margin-top:8px'}, btn, h('button', {type:'button', class:'danger', disabled:!transactions, onclick:() => execute('managerReturn')}, 'إعادة للتعديل')));
  } else if (approving) {
    const doneV = reqP.filter(pk => verified.has(pk)).length;
    const ready = transactions && !appr && canApprove(key, sub) && errors === 0 && doneV === reqP.length;
    const reopen = !!appr && !!sub && !appr.sample && S.canWrite === true;
    decision = h('section', {class:'card'}, h('h2', {}, appr ? 'معتمد · الإصدار ' + (appr.version || 1) : 'الاعتماد النهائي'),
      h('p', {class:'sub'}, appr ? 'اعتُمد في ' + fmtDay(appr.approvedAt) + (reopen ? ' · تحفظ إعادة الفتح الإصدار الحالي وتعيد الملف للتعديل.' : '') : 'طابق كل منصة مع مرفقها من داخل قسمها'),
      appr ? null : h('div', {class:'me-prog'}, h('div', {class:'me-prog-h'}, h('b', {}, 'المطابقة ' + doneV + ' من ' + reqP.length), errors ? h('span', {class:'small', style:'color:var(--bad)'}, errors + ' ملاحظة حمراء') : null),
        h('div', {class:'me-bar'}, h('i', {style:'width:' + (reqP.length ? doneV / reqP.length * 100 : 100).toFixed(0) + '%'}))),
      appr || doneV === reqP.length ? null : h('div', {class:'dec-left'}, h('small', {}, 'متبقٍ للمطابقة'), reqP.filter(pk => !verified.has(pk)).map(pk => {
        const sx = SECTIONS.find(x => x.attach === pk); return h('button', {type:'button', onclick:() => sx && go(sx.k)}, PLATFORMS[pk].name); })),
      (!appr || reopen) ? note : null,
      appr ? (reopen ? h('button', {type:'button', class:'danger', disabled:!transactions, onclick:() => execute('reopen')}, 'إعادة فتح بإصدار جديد') : null)
        : h('div', {class:'row', style:'margin-top:8px'}, h('button', {type:'button', class:'primary', disabled:!ready, onclick:() => execute('approve', [...verified])}, 'اعتماد نهائي'),
            h('button', {type:'button', class:'danger', disabled:!transactions, onclick:() => execute('return')}, 'إعادة للتعديل')),
      appr || ready || !transactions ? null : h('p', {class:'dec-hint'}, icon('lock', 13), errors ? 'عالج الملاحظات الحمراء أولًا ليتفعّل الاعتماد' : 'يتفعّل الاعتماد النهائي بعد مطابقة كل المنصات'));
  } else {
    decision = h('section', {class:'card'}, h('h2', {}, 'الحالة'), h('p', {class:'muted', style:'margin:0'},
      st === 'approved' ? 'هذه البيانات معتمدة نهائياً.' : st === 'endorsed' ? 'اعتمدها مدير الشركة، وبانتظار الاعتماد النهائي.' : 'أُرسلت وبانتظار ' + (hasManagers(key) ? 'اعتماد مدير الشركة.' : 'الاعتماد النهائي.')));
  }

  if (S.afterDecision && S.afterDecision.id === id) {
    const ad = S.afterDecision, nx = ad.next;
    const doneT = {approve:'اعتُمد الملف نهائيًا', endorse:'اعتمدت الملف ورُفع للاعتماد النهائي', return:'أُعيد الملف للتعديل', managerReturn:'أُعيد الملف للتعديل'}[ad.kind] || 'حُفظ القرار';
    decision = h('div', {class:'next-wrap'}, h('section', {class:'card next-card'}, h('b', {}, '✓ ' + doneT),
      nx ? h('a', {class:'primary-link', href:'#co-' + nx.company + '/monthly/' + nx.period, onclick:() => { S.afterDecision = null; }}, 'الملف التالي: ' + coName(nx.company) + ' · ' + periodLabel(nx.period) + ' ←')
        : h('p', {class:'small muted', style:'margin:0'}, 'لا توجد ملفات أخرى بانتظارك الآن.'),
      h('a', {href:'#approvals', class:'small', style:'color:var(--purple)', onclick:() => { S.afterDecision = null; }}, S.isOwner ? 'كل الاعتمادات' : 'الرئيسية')), decision);
  }
  // ---- section body
  const body = h('div', {class:'me-body'});
  const add = (...k) => body.append(...k.filter(x => x != null && x !== false));
  if (cur.k === 'summary') {
    add(trail,
      endNote ? h('div', {class:'banner info'}, h('strong', {}, 'ملاحظة مدير الشركة:'), h('p', {}, endNote)) : null,
      h('div', {class:'me-sum'}, SECTIONS.map(x => { const si = secInfo(x); return h('button', {type:'button', class:'me-sum-i ' + si.cls, onclick:() => go(x.k)}, h('b', {}, x.t), h('span', {}, si.label), x.attach ? h('small', {}, atts.filter(a => a.platform === x.attach).length + ' مرفق') : null); })),
      versionCompare(id, view, appr ? (appr.version > 1 ? appr.version - 1 : 0) : (src.lastApprovedVersion || 0)),
      fieldsTable(FIELDS), atts.some(a => a.platform === 'other') ? h('div', {}, h('h3', {class:'me-h3'}, 'مرفقات أخرى'), filesOf('other')) : null);
  } else {
    if (cur.k === 'professions') add((src.professions || []).length ? profTable(src.professions, 'المهن') : h('p', {class:'muted'}, src.noProfessions ? 'أكّد المُعدّ عدم وجود مهن موطّنة تؤثر على الشركة.' : 'لا توجد بيانات توطين مهن.'));
    else if (cur.k === 'certs') add((src.certificates || []).length ? h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['الشهادة', 'الجهة', 'تاريخ الانتهاء', 'المتبقي'].map(t2 => h('th', {}, t2)))),
      h('tbody', {}, src.certificates.map(c => { const dd = c.expiry_date ? daysTo(c.expiry_date) : null; return h('tr', {}, h('td', {}, c.certificate), h('td', {class:'mute'}, c.platform), h('td', {}, c.expiry_date || '—'), h('td', {class:dd == null ? null : dd <= 30 ? 'bad' : dd <= 60 ? 'warn' : null}, dd == null ? '—' : dd < 0 ? 'منتهية' : fmtInt(dd) + ' يوم')); })))) : h('p', {class:'muted'}, 'لا توجد شهادات مسجّلة.'));
    else add(fieldsTable(secFields(cur.k)));
    if (cur.attach) {
      const needV = approving && (reqP.includes(cur.attach) || atts.some(a => a.platform === cur.attach));
      add(h('div', {class:'me-att'}, h('div', {class:'me-att-h'}, h('h3', {}, 'مرفقات ' + PLATFORMS[cur.attach].name)), filesOf(cur.attach),
        needV ? h('label', {class:'me-verify' + (verified.has(cur.attach) ? ' on' : '')}, h('input', {type:'checkbox', checked:verified.has(cur.attach), disabled:!!appr,
          onchange:e => { e.target.checked ? verified.add(cur.attach) : verified.delete(cur.attach); render(); }}),
          h('span', {}, h('b', {}, 'أرقام ' + PLATFORMS[cur.attach].name + ' مطابقة للمرفق'), h('small', {}, reqP.includes(cur.attach) ? 'مطلوبة للاعتماد النهائي' : 'اختيارية'))) : null));
    }
  }
  const mine = cur.k === 'summary' ? checks : checks.filter(c => c[2] === cur.k);
  const idx = all.findIndex(x => x.k === cur.k), nxt = all[idx + 1], prv = all[idx - 1];
  const next = approving && !appr ? all.slice(1).find(x => secInfo(x).need && x.k !== cur.k) : null;
  root.append(h('div', {class:'me-wrap'},
    h('aside', {class:'me-side'},
      h('nav', {class:'me-nav', 'aria-label':'أقسام الملف'}, all.map((x, i) => { const si = secInfo(x); return h('button', {type:'button', class:'me-nav-i ' + si.cls, 'aria-current':x.k === cur.k ? 'step' : null, onclick:() => go(x.k)},
        h('span', {class:'me-dot', 'aria-hidden':'true'}, si.cls === 'ok' ? '✓' : si.cls === 'bad' ? '!' : i === 0 ? '≡' : String(i)), h('span', {class:'me-nav-t'}, h('b', {}, x.t), h('small', {}, si.label)),
        commentCount(sub, x.k) ? h('span', {class:'me-nc'}, icon('chat', 12), String(commentCount(sub, x.k))) : null); })),
      decision),
    h('section', {class:'card me-main'},
      h('div', {class:'me-sec-h'}, h('h2', {}, cur.k === 'summary' ? 'ملف ' + periodLabel(p) : cur.t), h('p', {class:'sub'}, cur.k === 'summary' ? 'الأرقام المرسلة مقابل آخر شهر معتمد' : cur.s)),
      body,
      h('div', {class:'me-checks'}, h('h3', {}, cur.k === 'summary' ? 'فحص المطابقة الآلي' : 'ملاحظات هذا القسم'), mine.length && !(mine.length === 1 && mine[0][0] === 'o') ? checksList(mine) : h('p', {class:'me-ok'}, '✓ لا توجد ملاحظات في هذا القسم')),
      commentsBlock(p, key, cur.k === 'summary' ? '*' : cur.k, sub),
      h('div', {class:'me-foot'}, prv ? h('button', {type:'button', onclick:() => go(prv.k)}, '→ ' + prv.t) : h('span'),
        next ? h('button', {type:'button', class:'primary', onclick:() => go(next.k)}, 'التالي للمطابقة: ' + next.t + ' ←') : nxt ? h('button', {type:'button', onclick:() => go(nxt.k)}, nxt.t + ' ←') : null)),
    viewerPanel(atts)));
  if (S.viewer) root.lastChild.classList.add('with-viewer');
}

function renderHistory(root, key) {
  const rows = recentPeriods(12).map(p => ({p, st:statusOf(p, key), sub:S.subs.get(docId(p, key)), appr:S.approved.get(docId(p, key))}));
  resolveNames(rows.flatMap(r => [r.sub?.submittedBy, r.sub?.endorsedBy, r.appr?.approvedBy]).concat(S.audit.map(a => a.by)));
  root.append(h('section', {class:'card'}, h('h2', {}, 'الفترات'), h('p', {class:'sub'}, 'آخر 12 شهراً · انقر الفترة لفتحها'),
    h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['الفترة', 'الحالة', 'أرسله', 'مدير الشركة', 'الاعتماد النهائي', 'التوطين'].map(t => h('th', {}, t)))),
      h('tbody', {}, rows.map(r => h('tr', {},
        h('td', {}, h('button', {type:'button', class:'link', onclick:() => { S.coPeriod = r.p; S.coTab = 'monthly'; S.dirty = false; render(); }}, periodLabel(r.p))),
        h('td', {}, pill(r.st, key)),
        h('td', {class:'mute'}, r.sub?.submittedAt ? nameOf(r.sub.submittedBy) + ' · ' + fmtDay(r.sub.submittedAt) : '—'),
        h('td', {class:'mute'}, (r.appr?.endorsedAt || r.sub?.endorsedAt) ? nameOf(r.appr?.endorsedBy || r.sub?.endorsedBy) : r.appr?.withoutEndorsement ? 'دون توصية' : '—'),
        h('td', {class:'mute'}, r.appr ? (r.appr.sample ? 'تجريبي' : nameOf(r.appr.approvedBy) + ' · ' + fmtDay(r.appr.approvedAt)) : '—'),
        h('td', {}, r.appr ? fmtPct(actualRate(r.appr.values)) : '—'))))))));
  const ev = S.audit.filter(a => a.company === key).slice(0, 60);
  root.append(h('section', {class:'card'}, h('h2', {}, 'سجل التدقيق'), h('p', {class:'sub'}, 'كل إجراء على ملفات هذه الشركة وصلاحياتها'),
    ev.length ? h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['الوقت', 'المستخدم', 'الإجراء', 'الفترة', 'التفاصيل'].map(t => h('th', {}, t)))),
      h('tbody', {}, ev.map(a => h('tr', {}, h('td', {class:'mute'}, dtFmt.format(new Date(a.at))), h('td', {}, nameOf(a.by)), h('td', {}, a.action), h('td', {class:'mute'}, a.period ? periodLabel(a.period) : '—'), h('td', {class:'wrap'}, a.detail || '—')))))) : h('p', {class:'muted'}, 'لا توجد أحداث مسجّلة بعد.')));
}
function renderTeam(root, key) {
  const a = access()[key];
  resolveNames([...a.managers, ...a.hr]);
  const list = ids => ids.length ? h('div', {class:'people'}, ids.map(id => h('span', {class:'chip ro'}, nameOf(id)))) : h('span', {class:'small muted'}, 'لم يُضف أحد');
  root.append(h('div', {class:'grid2'},
    h('section', {class:'card'}, h('h2', {}, 'مدير الشركة'), h('p', {class:'sub'}, 'يطّلع على بيانات الشركة ويعتمد الملف الشهري قبل رفعه'), list(a.managers)),
    h('section', {class:'card'}, h('h2', {}, 'ممثل الموارد البشرية'), h('p', {class:'sub'}, 'يُدخل البيانات ويرفق ملفات المنصات'), list(a.hr))));
  root.append(h('p', {class:'small muted'}, S.isOwner ? h('a', {href:'#admin', style:'color:var(--accent)'}, 'تعديل الصلاحيات من صفحة الإدارة') : 'لتعديل الفريق تواصل مع مدير رأس المال البشري.'));
}

/* ================= approvals (owner) ================= */
let aprPeriod = null;
const aprReminded = new Set();
// who gets a reminder for a file in this state (null when the next step is the owner's own)
function aprTarget(st, k) {
  if (['approved', 'endorsed'].includes(st) || (st === 'submitted' && !hasManagers(k))) return null;
  const a = access()[k] || {}, ids = (st === 'submitted' ? a.managers : a.hr) || [];
  return ids.length ? {ids, role:st === 'submitted' ? 'مدير الشركة' : 'ممثل الموارد البشرية'} : null;
}
function remindBtn(k, p, st) {
  const tg = aprTarget(st, k); if (!tg) return null;
  const sent = aprReminded.has(k + '_' + p), who = tg.ids.map(nameOf).join('، ');
  const b = h('button', {type:'button', class:'btn-soft apr-remind' + (sent ? ' sent' : ''), disabled:sent || S.canWrite === false, title:tg.role + ': ' + who,
    onclick:async e => {
      e.preventDefault(); e.stopPropagation(); b.disabled = true;
      try {
        const res = await fetch('/api/admin/remind', {method:'POST', credentials:'same-origin', headers:{'Content-Type':'application/json'}, body:JSON.stringify({company:k, period:p})});
        const d = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(d.error || '');
        aprReminded.add(k + '_' + p);
        toast(d.already ? 'سبق إرسال تذكير لهذا الملف اليوم' : 'أُرسل التذكير إلى ' + who);
        b.classList.add('sent'); b.replaceChildren(icon('check', 14), 'أُرسل التذكير');
      } catch (err) { b.disabled = false; toast(err.message || 'تعذّر إرسال التذكير'); }
    }}, icon(sent ? 'check' : 'bell', 14), sent ? 'أُرسل التذكير' : 'تذكير');
  return b;
}
const miniSteps = (st, k) => {
  const seq = [['الإدخال والإرسال', ['submitted', 'endorsed', 'approved']], ...(hasManagers(k) ? [['اعتماد مدير الشركة', ['endorsed', 'approved']]] : []), ['الاعتماد النهائي', ['approved']]];
  const nowIdx = st === 'none' || st === 'draft' || st === 'returned' ? 0 : st === 'submitted' ? 1 : st === 'endorsed' ? (hasManagers(k) ? 2 : 1) : -1;
  const done = seq.filter(([, d]) => d.includes(st)).length, out = [];
  seq.forEach(([t2, d], i) => {
    if (i) out.push(h('b', {class:d.includes(st) ? 'done' : null}));
    out.push(h('i', {class:(d.includes(st) ? 'done' : i === nowIdx ? (st === 'returned' ? 'back' : 'now') : '') || null, title:t2}));
  });
  return h('span', {class:'msteps', role:'img', 'aria-label':done + ' من ' + seq.length}, out, h('small', {}, done + '/' + seq.length));
};
function renderApprovals(root) {
  if (!S.isOwner) { root.append(emptyState('lock', 'هذه الصفحة لمدير رأس المال البشري')); return; }
  const periods = recentPeriods(12);
  if (!aprPeriod || !periods.includes(aprPeriod)) aprPeriod = openPeriod();
  const p = aprPeriod, acc = access();
  const items = [];
  for (const sub of S.subs.values()) {
    if (S.approved.has(docId(sub.period, sub.company)) || !coByKey(sub.company)) continue;
    if (['submitted', 'endorsed', 'returned'].includes(sub.status)) items.push(sub);
  }
  const since = s2 => s2.status === 'endorsed' ? s2.endorsedAt : s2.status === 'returned' ? s2.reviewedAt : s2.submittedAt;
  const ageOf = iso => iso ? Math.max(0, Math.floor((Date.now() - new Date(iso)) / 86400000)) : 0;
  // oldest first: the file that has waited longest is handled first
  items.sort((a, b) => String(since(a) || '').localeCompare(String(since(b) || '')) || coIndex(a.company) - coIndex(b.company));
  const mine = items.filter(s2 => s2.status === 'endorsed' || (s2.status === 'submitted' && !hasManagers(s2.company)));
  const others = items.filter(s2 => !mine.includes(s2));
  resolveNames(items.flatMap(s2 => [s2.submittedBy, s2.endorsedBy, s2.reviewedBy]).concat(companies().flatMap(c => [...(acc[c.key]?.managers || []), ...(acc[c.key]?.hr || [])])));

  const waitChip = s2 => { const d = ageOf(since(s2)); return h('span', {class:'apr-wait' + (d >= 7 ? ' bad' : d >= 3 ? ' warn' : ''), title:since(s2) ? fmtDay(since(s2)) : null}, icon('clock', 13), d ? 'منذ ' + dayWord(d) : 'اليوم'); };
  const checkChip = s2 => {
    const ch = runChecks({...s2, values:withTarget(s2.values, s2.company)}, s2.period, s2.company), e = ch.filter(c => c[0] === 'e').length, w = ch.filter(c => c[0] === 'w').length;
    return e ? h('span', {class:'apr-chk bad'}, icon('flag', 13), arCount(e, 'ملاحظة حمراء واحدة', 'ملاحظتان حمراوان', 'ملاحظات حمراء', 'ملاحظة حمراء'))
      : w ? h('span', {class:'apr-chk warn'}, arCount(w, 'تنبيه واحد', 'تنبيهان', 'تنبيهات', 'تنبيهًا')) : h('span', {class:'apr-chk ok'}, icon('check', 13), 'فحص المطابقة سليم');
  };
  const idCol = (s2, co) => h('div', {class:'apr-id'},
    h('a', {href:'#co-' + s2.company, onclick:goFile(s2.company, s2.period)}, co.name),
    h('div', {class:'apr-meta'}, h('span', {}, periodLabel(s2.period)), waitChip(s2), s2.late ? h('span', {class:'pill p-bad plain'}, 'متأخر') : null));
  const fileLink = (s2, cls, txt) => h('a', {class:cls, href:'#co-' + s2.company, onclick:goFile(s2.company, s2.period)}, txt, ' ←');

  // AP1 summary tiles
  const rowsP = companies().map(c => ({c, st:statusOf(p, c.key), sub:S.subs.get(docId(p, c.key)), appr:S.approved.get(docId(p, c.key))}));
  const left = leftDays(p), maxAge = mine.length ? ageOf(since(mine[0])) : 0;
  const notN = rowsP.filter(r => ['none', 'draft'].includes(r.st)).length, okN = rowsP.filter(r => r.st === 'approved').length;
  const dlText = left > 0 ? 'آخر موعد بعد ' + dayWord(left) : left === 0 ? 'اليوم آخر موعد' : 'تجاوز الموعد بـ' + dayWord(-left);
  const jump = id => () => document.getElementById(id)?.scrollIntoView({behavior:'smooth', block:'start'});
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {}, 'الاعتمادات'), h('p', {}, 'الملفات التي تنتظر قرارك، وما زال عند الشركات'))));
  root.append(h('div', {class:'act-tiles apr-tiles', role:'group', 'aria-label':'ملخص الاعتمادات'},
    [['you', 'بانتظار اعتمادك', fmtInt(mine.length), mine.length ? (maxAge ? 'أقدمها منذ ' + dayWord(maxAge) : 'وصلت اليوم') : 'لا شيء ينتظرك', 'approvals', 'apr-q', mine.length],
     ['co', 'لدى الشركات', fmtInt(others.length), 'عند المدير أو معادة للتعديل', 'building', 'apr-o', others.length],
     ['ok', 'معتمدة', okN + '/' + rowsP.length, periodLabel(p), 'check', 'apr-t', okN],
     ['not' + (left < 0 ? ' late' : ''), 'لم تُرسل بعد', fmtInt(notN), dlText, 'clock', 'apr-t', notN]].map(([k2, t2, v, sub, ic, target, n]) =>
      h('button', {type:'button', class:'act-tile t-' + k2 + (n ? '' : ' zero'), onclick:jump(target)},
        h('span', {class:'at-ic'}, icon(ic, 18)), h('span', {class:'at-t'}, h('small', {}, t2), h('b', {}, v)), h('em', {}, sub)))));

  // AP2 waiting for the final approval
  root.append(h('section', {class:'apr-sec', id:'apr-q'},
    h('div', {class:'apr-sec-h'}, h('h3', {}, 'بانتظار اعتمادك النهائي'), h('span', {class:'n'}, fmtInt(mine.length)), mine.length > 1 ? h('small', {}, 'الأقدم أولًا') : null),
    mine.length ? h('div', {class:'apr-list'}, mine.map(s2 => {
      const co = coByKey(s2.company), cells = matrixCells(co, {...s2, values:withTarget(s2.values, s2.company)}) || [];
      return h('article', {class:'apr-row hot'},
        h('div', {class:'pc-logo'}, logoEl(co)),
        h('div', {class:'apr-id-w'}, idCol(s2, co),
          h('div', {class:'apr-path'}, h('span', {}, h('small', {}, 'أرسله'), ' ', h('b', {}, s2.submittedBy ? nameOf(s2.submittedBy) : '—')),
            h('span', {}, h('small', {}, 'مدير الشركة'), ' ', h('b', {}, s2.endorsedAt ? nameOf(s2.endorsedBy) + ' ✓' : 'لا يوجد')))),
        h('div', {class:'apr-figs-w'}, h('div', {class:'apr-figs'}, cells.filter((c, i) => i < 4 || ['bad', 'warn'].includes(c[2])).map(([t2, v, c2]) =>
          h('span', {class:'apr-fig mx-' + c2}, h('small', {}, t2), h('b', {}, v)))), checkChip(s2)),
        h('div', {class:'apr-go'}, fileLink(s2, 'apr-cta', 'راجع واعتمد')));
    })) : h('p', {class:'apr-empty'}, icon('check', 18), 'لا توجد ملفات تنتظرك الآن. تظهر هنا بعد اعتماد مدير الشركة، أو مباشرة إذا لم يكن للشركة مدير.')));

  // AP3 still with the companies
  root.append(h('section', {class:'apr-sec', id:'apr-o'},
    h('div', {class:'apr-sec-h'}, h('h3', {}, 'قيد الإجراء لدى الشركات'), h('span', {class:'n mute'}, fmtInt(others.length))),
    others.length ? h('div', {class:'apr-list'}, others.map(s2 => {
      const co = coByKey(s2.company), tg = aprTarget(s2.status, s2.company);
      return h('article', {class:'apr-row'},
        h('div', {class:'pc-logo'}, logoEl(co)),
        h('div', {class:'apr-id-w'}, idCol(s2, co), h('div', {class:'apr-meta'}, pill(s2.status, s2.company))),
        h('div', {class:'apr-who-c'},
          h('div', {class:'apr-who'}, icon('user', 14), h('span', {}, h('small', {}, 'الملف الآن عند'), ' ', h('b', {}, tg ? tg.ids.map(nameOf).join('، ') : '—'), tg ? h('small', {}, ' · ' + tg.role) : null)),
          s2.status === 'returned' && s2.reviewNote ? h('p', {class:'apr-note'}, s2.reviewNote) : null),
        h('div', {class:'apr-go'}, remindBtn(s2.company, s2.period, s2.status), fileLink(s2, 'apr-open', 'فتح الملف')));
    })) : h('p', {class:'apr-empty'}, 'لا توجد ملفات لدى مديري الشركات أو معادة للتعديل.')));

  // AP4 tracking of one period
  const groups = [['ok', 'معتمدة', r => r.st === 'approved'], ['you', 'بانتظار اعتمادك', r => r.st === 'endorsed' || (r.st === 'submitted' && !hasManagers(r.c.key))],
    ['mgr', 'لدى مدير الشركة', r => r.st === 'submitted' && hasManagers(r.c.key)], ['back', 'معادة للتعديل', r => r.st === 'returned'], ['not', 'لم تُرسل بعد', r => ['none', 'draft'].includes(r.st)]]
    .map(([k2, t2, f]) => [k2, t2, rowsP.filter(f).length]);
  const lastOf = r => r.appr?.approvedAt || r.sub?.updatedAt || r.sub?.submittedAt || null;
  root.append(h('section', {class:'card', id:'apr-t'},
    h('div', {class:'apr-th'}, h('div', {}, h('h2', {}, 'متابعة ' + periodLabel(p)), h('p', {class:'sub'}, 'آخر موعد للإرسال ' + dayFmt.format(deadlineOf(p)), ' ', h('span', {class:'apr-dl' + (left < 0 && notN ? ' bad' : left >= 0 && left <= 3 ? ' warn' : '')}, dlText))),
      periodNav(p, periods, np => { aprPeriod = np; render(); }, groupPeriodOpts())),
    h('div', {class:'apr-seg', role:'img', 'aria-label':groups.filter(g => g[2]).map(g => g[1] + ' ' + g[2]).join('، ')}, groups.map(([k2, t2, n]) => n ? h('i', {class:'sg-' + k2, style:'flex:' + n, title:t2 + ': ' + n}) : null)),
    h('div', {class:'apr-keys'}, groups.map(([k2, t2, n]) => h('span', {class:n ? null : 'zero'}, h('i', {class:'sg-' + k2}), t2, ' ', h('b', {}, fmtInt(n))))),
    cardTable(h('div', {class:'tbl apr-tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['الشركة', 'الحالة', 'التقدم', 'آخر تحديث', ''].map(t2 => h('th', {}, t2)))),
      h('tbody', {}, rowsP.map(r => { const late = (['none', 'draft', 'returned'].includes(r.st) && left < 0) || (r.sub?.late && r.st !== 'approved');
        return h('tr', {},
          h('td', {}, h('a', {href:'#co-' + r.c.key, onclick:goFile(r.c.key, p), class:'apr-co'}, r.c.name)),
          h('td', {}, h('span', {class:'apr-st'}, pill(r.st, r.c.key), late ? h('span', {class:'pill p-bad plain'}, 'متأخر') : null)),
          h('td', {}, miniSteps(r.st, r.c.key)),
          h('td', {class:'mute'}, lastOf(r) ? daysAgo(lastOf(r)) : '—'),
          h('td', {}, h('span', {class:'apr-acts'}, remindBtn(r.c.key, p, r.st), h('a', {class:'apr-open', href:'#co-' + r.c.key, onclick:goFile(r.c.key, p)}, 'فتح'))));
      })))))));

  // AP5 the latest final approvals
  const recent = [...S.approved.values()].filter(a => !a.sample && a.approvedAt && coByKey(a.company)).sort((a, b) => String(b.approvedAt).localeCompare(String(a.approvedAt))).slice(0, 6);
  resolveNames(recent.map(a => a.approvedBy));
  if (recent.length) root.append(h('section', {class:'card'}, h('h2', {}, 'آخر ما اعتُمد'), h('p', {class:'sub'}, 'آخر الملفات المعتمدة نهائيًا · انقر الملف لفتحه'),
    h('ul', {class:'apr-recent'}, recent.map(a => h('li', {}, h('a', {href:'#co-' + a.company, onclick:goFile(a.company, a.period)},
      h('span', {class:'apr-ok-ic'}, icon('check', 16)),
      h('span', {class:'apr-rc'}, h('b', {}, coName(a.company) + ' · ' + periodLabel(a.period)), h('small', {}, 'اعتمده ' + nameOf(a.approvedBy) + ' · ' + fmtDay(a.approvedAt))),
      a.version > 1 ? h('span', {class:'pill p-mute plain'}, 'الإصدار ' + a.version) : h('span', {class:'att-go', 'aria-hidden':'true'}, icon(language === 'en' ? 'chevR' : 'chev', 16))))))));
}

/* ================= admin (owner) ================= */
function personPicker(idPrefix, exclude, onPick) {
  const results = h('div');
  const input = h('input', {id:idPrefix, type:'search', placeholder:'ابحث بالاسم لإضافة شخص', onfocus:e => run(e.target.value), oninput:e => run(e.target.value)});
  async function run(q) {
    if (!S.user) return;
    let hits = [];
    try { hits = await S.user.search(q); } catch (e) { hits = []; }
    hits = hits.filter(x => !exclude.includes(x.id)).slice(0, 8);
    results.replaceChildren(hits.length ? h('div', {class:'results'}, hits.map(x => h('button', {type:'button', onclick:() => { S.names.set(x.id, x.name || 'مستخدم'); onPick(x); }}, (x.name || 'مستخدم') + (x.isMe ? ' (أنت)' : '') + (x.guest ? ' · ضيف' : '')))) : (q ? h('p', {class:'small muted'}, 'لا نتائج') : ''));
  }
  return h('div', {}, input, results);
}
let guideRole = null;
function renderFooter(show) {
  const foot = document.getElementById('foot');
  if (!foot) return;
  foot.hidden = !show;
  if (!show) { foot.replaceChildren(); return; }
  const cur = S.route.page;
  foot.replaceChildren(h('div', {class:'foot-in'},
    h('span', {class:'foot-copy'}, '© ' + new Date().getFullYear() + ' مجموعة السلام القابضة. جميع الحقوق محفوظة.'),
    h('nav', {class:'foot-links', 'aria-label':'روابط التذييل'},
      [['about', 'عن المنصة'], ['guide', 'دليل الاستخدام'], ['privacy', 'سياسة الخصوصية'], ['terms', 'شروط الاستخدام']].map(([k, t]) =>
        h('a', {href:'#' + k, 'aria-current':cur === k ? 'page' : null}, t)))));
}
function myGuideRole() {
  if (S.isOwner) return 'owner';
  const roles = companies().map(c => roleIn(c.key));
  if (roles.includes('hr')) return 'hr';
  if (roles.includes('manager')) return 'manager';
  return isGroupViewer() ? 'group' : 'hr';
}
function renderGuide(root) {
  const p = openPeriod(), dl = cfg().deadlineDay || 5;
  if (!guideRole) guideRole = myGuideRole();
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {}, 'دليل الاستخدام'), h('p', {}, 'كيف تعمل الدورة الشهرية، وما المطلوب منك خطوة بخطوة'))));

  // the monthly cycle as three steps
  root.append(h('section', {class:'card'},
    h('h2', {}, 'الدورة الشهرية'),
    h('div', {class:'g-dates'},
      h('span', {class:'g-chip'}, 'الفترة المفتوحة: ', h('b', {}, periodLabel(p))),
      h('span', {class:'g-chip'}, 'آخر موعد للإرسال: ', h('b', {}, 'يوم ' + dl + ' من كل شهر'))),
    h('ol', {class:'g-flow'}, [
      ['ممثل الموارد البشرية', 'الإدخال والإرسال', 'يدخل أرقام المنصات الحكومية ويرفق ما يثبتها ثم يرسل'],
      ['مدير الشركة', 'اعتماد الشركة', 'يراجع الأرقام والمرفقات، فيعتمد أو يعيد بملاحظة'],
      ['مدير رأس المال البشري', 'الاعتماد النهائي', 'يطابق كل منصة مع مرفقها ويعتمد، فتظهر الأرقام في اللوحات']
    ].map(([who, title, text], i) => h('li', {class:'g-step'},
      h('span', {class:'g-num', 'aria-hidden':'true'}, String(i + 1)),
      h('div', {}, h('b', {}, title), h('small', {}, who), h('p', {}, text))))),
    h('p', {class:'small muted', style:'margin:12px 0 0'}, 'في اليوم الأول من كل شهر ميلادي تُفتح فترة الشهر المنتهي، وبعد آخر موعد تُقفل إلا إذا فتحها مدير رأس المال البشري.')));

  // steps per role
  const roles = {
    hr:['ممثل الموارد البشرية', 'تُدخل بيانات شركتك وترسلها', [
      ['افتح شركتك', 'من الرئيسية اختر شركتك، ثم تبويب «البيانات الشهرية». الفترة المفتوحة الآن: ' + periodLabel(p) + '.'],
      ['أدخل الأرقام', 'كما تظهر في كل منصة، ومنها «نسبة التوطين كما تظهر في قوى». النسبة المطلوبة يحددها مدير رأس المال البشري.'],
      ['ارفع الإثباتات', 'لقطة شاشة أو PDF أو إكسل من قوى ومدد والتأمينات ومقيم. أخفِ البيانات الشخصية قبل الرفع.'],
      ['راجع فحص المطابقة', 'الملاحظة الحمراء تمنع الإرسال، والبرتقالية تحتاج تأكيدًا منك.'],
      ['احفظ ثم أرسل', 'احفظ مسودة متى شئت، ثم اضغط «إرسال». إذا أُعيد الملف تظهر الملاحظة أعلى الصفحة فعدّل وأعد الإرسال.']]],
    manager:['مدير الشركة', 'تعتمد ملف شركتك قبل رفعه', [
      ['تابع ما يصلك', 'الملفات المرسلة تظهر في «مطلوب منك» على الرئيسية.'],
      ['راجع الأرقام', 'قارنها بالشهر السابق وافتح المرفقات للتأكد.'],
      ['قرّر', 'اعتمد ليُرفع الملف للاعتماد النهائي، أو أعده مع كتابة السبب.'],
      ['تنبيه', 'لا يمكنك اعتماد ملف شاركت في إعداده.']]],
    owner:['مدير رأس المال البشري', 'الاعتماد النهائي وإدارة المنصة', [
      ['الاعتمادات', 'الملفات الجاهزة لقرارك تظهر في تبويب «الاعتمادات».'],
      ['طابق ثم اعتمد', 'أشّر على مطابقة كل منصة إلزامية مع مرفقها. كل اعتماد يأخذ رقم إصدار ويُحفظ في الأرشيف.'],
      ['التصحيح', 'لتصحيح ملف معتمد استخدم «إعادة فتح بإصدار جديد»، ويبقى الإصدار السابق محفوظًا.'],
      ['الإدارة والصلاحيات', 'المستخدمون وصلاحياتهم، والشركات ونسب التوطين وحدود حماية الأجور، وفتح الفترات للإدخال المتأخر، وسجل التدقيق.'],
      ['التصدير', 'صدّر البيانات المعتمدة إلى إكسل من «لوحة المجموعة».']]],
    group:['قيادة المجموعة', 'اطلاع على كل الشركات', [
      ['لوحة المجموعة', 'تعرض الأرقام المعتمدة فقط، مع مقارنة التوطين بين الشركات.'],
      ['تفاصيل الشركة', 'افتح أي شركة لمؤشراتها واتجاه التوطين وشهاداتها.'],
      ['التصدير', 'صدّر البيانات المعتمدة إلى إكسل من لوحة المجموعة.']]]
  };
  const mine = myGuideRole();
  const [rt, rs, steps] = roles[guideRole];
  root.append(h('section', {class:'card'},
    h('h2', {}, 'خطوات كل دور'),
    h('div', {class:'subtabs', role:'tablist', 'aria-label':'الأدوار'}, Object.entries(roles).map(([k, [t]]) =>
      h('button', {type:'button', role:'tab', 'aria-selected':guideRole === k ? 'true' : 'false', onclick:() => { guideRole = k; render(); }}, t + (k === mine ? ' (دورك)' : '')))),
    h('p', {class:'sub', style:'margin-top:14px'}, rt + ' · ' + rs),
    h('ol', {class:'g-steps'}, steps.map(([title, text], i) => h('li', {},
      h('span', {class:'g-num', 'aria-hidden':'true'}, String(i + 1)),
      h('div', {}, h('b', {}, title), h('p', {}, text)))))));

  root.append(h('section', {class:'card'}, h('h2', {}, 'أسئلة متكررة'),
    h('div', {class:'g-faq'}, [
      ['لماذا لا أستطيع الإرسال؟', 'تحقق من الملاحظات الحمراء في فحص المطابقة: حقل ناقص، أو مرفق إلزامي غير موجود، أو رقم خارج النطاق، أو أن نسبة التوطين المطلوبة لم تُحدد بعد.'],
      ['ماذا يحدث لملف الإكسل؟', 'تتحول كل ورقة فيه إلى جدول يمكن معاينته داخل المنصة. الملف الأصلي لا يُحفظ، فاحتفظ بنسخته لديك.'],
      ['انتهت المهلة ولم أرسل', 'تُقفل الفترة بعد آخر موعد. اطلب من مدير رأس المال البشري فتحها للإدخال المتأخر.'],
      ['من يرى ملفات شركتي؟', 'ممثل الموارد البشرية ومدير الشركة، ومدير رأس المال البشري، وقيادة المجموعة.'],
      ['نسيت كلمة المرور', 'تواصل مع مدير رأس المال البشري أو مسؤول المنصة لتعيين كلمة مرور جديدة من «الإدارة والصلاحيات».']
    ].map(([q, a]) => h('details', {}, h('summary', {}, q), h('p', {}, a))))));
}
function renderInfo(root, page) {
  const pages = {
    about:['عن المنصة', 'منصة امتثال رأس المال البشري لشركات مجموعة السلام القابضة', [
      ['ما هي المنصة', ['منصة داخلية تجمع بيانات الامتثال الحكومي لشركات المجموعة في مكان واحد: التوطين ونطاقات قوى، وحماية الأجور في مدد، والتأمينات الاجتماعية، والإقامات ورخص العمل في مقيم، والتغطية الطبية.']],
      ['لماذا', ['توحيد طريقة رفع الأرقام الشهرية وإثباتها، ومراجعتها على مرحلتين قبل اعتمادها، حتى تعكس اللوحات أرقامًا موثقة يمكن الرجوع إليها.']],
      ['كيف تعمل', ['يدخل ممثل الموارد البشرية بيانات شركته ويرفق إثباتاتها، ثم يعتمدها مدير الشركة، ثم يعتمدها مدير رأس المال البشري نهائيًا. كل اعتماد يُحفظ بإصدار، وكل إجراء يُسجَّل في سجل التدقيق.']],
      ['التواصل', ['للاستفسارات وطلبات الصلاحيات تواصل مع إدارة رأس المال البشري في مجموعة السلام القابضة.']]]],
    privacy:['سياسة الخصوصية', 'كيف تتعامل المنصة مع البيانات', [
      ['البيانات التي نجمعها', ['بيانات حسابك: الاسم والبريد الإلكتروني والمسمى الوظيفي.', 'بيانات الامتثال الشهرية لكل شركة والمرفقات التي تُرفع لإثباتها.', 'سجل بالإجراءات التي تتم على المنصة: من نفّذها ومتى.']],
      ['كيف نستخدمها', ['لإدارة دورة الإدخال والاعتماد الشهرية، وعرض المؤشرات المعتمدة لأصحاب الصلاحية، والرجوع إلى سجل التدقيق عند الحاجة.']],
      ['من يطّلع عليها', ['يرى كل مستخدم بيانات الشركات المعيّن عليها فقط حسب دوره. مدير رأس المال البشري ومسؤولو المنصة وقيادة المجموعة يطّلعون على جميع الشركات.']],
      ['المرفقات', ['يجب إخفاء البيانات الشخصية للموظفين (مثل أرقام الهوية والرواتب الفردية) قبل رفع أي مرفق، ما لم يكن ذلك مطلوبًا للإثبات.']],
      ['الحفظ والحماية', ['تُحفظ البيانات على خوادم المجموعة، وكلمات المرور مشفّرة ولا يمكن لأحد الاطلاع عليها. تستخدم المنصة ملف ارتباط واحدًا لإبقاء جلسة الدخول فقط.']]]],
    terms:['شروط الاستخدام', 'عند استخدامك المنصة فأنت توافق على ما يلي', [
      ['الاستخدام المصرّح به', ['المنصة مخصصة لموظفي مجموعة السلام القابضة وشركاتها ممن مُنحوا صلاحية، ولأغراض العمل فقط.']],
      ['الحساب', ['الحساب شخصي ولا يجوز مشاركته أو استخدام حساب غيرك. حافظ على سرية كلمة المرور، وأبلغ مسؤول المنصة فورًا عند الاشتباه في استخدام حسابك.']],
      ['صحة البيانات', ['أنت مسؤول عن دقة الأرقام التي تدخلها ومطابقتها للمنصات الحكومية في تاريخها، وعن صحة المرفقات التي ترفعها.']],
      ['السرية', ['بيانات المنصة سرية، ولا يجوز نسخها أو مشاركتها خارج نطاق العمل دون إذن.']],
      ['المتابعة', ['تُسجَّل الإجراءات على المنصة في سجل التدقيق، وقد يُوقف الحساب عند إساءة الاستخدام.']]]]
  };
  const [title, sub, sections] = pages[page];
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {}, title), h('p', {}, sub))));
  root.append(h('section', {class:'card info-page'}, sections.map(([t, paras]) =>
    h('div', {class:'info-sec'}, h('h3', {}, t), paras.length > 1 ? h('ul', {}, paras.map(x => h('li', {}, x))) : h('p', {}, paras[0])))));
}
async function exportWorkbook() {
  let dl = null;
  try { dl = await use('downloads'); } catch (e) { dl = null; }
  if (!dl) { toast('التصدير غير متاح في هذا العرض'); return; }
  let X;
  try { X = await loadXlsx(); } catch (e) { toast('تعذّر تحميل أداة إكسل، حاول مرة أخرى'); return; }
  const rows = [...S.approved.values()].filter(a => canView(a.company)).sort((a, b) => b.period.localeCompare(a.period) || coIndex(a.company) - coIndex(b.company));
  const fmtX = (f, v) => v == null ? '' : f.t === 'pct' ? +(v * 100).toFixed(2) : v;
  const main = rows.map(a => {
    const r = {'الفترة':a.period, 'الشركة':coName(a.company), 'الإصدار':a.version || 1, 'تاريخ الاعتماد':a.approvedAt ? a.approvedAt.slice(0, 10) : '', 'بيانات تجريبية':a.sample ? 'نعم' : ''};
    for (const f of FIELDS) r[f.label] = fmtX(f, a.values?.[f.k]);
    r['التوطين المعتمد للحساب (%)'] = actualRate(a.values) == null ? '' : +(actualRate(a.values) * 100).toFixed(2);
    r['فجوة التوطين'] = gapOf(a.values) ?? '';
    return r;
  });
  const certs = rows.flatMap(a => (a.certificates || []).map(c => ({'الفترة':a.period, 'الشركة':coName(a.company), 'الشهادة':c.certificate, 'الجهة':c.platform, 'تاريخ الانتهاء':c.expiry_date || ''})));
  const wb = X.utils.book_new();
  wb.Workbook = {Views:[{RTL:true}]};
  X.utils.book_append_sheet(wb, X.utils.json_to_sheet(main.length ? main : [{'ملاحظة':'لا توجد بيانات معتمدة'}]), 'البيانات المعتمدة');
  X.utils.book_append_sheet(wb, X.utils.json_to_sheet(certs.length ? certs : [{'ملاحظة':'لا توجد شهادات'}]), 'الشهادات');
  const profRows = rows.flatMap(a => (a.professions || []).map(x => {
    const r = {'الفترة':a.period, 'الشركة':coName(a.company), 'المجموعة المهنية':x.name || '', 'نسبة التوطين المطلوبة (%)':x.rate == null ? '' : +(x.rate * 100).toFixed(2), 'حالة الالتزام':PROF_STATUS[x.status] || ''};
    for (const f of PROF_FIELDS) r[f.label] = x[f.k] ?? '';
    r['عدد السعوديين المتبقي'] = profRemaining(x) ?? '';
    return r;
  }));
  X.utils.book_append_sheet(wb, X.utils.json_to_sheet(profRows.length ? profRows : [{'ملاحظة':'لا توجد بيانات توطين مهن'}]), 'توطين المهن');
  if (S.isOwner) X.utils.book_append_sheet(wb, X.utils.json_to_sheet(S.audit.map(a => ({'الوقت':a.at, 'المستخدم':nameOf(a.by), 'الإجراء':a.action, 'الشركة':a.company ? coName(a.company) : '', 'الفترة':a.period || '', 'التفاصيل':a.detail || ''}))), 'سجل التدقيق');
  const out = X.write(wb, {bookType:'xlsx', type:'array'});
  try {
    await dl.save({filename:'hcm-compliance-' + new Date().toISOString().slice(0, 10) + '.xlsx', data:new Blob([out], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})});
    logEvent('تصدير البيانات المعتمدة', null, null, rows.length + ' ملف');
  } catch (e) { if (e && e.code !== 'declined') toast('تعذّر حفظ الملف'); }
}

/* ================= users (admin) ================= */
const U = {list:null, loading:false, error:null};
const ROLE_OPTS = [['none', 'بلا صلاحية'], ['hr', 'ممثل الموارد البشرية'], ['manager', 'مدير الشركة'], ['custom', 'مخصص حسب الشركة'], ['group', 'قيادة المجموعة'], ['admin', 'مسؤول المنصة']];
async function usersApi(method, path, body) {
  const res = await fetch('/api/admin/users' + path, {method, credentials:'same-origin',
    headers:body ? {'Content-Type':'application/json'} : {}, body:body ? JSON.stringify(body) : undefined});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'تعذّر تنفيذ الطلب');
  return data;
}
async function loadUsers() {
  if (U.loading) return;
  U.loading = true;
  try { U.list = await usersApi('GET', ''); U.error = null; for (const u of U.list) S.names.set(u.id, u.name); }
  catch (e) { U.error = e.message; }
  U.loading = false;
  if (S.route.page === 'admin' && !document.querySelector('dialog.u-dlg[open]')) render();
}
function adminCfg() {
  const c = clone(cfg());
  if (!c.companies || !c.companies.length) c.companies = clone(DEFAULT_COMPANIES);
  c.access = access(); delete c.assignments;
  c.groupViewers = c.groupViewers || []; c.admins = c.admins || [];
  return c;
}
function permsOf(uid, c = adminCfg()) {
  const roles = {};
  for (const co of companies()) {
    const a = c.access[co.key] || {managers:[], hr:[]};
    roles[co.key] = a.managers.includes(uid) ? 'manager' : a.hr.includes(uid) ? 'hr' : null;
  }
  const set = [...new Set(Object.values(roles).filter(Boolean))];
  const kind = c.admins.includes(uid) ? 'admin' : c.groupViewers.includes(uid) ? 'group' : !set.length ? 'none' : set.length === 1 ? set[0] : 'custom';
  return {kind, roles};
}
function permCells(u, c) {
  if (u.role === 'owner') return [h('span', {class:'pill p-info'}, ROLE_T.owner), h('span', {class:'muted'}, 'جميع الشركات')];
  const {kind, roles} = permsOf(u.id, c);
  if (kind === 'admin') return [h('span', {class:'pill p-info'}, ROLE_T.admin), h('span', {class:'muted'}, 'جميع الشركات')];
  if (kind === 'group') return [h('span', {class:'pill p-ok'}, ROLE_T.group), h('span', {class:'muted'}, 'جميع الشركات (اطلاع)')];
  if (kind === 'none') return [h('span', {class:'pill p-warn'}, 'بلا صلاحية'), h('span', {class:'muted'}, '—')];
  const cos = companies().filter(co => roles[co.key]);
  return [
    h('div', {class:'people'}, [...new Set(cos.map(co => roles[co.key]))].map(r => h('span', {class:'pill p-mute'}, ROLE_T[r]))),
    h('div', {class:'u-cos'}, cos.map(co => h('span', {}, co.name + (kind === 'custom' ? ' · ' + ROLE_T[roles[co.key]] : ''))))
  ];
}
let usrCat = 'all', usrCo = '';
function usersSection() {
  const sec = h('section', {class:'card', id:'users'});
  const head = h('div', {class:'u-head'},
    h('div', {}, h('h2', {}, 'المستخدمون'), h('p', {class:'sub'}, 'أضف المستخدمين وعدّل بياناتهم وصلاحياتهم والشركات التي يعملون عليها')),
    h('button', {type:'button', class:'primary', onclick:() => openUserDialog(null)}, '+ إضافة مستخدم'));
  sec.append(head);
  if (!U.list) {
    if (!U.loading) loadUsers();
    sec.append(U.error ? h('p', {class:'muted'}, U.error) : skeleton(4));
    return sec;
  }
  const c = adminCfg();
  const noRole = U.list.filter(u => !u.disabled && u.role !== 'owner' && permsOf(u.id, c).kind === 'none').length;
  const cat = u => { if (u.disabled) return ['off']; if (u.role === 'owner') return ['admin']; const p = permsOf(u.id, c);
    return p.kind === 'admin' ? ['admin'] : p.kind === 'group' ? ['group'] : p.kind === 'none' ? ['none'] : [...new Set(Object.values(p.roles).filter(Boolean))]; };
  const cosOf = u => { if (u.role === 'owner') return null; const p = permsOf(u.id, c); return ['admin', 'group'].includes(p.kind) ? null : Object.keys(p.roles).filter(k => p.roles[k]); };
  const cats = [['all', 'الكل'], ['admin', 'الإدارة'], ['group', ROLE_T.group], ['manager', 'مديرو الشركات'], ['hr', 'ممثلو الموارد البشرية'], ['none', 'بلا صلاحية'], ['off', 'معطّلون']];
  const count = k => k === 'all' ? U.list.length : U.list.filter(u => cat(u).includes(k)).length;
  let q = '';
  const shownN = h('span', {class:'small muted'});
  const apply = () => { let n = 0; for (const tr of tbody.children) { const r = tr._r;
    tr.hidden = !((usrCat === 'all' || r.cats.includes(usrCat)) && (!usrCo || (r.cos || []).includes(usrCo)) && (!q || tr.dataset.q.includes(q))); if (!tr.hidden) n++; }
    shownN.textContent = n === U.list.length ? 'عدد المستخدمين: ' + n : 'يظهر ' + n + ' من ' + U.list.length; };
  const search = h('input', {type:'search', class:'u-search', placeholder:'ابحث بالاسم أو البريد أو المسمى', 'aria-label':'بحث في المستخدمين', oninput:e => { q = e.target.value.trim().toLowerCase(); apply(); }});
  sec.append(h('div', {class:'u-chips', role:'group', 'aria-label':'تصفية حسب الصلاحية'}, cats.filter(([k]) => k === 'all' || count(k) || usrCat === k).map(([k, t]) =>
    h('button', {type:'button', class:'u-chip' + (usrCat === k ? ' on' : '') + (k === 'none' && count(k) ? ' warn' : ''), 'aria-pressed':usrCat === k ? 'true' : 'false', onclick:() => { usrCat = k; render(); }}, t, h('span', {}, String(count(k)))))),
    h('div', {class:'u-tools'}, search,
      h('select', {class:'act-sel' + (usrCo ? ' on' : ''), 'aria-label':'الشركة', onchange:e => { usrCo = e.target.value; apply(); e.target.classList.toggle('on', !!usrCo); }},
        h('option', {value:''}, 'كل الشركات'), companies().map(co => h('option', {value:co.key, selected:co.key === usrCo ? true : null}, co.name))), shownN));
  const tbody = h('tbody', {}, U.list.map(u => {
    const [perm, cos] = permCells(u, c);
    const tr = h('tr', {'data-q':[u.name, u.email, u.title].join(' ').toLowerCase(), class:'u-row' + (u.disabled ? ' u-off' : ''), tabindex:0,
      onclick:e => { if (!e.target.closest('a,button')) openUserDialog(u); }, onkeydown:e => { if (e.key === 'Enter' && e.target === tr) openUserDialog(u); }},
      h('td', {}, h('div', {class:'u-who'}, h('i', {class:'ac-av', style:'--h:' + hue(u.id), 'aria-hidden':'true'}, (u.name || '؟').trim()[0]),
        h('div', {}, h('b', {}, u.name, u.id === S.me ? h('span', {class:'small muted'}, ' (أنت)') : null), h('span', {class:'u-mail', dir:'ltr'}, u.email)))),
      h('td', {}, u.title || h('span', {class:'muted'}, '—')),
      h('td', {}, perm),
      h('td', {class:'wrap'}, cos),
      h('td', {class:'u-last', title:u.lastLogin ? dtFmt.format(new Date(u.lastLogin)) : null}, u.lastLogin ? agoFmt(u.lastLogin) : h('span', {class:'muted'}, 'لم يدخل بعد')),
      h('td', {}, h('span', {class:'u-st'}, h('span', {class:'pill ' + (u.disabled ? 'p-bad' : 'p-ok')}, u.disabled ? 'معطّل' : 'نشط'),
        h('span', {class:'u-2fa' + (u.totp ? ' on' : ''), role:'img', title:u.totp ? 'التحقق بخطوتين مفعّل' : 'التحقق بخطوتين غير مفعّل', 'aria-label':u.totp ? 'التحقق بخطوتين مفعّل' : 'التحقق بخطوتين غير مفعّل'}, icon('shield', 15)))),
      h('td', {}, h('button', {type:'button', class:'dlg-x u-edit', title:'تعديل', 'aria-label':'تعديل ' + u.name, onclick:() => openUserDialog(u)}, icon('edit', 15))));
    tr._r = {cats:cat(u), cos:cosOf(u)};
    return tr;
  }));
  sec.append(h('div', {class:'tbl'}, h('table', {class:'u-table'},
    h('thead', {}, h('tr', {}, ['المستخدم', 'المسمى الوظيفي', 'الصلاحية', 'الشركة', 'آخر دخول', 'الحالة', ''].map(x => h('th', {}, x)))), tbody)));
  apply();
  return sec;
}
function openUserDialog(u) {
  const isNew = !u, isOwnerAcc = u?.role === 'owner';
  const c = adminCfg();
  const cur = u ? permsOf(u.id, c) : {kind:'none', roles:{}};
  const lockedAdmin = cur.kind === 'admin' && !S.isRealOwner; // only the owner changes platform admins
  const field = (label, input, hint) => h('label', {class:'f'}, label, input, hint ? h('span', {class:'small muted', style:'font-weight:400'}, hint) : null);
  const name = h('input', {required:true, maxlength:80, value:u?.name || '', autocomplete:'off'});
  const email = h('input', {type:'email', required:true, dir:'ltr', value:u?.email || '', autocomplete:'off'});
  const title = h('input', {maxlength:100, value:u?.title || '', placeholder:'مثال: أخصائي موارد بشرية'});
  const pass = h('input', {type:'text', dir:'ltr', autocomplete:'new-password', minlength:8, placeholder:isNew ? '8 أحرف على الأقل' : 'اتركها فارغة للإبقاء على الحالية'});
  const role = h('select', {disabled:isOwnerAcc || lockedAdmin}, ROLE_OPTS
    .filter(([k]) => k !== 'admin' || S.isRealOwner || cur.kind === 'admin')
    .map(([k, label]) => h('option', {value:k, selected:k === cur.kind}, label)));
  const checks = companies().map(co => {
    const box = h('input', {type:'checkbox', value:co.key, checked:!!cur.roles[co.key]});
    const sel = h('select', {'aria-label':'الدور في ' + co.name}, ['hr', 'manager'].map(r => h('option', {value:r, selected:(cur.roles[co.key] || 'hr') === r}, ROLE_T[r])));
    return {co, box, sel, row:h('div', {class:'u-co'}, h('label', {}, box, ' ', co.name), sel)};
  });
  const coWrap = h('div', {class:'u-cos-edit'}, checks.map(x => x.row));
  const coField = h('div', {class:'f'}, 'الشركة', coWrap);
  const sync = () => {
    const k = role.value;
    coField.hidden = !['hr', 'manager', 'custom'].includes(k);
    for (const x of checks) { x.sel.hidden = k !== 'custom'; x.sel.disabled = !x.box.checked; }
  };
  role.addEventListener('change', sync);
  for (const x of checks) x.box.addEventListener('change', sync);
  const err = h('div', {class:'banner bad', role:'alert', hidden:true});
  const saveBtn = h('button', {type:'submit', class:'primary'}, isNew ? 'إضافة المستخدم' : 'حفظ التغييرات');
  const canToggle = !isNew && !isOwnerAcc && u.id !== S.me;
  const toggleBtn = canToggle ? h('button', {type:'button', class:u.disabled ? '' : 'danger', onclick:async () => {
    try { await usersApi('PATCH', '/' + u.id, {disabled:!u.disabled}); logEvent(u.disabled ? 'تفعيل مستخدم' : 'تعطيل مستخدم', null, null, u.name);
      toast(u.disabled ? 'فُعّل الحساب' : 'عُطّل الحساب'); dlg.close(); U.list = null; loadUsers(); }
    catch (e2) { err.textContent = e2.message; err.hidden = false; }
  }}, u.disabled ? 'تفعيل الحساب' : 'تعطيل الحساب') : null;
  const form = h('form', {method:'dialog', class:'u-form', onsubmit:async e => {
    e.preventDefault();
    err.hidden = true;
    const k = role.value;
    const picked = checks.filter(x => x.box.checked);
    if (['hr', 'manager', 'custom'].includes(k) && !picked.length) { err.textContent = 'اختر شركة واحدة على الأقل'; err.hidden = false; return; }
    if (isNew && pass.value.length < 8) { err.textContent = 'كلمة المرور يجب ألا تقل عن 8 أحرف'; err.hidden = false; return; }
    saveBtn.disabled = true;
    try {
      const body = {name:name.value, email:email.value, title:title.value};
      if (pass.value) body.password = pass.value;
      const saved = isNew ? await usersApi('POST', '', body) : await usersApi('PATCH', '/' + u.id, body);
      S.names.set(saved.id, saved.name);
      if (!isOwnerAcc && !lockedAdmin) {
        const n = adminCfg(), id = saved.id;
        for (const co of companies()) { const a = n.access[co.key]; a.managers = a.managers.filter(x => x !== id); a.hr = a.hr.filter(x => x !== id); }
        n.groupViewers = n.groupViewers.filter(x => x !== id);
        if (S.isRealOwner) n.admins = n.admins.filter(x => x !== id);
        if (k === 'admin' && S.isRealOwner) n.admins.push(id);
        else if (k === 'group') n.groupViewers.push(id);
        else if (['hr', 'manager', 'custom'].includes(k)) for (const x of picked) {
          const r = k === 'custom' ? x.sel.value : k;
          n.access[x.co.key][r === 'manager' ? 'managers' : 'hr'].push(id);
        }
        const before = permsOf(id, adminCfg()), after = permsOf(id, n);
        if (JSON.stringify(before) !== JSON.stringify(after)) {
          const label = ROLE_OPTS.find(o => o[0] === k)[1];
          await saveConfig(n, 'حُفظت صلاحيات ' + saved.name, ['تعديل صلاحيات مستخدم', null, saved.name + ' · ' + label + (picked.length && k !== 'group' && k !== 'admin' && k !== 'none' ? ' · ' + picked.map(x => x.co.name).join('، ') : '')]);
        }
      }
      if (isNew) { logEvent('إضافة مستخدم', null, null, saved.name + ' · ' + saved.email); toast('أُضيف ' + saved.name); }
      else if (body.password || ['name', 'email', 'title'].some(f => (u[f] || '') !== (saved[f] || ''))) { logEvent('تعديل بيانات مستخدم', null, null, saved.name + (body.password ? ' · إعادة تعيين كلمة المرور' : '')); toast('حُفظت بيانات ' + saved.name); }
      dlg.close();
      U.list = null; loadUsers();
    } catch (e2) { err.textContent = e2.message; err.hidden = false; saveBtn.disabled = false; }
  }},
    h('div', {class:'u-dlg-h'}, h('h2', {}, isNew ? 'إضافة مستخدم' : 'تعديل المستخدم'), h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18))),
    err,
    h('div', {class:'u-grid'},
      field('الاسم', name), field('البريد الإلكتروني', email, 'يُستخدم لتسجيل الدخول'),
      field('المسمى الوظيفي', title), (!isNew && u.id === S.me) ? h('div', {class:'f'}, 'كلمة المرور', h('a', {class:'btn-link', href:'#settings', onclick:() => dlg.close()}, 'غيّر كلمة مرورك من الإعدادات'), h('span', {class:'small muted', style:'font-weight:400'}, 'تُطلب كلمة المرور الحالية'))
        : field(isNew ? 'كلمة المرور' : 'كلمة مرور جديدة', pass, isNew ? 'أرسلها للمستخدم ليغيّرها لاحقًا' : null)),
    field('الصلاحية', role, isOwnerAcc ? 'مالك المنصة: صلاحيات كاملة على جميع الشركات' : lockedAdmin ? 'تعديل مسؤولي المنصة متاح للمالك فقط' : null),
    coField,
    !isNew && u.totp && !(isOwnerAcc && !S.isRealOwner) ? h('div', {class:'row', style:'margin:0;gap:8px;align-items:center'}, h('span', {class:'small muted'}, 'التحقق بخطوتين مفعّل لهذا المستخدم.'),
      h('button', {type:'button', class:'link', onclick:async () => { if (!confirm('إعادة تعيين التحقق بخطوتين لـ' + u.name + '؟ سيُطلب منه إعداده من جديد.')) return; try { await window.hcmAccount.reset2fa(u.id); logEvent('إعادة تعيين التحقق بخطوتين', null, null, u.name); toast('أُعيد التعيين'); dlg.close(); U.list = null; loadUsers(); } catch (e2) { err.textContent = e2.message; err.hidden = false; } }}, 'إعادة تعيين (فقد جواله)')) : null,
    h('div', {class:'u-actions'}, saveBtn, h('button', {type:'button', onclick:() => dlg.close()}, 'إلغاء'), toggleBtn ? h('span', {style:'margin-inline-start:auto'}, toggleBtn) : null));
  const dlg = h('dialog', {class:'u-dlg', 'aria-label':isNew ? 'إضافة مستخدم' : 'تعديل المستخدم'}, form);
  dlg.addEventListener('close', () => { dlg.remove(); if (S.route.page === 'admin') render(); });
  document.querySelector('.app').append(dlg);
  sync();
  dlg.showModal();
  name.focus();
}

const SYS = {data:null, loading:false, error:null, busy:false};
async function loadSystem() {
  if (SYS.loading || !window.hcmAccount) return;
  SYS.loading = true;
  try { SYS.data = await window.hcmAccount.system(); SYS.error = null; } catch (e) { SYS.error = e.message; }
  SYS.loading = false;
  if (S.route.page === 'admin') render();
}
const fmtSize = b => b < 1024 * 1024 ? Math.max(1, Math.round(b / 1024)) + ' ك.ب' : (b / 1024 / 1024).toFixed(1) + ' م.ب';
// Arabic counted nouns: 1 · 2 · 3–10 · 11+
const arCount = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n + ' ' + (n <= 10 ? few : many);
// One line at the top of the system tab that says what needs attention, and jumps to it.
function withHealth(cards, d, xt, c0, https) {
  const ids = {'الأمان':'sys-sec', 'الميزات الاختيارية':'sys-feat', 'التقرير الشهري التلقائي':'sys-rep', 'ملف أدلة المراجعين':'sys-ev', 'سياسة الاحتفاظ بالمرفقات':'sys-ret',
    'النسخ الاحتياطي':'sys-bak', 'البريد الإلكتروني':'sys-mail', 'الاتصال الآمن (HTTPS)':'sys-https', 'سجل الأخطاء':'sys-err'};
  for (const cd of cards) { const t2 = cd.querySelector('h2')?.textContent; if (ids[t2]) cd.id = ids[t2]; }
  const last = d.backups[0], fresh = last && Date.now() - new Date(last.at) < 2 * 86400000;
  const tiles = [
    ['sys-sec', 'shield', 'التحقق بخطوتين', c0.require2faAdmins ? 'إلزامي للمسؤولين' : 'اختياري', c0.require2faAdmins ? 'ok' : 'warn'],
    ['sys-mail', 'mail', 'البريد', d.mail ? (d.mailMode === 'log' ? 'وضع التجربة' : 'مفعّل') : 'غير مفعّل', d.mail && d.mailMode !== 'log' ? 'ok' : 'warn'],
    ['sys-https', 'lock', 'الاتصال الآمن', https ? 'مفعّل' : 'غير مفعّل', https ? 'ok' : 'warn'],
    ['sys-bak', 'cloud', 'النسخ الاحتياطي', last ? 'آخر نسخة ' + agoFmt(last.at) : 'لا توجد نسخ', fresh ? 'ok' : 'bad'],
    ['sys-bak', 'download', 'نسخة خارج الخادم', d.lastDownload ? 'آخر تنزيل ' + agoFmt(d.lastDownload.at) : 'لم تُنزَّل بعد', d.lastDownload && Date.now() - new Date(d.lastDownload.at) < (d.offsiteDays || 7) * 86400000 ? 'ok' : 'warn'],
    ['sys-err', 'flag', 'سجل الأخطاء', xt.errors.length ? arCount(xt.errors.length, 'خطأ واحد مسجّل', 'خطآن مسجّلان', 'أخطاء مسجّلة', 'خطأً مسجّلًا') : 'لا توجد أخطاء', xt.errors.length ? 'bad' : 'ok']];
  const need = tiles.filter(x => x[4] !== 'ok').length;
  return [h('section', {class:'sys-health', 'aria-label':'حالة النظام'},
    h('div', {class:'sys-h-t'}, h('b', {}, 'حالة النظام'), h('span', {class:need ? 'warn' : 'ok'}, need ? arCount(need, 'بند واحد يحتاج انتباهك', 'بندان يحتاجان انتباهك', 'بنود تحتاج انتباهك', 'بندًا يحتاج انتباهك') : 'كل شيء يعمل كما ينبغي')),
    h('div', {class:'sys-tiles'}, tiles.map(([id, ic, t2, v, cls]) => h('button', {type:'button', class:'sys-tile ' + cls, onclick:() => document.getElementById(id)?.scrollIntoView({behavior:'smooth', block:'start'})},
      h('span', {class:'st-ic'}, icon(ic, 18)), h('span', {class:'st-t'}, h('small', {}, t2), h('b', {}, v)))))), ...cards];
}
// A small dropdown opens towards the side with room: in Arabic and English, and wherever its button sits.
function fitMiniMenu(e) {
  const d = e.currentTarget, m = d.querySelector('.mini-menu-p'); if (!m || !d.open) return;
  m.classList.remove('to-start');
  const r = m.getBoundingClientRect(), vw = document.documentElement.clientWidth;
  if (r.left < 8 || r.right > vw - 8) m.classList.add('to-start');
}
// after a backup download, reload the system data so «last download» updates
const refreshSoon = () => setTimeout(() => { SYS.data = null; loadSystem(); }, 1500);
function systemSection() {
  if (!window.hcmAccount) return [h('section', {class:'card'}, h('p', {class:'muted'}, 'إعدادات النظام غير متاحة.'))];
  if (!SYS.data) { if (!SYS.loading) loadSystem(); return [h('section', {class:'card'}, SYS.error ? h('p', {class:'muted'}, SYS.error) : skeleton(5))]; }
  const d = SYS.data, https = location.protocol === 'https:';
  if (!SYS.extra && !SYS.extraLoading) { SYS.extraLoading = true; Promise.all([window.hcmAccount.logins(), window.hcmAccount.errors()]).then(([l, e2]) => { SYS.extra = {logins:l, errors:e2}; SYS.extraLoading = false; if (S.route.page === 'admin') render(); }).catch(() => { SYS.extraLoading = false; }); }
  const xt = SYS.extra || {logins:[], errors:[]};
  const c0 = adminCfg();
  const secCard = h('section', {class:'card'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'الأمان'), h('p', {class:'sub'}, 'التحقق بخطوتين وجلسات الدخول'))),
    h('label', {class:'pref-row'}, h('input', {type:'checkbox', checked:!!c0.require2faAdmins, disabled:!S.isRealOwner, onchange:e => { const n = adminCfg(); n.require2faAdmins = e.target.checked; saveConfig(n, e.target.checked ? 'أصبح التحقق بخطوتين إلزاميًا للمسؤولين' : 'أُلغي إلزام التحقق بخطوتين', ['تعديل إعدادات الأمان', null, e.target.checked ? 'إلزام التحقق بخطوتين للمسؤولين' : 'إلغاء الإلزام']); }}),
      h('span', {}, 'إلزام التحقق بخطوتين لمدير رأس المال البشري ومسؤولي المنصة', S.isRealOwner ? null : h('small', {class:'muted'}, ' · يغيّره المالك فقط'))),
    h('p', {class:'small muted', style:'margin:6px 0 0'}, 'تنتهي الجلسة بعد ساعة من عدم النشاط (الإعداد SESSION_IDLE_MINUTES)، وكلمات المرور الجديدة يجب أن تحتوي على حروف وأرقام.'),
    h('h3', {class:'me-h3', style:'margin:16px 0 8px'}, 'سجل الدخول · آخر ' + xt.logins.length + ' محاولة'),
    xt.logins.length ? cardTable(h('div', {class:'tbl', style:'max-height:22rem;overflow:auto'}, h('table', {}, h('thead', {}, h('tr', {}, ['الوقت', 'المستخدم', 'الطريقة', 'النتيجة', 'عنوان IP'].map(t2 => h('th', {}, t2)))),
      h('tbody', {}, xt.logins.map(l => h('tr', {}, h('td', {class:'mute'}, dtFmt.format(new Date(l.at))), h('td', {}, l.user_name || l.email || '—'),
        h('td', {class:'mute'}, {password:'كلمة المرور', '2fa':'رمز التحقق', google:'Google', '2fa-setup':'إعداد التحقق'}[l.method] || l.method),
        h('td', {}, h('span', {class:'pill ' + (l.ok ? 'p-ok' : 'p-bad')}, l.ok ? (l.reason === 'enabled' ? 'فُعّل' : l.reason === 'disabled' ? 'أُوقف' : 'نجح') : 'فشل · ' + ({'wrong password':'كلمة مرور خاطئة', 'unknown email':'بريد غير مسجّل', disabled:'حساب معطّل', 'wrong code':'رمز خاطئ', 'domain not allowed':'نطاق غير مسموح', 'no account':'لا يوجد حساب'}[l.reason] || l.reason || ''))),
        h('td', {class:'mute', dir:'ltr'}, l.ip || '—'))))))) : skeleton(2));
  const errCard = h('section', {class:'card'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'سجل الأخطاء'), h('p', {class:'sub'}, 'أخطاء الخادم والمتصفح التي حدثت أثناء الاستخدام')),
      xt.errors.length ? h('button', {type:'button', onclick:async () => { await window.hcmAccount.clearErrors(); SYS.extra = null; render(); toast('مُسح السجل'); }}, 'مسح السجل') : null),
    xt.errors.length ? h('div', {class:'err-list'}, xt.errors.map(e2 => h('details', {}, h('summary', {}, h('span', {class:'pill ' + (e2.source === 'client' ? 'p-info' : 'p-bad') + ' plain'}, e2.source === 'client' ? 'المتصفح' : 'الخادم'),
      h('span', {class:'err-msg'}, e2.message), h('small', {class:'muted'}, dtFmt.format(new Date(e2.at)) + (e2.user_name ? ' · ' + e2.user_name : ''))),
      h('pre', {dir:'ltr'}, [e2.url, e2.detail].filter(Boolean).join('\n') || '—'))))
      : h('p', {class:'me-ok'}, '✓ لا توجد أخطاء مسجّلة.'));
  const status = (ok, on, off) => h('span', {class:'pill ' + (ok ? 'p-ok' : 'p-warn')}, ok ? on : off);
  const code = t => h('code', {class:'sys-code', dir:'ltr'}, t);
  const featCard = h('section', {class:'card'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'الميزات الاختيارية'), h('p', {class:'sub'}, 'ميزات تضيف بيانات شخصية، فعّلها بعد مراجعة متطلبات حماية البيانات'))),
    h('label', {class:'pref-row'}, h('input', {type:'checkbox', checked:!!c0.features?.expiries, onchange:e => { const n = adminCfg(); n.features = {...(n.features || {}), expiries:e.target.checked}; saveConfig(n, e.target.checked ? 'فُعّلت متابعة الإقامات والرخص' : 'أُوقفت متابعة الإقامات والرخص', ['تعديل الميزات', null, (e.target.checked ? 'تفعيل' : 'إيقاف') + ' متابعة الإقامات والرخص بالأسماء']); }}),
      h('span', {}, 'متابعة الإقامات ورخص العمل بأسماء الموظفين', h('small', {class:'muted', style:'display:block'}, 'تُحفظ آخر 4 أرقام فقط من رقم الإقامة، ويطّلع عليها فريق الشركة ومدير رأس المال البشري فقط، وتُرسل تذكيرات قبل الانتهاء بـ 30 و7 أيام.'))));
  // scheduled report
  const rs = c0.reportSchedule || {enabled:false, mode:'allApproved', day:10, recipients:[]};
  if (!U.list && !U.loading) loadUsers();
  const people = (U.list || []).filter(u => !u.disabled);
  const saveRs = patch => { const n = adminCfg(); n.reportSchedule = {...rs, ...patch}; saveConfig(n, 'حُفظ إعداد التقرير الشهري', ['تعديل التقرير الشهري التلقائي', null, n.reportSchedule.enabled ? 'مفعّل' : 'موقوف']); };
  const reportCard = h('section', {class:'card'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'التقرير الشهري التلقائي'), h('p', {class:'sub'}, 'ملخص بالبريد لقيادة المجموعة بأرقام الشركات المعتمدة')), d.mail ? null : h('span', {class:'pill p-warn'}, 'يحتاج تفعيل البريد')),
    h('label', {class:'pref-row'}, h('input', {type:'checkbox', checked:!!rs.enabled, onchange:e => saveRs({enabled:e.target.checked})}), h('span', {}, 'إرسال التقرير تلقائيًا')),
    h('div', {class:'row', style:'margin:10px 0;gap:12px;align-items:end'},
      h('label', {class:'f'}, 'متى', h('select', {onchange:e => saveRs({mode:e.target.value})}, h('option', {value:'allApproved', selected:rs.mode !== 'day' ? true : null}, 'عند اعتماد كل الشركات'), h('option', {value:'day', selected:rs.mode === 'day' ? true : null}, 'في يوم محدد من الشهر'))),
      rs.mode === 'day' ? h('label', {class:'f'}, 'اليوم', h('input', {type:'number', min:1, max:28, value:rs.day || 10, style:'width:6rem', onchange:e => saveRs({day:Math.min(28, Math.max(1, +e.target.value || 10))})})) : null),
    h('div', {class:'f'}, 'المستلمون', h('div', {class:'rcpt'}, people.length ? people.map(u => h('label', {class:'pref-row'}, h('input', {type:'checkbox', checked:(rs.recipients || []).includes(u.id), onchange:e => saveRs({recipients:e.target.checked ? [...new Set([...(rs.recipients || []), u.id])] : (rs.recipients || []).filter(x => x !== u.id)})}), h('span', {}, u.name, h('small', {class:'muted'}, ' · ' + (u.title || u.email))))) : skeleton(2))),
    h('div', {class:'row', style:'margin-top:10px'}, h('a', {class:'btn-link', href:'/api/admin/report/preview', target:'_blank', rel:'noopener'}, 'معاينة الرسالة'),
      h('button', {type:'button', disabled:!d.mail || !(rs.recipients || []).length, onclick:async () => { try { const r = await window.hcmAccount.sendReport(null, rs.recipients); toast('أُرسل تقرير ' + periodLabel(r.period) + ' إلى ' + r.sent + ' مستلم'); } catch (e) { toast(e.message); } }}, 'إرسال الآن')));
  // evidence pack
  const evPeriods = approvedPeriods().slice().reverse();
  const evP = h('select', {}, evPeriods.map(x => h('option', {value:x}, periodLabel(x))));
  const evC = h('select', {}, h('option', {value:''}, 'كل الشركات'), companies().map(c => h('option', {value:c.key}, c.name)));
  const evidenceCard = h('section', {class:'card'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'ملف أدلة المراجعين'), h('p', {class:'sub'}, 'ملف مضغوط فيه البيانات المعتمدة ومرفقاتها ومسار الاعتماد وسجل التدقيق لفترة'))),
    evPeriods.length ? h('div', {class:'row', style:'margin:0;gap:12px;align-items:end'}, h('label', {class:'f'}, 'الفترة', evP), h('label', {class:'f'}, 'الشركة', evC),
      h('button', {type:'button', class:'primary', onclick:() => { const a2 = document.createElement('a'); a2.href = '/api/admin/evidence?period=' + evP.value + (evC.value ? '&company=' + evC.value : ''); a2.download = ''; document.body.append(a2); a2.click(); a2.remove(); toast('جارٍ تجهيز الملف…'); }}, icon('doc', 15), ' تنزيل الملف'))
      : h('p', {class:'muted'}, 'لا توجد فترات معتمدة بعد.'));
  // retention
  const rt = c0.retention || {enabled:false, months:36};
  const rtSel = h('select', {onchange:e => { const n = adminCfg(); n.retention = {...rt, months:+e.target.value}; SYS.rtPrev = null; saveConfig(n, 'حُفظت مدة الاحتفاظ', ['تعديل سياسة الاحتفاظ', null, e.target.value + ' شهرًا']); }}, [12, 24, 36, 60, 84].map(m => h('option', {value:m, selected:m === rt.months ? true : null}, m + ' شهرًا')));
  if (!SYS.rtPrev && !SYS.rtLoading) { SYS.rtLoading = true; window.hcmAccount.retentionPreview(rt.months || 36).then(r => { SYS.rtPrev = r; SYS.rtLoading = false; if (S.route.page === 'admin') render(); }).catch(() => { SYS.rtLoading = false; }); }
  const pv = SYS.rtPrev;
  const retentionCard = h('section', {class:'card'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'سياسة الاحتفاظ بالمرفقات'), h('p', {class:'sub'}, 'حذف مرفقات الملفات المعتمدة القديمة مع بقاء الأرقام وسجل التدقيق'))),
    h('div', {class:'row', style:'margin:0;gap:12px;align-items:end'}, h('label', {class:'f'}, 'احتفظ بالمرفقات لمدة', rtSel),
      h('label', {class:'pref-row'}, h('input', {type:'checkbox', checked:!!rt.enabled, disabled:!S.isRealOwner, onchange:e => { const n = adminCfg(); n.retention = {...rt, enabled:e.target.checked}; saveConfig(n, e.target.checked ? 'فُعّل الحذف التلقائي' : 'أُوقف الحذف التلقائي', ['تعديل سياسة الاحتفاظ', null, e.target.checked ? 'تفعيل الحذف التلقائي' : 'إيقاف']); }}), h('span', {}, 'تطبيق تلقائي يوميًا'))),
    h('p', {class:'small', style:'margin:10px 0'}, pv ? (pv.files ? 'ينطبق الآن على ' + fmtInt(pv.files) + ' مرفق (' + fmtSize(pv.bytes) + ') من فترات قبل ' + periodLabel(pv.before) + '.' : 'لا توجد مرفقات أقدم من ' + periodLabel(pv.before) + '.') : 'جارٍ الحساب…'),
    S.isRealOwner && pv?.files ? h('button', {type:'button', class:'danger', onclick:async () => { if (!confirm('حذف ' + pv.files + ' مرفق نهائيًا؟ تبقى الأرقام المعتمدة وسجل التدقيق، وتبقى المرفقات في النسخ الاحتياطية السابقة.')) return; try { const r = await window.hcmAccount.retentionRun(rt.months || 36); toast('حُذف ' + r.files + ' مرفق'); SYS.rtPrev = null; render(); } catch (e) { toast(e.message); } }}, 'تطبيق الآن') : null,
    h('p', {class:'small muted', style:'margin:8px 0 0'}, 'يُنصح بمراجعة المدة مع الشؤون القانونية وفق نظام حماية البيانات الشخصية. التطبيق للمالك فقط.'));
  return withHealth([secCard, featCard, reportCard, evidenceCard, retentionCard,
    h('section', {class:'card'},
      h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'النسخ الاحتياطي'), h('p', {class:'sub'}, 'نسخة تلقائية يوميًا من قاعدة البيانات والملفات، ويُحتفظ بآخر ' + d.backupKeep + ' نسخة')),
        h('button', {type:'button', class:'primary', disabled:SYS.busy, onclick:async () => { SYS.busy = true; render(); try { await window.hcmAccount.backupNow(); toast('أُنشئت نسخة احتياطية'); logEvent('نسخة احتياطية يدوية'); } catch (e) { toast(e.message); } SYS.busy = false; SYS.data = null; loadSystem(); }}, SYS.busy ? 'جارٍ النسخ…' : 'إنشاء نسخة الآن')),
      h('p', {class:'small muted', style:'margin:0 0 12px'}, 'مكان الحفظ: ', code(d.backupDir), ' · للحماية من تلف الجهاز اجعل المكان قرصًا آخر أو مجلدًا متزامنًا (OneDrive) عبر الإعداد ', code('BACKUP_DIR')),
      h('p', {class:'small', style:'margin:0 0 12px;padding:10px 12px;border-radius:8px;background:var(--' + (d.lastDownload && Date.now() - new Date(d.lastDownload.at) < (d.offsiteDays || 7) * 86400000 ? 'info' : 'warn') + '-bg);color:var(--' + (d.lastDownload && Date.now() - new Date(d.lastDownload.at) < (d.offsiteDays || 7) * 86400000 ? 'info' : 'warn') + ')'},
        'النسخ التلقائية محفوظة على نفس الخادم، فإذا تعطّل الخادم تضيع معه. نزّل «نسخة كاملة» مرة كل أسبوع على الأقل واحفظها في مكان آخر (جهازك أو OneDrive). ',
        h('b', {}, d.lastDownload ? 'آخر تنزيل: ' + agoFmt(d.lastDownload.at) : 'لم تُنزَّل أي نسخة بعد.')),
      d.totpKey === 'file' ? h('p', {class:'small', style:'margin:0 0 12px;padding:10px 12px;border-radius:8px;background:var(--warn-bg);color:var(--warn)'},
        'مهم: مفتاح التحقق بخطوتين محفوظ في الملف ', code('totp.key'), ' داخل مجلد البيانات، ولا يدخل في النسخ الاحتياطية عن قصد. احتفظ بنسخة منه في مكان آمن خارج الخادم، أو ضع محتواه في الإعداد ', code('TOTP_KEY'),
        '. بدونه تتوقف رموز التحقق بخطوتين عند كل المستخدمين بعد الاسترجاع.')
      : h('p', {class:'small muted', style:'margin:0 0 12px'}, 'مفتاح التحقق بخطوتين مضبوط في الإعداد ', code('TOTP_KEY'), ' · احتفظ بنسخة منه في مكان آمن خارج الخادم.'),
      d.backups.length ? h('div', {class:'tbl'}, h('table', {}, h('thead', {}, h('tr', {}, ['النسخة', 'التاريخ', 'الحجم', ''].map(t2 => h('th', {}, t2)))),
        h('tbody', {}, d.backups.map((b, i) => h('tr', {}, h('td', {dir:'ltr', style:'text-align:start'}, b.name, i === 0 ? h('span', {class:'pill p-ok', style:'margin-inline-start:8px'}, 'الأحدث') : null), h('td', {class:'mute'}, dtFmt.format(new Date(b.at))), h('td', {class:'mute'}, fmtSize(b.size)),
          h('td', {}, h('a', {href:'/api/admin/backups/' + encodeURIComponent(b.name) + '?full=1', class:'link', title:'قاعدة البيانات مع الشعارات المرفوعة في ملف ZIP واحد', onclick:refreshSoon}, 'نسخة كاملة'),
            ' · ', h('a', {href:'/api/admin/backups/' + encodeURIComponent(b.name), download:b.name, class:'link', onclick:refreshSoon}, 'قاعدة البيانات فقط')))))))
        : h('p', {class:'muted'}, 'لا توجد نسخ بعد. تُنشأ أول نسخة تلقائيًا بعد تشغيل الخادم بدقائق.')),
    h('section', {class:'card'},
      h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'البريد الإلكتروني'), h('p', {class:'sub'}, 'لإرسال الإشعارات ورسائل استعادة كلمة المرور')), status(d.mail, d.mailMode === 'log' ? 'وضع التجربة (يُطبع في نافذة الخادم)' : 'مفعّل', 'غير مفعّل')),
      d.mail ? h('div', {class:'row', style:'margin:0'}, h('button', {type:'button', onclick:async () => { try { const r = await window.hcmAccount.testMail(); toast('أُرسلت رسالة تجريبية إلى ' + r.to); } catch (e) { toast(e.message); } }}, 'إرسال رسالة تجريبية لي'),
          d.appUrl ? h('span', {class:'small muted'}, 'رابط المنصة في الرسائل: ', code(d.appUrl)) : h('span', {class:'small', style:'color:var(--warn)'}, 'حدّد APP_URL حتى تحتوي الرسائل على رابط المنصة'))
        : h('div', {class:'sys-help'}, h('p', {}, 'أضف هذه الإعدادات في ملف ', code('.env'), ' داخل مجلد المنصة ثم أعد التشغيل:'),
          h('pre', {dir:'ltr'}, 'SMTP_HOST=smtp.office365.com\nSMTP_PORT=587\nSMTP_USER=hcm-platform@salam.sa\nSMTP_PASS=********\nSMTP_FROM=منصة الامتثال <hcm-platform@salam.sa>\nAPP_URL=http://192.168.1.20:3000'),
          h('p', {class:'small muted'}, 'اطلب من قسم تقنية المعلومات حساب بريد مخصصًا للمنصة وإعدادات SMTP الخاصة بخادمكم.'))),
    h('section', {class:'card'},
      h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'الاتصال الآمن (HTTPS)'), h('p', {class:'sub'}, 'يشفّر البيانات بين الأجهزة والخادم على الشبكة')), status(https, 'مفعّل', 'غير مفعّل')),
      https ? h('p', {class:'muted', style:'margin:0'}, 'الاتصال مشفّر. إذا ظهر تحذير الشهادة في جهاز جديد فاختر «متقدم» ثم «متابعة» مرة واحدة.')
        : h('div', {class:'sys-help'}, h('p', {}, 'للتفعيل: أغلق نافذة المنصة وشغّل الملف ', code('start-https.bat'), ' بدل ', code('start.bat'), '. تُنشأ شهادة تلقائيًا ويصبح الرابط:'),
          h('pre', {dir:'ltr'}, 'https://192.168.1.20:3443'), h('p', {class:'small muted'}, 'استبدل الرقم بعنوان جهاز الخادم كما يظهر في نافذة المنصة.'),
          h('p', {class:'small muted'}, 'أول مرة في كل جهاز يظهر تحذير لأن الشهادة ذاتية التوقيع: اختر «متقدم» ثم «متابعة». ولشهادة رسمية بدون تحذير اطلبها من قسم تقنية المعلومات وحدّد مسارها في HTTPS_CERT وHTTPS_KEY.'))),
    errCard
  ], d, xt, c0, https);
}
let adminTab = (() => { try { return sessionStorage.getItem('hcm-admin-tab') || 'users'; } catch (e) { return 'users'; } })();
function companyDialog(co) {
  const isNew = !co;
  const c0 = adminCfg();
  const t0 = co ? (c0.targets[co.key] || {}) : {};
  const field = (label, input, hint) => h('label', {class:'f'}, label, input, hint ? h('span', {class:'small muted', style:'font-weight:400'}, hint) : null);
  const name = h('input', {required:true, maxlength:80, value:co?.name || '', placeholder:'مثال: السلام للتجارة'});
  const rate = h('input', {type:'number', min:0, max:100, step:'any', dir:'ltr', value:t0.rate == null ? '' : +(t0.rate * 100).toFixed(2), placeholder:'مثال: 32'});
  const wps = h('input', {type:'number', min:50, max:100, step:'any', dir:'ltr', value:+((t0.wps ?? cfg().wpsLimit ?? 0.95) * 100).toFixed(2)});
  const note = h('input', {maxlength:120, value:t0.note || '', placeholder:'مثال: مقاولات · كبيرة فئة أ'});
  let logo = co?.logo || null, logoFile = null;
  const preview = h('div', {class:'logo cd-logo'});
  const paintLogo = () => preview.replaceChildren(logoFile ? h('img', {src:URL.createObjectURL(logoFile), alt:''}) : logo ? logoEl({...co, logo}) : h('span', {class:'muted small'}, 'بلا شعار'));
  const logoIn = h('input', {type:'file', accept:'image/png,image/jpeg,image/webp,image/svg+xml', onchange:e => { logoFile = e.target.files[0] || null; paintLogo(); }});
  const clearLogo = h('button', {type:'button', class:'link small', onclick:() => { logo = null; logoFile = null; logoIn.value = ''; paintLogo(); }}, 'إزالة الشعار');
  const approved = co && APPROVED_LOGOS()[co.key];
  const approvedBtn = approved ? h('button', {type:'button', class:'link small', onclick:() => { logo = approved; logoFile = null; logoIn.value = ''; paintLogo(); }}, 'الشعار المعتمد') : null;
  const err = h('div', {class:'banner bad', role:'alert', hidden:true});
  const fail = m => { err.textContent = m; err.hidden = false; };
  const hasData = co && ([...S.subs.values()].some(x => x.company === co.key) || [...S.approved.values()].some(x => x.company === co.key));
  const people = co ? (c0.access[co.key]?.managers.length || 0) + (c0.access[co.key]?.hr.length || 0) : 0;
  const saveBtn = h('button', {type:'submit', class:'primary'}, isNew ? 'إضافة الشركة' : 'حفظ التغييرات');
  const del = isNew ? null : h('button', {type:'button', class:'danger', disabled:hasData || companies().length <= 1, title:hasData ? 'لا يمكن حذف شركة لها ملفات مسجّلة' : null, onclick:async () => {
    if (!confirm('حذف ' + co.name + ' من المنصة؟')) return;
    const n = adminCfg();
    n.companies = n.companies.filter(x => x.key !== co.key); delete n.access[co.key]; delete n.targets[co.key];
    await saveConfig(n, 'حُذفت ' + co.name, ['حذف شركة', null, co.name]);
    dlg.close();
  }}, 'حذف الشركة');
  const form = h('form', {method:'dialog', class:'u-form', onsubmit:async e => {
    e.preventDefault(); err.hidden = true;
    const nm = name.value.trim();
    if (nm.length < 2) return fail('اسم الشركة مطلوب');
    if (companies().some(x => x.name === nm && x.key !== co?.key)) return fail('توجد شركة بنفس الاسم');
    const r = rate.value === '' ? null : +rate.value, w = +wps.value;
    if (r != null && (r < 0 || r > 100)) return fail('نسبة التوطين بين 0 و100');
    if (!(w >= 50 && w <= 100)) return fail('حد حماية الأجور بين 50 و100');
    saveBtn.disabled = true;
    try {
      if (logoFile) {
        if (!S.assets) throw new Error('رفع الشعار غير متاح');
        logo = (await S.assets.upload(logoFile, {type:logoFile.type || 'image/png'})).id;
      }
      const n = adminCfg();
      if (!n.companies || !n.companies.length) n.companies = clone(companies());
      let key = co?.key;
      if (isNew) {
        do { key = 'co' + Math.random().toString(36).slice(2, 8); } while (n.companies.some(x => x.key === key));
        n.companies.push({key, name:nm});
        n.access[key] = {managers:[], hr:[]};
      }
      const entry = n.companies.find(x => x.key === key);
      entry.name = nm;
      if (logo) entry.logo = logo; else delete entry.logo;
      const prevT = n.targets[key] || {};
      n.targets[key] = {...prevT, rate:r == null ? null : r / 100, wps:w / 100, note:note.value.trim() || null, updatedAt:nowIso(), updatedBy:S.me};
      await saveConfig(n, isNew ? 'أُضيفت ' + nm : 'حُفظت بيانات ' + nm,
        [isNew ? 'إضافة شركة' : 'تعديل بيانات شركة', key, 'التوطين ' + (r == null ? '—' : r + '%') + ' · حماية الأجور ' + w + '%']);
      dlg.close();
    } catch (e2) { fail(e2.message || 'تعذّر الحفظ'); saveBtn.disabled = false; }
  }},
    h('div', {class:'u-dlg-h'}, h('h2', {}, isNew ? 'إضافة شركة' : 'تعديل الشركة'), h('button', {type:'button', class:'dlg-x', 'aria-label':'إغلاق', title:'إغلاق', onclick:() => dlg.close()}, icon('x', 18))),
    err,
    h('div', {class:'cd-top'}, preview, h('div', {class:'f', style:'flex:1'}, 'الشعار', logoIn, h('div', {class:'row', style:'margin:0;gap:8px'}, h('span', {class:'small muted', style:'font-weight:400'}, 'PNG أو JPG أو SVG'), clearLogo, approvedBtn))),
    field('اسم الشركة', name),
    h('div', {class:'u-grid'},
      field('نسبة التوطين المطلوبة (%)', rate, 'كما تظهر في نطاقات قوى'),
      field('الحد الأدنى لحماية الأجور (%)', wps, 'ينبَّه إذا قلّ التزام الشركة عنه')),
    field('المرجع في قوى', note, 'النشاط والحجم كما في نطاقات'),
    co ? h('p', {class:'small muted', style:'margin:0'}, people ? 'المعيّنون على الشركة: ' + people + ' · تُدار الصلاحيات من تبويب المستخدمين' : 'لا يوجد أحد معيّن على هذه الشركة بعد · عيّن الأشخاص من تبويب المستخدمين') : null,
    h('div', {class:'u-actions'}, saveBtn, h('button', {type:'button', onclick:() => dlg.close()}, 'إلغاء'), del ? h('span', {style:'margin-inline-start:auto'}, del) : null));
  const dlg = h('dialog', {class:'u-dlg', 'aria-label':isNew ? 'إضافة شركة' : 'تعديل الشركة'}, form);
  dlg.addEventListener('close', () => { dlg.remove(); if (S.route.page === 'admin') render(); });
  document.querySelector('.app').append(dlg);
  paintLogo();
  dlg.showModal();
  name.focus();
}
const APPROVED_LOGOS = () => Object.fromEntries(DEFAULT_COMPANIES.map(x => [x.key, x.logo]));
function companiesSection() {
  const c = adminCfg();
  const sec = h('section', {class:'card'});
  sec.append(h('div', {class:'u-head'},
    h('div', {}, h('h2', {}, 'الشركات'), h('p', {class:'sub'}, 'بيانات كل شركة ونسبة التوطين المطلوبة وحد حماية الأجور الخاص بها')),
    h('button', {type:'button', class:'primary', onclick:() => companyDialog(null)}, '+ إضافة شركة')));
  // companies that still show an older logo instead of the approved one
  const ap = APPROVED_LOGOS(), old = companies().filter(x => ap[x.key] && x.logo !== ap[x.key]);
  if (old.length && S.canWrite === true) sec.append(h('div', {class:'banner info logo-banner'}, h('p', {}, 'الشعارات المعتمدة جاهزة لـ' + old.map(x => x.name).join('، ') + '.'),
    h('button', {type:'button', class:'btn-soft', onclick:async () => { const n = adminCfg(); if (!n.companies || !n.companies.length) n.companies = clone(companies());
      for (const x of n.companies) if (ap[x.key]) x.logo = ap[x.key];
      await saveConfig(n, 'طُبّقت الشعارات المعتمدة', ['تحديث الشعارات المعتمدة', null, old.map(x => x.name).join('، ')]); }}, 'استخدام الشعارات المعتمدة')));
  sec.append(h('div', {class:'co-grid'}, companies().map(co => {
    const a = c.access[co.key] || {managers:[], hr:[]}, t = c.targets[co.key] || {};
    const last = latestApproved(co.key), ar = last ? actualRate(last.values) : null;
    const stat = (l, v, cls) => h('div', {class:'co-stat'}, h('span', {}, l), h('b', {class:cls || null}, v));
    return h('article', {class:'co-card'},
      h('div', {class:'co-card-h'}, h('div', {class:'logo'}, logoEl(co)),
        h('div', {style:'min-width:0;flex:1'}, h('h3', {}, co.name), h('span', {class:'small muted'}, t.note || 'لم يُحدَّد المرجع في قوى')),
        h('button', {type:'button', class:'dlg-x', title:'تعديل بيانات الشركة', 'aria-label':'تعديل ' + co.name, onclick:() => companyDialog(co)}, icon('edit', 15))),
      h('div', {class:'co-cur'}, h('span', {class:'small muted'}, periodLabel(openPeriod())), pill(statusOf(openPeriod(), co.key), co.key)),
      h('div', {class:'co-stats'},
        stat('التوطين المطلوب', t.rate == null ? 'غير محدد' : fmtPct(t.rate, Number.isInteger(+(t.rate * 100).toFixed(4)) ? 0 : 1), t.rate == null ? 'warn' : null),
        stat('آخر توطين معتمد', ar == null ? '—' : fmtPct(ar), ar != null && t.rate != null && ar < t.rate ? 'bad' : null),
        stat('حد حماية الأجور', fmtPct(wpsLimitOf(co.key), 0))),
      h('div', {class:'co-people'},
        h('span', {}, ROLE_T.manager + ': ', a.managers.length ? h('b', {}, a.managers.map(nameOf).join('، ')) : h('span', {class:'co-miss warn'}, 'لا يوجد · الملفات تذهب للاعتماد النهائي مباشرة')),
        h('span', {}, ROLE_T.hr + ': ', a.hr.length ? h('b', {}, a.hr.map(nameOf).join('، ')) : h('span', {class:'co-miss bad'}, icon('flag', 12), 'لا يوجد من يُدخل البيانات'))));
  })));
  return sec;
}
// a summary tile that opens the matching tab (and filter)
function kpiLink(el, tab, before) {
  const go = () => { before && before(); adminTab = tab; try { sessionStorage.setItem('hcm-admin-tab', tab); } catch (e) {} render(); };
  el.classList.add('kpi-link'); el.tabIndex = 0; el.setAttribute('role', 'button'); el.addEventListener('click', go); el.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  return el;
}
let audQ = '', audUser = '', audCo = '', audType = '', audLimit = 60;
const AUD_CAT = [[/حذف/, 'bad'], [/إعادة|أُعيد/, 'bad'], [/اعتماد|اعتُمد/, 'ok'], [/إرسال/, 'info'], [/صلاحيات|مستخدم|التحقق/, 'brand'], [/إجراء/, 'warn']];
const audCat = a => (AUD_CAT.find(([re]) => re.test(a.action || '')) || [0, 'mute'])[1];
function auditSection() {
  const all = S.audit || [], users = [...new Set(all.map(a => a.by).filter(Boolean))], types = [...new Set(all.map(a => a.action).filter(Boolean))].sort();
  resolveNames(users);
  const timeFmt = mkFmt({hour:'numeric', minute:'2-digit'});
  const sel = (val, set, opts, label) => h('select', {class:'act-sel' + (val ? ' on' : ''), 'aria-label':label, onchange:e => { set(e.target.value); audLimit = 60; paint(); e.target.classList.toggle('on', !!e.target.value); }}, h('option', {value:''}, label), opts.map(([v, t2]) => h('option', {value:v, selected:v === val ? true : null}, t2)));
  const match = a => (!audUser || a.by === audUser) && (!audCo || a.company === audCo) && (!audType || a.action === audType) &&
    (!audQ.trim() || [a.action, a.detail, nameOf(a.by), a.company ? coName(a.company) : '', a.period ? periodLabel(a.period) : ''].join(' ').includes(audQ.trim()));
  const list = h('div', {class:'aud-list'}), countEl = h('span', {class:'small muted'});
  const dayLabel = iso => { const d = iso.slice(0, 10), t = new Date(), y = new Date(t.getTime() - 86400000), f = x => x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate());
    return d === f(t) ? 'اليوم' : d === f(y) ? 'أمس' : dayFmt.format(new Date(iso)); };
  const paint = () => {
    const rows = all.filter(match), shown = rows.slice(0, audLimit), groups = [];
    for (const a of shown) { const lb = dayLabel(a.at); if (!groups.length || groups[groups.length - 1][0] !== lb) groups.push([lb, []]); groups[groups.length - 1][1].push(a); }
    countEl.textContent = rows.length === all.length ? all.length + ' إجراء' : rows.length + ' من ' + all.length;
    list.replaceChildren(...(groups.length ? groups.map(([lb, items]) => h('div', {class:'aud-day'}, h('h3', {}, lb, h('span', {}, String(items.length))),
      h('ul', {}, items.map(a => h('li', {}, h('time', {datetime:a.at, title:dtFmt.format(new Date(a.at))}, timeFmt.format(new Date(a.at))),
        h('span', {class:'aud-tag c-' + audCat(a)}, a.action),
        h('div', {class:'aud-main'}, h('div', {class:'aud-meta'}, h('b', {}, nameOf(a.by)), a.company ? h('span', {}, coName(a.company)) : null, a.period ? h('span', {}, periodLabel(a.period)) : null),
          a.detail ? h('p', {}, a.detail) : null))))))
      : [h('p', {class:'muted'}, all.length ? 'لا توجد إجراءات تطابق التصفية.' : 'لا توجد إجراءات مسجّلة بعد.')]),
      rows.length > audLimit ? h('button', {type:'button', class:'aud-more', onclick:() => { audLimit += 60; paint(); }}, 'عرض المزيد (' + (rows.length - audLimit) + ')') : '');
  };
  const csv = () => {
    const q2 = v => { let s2 = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s2) && !/^-?\d+(\.\d+)?%?$/.test(s2)) s2 = "'" + s2; return '"' + s2.replace(/"/g, '""') + '"'; };
    const lines = [['الوقت', 'المستخدم', 'الإجراء', 'الشركة', 'الفترة', 'التفاصيل'].map(q2).join(','), ...all.filter(match).map(a => [a.at, nameOf(a.by), a.action, a.company ? coName(a.company) : '', a.period || '', a.detail || ''].map(q2).join(','))];
    const url = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], {type:'text/csv'}));
    const link = h('a', {href:url, download:'audit-log-' + todayIso() + '.csv'}); document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  const sec = h('section', {class:'card'},
    h('div', {class:'u-head'}, h('div', {}, h('h2', {}, 'سجل التدقيق'), h('p', {class:'sub'}, 'كل ما يحدث على المنصة: من فعل ماذا ومتى')),
      h('button', {type:'button', onclick:csv, disabled:!all.length}, icon('excel', 15), ' تصدير CSV')),
    h('div', {class:'act-filters aud-filters'},
      h('label', {class:'act-qw'}, icon('search', 16), h('input', {type:'search', class:'act-q', placeholder:'ابحث في السجل', 'aria-label':'ابحث في السجل', value:audQ, oninput:e => { audQ = e.target.value; audLimit = 60; paint(); }})),
      sel(audUser, v => audUser = v, users.map(u => [u, nameOf(u)]), 'كل المستخدمين'),
      sel(audCo, v => audCo = v, companies().map(co => [co.key, co.name]), 'كل الشركات'),
      sel(audType, v => audType = v, types.map(t2 => [t2, t2]), 'كل الإجراءات'), countEl),
    list);
  paint();
  return sec;
}
function renderAdmin(root) {
  if (!S.isOwner) { root.append(h('div', {class:'card empty'}, h('h3', {}, 'الإدارة متاحة لمدير رأس المال البشري ومسؤولي المنصة'))); return; }
  const c = clone(cfg());
  c.access = access(); c.targets = c.targets || {}; c.groupViewers = c.groupViewers || []; delete c.assignments;
  resolveNames([...Object.values(c.access).flatMap(a => [...a.managers, ...a.hr]), ...c.groupViewers, ...(c.admins || []), ...S.audit.map(a => a.by)]);
  if (!U.list && !U.loading) loadUsers();
  root.append(h('div', {class:'page-h'}, h('div', {}, h('h2', {}, 'الإدارة والصلاحيات'), h('p', {}, 'المستخدمون وصلاحياتهم، والشركات ونسبها، ودورة الإدخال الشهرية'))));
  const users = U.list || [], active = users.filter(u => !u.disabled);
  const noRole = active.filter(u => u.role !== 'owner' && permsOf(u.id, adminCfg()).kind === 'none').length;
  const unset = companies().filter(co => c.targets[co.key]?.rate == null).length;
  const kk = kpi;
  root.append(h('section', {class:'kpis adm-kpis', 'aria-label':'ملخص الإدارة'},
    kpiLink(kk('المستخدمون النشطون', U.list ? fmtInt(active.length) : '—', U.list ? 'من أصل ' + users.length : 'جارٍ التحميل'), 'users', () => { usrCat = 'all'; }),
    kpiLink(kk('بلا صلاحية', U.list ? fmtInt(noRole) : '—', 'بانتظار تعيين دور', noRole ? 'warn' : ''), 'users', () => { usrCat = 'none'; }),
    kpiLink(kk('الشركات', fmtInt(companies().length), unset ? unset + ' بلا نسبة توطين' : 'كلها محددة النسبة'), 'companies'),
    kpiLink(kk('آخر موعد للإرسال', 'يوم ' + (c.deadlineDay || 5), 'من كل شهر ميلادي'), 'cycle')));
  const tabs = [['users', 'المستخدمون'], ['companies', 'الشركات'], ['cycle', 'دورة الإدخال'], ['audit', 'سجل التدقيق'], ['system', 'النظام']];
  if (!tabs.some(x => x[0] === adminTab)) adminTab = 'users';
  root.append(h('div', {class:'subtabs', role:'tablist', 'aria-label':'أقسام الإدارة'}, tabs.map(([k, t]) =>
    h('button', {type:'button', role:'tab', 'aria-selected':adminTab === k ? 'true' : 'false', onclick:() => { adminTab = k; try { sessionStorage.setItem('hcm-admin-tab', k); } catch (e) {} render(); }}, t))));
  if (adminTab === 'users') { root.append(usersSection()); return; }
  if (adminTab === 'companies') { root.append(companiesSection()); return; }
  if (adminTab === 'system') { root.append(...systemSection()); return; }
  if (adminTab === 'cycle') root.append(h('section', {class:'card'}, h('h2', {}, 'دورة الإدخال الشهرية'), h('p', {class:'sub'}, 'كيف تُفتح فترة كل شهر وتُقفل'),
    h('ol', {class:'cyc-steps'},
      h('li', {}, h('b', {}, 'اليوم 1'), h('span', {}, 'تُفتح فترة الشهر المنتهي تلقائيًا · الآن ' + periodLabel(openPeriod()))),
      h('li', {class:'dl'}, h('b', {}, 'اليوم ' + (c.deadlineDay || 5)), h('span', {}, 'آخر موعد لإرسال الملفات · ' + dayFmt.format(deadlineOf(openPeriod())))),
      h('li', {class:'lock'}, h('b', {}, 'بعد الموعد'), h('span', {}, 'تُقفل الفترة إلا إذا فتحتها للإدخال المتأخر أدناه'))),
    h('label', {class:'f cyc-dl'}, 'آخر يوم للإرسال من كل شهر', h('span', {class:'cyc-in'}, h('input', {id:'cfg-deadline', type:'number', min:1, max:28, value:c.deadlineDay || 5, onchange:e => { const n = clone(c); n.deadlineDay = Math.min(28, Math.max(1, +e.target.value || 5)); saveConfig(n, 'حُفظ الموعد', ['تعديل موعد الإرسال', null, String(n.deadlineDay)]); }}), h('span', {}, 'من كل شهر ميلادي')))));
  if (adminTab === 'audit') { root.append(auditSection()); return; }
  /* late entry */
  const pastDue = recentPeriods(6).filter(pp => leftDays(pp) < 0);
  root.append(h('section', {class:'card'}, h('h2', {}, 'الإدخال المتأخر'), h('p', {class:'sub'}, 'بعد آخر موعد تُقفل الفترة أمام ممثلي الموارد البشرية. افتح الفترة هنا للسماح بالإدخال المتأخر، ويُوسم الإرسال بأنه متأخر. الملفات المعادة للتعديل تبقى مفتوحة دائماً.'),
    h('div', {class:'late-list'}, pastDue.map(pp => { const open = !!(c.unlocked || {})[pp];
      return h('div', {class:'late-row' + (open ? ' on' : '')},
        h('div', {class:'late-p'}, h('b', {}, periodLabel(pp)), h('small', {class:'muted'}, 'انتهى موعدها ' + dayFmt.format(deadlineOf(pp)))),
        h('span', {class:'late-st'}, open ? 'مفتوحة للإدخال المتأخر' : 'مقفلة'),
        h('button', {type:'button', role:'switch', class:'sw-btn', 'aria-checked':open ? 'true' : 'false', 'aria-label':(open ? 'إقفال ' : 'فتح ') + periodLabel(pp), title:open ? 'إقفال الفترة' : 'فتح للإدخال المتأخر', onclick:() => { const n = clone(c); n.unlocked = {...(n.unlocked || {})}; if (open) delete n.unlocked[pp]; else n.unlocked[pp] = true; saveConfig(n, open ? 'أُقفلت الفترة' : 'فُتحت الفترة للإدخال المتأخر', [open ? 'إقفال فترة' : 'فتح فترة للإدخال المتأخر', null, periodLabel(pp)]); }}, h('i', {'aria-hidden':'true'})));
    }))));

  /* obligations */
  root.append(obligationsCard());

  /* samples */
  const samples = [...S.approved.values()].filter(a => a.sample);
  if (samples.length && S.canWrite === true) root.append(h('section', {class:'card'}, h('h2', {}, 'البيانات التجريبية'), h('p', {class:'sub'}, 'توجد ' + samples.length + ' ملفات معتمدة تجريبية لتوضيح اللوحات. احذفها قبل بدء الدورة الفعلية.'),
    S.confirmSample ? h('div', {class:'row'}, h('span', {}, 'حذف كل البيانات التجريبية نهائياً؟'),
      h('button', {type:'button', class:'danger', onclick:async () => { try { for (const a of samples) await queue(() => S.db.doc('approved/' + docId(a.period, a.company)).delete()); logEvent('حذف البيانات التجريبية', null, null, samples.length + ' ملفات'); toast('حُذفت البيانات التجريبية'); } catch (e) { toast('تعذّر الحذف'); } S.confirmSample = false; render(); }}, 'نعم، احذف'),
      h('button', {type:'button', onclick:() => { S.confirmSample = false; render(); }}, 'إلغاء'))
      : h('button', {type:'button', class:'danger', onclick:() => { S.confirmSample = true; render(); }}, 'حذف البيانات التجريبية')));
}

/* ================= render & routing ================= */
function sessionPath(kind) {
  const path = document.querySelector('meta[name="hcm-' + kind + '-path"]')?.content.trim();
  if (!path || (!path.startsWith('/') || path.startsWith('//')) || !['https:', 'http:'].includes(location.protocol)) return null;
  const url = new URL(path, location.origin);
  return url.origin === location.origin ? url.href : null;
}

function renderAuth(root, state) {
  const messages = {
    loading:['جارٍ التحقق من الجلسة', 'يتم التحقق من حساب العمل ونطاق الوصول.'],
    signedOut:['تسجيل الدخول', 'استخدم حساب العمل للوصول إلى ملفات الامتثال المصرّح لك بها.'],
    gateway:['تسجيل الدخول', 'استخدم حساب العمل للوصول إلى ملفات الامتثال المصرّح لك بها.'],
    noAccess:['طلب صلاحية', 'حسابك مسجّل، وتحتاج إلى تعيين دور ونطاق شركات. تواصل مع مسؤول المنصة لطلب الصلاحية.'],
    scopeUnavailable:['تعذّر تحميل نطاق الشركة', 'تحتاج الاستضافة إلى دعم الاستعلام المقيّد بالشركة والسماح لحسابك بقراءة سجلاتها. تواصل مع مسؤول المنصة.'],
    unavailable:['تعذّر الاتصال بالمنصة', 'تحقق من توفر بيئة التشغيل ثم أعد المحاولة.']
  };
  const [title, description] = messages[state];
  const login = state === 'signedOut' ? sessionPath('login') : null;
  const retry = h('button', {type:'button', onclick:() => location.reload()}, 'إعادة التحقق');
  root.classList.add('auth-wrap');
  root.replaceChildren(h('section', {class:'card auth-card', 'aria-labelledby':'auth-title'},
    h('div', {class:'row', style:'justify-content:space-between'}, h('span', {class:'pill p-info'}, 'مجموعة السلام القابضة'), h('div', {class:'row'}, languagePicker(), themeButton())),
    h('h1', {id:'auth-title'}, title),
    h('p', {}, 'منصة امتثال رأس المال البشري'),
    h('p', {role:'status'}, description),
    state === 'gateway' ? h('div', {class:'row', style:'align-items:center;gap:12px;margin-top:8px'},
      h('span', {class:'who'}, h('span', {class:'av', 'aria-hidden':'true'}, icon('user', 18))),
      h('span', {}, h('b', {style:'display:block'}, S.myName || 'مستخدم'), h('small', {class:'muted'}, 'حساب العمل المسجّل'))) : null,
    state === 'gateway' ? h('div', {class:'row'}, h('button', {type:'button', class:'primary', onclick:() => {
      liveEntered = true; try { sessionStorage.setItem('hcm-entered', '1'); } catch (e) {}
      if (!location.hash && visibleCompanies().length === 1) location.hash = 'co-' + visibleCompanies()[0].key;
      route();
    }}, 'الدخول إلى المنصة')) : null,
    state === 'loading' || state === 'gateway' ? null : h('div', {class:'row'},
      retry)));
}

const memKey = () => 'hcm-mem-' + (S.me || 'x');
const memory = () => { try { return JSON.parse(localStorage.getItem(memKey()) || '{}'); } catch (e) { return {}; } };
function remember(key, label, hash) {
  try { const m = memory(); m.co = m.co || {}; m.co[key] = {tab:S.coTab, per:S.coPeriod}; m.last = {hash, label, at:Date.now()}; localStorage.setItem(memKey(), JSON.stringify(m)); } catch (e) {}
}
function syncHash() {
  if (S.route.page !== 'co' || !S.route.co) return;
  const k = S.route.co, sec = S.coTab === 'monthly' ? S.curSec : null;
  const hash = '#co-' + k + '/' + S.coTab + (S.coTab === 'monthly' ? '/' + S.coPeriod + (sec ? '/' + sec : '') : '');
  if (location.hash !== hash) history.replaceState(null, '', hash);
  const tabT = {overview:'نظرة عامة', monthly:'البيانات الشهرية', actions:'الإجراءات', expiries:'الإقامات والرخص', history:'السجل', team:'الفريق'}[S.coTab];
  const secT = sec ? ([...SECTIONS, {k:'review', t:'المراجعة والإرسال'}, {k:'summary', t:'الملخص'}].find(x => x.k === sec) || {}).t : null;
  remember(k, coName(k) + ' · ' + tabT + (S.coTab === 'monthly' ? ' · ' + periodLabel(S.coPeriod) + (secT ? ' · ' + secT : '') : ''), hash);
}
function render() {
  const root = document.getElementById('main');
  let state = S.auth === 'ready' && !visibleCompanies().length ? 'noAccess' : S.auth;
  if (liveRuntime && !liveEntered && (state === 'ready' || state === 'noAccess')) state = 'gateway';
  document.querySelector('.topbar').hidden = state !== 'ready';
  renderFooter(state === 'ready');
  if (state !== 'ready') {
    document.getElementById('nav').replaceChildren();
    document.getElementById('who').replaceChildren();
    renderAuth(root, state);
    return;
  }
  root.classList.remove('auth-wrap');
  S.curSec = null;
  renderTop();
  const y = window.scrollY;
  root.replaceChildren();
  if (S.auditFailed) root.append(h('div', {class:'banner bad', role:'status'},
    'تعذّر تسجيل إجراء في سجل التدقيق خلال هذه الجلسة. راجع مسؤول المنصة للتحقق من السجل.'));
  const r = S.route;
  if (r.page === 'co') renderCompany(root, r.co);
  else if (r.page === 'group') renderGroup(root);
  else if (r.page === 'approvals') renderApprovals(root);
  else if (r.page === 'admin') renderAdmin(root);
  else if (r.page === 'guide') renderGuide(root);
  else if (r.page === 'report') renderReport(root, r.co);
  else if (r.page === 'actions') renderActionsPage(root);
  else if (r.page === 'calendar') renderCalendar(root);
  else if (r.page === 'settings') renderSettings(root);
  else if (['about', 'privacy', 'terms'].includes(r.page)) renderInfo(root, r.page);
  else renderHome(root);
  syncHash();
  window.scrollTo(0, y);
}
function route() {
  const t = location.hash.slice(1);
  const prev = S.route;
  if (t.startsWith('co-')) { const [k, tab, per, sec] = t.slice(3).split('/'); S.route = {page:'co', co:k, tab, per, sec}; }
  else if (t === 'report' || t.startsWith('report-')) S.route = {page:'report', co:t.startsWith('report-') ? t.slice(7) : null};
  else S.route = {page:['group', 'approvals', 'admin', 'guide', 'about', 'privacy', 'terms', 'actions', 'calendar', 'settings'].includes(t) ? t : 'home', co:null};
  if (S.route.page === 'co' && prev.co !== S.route.co) { if (!S.coPeriod) S.coPeriod = openPeriod(); S.dirty = false; if (prev.page !== 'co' && S.coTab !== 'monthly') S.coTab = 'overview'; }
  if (S.route.page === 'co') {
    const r = S.route, TABS = ['overview', 'monthly', 'actions', 'expiries', 'history', 'team'];
    if (r.tab && TABS.includes(r.tab)) S.coTab = r.tab;
    else if (prev.co !== r.co) { const m = memory().co?.[r.co]; if (m && TABS.includes(m.tab)) { S.coTab = m.tab; if (m.per) S.coPeriod = m.per; } }
    if (r.per && /^\d{4}-\d{2}$/.test(r.per)) S.coPeriod = r.per;
    S.pendingSec = r.sec || null;
  }
  if (S.dirty && S.flush) S.flush();
  if (S.route.page !== 'co') { S.dirty = false; S.coTab = 'overview'; S.coPeriod = null; }
  if (S.route.page !== prev.page || S.route.co !== prev.co) S.viewer = null;
  const mainEl = document.getElementById('main');
  mainEl.classList.add('route-in'); clearTimeout(route.t); route.t = setTimeout(() => mainEl.classList.remove('route-in'), 700);
  render();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (!editingEntry()) render(); }, 200); });

/* ================= boot ================= */
const liveRuntime = !!(window.claude && typeof window.claude.use === 'function');
let liveEntered = (() => { try { return sessionStorage.getItem('hcm-entered') === '1'; } catch (e) { return false; } })();
const use = n => liveRuntime ? window.claude.use(n) : Promise.resolve(null);
async function boot() {
  const fail = (state = 'unavailable') => {
    S.auth = state;
    S.subs.clear();
    S.approved.clear();
    S.audit = [];
    S.draft = null;
    S.draftId = null;
    S.dirty = false;
    render();
  };
  const scopeFailed = () => fail('scopeUnavailable');
  render();
  try {
    const user = await use('user');
    const identity = user ? await user.id() : null;
    if (!identity) { S.auth = 'signedOut'; render(); return; }
    S.user = user;
    S.me = identity;
    S.isRealOwner = await user.isOwner() === true;
    S.isOwner = S.isRealOwner;
    try { S.myName = await user.name(); } catch (e) { S.myName = ''; }
    try { S.canWrite = (await user.can('data.write')) !== false; } catch (e) { S.canWrite = true; }
    if (liveRuntime && window.hcmAccount) { try { const meInfo = await window.hcmAccount.me(); if (meInfo.must2fa) await twoFactorDialog(true); } catch (e) {} }
    S.db = await use('db');
    if (!S.db) { fail(); return; }
    try { S.assets = await use('assets'); } catch (e) { S.assets = null; }
    let scopeKey;
    let pending = 0;
    let scopeChanged = false;
    const failed = () => scopeChanged || ['unavailable', 'scopeUnavailable'].includes(S.auth);
    const refresh = () => {
      if (failed()) return;
      const companies = visibleCompanies();
      if (!companies.length) { S.auth = 'noAccess'; render(); return; }
      if (pending) { S.auth = 'loading'; render(); return; }
      if (S.auth !== 'ready') {
        S.auth = 'ready';
        if (!location.hash && companies.length === 1) location.hash = 'co-' + companies[0].key;
        route();
      } else if (editingEntry()) renderTop();
      else render();
    };
    const watch = (query, update, onError) => {
      let first = true;
      query.onSnapshot(q => {
        if (failed()) return;
        update(q.docs);
        if (first) { first = false; pending--; }
        refresh();
      }, onError);
    };
    const scopedQuery = (name, key) => {
      const query = S.db.collection(name);
      if (key === null) return query;
      if (typeof query.where !== 'function') throw new Error('Company query unavailable');
      return query.where('company', '==', key);
    };
    const load = keys => {
      const plans = keys.flatMap(key => ['subs', 'approved', 'actions', 'expiries'].map(name => {
        const records = S[name];
        const query = scopedQuery(name, key);
        return {query, update(docs) {
          for (const [id, record] of records) {
            if (key === null || record.company === key) records.delete(id);
          }
          for (const doc of docs) {
            const record = doc.data();
            if ((key === null || record.company === key) && canView(record.company)) records.set(doc.id, name === 'actions' && record.id !== doc.id ? {...record, id:doc.id} : record);
          }
        }};
      }));
      pending = plans.length;
      for (const {query, update} of plans) {
        if (failed()) return;
        watch(query, update, S.isOwner ? () => fail() : scopeFailed);
      }
      if (failed()) return;
      const auditByScope = new Map();
      const auditError = () => {
        if (!failed()) { S.auditFailed = true; render(); }
      };
      for (const key of keys) {
        try {
          scopedQuery('audit', key).orderBy('at', 'desc').limit(300).onSnapshot(q => {
            if (failed()) return;
            auditByScope.set(key, q.docs.map(d => d.data()).filter(a =>
              key === null ? (!a.company || canView(a.company)) : a.company === key));
            S.audit = [...auditByScope.values()].flat().sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, 300);
            if (S.auth === 'ready' && (S.route.page === 'admin' || S.route.page === 'co' && S.coTab === 'history')) render();
          }, auditError);
        } catch (e) { auditError(); }
      }
    };
    S.db.doc('config/app').onSnapshot(snapshot => {
      if (failed()) return;
      S.config = snapshot.exists ? snapshot.data() : null;
      S.isOwner = S.isRealOwner || (S.config?.admins || []).includes(S.me);
      const keys = visibleCompanies().map(c => c.key).sort();
      const nextScope = JSON.stringify([S.isOwner, keys.map(key => [key, myRoleLabel(key), roleIn(key)])]);
      if (scopeKey !== undefined && scopeKey !== nextScope) {
        // Discard the previous scope and its live listeners before reopening the page.
        scopeChanged = true;
        fail(keys.length ? 'loading' : 'noAccess');
        location.reload();
        return;
      }
      if (scopeKey !== undefined) { refresh(); return; }
      scopeKey = nextScope;
      if (!keys.length) { refresh(); return; }
      try { load(S.isOwner ? [null] : keys); }
      catch (e) { if (S.isOwner) fail(); else scopeFailed(); }
    }, () => fail());
  } catch (e) {
    fail();
  }
}
applyLanguage();
boot();
})();
