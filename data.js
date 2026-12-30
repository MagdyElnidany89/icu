/* ICU data — Paul Marino: the lecture library index. Learning lists the twelve
   modules and their lectures; nothing is playable until a module is voiced. */
window.APP_DATA = {
 "app": {
  "id": "icu",
  "name": "ICU",
  "subtitle": "مراجعة الشباتر",
  "theme": "#120f37"
 },
 "chapters": [
  {
   "id": "paulmarino",
   "en": "Paul Marino",
   "ar": "العناية المركزة",
   "ready": true,
   "badge": "جاهز"
  },
  {
   "id": "echo",
   "en": "ECHO",
   "ar": "الإيكو",
   "ready": true,
   "badge": "جاهز",
   "sub": "Tips and tricks · ٤٤ جزء"
  },
  {
   "id": "clinic",
   "en": "Clinic",
   "ar": "العيادة",
   "ready": true,
   "badge": "فاضي",
   "sub": "مستنية الروشيتات"
  },
  {
   "id": "mrcp",
   "en": "MRCP",
   "ar": "امتحان MRCP",
   "ready": true,
   "badge": "فاضي"
  }
 ],
 "mrcp": {
  "id": "mrcp",
  "en": "MRCP",
  "ar": "امتحان MRCP",
  "parts": [
   {
    "id": "learning",
    "en": "Learning",
    "ready": false
   },
   {
    "id": "teaching",
    "en": "Teaching",
    "ready": false
   }
  ]
 },
 "paulmarino": {
  "id": "paulmarino",
  "en": "Paul Marino",
  "ar": "العناية المركزة",
  "parts": [
   {
    "id": "learning",
    "en": "Learning",
    "ready": true
   },
   {
    "id": "teaching",
    "en": "Teaching",
    "ready": false
   }
  ],
  "learning": {
   "modules": [
    {
     "id": "m1",
     "name": "Renal & electrolytes",
     "status": "ready",
     "lectures": [
      {
       "id": "m1-1",
       "n": 1,
       "topic": "AKI",
       "length": "45:05",
       "seconds": 2704.68,
       "src": "audio/renal-01.mp3",
       "pdf": "pdfs/01-aki.pdf"
      },
      {
       "id": "m1-2",
       "n": 2,
       "topic": "Osmolarity & Na",
       "length": "38:36",
       "seconds": 2316.32,
       "src": "audio/renal-02.mp3",
       "pdf": "pdfs/02-osmolarity-sodium.pdf"
      },
      {
       "id": "m1-3",
       "n": 3,
       "topic": "Potassium",
       "length": "32:30",
       "seconds": 1950.32,
       "src": "audio/renal-03.mp3",
       "pdf": "pdfs/03-potassium.pdf"
      },
      {
       "id": "m1-4",
       "n": 4,
       "topic": "Mg",
       "length": "11:33",
       "seconds": 692.96,
       "src": "audio/renal-04.mp3",
       "pdf": "pdfs/04-magnesium.pdf"
      },
      {
       "id": "m1-5",
       "n": 5,
       "topic": "Calcium & Phosphorus",
       "length": "24:19",
       "seconds": 1458.96,
       "src": "audio/renal-05.mp3",
       "pdf": "pdfs/05-calcium-phosphorus.pdf"
      }
     ]
    },
    {
     "id": "m2",
     "name": "Gastro / liver",
     "status": "ready",
     "lectures": [
      {
       "id": "m2-6",
       "n": 6,
       "topic": "Acute Pancreatitis",
       "length": "19:22",
       "seconds": 1161.56,
       "src": "audio/gastro-06.mp3",
       "pdf": "pdfs/06-pancreatitis.pdf"
      },
      {
       "id": "m2-7",
       "n": 7,
       "topic": "Liver failure, SBP and HRS",
       "length": "10:50",
       "seconds": 650.16,
       "src": "audio/gastro-07.mp3",
       "pdf": "pdfs/07-liver-failure-sbp-hrs.pdf"
      },
      {
       "id": "m2-8",
       "n": 8,
       "topic": "Hepatic encephalopathy",
       "length": "14:54",
       "seconds": 893.8,
       "src": "audio/gastro-08.mp3",
       "pdf": "pdfs/08-hepatic-encephalopathy.pdf"
      },
      {
       "id": "m2-9",
       "n": 9,
       "topic": "Abdominal infections",
       "length": "13:52",
       "seconds": 831.96,
       "src": "audio/gastro-09.mp3",
       "pdf": "pdfs/09-abdominal-infections.pdf"
      }
     ]
    },
    {
     "id": "m3",
     "name": "Infection",
     "status": "progress",
     "lectures": [
      {
       "id": "m3-10",
       "n": 10,
       "topic": "UTI in the ICU",
       "length": "9:33",
       "seconds": 573.24,
       "idx": 957,
       "src": "audio/gastro-10.mp3",
       "pdf": "pdfs/10-uti.pdf"
      },
      {
       "id": "m3-12",
       "n": 12,
       "topic": "Fever in ICU",
       "length": "27:25",
       "seconds": 1645,
       "pdf": "pdfs/12-fever-in-icu.pdf"
      },
      {
       "id": "m3-55",
       "n": 55,
       "topic": "Antibiotics",
       "length": "85:13",
       "seconds": 5113
      }
     ]
    },
    {
     "id": "m4",
     "name": "Acid-base & metabolic",
     "status": "none",
     "lectures": [
      {
       "n": 13,
       "topic": "Lactic acidosis",
       "length": "18:32",
       "seconds": 1112,
       "pdf": "pdfs/13-lactic-acidosis.pdf"
      },
      {
       "n": 14,
       "topic": "DKA",
       "length": "30:35",
       "seconds": 1835,
       "pdf": "pdfs/14-dka.pdf"
      },
      {
       "n": 15,
       "topic": "Met. Alkalosis",
       "length": "15:42",
       "seconds": 942,
       "pdf": "pdfs/15-metabolic-alkalosis.pdf"
      },
      {
       "n": 16,
       "topic": "ABG",
       "length": "28:58",
       "seconds": 1738
      }
     ]
    },
    {
     "id": "m5",
     "name": "Shock, sepsis & resuscitation",
     "status": "none",
     "lectures": [
      {
       "n": 17,
       "topic": "SHOCK",
       "length": "23:52",
       "seconds": 1432
      },
      {
       "n": 18,
       "topic": "Sepsis & Septic shock",
       "length": "34:53",
       "seconds": 2093
      },
      {
       "n": 19,
       "topic": "Anaphylaxis",
       "length": "16:01",
       "seconds": 961
      },
      {
       "n": 20,
       "topic": "Hge & Hypovolemia",
       "length": "50:58",
       "seconds": 3058
      },
      {
       "n": 49,
       "topic": "Crystalloids & Colloids",
       "length": "49:00",
       "seconds": 2940
      }
     ]
    },
    {
     "id": "m6",
     "name": "Cardiac",
     "status": "none",
     "lectures": [
      {
       "n": 21,
       "topic": "Acute HF",
       "length": "53:05",
       "seconds": 3185
      },
      {
       "n": 22,
       "topic": "IABP",
       "length": "6:29",
       "seconds": 389
      },
      {
       "n": 31,
       "topic": "AF",
       "length": "53:35",
       "seconds": 3215
      },
      {
       "n": 32,
       "topic": "SVT & VT",
       "length": "27:45",
       "seconds": 1665
      },
      {
       "n": 33,
       "topic": "MI diagnosis",
       "length": "43:41",
       "seconds": 2621
      },
      {
       "n": 34,
       "topic": "ACS ttt",
       "length": "48:46",
       "seconds": 2926
      },
      {
       "n": 35,
       "topic": "Cardiac Arrest",
       "length": "44:57",
       "seconds": 2697
      }
     ]
    },
    {
     "id": "m7",
     "name": "Lines, prophylaxis & transfusion",
     "status": "none",
     "lectures": [
      {
       "n": 23,
       "topic": "Alimentary prophx",
       "length": "23:02",
       "seconds": 1382
      },
      {
       "n": 24,
       "topic": "VTE prophx",
       "length": "51:55",
       "seconds": 3115
      },
      {
       "n": 25,
       "topic": "Central Venous Access",
       "length": "37:56",
       "seconds": 2276
      },
      {
       "n": 26,
       "topic": "Indwelling Central Cath",
       "length": "38:14",
       "seconds": 2294
      },
      {
       "n": 27,
       "topic": "Pulm. A. Cath",
       "length": "54:16",
       "seconds": 3256
      },
      {
       "n": 29,
       "topic": "Anemia & PRBCs",
       "length": "34:21",
       "seconds": 2061
      },
      {
       "n": 30,
       "topic": "Platelets & Plasma",
       "length": "56:55",
       "seconds": 3415
      }
     ]
    },
    {
     "id": "m8",
     "name": "Oxygenation & respiratory",
     "status": "none",
     "lectures": [
      {
       "n": 28,
       "topic": "Systemic Oxygenation",
       "length": "30:31",
       "seconds": 1831
      },
      {
       "n": 36,
       "topic": "Capnography",
       "length": "9:18",
       "seconds": 558
      },
      {
       "n": 37,
       "topic": "CAP",
       "length": "27:22",
       "seconds": 1642
      },
      {
       "n": 38,
       "topic": "VAP",
       "length": "34:29",
       "seconds": 2069
      },
      {
       "n": 39,
       "topic": "ARDS",
       "length": "42:53",
       "seconds": 2573
      },
      {
       "n": 40,
       "topic": "Intrapulmonary shunt & IRV",
       "length": "22:41",
       "seconds": 1361
      },
      {
       "n": 47,
       "topic": "RF & PFT",
       "length": "29:11",
       "seconds": 1751
      },
      {
       "n": 48,
       "topic": "Asthma & COPD",
       "length": "45:00",
       "seconds": 2700
      }
     ]
    },
    {
     "id": "m9",
     "name": "Mechanical ventilation",
     "status": "none",
     "lectures": [
      {
       "n": 41,
       "topic": "Dr Ahmed Yaseen MV",
       "length": "66:12",
       "seconds": 3972
      },
      {
       "n": 42,
       "topic": "Conventional MV",
       "length": "74:48",
       "seconds": 4488
      },
      {
       "n": 43,
       "topic": "Alternative modes",
       "length": "26:32",
       "seconds": 1592
      },
      {
       "n": 44,
       "topic": "Vent Dependent Patient",
       "length": "34:31",
       "seconds": 2071
      },
      {
       "n": 45,
       "topic": "Discontinuing MV (weaning)",
       "length": "42:02",
       "seconds": 2522
      },
      {
       "n": 46,
       "topic": "Weaning Algorithm",
       "length": "10:45",
       "seconds": 645
      }
     ]
    },
    {
     "id": "m10",
     "name": "Neuro & toxicology",
     "status": "none",
     "lectures": [
      {
       "n": 50,
       "topic": "Disorders of Consciousness",
       "length": "71:53",
       "seconds": 4313
      },
      {
       "n": 51,
       "topic": "Disorders of movement",
       "length": "77:29",
       "seconds": 4649
      },
      {
       "n": 52,
       "topic": "Stroke",
       "length": "64:34",
       "seconds": 3874
      },
      {
       "n": 53,
       "topic": "SAH",
       "length": "17:03",
       "seconds": 1023
      },
      {
       "n": 54,
       "topic": "TBI Dr.Ahmed Hassan",
       "length": "138:22",
       "seconds": 8302
      },
      {
       "n": 58,
       "topic": "Pharmaceutical overdose",
       "length": "43:10",
       "seconds": 2590
      },
      {
       "n": 59,
       "topic": "Non pharmaceutical toxins",
       "length": "23:42",
       "seconds": 1422
      }
     ]
    },
    {
     "id": "m11",
     "name": "Pharmacology & sedation",
     "status": "none",
     "lectures": [
      {
       "n": 56,
       "topic": "Hemodynamic drugs",
       "length": "29:37",
       "seconds": 1777
      },
      {
       "n": 57,
       "topic": "Analgesia & Sedation",
       "length": "56:06",
       "seconds": 3366
      }
     ]
    },
    {
     "id": "m12",
     "name": "Nutrition, endocrine & misc",
     "status": "none",
     "lectures": [
      {
       "n": 11,
       "topic": "Thermoregulatory disorders",
       "length": "33:21",
       "seconds": 2001,
       "pdf": "pdfs/11-thermoregulatory.pdf"
      },
      {
       "n": 60,
       "topic": "Nutrition & Thyroid",
       "length": "41:43",
       "seconds": 2503
      }
     ]
    }
   ],
   "extras": [
    {
     "topic": "Fluids - د. محمود معوض",
     "length": "60:49",
     "seconds": 3649
    },
    {
     "topic": "ECG_in_10_minutes",
     "length": "10:07",
     "seconds": 607
    }
   ]
  }
 },
 "version": "1.6.0"
};

