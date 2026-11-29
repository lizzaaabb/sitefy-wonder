// Refund policy + privacy policy texts (ka / en / ar). Edit the wording here.
// Pages: /geo|en|ara/refund-policy and /geo|en|ara/privacy
import { SITE } from '@/config/site'

export const LEGAL_UPDATED = { ka: '29 ნოემბერი, 2026', en: 'November 29, 2026', ar: '29 نوفمبر 2026' }

const contact = {
  ka: `ელფოსტა: ${SITE.email} · ტელეფონი: ${SITE.phoneDisplay}`,
  en: `Email: ${SITE.email} · Phone: +995 ${SITE.phoneDisplay}`,
  ar: `البريد الإلكتروني: ${SITE.email} · الهاتف: ‎+995 ${SITE.phoneDisplay}`,
}

export const LEGAL = {
  ka: {
    home: 'მთავარი',
    updated: 'ბოლო განახლება',
    company: 'კომპანია',
    refund: {
      short: 'დაბრუნების პოლიტიკა',
      title: 'თანხის დაბრუნების პოლიტიკა',
      intro:
        'Sitefy ქმნის ვებსაიტებს და ონლაინ მაღაზიებს ინდივიდუალური შეკვეთით. რადგან თითოეული პროექტი კონკრეტული კლიენტისთვის მზადდება, თანხის დაბრუნება ქვემოთ მოცემული წესით ხდება.',
      sections: [
        {
          h: 'სამუშაოს დაწყებამდე',
          p: ['თუ შეკვეთას სამუშაოს დაწყებამდე გააუქმებთ, გადახდილი თანხა სრულად დაგიბრუნდებათ.'],
        },
        {
          h: 'სამუშაოს დაწყების შემდეგ',
          p: [
            'სამუშაოს დაწყებისთანავე პროექტის სრული ღირებულების 50% ითვლება ბედ და არ ბრუნდება.',
            'თუ ხელშეკრულებას სამუშაოს დასრულებამდე შეწყვეტთ, დარჩენილი 50%-იდან გამოიქვითება უკვე შესრულებული სამუშაოს ღირებულება და დანარჩენი დაგიბრუნდებათ.',
            'მაგალითი: პროექტი ღირს 4,000 ₾. ბე, 2,000 ₾, არ ბრუნდება. თუ დარჩენილი ნაწილიდან შესრულებულია 1,000 ₾-ის სამუშაო, დაგიბრუნდებათ 1,000 ₾.',
          ],
        },
        {
          h: 'სამუშაოს დასრულების შემდეგ',
          p: ['თუ სამუშაო დასრულებული და ჩაბარებულია, გადახდილი თანხა არ ბრუნდება.'],
        },
        {
          h: 'როგორ მოითხოვოთ დაბრუნება',
          p: [
            `მოგვწერეთ ან დაგვირეკეთ — ${contact.ka}. მიუთითეთ სახელი, მომსახურება და გადახდის თარიღი.`,
            'მოთხოვნას 5 სამუშაო დღეში განვიხილავთ. თანხა დაბრუნდება იმავე ბარათზე ან ანგარიშზე, საიდანაც გადაიხადეთ; ბანკს ჩარიცხვისთვის შეიძლება დამატებით რამდენიმე სამუშაო დღე დასჭირდეს.',
          ],
        },
        {
          h: 'განვადება და ნაწილ-ნაწილ გადახდა',
          p: ['თუ განვადებით ან ნაწილ-ნაწილ გადაიხადეთ, დაბრუნება იგივე წესით ხდება, საქართველოს ბანკის პირობების შესაბამისად.'],
        },
        {
          h: 'ხელშეკრულება',
          p: ['თუ თქვენთან ცალკე წერილობითი ხელშეკრულება გაფორმდა, უპირატესობა ხელშეკრულების პირობებს აქვს.'],
        },
      ],
    },
    privacy: {
      short: 'კონფიდენციალურობა',
      title: 'კონფიდენციალურობის პოლიტიკა',
      intro: 'ეს პოლიტიკა აღწერს, რა ინფორმაციას ვაგროვებთ sitefy.ge-ზე, რისთვის ვიყენებთ მას და როგორ ვიცავთ.',
      sections: [
        {
          h: 'რა ინფორმაციას ვაგროვებთ',
          p: [
            'საკონტაქტო ინფორმაციას, რომელსაც თავად გვიზიარებთ ზარის, WhatsApp-ის ან ელფოსტის მეშვეობით: სახელი, ტელეფონი, ელფოსტა.',
            'გადახდისას: სახელი ან კომპანია, მომსახურება, თანხა, გადახდის სტატუსი და თარიღი.',
          ],
        },
        {
          h: 'ბარათის მონაცემები',
          p: ['გადახდა ხორციელდება საქართველოს ბანკის დაცულ გვერდზე. ბარათის ნომერს, ვადას და CVV კოდს ჩვენ ვერ ვხედავთ და არ ვინახავთ.'],
        },
        {
          h: 'რისთვის ვიყენებთ',
          p: ['შეკვეთის შესასრულებლად, თქვენთან დასაკავშირებლად, გადახდის დასადასტურებლად და კანონით გათვალისწინებული მოთხოვნების (მაგ. ბუღალტერია) შესასრულებლად.'],
        },
        {
          h: 'ვის ვუზიარებთ',
          p: [
            'თქვენს ინფორმაციას არ ვყიდით და მესამე პირებს არ გადავცემთ, გარდა:',
            'საქართველოს ბანკისა — გადახდის დასამუშავებლად; ჰოსტინგისა და მონაცემთა ბაზის მომწოდებლებისა (Vercel, MongoDB Atlas), რომლებიც ინფორმაციას ჩვენი სახელით ინახავენ; და შემთხვევებისა, როცა ამას კანონი მოითხოვს.',
          ],
        },
        {
          h: 'ქუქი-ფაილები',
          p: ['ვიყენებთ მხოლოდ აუცილებელ ქუქი-ფაილს, რომელიც თქვენ მიერ არჩეულ ენას იმახსოვრებს. სარეკლამო ან თვალთვალის ქუქი-ფაილებს არ ვიყენებთ.'],
        },
        {
          h: 'შენახვის ვადა',
          p: ['ინფორმაციას ვინახავთ იმდენ ხანს, რამდენიც მომსახურებისთვის არის საჭირო, ან კანონით დადგენილი ვადით.'],
        },
        {
          h: 'თქვენი უფლებები',
          p: ['„პერსონალურ მონაცემთა დაცვის შესახებ“ საქართველოს კანონის შესაბამისად, შეგიძლიათ მოითხოვოთ ინფორმაცია თქვენს მონაცემებზე, მათი გასწორება ან წაშლა.'],
        },
        {
          h: 'კონტაქტი',
          p: [contact.ka],
        },
      ],
    },
  },

  en: {
    home: 'Home',
    updated: 'Last updated',
    company: 'Company',
    refund: {
      short: 'Refund policy',
      title: 'Refund Policy',
      intro:
        'Sitefy builds custom websites and online stores. Because every project is made for a specific client, refunds follow the rules below.',
      sections: [
        {
          h: 'Before work begins',
          p: ['If you cancel your order before work begins, you receive a full refund.'],
        },
        {
          h: 'After work has begun',
          p: [
            'Once work begins, 50% of the total project price is a non-refundable deposit.',
            'If you end the contract before the project is finished, the value of the work already done is deducted from the remaining 50%, and the rest is refunded to you.',
            'Example: the project costs 4,000 GEL. The 2,000 GEL deposit is not refunded. If 1,000 GEL worth of the remaining work has been done, you receive 1,000 GEL back.',
          ],
        },
        {
          h: 'After the work is completed',
          p: ['Once the work is completed and delivered, payments are not refundable.'],
        },
        {
          h: 'How to request a refund',
          p: [
            `Contact us — ${contact.en}. Please include your name, the service and the payment date.`,
            'We review requests within 5 business days. Refunds go back to the same card or account you paid from; your bank may need a few more business days to credit it.',
          ],
        },
        {
          h: 'Installments and pay-in-parts',
          p: ['If you paid with an installment plan or in parts, refunds follow the same rules, in line with the Bank of Georgia terms.'],
        },
        {
          h: 'Contract',
          p: ['If we have signed a separate written contract with you, its terms take priority.'],
        },
      ],
    },
    privacy: {
      short: 'Privacy policy',
      title: 'Privacy Policy',
      intro: 'This policy explains what information we collect on sitefy.ge, how we use it and how we protect it.',
      sections: [
        {
          h: 'What we collect',
          p: [
            'Contact details you share with us by phone, WhatsApp or email: name, phone number, email.',
            'When you pay: your name or company, the service, the amount, and the payment status and date.',
          ],
        },
        {
          h: 'Card details',
          p: ['Payments are made on the secure Bank of Georgia payment page. We never see or store your card number, expiry date or CVV.'],
        },
        {
          h: 'How we use it',
          p: ['To deliver your order, contact you, confirm payments and meet legal requirements such as accounting.'],
        },
        {
          h: 'Who we share it with',
          p: [
            'We do not sell your information or pass it to third parties, except:',
            'Bank of Georgia, to process payments; our hosting and database providers (Vercel, MongoDB Atlas), which store data on our behalf; and when the law requires it.',
          ],
        },
        {
          h: 'Cookies',
          p: ['We only use one essential cookie that remembers your chosen language. We do not use advertising or tracking cookies.'],
        },
        {
          h: 'How long we keep it',
          p: ['We keep information for as long as needed to provide the service, or for the period required by law.'],
        },
        {
          h: 'Your rights',
          p: ['Under the Law of Georgia on Personal Data Protection, you can ask to see, correct or delete your personal data.'],
        },
        {
          h: 'Contact',
          p: [contact.en],
        },
      ],
    },
  },

  ar: {
    home: 'الرئيسية',
    updated: 'آخر تحديث',
    company: 'الشركة',
    refund: {
      short: 'سياسة الاسترداد',
      title: 'سياسة استرداد الأموال',
      intro:
        'تُنشئ Sitefy مواقع إلكترونية ومتاجر إلكترونية حسب الطلب. ولأن كل مشروع يُعدّ خصيصاً لعميل محدد، يتم استرداد المبالغ وفق القواعد التالية.',
      sections: [
        {
          h: 'قبل بدء العمل',
          p: ['إذا ألغيت طلبك قبل بدء العمل، يُعاد إليك المبلغ المدفوع كاملاً.'],
        },
        {
          h: 'بعد بدء العمل',
          p: [
            'بمجرد بدء العمل، تُعتبر نسبة 50% من القيمة الإجمالية للمشروع عربوناً غير قابل للاسترداد.',
            'إذا أنهيت العقد قبل اكتمال المشروع، تُخصم قيمة العمل المنجز من نسبة الـ 50% المتبقية، ويُعاد إليك الباقي.',
            'مثال: تبلغ قيمة المشروع 4,000 لاري. العربون البالغ 2,000 لاري لا يُسترد. وإذا أُنجز من الجزء المتبقي عمل بقيمة 1,000 لاري، يُعاد إليك 1,000 لاري.',
          ],
        },
        {
          h: 'بعد اكتمال العمل',
          p: ['بعد اكتمال العمل وتسليمه، لا تُسترد المبالغ المدفوعة.'],
        },
        {
          h: 'كيفية طلب الاسترداد',
          p: [
            `تواصل معنا — ${contact.ar}. يُرجى ذكر اسمك والخدمة وتاريخ الدفع.`,
            'نراجع الطلبات خلال 5 أيام عمل. يُعاد المبلغ إلى البطاقة أو الحساب نفسه الذي دفعت منه، وقد يحتاج البنك إلى بضعة أيام عمل إضافية لإيداعه.',
          ],
        },
        {
          h: 'التقسيط والدفع على أجزاء',
          p: ['إذا دفعت بالتقسيط أو على أجزاء، يتم الاسترداد وفق القواعد نفسها وبما يتوافق مع شروط بنك جورجيا.'],
        },
        {
          h: 'العقد',
          p: ['إذا وقّعنا معك عقداً مكتوباً منفصلاً، تكون الأولوية لشروط العقد.'],
        },
      ],
    },
    privacy: {
      short: 'سياسة الخصوصية',
      title: 'سياسة الخصوصية',
      intro: 'توضح هذه السياسة المعلومات التي نجمعها على sitefy.ge، وكيف نستخدمها، وكيف نحميها.',
      sections: [
        {
          h: 'ما الذي نجمعه',
          p: [
            'بيانات الاتصال التي تشاركها معنا عبر الهاتف أو واتساب أو البريد الإلكتروني: الاسم، رقم الهاتف، البريد الإلكتروني.',
            'عند الدفع: اسمك أو اسم شركتك، والخدمة، والمبلغ، وحالة الدفع وتاريخه.',
          ],
        },
        {
          h: 'بيانات البطاقة',
          p: ['يتم الدفع عبر صفحة الدفع الآمنة لبنك جورجيا. لا نرى رقم بطاقتك أو تاريخ انتهائها أو رمز CVV ولا نحتفظ بها.'],
        },
        {
          h: 'كيف نستخدمها',
          p: ['لتنفيذ طلبك، والتواصل معك، وتأكيد المدفوعات، والوفاء بالمتطلبات القانونية مثل المحاسبة.'],
        },
        {
          h: 'مع من نشاركها',
          p: [
            'لا نبيع معلوماتك ولا ننقلها إلى أطراف ثالثة، باستثناء:',
            'بنك جورجيا لمعالجة المدفوعات؛ ومزودي الاستضافة وقواعد البيانات (Vercel وMongoDB Atlas) الذين يحفظون البيانات نيابةً عنا؛ وعندما يقتضي القانون ذلك.',
          ],
        },
        {
          h: 'ملفات تعريف الارتباط',
          p: ['نستخدم ملف تعريف ارتباط أساسياً واحداً فقط لتذكّر اللغة التي اخترتها. لا نستخدم ملفات تعريف الارتباط الإعلانية أو ملفات التتبع.'],
        },
        {
          h: 'مدة الاحتفاظ',
          p: ['نحتفظ بالمعلومات طوال المدة اللازمة لتقديم الخدمة، أو للمدة التي يحددها القانون.'],
        },
        {
          h: 'حقوقك',
          p: ['وفقاً لقانون جورجيا بشأن حماية البيانات الشخصية، يمكنك طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها.'],
        },
        {
          h: 'التواصل',
          p: [contact.ar],
        },
      ],
    },
  },
}
