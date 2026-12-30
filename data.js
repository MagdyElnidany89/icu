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
 "id": "textbooks",
 "en": "Text Books",
 "ar": "الكتب",
 "books": [
  {
   "id": "firstaid",
   "en": "First Aid in Critical Care",
   "ar": "الإسعافات الأولية في الرعاية الحرجة",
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
   "chapters": [
    {
     "id": "ch1",
     "n": 1,
     "en": "Introduction to Critical Care Medicine",
     "ar": "مقدمة في طب الرعاية المركزة",
     "html": "<h4 class=\"sh\">إيه هو الـ critical care؟</h4>\n<p>الـ <b>critical care medicine</b> هي تشخيص وإدارة الـ <b>vital organ failure</b> والحالات اللي بتهدد الحياة، واللي محتاجة دعم للـ <b>acute physiological derangements</b>، ومراقبة مستمرة، ومستوى عالي من الـ <b>nursing care</b>.</p>\n<h4 class=\"sh\">الأهداف الأساسية للـ critical care</h4>\n<ul>\n<li><b>Early recognition</b>: كثير من مضاعفات الـ <b>ICU</b> بتتجنب بالتعرف المبكر والعلاج الشديد والـ <b>prophylaxis</b>.</li>\n<li><b>Physiological support</b>: دعم الأعضاء اللي واقفة (<b>ventilation</b>، <b>vasopressors</b>، <b>dialysis</b>).</li>\n<li><b>Monitoring</b>: متابعة مستمرة، بالـ <b>clinical judgment</b> وبالأدوات المتقدمة مع بعض.</li>\n<li><b>Multidisciplinary care</b>: تعاون بين الـ <b>intensivists</b> والـ <b>nurses</b> والـ <b>respiratory therapists</b> والـ <b>pharmacists</b> والأخصائيين.</li>\n</ul>\n<p>وفي نفس البند: إدارة العيان الحرج فيها شقين. إدارة الـ <b>primary pathology</b> (زي <b>cardiac</b> أو <b>surgical pathology</b>) ودي دور الطبيب الأساسي، وإدارة الـ <b>vital organ failure</b> (زي <b>respiratory</b> و <b>CVS failure</b>) ودي دور الـ <b>intensivist</b>.</p>\n<h4 class=\"sh\">إمتى العيان يدخل الـ ICU</h4>\n<ul>\n<li><b>Respiratory failure</b>: فشل في الـ <b>gas oxygenation</b>، أو <b>respiratory acidosis</b>، أو زيادة الـ <b>work of breathing</b>، أو <b>airway</b> مش مضمون.</li>\n<li><b>Hemodynamic instability</b>: <b>circulatory shock</b>، أو اضطراب نظم متقدم، أو حالات قلبية نشطة زي <b>coronary syndromes</b> والـ <b>infective endocarditis</b>.</li>\n<li><b>Severe ongoing sepsis</b>، خصوصاً لو الـ <b>septic focus</b> مش متحدد (المصدر مش معروف) أو لسه ما اتشالش (<b>surgical pathology</b> معقدة).</li>\n<li><b>Acute neurological emergencies</b>: <b>coma</b>، <b>stroke</b>، <b>convulsions</b>، خصوصاً لو الـ <b>upper airway</b> مش مضمون (معرض للانسداد أو الـ <b>aspiration</b>) أو في تدخل كبير جاي (<b>cath lab</b> أو جراحة).</li>\n<li><b>Postoperative monitoring</b> بعد عمليات مختارة: مفيش تعريف واحد موحد لدخول الـ <b>ICU</b> بعد الجراحات، والموضوع بيعتمد على الـ <b>local protocols</b>، ومستوى الرعاية في الأقسام العادية، والـ <b>surgical</b> والـ <b>anesthetic course</b>، وتوفر أسرّة الـ <b>ICU</b>. بس في عمليات بتدخل بشكل روتيني: <b>cardiac</b> و <b>major thoracic surgeries</b>، <b>aortic</b> و <b>carotid surgeries</b>، <b>major head and neck surgeries</b>، <b>oesophageal</b> و <b>pancreatic resection</b>، والـ <b>transplantation</b>.</li>\n<li><b>Postoperative monitoring</b> للمرضى عالي المخاطر: اللي عندهم خطر <b>organ failure</b> أثناء أو بعد العملية (<b>poor systolic function</b>، <b>uncontrolled arrhythmias</b>، <b>severe valvular lesions</b>، <b>critical cardiac ischemia</b>، <b>baseline hypoxemia</b>)، واللي محتاجين مراقبة قريبة (خطر كبير لـ <b>major cardiac events</b>).</li>\n</ul>\n<h4 class=\"sh\">يوم العمل في الـ ICU</h4>\n<ol>\n<li><b>Morning handover</b> من فريق الليل.</li>\n<li>تحديد مهام اليوم والمشاكل اللي محتاجة انتباه في الـ <b>round</b>.</li>\n<li><b>Multidisciplinary rounds</b>: مراجعة الـ <b>vitals</b> والـ <b>labs</b> والـ <b>imaging</b>، وحل أي <b>organ failure</b> غير متشخص (الوصول للسبب ووضع خطة)، وتعديل خطة العلاج (<b>ventilation</b>، <b>fluids</b>، <b>nutrition</b>، <b>drugs</b>)، و<b>de-escalation</b> لأي دعم أو تدخل مش محتاجه، وأخيراً إيه اللي محتاج عشان العيان يخرج من الـ <b>ICU</b>.</li>\n<li><b>Reassessments</b> على فترات منتظمة، خصوصاً بعد نتائج تحاليل جديدة.</li>\n<li><b>Evening handoff</b> وتخطيط، ومراجعة الـ <b>ins and outs</b> وتعديل السوائل على أساسها.</li>\n</ol>\n<h4 class=\"sh\">Pearls للـ ICU physicians</h4>\n<ul>\n<li>ماتجريش ورا كل رقم: عالج العيان مش الأرقام.</li>\n<li>ماتسيبش أي <b>organ failure</b> من غير تشخيص.</li>\n<li>حاول تربط كل أو أغلب مشاكل العيان بـ <b>primary pathology</b> واحدة، لأن في الغالب سبب واحد لمعظم المشاكل.</li>\n</ul>",
     "questions": [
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
     ],
     "audio": {
      "src": "audio/fa-ch1.mp3",
      "dur": "5:43",
      "title": "1. Introduction to Critical Care Medicine",
      "desc": "الشابتر كامل بالصوت"
     }
    },
    {
     "id": "ch2",
     "n": 2,
     "en": "Airway Management",
     "ar": "إدارة المسالك الهوائية",
     "html": "<h4 class=\"sh\">إيه هو الـ airway management وليه هو أساس الشغل</h4>\n<p>الـ <b>airway management</b> عمود أساسي في الـ <b>critical care</b>. قلة الخبرة فيه بتعمل <b>critical events</b> وقت الشغل نفسه: <b>severe hypoxemia</b> أو <b>hypotension</b> لحد <b>cardiac arrest</b>. عشان كده التعرف المبكر على الـ <b>deteriorating airway</b> والتدخل السريع والمناسب هو اللي بيقلل الـ <b>morbidity</b> والـ <b>mortality</b>.</p>\n<h4 class=\"sh\">طرق إدارة الـ airway</h4>\n<p><b>Basic airway maneuvers and devices</b>: بتستخدم لما المشكلة تكون <b>upper airway obstruction</b> بس، وهي <b>head tilt–chin lift</b> أو <b>jaw thrust</b>، و<b>nasopharyngeal</b> أو <b>oropharyngeal airway</b>.</p>\n<p><b>Advanced airway devices</b>: بتستخدم لأغراض أقدم، زي توفير <b>positive pressure ventilation</b> ومنع <b>aspiration</b> لمحتوى المعدة، وهي:</p>\n<ul>\n<li><b>Supraglottic devices</b>: ودي مش بتحمي من الـ <b>aspiration</b>.</li>\n<li><b>Tracheal intubation</b>.</li>\n<li><b>Surgical airway</b> زي الـ <b>tracheostomy</b>.</li>\n</ul>\n<h4 class=\"sh\">دواعي الـ tracheal intubation</h4>\n<ol>\n<li><b>Respiratory failure</b>:<br>— <b>Hypoxemic failure (Type 1)</b>: <b>refractory hypoxia</b> رغم الوسايل غير التداخلية، يعني <b>PaO2</b> أقل من 60 أو <b>SpO2</b> ثابتة تحت 90% على <b>high FiO2</b>.<br>— <b>Hypercapnic failure (Type 2)</b>: <b>respiratory acidosis</b> بـ <b>pH</b> أقل من 7.25 مع <b>elevated PaCO2</b>.<br>— <b>Excessive work of breathing</b>: ودي بتعتبر <b>impending respiratory failure</b>، وعلاماتها <b>signs of impending exhaustion</b>: استخدام <b>accessory respiratory muscles</b>، و<b>paradoxical breathing</b>، و<b>respiratory rate</b> أكتر من 35 في الدقيقة، و<b>diaphoresis</b>، و<b>altered mentation</b>.</li>\n<li><b>Inability to maintain airway patency</b>: <b>progressive upper airway obstruction</b> زي <b>edema</b> أو <b>tumor</b> أو <b>epiglottitis</b> أو <b>trauma</b>، أو <b>reduced consciousness</b> بـ <b>GCS</b> أقل من 8، وده بيعرّض العيان لخطر <b>soft tissue collapse</b>.</li>\n<li><b>Inability to protect the airway</b>: <b>decreased level of consciousness</b>، أو فقدان <b>airway protective reflexes</b> زي <b>gag</b> و<b>cough reflex</b> في <b>bulbar palsy</b>، أو <b>severe facial trauma</b> أو <b>burns</b>، أو <b>airway obstruction</b> من <b>tumor</b> أو <b>swelling</b>، أو خطر <b>aspiration</b> زي <b>massive vomiting</b> أو <b>GI bleeding</b>.</li>\n<li><b>Advanced and worsening hemodynamic instability</b>: وده بند <b>highly subjective</b> بيتقيّم لكل عيان لوحده. الـ <b>high dose of vasopressors</b>، يعني <b>norepinephrine</b> أكتر من 0.2 mcg/kg/min، عادةً بيحتاج <b>mechanical ventilatory support</b>، خصوصاً لو الـ <b>primary pathology</b> مش متحكم فيها. بس في حالات قليلة ممكن نسيب العيان من غير تنبيب بشرط إن جرعة الـ <b>vasopressor</b> مش بتزيد، وإن الـ <b>attending expert</b> شايف إن الـ <b>positive pressure ventilation</b> والـ <b>sedation</b> هيعملوا <b>cardiovascular instability</b> أشد.</li>\n</ol>\n<h4 class=\"sh\">ليه التنبيب في الـ ICU أصعب من الأوضة</h4>\n<p>الـ <b>intubation</b> في الـ ICU أخطر وأصعب من الأوضة لأربع أسباب:</p>\n<ul>\n<li>العيان عادةً <b>not paralyzed</b>.</li>\n<li><b>Full stomach</b>: احتمال <b>aspiration</b> أكبر، وصعب نـ<b>ventilate</b> بالـ <b>facemask</b> لو التنبيب فشل.</li>\n<li><b>Airway edema</b>.</li>\n<li><b>Not properly preoxygenated</b>، وساعات التنبيب بيحصل في وجود <b>severe hypoxia</b>، وده بيخلي العيان مش قادر يستحمل محاولات طويلة.</li>\n</ul>\n<h4 class=\"sh\">تقييم الـ airway قبل التنبيب</h4>\n<p>الـ <b>anatomical airway assessment</b> طريقة منظمة للتنبؤ بالـ <b>difficult airway</b> وتوجيه القرار. مكونات <b>LEMON</b> هي:</p>\n<ul>\n<li><b>L: Look</b> من بره: <b>facial trauma</b>، <b>beard</b>، <b>large tongue</b>، <b>obesity</b>.</li>\n<li><b>E: Evaluate</b> بقاعدة <b>3-3-2</b>.</li>\n<li><b>M: Mallampati score</b> من <b>Class I</b> لـ <b>Class IV</b>.</li>\n<li><b>O: Obstruction</b> زي <b>tumor</b> أو <b>abscess</b> أو <b>angioedema</b>.</li>\n<li><b>N: Neck mobility</b> زي <b>cervical collar</b> أو <b>arthritis</b>.</li>\n</ul>\n<h4 class=\"sh\">قاعدة الـ 3-3-2</h4>\n<ul>\n<li><b>التلاتة الأولى: mouth opening</b>. اطلب من العيان يفتح بقّه، ولازم تدخل 3 صوابع من صوابع العيان نفسه بين الـ <b>upper</b> والـ <b>lower incisors</b>. مسافة أقل من 3 صوابع معناها <b>limited mouth opening</b>، وده بيعمّل صعوبة في إدخال <b>laryngoscope blade</b>.</li>\n<li><b>التلاتة التانية: mandibular space</b>. قيس من نهاية الذقن (<b>mentum</b>) للـ <b>hyoid bone</b> في الرقبة تحت تفاحة آدم بشوية، ولازم تكون 3 <b>finger breadths</b> على الأقل. مسافة أقل معناها <b>small submandibular space</b>، وده بيحد من حركة اللسان أثناء الـ <b>laryngoscopy</b>.</li>\n<li><b>الاتنين: laryngeal position</b>. قيس من الـ <b>hyoid bone</b> للـ <b>thyroid notch</b>، ولازم تكون <b>2 finger breadths</b> على الأقل. مسافة أقل ممكن تعني <b>more anterior larynx</b>، وده بيصعّب رؤية الـ <b>glottis</b>.</li>\n</ul>\n<h4 class=\"sh\">التقييم الفسيولوجي: الـ physiologically difficult airway</h4>\n<p>الـ <b>physiologically difficult airway</b> هي الحالة اللي فيها تأمين الـ <b>airway</b> نفسه ممكن يعمل <b>life-threatening derangement</b> في الـ <b>oxygenation</b> أو الـ <b>circulation</b> أو الـ <b>pH</b>.</p>\n<p>أسبابه:</p>\n<ul>\n<li><b>Hypoxemia</b>.</li>\n<li><b>Hemodynamic instability</b>: <b>BP</b> واطي أو على الحد، أو <b>shock index</b> عالي.</li>\n<li><b>Metabolic acidosis</b>.</li>\n<li><b>High oxygen demand</b> زي الـ <b>sepsis</b> والـ <b>pregnancy</b> والـ <b>trauma</b>.</li>\n</ul>\n<p>مبادئ الإدارة:</p>\n<ul>\n<li><b>Preoxygenation</b> لمدة 3–5 دقايق بـ <b>100% oxygen</b> أو بـ <b>non-invasive positive pressure</b>، أو حتى <b>gentle manual ventilation</b> بالـ <b>bag</b> لو مفيش خطر <b>aspiration</b>.</li>\n<li><b>Apneic oxygenation</b> بـ <b>nasal cannula</b> على 15 لتر في الدقيقة أثناء الـ <b>laryngoscopy</b>.</li>\n<li><b>Hemodynamic optimization</b>: <b>fluid bolus</b> لو العيان <b>volume responsive</b>، وابدأ أو ظبّط الـ <b>vasopressors</b> قبل الـ <b>induction</b> لو الـ <b>MAP</b> واطي أو على الحد.</li>\n<li><b>Gentle induction</b>: استخدم أدوية أقل تأثير على الـ <b>hemodynamics</b> زي <b>ketamine</b> و<b>ketamine-lidocaine</b> و<b>ketofol</b> و<b>etomidate</b>.</li>\n</ul>\n<h4 class=\"sh\">احتياطات أثناء تركيب أو تغيير أنبوبة في الـ ICU</h4>\n<ul>\n<li>لازم يكون في <b>two persons</b> على الأقل.</li>\n<li><b>Adequate preoxygenation</b>.</li>\n<li>الـ <b>neuromuscular blocker</b> يكون جنبك جاهز. عادةً مش محتاجه في 80% من الحالات، بس في حالات بيكون منقذ للحياة. خلي الأمبولة جنبك من غير ما تسحبها في السرنجة.</li>\n<li>راجع معدات الإنقاذ <b>BBBSSS</b>: <b>Ambu bag</b>، <b>Bougie</b>، <b>Blades</b> (laryngoscope)، <b>Suction</b>، <b>Stylet</b>، <b>Supraglottic devices</b>.</li>\n<li>ماتديش <b>muscle relaxant</b> غير لما تكون شايف الـ <b>vocal cords</b> ومتأكد إنك تقدر تنبّب أو على الأقل تأكسج العيان.</li>\n<li>لو بتغيّر الأنبوبة، ماتشيلش القديمة غير لما تشوف الـ <b>vocal cords</b> بالـ <b>laryngoscope</b> وتتأكد إنك قادر تدخل الجديدة.</li>\n</ul>\n<h4 class=\"sh\">الـ tracheostomy: الفوايد والمضاعفات</h4>\n<p>الـ <b>tracheostomy</b> بتحتاج في عيان الـ ICU اللي محتاج <b>prolonged airway access</b>، وبتتعمل <b>percutaneously</b> عند السرير أو <b>surgically</b> في الأوضة.</p>\n<p>الفوايد:</p>\n<ul>\n<li><b>Suction</b> أسهل و<b>oral care</b> أحسن من الـ <b>tracheal tube</b>.</li>\n<li>بتقلل <b>laryngeal</b> و<b>vocal cord injuries</b> والـ <b>edema</b> والـ <b>erosions</b>، وبالتالي بتقلل <b>dysphagia</b> و<b>dysphonia</b> والـ <b>aspiration</b> بعد الـ <b>weaning</b>.</li>\n<li>بتحتاج <b>sedation</b> أقل وبتدي <b>better patient comfort</b>.</li>\n<li>بتسمح للعيان يتحرك ويقعد على كرسي وهو على الـ <b>ventilation</b>.</li>\n<li>بتسهّل الـ <b>weaning</b> لما يكون فيه <b>repeated failure</b>، وبتسهّل الرجوع للـ <b>ventilator</b> لو الـ <b>weaning</b> فشل.</li>\n</ul>\n<p>المضاعفات: <b>bleeding</b> — <b>infection</b> — <b>tracheal stenosis</b> على المدى الطويل — <b>dislodgement</b> أو <b>blockage</b> — والتركيب الغلط اللي بيعمل <b>false pathway</b>، وده خطير لأنه بيبوّظ الـ <b>ventilation</b> وبيعمل <b>surgical emphysema</b>.</p>\n<h4 class=\"sh\">إمتى نعمل الـ tracheostomy</h4>\n<p>القاعدة إن الـ <b>tracheostomy</b> بتتعمل لو العيان ما اتعملوش <b>weaning</b> من الـ <b>ventilator</b> لمدة 14 يوم. بس فيه معايير بتخلي الـ <b>early tracheostomy</b> أفضل:</p>\n<ul>\n<li>العيان <b>already intubated for 4 days</b>، وعمرك ما تعمل tracheostomy قبل 4 أيام.</li>\n<li>الحالة <b>unlikely to be resolved within 14 days</b>، زي <b>severe disturbed consciousness level</b> أو <b>severe respiratory failure</b> اللي الـ <b>weaning</b> فيها مش ممكن أو فشل كذا مرة.</li>\n<li>فيه <b>high chance for survival</b>: ماتعملش <b>early tracheostomy</b> في عيان متوقع يموت في أسبوع أو اتنين، زي <b>late metastatic cancer</b> أو <b>profound CNS failure</b> أو <b>severe uncontrolled sepsis</b>.</li>\n</ul>\n<h4 class=\"sh\">حاجات عملية قبل الـ tracheostomy</h4>\n<ul>\n<li>تتعمل والعيان <b>clinically stable</b>: مش على جرعات <b>vasopressors</b> عالية، ومش على <b>ventilatory parameters</b> عالية، ومن غير <b>severe coagulopathy</b>.</li>\n<li><b>Percutaneous dilatational tracheostomy</b> بتفضّل على الـ <b>surgical</b> بشرط <b>low bleeding risk</b>، و<b>expert operator</b>، و<b>favorable anatomy</b>: مش <b>morbid obese</b>، ولا <b>previous tracheostomy</b>، ولا <b>neck radiation</b> أو <b>surgery</b>، ولا <b>cervical trauma</b>، ولا <b>goiter</b>.</li>\n<li>التخطيط وأخذ الـ <b>consent</b> يبدأوا يوم أو اتنين قبل ميعاد العملية، ومعاهم اعتبارات <b>financial</b> و<b>communication</b>.</li>\n</ul>\n<h4 class=\"sh\">الرعاية بعد الـ tracheostomy</h4>\n<p>في الساعات الأولى:</p>\n<ul>\n<li>اتأكد من الوضع: <b>distal end</b> الأنبوبة يكون 4–6 سم فوق الـ <b>carina</b>، واتجنب الربط الواسع أو الضيق، والحركة تكون محدودة بصبع واحد.</li>\n<li>راجع <b>airway pressures</b>، وخلي <b>cuff pressure</b> من 25 لـ 35 <b>cmH2O</b>.</li>\n<li><b>Full equipment</b> للـ <b>urgent oral intubation</b> يكون موجود دايمًا.</li>\n<li>في أول كام ساعة الـ <b>frequent regular suction</b> ضروري، لأن في العادة فيه <b>minor bleeding</b> عند الـ <b>stoma</b> وجو الـ <b>trachea</b>، وده بيسد الأنبوبة بسهولة.</li>\n</ul>\n<p>من يوم 0 لـ 4:</p>\n<ul>\n<li>راقب <b>hemorrhage</b> و<b>infection</b>.</li>\n<li>راقب <b>surgical emphysema</b>، وهي مضاعفة خطيرة، والـ <b>pneumothorax</b>؛ ولو مشكوك فيه: <b>auscultation</b> و<b>X-ray</b>.</li>\n<li><b>Regular suction</b> و<b>dressing</b> و<b>humidification</b>.</li>\n<li><b>Head elevation</b> وخليها في <b>median position</b>.</li>\n<li>ماتشيلش الأنبوبة لأي سبب في أول 4 أيام، عشان تتجنب الـ <b>false track</b>. ولو في ضرورة ملحة للشيل في الفترة دي، ماتحاولش تركبها تاني غير بحضور <b>ENT surgeon</b>.</li>\n<li><b>N.B.</b>: ممكن تستخدم <b>suction catheter</b>، بعد قطع الوصلة الكاوتش، كـ <b>guide</b> للأنبوبة وقت الشيل وإعادة التركيب عشان تتجنب <b>false track</b>، بس الطريقة دي مش بتضمن <b>safe reinsertion</b>، خصوصاً في المراحل الأولى.</li>\n</ul>\n<p>بعد يوم 4:</p>\n<ul>\n<li>غيّر الـ <b>fixation</b> كل يوم أو لو اتوسخت.</li>\n<li>فرّغ الـ <b>cuff</b> بانتظام وقت ما العيان بيتنفس لوحده.</li>\n</ul>\n<h4 class=\"sh\">لو العيان اللي عنده tracheostomy تعب تنفسيًا</h4>\n<ol>\n<li>حاول تمرر <b>suction catheter</b>. لو عدّى بسهولة، دوّر على سبب تاني للتعب بس خد في اعتبارك <b>partial obstruction</b>. ولو الـ <b>catheter</b> مش عادي، انتقل للخطوة اللي بعدها.</li>\n<li>فرّغ الـ <b>cuff</b> و<b>look, listen and feel</b> عند البق والـ <b>tracheostomy opening</b>؛ لو العيان اتحسن، يبقى فيه <b>partial obstruction</b>.</li>\n<li>شيل الأنبوبة و<b>look, listen and feel</b>، وادي <b>oxygen</b> عند البق وعند الـ <b>stoma</b>. لو العيان ماحصلش تحسن والأنبوبة سليمة، غطي الـ <b>stoma</b> واعمل <b>standard oral airway maneuvers</b>: <b>bag and mask</b> — <b>orotracheal intubation</b> — <b>supraglottic devices</b>.</li>\n</ol>\n<p><b>N.B.</b>: لو التعب حصل والعيان موصول بالـ <b>ventilator</b> والـ <b>asynchrony</b> هي السبب المتوقع، زيادة الـ <b>sedation</b> ممكن تحسّن الحالة.</p>\n<h4 class=\"sh\">شيل الـ tracheostomy (decannulation)</h4>\n<p>قبل ما تشيل الـ <b>tracheostomy</b>، لازم العيان يكون:</p>\n<ul>\n<li><b>Weaned</b> من الـ <b>ventilator</b> لمدة 24–48 ساعة متصلة.</li>\n<li><b>Able to cough and swallow</b>.</li>\n<li><b>Not needing frequent suction</b>.</li>\n</ul>\n<p><b>N.B.</b>: رغم إن النقطة دي مش عملية في كل المستشفيات، الـ <b>guidelines</b> بتقترح <b>nasal endoscopy</b> لفحص مكان الـ <b>cuff</b> بحثًا عن <b>secretions</b> وبواقي أكل قبل الـ <b>decannulation</b>.</p>",
     "questions": [
      {
       "q": "عيان عنده 62 سنة، بعد نزيف مخي بقى GCS 7 ولسه مش متنبب. أنهي بند من دواعي التنبيب في الشابتر بيوصف الحالة دي؟",
       "opts": [
        "A. Inability to maintain airway patency بسبب reduced consciousness.",
        "B. Inability to protect the airway بسبب severe facial trauma.",
        "C. Hypoxemic respiratory failure.",
        "D. Advanced hemodynamic instability."
       ],
       "ans": "A",
       "why": "الشابتر بيحط reduced consciousness بـ GCS أقل من 8 تحت بند inability to maintain airway patency، لأن فيه خطر soft tissue collapse.",
       "others": [
        "B — الـ facial trauma بند تاني، وهو inability to protect the airway، ومالوش وجود في الحالة دي.",
        "C — مفيش هنا كلام عن hypoxia ولا PaO2 ولا SpO2، والـ hypoxemic failure ليه معايير رقمية واضحة.",
        "D — البند ده عن جرعات vasopressors عالية، والحالة مش بتتكلم عن hemodynamic instability."
       ]
      },
      {
       "q": "عيان septic وضغطه على الحد ومحتاج تنبيب. أنهي مجموعة تصرفات تتفق مع مبادئ إدارة الـ physiologically difficult airway في الشابتر؟",
       "opts": [
        "A. تبدأ الـ induction فورًا وتظبط الـ vasopressors بعد التنبيب.",
        "B. Preoxygenation من 3 لـ 5 دقايق، وapneic oxygenation بـ nasal cannula على 15 لتر، وتظبط الـ vasopressors أو fluid bolus قبل الـ induction، وتختار دواء أقل تأثير على الـ hemodynamics زي ketamine أو etomidate.",
        "C. تدي propofol بجرعة كبيرة عشان تضمن إن العيان مش هيقاوم.",
        "D. تستنى الضغط يرتفع لوحده قبل التنبيب."
       ],
       "ans": "B",
       "why": "الشابتر بيجمع الأربعة مع بعض: preoxygenation، وapneic oxygenation، وhemodynamic optimization قبل الـ induction، وgentle induction بأدوية أقل تأثير على الـ hemodynamics.",
       "others": [
        "A — الشابتر بيقول ابدأ أو ظبط الـ vasopressors قبل الـ induction، مش بعده.",
        "C — المطلوب أقل تأثير على الـ hemodynamics، والـ propofol بجرعة كبيرة بيهبط الضغط.",
        "D — الـ hemodynamic instability نفسها من أسباب الـ physiologically difficult airway، والانتظار من غير تدخل بيسيب العيان في نفس الخطر."
       ]
      },
      {
       "q": "عيان متنبب من 6 أيام، الـ weaning فشل مرتين، وحالته المتوقعة إنها ماتتحلش في أسبوعين. أنهي قرار يتفق مع الشابتر؟",
       "opts": [
        "A. نستنى لليوم 14 قبل أي tracheostomy.",
        "B. نعمل early tracheostomy، لأن من معاييرها إن العيان متنبب 4 أيام والحالة مش متوقعة تتحل في 14 يوم، وفيه chance للنجاة.",
        "C. نعمل tracheostomy النهاردة حتى لو العيان على جرعات vasopressors عالية.",
        "D. نأجل لأن الـ weaning فشل مرتين بس."
       ],
       "ans": "B",
       "why": "القاعدة في الشابتر 14 يوم، بس الـ early tracheostomy بتتعمل لو العيان متنبب 4 أيام، والحالة مش متوقعة تتحل في 14 يوم، وفيه chance للنجاة، والحالة دي فيها التلاتة.",
       "others": [
        "A — الـ 14 يوم هي القاعدة العامة، والـ early tracheostomy ليها معايير بتسبقها.",
        "C — الشابتر بيشترط clinically stable، مش جرعات vasopressors عالية.",
        "D — تكرار فشل الـ weaning من أسباب الـ early tracheostomy، مش سبب تأجيل."
       ]
      },
      {
       "q": "عيان عنده tracheostomy بدأ يتعب تنفسيًا. أنهي أول خطوة في الشابتر؟",
       "opts": [
        "A. تشيل الأنبوبة على طول وتنبه بالـ bag and mask.",
        "B. تمرر suction catheter، ولو عدّى بسهولة تدور على سبب تاني مع وضع partial obstruction في الحسبان.",
        "C. تزود الـ sedation فورًا.",
        "D. تغيّر الـ fixation وتستنى."
       ],
       "ans": "B",
       "why": "الشابتر بيبدأ بالـ suction catheter: لو عدّى بسهولة تدور على سبب تاني، ولو مش عادي تنتقل لتفريغ الـ cuff وبعدها شيل الأنبوبة.",
       "others": [
        "A — شيل الأنبوبة هو الخطوة التالتة، بعد الـ suction وتفريغ الـ cuff.",
        "C — زيادة الـ sedation بند خاص بالـ asynchrony مع الـ ventilator، مش أول خطوة في التعب التنفسي عمومًا.",
        "D — تغيير الـ fixation من رعاية ما بعد اليوم الرابع، ومالوش علاقة بالـ distress الحاد."
       ]
      }
     ],
     "audio": {
      "src": "audio/fa-ch2.mp3",
      "dur": "15:53",
      "title": "2. Airway Management",
      "desc": "الشابتر كامل بالصوت"
     }
    },
    {
     "id": "ch3",
     "n": 3,
     "en": "Respiratory failure: physiology and initial management",
     "ar": "الفشل التنفسي: الفسيولوجيا والعلاج الأولي",
     "html": "<h4 class=\"sh\">إزاي تتعامل مع الـ acute respiratory failure</h4>\n<p>التعامل العملي مع الـ <b>acute respiratory failure</b> بيمشي على تلات خطوات أساسية:</p>\n<ol>\n<li><b>Rapid stabilization</b> للحالات اللي بتهدد الحياة فورًا: <b>airway obstruction</b>، أو <b>acute hypoventilation</b>، أو <b>obstructive shock</b>.</li>\n<li>تحديد <b>the cause</b>، يعني السبب، عن طريق الـ <b>etiological classification</b>.</li>\n<li>فهم الـ <b>pathophysiology</b>، يعني الميكانيزم اللي بيعمل الفشل.</li>\n</ol>\n<p>والخطوتين التانية والتالتة بيمشوا <b>in parallel</b>، يعني مع بعض. تحديد الـ <b>etiology</b>، زي <b>infection</b> أو <b>congestion</b> أو <b>pneumothorax</b>، بيوصلك للـ <b>causative management</b>، يعني علاج السبب. وفهم الـ <b>pathophysiology</b>، زي <b>shunt</b> أو <b>dead space</b> أو <b>hypoventilation</b>، بيوجّه اختيار طريقة الـ <b>respiratory support</b>: <b>simple oxygen therapy</b> أو <b>non-invasive ventilation</b> أو <b>invasive ventilation</b>.</p>\n<h4 class=\"sh\">ليه فهم الـ pathophysiology مهم</h4>\n<p>خد مثالين لعيانين عندهم <b>acute postoperative hypoxemia</b>. العيان <b>A</b> عنده نقص أكسجين بسبب <b>residual effect</b> من <b>narcotic</b> أو <b>neuromuscular blocking drugs</b>، يعني مخدر أو مرخي لسه بيأثر. والعيان <b>B</b> عنده نقص أكسجين بسبب <b>parenchymal lung injury</b> من <b>massive transfusion</b>.</p>\n<p>السؤال: هل إضافة أكسجين بقناع بسيط أو <b>venturi mask</b> تنفع كأول خطة في الاتنين؟ الإجابة: لا. لأن سبب الـ <b>hypoxia</b> في العيان <b>A</b> هو <b>hypoventilation</b>، يعني تهوية ناقصة، وفي العيان <b>B</b> هو <b>parenchymal lung pathology</b> بتأثر على <b>gas diffusion</b>. فإضافة الأكسجين خطوة مفيدة كبداية في العيان <b>B</b>، لكنها <b>useless</b> في العيان <b>A</b>، واللي محتاج <b>positive pressure ventilation</b> لحد ما سبب الـ <b>hypoventilation</b> يتشخص ويتعالج.</p>\n<h4 class=\"sh\">التقسيم حسب السبب (etiological classification)</h4>\n<ol>\n<li><b>Neuromuscular pathology</b> اللي بتعمل <b>hypoventilation</b>: <b>central depression</b> لمركز التنفس زي الأدوية، أو <b>neurologic disorders</b> زي <b>spinal cord injury</b> و<b>peripheral nerve disorders</b>، أو <b>neuromuscular disorders</b> زي <b>myasthenia gravis</b> و<b>overdose of muscle relaxants</b>.</li>\n<li><b>Upper airway pathology</b> والـ <b>obstruction</b>.</li>\n<li><b>Lower airway pathology</b>، يعني مشاكل الـ <b>bronchial tree</b>.</li>\n<li><b>Pleural pathology</b> زي <b>pleural effusion</b> و<b>pneumothorax</b>.</li>\n<li><b>Parenchymal lung disease</b> زي <b>congestion</b> و<b>infection</b>.</li>\n<li><b>Vascular occlusion</b> زي <b>venous thromboembolism</b>.</li>\n</ol>\n<h4 class=\"sh\">التقسيم حسب الميكانيزم (pathophysiological classification)</h4>\n<ol>\n<li><b>Alveolar hypoventilation</b>، وبتشمل كل مشاكل <b>extrapulmonary</b> والـ <b>upper airway</b>.</li>\n<li><b>Obstructive lung disease</b>، وبتشمل أمراض الـ <b>lower airway</b>.</li>\n<li><b>Restrictive lung disease</b>، وبتشمل معظم أمراض الـ <b>pleural</b> والـ <b>lung parenchymal</b>.</li>\n<li><b>Dead space</b>، زي الـ <b>venous thromboembolism</b>.</li>\n</ol>\n<p>وبشكل عام الـ <b>acute respiratory failure</b> إما <b>alveolar hypoventilation</b>، سواء سببها <b>central</b> أو <b>peripheral</b>، وإما <b>disorders of gas diffusion</b> بسبب <b>shunt</b> أو <b>dead space</b>. وعلى كده بنقسمها نوعين أساسيين.</p>\n<h4 class=\"sh\">النوع الأول والنوع التاني</h4>\n<p><b>Type I respiratory failure</b>: بيشمل <b>disorders of gas diffusion</b>، يعني <b>restrictive lung disease</b> اللي بتعمل <b>shunt</b>، وبيتميز بـ <b>hypoxia</b>.</p>\n<p><b>Type II respiratory failure</b>: بيشمل <b>advanced obstructive disorders</b> و<b>massive dead space</b> و<b>alveolar hypoventilation</b>، وبيتميز بـ <b>hypoxia</b> و<b>hypercarbia</b> مع بعض.</p>\n<p>وهنا <b>keynote</b> مهم: مشاكل <b>gas diffusion</b> زي الـ <b>shunt</b> بتعمل <b>hypoxia without hypercarbia</b>، لأن <b>CO2</b> قدرته على الانتشار <b>20 times</b> أكتر من <b>O2</b>. وعشان كده مشاكل الانتشار عادةً بتبقى معاها <b>hypocarbia</b> بسبب زيادة <b>respiratory rate</b>.</p>\n<p>وبالمقابل: أي وقت تلاقي <b>increased CO2</b> مع <b>respiratory acidosis</b>، فكر في <b>alveolar hypoventilation</b> أو <b>advanced obstructive airway disorder</b>، وأمراض الـ <b>parenchymal lung</b> بتبقى <b>unlikely</b>، زي <b>congestion</b> و<b>ARDS</b> و<b>consolidation</b> والمشاكل <b>pleural</b>.</p>\n<h4 class=\"sh\">إزاي الـ pathophysiology بيغيّر خطة العلاج</h4>\n<p><b>Type I failure</b>، يعني مشكلة <b>gas diffusion</b> بتعمل <b>hypoxia</b>، بتدعمها في الأول بزيادة نسبة الأكسجين: <b>simple mask</b>، بعدها <b>higher flow masks</b>، بعدها <b>high-flow nasal cannula</b>. ولو الأكسجين البسيط ماثبّتش العيان، تنتقل لـ <b>positive pressure ventilation</b>، <b>non-invasive</b> في الأول وبعدها <b>invasive</b>.</p>\n<p><b>Type II failure</b>، يعني <b>alveolar hypoventilation</b> والمراحل المتقدمة من <b>obstructive lung disorders</b>، <b>does not benefit</b> من زيادة نسبة الأكسجين، والعلاج الفعّال فيها <b>positive pressure ventilation</b>، سواء <b>invasive</b> أو <b>non-invasive</b>. والـ <b>advanced obstructive lung disease</b> مع <b>respiratory acidosis</b> تبدأ فيها بـ <b>non-invasive ventilation</b>، ومفيش مكان لـ <b>simple oxygen therapy</b>. أما <b>alveolar hypoventilation</b>، سواء <b>central</b> أو <b>peripheral respiratory depression</b>، فبتاخد <b>invasive ventilation</b> من الأول.</p>\n<h4 class=\"sh\">الخطوط الأساسية للعلاج الأولي</h4>\n<ol>\n<li><b>Detect and control</b> بسرعة للحالات <b>rapidly lethal</b>.</li>\n<li>توفير طريقة <b>support</b> تضمن <b>adequate gas exchange</b>.</li>\n<li>تشخيص السبب وبدء علاجه.</li>\n</ol>\n<p>والـ <b>rapidly lethal pathologies</b> هي: <b>upper airway obstruction</b>، و<b>acute hypoventilation</b>، و<b>obstructive shock</b>، واللي معناه <b>tension pneumothorax</b> و<b>massive venous thromboembolism</b>.</p>\n<p>أما طرق الدعم فبتترتب كده: <b>simple oxygen supplementation</b> عن طريق الفم أو الأنف، بعدها <b>high flow masks</b> زي <b>venturi masks</b>، بعدها <b>high-flow nasal cannula</b>، بعدها <b>noninvasive positive pressure ventilation</b> عن طريق <b>CPAP mask</b>، بعدها <b>invasive positive pressure ventilation</b> عن طريق <b>tracheal tube</b>، وأخيرًا <b>extracorporeal membrane oxygenation</b> يعني <b>ECMO</b>.</p>\n<p>وأدوات تشخيص السبب: <b>clinical examination</b>، يعني <b>history</b> و<b>auscultation</b> و<b>pattern of breathing</b> وفحص <b>lower limbs</b>، و<b>arterial blood gases</b>، والـ <b>imaging</b>: <b>chest X-ray</b> و<b>CT</b> و<b>ultrasound</b>، وأخيرًا <b>ventilator mechanics</b> في العيان المتنبب، يعني <b>lung compliance</b> و<b>airway resistance</b>.</p>\n<h4 class=\"sh\">الخطوات بالترتيب في التشخيص</h4>\n<ol>\n<li><b>Detect and manage rapidly lethal emergencies</b>، وفيها تلات حاجات: <b>a</b>) اتأكد إن الـ <b>upper airway</b> مفتوح و<b>patent</b>، ودي أول حاجة في أي عيان بيهبط. <b>b</b>) استبعد الـ <b>hypoventilation</b>، وهي بتحصل في <b>central respiratory depression</b> و<b>spinal cord injuries</b> و<b>neuromuscular disorders</b>، ومصدر قلق خاص في الـ <b>postoperative</b> بسبب عدم اكتمال الإفاقة وتأثير أدوية التخدير. <b>c</b>) استبعد الـ <b>obstructive shock</b>، يعني <b>acute severe hypoxia</b> مع <b>hypotension</b>، وساعتها فكر في احتمالين بس: <b>massive pulmonary embolism</b> و<b>tension pneumothorax</b>، وتفويتهم معناه خسارة العيان. الـ <b>pulmonary embolism</b> مش بيتشخص بدقة غير بـ <b>CT pulmonary angiography</b>، لكن الـ <b>fatal pulmonary embolism</b> ممكن يتلقط بـ <b>bedside echocardiography</b>. والـ <b>tension pneumothorax</b> ليها سيناريو خاص، لأنها بتحصل في العيان المتنبب، خصوصاً عيان الـ <b>ARDS</b> اللي ضغوط الشهيق عنده بتتجاوز الـ <b>protective lung strategy</b>.</li>\n<li><b>Search for lower airway pathology</b>، وعلامتها <b>wheezy</b> أو <b>silent chest</b>. وبتتلقط بالـ <b>auscultation</b> و/أو بـ <b>pattern of respiratory effort</b>، يعني مجهود الزفير واستخدام <b>accessory expiratory muscles</b> زي عضلات البطن. ونقطة مهمة: الـ <b>severe bronchospasm</b> ممكن تظهر بـ <b>SILENT chest</b>، وده بيلخبط التشخيص، والتشخيص ساعتها بيعتمد على <b>accessory expiratory effort</b> و<b>increased CO2</b>.</li>\n<li><b>Search for pleural and lung parenchymal pathologies</b>، وهنا الـ <b>lung imaging</b> أساسي. واختيار أداة التصوير بيعتمد على استقرار العيان وعلى الإمكانيات في الوحدة: <b>equipment</b> و<b>physician skills</b>. العيان المستقر ياخد <b>CT</b>، وغير المستقر <b>bedside X-ray</b> أو <b>lung ultrasound</b>.</li>\n<li>لو كل ده سلبي، <b>evaluate the possibility of venous thromboembolism</b>. والمشكلة الأساسية إن تشخيصها الدقيق محتاج <b>CT pulmonary angiography</b> أو <b>V/Q scan</b>. وكل أنظمة الـ <b>clinical scoring</b> للـ <b>pulmonary embolism</b> كويسة كـ <b>negative</b> ومش كويسة كـ <b>positive</b>، يعني بتستخدم لاستبعاد العيان مش لتأكيد التشخيص. والبحث عن <b>pulmonary embolism</b> ضروري لما التصوير الأولي يوريك مفيش مشكلة <b>parenchymal</b> ولا <b>pleural</b>.</li>\n<li>لو كل الخطوات دي فشلت، حتى مع <b>CT pulmonary angiography</b>، فآخر سبب محتمل هو <b>localized obstructive pathology</b> في الـ <b>bronchial tree</b>، زي <b>mucus plug</b>، والـ <b>bronchoscopy</b> بتساعد في تشخيصها.</li>\n</ol>\n<h4 class=\"sh\">التشخيص بالـ ultrasound</h4>\n<p>الـ <b>ultrasound-based approach</b> بيمشي بنفس الترتيب: <b>evaluate for congestion</b>، ولو لقيت <b>effusion</b> أو <b>B lines</b> فالنتيجة <b>interstitial syndrome</b>، يعني <b>congestion</b> أو <b>ARDS</b>. بعدها <b>evaluate for consolidation</b>، ولو لقيت <b>hepatization</b> فالـ <b>consolidation</b> متأكد. بعدها <b>evaluate for pneumothorax</b>: لو في <b>B lines</b> فالـ <b>pneumothorax</b> مستبعدة، ولو في <b>real images</b> زي <b>effusion</b> أو <b>consolidation</b> فمستبعدة <b>100%</b>، ولو في <b>clear pleural sliding</b> يبقى مش pneumothorax، ولو مفيش sliding تسأل على <b>lung point</b>: لو موجود فالـ <b>pneumothorax</b> مؤكدة <b>100%</b>، ولو مش موجود تطلب <b>CT</b> أو <b>X-ray</b>. وأخيرًا لو مفيش أي <b>abnormality</b>، فكر في <b>pulmonary embolism</b> أو <b>obstructive airway disorders</b>.</p>\n<p>وملاحظتين: الـ <b>mixed pathologies</b> بتتجمع مع بعض بشكل شائع، والـ <b>deep parenchymal lesions</b> زي الـ <b>consolidation</b> ممكن ماتبانش بالـ <b>ultrasound</b>.</p>\n<p>وفي <b>basic rules</b> للتشخيص: أمراض الـ <b>parenchymal</b> والـ <b>pleural</b> عمرها ما تتشخص من غير <b>imaging</b>. والتقييم المثالي للـ <b>acute respiratory failure</b> لازم يشمل تصوير، ويفضل <b>CT chest</b> مع <b>ultrasound</b>، أو <b>X-ray</b> كبديل. والـ <b>normal non-contrast imaging</b> في عيان عنده <b>acute respiratory failure</b> معناها إن السبب إما <b>vascular pathology</b> زي <b>thromboembolism</b>، أو <b>acute airway pathology</b>.</p>\n<h4 class=\"sh\">خلاصة الدعم التنفسي</h4>\n<p>الـ <b>summarized supportive management</b> بيسأل تلات أسئلة بالترتيب. السؤال الأول: إيه هي المشكلة الحالية؟ لو المشكلة <b>increased work of breathing</b>، العلامات <b>tachypnea</b> واستخدام <b>accessory muscles</b>. ولو المشكلة <b>failure of gas exchange</b>، يا إما <b>impaired oxygenation</b> يا إما <b>impaired ventilation</b> من الـ <b>lower airway</b>، وبتفرق بينهم بالـ <b>respiratory acidosis</b>: مفيش acidosis مع مشاكل الأكسجين، وفيه acidosis مع مشاكل التهوية. ولو المشكلة <b>hypoventilation</b>، فسببها <b>neuromuscular</b> أو <b>upper airway pathology</b>.</p>\n<p>السؤال التاني: إيه هو الدعم الأولي؟ بتصعّد الأكسجين مستهدفًا <b>SpO2</b> أكتر من 90% و<b>RR</b> أقل من 30 في الدقيقة، وده بالترتيب: <b>simple mask</b>، بعدها <b>high-flow O2 mask</b>، بعدها <b>non-rebreathing mask</b>، بعدها <b>high flow nasal cannula</b>، بعدها <b>NIPPV</b> مستهدفة <b>SpO2</b> أكتر من 90% و<b>pH</b> طبيعي، بعدها <b>invasive mechanical ventilation</b> وأخيرًا <b>ECMO</b>. أما الـ <b>hypoventilation</b> فتروح على طول لـ <b>invasive mechanical ventilation</b>.</p>\n<p>والسؤال التالت: إزاي تصعّد الدعم؟ والخلاصة تلات سيناريوهات. السيناريو الأول <b>hypoventilation</b>، سواء <b>central respiratory depression</b> أو <b>upper airway obstruction</b>، والعلاج <b>invasive ventilation</b> من الأول لأنها <b>emergency</b>. السيناريو التاني <b>hypoxia</b> و/أو <b>increased work of breathing</b> من غير <b>respiratory acidosis</b>، وهنا تصعّد دعم الأكسجين من <b>simple O2 supplementation</b> لحد <b>ECMO</b>. والسيناريو التالت <b>respiratory acidosis</b>، وهنا تبدأ بـ <b>noninvasive ventilation</b> وبعدها تصعّد، ومفيش مكان لـ <b>simple oxygen delivery</b> ولا <b>high-flow nasal cannula</b>.</p>",
     "questions": [
      {
       "q": "عيان بعد عملية كبيرة عنده hypoxemia، والسبب في الأغلب residual effect من المخدر والمرخي. إيه التصرف الصح حسب الشابتر؟",
       "opts": [
        "A. تكفي أكسجين بقناع بسيط وتستنى.",
        "B. Positive pressure ventilation، لأن السبب hypoventilation والأكسجين لوحده useless هنا.",
        "C. تبدأ high-flow nasal cannula وتقفل الموضوع.",
        "D. تستنى نتيجة الـ CT الأول."
       ],
       "ans": "B",
       "why": "الشابتر بيقول إن سبب الـ hypoxia في الحالة دي هو hypoventilation، وإضافة الأكسجين useless فيها، واللي محتاج positive pressure ventilation لحد ما السبب يتشخص ويتعالج.",
       "others": [
        "A — القناع البسيط مفيد في مشاكل الـ diffusion، مش في الـ hypoventilation.",
        "C — الـ high-flow nasal cannula بند في تصعيد الأكسجين لمشاكل الـ diffusion، مش علاج الـ hypoventilation.",
        "D — الانتظار من غير دعم بيسيب العيان في hypoxia، والدعم مش متوقف على التصوير."
       ]
      },
      {
       "q": "عيان عنده respiratory acidosis وPaCO2 عالي، والـ imaging مافيهوش أي مشكلة parenchymal ولا pleural. أنهي استنتاج يتفق مع الـ keynote في الشابتر؟",
       "opts": [
        "A. المشكلة في الأغلب parenchymal lung disease زي ARDS أو consolidation.",
        "B. فكر في alveolar hypoventilation أو advanced obstructive airway disorder، لأن أمراض الـ parenchymal بتبقى unlikely مع ارتفاع الـ CO2.",
        "C. ده shunt نموذجي، والـ shunt بيعمل hypercarbia دايمًا.",
        "D. مفيش داعي تدور على سبب، ابدأ أكسجين بقناع بسيط."
       ],
       "ans": "B",
       "why": "الـ keynote بيقول: أي وقت تلاقي increased CO2 مع respiratory acidosis، اشك في alveolar hypoventilation أو advanced obstructive airway disorder، وأمراض الـ parenchymal تبقى unlikely.",
       "others": [
        "A — الشابتر بيستبعد أمراض الـ parenchymal في الوجود مع respiratory acidosis.",
        "C — الـ shunt بيعمل hypoxia بدون hypercarbia، لأن CO2 بينتشر 20 مرة أكتر من O2.",
        "D — respiratory acidosis مفيش مكان فيها لـ simple oxygen، والبداية noninvasive ventilation."
       ]
      },
      {
       "q": "عيان على الـ ventilator وعنده ARDS، وبقى فجأة عنده hypoxia شديدة وهبوط في الضغط. أنهي احتمال لازم تفكره فيه فورًا حسب الشابتر؟",
       "opts": [
        "A. Tension pneumothorax، لأنها بتحصل في العيان المتنبب خصوصاً مع ARDS اللي ضغوط الشهيق عنده بتتجاوز الـ protective lung strategy.",
        "B. Bronchospasm، وده بيبان دايمًا بـ wheezy chest مش silent.",
        "C. Mucus plug، وده أول حاجة تتشخص بالـ bronchoscopy.",
        "D. Pulmonary embolism مستبعدة لأن العيان على ventilator."
       ],
       "ans": "A",
       "why": "الشابتر بيحط tension pneumothorax وmassive pulmonary embolism كأسباب obstructive shock، وبيقول إن الـ tension pneumothorax ليها سيناريو خاص في العيان المتنبب، خصوصاً ARDS مع تجاوز الـ protective lung strategy.",
       "others": [
        "B — الشابتر بيقول إن الـ severe bronchospasm ممكن تظهر بـ silent chest، فالقاعدة دي مش مطلقة.",
        "C — الـ mucus plug آخر احتمال في الترتيب، بعد التصوير واستبعاد الـ PE.",
        "D — الـ PE من الاحتمالات المطروحة، والـ bedside echocardiography ممكن تلقط الـ fatal PE."
       ]
      },
      {
       "q": "عيان عنده respiratory acidosis بسبب advanced obstructive lung disease. إيه أول خطوة في الدعم حسب الشابتر؟",
       "opts": [
        "A. أكسجين بقناع بسيط.",
        "B. Non-invasive ventilation كخطوة أولى، ومفيش مكان لـ simple oxygen therapy.",
        "C. High-flow nasal cannula.",
        "D. ECMO على طول."
       ],
       "ans": "B",
       "why": "الشابتر بيقول إن الـ advanced obstructive lung disease مع respiratory acidosis تبدأ بـ non-invasive ventilation، وإنه مفيش مكان لـ simple oxygen therapy.",
       "others": [
        "A — الشابتر بينفي الـ simple oxygen في الـ respiratory acidosis.",
        "C — الـ high-flow nasal cannula كمان مستبعدة في السيناريو ده.",
        "D — الـ ECMO آخر درجة في التصعيد، بعد الـ invasive ventilation."
       ]
      }
     ],
     "audio": {
      "src": "audio/fa-ch3.mp3",
      "dur": "19:50",
      "title": "3. Respiratory failure: physiology and initial management",
      "desc": "الشابتر كامل بالصوت"
     }
    },
    {
     "id": "ch4",
     "n": 4,
     "en": "Management of critical respiratory emergencies",
     "ar": "إدارة الطوارئ التنفسية الحرجة",
     "html": "<h4 class=\"sh\">Acute severe asthma (status asthmaticus)</h4>\n<p><b>Step 1: immediate assessment</b>. قيّم شدة الحالة وعلامات الـ <b>impending respiratory failure</b>، يعني الفشل التنفسي اللي جاي: <b>severe dyspnea</b> أو عدم القدرة على الكلام، و<b>RR</b> أكتر من 30 في الدقيقة، واستخدام <b>accessory muscles</b>، و<b>silent chest</b> يعني صدر ساكت، و<b>SpO2</b> أقل من 90%، و<b>rising PaCO2</b> اللي بيعمل <b>respiratory acidosis</b>، وتغير في <b>mental status</b>.</p>\n<p><b>Step 2: initial medical therapy</b>. الأكسجين مستهدف <b>SpO2</b> من 94 لـ 98%. والـ <b>bronchodilators</b>: <b>nebulized short-acting β2 agonists</b>، بالـ <b>nebulizer</b> 2.5 لـ 5 مجم كل 20 دقيقة، أو <b>continuous nebulizer</b> 5 لـ 10 مجم في الساعة في الحالات الـ <b>refractory</b>، أو <b>metered-dose inhaler (MDI)</b> من 4 لـ 10 بخات في الساعة. و<b>ipratropium bromide</b> ممكن يتضاف في الهجمات الشديدة 0.5 مجم كل 20 دقيقة. والـ <b>systemic corticosteroids</b>: <b>IV methylprednisolone</b> أو <b>oral prednisone</b>.</p>\n<p><b>Step 3: adjunctive therapies</b> لو الاستجابة للعلاج الأولي مش كافية: <b>IV magnesium sulfate</b> 2 جم، و<b>ketamine</b> للـ <b>sedation</b> والـ <b>bronchodilation</b>، و<b>epinephrine</b> لو في شك في <b>anaphylaxis</b>.</p>\n<p><b>Step 4: escalation of respiratory support</b>. الـ <b>non-invasive ventilation</b> عادةً <b>not effective</b> في الربو، وممكن تتجرب بحذر في العيان المتعاون. ودواعي التنبيب: <b>refractory hypoxemia</b> أو <b>respiratory acidosis</b>، و<b>respiratory exhaustion</b>، وتغير الـ <b>mental status</b>، و<b>hemodynamic instability</b>.</p>\n<p><b>Step 5: mechanical ventilation strategy</b>. الهدف الأساسي منع الـ <b>dynamic hyperinflation</b>، يعني فرط الانتفاخ الديناميكي. والإعدادات: <b>tidal volume</b> من 6 لـ 8 مل/كجم، و<b>low respiratory rate</b>، و<b>long expiratory time</b> بنسبة <b>I:E</b> لحد 1:4، و<b>minimal external PEEP</b>، وقبول <b>permissive hypercapnia</b> بشرط إن الـ <b>pH</b> 7.20 أو أكتر. وممكن تحتاج <b>deep sedation</b> وأحيانًا <b>neuromuscular blockade</b>.</p>\n<p><b>Step 6: rescue therapies</b> للحالات الـ <b>refractory</b>: <b>continuous ketamine infusion</b>، و<b>extracorporeal membrane oxygenation (ECMO)</b>.</p>\n<h4 class=\"sh\">Acute exacerbation of COPD (AECOPD)</h4>\n<p><b>Step 1: initial assessment</b>. العلامات اللي بتقول إن التدهور شديد: <b>marked dyspnea</b>، وزيادة <b>work of breathing</b>، و<b>hypoxemia</b>، و<b>hypercapnia</b> مع <b>respiratory acidosis</b>، وتغير في <b>mental status</b>.</p>\n<p><b>Step 2: initial medical therapy</b>. الأكسجين <b>controlled</b> مستهدف <b>SpO2</b> من 88 لـ 92%، والـ <b>higher SpO2</b> لازم تتجنب. والـ <b>bronchodilators</b>: <b>short-acting β2 agonists</b> زي <b>salbutamol</b>، بالـ <b>nebulizer</b> 2.5 مجم كل 20 دقيقة لتلات جرعات وبعدها 2.5 مجم كل 4 ساعات، أو <b>MDI</b> من 2 لـ 4 بخات كل 20 دقيقة وبعدها كل 4 ساعات. و<b>short-acting anticholinergics</b> زي <b>ipratropium</b> 0.5 مجم كل 4 لـ 6 ساعات. والـ <b>systemic corticosteroids</b>: <b>prednisone</b> 40 مجم يوميًا لمدة 5 أيام.</p>\n<p><b>Step 3: antibiotics</b>. دواعيه: زيادة <b>sputum purulence</b> مع <b>dyspnea</b>، أو زيادة حجم البلغم، أو لو العيان احتاج <b>mechanical ventilation</b>. والميكروبات الشائعة: <b>Haemophilus influenzae</b>، و<b>Streptococcus pneumoniae</b>، و<b>Moraxella catarrhalis</b>.</p>\n<p><b>Step 4: non-invasive ventilation</b>، وهي <b>first-line support</b>. دواعيها: <b>respiratory acidosis</b> بـ <b>pH</b> 7.35 أو أقل مع <b>PaCO2</b> أكتر من 45، أو <b>severe dyspnea</b> مع زيادة <b>work of breathing</b>. وموانعها: عدم القدرة على حماية الـ <b>airway</b>، أو <b>severe agitation</b>، أو <b>hemodynamic instability</b>.</p>\n<p><b>Step 5: indications for intubation</b>: فشل الـ <b>NIV</b> في تصحيح الـ <b>hypoxemia</b> أو الـ <b>respiratory acidosis</b> أو زيادة <b>work of breathing</b>، أو عيان <b>uncooperative</b> أو <b>unconscious</b>، أو <b>cardiopulmonary arrest</b>.</p>\n<p><b>Step 6: mechanical ventilation strategy</b>. الهدف تقليل الـ <b>air trapping</b> والـ <b>dynamic hyperinflation</b>. والمبادئ: <b>low respiratory rate</b>، و<b>tidal volume</b> من 6 لـ 8 مل/كجم، و<b>prolonged expiratory time</b>، و<b>moderate external PEEP</b>، وقبول <b>permissive hypercapnia</b> بشرط <b>pH</b> 7.20 أو أكتر.</p>\n<h4 class=\"sh\">Management of ARDS</h4>\n<p>الـ <b>ARDS</b> بيمشي على مسار من خمس خطوات، وأول خطوة هي الـ <b>basic management</b>. لو العيان <b>improving</b> يبقى تتابع وتخطط لتقليل الدعم. ولو <b>not improving</b> تسأل السؤال التاني: هل في <b>asynchrony</b>؟</p>\n<p>الـ <b>Box 1: basic management</b>: <b>conservative fluid management</b>، و<b>TV</b> من 4 لـ 8 مل/كجم مع <b>PP</b> أقل من 30 سم ماء، و<b>driving pressure</b> أقل من 15 سم ماء، وضبط الـ <b>PEEP</b> بجداول <b>PEEP/FiO2</b> أو بـ <b>lung mechanics</b>، وفي الـ <b>asymmetrical consolidation</b> تفكر تنيم العيان على الـ <b>dependent position</b> للرئة السليمة.</p>\n<p>لو في <b>asynchrony</b>، الـ <b>Box 2</b> بيقول: <b>deep sedation</b>، وحسب النوع: <b>auto-trigger</b> تعالج بفحص الـ <b>sensitivity</b> وتنظيف الإفرازات، و<b>ineffective trigger</b> تفحص الـ <b>sensitivity</b> والـ <b>auto-PEEP</b>، و<b>double triggering</b> تزيد الـ <b>TV</b> أو وقت الشهيق، و<b>air hunger</b> تختار <b>variable flow</b> أو <b>autoflow</b> أو تزود تدفق الشهيق. وبعد كده تسأل: هل في <b>severe ARDS</b> بـ <b>PF ratio</b> أقل من 150 أو <b>pH</b> أقل من 7.25؟ لو لأ، تفضل تتابع. ولو أيوه، تفكر في <b>non-parenchymal pathology</b> زي <b>PE</b> أو مشكلة في الـ <b>airway</b>.</p>\n<p>والـ <b>Box 3: additional therapy</b>: الـ <b>prone position</b> من 16 لـ 20 ساعة في اليوم، وتتوقف لما <b>PF ratio</b> يبقى أكتر من 150 على <b>FiO2</b> 0.6 أو أقل و<b>PEEP</b> 10 أو أقل في وضع الاستلقاء. والـ <b>paralysis</b> في حالات الـ <b>marked asynchrony</b> رغم الـ <b>deep sedation</b>، ومش روتيني، ويبدأ <b>boluses</b> ولو مش كافي يتحول لـ <b>infusion</b>، ويحاول يوقفه في خلال 48 ساعة. والـ <b>higher PEEP</b> أعلى من جدول <b>PEEP/FiO2</b> بـ 4 لـ 6 سم ماء ممكن يتجرب ومش في الـ <b>guidelines</b>. وزيادة نسبة <b>I:E</b> ممكن تتجرب ومش في الـ <b>guidelines</b>. والـ <b>lung recruitment manoeuvre</b> اتوصت ضده في <b>ESICM 2023</b>. والـ <b>inhaled nitric oxide</b> يتجرب لو <b>PF ratio</b> أقل من 100 وكل العلاجات التانية فشلت.</p>\n<p>وبعد الـ <b>additional therapy</b>: لو <b>improving</b> تتابع وتخطط لتقليل الدعم، ولو <b>not improving</b> تروح لمعايير الـ <b>ECMO</b>: <b>PF ratio</b> أقل من 80 لمدة 6 ساعات، أو <b>PF ratio</b> أقل من 50 لمدة 3 ساعات.</p>",
     "questions": [
      {
       "q": "عيان في status asthmaticus، والـ SpO2 بقى 88% والـ PaCO2 بيطلع. إيه هدف الأكسجين الصح في الحالة دي؟",
       "opts": [
        "A. SpO2 من 88 لـ 92%.",
        "B. SpO2 من 94 لـ 98%.",
        "C. SpO2 أعلى من 99%.",
        "D. مفيش هدف، المهم إحساس العيان."
       ],
       "ans": "B",
       "why": "الشابتر بيحدد في الربو الحاد هدف SpO2 من 94 لـ 98%، والمدى 88 لـ 92% هو بتاع الـ AECOPD مش الربو.",
       "others": [
        "A — ده هدف الـ controlled oxygen therapy في تدهور الـ COPD.",
        "C — مفيش نص على هدف فوق 99% في الشابتر.",
        "D — الشابتر بيحدد هدف رقمي لكل حالة، مش إحساس."
       ]
      },
      {
       "q": "عيان عنده acute severe asthma واتنبط. أنهي إعدادات متنفس تتفق مع Step 5 في الشابتر؟",
       "opts": [
        "A. Tidal volume عالي و respiratory rate عالي لتقليل الـ CO2 بسرعة.",
        "B. Tidal volume 6-8 مل/كجم، respiratory rate واطي، ووقت زفير طويل بنسبة I:E لحد 1:4، مع minimal external PEEP وقبول permissive hypercapnia لو pH 7.20 أو أكتر.",
        "C. PEEP عالي و I:E 1:1.",
        "D. مفيش داعي لتعديل الإعدادات، نفس إعدادات أي عيان ARDS."
       ],
       "ans": "B",
       "why": "الهدف في الربو منع الـ dynamic hyperinflation، وده بيتحقق بـ tidal volume 6-8 مل/كجم، ومعدل تنفس واطي، ووقت زفير طويل لحد 1:4، وminimal PEEP، وقبول permissive hypercapnia بشرط pH 7.20 أو أكتر.",
       "others": [
        "A — معدل تنفس عالي مع وقت زفير قصير بيزود الـ air trapping والـ hyperinflation.",
        "C — PEEP عالي و I:E 1:1 بيزودوا فرط الانتفاخ برضه.",
        "D — إعدادات الربو مختلفة، والهدف هنا منع الـ hyperinflation مش حماية الرئة من الـ ARDS."
       ]
      },
      {
       "q": "عيان عنده AECOPD، الـ pH 7.28 والـ PaCO2 62، وصاحي ومتعاون وضغطه مستقر. إيه الخطوة اللي الشابتر بيعتبرها first-line support؟",
       "opts": [
        "A. Non-invasive ventilation.",
        "B. تنبيب فوري.",
        "C. أكسجين عالي التدفق مستهدف SpO2 أعلى من 98%.",
        "D. انتظار نتيجة المضاد الحيوي."
       ],
       "ans": "A",
       "why": "الـ NIV هي الـ first-line support في AECOPD، ودواعيها respiratory acidosis بـ pH 7.35 أو أقل مع PaCO2 أكتر من 45، وده متوفر في العيان ده، ومفيش موانع (مش agitated ولا غير قادر على حماية المسلك الهوائي ولا غير مستقر).",
       "others": [
        "B — التنبيب بيجي بعد فشل الـ NIV أو لو العيان غير متعاون أو فاقد الوعي أو في arrest.",
        "C — الهدف في الـ COPD هو SpO2 من 88 لـ 92%، والأعلى لازم يتجنب.",
        "D — المضاد الحيوي بيبدأ مع العلاج الأولي، ومش بديل عن دعم التهوية."
       ]
      },
      {
       "q": "عيان عنده ARDS على المتنفس، والـ PF ratio 70 لمدة 6 ساعات، وكل العلاجات الإضافية اتعملت ومفيش تحسن. إيه اللي الشابتر بيقول عليه في المرحلة دي؟",
       "opts": [
        "A. زوّد الـ tidal volume لحد ما الـ CO2 ينزل.",
        "B. معايير الـ ECMO متحققة (PF ratio أقل من 80 لمدة 6 ساعات)، والـ lung recruitment manoeuvre اتوصت ضده في ESICM 2023.",
        "C. ابدأ inhaled nitric oxide فورًا قبل أي حاجة.",
        "D. وقّف الـ PEEP تمامًا."
       ],
       "ans": "B",
       "why": "مسار الـ ARDS بيخلص لمعايير ECMO: PF ratio أقل من 80 لمدة 6 ساعات أو أقل من 50 لمدة 3 ساعات، وفي الـ Box 3 إن الـ lung recruitment manoeuvre اتوصت ضده في ESICM 2023.",
       "others": [
        "A — زيادة الـ tidal volume فوق 8 مل/كجم تتعارض مع الـ basic management اللي بيلتزم بـ PP أقل من 30 و driving pressure أقل من 15.",
        "C — الـ inhaled nitric oxide يتجرب لو PF ratio أقل من 100 وفشلت كل العلاجات التانية، مش قبلها كخطوة أولى.",
        "D — الـ PEEP جزء من الـ basic management، وبيتضبط بجداول PEEP/FiO2 أو بميكانيكا الرئة."
       ]
      }
     ],
     "audio": {
      "src": "audio/fa-ch4.mp3",
      "dur": "13:23",
      "title": "4. Management of critical respiratory emergencies",
      "desc": "الشابتر كامل بالصوت"
     }
    },
    {
     "id": "ch5",
     "n": 5,
     "en": "Respiratory support and ventilation",
     "ar": "الدعم التنفسي والتهوية",
     "html": "<h4 class=\"sh\">High-flow nasal cannula: الفسيولوجيا والمزايا</h4>\n<p>الـ <b>high-flow nasal cannula</b>، يعني الكانيولا الأنفية عالية التدفق، أساسها توصيل الأكسجين بتدفق غازي عالي <b>30 لتر في الدقيقة أو أكتر</b>، ولحد <b>60 لـ 80 لتر في الدقيقة</b>، بنسبة <b>FiO2</b> ثابتة من <b>0.21</b> لـ <b>1.0</b>. والتسخين لحرارة <b>34 لـ 37 درجة</b> والـ <b>humidification</b>، يعني الترطيب، ضروريين في التدفق العالي ده عشان التوصيل يبقى مريح للعيان.</p>\n<p>ومزايا التدفق العالي ستة: بيسمح بتوصيل الـ <b>FiO2</b> المطلوب فعليًا، لأن التدفق بيكون أعلى من <b>inspiratory peak flow</b> بتاع العيان. وبيعمل <b>PEEP</b> بسيط غير قابل للتعديل، وأعلى شوية لو الفم مقفول، بمقدار <b>0.5 لـ 0.7 سم ماء لكل 10 لتر/دقيقة تدفق</b>. وبيقلل <b>work of breathing</b> عن طريق <b>washout</b> للـ <b>dead space</b> في المسلك الهوائي العلوي أثناء الزفير، فبيبقى في غاز جديد بنسبة <b>FiO2</b> مضبوطة في بداية كل شهيق. وبيقلل <b>respiratory rate</b>، لأن التدفق العالي بيعمل تأثير مقاومة على الزفير فيطوّله. ويساعد في <b>mucociliary clearance</b> للإفرازات بالغاز المرطّب. وسهل التطبيق، وعادةً بيسبب <b>minimal discomfort</b> مقارنة بالـ <b>non-invasive ventilation</b>.</p>\n<p><b>إزاي تظبط الـ HFNC؟</b> التدفق الأولي <b>40 لـ 60 لتر/دقيقة</b> وبعدها تعدل حسب <b>RR</b> و<b>work of breathing</b>. والـ <b>FiO2</b> الأولي <b>80 لـ 100%</b> وبعدها تعدل حسب <b>SpO2</b>. وتعيد التقييم على: <b>SpO2</b>، و<b>RR</b> أكتر من 30 في الدقيقة، وعلامات <b>fatigue</b>. وفي <b>ROX index</b>: بيتحسب <b>(SpO2/FiO2)/RR</b>، زي (100/0.21)/15 = 31.7. وتفسيره: <b>ROX</b> أكتر من <b>4.88</b> يعني <b>HFNC</b> ناجحة، و<b>ROX</b> أقل من <b>3.85</b> يعني خطر <b>failure</b>.</p>\n<h4 class=\"sh\">CPAP والـ PEEP</h4>\n<p>الـ <b>CPAP</b> طريقة تنفسية <b>noninvasive</b> بيعيش فيها العيان على مستوى ضغط موجب ثابت أثناء الشهيق والزفير. وممكن تتقدم بـ <b>ICU ventilators</b> أو بـ <b>continuous-flow open circuits</b>.</p>\n<p>والـ <b>PEEP</b> مش ليه تأثير مباشر على التهوية، لكن بيساعدها بشكل غير مباشر بخمس ميكانيزمات: موازنة الحمل الميكانيكي الناتج عن <b>residual end-expiratory alveolar pressure</b>، يعني <b>dynamic hyperinflation</b> أو <b>intrinsic PEEP</b> في تدهور الـ <b>COPD</b>. وتقليل <b>atelectasis</b> خصوصًا بعد جراحات البطن أو الصدر. وعمل <b>mechanical stent</b> بيحافظ على انفتاح المسلك الهوائي العلوي زي <b>OSA</b>. وتوفير ضغط خارجي <b>threshold</b> يتغلب على <b>critical opening pressure</b> للمسالك الهوائية زي عيان السمنة. وتسهيل <b>alveolar recruitment</b> وده بيحسن الأكسجة في العيان اللي عنده <b>hypoxemia</b> بسبب فقد <b>aerated alveoli</b> زي الالتهاب الرئوي والـ <b>ARDS</b>.</p>\n<p>وفي عيان <b>left ventricular dysfunction</b> للـ <b>PEEP</b> فوائد إضافية: بيزود الضغط داخل الصدر فبيقلل <b>preload</b> وبيقلل <b>work of breathing</b>، وبيقلل <b>afterload</b> على البطين الشمال لأن تقلبات الضغط السلبي داخل الصدر اللي بتعملها عضلات التنفس بتقل. والفوايد دي <b>negligible</b> في القلب الطبيعي، لكن <b>PEEP</b> فعّال في <b>cardiogenic pulmonary edema</b>.</p>\n<p>ومن عيوب الـ <b>PEEP</b>: لو استخدمته لتحسين الأكسجة، لازم تقدّر تأثيره على <b>work of breathing</b>، لأن <b>excessive PEEP</b> بيعمل <b>hyperinflation</b> وبيقلل كفاءة انقباض الحجاب الحاجز. ومن دواعي الـ <b>CPAP</b> من غير تهوية بضغط موجب: <b>obstructive sleep apnea</b>.</p>\n<h4 class=\"sh\">Non-invasive ventilation (NIV)</h4>\n<p><b>الدواعي الأساسية</b>: <b>acidotic hypercapnic ventilatory failure</b> زي تدهور الـ <b>COPD</b>، و<b>mild ARDS</b>، و<b>cardiogenic pulmonary edema</b>، وممكن تستخدم بعد <b>extubation</b> للعيان عالي المخاطر خصوصًا الـ <b>CO2 retainers</b>.</p>\n<p><b>الموانع</b>: الحاجة الفورية للتنبيب بسبب <b>hypoventilation</b>، أو <b>severe hemodynamic instability</b>، أو <b>severe hypoxemia</b> زي <b>advanced ARDS</b>، أو عدم القدرة على حماية الـ <b>airway</b> من الـ <b>aspiration</b> في عيان وعيه مضطرب أو عنده أعراض <b>bulbar</b>.</p>\n<p><b>إزاي تظبط المتنفس للـ NIV؟</b> في الـ <b>mode</b>: لو في <b>respiratory acidosis</b> ابدأ <b>BiPAP</b> بـ <b>driving pressure</b> ابتدائي <b>10 لـ 12 سم ماء</b>، و<b>PEEP 5 سم ماء</b>، و<b>backup RR 10 لـ 16</b>، وبعدها عدّل الـ <b>driving pressure</b> حسب الـ <b>pH</b>. ولو في <b>hypoxia</b> بس من غير <b>respiratory acidosis</b> ابدأ <b>CPAP</b> من <b>5 لـ 10 سم ماء</b>، ولو الـ <b>hypoxia refractory</b> تصعّد للـ <b>BiPAP</b>.</p>\n<p>والـ <b>oxygen</b>: عدّل الـ <b>FiO2</b> عشان توصل <b>SpO2</b> أكتر من <b>94%</b>، أو <b>88 لـ 92%</b> في <b>chronic CO2 retainers</b>. والـ <b>monitoring</b>: <b>RR</b>، وعلامات <b>fatigue</b>، و<b>SpO2</b>، و<b>pH</b>، ومستوى الوعي، وراحة العيان.</p>\n<p><b>علامات الفشل</b>: سوء الأكسجة، وسوء <b>respiratory acidosis</b>، وفشل <b>CVS</b> أو <b>CNS</b>، وهياج العيان أو عدم تحمله. و<b>note</b> مهم: الـ <b>NIV</b> الناجحة معناها إنك تقدر تطبق الماسك على العيان <b>4 لـ 6 ساعات</b> وتفصله <b>2 لـ 4 ساعات</b>. ولو مش قادر تفصله بانتظام، لازم تنتقل للـ <b>invasive ventilation</b>.</p>\n<h4 class=\"sh\">Invasive mechanical ventilation ودواعيها</h4>\n<p>الدواعي تلاتة: <b>respiratory failure</b> بـ <b>hypoxemia</b> (<b>PaO2</b> أقل من 60 مم زئبق)، أو <b>excessive work of breathing</b>، أو <b>hypercapnia</b> مع <b>acidosis</b> مش بتستجيب للدعم التنفسي غير الجائر. و<b>airway protection</b> في اضطراب الوعي أو خطر <b>aspiration</b> أو <b>airway obstruction</b>. و<b>profound CVS failure</b> لتقليل <b>work of breathing</b> وتحسين توصيل الأكسجين.</p>\n<p>و<b>the 6-S approach</b> قايمة مراجعة للعيان المتنبب في الـ <b>ICU round</b>، وبتقيّم انفتاح المسلك الهوائي، وتبادل الغازات، وميكانيكا الرئة والتوافق، وكفاية التهدئة، والأهلية للفطام. والستة بنود:</p>\n<ul>\n<li><b>Suction</b>: التأكد من انفتاح الأنبوبة الرغامية والمسالك القريبة، بفحص <b>TV</b> والـ <b>auscultation</b> وعلامات <b>airway obstruction</b>.</li>\n<li><b>Saturation</b>: تقييم كفاية تبادل الغازات بـ <b>SpO2</b> و<b>blood gases</b>.</li>\n<li><b>Spirometry</b>: تقييم ميكانيكا الرئة و<b>work of breathing</b> بـ <b>TV</b> و<b>plateau pressure</b> و<b>RR</b> و<b>compliance</b> و<b>resistance</b> والـ <b>loops</b>.</li>\n<li><b>Synchrony</b>: اكتشاف <b>patient-ventilator asynchrony</b> بفحص <b>flow</b> و<b>pressure waveforms</b>.</li>\n<li><b>Sedation</b>: أقل تهدئة ممكنة مع تحمل العيان للمتنفس، بضبط <b>RASS</b> على <b>0 لـ -1</b>، و<b>daily sedation vacation</b>، ومراجعة الأدوية والجرعات.</li>\n<li><b>SBT</b>: الفطام لما ممكن، بفحص الأهلية وبدء <b>SBT</b> والـ <b>extubation</b> لو نجح.</li>\n</ul>\n<h4 class=\"sh\">تصنيف أنماط التهوية حسب نوع الشهيق</h4>\n<ul>\n<li><b>Controlled mandatory ventilation (CMV)</b>: ممكن <b>pressure</b> أو <b>volume targeted</b>، وبيقدم نوع واحد من الشهيق هو <b>mandatory breath</b>، بمعدل ثابت من غير أي فرصة للعيان إنه يبدأ شهيق، لأن مجهود العيان <b>not sensed</b>. وعيوبه: مش مناسب للعيان غير المشلول بسبب <b>marked asynchrony</b>، وبيحتاج <b>dense sedation</b>، والمدة الطويلة بتعمل <b>diaphragmatic weakness</b>.</li>\n<li><b>Assisted controlled ventilation (AC)</b>: ممكن <b>pressure</b> أو <b>volume targeted</b>، وبيقدم نوعين من الشهيق، <b>mandatory</b> و<b>assisted</b>. بيضمن حد أدنى من الشهيق في الدقيقة وبيسمح للعيان إنه يبدأ أكتر، وبيضمن دعم كامل لكل شهيق، ومناسب جدًا لعيان الـ <b>respiratory failure</b>. وعيوبه: ممكن يعمل <b>hyperventilation</b> في العيان اللي معدل تنفسه عالي زي العيان العصبي، وبيحتاج <b>dense sedation</b>، والمدة الطويلة بتعمل <b>diaphragmatic weakness</b>.</li>\n<li><b>Synchronized intermittent mandatory ventilation (SIMV)</b>: بيقدم تلات أنواع من الشهيق، <b>mandatory</b> و<b>assisted</b> و<b>spontaneous</b>، وبيضمن حد أدنى في الدقيقة وبيسمح بشهيق إضافي، وده مناسب للعيان العصبي، لأن العيان لو معدل تنفسه عالي معظم الشهيق الإضافي هيبقى <b>spontaneous</b> مش <b>assisted</b>، وده بيقلل احتمال الـ <b>hyperventilation</b>. وعيوبه: مش مناسب لعيان الـ <b>respiratory failure</b> اللي عنده <b>work of breathing</b> عالي، وبيحتاج <b>adequate sedation</b>، والمدة الطويلة بتعمل <b>diaphragmatic weakness</b>.</li>\n<li><b>Spontaneous mode</b> أو <b>pressure support (PS)</b>: نوع واحد من الشهيق هو <b>spontaneous</b>، وكل الشهيق بيبدأه العيان من غير حد أدنى لمعدل التنفس. مناسب للعيان اللي حالته بتتحسن واللي مخطط للفطام، وأقل الأنماط في احتياج الـ <b>sedation</b> وأحسنها في <b>synchronization</b>، وبيعمل تدريب لعضلات التنفس وبيقلل حدوث <b>diaphragmatic dysfunction</b>. وعيبه: مش مناسب في <b>severe respiratory failure</b> ولا في <b>poor respiratory drive</b>.</li>\n</ul>\n<h4 class=\"sh\">تصنيف حسب الهدف: ضغط ولا حجم</h4>\n<ul>\n<li><b>Pressure target</b>: ضغط ثابت و<b>TV</b> متغير. ميزته ضغط ثابت وده بيقلل <b>barotrauma</b>، وبيعوّض التسريبات الصغيرة، وتوافق أفضل. وخطره الأساسي <b>hypoventilation</b> لو في زيادة في <b>airway resistance</b> أو نقص في <b>lung compliance</b>.</li>\n<li><b>Volume target</b>: <b>TV</b> ثابت وضغط متغير. ميزته <b>guaranteed minute ventilation</b>، ومفيد لما تحتاج تحكم دقيق في التهوية زي <b>metabolic acidosis</b>. وخطره الأساسي <b>barotrauma</b> لو في نقص في <b>compliance</b>.</li>\n<li>ونصيحة عامة: أي هدف تستخدمه، راقب المتغير غير المتحكم فيه، يعني راقب الـ <b>TV</b> لما تستخدم <b>PC mode</b>، وراقب ضغوط المسلك الهوائي لما تستخدم <b>VC</b>.</li>\n</ul>\n<h4 class=\"sh\">إزاي تظبط المتنفس حسب المرض</h4>\n<ul>\n<li><b>Restrictive lung disease</b>: المشاكل <b>hypoxemia</b> و<b>low compliance</b> اللي بتهيّئ لـ <b>ventilator induced lung injury (VILI)</b>. الهدف تحسين الأكسجة وتجنب <b>VILI</b>. والـ <b>tidal volume</b> من <b>4 لـ 6 مل/كجم</b> وأقل شوية لو الـ <b>compliance</b> واطية. والـ <b>respiratory rate</b> من <b>18 لـ 20</b> في الدقيقة، وأعلى شوية لتعويض الـ <b>TV</b> الواطي. ونسبة <b>I:E</b> <b>1:2</b>، بوقت شهيق أطول نسبيًا لتحسين الأكسجة. والـ <b>PEEP</b> <b>moderate to high</b> من <b>8 لـ 15 سم ماء</b>. والـ <b>FiO2</b> أقل نسبة ممكنة عشان <b>SpO2</b> أكتر من <b>92%</b>. والضغوط: <b>plateau pressure</b> أقل من <b>30 سم ماء</b> و<b>driving pressure</b> أقل من <b>15 سم ماء</b>.</li>\n<li><b>Obstructive lung disease</b>: المشاكل <b>hypoxemia</b> و<b>respiratory acidosis</b> و<b>high airway resistance</b> اللي بتهيّئ لـ <b>air trapping</b>. الهدف تحسين الأكسجة وطرد الـ <b>CO2</b> وتجنب الـ <b>air trapping</b>. والـ <b>tidal volume</b> من <b>6 لـ 8 مل/كجم</b>. والـ <b>respiratory rate</b> من <b>12 لـ 16</b> في الدقيقة. ونسبة <b>I:E</b> من <b>1:3 لـ 1:4</b>، بوقت زفير أطول نسبيًا للسماح بالزفير. والـ <b>PEEP</b> <b>low</b> يعني <b>5 سم ماء</b>، إلا لو في حاجة لتعويض الـ <b>intrinsic PEEP</b>. والـ <b>FiO2</b> أقل نسبة ممكنة عشان <b>SpO2</b> من <b>88 لـ 92%</b>.</li>\n</ul>\n<h4 class=\"sh\">الفطام من التهوية الجائرة</h4>\n<p><b>أهلية الـ spontaneous awakening trial</b>: تبادل غازات كافي بـ <b>oxygen saturation</b> أكتر من <b>92%</b> على <b>FiO2</b> من <b>30 لـ 40%</b> و<b>pH</b> طبيعي على أقل إعدادات للمتنفس. ومفيش علامات زيادة <b>work of breathing</b>: <b>RR</b> أقل من <b>30 لـ 35</b>، و<b>rapid shallow breathing index</b> أقل من <b>100 لـ 105</b>، ومفيش استخدام لعضلات التنفس المساعدة. واستقرار <b>CVS</b> بدون <b>vasopressors</b> أو بجرعة واطية. وتحكم كافي في الـ <b>primary pathology</b>. والـ <b>CNS</b> صعب تقييمه بدقة والعيان مهدأ، لكن المتوقع إنه يبان وعي كويس و<b>cough reflex</b> بعد وقف الـ <b>sedation</b>. والإجراء: وقف الـ <b>sedation</b> وراقب تحمل العيان.</p>\n<p><b>الـ SBT</b>: الطرق إما <b>pressure support ventilation</b> على أقل الإعدادات (<b>PS</b> من <b>0 لـ 5 سم ماء</b> و<b>PEEP</b> من <b>0 لـ 5 سم ماء</b>)، أو <b>T-piece</b>. والمدة من <b>30 لـ 120 دقيقة</b>، والمدة الأطول غير مشجعة لأنها مرتبطة بـ <b>respiratory fatigue</b> و<b>weaning failure</b>. والمراقبة: تبادل الغازات بـ <b>oxygen saturation</b> و<b>pH</b>، و<b>work of breathing</b> بـ <b>RR</b> أقل من <b>35</b> ومن غير عضلات مساعدة، و<b>CVS</b> بضغط ونبض مستقرين في حدود <b>20%</b> من الأساس، و<b>CNS</b> بـ <b>GCS</b> أكتر من <b>8</b> بعد وقف التهدئة مع <b>cough reflex</b> كويس. وطرق جديدة: تقييم <b>diaphragmatic excursion</b> بالـ <b>ultrasound</b>، ولو أكتر من <b>2 سم</b> فالفطام في الأغلب ناجح.</p>\n<p><b>الـ extubation</b>: الطريقة إما على <b>ordinary oxygen mask</b> أو على <b>non-invasive ventilation</b>، والأخيرة مشجعة في العيان اللي عنده ارتفاع مزمن في الـ <b>CO2</b> زي الـ <b>COPD</b>. والمراقبة بنفس معايير الفطام. والفشل معناه علامات فشل <b>respiratory</b> أو <b>CVS</b> أو <b>CNS</b>، وساعتها <b>reintubation</b>.</p>\n<p><b>نصايح إضافية أثناء الفطام</b>: اعمل <b>cuff leak test</b> في العيان اللي عنده <b>deemed airway edema</b>، ولو النتيجة موجبة أجّل الفطام وادّي <b>steroids</b> ليوم واحد، ويفضل <b>100 مجم solumedrol كل 6 ساعات</b>. ويفضل تتأكد إن الرئة <b>dry</b> قبل الفطام بـ <b>lung ultrasound</b> و<b>BNP</b> والـ <b>auscultation</b> وغياب علامات <b>generalized edema</b> و<b>negative fluid balance</b>، ولو في شك في رئة مبللة ادّي <b>diuretics</b> وفكر تأجل الفطام. ولو فشل الـ <b>extubation</b>، تروح على طول للـ <b>invasive ventilation</b>، ومتبدأش بـ <b>NIV</b> في عيان عنده فشل واضح بعد الـ <b>extubation</b>. وعمرك ما تفطم عيان عنده <b>poor cough reflex</b>، خصوصًا لو الـ <b>primary pathology</b> عصبي.</p><h4 class=\"sh\">مشاكل ميكانيكا الرئة والـ asynchrony الشائعة</h4>\n<p>الجدول الأخير في الشابتر بيجمع ست مشاكل بتقابلك على المتنفس، ولكل واحدة <b>features</b> على الـ <b>waveform</b>، و<b>cause</b>، و<b>treatment</b>.</p>\n<ul>\n<li><b>Increased peak airway pressure</b>: السبب زيادة <b>airway resistance</b>، والعلاج علاج السبب زي الـ <b>suction</b>.</li>\n<li><b>Increased plateau airway pressure</b>: السبب نقص <b>lung compliance</b> مع أو من غير زيادة <b>airway resistance</b>، والعلاج علاج السبب.</li>\n<li><b>Air-trapping</b> يعني <b>intrinsic PEEP</b> أو <b>dynamic hyperinflation</b>: السبب زيادة <b>airway resistance</b> اللي بتعمل <b>incomplete expiration</b> مع زيادة <b>RR</b>، والإدارة: علاج السبب، وتحسين الـ <b>sedation</b>، وتطويل <b>expiratory time</b>، وتطبيق <b>extrinsic PEEP</b>.</li>\n<li><b>Ineffective triggering</b>: السبب <b>excessive sedation</b> أو <b>weakness</b> أو <b>auto-PEEP</b> أو <b>high set trigger</b>، والعلاج تحسين الـ <b>sedation</b> وإدارة الـ <b>auto-PEEP</b> وضبط إعداد الـ <b>trigger</b>.</li>\n<li><b>Flow starvation</b> يعني <b>air hunger</b>: السبب إن <b>inspiratory flow</b> مش كافي لطلب العيان، وده بيبان كـ <b>concave pressure-time curve</b>، والعلاج زيادة الـ <b>tidal volume</b> أو الـ <b>flow</b>، أو التحويل لـ <b>pressure mode</b>.</li>\n<li><b>Double cycling</b> بسبب <b>early cycling</b> يعني <b>breath stacking</b>: السبب إن مجهود الشهيق بيستمر بعد وقت الشهيق المضبوط فيطلع شهيق تاني من غير زفير، والعلاج زيادة <b>TV</b> أو <b>inspiratory time</b>، والتفكير في التحويل لـ <b>PSV</b>، والتفكير في <b>paralysis</b>.</li>\n</ul>",
     "questions": [
      {
       "q": "عيان عنده COPD exacerbation مع respiratory acidosis، واتقرر NIV. إيه إعداد البداية اللي الشابتر بيقوله؟",
       "opts": [
        "A. CPAP 10 سم ماء بس، من غير BiPAP.",
        "B. BiPAP بـ driving pressure من 10 لـ 12 سم ماء، وPEEP 5 سم ماء، وbackup RR من 10 لـ 16، وبعدها تعدّل الـ driving pressure حسب الـ pH.",
        "C. BiPAP بـ driving pressure 25 سم ماء من الأول.",
        "D. مفيش إعداد محدد، المهم إن العيان يتحمل الماسك."
       ],
       "ans": "B",
       "why": "الشابتر بيقول: لو في respiratory acidosis، ابدأ BiPAP بـ driving pressure 10-12 سم ماء و PEEP 5 سم ماء و backup RR 10-16، وبعدها عدّل الـ driving pressure حسب الـ pH.",
       "others": [
        "A — الـ CPAP لوحده بيبدأ بيه العيان اللي عنده hypoxia من غير acidosis، ومش هو السيناريو هنا.",
        "C — الـ 25 سم ماء أعلى بكتير من البداية اللي الشابتر بيحددها.",
        "D — الشابتر بيحدد إعدادات بداية وأرقام واضحة، مش مبدأ عام."
       ]
      },
      {
       "q": "عيان على المتنفس ومعدل تنفسه عالي، وفي double triggering على الـ waveform. إيه التصرف حسب Box 2 في الشابتر؟",
       "opts": [
        "A. تقلل الـ tidal volume.",
        "B. تزيد الـ tidal volume أو وقت الشهيق.",
        "C. تزود الـ PEEP.",
        "D. تقلل الـ sensitivity."
       ],
       "ans": "B",
       "why": "الـ Box 2 بيربط كل نوع asynchrony بتصرفه: double triggering علاجه زيادة الـ tidal volume أو وقت الشهيق، بعد التأكد من الـ deep sedation كخطوة أولى.",
       "others": [
        "A — تقليل الـ TV مش تصرف الـ double triggering.",
        "C — الـ PEEP مش في تصرفات الـ Box 2.",
        "D — الـ sensitivity بتتفحص في الـ auto-trigger والـ ineffective trigger، مش هنا."
       ]
      },
      {
       "q": "عيان عنده obstructive lung disease على المتنفس. أنهي إعدادات تتفق مع جدول الشابتر؟",
       "opts": [
        "A. TV 4-6 مل/كجم، RR 18-20، I:E 1:2، PEEP 8-15 سم ماء، و SpO2 هدف أكتر من 92%.",
        "B. TV 6-8 مل/كجم، RR 12-16، I:E من 1:3 لـ 1:4، PEEP 5 سم ماء إلا لو في حاجة لتعويض intrinsic PEEP، و SpO2 من 88 لـ 92%.",
        "C. TV 10 مل/كجم، RR 20، I:E 1:1، PEEP عالي.",
        "D. مفيش فرق بين المريض الانسدادي والتقييدي في الإعدادات."
       ],
       "ans": "B",
       "why": "جدول الشابتر للـ obstructive: TV 6-8 مل/كجم، RR 12-16، I:E من 1:3 لـ 1:4 لوقت زفير أطول، PEEP واطي 5 سم ماء إلا لو محتاج تعويض الـ intrinsic PEEP، و SpO2 من 88 لـ 92%.",
       "others": [
        "A — دي إعدادات الـ restrictive lung disease بالحرف.",
        "C — TV عالي و I:E 1:1 بيزودوا الـ air trapping.",
        "D — الشابتر بيعرض جدولين مختلفين تمامًا للمرضين."
       ]
      },
      {
       "q": "عيان متنبب، والـ SBT نجح بعد 45 دقيقة، بس عنده deemed airway edema. إيه اللي الشابتر بيقوله قبل الفطام؟",
       "opts": [
        "A. افطم على طول، والـ cuff leak مش مهم.",
        "B. اعمل cuff leak test، ولو موجبة أجّل الفطام وادّي steroids ليوم واحد، يفضل 100 مجم solumedrol كل 6 ساعات.",
        "C. ابدأ NIV فورًا بعد الفطام حتى لو في فشل واضح.",
        "D. استنى أسبوع قبل أي محاولة فطام."
       ],
       "ans": "B",
       "why": "من النصايح الإضافية أثناء الفطام: اعمل cuff leak test في العيان اللي عنده deemed airway edema، ولو موجبة أجّل الفطام وادّي steroids ليوم واحد، يفضل 100 مجم solumedrol كل 6 ساعات.",
       "others": [
        "A — الشابتر بيطلب الـ cuff leak test صريحًا في الحالة دي.",
        "C — الشابتر بيقول لو فشل الـ extubation تروح على طول للـ invasive ventilation، ومتبدأش NIV في فشل واضح بعد الـ extubation.",
        "D — مفيش نص على الانتظار أسبوع، والشرط هو علاج الوذمة وتقييم الرئة."
       ]
      }
     ]
    }
   ]
  }
 ]
};