/* The player engine builds its players from paulmarino.lessons: every lecture
   that actually plays, module by module. */
window.APP_DATA.paulmarino.lessons = [];
window.APP_DATA.paulmarino.learning.modules.forEach(function (m) {
  m.lectures.filter(function (l) { return !!l.src; }).forEach(function (l) {
    window.APP_DATA.paulmarino.lessons.push({
      id: l.id,
      src: l.src,
      title: l.topic,
      desc: 'محاضرة ' + l.n,
      dur: l.length,
      pdf: l.pdf || null,
      hash: '#/paulmarino/learning/' + m.id
    });
  });
});


/* Text Books — the books he is building from, chapter by chapter. Learning is
   the chapter as text; Teaching is the chapter's questions. Nothing here is
   voiced yet, so nothing here claims a duration. */
window.APP_DATA.chapters.push({
  id: 'textbooks',
  en: 'Text Books',
  ar: 'الكتب',
  ready: true,
  badge: 'جاهز',
  sub: 'كتاب واحد: First Aid in Critical Care'
});

window.APP_DATA.textbooks = {
  id: 'textbooks',
  en: 'Text Books',
  ar: 'الكتب',
  books: [
    {
      id: 'firstaid',
      en: 'First Aid in Critical Care',
      ar: 'الإسعافات الأولية في الرعاية الحرجة',
      parts: [
        { id: 'learning', en: 'Learning', ready: true },
        { id: 'teaching', en: 'Teaching', ready: true }
      ],
      chapters: [
        {
          id: 'ch1',
          n: 1,
          en: 'Introduction to Critical Care Medicine',
          ar: 'مقدمة في طب الرعاية المركزة',
          html: "<h4 class=\"sh\">إيه هو الـ critical care؟</h4>\n<p>الـ <b>critical care medicine</b> هي تشخيص وإدارة الـ <b>vital organ failure</b> والحالات اللي بتهدد الحياة، واللي محتاجة دعم للـ <b>acute physiological derangements</b>، ومراقبة مستمرة، ومستوى عالي من الـ <b>nursing care</b>.</p>\n<h4 class=\"sh\">الأهداف الأساسية للـ critical care</h4>\n<ul>\n<li><b>Early recognition</b>: كثير من مضاعفات الـ <b>ICU</b> بتتجنب بالتعرف المبكر والعلاج الشديد والـ <b>prophylaxis</b>.</li>\n<li><b>Physiological support</b>: دعم الأعضاء اللي واقفة (<b>ventilation</b>، <b>vasopressors</b>، <b>dialysis</b>).</li>\n<li><b>Monitoring</b>: متابعة مستمرة، بالـ <b>clinical judgment</b> وبالأدوات المتقدمة مع بعض.</li>\n<li><b>Multidisciplinary care</b>: تعاون بين الـ <b>intensivists</b> والـ <b>nurses</b> والـ <b>respiratory therapists</b> والـ <b>pharmacists</b> والأخصائيين.</li>\n</ul>\n<p>وفي نفس البند: إدارة العيان الحرج فيها شقين. إدارة الـ <b>primary pathology</b> (زي <b>cardiac</b> أو <b>surgical pathology</b>) ودي دور الطبيب الأساسي، وإدارة الـ <b>vital organ failure</b> (زي <b>respiratory</b> و <b>CVS failure</b>) ودي دور الـ <b>intensivist</b>.</p>\n<h4 class=\"sh\">إمتى العيان يدخل الـ ICU</h4>\n<ul>\n<li><b>Respiratory failure</b>: فشل في الـ <b>gas oxygenation</b>، أو <b>respiratory acidosis</b>، أو زيادة الـ <b>work of breathing</b>، أو <b>airway</b> مش مضمون.</li>\n<li><b>Hemodynamic instability</b>: <b>circulatory shock</b>، أو اضطراب نظم متقدم، أو حالات قلبية نشطة زي <b>coronary syndromes</b> والـ <b>infective endocarditis</b>.</li>\n<li><b>Severe ongoing sepsis</b>، خصوصاً لو الـ <b>septic focus</b> مش متحدد (المصدر مش معروف) أو لسه ما اتشالش (<b>surgical pathology</b> معقدة).</li>\n<li><b>Acute neurological emergencies</b>: <b>coma</b>، <b>stroke</b>، <b>convulsions</b>، خصوصاً لو الـ <b>upper airway</b> مش مضمون (معرض للانسداد أو الـ <b>aspiration</b>) أو في تدخل كبير جاي (<b>cath lab</b> أو جراحة).</li>\n<li><b>Postoperative monitoring</b> بعد عمليات مختارة: مفيش تعريف واحد موحد لدخول الـ <b>ICU</b> بعد الجراحات، والموضوع بيعتمد على الـ <b>local protocols</b>، ومستوى الرعاية في الأقسام العادية، والـ <b>surgical</b> والـ <b>anesthetic course</b>، وتوفر أسرّة الـ <b>ICU</b>. بس في عمليات بتدخل بشكل روتيني: <b>cardiac</b> و <b>major thoracic surgeries</b>، <b>aortic</b> و <b>carotid surgeries</b>، <b>major head and neck surgeries</b>، <b>oesophageal</b> و <b>pancreatic resection</b>، والـ <b>transplantation</b>.</li>\n<li><b>Postoperative monitoring</b> للمرضى عالي المخاطر: اللي عندهم خطر <b>organ failure</b> أثناء أو بعد العملية (<b>poor systolic function</b>، <b>uncontrolled arrhythmias</b>، <b>severe valvular lesions</b>، <b>critical cardiac ischemia</b>، <b>baseline hypoxemia</b>)، واللي محتاجين مراقبة قريبة (خطر كبير لـ <b>major cardiac events</b>).</li>\n</ul>\n<h4 class=\"sh\">يوم العمل في الـ ICU</h4>\n<ol>\n<li><b>Morning handover</b> من فريق الليل.</li>\n<li>تحديد مهام اليوم والمشاكل اللي محتاجة انتباه في الـ <b>round</b>.</li>\n<li><b>Multidisciplinary rounds</b>: مراجعة الـ <b>vitals</b> والـ <b>labs</b> والـ <b>imaging</b>، وحل أي <b>organ failure</b> غير متشخص (الوصول للسبب ووضع خطة)، وتعديل خطة العلاج (<b>ventilation</b>، <b>fluids</b>، <b>nutrition</b>، <b>drugs</b>)، و<b>de-escalation</b> لأي دعم أو تدخل مش محتاجه، وأخيراً إيه اللي محتاج عشان العيان يخرج من الـ <b>ICU</b>.</li>\n<li><b>Reassessments</b> على فترات منتظمة، خصوصاً بعد نتائج تحاليل جديدة.</li>\n<li><b>Evening handoff</b> وتخطيط، ومراجعة الـ <b>ins and outs</b> وتعديل السوائل على أساسها.</li>\n</ol>\n<h4 class=\"sh\">Pearls للـ ICU physicians</h4>\n<ul>\n<li>ماتجريش ورا كل رقم: عالج العيان مش الأرقام.</li>\n<li>ماتسيبش أي <b>organ failure</b> من غير تشخيص.</li>\n<li>حاول تربط كل أو أغلب مشاكل العيان بـ <b>primary pathology</b> واحدة، لأن في الغالب سبب واحد لمعظم المشاكل.</li>\n</ul>",
          questions: [
           {
            "q": "عيان عنده 64 سنة، جاله انفجار في القولون (perforated sigmoid) وداخل في septic shock بعد laparotomy طارئة. إيه الوصف الأدق لدور الـ intensivist في الحالة دي؟",
            "opts": [
             "A. التحكم الجراحي النهائي في الانفجار وفي مصدر العدوى.",
             "B. إدارة الـ vital organ failure والدعم الفسيولوجي، وفريق العيان الأساسي بيدير الـ primary pathology.",
             "C. تحديد نظام المضاد الحيوي النهائي لوحده.",
             "D. إنه ياخد من فريق الجراحة إدارة الـ primary pathology."
            ],
            "ans": "B",
            "why": "الشابتر بيقسم الإدارة لشقين: الـ primary pathology دور الطبيب الأساسي، والـ vital organ failure دور الـ intensivist. الشقين شغلانة واحدة، بس مش دور واحد.",
            "others": [
             "A — التحكم الجراحي هو نفسه الـ primary pathology، وده شغل الجراح.",
             "C — المضاد الحيوي جزء من خطة الفريق، والـ multidisciplinary care مش إن واحد يقرر لوحده.",
             "D — الـ intensivist مش بياخد دور حد، بيشتغل جنب الفريق في شقه هو."
            ]
           },
           {
            "q": "أنهي عيان من دول بيستوفي بشكل واضح indication لدخول الـ ICU زي ما الشابتر بيقول؟",
            "opts": [
             "A. عيان عنده 30 سنة، gastroenteritis، بيشرب سوائل بالفم، والـ vitals طبيعية.",
             "B. عيان عنده 58 سنة، pneumonia، الـ SpO2 88% على 15 L non-rebreather، والـ RR 34، والـ ABG: pH 7.28 و PaCO2 58.",
             "C. عيان عنده 45 سنة، جاله epistaxis مرة واحدة ووقفت، والـ Hb 13.",
             "D. عيان عنده 70 سنة، chronic stable angina، دخل العيادة ماشي على رجليه."
            ],
            "ans": "B",
            "why": "فيه تلات حاجات من الشابتر مع بعض: فشل في الـ gas oxygenation، وrespiratory acidosis، وزيادة الـ work of breathing. دول أهم indication في الشابتر.",
            "others": [
             "A — gastroenteritis بيتعالج بالفم والـ vitals مستقرة، مفيش فشل عضو.",
             "C — نزيف وقف والهيموجلوبين طبيعي، مفيش hemodynamic instability ولا فشل تنفسي.",
             "D — angina مستقرة مش حالة قلبية نشطة، والشابتر بيقول coronary syndromes النشطة مش المرض المزمن المستقر."
            ]
           },
           {
            "q": "أنهي عملية من دول عادةً بتحتاج دخول الـ ICU بشكل روتيني، زي ما الشابتر بيقول؟",
            "opts": [
             "A. Elective inguinal hernia repair.",
             "B. Oesophageal resection.",
             "C. Knee arthroscopy.",
             "D. Cataract surgery."
            ],
            "ans": "B",
            "why": "الشابتر بيحط oesophageal و pancreatic resection في قائمة العمليات اللي بتدخل الـ ICU روتينياً، مع cardiac و major thoracic، وaortic و carotid، وmajor head and neck، والـ transplantation.",
            "others": [
             "A — hernia repair بسيطة ومفيش داعي لرعاية مركزة.",
             "C — arthroscopy عملية يوم واحد، مفيش فشل عضو متوقع.",
             "D — cataract surgery تحت تخدير موضعي ومش محتاجة رعاية مركزة. وخد بالك إن الشابتر بيقول إن القاعدة نفسها مش مطلقة: مفيش تعريف موحد لدخول الـ ICU بعد الجراحات، والقرار بيعتمد على الـ protocols ومستوى الرعاية في الأقسام والـ surgical والـ anesthetic course وتوفر الأسرّة."
            ]
           },
           {
            "q": "في الـ multidisciplinary round على عيان عنده organ failure لسه مش متشخص، أنهي تصرف أقرب لطريقة الشابتر؟",
            "opts": [
             "A. تكرر التحاليل كل ساعتين لحد ما كل رقم غير طبيعي يرجع طبيعي.",
             "B. تدور على primary pathology واحدة تربط أغلب المشاكل، وتحط خطة لإدارتها، وتظبط الدعم، وتشيل الدعم اللي مش محتاجه، وتسأل إيه الناقص عشان العيان يخرج من الـ ICU.",
             "C. تأجل أي تعديل في الخطة لحد الـ evening handoff.",
             "D. تسيب الـ organ failure غير المتشخص للفريق اللي بعده."
            ],
            "ans": "B",
            "why": "دي خطوات الـ round في الشابتر: مراجعة، حل الـ undifferentiated organ failure، تعديل الخطة، de-escalation، وسؤال الخروج من الـ ICU.",
            "others": [
             "A — ده بالظبط اللي الشابتر بينهى عنه: ماتجريش ورا كل رقم، عالج العيان مش الأرقام.",
             "C — التأجيل بيضيع الوقت، والـ reassessment على فترات منتظمة جزء من الشغل.",
             "D — ماتسيبش أي organ failure من غير تشخيص، ودي من التلات pearls."
            ]
           }
          ]
        }
      ]
    }
  ]
};
