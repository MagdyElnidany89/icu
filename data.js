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
                "B. عيان عنده 58 سنة، pneumonia، الـ SpO2 ⁦88%⁩ على 15 L non-rebreather، والـ RR 34، والـ ABG: pH 7.28 و PaCO2 58.",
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
        },
        {
            "q": "في إدارة العيان الحرج، إيه الفرق بين دور الطبيب الأساسي ودور الـ intensivist زي ما الشابتر بيقول؟",
            "opts": [
                "A. الطبيب الأساسي بيدير الـ vital organ failure والـ intensivist بيدير الـ primary pathology.",
                "B. الطبيب الأساسي بيدير الـ primary pathology زي الـ cardiac أو الـ surgical pathology، والـ intensivist بيدير الـ vital organ failure زي الـ respiratory والـ CVS failure.",
                "C. الاتنين بيعملوا نفس الحاجة بالظبط.",
                "D. الـ intensivist بيعمل التشخيص بس."
            ],
            "ans": "B",
            "why": "الشابتر بيقول إن إدارة العيان الحرج فيها شقين: إدارة الـ primary pathology زي الـ cardiac أو الـ surgical pathology ودي دور الطبيب الأساسي، وإدارة الـ vital organ failure زي الـ respiratory والـ CVS failure ودي دور الـ intensivist.",
            "others": [
                "A — العكس.",
                "C — فيه تقسيم واضح للأدوار.",
                "D — الـ intensivist بيدير الأعضاء الفاشلة، مش تشخيص بس."
            ]
        },
        {
            "q": "أنهي علامة من دول بتعتبر من علامات الـ impending respiratory failure بسبب الـ excessive work of breathing؟",
            "opts": [
                "A. respiratory rate أكتر من 35 في الدقيقة مع استخدام الـ accessory muscles.",
                "B. SpO2 98% على room air.",
                "C. PaCO2 طبيعي وpH 7.40.",
                "D. نبض 70 في الدقيقة."
            ],
            "ans": "A",
            "why": "الـ excessive work of breathing بتعتبر impending respiratory failure، وعلامات الـ impending exhaustion هي استخدام accessory respiratory muscles، والـ paradoxical breathing، وrespiratory rate أكتر من 35 في الدقيقة، والـ diaphoresis، والـ altered mentation.",
            "others": [
                "B — دي أكسجين كويس مش علامة فشل.",
                "C — دي غازات طبيعية.",
                "D — مش علامة على إجهاد تنفسي."
            ]
        },
        {
            "q": "عيان داخل بعد جراحة كبرى، وأنهي مجموعة من العمليات الشابتر بيقول إنها بتدخل الـ ICU بشكل روتيني؟",
            "opts": [
                "A. جراحات الجلد البسيطة.",
                "B. cardiac وmajor thoracic surgeries وaortic وcarotid surgeries وmajor head and neck، وoesophageal وpancreatic resection، والـ transplantation.",
                "C. استئصال الزايدة بالمنظار في عيان شاب سليم.",
                "D. جراحات العيون البسيطة."
            ],
            "ans": "B",
            "why": "الشابتر بيقول إن في عمليات بتدخل الـ ICU بشكل روتيني: cardiac وmajor thoracic surgeries، وaortic وcarotid surgeries، وmajor head and neck surgeries، وoesophageal وpancreatic resection، والـ transplantation.",
            "others": [
                "A — مش من القائمة.",
                "C — مش روتيني.",
                "D — مش من القائمة."
            ]
        },
        {
            "q": "إيه من دول من الـ pearls اللي الشابتر بيوصي بيها أطباء العناية؟",
            "opts": [
                "A. عالج الأرقام حتى لو العيان مش متأثر.",
                "B. عالج العيان مش الأرقام، وما تسيبش organ failure من غير تشخيص، وحاول تربط أغلب المشاكل بـ primary pathology واحدة.",
                "C. سيب أي organ failure لحد ما يتشخص لوحده.",
                "D. اتعامل مع كل مشكلة كأنها مرض مستقل."
            ],
            "ans": "B",
            "why": "الـ pearls التلاتة في الشابتر: ما تجريش ورا كل رقم وعالج العيان مش الأرقام، وما تسيبش أي organ failure من غير تشخيص، وحاول تربط كل أو أغلب مشاكل العيان بـ primary pathology واحدة لأن في الغالب سبب واحد لمعظم المشاكل.",
            "others": [
                "A — عكس المبدأ الأول.",
                "C — عكس المبدأ التاني.",
                "D — عكس المبدأ التالت."
            ]
        }
    ]
        ,"cards": [
        {
            "q": "تعريف الـ critical care medicine؟",
            "a": "تشخيص وإدارة الـ vital organ failure والحالات اللي بتهدد الحياة، واللي محتاجة دعم للـ acute physiological derangements، ومراقبة مستمرة، ومستوى عالي من الـ nursing care."
        },
        {
            "q": "الأهداف الأساسية الأربعة للـ critical care؟",
            "a": "Early recognition، وPhysiological support (ventilation وvasopressors وdialysis)، وMonitoring بالـ clinical judgment والأدوات المتقدمة، وMultidisciplinary care بين الـ intensivists والـ nurses والـ respiratory therapists والـ pharmacists والأخصائيين."
        },
        {
            "q": "شقّي إدارة العيان الحرج ومين المسؤول عن كل شق؟",
            "a": "إدارة الـ primary pathology زي الـ cardiac أو الـ surgical pathology ودي دور الطبيب الأساسي، وإدارة الـ vital organ failure زي الـ respiratory والـ CVS failure ودي دور الـ intensivist."
        },
        {
            "q": "دواعي دخول الـ ICU الخمسة في الشابتر؟",
            "a": "Respiratory failure، وHemodynamic instability، وSevere ongoing sepsis خصوصًا لو المصدر مش متحدد أو لسه ما اتشالش، وAcute neurological emergencies، وPostoperative monitoring بعد عمليات مختارة أو لعيانين عالي المخاطر."
        },
        {
            "q": "علامات الـ impending respiratory failure من الـ excessive work of breathing؟",
            "a": "استخدام accessory respiratory muscles، وparadoxical breathing، وrespiratory rate أكتر من 35 في الدقيقة، وdiaphoresis، وaltered mentation."
        },
        {
            "q": "العمليات اللي بتدخل الـ ICU بشكل روتيني بعدها؟",
            "a": "cardiac وmajor thoracic surgeries، وaortic وcarotid surgeries، وmajor head and neck surgeries، وoesophageal وpancreatic resection، والـ transplantation."
        },
        {
            "q": "العيانين عالي المخاطر اللي محتاجين مراقبة بعد العملية؟",
            "a": "اللي عندهم خطر organ failure أثناء أو بعد العملية: poor systolic function، وuncontrolled arrhythmias، وsevere valvular lesions، وcritical cardiac ischemia، وbaseline hypoxemia، واللي عندهم خطر كبير لـ major cardiac events."
        },
        {
            "q": "خطة اليوم في الـ ICU من الصبح للمساء؟",
            "a": "Morning handover من فريق الليل، ثم تحديد مهام اليوم والمشاكل، ثم multidisciplinary rounds لمراجعة الـ vitals والـ labs والـ imaging وحل أي organ failure غير متشخص وتعديل الخطة والـ de-escalation وتحديد ما يحتاجه العيان للخروج، ثم reassessments منتظمة، ثم evening handoff مع مراجعة الـ ins and outs وتعديل السوائل."
        },
        {
            "q": "الـ pearls التلاتة لأطباء العناية؟",
            "a": "عالج العيان مش الأرقام، وما تسيبش organ failure من غير تشخيص، واربط أغلب المشاكل بـ primary pathology واحدة لأن في الغالب سبب واحد."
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
     "html": "<h4 class=\"sh\">إيه هو الـ airway management وليه هو أساس الشغل</h4>\n<p>الـ <b>airway management</b> عمود أساسي في الـ <b>critical care</b>. قلة الخبرة فيه بتعمل <b>critical events</b> وقت الشغل نفسه: <b>severe hypoxemia</b> أو <b>hypotension</b> لحد <b>cardiac arrest</b>. عشان كده التعرف المبكر على الـ <b>deteriorating airway</b> والتدخل السريع والمناسب هو اللي بيقلل الـ <b>morbidity</b> والـ <b>mortality</b>.</p>\n<h4 class=\"sh\">طرق إدارة الـ airway</h4>\n<p><b>Basic airway maneuvers and devices</b>: بتستخدم لما المشكلة تكون <b>upper airway obstruction</b> بس، وهي <b>head tilt–chin lift</b> أو <b>jaw thrust</b>، و<b>nasopharyngeal</b> أو <b>oropharyngeal airway</b>.</p>\n<p><b>Advanced airway devices</b>: بتستخدم لأغراض أقدم، زي توفير <b>positive pressure ventilation</b> ومنع <b>aspiration</b> لمحتوى المعدة، وهي:</p>\n<ul>\n<li><b>Supraglottic devices</b>: ودي مش بتحمي من الـ <b>aspiration</b>.</li>\n<li><b>Tracheal intubation</b>.</li>\n<li><b>Surgical airway</b> زي الـ <b>tracheostomy</b>.</li>\n</ul>\n<h4 class=\"sh\">دواعي الـ tracheal intubation</h4>\n<ol>\n<li><b>Respiratory failure</b>:<br>— <b>Hypoxemic failure (Type 1)</b>: <b>refractory hypoxia</b> رغم الوسايل غير التداخلية، يعني <b>PaO2</b> أقل من 60 أو <b>SpO2</b> ثابتة تحت ⁦90%⁩ على <b>high FiO2</b>.<br>— <b>Hypercapnic failure (Type 2)</b>: <b>respiratory acidosis</b> بـ <b>pH</b> أقل من 7.25 مع <b>elevated PaCO2</b>.<br>— <b>Excessive work of breathing</b>: ودي بتعتبر <b>impending respiratory failure</b>، وعلاماتها <b>signs of impending exhaustion</b>: استخدام <b>accessory respiratory muscles</b>، و<b>paradoxical breathing</b>، و<b>respiratory rate</b> أكتر من 35 في الدقيقة، و<b>diaphoresis</b>، و<b>altered mentation</b>.</li>\n<li><b>Inability to maintain airway patency</b>: <b>progressive upper airway obstruction</b> زي <b>edema</b> أو <b>tumor</b> أو <b>epiglottitis</b> أو <b>trauma</b>، أو <b>reduced consciousness</b> بـ <b>GCS</b> أقل من 8، وده بيعرّض العيان لخطر <b>soft tissue collapse</b>.</li>\n<li><b>Inability to protect the airway</b>: <b>decreased level of consciousness</b>، أو فقدان <b>airway protective reflexes</b> زي <b>gag</b> و<b>cough reflex</b> في <b>bulbar palsy</b>، أو <b>severe facial trauma</b> أو <b>burns</b>، أو <b>airway obstruction</b> من <b>tumor</b> أو <b>swelling</b>، أو خطر <b>aspiration</b> زي <b>massive vomiting</b> أو <b>GI bleeding</b>.</li>\n<li><b>Advanced and worsening hemodynamic instability</b>: وده بند <b>highly subjective</b> بيتقيّم لكل عيان لوحده. الـ <b>high dose of vasopressors</b>، يعني <b>norepinephrine</b> أكتر من 0.2 mcg/kg/min، عادةً بيحتاج <b>mechanical ventilatory support</b>، خصوصاً لو الـ <b>primary pathology</b> مش متحكم فيها. بس في حالات قليلة ممكن نسيب العيان من غير تنبيب بشرط إن جرعة الـ <b>vasopressor</b> مش بتزيد، وإن الـ <b>attending expert</b> شايف إن الـ <b>positive pressure ventilation</b> والـ <b>sedation</b> هيعملوا <b>cardiovascular instability</b> أشد.</li>\n</ol>\n<h4 class=\"sh\">ليه التنبيب في الـ ICU أصعب من الأوضة</h4>\n<p>الـ <b>intubation</b> في الـ ICU أخطر وأصعب من الأوضة لأربع أسباب:</p>\n<ul>\n<li>العيان عادةً <b>not paralyzed</b>.</li>\n<li><b>Full stomach</b>: احتمال <b>aspiration</b> أكبر، وصعب نـ<b>ventilate</b> بالـ <b>facemask</b> لو التنبيب فشل.</li>\n<li><b>Airway edema</b>.</li>\n<li><b>Not properly preoxygenated</b>، وساعات التنبيب بيحصل في وجود <b>severe hypoxia</b>، وده بيخلي العيان مش قادر يستحمل محاولات طويلة.</li>\n</ul>\n<h4 class=\"sh\">تقييم الـ airway قبل التنبيب</h4>\n<p>الـ <b>anatomical airway assessment</b> طريقة منظمة للتنبؤ بالـ <b>difficult airway</b> وتوجيه القرار. مكونات <b>LEMON</b> هي:</p>\n<ul>\n<li><b>L: Look</b> من بره: <b>facial trauma</b>، <b>beard</b>، <b>large tongue</b>، <b>obesity</b>.</li>\n<li><b>E: Evaluate</b> بقاعدة <b>3-3-2</b>.</li>\n<li><b>M: Mallampati score</b> من <b>Class I</b> لـ <b>Class IV</b>.</li>\n<li><b>O: Obstruction</b> زي <b>tumor</b> أو <b>abscess</b> أو <b>angioedema</b>.</li>\n<li><b>N: Neck mobility</b> زي <b>cervical collar</b> أو <b>arthritis</b>.</li>\n</ul>\n<h4 class=\"sh\">قاعدة الـ 3-3-2</h4>\n<ul>\n<li><b>التلاتة الأولى: mouth opening</b>. اطلب من العيان يفتح بقّه، ولازم تدخل 3 صوابع من صوابع العيان نفسه بين الـ <b>upper</b> والـ <b>lower incisors</b>. مسافة أقل من 3 صوابع معناها <b>limited mouth opening</b>، وده بيعمّل صعوبة في إدخال <b>laryngoscope blade</b>.</li>\n<li><b>التلاتة التانية: mandibular space</b>. قيس من نهاية الذقن (<b>mentum</b>) للـ <b>hyoid bone</b> في الرقبة تحت تفاحة آدم بشوية، ولازم تكون 3 <b>finger breadths</b> على الأقل. مسافة أقل معناها <b>small submandibular space</b>، وده بيحد من حركة اللسان أثناء الـ <b>laryngoscopy</b>.</li>\n<li><b>الاتنين: laryngeal position</b>. قيس من الـ <b>hyoid bone</b> للـ <b>thyroid notch</b>، ولازم تكون <b>2 finger breadths</b> على الأقل. مسافة أقل ممكن تعني <b>more anterior larynx</b>، وده بيصعّب رؤية الـ <b>glottis</b>.</li>\n</ul>\n<h4 class=\"sh\">التقييم الفسيولوجي: الـ physiologically difficult airway</h4>\n<p>الـ <b>physiologically difficult airway</b> هي الحالة اللي فيها تأمين الـ <b>airway</b> نفسه ممكن يعمل <b>life-threatening derangement</b> في الـ <b>oxygenation</b> أو الـ <b>circulation</b> أو الـ <b>pH</b>.</p>\n<p>أسبابه:</p>\n<ul>\n<li><b>Hypoxemia</b>.</li>\n<li><b>Hemodynamic instability</b>: <b>BP</b> واطي أو على الحد، أو <b>shock index</b> عالي.</li>\n<li><b>Metabolic acidosis</b>.</li>\n<li><b>High oxygen demand</b> زي الـ <b>sepsis</b> والـ <b>pregnancy</b> والـ <b>trauma</b>.</li>\n</ul>\n<p>مبادئ الإدارة:</p>\n<ul>\n<li><b>Preoxygenation</b> لمدة 3–5 دقايق بـ <b>⁦100%⁩ oxygen</b> أو بـ <b>non-invasive positive pressure</b>، أو حتى <b>gentle manual ventilation</b> بالـ <b>bag</b> لو مفيش خطر <b>aspiration</b>.</li>\n<li><b>Apneic oxygenation</b> بـ <b>nasal cannula</b> على 15 لتر في الدقيقة أثناء الـ <b>laryngoscopy</b>.</li>\n<li><b>Hemodynamic optimization</b>: <b>fluid bolus</b> لو العيان <b>volume responsive</b>، وابدأ أو ظبّط الـ <b>vasopressors</b> قبل الـ <b>induction</b> لو الـ <b>MAP</b> واطي أو على الحد.</li>\n<li><b>Gentle induction</b>: استخدم أدوية أقل تأثير على الـ <b>hemodynamics</b> زي <b>ketamine</b> و<b>ketamine-lidocaine</b> و<b>ketofol</b> و<b>etomidate</b>.</li>\n</ul>\n<h4 class=\"sh\">احتياطات أثناء تركيب أو تغيير أنبوبة في الـ ICU</h4>\n<ul>\n<li>لازم يكون في <b>two persons</b> على الأقل.</li>\n<li><b>Adequate preoxygenation</b>.</li>\n<li>الـ <b>neuromuscular blocker</b> يكون جنبك جاهز. عادةً مش محتاجه في ⁦80%⁩ من الحالات، بس في حالات بيكون منقذ للحياة. خلي الأمبولة جنبك من غير ما تسحبها في السرنجة.</li>\n<li>راجع معدات الإنقاذ <b>BBBSSS</b>: <b>Ambu bag</b>، <b>Bougie</b>، <b>Blades</b> (laryngoscope)، <b>Suction</b>، <b>Stylet</b>، <b>Supraglottic devices</b>.</li>\n<li>ماتديش <b>muscle relaxant</b> غير لما تكون شايف الـ <b>vocal cords</b> ومتأكد إنك تقدر تنبّب أو على الأقل تأكسج العيان.</li>\n<li>لو بتغيّر الأنبوبة، ماتشيلش القديمة غير لما تشوف الـ <b>vocal cords</b> بالـ <b>laryngoscope</b> وتتأكد إنك قادر تدخل الجديدة.</li>\n</ul>\n<h4 class=\"sh\">الـ tracheostomy: الفوايد والمضاعفات</h4>\n<p>الـ <b>tracheostomy</b> بتحتاج في عيان الـ ICU اللي محتاج <b>prolonged airway access</b>، وبتتعمل <b>percutaneously</b> عند السرير أو <b>surgically</b> في الأوضة.</p>\n<p>الفوايد:</p>\n<ul>\n<li><b>Suction</b> أسهل و<b>oral care</b> أحسن من الـ <b>tracheal tube</b>.</li>\n<li>بتقلل <b>laryngeal</b> و<b>vocal cord injuries</b> والـ <b>edema</b> والـ <b>erosions</b>، وبالتالي بتقلل <b>dysphagia</b> و<b>dysphonia</b> والـ <b>aspiration</b> بعد الـ <b>weaning</b>.</li>\n<li>بتحتاج <b>sedation</b> أقل وبتدي <b>better patient comfort</b>.</li>\n<li>بتسمح للعيان يتحرك ويقعد على كرسي وهو على الـ <b>ventilation</b>.</li>\n<li>بتسهّل الـ <b>weaning</b> لما يكون فيه <b>repeated failure</b>، وبتسهّل الرجوع للـ <b>ventilator</b> لو الـ <b>weaning</b> فشل.</li>\n</ul>\n<p>المضاعفات: <b>bleeding</b> — <b>infection</b> — <b>tracheal stenosis</b> على المدى الطويل — <b>dislodgement</b> أو <b>blockage</b> — والتركيب الغلط اللي بيعمل <b>false pathway</b>، وده خطير لأنه بيبوّظ الـ <b>ventilation</b> وبيعمل <b>surgical emphysema</b>.</p>\n<h4 class=\"sh\">إمتى نعمل الـ tracheostomy</h4>\n<p>القاعدة إن الـ <b>tracheostomy</b> بتتعمل لو العيان ما اتعملوش <b>weaning</b> من الـ <b>ventilator</b> لمدة 14 يوم. بس فيه معايير بتخلي الـ <b>early tracheostomy</b> أفضل:</p>\n<ul>\n<li>العيان <b>already intubated for 4 days</b>، وعمرك ما تعمل tracheostomy قبل 4 أيام.</li>\n<li>الحالة <b>unlikely to be resolved within 14 days</b>، زي <b>severe disturbed consciousness level</b> أو <b>severe respiratory failure</b> اللي الـ <b>weaning</b> فيها مش ممكن أو فشل كذا مرة.</li>\n<li>فيه <b>high chance for survival</b>: ماتعملش <b>early tracheostomy</b> في عيان متوقع يموت في أسبوع أو اتنين، زي <b>late metastatic cancer</b> أو <b>profound CNS failure</b> أو <b>severe uncontrolled sepsis</b>.</li>\n</ul>\n<h4 class=\"sh\">حاجات عملية قبل الـ tracheostomy</h4>\n<ul>\n<li>تتعمل والعيان <b>clinically stable</b>: مش على جرعات <b>vasopressors</b> عالية، ومش على <b>ventilatory parameters</b> عالية، ومن غير <b>severe coagulopathy</b>.</li>\n<li><b>Percutaneous dilatational tracheostomy</b> بتفضّل على الـ <b>surgical</b> بشرط <b>low bleeding risk</b>، و<b>expert operator</b>، و<b>favorable anatomy</b>: مش <b>morbid obese</b>، ولا <b>previous tracheostomy</b>، ولا <b>neck radiation</b> أو <b>surgery</b>، ولا <b>cervical trauma</b>، ولا <b>goiter</b>.</li>\n<li>التخطيط وأخذ الـ <b>consent</b> يبدأوا يوم أو اتنين قبل ميعاد العملية، ومعاهم اعتبارات <b>financial</b> و<b>communication</b>.</li>\n</ul>\n<h4 class=\"sh\">الرعاية بعد الـ tracheostomy</h4>\n<p>في الساعات الأولى:</p>\n<ul>\n<li>اتأكد من الوضع: <b>distal end</b> الأنبوبة يكون 4–6 سم فوق الـ <b>carina</b>، واتجنب الربط الواسع أو الضيق، والحركة تكون محدودة بصبع واحد.</li>\n<li>راجع <b>airway pressures</b>، وخلي <b>cuff pressure</b> من 25 لـ 35 <b>cmH2O</b>.</li>\n<li><b>Full equipment</b> للـ <b>urgent oral intubation</b> يكون موجود دايمًا.</li>\n<li>في أول كام ساعة الـ <b>frequent regular suction</b> ضروري، لأن في العادة فيه <b>minor bleeding</b> عند الـ <b>stoma</b> وجو الـ <b>trachea</b>، وده بيسد الأنبوبة بسهولة.</li>\n</ul>\n<p>من يوم 0 لـ 4:</p>\n<ul>\n<li>راقب <b>hemorrhage</b> و<b>infection</b>.</li>\n<li>راقب <b>surgical emphysema</b>، وهي مضاعفة خطيرة، والـ <b>pneumothorax</b>؛ ولو مشكوك فيه: <b>auscultation</b> و<b>X-ray</b>.</li>\n<li><b>Regular suction</b> و<b>dressing</b> و<b>humidification</b>.</li>\n<li><b>Head elevation</b> وخليها في <b>median position</b>.</li>\n<li>ماتشيلش الأنبوبة لأي سبب في أول 4 أيام، عشان تتجنب الـ <b>false track</b>. ولو في ضرورة ملحة للشيل في الفترة دي، ماتحاولش تركبها تاني غير بحضور <b>ENT surgeon</b>.</li>\n<li><b>N.B.</b>: ممكن تستخدم <b>suction catheter</b>، بعد قطع الوصلة الكاوتش، كـ <b>guide</b> للأنبوبة وقت الشيل وإعادة التركيب عشان تتجنب <b>false track</b>، بس الطريقة دي مش بتضمن <b>safe reinsertion</b>، خصوصاً في المراحل الأولى.</li>\n</ul>\n<p>بعد يوم 4:</p>\n<ul>\n<li>غيّر الـ <b>fixation</b> كل يوم أو لو اتوسخت.</li>\n<li>فرّغ الـ <b>cuff</b> بانتظام وقت ما العيان بيتنفس لوحده.</li>\n</ul>\n<h4 class=\"sh\">لو العيان اللي عنده tracheostomy تعب تنفسيًا</h4>\n<ol>\n<li>حاول تمرر <b>suction catheter</b>. لو عدّى بسهولة، دوّر على سبب تاني للتعب بس خد في اعتبارك <b>partial obstruction</b>. ولو الـ <b>catheter</b> مش عادي، انتقل للخطوة اللي بعدها.</li>\n<li>فرّغ الـ <b>cuff</b> و<b>look, listen and feel</b> عند البق والـ <b>tracheostomy opening</b>؛ لو العيان اتحسن، يبقى فيه <b>partial obstruction</b>.</li>\n<li>شيل الأنبوبة و<b>look, listen and feel</b>، وادي <b>oxygen</b> عند البق وعند الـ <b>stoma</b>. لو العيان ماحصلش تحسن والأنبوبة سليمة، غطي الـ <b>stoma</b> واعمل <b>standard oral airway maneuvers</b>: <b>bag and mask</b> — <b>orotracheal intubation</b> — <b>supraglottic devices</b>.</li>\n</ol>\n<p><b>N.B.</b>: لو التعب حصل والعيان موصول بالـ <b>ventilator</b> والـ <b>asynchrony</b> هي السبب المتوقع، زيادة الـ <b>sedation</b> ممكن تحسّن الحالة.</p>\n<h4 class=\"sh\">شيل الـ tracheostomy (decannulation)</h4>\n<p>قبل ما تشيل الـ <b>tracheostomy</b>، لازم العيان يكون:</p>\n<ul>\n<li><b>Weaned</b> من الـ <b>ventilator</b> لمدة 24–48 ساعة متصلة.</li>\n<li><b>Able to cough and swallow</b>.</li>\n<li><b>Not needing frequent suction</b>.</li>\n</ul>\n<p><b>N.B.</b>: رغم إن النقطة دي مش عملية في كل المستشفيات، الـ <b>guidelines</b> بتقترح <b>nasal endoscopy</b> لفحص مكان الـ <b>cuff</b> بحثًا عن <b>secretions</b> وبواقي أكل قبل الـ <b>decannulation</b>.</p>",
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
        },
        {
            "q": "عيان في الـ ICU بقى فجأة عنده acute severe hypoxia مع hypotension. إيه الاحتمالين اللي لازم تفكر فيهم فورًا زي ما الشابتر بيقول؟",
            "opts": [
                "A. massive pulmonary embolism وtension pneumothorax.",
                "B. pneumonia وpleural effusion.",
                "C. bronchial asthma وCOPD.",
                "D. pulmonary edema وARDS."
            ],
            "ans": "A",
            "why": "الشابتر بيقول في خطوة استبعاد الـ obstructive shock، يعني acute severe hypoxia مع hypotension، فكر في احتمالين بس: massive pulmonary embolism وtension pneumothorax، وتفويتهم معناه خسارة العيان.",
            "others": [
                "B — دول من أمراض الـ parenchymal والـ pleural، مش obstructive shock حاد كده.",
                "C — دول lower airway pathology.",
                "D — دول أسباب تانية مش الاحتمالين الحادين المذكورين."
            ]
        },
        {
            "q": "عيان عنده respiratory acidosis، إيه ترتيب الدعم الصح؟",
            "opts": [
                "A. ابدأ بـ simple oxygen mask وبعدها صعّد.",
                "B. ابدأ بـ noninvasive ventilation وبعدها صعّد، ومفيش مكان لـ simple oxygen delivery ولا high-flow nasal cannula.",
                "C. ابدأ بـ high-flow nasal cannula على طول.",
                "D. استنى لحد ما يتحسن لوحده."
            ],
            "ans": "B",
            "why": "السيناريو التالت في خلاصة الشابتر هو الـ respiratory acidosis، وهنا تبدأ بـ noninvasive ventilation وبعدها تصعّد، ومفيش مكان لـ simple oxygen delivery ولا high-flow nasal cannula.",
            "others": [
                "A — دي طريقة الـ hypoxia من غير acidosis.",
                "C — برضه مش مسار الـ acidosis.",
                "D — الـ acidosis محتاجة دعم مش انتظار."
            ]
        },
        {
            "q": "إزاي تفرّق بين مشكلة الأكسجين ومشكلة التهوية في الـ acute respiratory failure؟",
            "opts": [
                "A. بالـ respiratory rate بس.",
                "B. بالـ respiratory acidosis: مفيش acidosis مع مشاكل الأكسجين، وفيه acidosis مع مشاكل التهوية.",
                "C. بالـ chest X-ray بس.",
                "D. بالـ SpO2 بس."
            ],
            "ans": "B",
            "why": "الشابتر بيقول إن failure of gas exchange يا إما impaired oxygenation يا إما impaired ventilation من الـ lower airway، وبتفرق بينهم بالـ respiratory acidosis: مفيش acidosis مع مشاكل الأكسجين، وفيه acidosis مع مشاكل التهوية.",
            "others": [
                "A — الـ RR علامة على زيادة المجهود مش تفريق.",
                "C — التصوير بيشوف الـ parenchymal والـ pleural.",
                "D — الـ SpO2 بيقيس الأكسجين مش التهوية."
            ]
        },
        {
            "q": "في التشخيص بالـ ultrasound للـ pneumothorax، إيه اللي يأكد التشخيص 100%؟",
            "opts": [
                "A. وجود B lines.",
                "B. وجود lung point.",
                "C. وجود pleural sliding.",
                "D. وجود consolidation."
            ],
            "ans": "B",
            "why": "الشابتر بيقول لو مفيش lung sliding تسأل على lung point: لو موجود فالـ pneumothorax مؤكدة 100%، ولو مش موجود تطلب CT أو X-ray. أما وجود B lines أو pleural sliding فبيستبعد الـ pneumothorax.",
            "others": [
                "A — B lines بتستبعد الـ pneumothorax.",
                "C — الـ sliding بيستبعده.",
                "D — الـ consolidation من الـ real images اللي بتستبعد الـ pneumothorax."
            ]
        }
    ]
        ,"cards": [
        {
            "q": "إمتى تستخدم الـ basic airway maneuvers وأمثلتها؟",
            "a": "لما المشكلة تكون upper airway obstruction بس، وهي head tilt–chin lift أو jaw thrust، مع nasopharyngeal أو oropharyngeal airway."
        },
        {
            "q": "دواعي الـ tracheal intubation الأساسية؟",
            "a": "Respiratory failure بنوعيه (hypoxemic بفشل رغم الوسائل غير التداخلية، وhypercapnic بـ pH أقل من 7.25 مع PaCO2 عالي)، والـ excessive work of breathing كـ impending failure، وعدم القدرة على الحفاظ على الـ airway patency زي انسداد علوي متزايد أو GCS أقل من 8."
        },
        {
            "q": "علامات الـ impending respiratory exhaustion؟",
            "a": "استخدام accessory respiratory muscles، وparadoxical breathing، وrespiratory rate أكتر من 35 في الدقيقة، وdiaphoresis، وaltered mentation."
        },
        {
            "q": "ترتيب تصعيد الأكسجين في الشابتر؟",
            "a": "simple mask، ثم high-flow O2 mask، ثم non-rebreathing mask، ثم high-flow nasal cannula، ثم NIPPV، ثم invasive mechanical ventilation، وأخيرًا ECMO، مع استهداف SpO2 أكتر من 90% وRR أقل من 30."
        },
        {
            "q": "الاحتمالين اللي لازم تستبعدهم في obstructive shock؟",
            "a": "massive pulmonary embolism وtension pneumothorax، والـ fatal PE ممكن يتلقط بـ bedside echocardiography، والتشخيص الدقيق للـ PE بـ CT pulmonary angiography."
        },
        {
            "q": "إزاي تختار أداة التصوير في أمراض الـ pleural والـ parenchymal؟",
            "a": "العيان المستقر ياخد CT، وغير المستقر bedside X-ray أو lung ultrasound، والاختيار بيعتمد كمان على الإمكانيات في الوحدة، يعني الـ equipment ومهارات الأطباء."
        },
        {
            "q": "أدوات تشخيص سبب الـ respiratory failure؟",
            "a": "clinical examination (history وauscultation وpattern of breathing وفحص lower limbs)، وarterial blood gases، والـ imaging (chest X-ray وCT وultrasound)، وventilator mechanics في العيان المتنبب (lung compliance وairway resistance)."
        },
        {
            "q": "خطوات التشخيص بالترتيب في الشابتر؟",
            "a": "Detect and manage rapidly lethal emergencies، ثم البحث عن lower airway pathology، ثم pleural وlung parenchymal pathologies بالتصوير، ثم تقييم احتمال الـ venous thromboembolism، وأخيرًا localized obstructive pathology زي mucus plug بالـ bronchoscopy."
        },
        {
            "q": "الـ basic rules للتشخيص في الشابتر؟",
            "a": "أمراض الـ parenchymal والـ pleural عمرها ما تتشخص من غير imaging، والتقييم المثالي للـ acute respiratory failure لازم يشمل تصوير ويفضل CT مع ultrasound أو X-ray كبديل، والـ normal non-contrast imaging معناها سبب vascular زي thromboembolism أو acute airway pathology."
        },
        {
            "q": "السيناريوهات التلاتة لتصعيد الدعم التنفسي؟",
            "a": "hypoventilation من central depression أو upper airway obstruction: invasive ventilation من الأول لأنها emergency. hypoxia و/أو increased work of breathing من غير acidosis: تصعيد الأكسجين من simple O2 لحد ECMO. respiratory acidosis: noninvasive ventilation أولًا ثم تصعيد."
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
     "html": "<h4 class=\"sh\">إزاي تتعامل مع الـ acute respiratory failure</h4>\n<p>التعامل العملي مع الـ <b>acute respiratory failure</b> بيمشي على تلات خطوات أساسية:</p>\n<ol>\n<li><b>Rapid stabilization</b> للحالات اللي بتهدد الحياة فورًا: <b>airway obstruction</b>، أو <b>acute hypoventilation</b>، أو <b>obstructive shock</b>.</li>\n<li>تحديد <b>the cause</b>، يعني السبب، عن طريق الـ <b>etiological classification</b>.</li>\n<li>فهم الـ <b>pathophysiology</b>، يعني الميكانيزم اللي بيعمل الفشل.</li>\n</ol>\n<p>والخطوتين التانية والتالتة بيمشوا <b>in parallel</b>، يعني مع بعض. تحديد الـ <b>etiology</b>، زي <b>infection</b> أو <b>congestion</b> أو <b>pneumothorax</b>، بيوصلك للـ <b>causative management</b>، يعني علاج السبب. وفهم الـ <b>pathophysiology</b>، زي <b>shunt</b> أو <b>dead space</b> أو <b>hypoventilation</b>، بيوجّه اختيار طريقة الـ <b>respiratory support</b>: <b>simple oxygen therapy</b> أو <b>non-invasive ventilation</b> أو <b>invasive ventilation</b>.</p>\n<h4 class=\"sh\">ليه فهم الـ pathophysiology مهم</h4>\n<p>خد مثالين لعيانين عندهم <b>acute postoperative hypoxemia</b>. العيان <b>A</b> عنده نقص أكسجين بسبب <b>residual effect</b> من <b>narcotic</b> أو <b>neuromuscular blocking drugs</b>، يعني مخدر أو مرخي لسه بيأثر. والعيان <b>B</b> عنده نقص أكسجين بسبب <b>parenchymal lung injury</b> من <b>massive transfusion</b>.</p>\n<p>السؤال: هل إضافة أكسجين بقناع بسيط أو <b>venturi mask</b> تنفع كأول خطة في الاتنين؟ الإجابة: لا. لأن سبب الـ <b>hypoxia</b> في العيان <b>A</b> هو <b>hypoventilation</b>، يعني تهوية ناقصة، وفي العيان <b>B</b> هو <b>parenchymal lung pathology</b> بتأثر على <b>gas diffusion</b>. فإضافة الأكسجين خطوة مفيدة كبداية في العيان <b>B</b>، لكنها <b>useless</b> في العيان <b>A</b>، واللي محتاج <b>positive pressure ventilation</b> لحد ما سبب الـ <b>hypoventilation</b> يتشخص ويتعالج.</p>\n<h4 class=\"sh\">التقسيم حسب السبب (etiological classification)</h4>\n<ol>\n<li><b>Neuromuscular pathology</b> اللي بتعمل <b>hypoventilation</b>: <b>central depression</b> لمركز التنفس زي الأدوية، أو <b>neurologic disorders</b> زي <b>spinal cord injury</b> و<b>peripheral nerve disorders</b>، أو <b>neuromuscular disorders</b> زي <b>myasthenia gravis</b> و<b>overdose of muscle relaxants</b>.</li>\n<li><b>Upper airway pathology</b> والـ <b>obstruction</b>.</li>\n<li><b>Lower airway pathology</b>، يعني مشاكل الـ <b>bronchial tree</b>.</li>\n<li><b>Pleural pathology</b> زي <b>pleural effusion</b> و<b>pneumothorax</b>.</li>\n<li><b>Parenchymal lung disease</b> زي <b>congestion</b> و<b>infection</b>.</li>\n<li><b>Vascular occlusion</b> زي <b>venous thromboembolism</b>.</li>\n</ol>\n<h4 class=\"sh\">التقسيم حسب الميكانيزم (pathophysiological classification)</h4>\n<ol>\n<li><b>Alveolar hypoventilation</b>، وبتشمل كل مشاكل <b>extrapulmonary</b> والـ <b>upper airway</b>.</li>\n<li><b>Obstructive lung disease</b>، وبتشمل أمراض الـ <b>lower airway</b>.</li>\n<li><b>Restrictive lung disease</b>، وبتشمل معظم أمراض الـ <b>pleural</b> والـ <b>lung parenchymal</b>.</li>\n<li><b>Dead space</b>، زي الـ <b>venous thromboembolism</b>.</li>\n</ol>\n<p>وبشكل عام الـ <b>acute respiratory failure</b> إما <b>alveolar hypoventilation</b>، سواء سببها <b>central</b> أو <b>peripheral</b>، وإما <b>disorders of gas diffusion</b> بسبب <b>shunt</b> أو <b>dead space</b>. وعلى كده بنقسمها نوعين أساسيين.</p>\n<h4 class=\"sh\">النوع الأول والنوع التاني</h4>\n<p><b>Type I respiratory failure</b>: بيشمل <b>disorders of gas diffusion</b>، يعني <b>restrictive lung disease</b> اللي بتعمل <b>shunt</b>، وبيتميز بـ <b>hypoxia</b>.</p>\n<p><b>Type II respiratory failure</b>: بيشمل <b>advanced obstructive disorders</b> و<b>massive dead space</b> و<b>alveolar hypoventilation</b>، وبيتميز بـ <b>hypoxia</b> و<b>hypercarbia</b> مع بعض.</p>\n<p>وهنا <b>keynote</b> مهم: مشاكل <b>gas diffusion</b> زي الـ <b>shunt</b> بتعمل <b>hypoxia without hypercarbia</b>، لأن <b>CO2</b> قدرته على الانتشار <b>20 times</b> أكتر من <b>O2</b>. وعشان كده مشاكل الانتشار عادةً بتبقى معاها <b>hypocarbia</b> بسبب زيادة <b>respiratory rate</b>.</p>\n<p>وبالمقابل: أي وقت تلاقي <b>increased CO2</b> مع <b>respiratory acidosis</b>، فكر في <b>alveolar hypoventilation</b> أو <b>advanced obstructive airway disorder</b>، وأمراض الـ <b>parenchymal lung</b> بتبقى <b>unlikely</b>، زي <b>congestion</b> و<b>ARDS</b> و<b>consolidation</b> والمشاكل <b>pleural</b>.</p>\n<h4 class=\"sh\">إزاي الـ pathophysiology بيغيّر خطة العلاج</h4>\n<p><b>Type I failure</b>، يعني مشكلة <b>gas diffusion</b> بتعمل <b>hypoxia</b>، بتدعمها في الأول بزيادة نسبة الأكسجين: <b>simple mask</b>، بعدها <b>higher flow masks</b>، بعدها <b>high-flow nasal cannula</b>. ولو الأكسجين البسيط ماثبّتش العيان، تنتقل لـ <b>positive pressure ventilation</b>، <b>non-invasive</b> في الأول وبعدها <b>invasive</b>.</p>\n<p><b>Type II failure</b>، يعني <b>alveolar hypoventilation</b> والمراحل المتقدمة من <b>obstructive lung disorders</b>، <b>does not benefit</b> من زيادة نسبة الأكسجين، والعلاج الفعّال فيها <b>positive pressure ventilation</b>، سواء <b>invasive</b> أو <b>non-invasive</b>. والـ <b>advanced obstructive lung disease</b> مع <b>respiratory acidosis</b> تبدأ فيها بـ <b>non-invasive ventilation</b>، ومفيش مكان لـ <b>simple oxygen therapy</b>. أما <b>alveolar hypoventilation</b>، سواء <b>central</b> أو <b>peripheral respiratory depression</b>، فبتاخد <b>invasive ventilation</b> من الأول.</p>\n<h4 class=\"sh\">الخطوط الأساسية للعلاج الأولي</h4>\n<ol>\n<li><b>Detect and control</b> بسرعة للحالات <b>rapidly lethal</b>.</li>\n<li>توفير طريقة <b>support</b> تضمن <b>adequate gas exchange</b>.</li>\n<li>تشخيص السبب وبدء علاجه.</li>\n</ol>\n<p>والـ <b>rapidly lethal pathologies</b> هي: <b>upper airway obstruction</b>، و<b>acute hypoventilation</b>، و<b>obstructive shock</b>، واللي معناه <b>tension pneumothorax</b> و<b>massive venous thromboembolism</b>.</p>\n<p>أما طرق الدعم فبتترتب كده: <b>simple oxygen supplementation</b> عن طريق الفم أو الأنف، بعدها <b>high flow masks</b> زي <b>venturi masks</b>، بعدها <b>high-flow nasal cannula</b>، بعدها <b>noninvasive positive pressure ventilation</b> عن طريق <b>CPAP mask</b>، بعدها <b>invasive positive pressure ventilation</b> عن طريق <b>tracheal tube</b>، وأخيرًا <b>extracorporeal membrane oxygenation</b> يعني <b>ECMO</b>.</p>\n<p>وأدوات تشخيص السبب: <b>clinical examination</b>، يعني <b>history</b> و<b>auscultation</b> و<b>pattern of breathing</b> وفحص <b>lower limbs</b>، و<b>arterial blood gases</b>، والـ <b>imaging</b>: <b>chest X-ray</b> و<b>CT</b> و<b>ultrasound</b>، وأخيرًا <b>ventilator mechanics</b> في العيان المتنبب، يعني <b>lung compliance</b> و<b>airway resistance</b>.</p>\n<h4 class=\"sh\">الخطوات بالترتيب في التشخيص</h4>\n<ol>\n<li><b>Detect and manage rapidly lethal emergencies</b>، وفيها تلات حاجات: <b>a</b>) اتأكد إن الـ <b>upper airway</b> مفتوح و<b>patent</b>، ودي أول حاجة في أي عيان بيهبط. <b>b</b>) استبعد الـ <b>hypoventilation</b>، وهي بتحصل في <b>central respiratory depression</b> و<b>spinal cord injuries</b> و<b>neuromuscular disorders</b>، ومصدر قلق خاص في الـ <b>postoperative</b> بسبب عدم اكتمال الإفاقة وتأثير أدوية التخدير. <b>c</b>) استبعد الـ <b>obstructive shock</b>، يعني <b>acute severe hypoxia</b> مع <b>hypotension</b>، وساعتها فكر في احتمالين بس: <b>massive pulmonary embolism</b> و<b>tension pneumothorax</b>، وتفويتهم معناه خسارة العيان. الـ <b>pulmonary embolism</b> مش بيتشخص بدقة غير بـ <b>CT pulmonary angiography</b>، لكن الـ <b>fatal pulmonary embolism</b> ممكن يتلقط بـ <b>bedside echocardiography</b>. والـ <b>tension pneumothorax</b> ليها سيناريو خاص، لأنها بتحصل في العيان المتنبب، خصوصاً عيان الـ <b>ARDS</b> اللي ضغوط الشهيق عنده بتتجاوز الـ <b>protective lung strategy</b>.</li>\n<li><b>Search for lower airway pathology</b>، وعلامتها <b>wheezy</b> أو <b>silent chest</b>. وبتتلقط بالـ <b>auscultation</b> و/أو بـ <b>pattern of respiratory effort</b>، يعني مجهود الزفير واستخدام <b>accessory expiratory muscles</b> زي عضلات البطن. ونقطة مهمة: الـ <b>severe bronchospasm</b> ممكن تظهر بـ <b>SILENT chest</b>، وده بيلخبط التشخيص، والتشخيص ساعتها بيعتمد على <b>accessory expiratory effort</b> و<b>increased CO2</b>.</li>\n<li><b>Search for pleural and lung parenchymal pathologies</b>، وهنا الـ <b>lung imaging</b> أساسي. واختيار أداة التصوير بيعتمد على استقرار العيان وعلى الإمكانيات في الوحدة: <b>equipment</b> و<b>physician skills</b>. العيان المستقر ياخد <b>CT</b>، وغير المستقر <b>bedside X-ray</b> أو <b>lung ultrasound</b>.</li>\n<li>لو كل ده سلبي، <b>evaluate the possibility of venous thromboembolism</b>. والمشكلة الأساسية إن تشخيصها الدقيق محتاج <b>CT pulmonary angiography</b> أو <b>V/Q scan</b>. وكل أنظمة الـ <b>clinical scoring</b> للـ <b>pulmonary embolism</b> كويسة كـ <b>negative</b> ومش كويسة كـ <b>positive</b>، يعني بتستخدم لاستبعاد العيان مش لتأكيد التشخيص. والبحث عن <b>pulmonary embolism</b> ضروري لما التصوير الأولي يوريك مفيش مشكلة <b>parenchymal</b> ولا <b>pleural</b>.</li>\n<li>لو كل الخطوات دي فشلت، حتى مع <b>CT pulmonary angiography</b>، فآخر سبب محتمل هو <b>localized obstructive pathology</b> في الـ <b>bronchial tree</b>، زي <b>mucus plug</b>، والـ <b>bronchoscopy</b> بتساعد في تشخيصها.</li>\n</ol>\n<h4 class=\"sh\">التشخيص بالـ ultrasound</h4>\n<p>الـ <b>ultrasound-based approach</b> بيمشي بنفس الترتيب: <b>evaluate for congestion</b>، ولو لقيت <b>effusion</b> أو <b>B lines</b> فالنتيجة <b>interstitial syndrome</b>، يعني <b>congestion</b> أو <b>ARDS</b>. بعدها <b>evaluate for consolidation</b>، ولو لقيت <b>hepatization</b> فالـ <b>consolidation</b> متأكد. بعدها <b>evaluate for pneumothorax</b>: لو في <b>B lines</b> فالـ <b>pneumothorax</b> مستبعدة، ولو في <b>real images</b> زي <b>effusion</b> أو <b>consolidation</b> فمستبعدة <b>⁦100%⁩</b>، ولو في <b>clear pleural sliding</b> يبقى مش pneumothorax، ولو مفيش sliding تسأل على <b>lung point</b>: لو موجود فالـ <b>pneumothorax</b> مؤكدة <b>⁦100%⁩</b>، ولو مش موجود تطلب <b>CT</b> أو <b>X-ray</b>. وأخيرًا لو مفيش أي <b>abnormality</b>، فكر في <b>pulmonary embolism</b> أو <b>obstructive airway disorders</b>.</p>\n<p>وملاحظتين: الـ <b>mixed pathologies</b> بتتجمع مع بعض بشكل شائع، والـ <b>deep parenchymal lesions</b> زي الـ <b>consolidation</b> ممكن ماتبانش بالـ <b>ultrasound</b>.</p>\n<p>وفي <b>basic rules</b> للتشخيص: أمراض الـ <b>parenchymal</b> والـ <b>pleural</b> عمرها ما تتشخص من غير <b>imaging</b>. والتقييم المثالي للـ <b>acute respiratory failure</b> لازم يشمل تصوير، ويفضل <b>CT chest</b> مع <b>ultrasound</b>، أو <b>X-ray</b> كبديل. والـ <b>normal non-contrast imaging</b> في عيان عنده <b>acute respiratory failure</b> معناها إن السبب إما <b>vascular pathology</b> زي <b>thromboembolism</b>، أو <b>acute airway pathology</b>.</p>\n<h4 class=\"sh\">خلاصة الدعم التنفسي</h4>\n<p>الـ <b>summarized supportive management</b> بيسأل تلات أسئلة بالترتيب. السؤال الأول: إيه هي المشكلة الحالية؟ لو المشكلة <b>increased work of breathing</b>، العلامات <b>tachypnea</b> واستخدام <b>accessory muscles</b>. ولو المشكلة <b>failure of gas exchange</b>، يا إما <b>impaired oxygenation</b> يا إما <b>impaired ventilation</b> من الـ <b>lower airway</b>، وبتفرق بينهم بالـ <b>respiratory acidosis</b>: مفيش acidosis مع مشاكل الأكسجين، وفيه acidosis مع مشاكل التهوية. ولو المشكلة <b>hypoventilation</b>، فسببها <b>neuromuscular</b> أو <b>upper airway pathology</b>.</p>\n<p>السؤال التاني: إيه هو الدعم الأولي؟ بتصعّد الأكسجين مستهدفًا <b>SpO2</b> أكتر من ⁦90%⁩ و<b>RR</b> أقل من 30 في الدقيقة، وده بالترتيب: <b>simple mask</b>، بعدها <b>high-flow O2 mask</b>، بعدها <b>non-rebreathing mask</b>، بعدها <b>high flow nasal cannula</b>، بعدها <b>NIPPV</b> مستهدفة <b>SpO2</b> أكتر من ⁦90%⁩ و<b>pH</b> طبيعي، بعدها <b>invasive mechanical ventilation</b> وأخيرًا <b>ECMO</b>. أما الـ <b>hypoventilation</b> فتروح على طول لـ <b>invasive mechanical ventilation</b>.</p>\n<p>والسؤال التالت: إزاي تصعّد الدعم؟ والخلاصة تلات سيناريوهات. السيناريو الأول <b>hypoventilation</b>، سواء <b>central respiratory depression</b> أو <b>upper airway obstruction</b>، والعلاج <b>invasive ventilation</b> من الأول لأنها <b>emergency</b>. السيناريو التاني <b>hypoxia</b> و/أو <b>increased work of breathing</b> من غير <b>respiratory acidosis</b>، وهنا تصعّد دعم الأكسجين من <b>simple O2 supplementation</b> لحد <b>ECMO</b>. والسيناريو التالت <b>respiratory acidosis</b>، وهنا تبدأ بـ <b>noninvasive ventilation</b> وبعدها تصعّد، ومفيش مكان لـ <b>simple oxygen delivery</b> ولا <b>high-flow nasal cannula</b>.</p>",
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
        },
        {
            "q": "عيانان عندهم acute postoperative hypoxemia: واحد بسبب residual neuromuscular blocking drugs والتاني بسبب parenchymal lung injury بعد massive transfusion. إيه الصح عن الأكسجين بالقناع البسيط كأول خطة؟",
            "opts": [
                "A. ينفع في الاتنين.",
                "B. ينفع كبداية في عيان الـ parenchymal، لكنه useless في عيان الـ hypoventilation اللي محتاج positive pressure ventilation.",
                "C. مينفعش في الاتنين.",
                "D. ينفع في عيان الـ hypoventilation بس."
            ],
            "ans": "B",
            "why": "الشابتر بيقول إن إضافة الأكسجين خطوة مفيدة كبداية في العيان اللي عنده parenchymal lung pathology بتأثر على gas diffusion، لكنها useless في العيان اللي سبب الـ hypoxia عنده hypoventilation، واللي محتاج positive pressure ventilation لحد ما السبب يتشخص ويتعالج.",
            "others": [
                "A — السبب مختلف فالتعامل مختلف.",
                "C — مفيد في الـ parenchymal.",
                "D — العكس."
            ]
        },
        {
            "q": "عيان عنده hypoxia من غير hypercarbia. إيه التفسير زي ما الشابتر بيقول؟",
            "opts": [
                "A. مشاكل الـ gas diffusion زي الـ shunt، لأن قدرة CO2 على الانتشار 20 ضعف O2، فمشاكل الانتشار بتبقى معاها hypocarbia بسبب زيادة respiratory rate.",
                "B. alveolar hypoventilation.",
                "C. advanced obstructive airway disease.",
                "D. massive dead space."
            ],
            "ans": "A",
            "why": "الـ keynote في الشابتر إن مشاكل gas diffusion زي الـ shunt بتعمل hypoxia without hypercarbia لأن CO2 قدرته على الانتشار 20 مرة أكتر من O2، وعشان كده مشاكل الانتشار عادة بتبقى معاها hypocarbia بسبب زيادة respiratory rate.",
            "others": [
                "B — دي بتعمل hypercarbia.",
                "C — دي من أسباب Type II.",
                "D — الـ dead space من أسباب Type II كمان."
            ]
        },
        {
            "q": "إمتى تشك في alveolar hypoventilation أو advanced obstructive airway disorder بدل أمراض الـ parenchymal؟",
            "opts": [
                "A. لما تلاقي SpO2 واطية بس.",
                "B. لما تلاقي increased CO2 مع respiratory acidosis.",
                "C. لما تلاقي hypocarbia.",
                "D. لما تلاقي chest X-ray فيه consolidation."
            ],
            "ans": "B",
            "why": "الشابتر بيقول أي وقت تلاقي increased CO2 مع respiratory acidosis، فكر في alveolar hypoventilation أو advanced obstructive airway disorder، وأمراض الـ parenchymal زي congestion وARDS وconsolidation والمشاكل pleural بتبقى unlikely.",
            "others": [
                "A — دي مش تفريق كافي.",
                "C — الـ hypocarbia بتترافق مع مشاكل الانتشار.",
                "D — الـ consolidation من أمراض الـ parenchymal."
            ]
        },
        {
            "q": "عيان عنده alveolar hypoventilation بسبب central respiratory depression، إيه الدعم التنفسي المناسب؟",
            "opts": [
                "A. simple oxygen therapy.",
                "B. high-flow nasal cannula.",
                "C. invasive mechanical ventilation من الأول.",
                "D. استنى ونراقب."
            ],
            "ans": "C",
            "why": "الشابتر بيقول إن الـ alveolar hypoventilation، سواء central أو peripheral respiratory depression، بتاخد invasive ventilation من الأول، لأنها emergency، ومفيش مكان لـ simple oxygen therapy ولا high-flow nasal cannula في المسار ده.",
            "others": [
                "A — مش كافي في hypoventilation.",
                "B — برضه مش المسار الصح.",
                "D — الحالة مهددة للحياة."
            ]
        }
    ]
        ,"cards": [
        {
            "q": "الخطوات التلاتة في التعامل مع الـ acute respiratory failure؟",
            "a": "Rapid stabilization للحالات المهددة فورًا (airway obstruction أو acute hypoventilation أو obstructive shock)، وتحديد السبب بالـ etiological classification، وفهم الـ pathophysiology اللي بيوجه اختيار الدعم."
        },
        {
            "q": "الـ etiological classification للـ acute respiratory failure؟",
            "a": "Neuromuscular pathology (central depression أو neurologic أو neuromuscular)، وUpper airway pathology، وLower airway pathology، وPleural pathology، وParenchymal lung disease، وVascular occlusion زي venous thromboembolism."
        },
        {
            "q": "الـ pathophysiological classification؟",
            "a": "Alveolar hypoventilation (كل مشاكل extrapulmonary والـ upper airway)، وObstructive lung disease (الـ lower airway)، وRestrictive lung disease (معظم أمراض الـ pleural والـ parenchymal)، وDead space زي venous thromboembolism."
        },
        {
            "q": "Type I وType II respiratory failure؟",
            "a": "Type I يشمل disorders of gas diffusion زي restrictive lung disease اللي بتعمل shunt وبيتميز بـ hypoxia. Type II يشمل advanced obstructive disorders وmassive dead space وalveolar hypoventilation وبيتميز بـ hypoxia وhypercarbia مع بعض."
        },
        {
            "q": "ليه مشاكل الانتشار بتعمل hypoxia من غير hypercarbia؟",
            "a": "لأن قدرة CO2 على الانتشار 20 ضعف O2، وعشان كده مشاكل الانتشار عادة بتبقى معاها hypocarbia بسبب زيادة respiratory rate."
        },
        {
            "q": "علامة الـ hypercarbia مع acidosis بتوجهك لإيه؟",
            "a": "لـ alveolar hypoventilation أو advanced obstructive airway disorder، وأمراض الـ parenchymal زي congestion وARDS وconsolidation والمشاكل pleural بتبقى unlikely."
        },
        {
            "q": "إزاي الـ pathophysiology بيغير خطة العلاج في Type I؟",
            "a": "زيادة نسبة الأكسجين بالتدريج: simple mask ثم higher flow masks ثم high-flow nasal cannula، ولو الأكسجين البسيط ماثبتش العيان ننتقل لـ positive pressure ventilation، non-invasive أولًا ثم invasive."
        },
        {
            "q": "إزاي الـ pathophysiology بيغير خطة العلاج في Type II؟",
            "a": "زيادة نسبة الأكسجين مش بيفيد، والعلاج الفعال positive pressure ventilation. الـ advanced obstructive disease مع acidosis تبدأ بـ non-invasive ventilation ومفيش مكان لـ simple oxygen، والـ alveolar hypoventilation تاخد invasive ventilation من الأول."
        },
        {
            "q": "الـ rapidly lethal pathologies التلاتة؟",
            "a": "Upper airway obstruction، وacute hypoventilation، وobstructive shock اللي معناه tension pneumothorax وmassive venous thromboembolism."
        },
        {
            "q": "ترتيب طرق الدعم التنفسي من الأبسط للأعقد؟",
            "a": "simple oxygen supplementation، ثم high flow masks زي venturi masks، ثم high-flow nasal cannula، ثم noninvasive positive pressure ventilation بـ CPAP mask، ثم invasive positive pressure ventilation بـ tracheal tube، وأخيرًا ECMO."
        },
        {
            "q": "الـ basic rules التشخيصية في الشابتر؟",
            "a": "أمراض الـ parenchymal والـ pleural عمرها ما تتشخص من غير imaging، والتقييم المثالي للـ acute respiratory failure لازم يشمل تصوير ويفضل CT مع ultrasound أو X-ray كبديل، والـ normal non-contrast imaging معناها سبب vascular أو acute airway pathology."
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
     "html": "<h4 class=\"sh\">Acute severe asthma (status asthmaticus)</h4>\n<p><b>Step 1: immediate assessment</b>. قيّم شدة الحالة وعلامات الـ <b>impending respiratory failure</b>، يعني الفشل التنفسي اللي جاي: <b>severe dyspnea</b> أو عدم القدرة على الكلام، و<b>RR</b> أكتر من 30 في الدقيقة، واستخدام <b>accessory muscles</b>، و<b>silent chest</b> يعني صدر ساكت، و<b>SpO2</b> أقل من ⁦90%⁩، و<b>rising PaCO2</b> اللي بيعمل <b>respiratory acidosis</b>، وتغير في <b>mental status</b>.</p>\n<p><b>Step 2: initial medical therapy</b>. الأكسجين مستهدف <b>SpO2</b> من 94 لـ ⁦98%⁩. والـ <b>bronchodilators</b>: <b>nebulized short-acting β2 agonists</b>، بالـ <b>nebulizer</b> 2.5 لـ 5 مجم كل 20 دقيقة، أو <b>continuous nebulizer</b> 5 لـ 10 مجم في الساعة في الحالات الـ <b>refractory</b>، أو <b>metered-dose inhaler (MDI)</b> من 4 لـ 10 بخات في الساعة. و<b>ipratropium bromide</b> ممكن يتضاف في الهجمات الشديدة 0.5 مجم كل 20 دقيقة. والـ <b>systemic corticosteroids</b>: <b>IV methylprednisolone</b> أو <b>oral prednisone</b>.</p>\n<p><b>Step 3: adjunctive therapies</b> لو الاستجابة للعلاج الأولي مش كافية: <b>IV magnesium sulfate</b> 2 جم، و<b>ketamine</b> للـ <b>sedation</b> والـ <b>bronchodilation</b>، و<b>epinephrine</b> لو في شك في <b>anaphylaxis</b>.</p>\n<p><b>Step 4: escalation of respiratory support</b>. الـ <b>non-invasive ventilation</b> عادةً <b>not effective</b> في الربو، وممكن تتجرب بحذر في العيان المتعاون. ودواعي التنبيب: <b>refractory hypoxemia</b> أو <b>respiratory acidosis</b>، و<b>respiratory exhaustion</b>، وتغير الـ <b>mental status</b>، و<b>hemodynamic instability</b>.</p>\n<p><b>Step 5: mechanical ventilation strategy</b>. الهدف الأساسي منع الـ <b>dynamic hyperinflation</b>، يعني فرط الانتفاخ الديناميكي. والإعدادات: <b>tidal volume</b> من 6 لـ 8 مل/كجم، و<b>low respiratory rate</b>، و<b>long expiratory time</b> بنسبة <b>I:E</b> لحد 1:4، و<b>minimal external PEEP</b>، وقبول <b>permissive hypercapnia</b> بشرط إن الـ <b>pH</b> 7.20 أو أكتر. وممكن تحتاج <b>deep sedation</b> وأحيانًا <b>neuromuscular blockade</b>.</p>\n<p><b>Step 6: rescue therapies</b> للحالات الـ <b>refractory</b>: <b>continuous ketamine infusion</b>، و<b>extracorporeal membrane oxygenation (ECMO)</b>.</p>\n<h4 class=\"sh\">Acute exacerbation of COPD (AECOPD)</h4>\n<p><b>Step 1: initial assessment</b>. العلامات اللي بتقول إن التدهور شديد: <b>marked dyspnea</b>، وزيادة <b>work of breathing</b>، و<b>hypoxemia</b>، و<b>hypercapnia</b> مع <b>respiratory acidosis</b>، وتغير في <b>mental status</b>.</p>\n<p><b>Step 2: initial medical therapy</b>. الأكسجين <b>controlled</b> مستهدف <b>SpO2</b> من 88 لـ ⁦92%⁩، والـ <b>higher SpO2</b> لازم تتجنب. والـ <b>bronchodilators</b>: <b>short-acting β2 agonists</b> زي <b>salbutamol</b>، بالـ <b>nebulizer</b> 2.5 مجم كل 20 دقيقة لتلات جرعات وبعدها 2.5 مجم كل 4 ساعات، أو <b>MDI</b> من 2 لـ 4 بخات كل 20 دقيقة وبعدها كل 4 ساعات. و<b>short-acting anticholinergics</b> زي <b>ipratropium</b> 0.5 مجم كل 4 لـ 6 ساعات. والـ <b>systemic corticosteroids</b>: <b>prednisone</b> 40 مجم يوميًا لمدة 5 أيام.</p>\n<p><b>Step 3: antibiotics</b>. دواعيه: زيادة <b>sputum purulence</b> مع <b>dyspnea</b>، أو زيادة حجم البلغم، أو لو العيان احتاج <b>mechanical ventilation</b>. والميكروبات الشائعة: <b>Haemophilus influenzae</b>، و<b>Streptococcus pneumoniae</b>، و<b>Moraxella catarrhalis</b>.</p>\n<p><b>Step 4: non-invasive ventilation</b>، وهي <b>first-line support</b>. دواعيها: <b>respiratory acidosis</b> بـ <b>pH</b> 7.35 أو أقل مع <b>PaCO2</b> أكتر من 45، أو <b>severe dyspnea</b> مع زيادة <b>work of breathing</b>. وموانعها: عدم القدرة على حماية الـ <b>airway</b>، أو <b>severe agitation</b>، أو <b>hemodynamic instability</b>.</p>\n<p><b>Step 5: indications for intubation</b>: فشل الـ <b>NIV</b> في تصحيح الـ <b>hypoxemia</b> أو الـ <b>respiratory acidosis</b> أو زيادة <b>work of breathing</b>، أو عيان <b>uncooperative</b> أو <b>unconscious</b>، أو <b>cardiopulmonary arrest</b>.</p>\n<p><b>Step 6: mechanical ventilation strategy</b>. الهدف تقليل الـ <b>air trapping</b> والـ <b>dynamic hyperinflation</b>. والمبادئ: <b>low respiratory rate</b>، و<b>tidal volume</b> من 6 لـ 8 مل/كجم، و<b>prolonged expiratory time</b>، و<b>moderate external PEEP</b>، وقبول <b>permissive hypercapnia</b> بشرط <b>pH</b> 7.20 أو أكتر.</p>\n<h4 class=\"sh\">Management of ARDS</h4>\n<p>الـ <b>ARDS</b> بيمشي على مسار من خمس خطوات، وأول خطوة هي الـ <b>basic management</b>. لو العيان <b>improving</b> يبقى تتابع وتخطط لتقليل الدعم. ولو <b>not improving</b> تسأل السؤال التاني: هل في <b>asynchrony</b>؟</p>\n<p>الـ <b>Box 1: basic management</b>: <b>conservative fluid management</b>، و<b>TV</b> من 4 لـ 8 مل/كجم مع <b>PP</b> أقل من 30 سم ماء، و<b>driving pressure</b> أقل من 15 سم ماء، وضبط الـ <b>PEEP</b> بجداول <b>PEEP/FiO2</b> أو بـ <b>lung mechanics</b>، وفي الـ <b>asymmetrical consolidation</b> تفكر تنيم العيان على الـ <b>dependent position</b> للرئة السليمة.</p>\n<p>لو في <b>asynchrony</b>، الـ <b>Box 2</b> بيقول: <b>deep sedation</b>، وحسب النوع: <b>auto-trigger</b> تعالج بفحص الـ <b>sensitivity</b> وتنظيف الإفرازات، و<b>ineffective trigger</b> تفحص الـ <b>sensitivity</b> والـ <b>auto-PEEP</b>، و<b>double triggering</b> تزيد الـ <b>TV</b> أو وقت الشهيق، و<b>air hunger</b> تختار <b>variable flow</b> أو <b>autoflow</b> أو تزود تدفق الشهيق. وبعد كده تسأل: هل في <b>severe ARDS</b> بـ <b>PF ratio</b> أقل من 150 أو <b>pH</b> أقل من 7.25؟ لو لأ، تفضل تتابع. ولو أيوه، تفكر في <b>non-parenchymal pathology</b> زي <b>PE</b> أو مشكلة في الـ <b>airway</b>.</p>\n<p>والـ <b>Box 3: additional therapy</b>: الـ <b>prone position</b> من 16 لـ 20 ساعة في اليوم، وتتوقف لما <b>PF ratio</b> يبقى أكتر من 150 على <b>FiO2</b> 0.6 أو أقل و<b>PEEP</b> 10 أو أقل في وضع الاستلقاء. والـ <b>paralysis</b> في حالات الـ <b>marked asynchrony</b> رغم الـ <b>deep sedation</b>، ومش روتيني، ويبدأ <b>boluses</b> ولو مش كافي يتحول لـ <b>infusion</b>، ويحاول يوقفه في خلال 48 ساعة. والـ <b>higher PEEP</b> أعلى من جدول <b>PEEP/FiO2</b> بـ 4 لـ 6 سم ماء ممكن يتجرب ومش في الـ <b>guidelines</b>. وزيادة نسبة <b>I:E</b> ممكن تتجرب ومش في الـ <b>guidelines</b>. والـ <b>lung recruitment manoeuvre</b> اتوصت ضده في <b>ESICM 2023</b>. والـ <b>inhaled nitric oxide</b> يتجرب لو <b>PF ratio</b> أقل من 100 وكل العلاجات التانية فشلت.</p>\n<p>وبعد الـ <b>additional therapy</b>: لو <b>improving</b> تتابع وتخطط لتقليل الدعم، ولو <b>not improving</b> تروح لمعايير الـ <b>ECMO</b>: <b>PF ratio</b> أقل من 80 لمدة 6 ساعات، أو <b>PF ratio</b> أقل من 50 لمدة 3 ساعات.</p>",
     "questions": [
      {
       "q": "عيان في status asthmaticus، والـ SpO2 بقى ⁦88%⁩ والـ PaCO2 بيطلع. إيه هدف الأكسجين الصح في الحالة دي؟",
       "opts": [
        "A. SpO2 من 88 لـ ⁦92%⁩.",
        "B. SpO2 من 94 لـ ⁦98%⁩.",
        "C. SpO2 أعلى من ⁦99%⁩.",
        "D. مفيش هدف، المهم إحساس العيان."
       ],
       "ans": "B",
       "why": "الشابتر بيحدد في الربو الحاد هدف SpO2 من 94 لـ ⁦98%⁩، والمدى 88 لـ ⁦92%⁩ هو بتاع الـ AECOPD مش الربو.",
       "others": [
        "A — ده هدف الـ controlled oxygen therapy في تدهور الـ COPD.",
        "C — مفيش نص على هدف فوق ⁦99%⁩ في الشابتر.",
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
        "C. أكسجين عالي التدفق مستهدف SpO2 أعلى من ⁦98%⁩.",
        "D. انتظار نتيجة المضاد الحيوي."
       ],
       "ans": "A",
       "why": "الـ NIV هي الـ first-line support في AECOPD، ودواعيها respiratory acidosis بـ pH 7.35 أو أقل مع PaCO2 أكتر من 45، وده متوفر في العيان ده، ومفيش موانع (مش agitated ولا غير قادر على حماية المسلك الهوائي ولا غير مستقر).",
       "others": [
        "B — التنبيب بيجي بعد فشل الـ NIV أو لو العيان غير متعاون أو فاقد الوعي أو في arrest.",
        "C — الهدف في الـ COPD هو SpO2 من 88 لـ ⁦92%⁩، والأعلى لازم يتجنب.",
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
     "audio": {
      "src": "audio/fa-ch5.mp3",
      "dur": "18:46",
      "title": "5. Respiratory support and ventilation",
      "desc": "الشابتر كامل بالصوت"
     },
     "html": "<h4 class=\"sh\">High-flow nasal cannula: الفسيولوجيا والمزايا</h4>\n<p>الـ <b>high-flow nasal cannula</b>، يعني الكانيولا الأنفية عالية التدفق، أساسها توصيل الأكسجين بتدفق غازي عالي <b>30 لتر في الدقيقة أو أكتر</b>، ولحد <b>60 لـ 80 لتر في الدقيقة</b>، بنسبة <b>FiO2</b> ثابتة من <b>0.21</b> لـ <b>1.0</b>. والتسخين لحرارة <b>34 لـ 37 درجة</b> والـ <b>humidification</b>، يعني الترطيب، ضروريين في التدفق العالي ده عشان التوصيل يبقى مريح للعيان.</p>\n<p>ومزايا التدفق العالي ستة: بيسمح بتوصيل الـ <b>FiO2</b> المطلوب فعليًا، لأن التدفق بيكون أعلى من <b>inspiratory peak flow</b> بتاع العيان. وبيعمل <b>PEEP</b> بسيط غير قابل للتعديل، وأعلى شوية لو الفم مقفول، بمقدار <b>0.5 لـ 0.7 سم ماء لكل 10 لتر/دقيقة تدفق</b>. وبيقلل <b>work of breathing</b> عن طريق <b>washout</b> للـ <b>dead space</b> في المسلك الهوائي العلوي أثناء الزفير، فبيبقى في غاز جديد بنسبة <b>FiO2</b> مضبوطة في بداية كل شهيق. وبيقلل <b>respiratory rate</b>، لأن التدفق العالي بيعمل تأثير مقاومة على الزفير فيطوّله. ويساعد في <b>mucociliary clearance</b> للإفرازات بالغاز المرطّب. وسهل التطبيق، وعادةً بيسبب <b>minimal discomfort</b> مقارنة بالـ <b>non-invasive ventilation</b>.</p>\n<p><b>إزاي تظبط الـ HFNC؟</b> التدفق الأولي <b>40 لـ 60 لتر/دقيقة</b> وبعدها تعدل حسب <b>RR</b> و<b>work of breathing</b>. والـ <b>FiO2</b> الأولي <b>80 لـ ⁦100%⁩</b> وبعدها تعدل حسب <b>SpO2</b>. وتعيد التقييم على: <b>SpO2</b>، و<b>RR</b> أكتر من 30 في الدقيقة، وعلامات <b>fatigue</b>. وفي <b>ROX index</b>: بيتحسب <b>(SpO2/FiO2)/RR</b>، زي (100/0.21)/15 = 31.7. وتفسيره: <b>ROX</b> أكتر من <b>4.88</b> يعني <b>HFNC</b> ناجحة، و<b>ROX</b> أقل من <b>3.85</b> يعني خطر <b>failure</b>.</p>\n<h4 class=\"sh\">CPAP والـ PEEP</h4>\n<p>الـ <b>CPAP</b> طريقة تنفسية <b>noninvasive</b> بيعيش فيها العيان على مستوى ضغط موجب ثابت أثناء الشهيق والزفير. وممكن تتقدم بـ <b>ICU ventilators</b> أو بـ <b>continuous-flow open circuits</b>.</p>\n<p>والـ <b>PEEP</b> مش ليه تأثير مباشر على التهوية، لكن بيساعدها بشكل غير مباشر بخمس ميكانيزمات: موازنة الحمل الميكانيكي الناتج عن <b>residual end-expiratory alveolar pressure</b>، يعني <b>dynamic hyperinflation</b> أو <b>intrinsic PEEP</b> في تدهور الـ <b>COPD</b>. وتقليل <b>atelectasis</b> خصوصًا بعد جراحات البطن أو الصدر. وعمل <b>mechanical stent</b> بيحافظ على انفتاح المسلك الهوائي العلوي زي <b>OSA</b>. وتوفير ضغط خارجي <b>threshold</b> يتغلب على <b>critical opening pressure</b> للمسالك الهوائية زي عيان السمنة. وتسهيل <b>alveolar recruitment</b> وده بيحسن الأكسجة في العيان اللي عنده <b>hypoxemia</b> بسبب فقد <b>aerated alveoli</b> زي الالتهاب الرئوي والـ <b>ARDS</b>.</p>\n<p>وفي عيان <b>left ventricular dysfunction</b> للـ <b>PEEP</b> فوائد إضافية: بيزود الضغط داخل الصدر فبيقلل <b>preload</b> وبيقلل <b>work of breathing</b>، وبيقلل <b>afterload</b> على البطين الشمال لأن تقلبات الضغط السلبي داخل الصدر اللي بتعملها عضلات التنفس بتقل. والفوايد دي <b>negligible</b> في القلب الطبيعي، لكن <b>PEEP</b> فعّال في <b>cardiogenic pulmonary edema</b>.</p>\n<p>ومن عيوب الـ <b>PEEP</b>: لو استخدمته لتحسين الأكسجة، لازم تقدّر تأثيره على <b>work of breathing</b>، لأن <b>excessive PEEP</b> بيعمل <b>hyperinflation</b> وبيقلل كفاءة انقباض الحجاب الحاجز. ومن دواعي الـ <b>CPAP</b> من غير تهوية بضغط موجب: <b>obstructive sleep apnea</b>.</p>\n<h4 class=\"sh\">Non-invasive ventilation (NIV)</h4>\n<p><b>الدواعي الأساسية</b>: <b>acidotic hypercapnic ventilatory failure</b> زي تدهور الـ <b>COPD</b>، و<b>mild ARDS</b>، و<b>cardiogenic pulmonary edema</b>، وممكن تستخدم بعد <b>extubation</b> للعيان عالي المخاطر خصوصًا الـ <b>CO2 retainers</b>.</p>\n<p><b>الموانع</b>: الحاجة الفورية للتنبيب بسبب <b>hypoventilation</b>، أو <b>severe hemodynamic instability</b>، أو <b>severe hypoxemia</b> زي <b>advanced ARDS</b>، أو عدم القدرة على حماية الـ <b>airway</b> من الـ <b>aspiration</b> في عيان وعيه مضطرب أو عنده أعراض <b>bulbar</b>.</p>\n<p><b>إزاي تظبط المتنفس للـ NIV؟</b> في الـ <b>mode</b>: لو في <b>respiratory acidosis</b> ابدأ <b>BiPAP</b> بـ <b>driving pressure</b> ابتدائي <b>10 لـ 12 سم ماء</b>، و<b>PEEP 5 سم ماء</b>، و<b>backup RR 10 لـ 16</b>، وبعدها عدّل الـ <b>driving pressure</b> حسب الـ <b>pH</b>. ولو في <b>hypoxia</b> بس من غير <b>respiratory acidosis</b> ابدأ <b>CPAP</b> من <b>5 لـ 10 سم ماء</b>، ولو الـ <b>hypoxia refractory</b> تصعّد للـ <b>BiPAP</b>.</p>\n<p>والـ <b>oxygen</b>: عدّل الـ <b>FiO2</b> عشان توصل <b>SpO2</b> أكتر من <b>⁦94%⁩</b>، أو <b>88 لـ ⁦92%⁩</b> في <b>chronic CO2 retainers</b>. والـ <b>monitoring</b>: <b>RR</b>، وعلامات <b>fatigue</b>، و<b>SpO2</b>، و<b>pH</b>، ومستوى الوعي، وراحة العيان.</p>\n<p><b>علامات الفشل</b>: سوء الأكسجة، وسوء <b>respiratory acidosis</b>، وفشل <b>CVS</b> أو <b>CNS</b>، وهياج العيان أو عدم تحمله. و<b>note</b> مهم: الـ <b>NIV</b> الناجحة معناها إنك تقدر تطبق الماسك على العيان <b>4 لـ 6 ساعات</b> وتفصله <b>2 لـ 4 ساعات</b>. ولو مش قادر تفصله بانتظام، لازم تنتقل للـ <b>invasive ventilation</b>.</p>\n<h4 class=\"sh\">Invasive mechanical ventilation ودواعيها</h4>\n<p>الدواعي تلاتة: <b>respiratory failure</b> بـ <b>hypoxemia</b> (<b>PaO2</b> أقل من 60 مم زئبق)، أو <b>excessive work of breathing</b>، أو <b>hypercapnia</b> مع <b>acidosis</b> مش بتستجيب للدعم التنفسي غير الجائر. و<b>airway protection</b> في اضطراب الوعي أو خطر <b>aspiration</b> أو <b>airway obstruction</b>. و<b>profound CVS failure</b> لتقليل <b>work of breathing</b> وتحسين توصيل الأكسجين.</p>\n<p>و<b>the 6-S approach</b> قايمة مراجعة للعيان المتنبب في الـ <b>ICU round</b>، وبتقيّم انفتاح المسلك الهوائي، وتبادل الغازات، وميكانيكا الرئة والتوافق، وكفاية التهدئة، والأهلية للفطام. والستة بنود:</p>\n<ul>\n<li><b>Suction</b>: التأكد من انفتاح الأنبوبة الرغامية والمسالك القريبة، بفحص <b>TV</b> والـ <b>auscultation</b> وعلامات <b>airway obstruction</b>.</li>\n<li><b>Saturation</b>: تقييم كفاية تبادل الغازات بـ <b>SpO2</b> و<b>blood gases</b>.</li>\n<li><b>Spirometry</b>: تقييم ميكانيكا الرئة و<b>work of breathing</b> بـ <b>TV</b> و<b>plateau pressure</b> و<b>RR</b> و<b>compliance</b> و<b>resistance</b> والـ <b>loops</b>.</li>\n<li><b>Synchrony</b>: اكتشاف <b>patient-ventilator asynchrony</b> بفحص <b>flow</b> و<b>pressure waveforms</b>.</li>\n<li><b>Sedation</b>: أقل تهدئة ممكنة مع تحمل العيان للمتنفس، بضبط <b>RASS</b> على <b>0 لـ -1</b>، و<b>daily sedation vacation</b>، ومراجعة الأدوية والجرعات.</li>\n<li><b>SBT</b>: الفطام لما ممكن، بفحص الأهلية وبدء <b>SBT</b> والـ <b>extubation</b> لو نجح.</li>\n</ul>\n<h4 class=\"sh\">تصنيف أنماط التهوية حسب نوع الشهيق</h4>\n<ul>\n<li><b>Controlled mandatory ventilation (CMV)</b>: ممكن <b>pressure</b> أو <b>volume targeted</b>، وبيقدم نوع واحد من الشهيق هو <b>mandatory breath</b>، بمعدل ثابت من غير أي فرصة للعيان إنه يبدأ شهيق، لأن مجهود العيان <b>not sensed</b>. وعيوبه: مش مناسب للعيان غير المشلول بسبب <b>marked asynchrony</b>، وبيحتاج <b>dense sedation</b>، والمدة الطويلة بتعمل <b>diaphragmatic weakness</b>.</li>\n<li><b>Assisted controlled ventilation (AC)</b>: ممكن <b>pressure</b> أو <b>volume targeted</b>، وبيقدم نوعين من الشهيق، <b>mandatory</b> و<b>assisted</b>. بيضمن حد أدنى من الشهيق في الدقيقة وبيسمح للعيان إنه يبدأ أكتر، وبيضمن دعم كامل لكل شهيق، ومناسب جدًا لعيان الـ <b>respiratory failure</b>. وعيوبه: ممكن يعمل <b>hyperventilation</b> في العيان اللي معدل تنفسه عالي زي العيان العصبي، وبيحتاج <b>dense sedation</b>، والمدة الطويلة بتعمل <b>diaphragmatic weakness</b>.</li>\n<li><b>Synchronized intermittent mandatory ventilation (SIMV)</b>: بيقدم تلات أنواع من الشهيق، <b>mandatory</b> و<b>assisted</b> و<b>spontaneous</b>، وبيضمن حد أدنى في الدقيقة وبيسمح بشهيق إضافي، وده مناسب للعيان العصبي، لأن العيان لو معدل تنفسه عالي معظم الشهيق الإضافي هيبقى <b>spontaneous</b> مش <b>assisted</b>، وده بيقلل احتمال الـ <b>hyperventilation</b>. وعيوبه: مش مناسب لعيان الـ <b>respiratory failure</b> اللي عنده <b>work of breathing</b> عالي، وبيحتاج <b>adequate sedation</b>، والمدة الطويلة بتعمل <b>diaphragmatic weakness</b>.</li>\n<li><b>Spontaneous mode</b> أو <b>pressure support (PS)</b>: نوع واحد من الشهيق هو <b>spontaneous</b>، وكل الشهيق بيبدأه العيان من غير حد أدنى لمعدل التنفس. مناسب للعيان اللي حالته بتتحسن واللي مخطط للفطام، وأقل الأنماط في احتياج الـ <b>sedation</b> وأحسنها في <b>synchronization</b>، وبيعمل تدريب لعضلات التنفس وبيقلل حدوث <b>diaphragmatic dysfunction</b>. وعيبه: مش مناسب في <b>severe respiratory failure</b> ولا في <b>poor respiratory drive</b>.</li>\n</ul>\n<h4 class=\"sh\">تصنيف حسب الهدف: ضغط ولا حجم</h4>\n<ul>\n<li><b>Pressure target</b>: ضغط ثابت و<b>TV</b> متغير. ميزته ضغط ثابت وده بيقلل <b>barotrauma</b>، وبيعوّض التسريبات الصغيرة، وتوافق أفضل. وخطره الأساسي <b>hypoventilation</b> لو في زيادة في <b>airway resistance</b> أو نقص في <b>lung compliance</b>.</li>\n<li><b>Volume target</b>: <b>TV</b> ثابت وضغط متغير. ميزته <b>guaranteed minute ventilation</b>، ومفيد لما تحتاج تحكم دقيق في التهوية زي <b>metabolic acidosis</b>. وخطره الأساسي <b>barotrauma</b> لو في نقص في <b>compliance</b>.</li>\n<li>ونصيحة عامة: أي هدف تستخدمه، راقب المتغير غير المتحكم فيه، يعني راقب الـ <b>TV</b> لما تستخدم <b>PC mode</b>، وراقب ضغوط المسلك الهوائي لما تستخدم <b>VC</b>.</li>\n</ul>\n<h4 class=\"sh\">إزاي تظبط المتنفس حسب المرض</h4>\n<ul>\n<li><b>Restrictive lung disease</b>: المشاكل <b>hypoxemia</b> و<b>low compliance</b> اللي بتهيّئ لـ <b>ventilator induced lung injury (VILI)</b>. الهدف تحسين الأكسجة وتجنب <b>VILI</b>. والـ <b>tidal volume</b> من <b>4 لـ 6 مل/كجم</b> وأقل شوية لو الـ <b>compliance</b> واطية. والـ <b>respiratory rate</b> من <b>18 لـ 20</b> في الدقيقة، وأعلى شوية لتعويض الـ <b>TV</b> الواطي. ونسبة <b>I:E</b> <b>1:2</b>، بوقت شهيق أطول نسبيًا لتحسين الأكسجة. والـ <b>PEEP</b> <b>moderate to high</b> من <b>8 لـ 15 سم ماء</b>. والـ <b>FiO2</b> أقل نسبة ممكنة عشان <b>SpO2</b> أكتر من <b>⁦92%⁩</b>. والضغوط: <b>plateau pressure</b> أقل من <b>30 سم ماء</b> و<b>driving pressure</b> أقل من <b>15 سم ماء</b>.</li>\n<li><b>Obstructive lung disease</b>: المشاكل <b>hypoxemia</b> و<b>respiratory acidosis</b> و<b>high airway resistance</b> اللي بتهيّئ لـ <b>air trapping</b>. الهدف تحسين الأكسجة وطرد الـ <b>CO2</b> وتجنب الـ <b>air trapping</b>. والـ <b>tidal volume</b> من <b>6 لـ 8 مل/كجم</b>. والـ <b>respiratory rate</b> من <b>12 لـ 16</b> في الدقيقة. ونسبة <b>I:E</b> من <b>1:3 لـ 1:4</b>، بوقت زفير أطول نسبيًا للسماح بالزفير. والـ <b>PEEP</b> <b>low</b> يعني <b>5 سم ماء</b>، إلا لو في حاجة لتعويض الـ <b>intrinsic PEEP</b>. والـ <b>FiO2</b> أقل نسبة ممكنة عشان <b>SpO2</b> من <b>88 لـ ⁦92%⁩</b>.</li>\n</ul>\n<h4 class=\"sh\">الفطام من التهوية الجائرة</h4>\n<p><b>أهلية الـ spontaneous awakening trial</b>: تبادل غازات كافي بـ <b>oxygen saturation</b> أكتر من <b>⁦92%⁩</b> على <b>FiO2</b> من <b>30 لـ ⁦40%⁩</b> و<b>pH</b> طبيعي على أقل إعدادات للمتنفس. ومفيش علامات زيادة <b>work of breathing</b>: <b>RR</b> أقل من <b>30 لـ 35</b>، و<b>rapid shallow breathing index</b> أقل من <b>100 لـ 105</b>، ومفيش استخدام لعضلات التنفس المساعدة. واستقرار <b>CVS</b> بدون <b>vasopressors</b> أو بجرعة واطية. وتحكم كافي في الـ <b>primary pathology</b>. والـ <b>CNS</b> صعب تقييمه بدقة والعيان مهدأ، لكن المتوقع إنه يبان وعي كويس و<b>cough reflex</b> بعد وقف الـ <b>sedation</b>. والإجراء: وقف الـ <b>sedation</b> وراقب تحمل العيان.</p>\n<p><b>الـ SBT</b>: الطرق إما <b>pressure support ventilation</b> على أقل الإعدادات (<b>PS</b> من <b>0 لـ 5 سم ماء</b> و<b>PEEP</b> من <b>0 لـ 5 سم ماء</b>)، أو <b>T-piece</b>. والمدة من <b>30 لـ 120 دقيقة</b>، والمدة الأطول غير مشجعة لأنها مرتبطة بـ <b>respiratory fatigue</b> و<b>weaning failure</b>. والمراقبة: تبادل الغازات بـ <b>oxygen saturation</b> و<b>pH</b>، و<b>work of breathing</b> بـ <b>RR</b> أقل من <b>35</b> ومن غير عضلات مساعدة، و<b>CVS</b> بضغط ونبض مستقرين في حدود <b>⁦20%⁩</b> من الأساس، و<b>CNS</b> بـ <b>GCS</b> أكتر من <b>8</b> بعد وقف التهدئة مع <b>cough reflex</b> كويس. وطرق جديدة: تقييم <b>diaphragmatic excursion</b> بالـ <b>ultrasound</b>، ولو أكتر من <b>2 سم</b> فالفطام في الأغلب ناجح.</p>\n<p><b>الـ extubation</b>: الطريقة إما على <b>ordinary oxygen mask</b> أو على <b>non-invasive ventilation</b>، والأخيرة مشجعة في العيان اللي عنده ارتفاع مزمن في الـ <b>CO2</b> زي الـ <b>COPD</b>. والمراقبة بنفس معايير الفطام. والفشل معناه علامات فشل <b>respiratory</b> أو <b>CVS</b> أو <b>CNS</b>، وساعتها <b>reintubation</b>.</p>\n<p><b>نصايح إضافية أثناء الفطام</b>: اعمل <b>cuff leak test</b> في العيان اللي عنده <b>deemed airway edema</b>، ولو النتيجة موجبة أجّل الفطام وادّي <b>steroids</b> ليوم واحد، ويفضل <b>100 مجم solumedrol كل 6 ساعات</b>. ويفضل تتأكد إن الرئة <b>dry</b> قبل الفطام بـ <b>lung ultrasound</b> و<b>BNP</b> والـ <b>auscultation</b> وغياب علامات <b>generalized edema</b> و<b>negative fluid balance</b>، ولو في شك في رئة مبللة ادّي <b>diuretics</b> وفكر تأجل الفطام. ولو فشل الـ <b>extubation</b>، تروح على طول للـ <b>invasive ventilation</b>، ومتبدأش بـ <b>NIV</b> في عيان عنده فشل واضح بعد الـ <b>extubation</b>. وعمرك ما تفطم عيان عنده <b>poor cough reflex</b>، خصوصًا لو الـ <b>primary pathology</b> عصبي.</p><h4 class=\"sh\">مشاكل ميكانيكا الرئة والـ asynchrony الشائعة</h4>\n<p>الجدول الأخير في الشابتر بيجمع ست مشاكل بتقابلك على المتنفس، ولكل واحدة <b>features</b> على الـ <b>waveform</b>، و<b>cause</b>، و<b>treatment</b>.</p>\n<ul>\n<li><b>Increased peak airway pressure</b>: السبب زيادة <b>airway resistance</b>، والعلاج علاج السبب زي الـ <b>suction</b>.</li>\n<li><b>Increased plateau airway pressure</b>: السبب نقص <b>lung compliance</b> مع أو من غير زيادة <b>airway resistance</b>، والعلاج علاج السبب.</li>\n<li><b>Air-trapping</b> يعني <b>intrinsic PEEP</b> أو <b>dynamic hyperinflation</b>: السبب زيادة <b>airway resistance</b> اللي بتعمل <b>incomplete expiration</b> مع زيادة <b>RR</b>، والإدارة: علاج السبب، وتحسين الـ <b>sedation</b>، وتطويل <b>expiratory time</b>، وتطبيق <b>extrinsic PEEP</b>.</li>\n<li><b>Ineffective triggering</b>: السبب <b>excessive sedation</b> أو <b>weakness</b> أو <b>auto-PEEP</b> أو <b>high set trigger</b>، والعلاج تحسين الـ <b>sedation</b> وإدارة الـ <b>auto-PEEP</b> وضبط إعداد الـ <b>trigger</b>.</li>\n<li><b>Flow starvation</b> يعني <b>air hunger</b>: السبب إن <b>inspiratory flow</b> مش كافي لطلب العيان، وده بيبان كـ <b>concave pressure-time curve</b>، والعلاج زيادة الـ <b>tidal volume</b> أو الـ <b>flow</b>، أو التحويل لـ <b>pressure mode</b>.</li>\n<li><b>Double cycling</b> بسبب <b>early cycling</b> يعني <b>breath stacking</b>: السبب إن مجهود الشهيق بيستمر بعد وقت الشهيق المضبوط فيطلع شهيق تاني من غير زفير، والعلاج زيادة <b>TV</b> أو <b>inspiratory time</b>، والتفكير في التحويل لـ <b>PSV</b>، والتفكير في <b>paralysis</b>.</li>\n</ul>",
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
        "A. TV 4-6 مل/كجم، RR 18-20، I:E 1:2، PEEP 8-15 سم ماء، و SpO2 هدف أكتر من ⁦92%⁩.",
        "B. TV 6-8 مل/كجم، RR 12-16، I:E من 1:3 لـ 1:4، PEEP 5 سم ماء إلا لو في حاجة لتعويض intrinsic PEEP، و SpO2 من 88 لـ ⁦92%⁩.",
        "C. TV 10 مل/كجم، RR 20، I:E 1:1، PEEP عالي.",
        "D. مفيش فرق بين المريض الانسدادي والتقييدي في الإعدادات."
       ],
       "ans": "B",
       "why": "جدول الشابتر للـ obstructive: TV 6-8 مل/كجم، RR 12-16، I:E من 1:3 لـ 1:4 لوقت زفير أطول، PEEP واطي 5 سم ماء إلا لو محتاج تعويض الـ intrinsic PEEP، و SpO2 من 88 لـ ⁦92%⁩.",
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
    },    {
     "id": "ch6",
     "n": 6,
     "en": "Initial management of undifferentiated shock",
     "ar": "الإدارة الأولية للصدمة غير المحددة",
     "audio": {
      "src": "audio/fa-ch6.mp3",
      "dur": "22:07",
      "title": "6. Initial management of undifferentiated shock",
      "desc": "الشابتر كامل بالصوت"
     },
     "html": "<h4 class=\"sh\">مسار الـ MINUTES في أول 30 دقيقة</h4>\n<p>في الـ <b>undifferentiated shock</b>، يعني الصدمة قبل ما نوعها يتحدد، في مسار واحد بيتعمل مهما كان السبب، ولازم يخلص في أول <b>30 دقيقة</b> من لحظة التعرف على الصدمة، وبيتلخص في كلمة <b>MINUTES</b>:</p>\n<ul>\n<li><b>M</b>: <b>Maintain the ABC</b>، مع <b>compress major bleeding</b> و<b>decompress tension pneumothorax</b>.</li>\n<li><b>IN</b>: <b>Infuse vasopressors</b> و/أو <b>fluids</b>.</li>\n<li><b>IN</b>: <b>Investigate</b> بتحاليل بسيطة، <b>ABG</b> و<b>HB</b>.</li>\n<li><b>U</b>: <b>Ultrasound</b> لتحديد نوع الصدمة.</li>\n<li><b>TE</b>: <b>Treat the etiology</b>، يعني عالج السبب.</li>\n<li><b>S</b>: <b>Stabilize</b> باقي أعضاء الجسم.</li>\n</ul>\n<h4 class=\"sh\">التعرف على الصدمة</h4>\n<p>علامات <b>poor systemic perfusion</b> السريرية بتتشاف من تلات شبابيك: المخ (<b>mental status</b>)، والكلى (<b>urine output</b>)، والأهم الجلد. وعلامات تانية: <b>prolonged capillary refill time</b> أكتر من <b>3 ثواني</b>، و<b>shock index</b> وهو <b>heart rate</b> مقسوم على <b>systolic arterial blood pressure</b>، ولما يبقى <b>0.7 لـ 0.8</b> أو أكتر.</p>\n<p>و<b>serum lactate</b> هو الـ <b>gold standard</b> في تعريف الصدمة، لكن لازم تفتكر إن <b>hyperlactatemia</b> ممكن تبقى موجودة في حالات تانية، زي <b>convulsions</b> و<b>liver failure</b>.</p>\n<h4 class=\"sh\">M — الحفاظ على الـ ABC (الدقيقة صفر)</h4>\n<p>في الدقيقة صفر في مهمتين. الأولى توفير <b>basic and advanced life support</b> لو محتاج، يعني تأمين <b>airway patency</b> و<b>adequate ventilation</b> ووجود <b>central pulse</b>. والتانية، وهي الأولوية بعد كده: تحديد وعلاج فوري للأسباب <b>rapidly fatal</b> للصدمة، زي <b>compression of external bleeding</b> و<b>needle decompression of tension pneumothorax</b>.</p>\n<h4 class=\"sh\">IN — Vasopressors والـ fluids (من 0 لـ 10 دقايق)</h4>\n<p>بعد تقييم الـ <b>ABC</b>، الهدف الأساسي إنقاذ العيان هو إرجاع <b>vital organ perfusion</b>. و<b>infuse</b> معناها ضخ <b>vasopressors</b> و/أو <b>fluids</b> في خلال دقايق.</p>\n<p>وفي سؤال <b>fluids</b> ولا <b>vasopressors</b>؟ الشابتر بيقول إن بدء وربما تصعيد الـ <b>vasopressors</b> في أول <b>5 دقايق</b> لحد ما السبب والنوع يتحدد قرار معقول لتجنب <b>organ damage</b>. ورغم إن <b>fluid infusion</b> هي خط العلاج الأول لما يكون <b>fluid deficit</b> واضح، الأدلة بتزيد على إن بدء الـ <b>vasopressors</b> بدري آمن للحفاظ على <b>tissue perfusion</b> وتحسين <b>venous return</b>. وأهم من كده: <b>excessive vasodilatation</b> هي الـ <b>most common pathophysiology</b> للصدمة، ودي محتاجة <b>vasopressor therapy</b>.</p>\n<p><b>إمتى الـ vasopressors تبقى هي خط العلاج الأساسي؟</b> لو في <b>clear fluid congestion</b> و<b>edema</b> أو <b>hypoxia</b>. أو لو نوع الصدمة واضح <b>obstructive</b> أو <b>cardiogenic</b>. أو لو <b>hypotension</b> عميق وجاد ومفيش وقت تصححه بالسوائل. أو لو <b>diastolic blood pressure</b> أقل من <b>40 مم زئبق</b> أو <b>diastolic shock index</b> <b>3</b> أو أكتر. أو لو العيان خد بالفعل <b>30 مل/كجم</b> من غير تحسن ومن غير <b>clear fluid loss</b>. أو لو في <b>active uncontrolled bleeding</b> والعيان خد بالفعل <b>1.5 لتر crystalloids</b>، وفي الحالة دي السوائل الزيادة بتعمل <b>dilutional coagulopathy</b> ومش بتحسن <b>oxygen delivery</b>، فالدعم الأساسي يبقى <b>vasopressors</b> و<b>blood products</b> ومش crystalloids أكتر.</p>\n<p>وبالنسبة للـ <b>vasopressors</b>: النوع، الخط الأول في أغلب عيان الصدمة هو <b>norepinephrine</b>. والمسار، ممكن تبدأ <b>peripherally</b> بتخفيف واطي من غير ما تضيع وقت في <b>central venous catheter</b>. والهدف، <b>MAP</b> <b>65 مم زئبق</b> أو أكتر هدف مناسب في مرحلة الإنقاذ الأولى في معظم أنواع الصدمة، أما في <b>hemorrhagic shock</b> فأهداف أقل (<b>SBP</b> حوالي <b>90 مم زئبق</b>) بتبقى أنسب، إلا لو في <b>brain injury</b>، لحد ما مصدر النزيف يتأمن.</p>\n<h4 class=\"sh\">IN — Investigate (من 0 لـ 10 دقايق)</h4>\n<p>التحاليل الأساسية: <b>VBG</b> بيدي تقييم سريع وشامل فيه <b>serum lactate</b> و<b>hemoglobin</b> و<b>glucose</b>. ولو في شك في <b>acute myocardial ischemia</b> لازم تطلب <b>ECG</b> و<b>cardiac biomarkers</b> في المرحلة دي. و<b>N.B.</b> تحاليل تانية زي <b>organ functions</b> و<b>electrolytes</b> و<b>complete blood count</b> لازم تتعمل، بس ما تأخرش إدارة أول <b>10 دقايق</b>.</p>\n<h4 class=\"sh\">U — Ultrasound (من 10 لـ 20 دقيقة)</h4>\n<p>الهدف الأساسي في المرحلة دي: اكتشاف نوع الصدمة، وتقييم <b>fluid responsiveness</b> و/أو <b>fluid overload</b>. وعشان كده الـ <b>point-of-care ultrasound (POCUS)</b> أفضل أداة تشخيصية في الإدارة الأولية للصدمة غير المحددة، لخمس أسباب: بيحدد نوع الصدمة بسرعة ودقة، وده مهم خصوصًا لو في <b>fatal pathologies</b> زي <b>obstructive shock</b>. وبيقدم معلومات عن <b>fluid status</b>، يعني <b>responsiveness</b> و<b>congestion</b> و<b>tolerance</b>، مهما كان نوع الصدمة. و<b>cost-effective</b> وموجود عادةً في كل قسم طوارئ ورعاية. و<b>feasible</b> في أغلب العيانين ومش محتاج مستهلكات غالية. وأغلب أطباء الطوارئ والرعاية بقوا متمكنين من الـ <b>POCUS</b>. وأخيرًا بيسمح بتقييم شامل لعدة أجهزة في وقت قصير ومن غير تحريك العيان.</p>\n<p>ومن المنطقي عمل الفحص ده في أول <b>10 لـ 20 دقيقة</b> بعد التعرف على الصدمة، حسب توفر الجهاز ووجود شخص مدرب.</p>\n<p><b>الأسئلة اللي الـ ultrasound بيجاوبها</b>: هل العيان عنده <b>critical obstructive pathology</b>؟ هل عنده <b>severe systolic dysfunction</b>؟ هل في <b>obvious anatomical left-sided valvopathy</b> زي <b>large vegetation</b>؟ هل العيان ممكن يستفيد من <b>fluid bolus</b> أو على الأقل يتحمله؟ ولو الصورة مش كفاية، الـ <b>ultrasound</b> لسه مفيد في تقييم <b>fluid tolerance</b> بفحص الرئة والـ <b>IVC</b> واستبعاد <b>obstructive shock</b>. ولو في <b>echocardiographer</b> خبير، ممكن فحص أدق للـ <b>stroke volume</b> و<b>heart valves</b> و<b>diastolic function</b>.</p>\n<p><b>ولو الـ ultrasound مش متاح؟</b> في علامات سريرية بتحسن التشخيص: <b>acute hypoxia</b> (بتوجه لـ <b>obstructive pathology</b>)، و<b>wide pulse pressure</b> (بتوجه لـ <b>distributive pathology</b>)، و<b>congested neck veins</b> (بتوجه لـ <b>obstructive</b>)، و<b>lower limb edema</b> (بتوجه لـ <b>cardiogenic</b>).</p>\n<h4 class=\"sh\">TE — علاج السبب (من 20 لـ 30 دقيقة)</h4>\n<p>لما السبب يتحدد، التدخلات العلاجية تتوجه لعكس الـ <b>underlying pathology</b>. و<b>pulmonary embolism</b> و<b>cardiac tamponade</b> حالتين مهمين لازم يتعاملوا بشكل مناسب في المرحلة دي، وهما مش مذكورين في الدقايق الأولى لأن تشخيصهم وإدارتهم عادةً مبنية على الـ <b>ultrasound</b>.</p>\n<p>والإدارة الأولية لباقي أسباب الصدمة: <b>early antibiotics</b> و<b>cultures</b> وإزالة المصدر في حالات <b>sepsis</b>، و<b>hemorrhage control</b> و<b>transfusion</b> وعلاج <b>coagulopathy</b> في <b>hemorrhagic shock</b>، والإدارة الطبية والتداخلية لأمراض القلب.</p>\n<h4 class=\"sh\">S — Stabilize (من الدقيقة 30)</h4>\n<p>المرحلة دي هدفها تثبيت <b>systemic organ perfusion</b> واستمرار دعم الأعضاء الحيوية، وتصحيح أدق ومخصص للمشاكل الموجودة عشان تحسن الـ <b>perfusion</b> وتقلل <b>organ injury</b>: تابع <b>urine output</b> وإصابة الكبد و<b>electrolytes</b>. وأعد تقييم وتصحيح أي <b>residual acid-base</b> و<b>electrolyte disorders</b>. و<b>deescalate</b> أي دعم <b>hemodynamic</b> أو <b>respiratory</b> مش محتاج. واعمل تصوير أدق زي <b>CT</b> وفحص <b>ultrasound</b> متقدم. وتابع مؤشرات <b>peripheral perfusion</b> لتحديد استجابة العيان للإنعاش: <b>lactate clearance</b> ممكن يتقيّم، لكن حركيته بطيئة وعادةً مش بتعكس تقدم العيان في فترة قصيرة، و<b>capillary refill time</b> ممكن يبقى أنسب للمتابعة على فترات أقصر.</p>\n<h4 class=\"sh\">خلاصة الإدارة الأولية للصدمة</h4>\n<ul>\n<li>حافظ على <b>ABC</b> وتحكم في الحالات <b>rapidly lethal</b> (<b>massive bleeding</b> و<b>tension pneumothorax</b>).</li>\n<li>حافظ على <b>tissue perfusion</b> بالـ <b>vasopressors</b> في خلال <b>5 دقايق</b> عشان <b>MAP</b> أكتر من <b>65</b>، ما عدا عيان النزيف.</li>\n<li>لو العيان <b>CLEARLY hypovolemic</b> أو <b>congested</b>، اعمل إدارة السوائل على الأساس ده.</li>\n<li>ولو مش واضح إذا كان <b>hypovolemic</b> ولا لأ، ومفيش ضرر واضح من السوائل (مفيش <b>edema</b> ولا <b>hypoxia</b>)، ادّي <b>fluid test</b> بـ <b>boluses 300 لـ 500 مل</b> وراقب استجابة <b>cardiac output</b>، أو <b>pulse pressure</b> لو مفيش <b>CO monitor</b>.</li>\n<li>دوّر على نوع الصدمة (<b>pathophysiology</b>) وسببها (<b>etiology</b>)، لأن النوع بيوجّه الدعم والسبب بيسمح بالتحكم فيه. وأفضل أداة لتحديد نوع الصدمة هي <b>heart and lung ultrasound</b>.</li>\n<li>وبعد كده افحص باقي الأعضاء وعالج أي فشل تاني زي <b>AKI</b> و<b>electrolytes</b>.</li>\n</ul>\n<h4 class=\"sh\">إدارة السوائل في الـ circulatory failure</h4>\n<p><b>fluid responsiveness</b> معناها قدرة البطين الشمال على زيادة <b>cardiac output</b> استجابة لـ <b>fluid bolus</b>. ولازم تتقيّم في العيان اللي عنده <b>circulatory failure</b> أو <b>acute kidney injury</b> وحالته السوائلية <b>UNCLEAR</b>. أما لو في <b>clear fluid loss</b> زي <b>acute burn</b> أو <b>acute bleeding</b>، أو <b>clear congestion</b> زي وذمة الرئة أو الأطراف، فمفيش مكان لتقييم الـ <b>fluid responsiveness</b> أصلًا.</p>\n<p><b>إزاي تتقيّم؟</b> الطريقة الأكثر تطبيقًا في كل أنواع العيانين وفي كل الأماكن هي <b>fluid challenge</b> بـ <b>250 لـ 300 مل في 10 دقايق</b>، وقياس <b>stroke volume</b> أو <b>VTI</b> لو ممكن، أو <b>pulse pressure</b> لو مفيش <b>cardiac output monitor</b>. ولو الـ <b>stroke volume</b> أو <b>VTI</b> أو <b>pulse pressure</b> زادوا <b>10 لـ ⁦15%⁩</b>، فالعيان <b>responder</b>. وطريقة تانية سهلة: <b>passive leg raising test</b> وقياس نفس المتغيرات. ولو العيان متنبب ومشلول، ممكن تستخدم <b>pulse pressure variation</b> (القيمة الفاصلة أكتر من <b>⁦13%⁩</b> يعني <b>responder</b>) أو <b>stroke volume variation</b> (أكتر من <b>⁦10%⁩</b>).</p>\n<p><b>والخطوة اللي بعدها لو العيان responder؟</b> ادّي <b>fluid boluses</b> <b>500 مل</b> في الأوضاع العادية، و<b>250 مل</b> في العيان الـ <b>borderline</b> زي عيان القلب أو الـ <b>hypoxic</b> أو اللي عنده ضعف كلوي. و<b>توقف السوائل</b> لو: الـ <b>circulatory failure</b> تحسن و<b>MAP</b> أكتر من <b>65</b>، أو العيان بقى <b>non-responder</b>، أو ظهرت أي علامة منبهة (<b>edema</b> أو <b>hypoxia</b> أو ارتفاع حاد في <b>CVP</b>)، أو وصلت <b>1.5 لتر</b>، ولو العيان لسه <b>responder</b> بعد النقطة دي تدور على فقد نشط زي <b>bleeding</b>. و<b>N.B.</b>: متنساش إن إجمالي <b>total blood volume</b> من <b>5 لـ 6 لتر</b>، فلو دخلت للعيان <b>1.5 لـ 2 لتر</b> من غير تحسن، فالـ <b>hypovolemia</b> مش محتملة، إلا لو في <b>active bleeding</b>.</p>\n<p><b>fluid tolerance</b> مفهوم بيتعمل لما اختبارات الـ <b>responsiveness</b> مش ممكنة أو نتايجها في منطقة رمادية، ومعناه: لو العيان مش <b>responder</b> بشكل واضح، هل هيتحمل <b>fluid test</b> ولا لأ؟ والتنفيذ إما بالـ <b>ultrasound</b>: لو الـ <b>IVC</b> مش متوسعة بشكل واضح (أقل من <b>2 سم</b>) والـ <b>systolic function</b> كويسة والرئة مش مبللة (مفيش <b>B lines</b>)، فالعيان <b>fluid tolerant</b> وادّي سوائل. أو سريريًا: لو مفيش <b>hypoxia</b> ولا <b>lower limb edema</b> ولا <b>congested neck veins</b>، فالعيان <b>fluid tolerant</b> وادّي سوائل.</p>\n<p><b>وإيه هو سائل الاختيار في إنعاش الصدمة؟</b> في معظم أنواع العيانين <b>balanced crystalloid solution</b> زي <b>Ringer's lactate</b> أو <b>acetate</b>. ميزته الأساسية إن محتواه من الكلوريد واطي، وده بيقلل حدوث <b>hyperchloremic acidosis</b> اللي بتعتبر من المضاعفات الشائعة للـ <b>normal saline</b>. وعيبه الأساسي إنه <b>hypotonic</b>، وده بيخليه غير مناسب لعيان <b>neurosurgery</b>. وفي عيان <b>neurosurgical</b> استخدم <b>normal saline</b> لتجنب <b>brain edema</b>. وفي <b>metabolic alkalosis</b> استخدم <b>normal saline</b>. وفي <b>AKI</b> أو <b>hyperkalemia</b> استخدم <b>balanced crystalloid</b> لتجنب <b>acidosis</b> اللي هيزود الـ <b>hyperkalemia</b>. وفي <b>surgical bleeding in the OR</b> ممكن تستخدم <b>starch colloids</b> بكمية محدودة لتقليل الحاجة لـ <b>blood products</b>، وتتجنبها في <b>sepsis</b> أو <b>AKI</b>. وفي <b>septic shock</b> ممكن <b>albumin ⁦5%⁩</b> للإنعاش (مش لتصحيح <b>serum albumin</b>) مع اعتبار <b>cost-benefit</b>، وتفكر فيها لما يكون العيان خد كمية كبيرة من الـ <b>crystalloids</b>.</p>\n<h4 class=\"sh\">تحديد نوع الصدمة</h4>\n<p>في أربع أنواع أساسية: <b>cardiogenic</b> و<b>hypovolemia</b> و<b>distributive</b> و<b>obstructive</b>. لكن في تلات ملاحظات مهمة أثناء التقييم. الأولى إن الـ <b>obstructive shock</b> ليها تلات أنواع فرعية مختلفة تمامًا في التشخيص والإدارة (<b>tamponade</b> و<b>tension pneumothorax</b> و<b>thromboembolism</b>)، فممكن نعتبرها تلات أنواع مختلفة مش نوع واحد. والتانية إن <b>most common cause of shock is distributive</b>، وأغلبها <b>septic</b>، وبتمثل تلتي العيانين، وأقل الأنواع <b>obstructive</b>، وأي عيان سببه غير واضح بيتعامل كـ <b>distributive</b> لحد ما يثبت العكس. والتالتة إنك حتى لو مش متأكد من النوع، عندك تلات مهام: اكتشف وعالج الـ <b>lethal pathologies</b>، وأرجع الـ <b>tissue perfusion</b> بسرعة، واعرف هل العيان محتاج <b>fluid administration</b> ولا <b>fluid removal</b> ولا <b>maintenance</b> بس. ولو المهام دي اتعملت، تقدر تاخد وقتك في تحديد النوع والسبب.</p>\n<h4 class=\"sh\">الأنواع والعلامات التشخيصية لكل نوع</h4>\n<ul>\n<li><b>Hypovolemic shock</b> (نزفي أو غير نزفي): سريريًا تاريخ صدمة أو حرق أو مصدر نزيف، و<b>narrow pulse pressure</b>، و<b>oliguria</b>، و<b>low HB</b> لو في نزيف. وبالـ <b>ultrasound</b>: <b>good systolic function</b>، و<b>collapsed IVC</b>، ورئة ناشفة (مفيش <b>B lines</b>)، و<b>cardiac output</b> أو <b>VTI</b> واطي وبيستجيب للـ <b>fluid challenge</b>.</li>\n<li><b>Cardiogenic shock</b>: سريريًا تاريخ مرض قلبي، و<b>narrow pulse pressure</b>، و<b>ECG findings</b>، و<b>cardiac biomarkers</b> (<b>BNP</b> و<b>Troponin</b>). وبالـ <b>ultrasound</b>: <b>poor systolic function</b>، و<b>distended IVC</b>، ورئة مبللة (<b>multiple B lines</b>)، و<b>cardiac output</b> أو <b>VTI</b> واطي جدًا ومش بيستجيب للـ <b>fluid challenge</b>. و<b>N.B.</b> وجود <b>poor systolic function</b> و<b>low CO</b> مش بيضمن إن الصدمة <b>cardiogenic</b>، لأن العيان ممكن يكون <b>hypovolemic</b> لسبب تاني، فلازم <b>fluid responsiveness test</b> زي <b>passive leg raising</b> أو <b>fluid challenge</b> إلا لو في <b>clear edema</b>.</li>\n<li><b>Distributive shock</b>: سريريًا وجود <b>septic focus</b> أو سبب محفّز (<b>neurogenic</b> أو <b>anaphylactic</b>)، و<b>wide pulse pressure</b> مع <b>low DBP</b> عادةً أقل من <b>50 مم زئبق</b>، وأعراض جلدية في الـ <b>anaphylaxis</b> زي <b>skin wheels</b>. وبالـ <b>ultrasound</b>: <b>good systolic function</b>، و<b>IVC</b> متغيرة لكن عادةً منخمصة، ورئة ناشفة إلا لو في سوائل اتاخدت قريب أو <b>ARDS</b>، و<b>cardiac output</b> عالي أو طبيعي. و<b>N.B.</b> أحيانًا الـ <b>sepsis</b> بيعمل <b>septic cardiomyopathy</b>، وفيها العيان عنده كل علامات الصدمة التوزيعية ما عدا <b>poor left or right systolic function</b>.</li>\n<li><b>Obstructive (tamponade)</b>: سريريًا <b>Beck's triad</b> ونبض ضعيف و<b>congested neck veins</b> و<b>muffled heart sounds</b>. وبالـ <b>ultrasound</b>: <b>good systolic function</b>، و<b>distended IVC</b>، ورئة ناشفة، و<b>pericardial collection</b> بتضغط على الغرف اليمين (<b>RV diastolic collapse</b>)، و<b>cardiac output</b> واطي.</li>\n<li><b>Obstructive (tension pneumothorax)</b>: بتحصل عادةً في عيان <b>mechanically ventilated</b> بضغوط عالية و<b>low compliance</b> زي <b>ARDS</b>، أو بعد تدخلات على المسلك الهوائي زي <b>bronchoscope</b> أو <b>recruitment manoeuver</b>. و<b>acute severe hypoxia</b>، وعيان بيهبط وممكن يعمل <b>arrest</b> في دقايق، و<b>diminished air entry</b> و<b>shifted mediastinum</b> و<b>unilateral chest wall distension</b>. وبالـ <b>ultrasound</b>: <b>good systolic function</b>، و<b>distended IVC</b>، ورئة عليها علامات <b>pneumothorax</b>، و<b>cardiac output</b> واطي. و<b>N.B.</b> الـ <b>tension pneumothorax</b> لازم تتشك فيها <b>CLINICALLY</b> وتتعالج <b>INSTANTLY</b> من غير فحوصات كتير، لأنها <b>rapidly fatal</b>.</li>\n<li><b>Obstructive (venous thromboembolism)</b>: <b>acute hypoxia</b>، وتاريخ <b>risk factors of DVT</b>، وأنظمة تسجيل موجبة (<b>YEARS</b> و<b>WELLS</b> و<b>Revised Geneva</b>). وبالـ <b>ultrasound</b>: <b>good systolic function</b>، و<b>distended IVC</b>، وعلامات <b>RV failure</b> (الجانب اليمين متوسع، و<b>reduced TAPSE</b>)، ورئة ناشفة، و<b>cardiac output</b> واطي.</li>\n</ul>\n<p>و<b>Triple-C Triple-V</b> اختصار بسيط وفعّال لاستخدام الـ <b>point-of-care ultrasound</b> في إدارة الصدمة، وبيقيّم تلات حاجات: نوع الصدمة، و<b>fluid responsiveness</b>، و<b>fluid tolerance</b>. الـ <b>C</b> الأولى <b>Compression</b>، وبتبان فيها علامة <b>tamponade</b> وبتوصل للـ <b>obstructive shock</b>. والتانية <b>Cardiac output</b>، ولو عالي بتوصل لـ <b>distributive</b>، ولو واطي بتعمل <b>fluid responsiveness test</b> اللي بيوصل لـ <b>hypovolemic</b>. والتالتة <b>Congestion</b>، و<b>B lines</b> معناها <b>fluid intolerance</b> وبتوصل لـ <b>cardiogenic shock</b>. والـ <b>V</b> الأولى <b>Ventricles</b>، وفشل البطين الشمال بيوصل لـ <b>cardiogenic</b>، و<b>RV size</b> المتوسع مع <b>septal shift</b> و<b>TAPSE</b> الواطي بيوصل لـ <b>pulmonary embolism</b>. والتانية <b>Valves</b>، و<b>flail leaflet</b> معناها <b>acute regurgitation</b>. والتالتة <b>Vegetation</b>، و<b>vegetation</b> أو <b>mass perforation</b> معناها <b>infective endocarditis</b>.</p>",
     "questions": [
      {
       "q": "عيان عنده undifferentiated shock، والـ diastolic blood pressure 35 مم زئبق، وضغطه واطي بشكل عميق. إيه اللي الشابتر بيقوله عن vasopressors في الحالة دي؟",
       "opts": [
        "A. لازم تخلص 30 مل/كجم سوائل الأول قبل أي vasopressor.",
        "B. الـ vasopressors تبقى خط العلاج الأساسي، لأن الـ DBP أقل من 40، وممكن تبدأ norepinephrine من مسار طرفي بتخفيف واطي من غير انتظار central line.",
        "C. تبدأ dopamine من central line إلزاميًا.",
        "D. تستنى نتيجة الـ CT قبل أي دعم."
       ],
       "ans": "B",
       "why": "الشابتر بيحط من دواعي إن الـ vasopressors تبقى خط العلاج الأساسي: diastolic blood pressure أقل من 40 مم زئبق أو diastolic shock index 3 أو أكتر. والنوع الأول norepinephrine، والمسار ممكن طرفي بتخفيف واطي من غير انتظار central venous catheter.",
       "others": [
        "A — الـ 30 مل/كجم شرط لتحويل الخطة لو اتدت من غير تحسن ومن غير clear fluid loss، مش شرط مسبق في الضغط العميق.",
        "C — الشابتر بيقول norepinephrine هو الخط الأول في أغلب العيانين، وبيشجع البدء الطرفي.",
        "D — التأخير في الضغط العميق معناه organ damage، والمسار معمول لأول 30 دقيقة."
       ]
      },
      {
       "q": "عيان على المتنفس ومشلول، وحالته السوائلية غير واضحة. إيه الطريقة اللي الشابتر بيذكرها لتقييم fluid responsiveness في الحالة دي؟",
       "opts": [
        "A. قياس CVP بس.",
        "B. pulse pressure variation بقيمة فاصلة أكتر من ⁦13%⁩ أو stroke volume variation أكتر من ⁦10%⁩.",
        "C. fluid challenge 1.5 لتر مرة واحدة.",
        "D. مفيش طريقة، لازم CT."
       ],
       "ans": "B",
       "why": "الشابتر بيقول: لو العيان متنبب ومشلول، ممكن تستخدم pulse pressure variation (أكتر من ⁦13%⁩ يعني responder) أو stroke volume variation (أكتر من ⁦10%⁩).",
       "others": [
        "A — الـ CVP مش مذكور كأداة لتقييم الاستجابة في الشابتر.",
        "C — الـ fluid challenge 250-300 مل في 10 دقايق، والـ 1.5 لتر هو حد التوقف مش اختبار.",
        "D — في طريقة واضحة ومحددة للعيان المتنبب والمشلول."
       ]
      },
      {
       "q": "عيان عنده septic shock بعد كمية كبيرة من crystalloids. إيه سائل الإنعاش الأنسب حسب الشابتر، وإيه السائل اللي تتجنبه؟",
       "opts": [
        "A. Normal saline، وتتجنب balanced crystalloid.",
        "B. Balanced crystalloid، وممكن albumin ⁦5%⁩ للإنعاش مع اعتبار cost-benefit، وتتجنب starch colloids في sepsis.",
        "C. Starch colloids بكمية كبيرة.",
        "D. مفيش فرق بين السوائل في sepsis."
       ],
       "ans": "B",
       "why": "الشابتر بيقول إن balanced crystalloid هو سائل الاختيار في معظم الأنواع بسبب انخفاض الكلوريد، وإن albumin ⁦5%⁩ ممكن يستخدم للإنعاش في septic shock مع اعتبار cost-benefit خصوصًا بعد كمية كبيرة من crystalloids، وإن starch colloids تتجنب في sepsis أو AKI.",
       "others": [
        "A — الـ normal saline بيزيد خطر hyperchloremic acidosis، وهو المفضل في neurosurgery أو metabolic alkalosis مش هنا.",
        "C — الشابتر بيقول تتجنب الـ starch في sepsis صريحًا.",
        "D — الشابتر بيفرّق بين السوائل حسب الحالة."
       ]
      },
      {
       "q": "عيان متنبب بسبب ARDS، وبقى فجأة عنده hypoxia شديدة وضغطه بيهبط. إيه أنسب تصرف حسب الشابتر؟",
       "opts": [
        "A. تطلب CT فورًا لتأكيد التشخيص.",
        "B. تشك سريريًا في tension pneumothorax وتتعامل معاها فورًا، لأنها rapidly fatal، والسيناريو ده هو سيناريوها الكلاسيكي في العيان المتنبب.",
        "C. تفترض إنها septic shock وتبدأ antibiotics بس.",
        "D. تزود الـ tidal volume."
       ],
       "ans": "B",
       "why": "الشابتر بيقول إن tension pneumothorax بتحصل عادةً في عيان mechanically ventilated بضغوط عالية وlow compliance زي ARDS، وإنها لازم تتشك فيها CLINICALLY وتتعالج INSTANTLY من غير فحوصات كتير لأنها rapidly fatal.",
       "others": [
        "A — الشابتر بيقول صريح إن التشخيص سريري والتعامل فوري، والتصوير بيأخر.",
        "C — الـ septic shock مش بيعمل هبوط مفاجئ مع hypoxia شديدة في السيناريو ده، والمطلوب استبعاد الأسباب القاتلة الأول.",
        "D — زيادة الـ TV في ARDS بتزود خطر الإصابة الرئوية ومش علاج الهبوط المفاجئ."
       ]
      }
     ]
    },    {
     "id": "ch7",
     "n": 7,
     "en": "Critical cardiovascular emergencies",
     "ar": "طوارئ القلب والأوعية الحرجة",
     "audio": {
      "src": "audio/fa-ch7.mp3",
      "dur": "29:29",
      "title": "7. Critical cardiovascular emergencies",
      "desc": "الشابتر كامل بالصوت"
     },
     "html": "<h4 class=\"sh\">الطوارئ الضغطية الحادة</h4>\n<p>في فرق جوهري بين <b>hypertensive urgency</b> و<b>hypertensive emergency</b>، والفرق مش في رقم الضغط، الفرق في وجود تلف عضو مستهدف حاد ولا لأ. الـ <b>hypertensive urgency</b> هي ضغط <b>180/120 مم زئبق</b> أو أكتر <b>من غير acute target-organ damage</b>، والعرض السريري صداع وقلق ورعاف من الأنف، لكن مفيش دليل على تأذي عضو نهائي. والإدارة هنا خارجية أو في القسم، و<b>rapid BP reduction مش مطلوبة</b>.</p>\n<p>والـ <b>hypertensive emergency</b> هي نفس الأرقام لكن <b>مع acute target-organ damage</b>، زي <b>encephalopathy</b> أو <b>intracerebral hemorrhage</b> أو <b>acute coronary syndrome</b> أو <b>hypertensive pulmonary edema</b> أو <b>aortic dissection</b> أو <b>eclampsia</b>. ودي محتاجة رعاية فورية بمستوى <b>ICU</b> و<b>parenteral antihypertensive therapy</b>. والسبب في التفريق إن خفض الضغط بسرعة في الـ urgency بيعمل ضرر من غير فايدة، وفي الـ emergency التأخير بيكمل تلف العضو.</p>\n<h4 class=\"sh\">أهداف الضغط حسب العضو المستهدف</h4>\n<ul><li><b>Acute cerebral hemorrhage</b>: <b>SBP</b> أقل من <b>180 مم زئبق</b> فورًا.</li><li><b>Acute ischemic stroke</b>: لو <b>thrombolytic</b> فالهدف <b>BP</b> أقل من <b>185/110 مم زئبق</b>، ولو <b>no thrombolytic</b> فالهدف أقل من <b>220/120 مم زئبق</b>.</li><li><b>Hypertensive encephalopathy أو AKI</b>: في أول ساعة نزول <b>20 لـ ⁦25%⁩</b>، وبعد <b>2 لـ 6 ساعات</b> الضغط أقل من <b>160/100 مم زئبق</b>.</li><li><b>Aortic dissection</b>: <b>SBP</b> أقل من <b>120 مم زئبق</b> و<b>HR</b> أقل من <b>60</b> في خلال <b>20 دقيقة</b>.</li><li><b>Acute pulmonary edema</b>: <b>SBP</b> أقل من <b>140 مم زئبق</b> في أول ساعة.</li><li><b>Acute coronary syndrome</b>: <b>SBP</b> أقل من <b>140 مم زئبق</b> في أول ساعة.</li><li><b>Pre-eclampsia</b>: <b>BP</b> أقل من <b>160/105 مم زئبق</b> فورًا.</li></ul>\n<p>والأدوية المفضلة في الجدول: <b>labetalol</b> و<b>nicardipine</b>، والبديل <b>nitroprusside</b>، ما عدا <b>aortic dissection</b> فالمفضل <b>esmolol</b> أو <b>labetalol</b> مع <b>nicardipine</b> أو <b>nitroglycerin</b> أو <b>nitroprusside</b>، والـ <b>acute pulmonary edema</b> و<b>acute coronary syndrome</b> فيهم <b>nitroglycerin</b>، والـ <b>pulmonary edema</b> معاها <b>diuretics</b>، والـ <b>pre-eclampsia</b> معاها <b>MgSO4</b>.</p>\n<p><b>N.B.</b> تجنب <b>hydralazine</b> في أغلب الحالات: بيزود الـ <b>ischemia</b> بسبب <b>reflex tachycardia</b>، واستجابته للضغط <b>unpredictable</b>.</p>\n<h4 class=\"sh\">أدوية الوريد الشائعة في الطوارئ الضغطية</h4>\n<ul><li><b>Nitroglycerin</b>، من عيلة <b>nitric oxide donor</b>، بجرعة <b>10 لـ 400 ميكروجرام/دقيقة</b>، ومحاذير: <b>RV infarction</b> وارتفاع <b>ICP</b>.</li><li><b>Nitroprusside</b>، <b>nitric oxide donor</b>، <b>0.25 لـ 10 ميكروجرام/كجم/دقيقة</b>، ومحاذير: <b>pregnancy</b> وأمراض الكلى والكبد وارتفاع <b>ICP</b>.</li><li><b>Phentolamine</b>، <b>alpha blocker</b>، <b>0.5 لـ 1 مجم/كجم</b> وبعدها <b>50 لـ 300 ميكروجرام/دقيقة</b>.</li><li><b>Esmolol</b>، <b>selective B1 blocker</b>، <b>500 لـ 1000 ميكروجرام/كجم bolus</b> وبعدها <b>100 لـ 300 ميكروجرام/كجم/دقيقة</b>، ومحاذير: <b>heart failure</b> و<b>heart block</b> و<b>asthma</b>.</li><li><b>Metoprolol</b>، <b>selective B1 blocker</b>، <b>2.5 لـ 5 مجم كل 5 دقايق</b> (بحد أقصى <b>15 مجم</b>) وبعدها كل <b>4 لـ 6 ساعات</b>، ونفس المحاذير.</li><li><b>Labetalol</b>، <b>non-selective B blocker</b>، <b>10 لـ 20 مجم slow bolus</b> وبعدها <b>0.5 لـ 10 مجم/دقيقة</b> (بحد أقصى <b>300 مجم</b>)، ونفس المحاذير.</li><li><b>Nicardipine</b>، <b>Ca channel blocker</b>، <b>5 لـ 15 مجم/ساعة</b>، ومحذور في <b>coronary ischemia</b>.</li><li><b>Clevidipine</b>، <b>Ca channel blocker</b>، <b>1 لـ 16 مجم/ساعة</b>، ومحذور في <b>coronary ischemia</b>.</li></ul>\n<h4 class=\"sh\">صدمة النزيف: التصنيف</h4>\n<p>الـ <b>hemorrhagic shock</b> بتتقسم أربع درجات حسب نسبة فقد الدم، مع علاماتها:</p>\n<ul><li><b>Class I</b>: فقد <b>أكتر من 750 مل</b> (<b>⁦15%⁩</b>)، <b>HR</b> أقل من <b>100</b>، <b>ABP</b> طبيعي، <b>PP</b> طبيعي، <b>RR</b> <b>14 لـ 20</b>، والحالة الذهنية <b>slightly anxious</b>.</li><li><b>Class II</b>: <b>750 لـ 1500 مل</b> (<b>15 لـ ⁦30%⁩</b>)، <b>HR</b> <b>100 لـ 120</b>، <b>ABP</b> طبيعي، <b>PP</b> نازل، <b>RR</b> <b>20 لـ 30</b>، <b>mildly anxious</b>.</li><li><b>Class III</b>: <b>1500 لـ 2000 مل</b> (<b>30 لـ ⁦40%⁩</b>)، <b>HR</b> <b>120 لـ 140</b>، <b>ABP</b> نازل، <b>PP</b> نازل، <b>RR</b> <b>30 لـ 40</b>، <b>confused</b>.</li><li><b>Class IV</b>: <b>أكتر من 2000 مل</b> (<b>أكتر من ⁦40%⁩</b>)، <b>HR</b> أكتر من <b>140</b>، <b>ABP</b> نازل، <b>PP</b> نازل، <b>RR</b> أكتر من <b>35</b>، <b>lethargic</b>.</li></ul>\n<p>ونسبة الفقد محسوبة على <b>total blood volume</b> لمريض وزنه <b>70 كجم</b>. والملاحظة العملية إن الضغط مش بيرجع غير في <b>Class III</b>، يعني النبض والـ <b>pulse pressure</b> والحالة الذهنية بتبدأ تتحرك قبل الضغط، وده اللي بيخلي الاعتماد على الضغط لوحده فخ.</p>\n<h4 class=\"sh\">إدارة صدمة النزيف: قبل وبعد وقف النزيف</h4>\n<p>الإدارة بتتقسم مرحلتين، والفرق بينهم هو <b>hemostasis</b> اتعمل ولا لأ. <b>Before hemostasis</b>، يعني النزيف مش متحكم فيه، الأهداف: منع فقد دم زيادة، والحفاظ على أقل <b>perfusion</b> بيخلي العيان عايش. والتدخلات: <b>ABCs</b> و<b>wide peripheral lines</b> و<b>tranexamic</b>، و<b>permissive hypotension</b> لتقليل النزيف (<b>SBP</b> <b>80 لـ 90 مم زئبق</b>، ما عدا <b>TBI</b> فالهدف <b>MAP</b> أكتر من <b>65</b>)، والتحكم في مصدر النزيف (<b>compression</b> و<b>endoscopy</b> و<b>surgery</b> و<b>intervention radiology</b>)، وتفعيل <b>massive transfusion protocol</b> لو محتاج مع <b>minimize crystalloids</b> (<b>maximum 1.5-2 liters</b>). وكل ده اسمه <b>damage control resuscitation</b>.</p>\n<p>و<b>After hemostasis</b>، يعني النزيف اتحكم فيه، الأهداف: منع <b>lethal triad</b> (<b>coagulopathy</b> و<b>acidosis</b> و<b>hypothermia</b>)، وإرجاع <b>perfusion</b> للحفاظ على وظايف الأعضاء. والتدخلات: تصحيح <b>anemia</b> و<b>coagulopathy</b> (<b>HB</b> أكتر من <b>7</b>، <b>INR</b> أقل من <b>1.5</b>، <b>PLT</b> أكتر من <b>50,000</b>، <b>Fibrinogen</b> أكتر من <b>1.5 جم/دل</b>)، وإرجاع <b>MAP</b> لأكتر من <b>65 مم زئبق</b>، ومتابعة <b>perfusion markers</b> و<b>electrolytes</b> و<b>VBGs</b>، ومتابعة وظايف الأعضاء وإدارة المضاعفات. وكل ده اسمه <b>optimizing organ perfusion</b>.</p>\n<p><b>N.B.</b> إعطاء <b>excessive crystalloids</b> غلطة شائعة وخطيرة في النزيف الشديد غير المتحكم فيه: السوائل دي مش بتنقل أكسجين ومش بتدعم التجلط.</p>\n<h4 class=\"sh\">دليل نقل الدم</h4>\n<ul><li><b>Target hemoglobin</b>: هدف <b>restrictive</b> (<b>7 لـ 7.5 جم/دل</b>) في تقريبًا كل العيانين الحرجين، وهدف <b>liberal</b> (<b>9 لـ 10 جم/دل</b>) في <b>acute coronary syndrome</b> و<b>neurosurgical</b>.</li><li><b>Target platelet</b>: في النزيف أو العمليات الهدف <b>أكتر من 50 لـ 100 × 10⁹/لتر</b> (قيمة فاصلة خلافية)، وفي غير النازف وغير الجراحي انقل لو <b>PLT</b> <b>10 × 10⁹/لتر</b> أو أقل، وما تنقلش لو أكتر من <b>100 × 10⁹/لتر</b>.</li><li><b>Target INR</b>: لو نزيف نشط أو إجراء تداخلي مخطط فالهدف <b>INR</b> أقل من <b>1.5</b>، وما تنقلش <b>fresh frozen plasma</b> في أي عيان عنده <b>coagulopathy</b> من غير نزيف نشط أو إجراء مخطط، يعني <b>treat patient and do not treat numbers</b>.</li><li><b>Target fibrinogen</b>: انقل <b>fibrinogen</b> (<b>2 لـ 4 جم</b>) للحفاظ على <b>fibrinogen level</b> أكتر من <b>1.5 جم/دل</b>.</li></ul>\n<h4 class=\"sh\">النزيف الكبير وبروتوكول النقل المكثف</h4>\n<p><b>Definition of major hemorrhage</b>: فقد أكتر من <b>⁦40%⁩</b> من <b>total blood volume</b>، يعني <b>4 لتر في 24 ساعة</b> أو <b>2 لتر في 3 ساعات</b> أو <b>أكتر من 150 مل/دقيقة</b>.</p>\n<p>وأهم توصيات الـ <b>massive transfusion protocol</b>: النسبة الموصى بها بين منتجات الدم (<b>plasma</b> و<b>platelets</b> و<b>RBC units</b>) بين <b>1:1:1</b>، وبعدها تعامل فردي حسب <b>coagulation profile</b> و<b>hemoglobin level</b>. وانتباه خاص لنقطتين: استخدام <b>blood warmer</b>، واستخدام <b>tranexamic acid</b> في خلال <b>3 ساعات</b> من الصدمة. وتالتًا، إما إعطاء <b>1 جم calcium chloride</b> تجريبيًا بعد كل <b>4 وحدات RBC</b>، أو متابعة دقيقة لـ <b>serum electrolytes</b>.</p>\n<h4 class=\"sh\">الرجفان الأذيني: منع الجلطات</h4>\n<p>في <b>stroke prevention</b>، الحالة الأولى <b>rheumatic mitral stenosis</b> أو <b>mechanical valve</b>: العلاج <b>Warfarin</b> و<b>INR</b> بين <b>2 و 3</b>. وكل باقي العيانين يتعمل لهم <b>CHA₂DS₂VASc</b>: الرجل صفر والست <b>1</b> معناها <b>no prophylaxis</b>، والرجل <b>1</b> والست <b>2</b> معناها <b>NOAC preferred</b>، والرجل أكتر من <b>1</b> والست أكتر من <b>2</b> معناها <b>NOAC essential</b>.</p>\n<p>والـ <b>CHA₂DS₂VASc score</b> مكوناته: <b>congestive heart failure</b> و<b>hypertension</b> و<b>age >75</b> (<b>نقطتين</b>) و<b>diabetes</b> و<b>stroke or TIA or embolism</b> (<b>نقطتين</b>) و<b>vascular disease</b> و<b>age 65-75</b> و<b>sex category: female</b>.</p>\n<h4 class=\"sh\">التحكم في المعدل ولا في النظم</h4>\n<p>القرار بين <b>rate control</b> و<b>rhythm control</b> بيميل حسب العيان. عوامل المريض: السن الأصغر، والتاريخ الأقصر، والأعراض الأكتر، واختيار المريض نفسه، وصعوبة التحكم في المعدل، كل دي بتفضل <b>rhythm control</b>؛ والسن الأكبر، والتاريخ الأطول، وأعراض أقل، وسهولة التحكم في المعدل، بتفضل <b>rate control</b>. والفحص والأناتومي: <b>small LA</b> و<b>LV dysfunction</b> و<b>more AV regurgitation</b> بتفضل <b>rhythm control</b>، و<b>large LA</b> و<b>good LV function</b> و<b>less AV regurgitation</b> بتفضل <b>rate control</b>.</p>\n<h4 class=\"sh\">قرار التحويل الكهربي (cardioversion)</h4>\n<p>لو العيان <b>hemodynamically unstable</b> بسبب الـ <b>AF</b>، الطريق على طول <b>emergency cardioversion</b>. ولو <b>hemodynamically stable</b>، الأول تشوف: هل هو <b>post cardiac surgery</b> أو عنده <b>LA appendage (LAA) occlusion</b>؟ لو آه، تروح تعمل تصوير لاستبعاد <b>thrombus</b> وتقييم كفاية سد الـ <b>LAA</b>، ولو فيه <b>thrombus</b> تمنع الجلطات <b>3 لـ 6 أسابيع</b> وبعدها تعيد التصوير. ولو لأ، لازم تأكيد عدم وجود <b>cardiac thrombus</b>، إما بالتصوير أو بـ <b>3 أسابيع</b> من <b>uninterrupted anticoagulation</b>. ولو مفيش تأكيد، تدور على <b>onset > 48 hours</b> أو خطر عالي للجلطة زي <b>previous thromboembolism</b> أو <b>prosthetic valve</b>؛ لو أي واحدة موجودة تروح للتصوير، ولو كلهم لأ تروح على <b>proceed to cardioversion</b>.</p>\n<h4 class=\"sh\">التحكم السريع في المعدل والتحويل</h4>\n<p>في <b>acute rate control</b>: العيان <b>hemodynamically unstable</b> يروح <b>direct cardioversion</b>. والـ <b>stable</b> لو <b>good systolic function</b> فالخط الأول <b>beta blocker</b> أو <b>verapamil</b> أو <b>diltiazem</b>، والخط التاني <b>digoxin</b> و<b>amiodarone</b>. ولو <b>poor systolic function</b> فالعلاج <b>amiodarone</b>. وفي الحالتين تضيف <b>magnesium</b>.</p>\n<p>وفي الـ <b>cardioversion</b>: <b>electrical</b> دواعيها العيان <b>unstable</b> لإرجاع <b>sinus rhythm</b>، والعيان <b>stable</b> ممكن تستخدمها لـ <b>rhythm control</b> أو لو فشل التحويل الدوائي؛ وتبدأ بـ <b>200 J biphasic</b>، ولو فشلت تحسّن <b>electrode vector</b> وتستخدم طاقة أعلى وتضيف <b>antidysrhythmic drugs</b>. والـ <b>pharmacological</b>: في <b>normal LV function</b> <b>amiodarone</b> و<b>ibutilide</b> و<b>procainamide</b>، وفي <b>reduced LV function</b> <b>amiodarone</b>، وفي <b>AF outside hospital</b> <b>propafenone</b> و<b>flecainide</b> و<b>pill-in-the-pocket</b>.</p>\n<h4 class=\"sh\">أدوية الرجفان الأذيني</h4>\n<ul><li><b>Amiodarone</b>: <b>rate control</b> تحميل <b>300 مجم</b> على ساعة ثم <b>10 لـ 50 مجم/ساعة</b> لمدة <b>24 ساعة</b>، وصيانة <b>200 مجم/يوم</b> فم أو <b>150 مجم/يوم</b> وريد. و<b>rhythm control</b> تحميل <b>300 مجم</b> أو <b>5 لـ 7 مجم/كجم</b> على <b>24 ساعة</b> وريد ثم <b>200 مجم/يوم</b>، والصيانة <b>1200 لـ 3000 مجم</b> على <b>24 ساعة</b> وريد.</li><li><b>Propafenone</b>: <b>rhythm control</b> <b>600 مجم single oral dose</b>، وصيانة <b>150 لـ 300 مجم كل 8 ساعات</b> فم.</li><li><b>Verapamil</b>: تحميل <b>5 لـ 10 مجم</b> على دقيقتين (ممكن تتكرر مرتين) ثم <b>5 مجم/ساعة</b> تسريب، وصيانة <b>180 لـ 480 مجم/يوم</b> <b>ER</b>.</li><li><b>Diltiazem</b>: تحميل <b>0.25 مجم/كجم</b> على دقيقتين (ممكن تتكرر مرتين) ثم <b>5 لـ 15 مجم/ساعة</b>، وصيانة <b>120 لـ 360 مجم/يوم</b> <b>ER</b>.</li><li><b>Digoxin</b>: <b>0.25 لـ 0.5 مجم</b> ثم <b>0.25 مجم كل 6 ساعات</b> لمدة <b>24 ساعة</b>، وصيانة <b>0.0625 لـ 0.25 مجم/يوم</b>.</li><li><b>Metoprolol tartrate</b>: <b>2.5 لـ 5 مجم</b> على دقيقتين لحد <b>3 جرعات</b>، وصيانة <b>25 لـ 200 مجم/12 ساعة</b> فم. و<b>Metoprolol succinate</b> صيانة <b>50 لـ 400 مجم/يوم</b> فم.</li><li><b>Atenolol</b> صيانة <b>25 لـ 100 مجم/يوم</b> فم، و<b>Bisoprolol</b> صيانة <b>2.5 لـ 10 مجم/يوم</b> فم.</li><li><b>MgSO4</b>: موصى به في <b>2023 guidelines</b> أثناء <b>acute rate control</b> في الـ <b>AF</b> كإضافة للأدوية التانية، ومفيش جرعة واضحة، لكن أغلب الخبراء بيستخدموا <b>3 لـ 5 جم</b>.</li></ul>\n<h4 class=\"sh\">صدمة القلب (cardiogenic shock)</h4>\n<p>في <b>stepwise approach</b>: أول ما الصدمة تتأكد، تدور على العلامات: <b>low cardiac output</b>، و<b>high jugular venous pressure</b>، و<b>systolic dysfunction</b> مع <b>distended IVC</b>، و<b>elevated BNP</b> و<b>wet lungs</b>. وبعدها تأكيد <b>cardiogenic shock</b> بـ <b>full investigations</b>: <b>ECG</b> و<b>echocardiography</b> و<b>biomarkers</b>. وبعد التأكيد تلات مسارات: <b>maintain perfusion pressure</b>، و<b>fluid management</b>، و<b>treat the cause</b>.</p>\n<p><b>Maintain perfusion pressure</b>: الهدف <b>SBP</b> أكتر من <b>90 مم زئبق</b> بـ <b>norepinephrine</b> (الخط الأول)، وابدأ <b>inotrope</b> لو فيه <b>persistent hypoperfusion</b>، ولو <b>refractory shock</b> فكر في <b>mechanical support</b>.</p>\n<p><b>Criteria of refractory shock</b>: <b>increasing lactate</b>، و<b>cardiac index</b> أقل من <b>2.2 لتر</b>، و<b>cardiac power output</b> <b>0.6 وات</b> أو أقل.</p>\n<p><b>Fluid management</b>: هل العيان <b>congested</b>؟ لو لأ، أكد <b>fluid responsiveness</b> بـ <b>passive leg raising</b> أو <b>cautious fluid challenge</b>؛ ولو آه، استخدم <b>diuretics</b>.</p>\n<p><b>Treat the cause</b>: <b>ischemia</b> يروح <b>reperfusion</b>، و<b>control arrhythmias</b>، و<b>acute valvular pathologies</b>، و<b>right ventricular failure</b>.</p>\n<p>و<b>cardiac power output</b> بيتحسب <b>CO × MAP / 451</b>، والمدى الطبيعي <b>0.8 لـ 1.1 وات</b>، وأقل من <b>0.6</b> بيزيد <b>mortality</b>، والتمرين بيرفع <b>CPO</b> لحد <b>6 أضعاف</b>.</p>\n<h4 class=\"sh\">الاحتقان الوريدي: التشخيص</h4>\n<ul><li><b>Clinical congestion</b>: <b>peripheral edema</b> و<b>pleural and pericardial effusion</b> و<b>ascites</b>.</li><li><b>BNP</b>: المستويات الواطية (<b>BNP</b> أقل من <b>100 بيكوجرام/مل</b> أو <b>NT-proBNP</b> أقل من <b>250 بيكوجرام/مل</b>) بتستبعد الاحتقان. والمستويات العالية جدًا (<b>BNP</b> أكتر من <b>500</b> أو <b>NT-proBNP</b> أكتر من <b>1000</b>) بترجح الاحتقان، و<b>sepsis</b> احتمال تاني. والمنطقة الرمادية (<b>BNP 100-500</b> أو <b>NT-proBNP 250-1000</b>) معناها استبعد أسباب تانية زي <b>AKI</b> و<b>ARDS</b> و<b>pulmonary hypertension</b> و<b>sepsis</b>.</li><li><b>Vascular pedicle width</b> في أشعة الصدر: الطبيعي أقل من <b>7 سم</b>.</li><li><b>Lung ultrasound</b>: الـ <b>B-profile</b> بترجح بقوة احتقان الرئة (وغالبًا الجهازي)، لكن الـ <b>B-profile</b> ممكن تكون بسبب <b>localized lung pathology</b> مش <b>generalized fluid overload</b>.</li><li><b>Distended IVC</b> في المسار الطولي: <b>IVC</b> متوسعة (<b>أكتر من 2.1 سم</b>) وغير قابلة للانخماص بترجح احتقان، لكن نفس الملامح موجودة في <b>heart failure</b> وفي أنواع مختلفة من <b>obstructive shock</b>.</li><li><b>Playboy bunny sign</b> في المسار العرضي للـ <b>IVC</b>.</li></ul>\n<h4 class=\"sh\">إدارة الاحتقان الوريدي</h4>\n<p>لو فيه <b>features of congestion</b>، الأول افحص <b>obstructive pathology</b> وتأكد إن <b>bladder</b> فاضي. وبعدها: هل العيان <b>diuretic naive</b> (مفيش علاج مزمن)؟ لو آه، <b>furosemide 20-80 مجم</b>؛ ولو لأ، <b>double the usual dose</b>. وبعد ساعتين تشوف الاستجابة الكافية: <b>spot urine Na</b> أكتر من <b>50-70 meq/L</b>، و<b>urine output</b> أكتر من <b>150 مل/ساعة</b>.</p>\n<p>ولو الاستجابة مش كافية، ضاعف الجرعة وأعد الفحص كل <b>ساعتين</b> لحد استجابة كافية أو الوصول لأقصى جرعة. ولو لسه مش كافي، فكر في <b>continuous infusion</b> مع استبعاد أسباب <b>diuretic resistance</b>، وبعدها <b>combination therapy</b>: الخط الأول <b>thiazide</b>، والتاني <b>spironolactone</b> و<b>acetazolamide</b>، وبعدها فكر في <b>ultrafiltration</b>. ولو الاستجابة كافية والعيان لسه محتقن، كرر كل <b>6 لـ 12 ساعة</b> لحد ما يبقى <b>euvolemic</b>؛ ولو بقى <b>euvolemic</b>، حدد الوزن الحالي كـ <b>dry weight</b> وانقل للعلاج الفموي.</p>\n<p><b>إمتى تفحص الاحتقان؟</b> في <b>respiratory failure</b> (عشان تستبعد إن الاحتقان هو سبب الفشل)، وفي <b>renal and cardiac failure</b> (عشان تحدد الحاجة للـ <b>diuresis</b> أو <b>dialysis</b>)، وأثناء وصف السوائل في المرور اليومي بالـ <b>ICU</b> عشان يبقى عندك <b>fluid plan</b> للعيان.</p>\n<p><b>N.B.</b> من الأسباب الشائعة جدًا للاحتقان إعطاء سوائل وريدية من غير داعي في الأقسام، فلما تشك في <b>fluid overload</b> في أي عيان، راجع الـ <b>input and output</b> في آخر <b>48 ساعة</b> عشان تكتشف <b>positive fluid balance</b> مفرط.</p>\n<h4 class=\"sh\">المدرات الشائعة</h4>\n<ul><li><b>Furosemide</b> (<b>loop diuretic</b>): البداية فم <b>30-60 دقيقة</b> ووريد <b>5 دقايق</b>، والمدة <b>6-8 ساعات</b>، وجرعة الفم <b>20-40 مجم</b> والوريد <b>20-40 مجم</b>، والتكرار <b>QD أو BID</b>، والحد الأقصى <b>600 مجم</b>، والتمثيل <b>renal</b>.</li><li><b>Torsemide</b> (<b>loop diuretic</b>): البداية فم <b>30-60 دقيقة</b>، والمدة <b>12-16 ساعة</b>، وجرعة الفم <b>10-20 مجم</b>، والتكرار <b>QD</b>، والحد الأقصى <b>200 مجم</b>، والتمثيل <b>hepatic</b>.</li><li><b>Hydrochlorothiazide</b> (<b>thiazide</b>): البداية فم <b>120 دقيقة</b>، والمدة <b>6-12 ساعة</b>، وجرعة الفم <b>25 مجم</b>، والتكرار <b>QD أو BID</b>، والحد الأقصى <b>200 مجم</b>، والتمثيل <b>renal</b>.</li><li><b>Acetazolamide</b> (<b>CA inhibitor</b>): البداية فم <b>60-90 دقيقة</b> ووريد <b>2-10 دقايق</b>، والمدة <b>18-24 ساعة</b> فم و<b>4 ساعات</b> وريد، وجرعة الفم <b>250-375 مجم</b> والوريد <b>500 مجم</b>، والتكرار <b>QD</b>، والحد الأقصى <b>1500 مجم</b>، والتمثيل <b>renal</b>.</li><li><b>Spironolactone</b> (<b>K-sparing</b>): البداية فم <b>2.6-4.3 ساعة</b>، والمدة <b>24 ساعة</b>، وجرعة الفم <b>12.5-25 مجم</b>، والتكرار <b>QD</b>، والحد الأقصى <b>100 مجم</b>، والتمثيل <b>hepatic</b>.</li></ul>\n<h4 class=\"sh\">صدمة الحساسية (anaphylactic shock)</h4>\n<p><b>Criteria for diagnosis</b>: بداية حادة، وإصابة الجلد و/أو الغشاء المخاطي (زي <b>wheals</b> و<b>flushing</b> و<b>swollen lips-tongue</b>)، وضعف في المسلك الهوائي أو التنفس أو الدورة الدموية. و<b>N.B.</b> الـ <b>anaphylaxis</b> لازم تتشك فيها في أي <b>acute hypotension</b> بعد تعرض معروف لمادة مثيرة للحساسية.</p>\n<p><b>Acute management</b> بالترتيب: (1) وقف العامل المسبب لو معروف. (2) <b>Supine position</b> مع رفع الأطراف. (3) <b>Epinephrine</b> <b>0.5 مجم عضل</b> أو <b>50 ميكروجرام وريد</b>، وده <b>THE MOST IMPORTANT — DO NOT DELAY</b>. (4) دعم المسلك الهوائي والتنفس مع <b>early intubation</b> لو فيه <b>stridor</b> أو <b>massive edema</b>. (5) دعم الدورة: <b>20 مل/كجم crystalloid bolus</b>، و<b>epinephrine infusion</b> <b>1 لـ 10 ميكروجرام/دقيقة</b> لو الضغط لسه واطي. (6) أدوية: <b>histamine antagonists</b> (لأعراض الجلد بس)، و<b>corticosteroids</b> (<b>methylprednisolone 1-2 مجم/كجم</b>)، و<b>bronchodilators</b>.</p>\n<p>ولو <b>refractory hypotension</b>: أضف <b>vasopressors</b> تانية (<b>norepinephrine</b> و<b>vasopressin</b>)، و<b>glucagon</b> لو العيان على <b>beta blockers</b>، و<b>Sugammadex</b> لو الـ <b>rocuronium</b> كان السبب. والخط الأخير في الـ <b>refractory hypotension</b> والـ <b>hypoxia</b> هو <b>ECMO</b>. وبالنسبة للتحاليل، <b>serum tryptase</b> تشخيصي لكن مش للحالة الحادة، بيدعم التشخيص بأثر رجعي.</p>\n<h4 class=\"sh\">الجلطة الرئوية الحادة: التشخيص</h4>\n<p>في <b>2026 guidelines</b>، العيان <b>hemodynamically stable</b> يبدأ بـ <b>PE rule-out criteria</b>: لو كلها <b>negative</b> فالجلطة <b>ruled out</b>، ولو أي واحدة موجبة تروح لـ <b>clinical score</b> (<b>Wells</b> أو <b>Geneva</b>). الاحتمال العالي يروح على طول <b>CT pulmonary angiography</b>. والاحتمال المتوسط يعمل <b>D dimer</b>: لو أكتر من <b>1000</b> يروح تصوير، ولو <b>500 لـ 1000</b> يطبق <b>YEARS</b> ولو <b>أكبر من أو يساوي 1</b> يروح تصوير، ولو أقل من <b>500</b> فمفيش جلطة. والاحتمال الواطي يعمل <b>D dimer</b>، ولو <b>0 YEARS</b> فالجلطة <b>ruled out</b>.</p>\n<p>والعيان <b>hemodynamically unstable</b> يبدأ بـ <b>echocardiography</b>: لو مفيش <b>RV failure</b> تدور على سبب تاني للصدمة، ولو فيه <b>RV failure</b> تسأل: هل <b>CT angiography</b> متاح وممكن فورًا؟ لو آه، اعمله، ولو موجب تعامل كـ <b>high-risk PE</b>. ولو مش متاح أو مش ممكن، تعامل كـ <b>high-risk PE</b> على طول.</p>\n<p>والـ <b>PE rule-out criteria (PERC)</b>: السن أكتر من <b>70 سنة</b>، و<b>heart rate</b> أكتر من <b>100/دقيقة</b>، و<b>SpO2</b> أقل من <b>⁦95%⁩</b> على هواء الغرفة، وتورم ساق واحدة، و<b>hemoptysis</b>، وتاريخ <b>DVT</b> أو <b>PE</b>، واستخدام <b>hormone</b>، وجراحة أو صدمة في آخر <b>4 أسابيع</b>. و<b>Wells score</b>: الجلطة هي التشخيص الأرجح <b>3</b>، وعلامات <b>DVT</b> <b>3</b>، و<b>HR</b> أكتر من <b>100</b> بـ <b>1.5</b>، وجراحة أو <b>3 أيام immobilization</b> في آخر <b>4 أسابيع</b> بـ <b>1.5</b>، وتاريخ <b>PE</b> أو <b>DVT</b> بـ <b>1.5</b>، و<b>hemoptysis</b> <b>1</b>، و<b>active cancer</b> <b>1</b>.</p>\n<h4 class=\"sh\">إدارة الجلطة الرئوية</h4>\n<p>الإدارة بتتلخص في أربع محاور. الأول <b>therapeutic anticoagulation</b>: <b>DOAC</b> في الحالات <b>subclinical</b> والحالات <b>symptomatic</b> بـ <b>low sPESI</b>؛ و<b>LMWH</b> في الحالات <b>symptomatic</b> بـ <b>high sPESI</b> وفي العيان اللي عنده <b>incipient</b> أو <b>actual CVS failure</b>؛ و<b>UFH</b> في العيان اللي عنده <b>severe refractory CVS failure</b>. والتاني <b>respiratory and hemodynamic support</b> حسب شدة الفشل التنفسي والدوري مع <b>conservative fluid therapy</b>. والتالت <b>reperfusion</b>، ووسايله <b>thrombolysis</b> و<b>catheter directed thrombolysis (CDT)</b> و<b>mechanical thrombectomy (MT)</b> و<b>surgical embolectomy (SE)</b>، ودواعيه <b>moderate recommendation</b> في <b>incipient CVS failure</b> و<b>strong recommendation</b> في <b>actual CVS failure</b>. والرابع <b>IVC filter</b> لو في <b>contraindication</b> للـ <b>anticoagulation</b> أو العيان لسه بيعمل جلطات رغم إنه على <b>anticoagulation</b> كامل.</p>\n<p><b>Tips about reperfusion</b>: أعظم فايدة للـ <b>thrombolysis</b> لما تتاخد في خلال <b>48 ساعة</b> من بداية الأعراض، ولسه مفيدة في العيان اللي عنده أعراض لحد <b>14 يوم</b>. والجرعات: <b>streptokinase</b> <b>1.5 مليون وحدة</b>، أو <b>recombinant tissue plasminogen activator (Alteplase)</b> <b>100 مجم</b> على <b>ساعتين</b>. والتدخلات البديلة: <b>percutaneous catheter-directed treatment</b> (<b>thrombolysis</b> أو <b>mechanical thrombectomy</b>) و<b>surgical pulmonary embolectomy</b>، وتتاخد في الاعتبار لو الـ <b>thrombolysis</b> ممنوع أو فشل.</p>\n<h4 class=\"sh\">تصنيف شدة الجلطة الرئوية</h4>\n<p>الـ <b>2026 guidelines</b> قسمت العيانين <b>خمس فئات</b> حسب الشدة (<b>A-B-C-D-E</b>) مع تصنيفات فرعية، والإدارة بتعتمد على التصنيف ده. <b>Category A</b> <b>subclinical</b>. و<b>Category B</b> <b>symptomatic low sPESI</b> (<b>B1-B2</b>). و<b>Category C</b> <b>symptomatic high sPESI</b> (<b>C1-C2-C3</b>). و<b>Category D</b> <b>incipient cardiopulmonary failure</b>: <b>D1</b> <b>transient hypotension</b> و<b>D2</b> <b>normotensive shock</b>. و<b>Category E</b> <b>cardiopulmonary failure</b>: <b>E1</b> <b>hypotension</b> و<b>E2</b> <b>refractory hypotension or arrest</b>.</p>\n<p>والـ <b>anticoagulation</b>: <b>DOAC</b> في <b>A</b> و<b>B</b>، و<b>LMWH</b> من <b>C</b> لحد <b>E1</b>، و<b>LMWH</b> أو <b>UFH</b> في <b>E2</b>. والـ <b>support</b>: <b>vasopressor</b> و/أو <b>inotrope</b> من <b>D</b>، و<b>respiratory modifier</b> لو فيه <b>respiratory failure</b> بدءًا من <b>simple O2</b> والتصعيد بعدها، و<b>ECMO</b> في <b>E2</b>. والـ <b>reperfusion</b>: <b>moderate recommendation</b> في <b>D</b> (<b>systemic thrombolytic</b> أو <b>CDT</b> أو <b>MT</b>)، و<b>strong recommendation</b> في <b>E1</b> (<b>systemic thrombolytic</b> أو <b>CDT</b> أو <b>MT</b> أو <b>SE</b>)، و<b>strong recommendation</b> في <b>E2</b> (<b>systemic thrombolytic</b>).</p>\n<p><b>High sPESI</b> معناه وجود أي من: <b>age > 80</b>، أو <b>cancer</b>، أو <b>chronic cardiopulmonary disease</b>، أو <b>SBP</b> أقل من <b>100 مم زئبق</b>، أو <b>HR</b> أكتر من <b>110/دقيقة</b>، أو <b>SpO2</b> أقل من <b>⁦90%⁩</b>. و<b>normotensive shock</b> معناه <b>poor peripheral perfusion</b> (زي <b>elevated serum lactate</b> أو <b>prolonged capillary refill time</b>) مع <b>normal blood pressure values</b>.</p>",
     "questions": [
      {
       "q": "عيان جاله ضغط 190/120 مع صداع وقلق، والفحص والتحاليل مفيهمش دليل على acute target-organ damage. إيه التصرف الصح حسب الشابتر؟",
       "opts": [
        "A. خفض الضغط بسرعة بـ nitroprusside وريد.",
        "B. دي hypertensive urgency: إدارة خارجية أو في القسم، و rapid BP reduction مش مطلوبة.",
        "C. دي hypertensive emergency ومحتاجة ICU.",
        "D. أعمل ECG وأستنى النتيجة قبل أي قرار."
       ],
       "ans": "B",
       "why": "الشابتر بيفرّق بين urgency وemergency بوجود acute target-organ damage مش بالرقم: الأرقام نفسها (180/120 أو أكتر) بدون تلف عضو حاد = hypertensive urgency، والإدارة خارجية أو في القسم وrapid BP reduction مش مطلوبة.",
       "others": [
        "A — الخفض السريع بغير داعي بيعمل ضرر من غير فايدة، والـ nitroprusside مكانه في الـ emergency.",
        "C — مفيش target-organ damage، فهي مش emergency.",
        "D — الـ ECG مش هو الفاصل في القرار هنا، الفاصل هو وجود تلف عضو حاد."
       ]
      },
      {
       "q": "عيان عنده aortic dissection. إيه هدف الضغط والنبض اللي الشابتر بيحدده، وإيه الدواء المفضل؟",
       "opts": [
        "A. SBP أقل من 140 و HR أقل من 100 بـ nitroglycerin.",
        "B. SBP أقل من 120 و HR أقل من 60 في خلال 20 دقيقة، بـ esmolol أو labetalol مع nicardipine أو nitroglycerin أو nitroprusside.",
        "C. SBP أقل من 90 و HR أقل من 60 بـ norepinephrine.",
        "D. BP أقل من 160/105 فورًا بـ labetalol."
       ],
       "ans": "B",
       "why": "الجدول بيحدد للـ aortic dissection: SBP أقل من 120 مم زئبق و HR أقل من 60 في خلال 20 دقيقة، والدواء المفضل esmolol أو labetalol مع nicardipine أو nitroglycerin أو nitroprusside.",
       "others": [
        "A — الهدف ده للـ ACS والـ pulmonary edema، والـ nitroglycerin لوحده مش كافي في الـ dissection.",
        "C — الضغط ده هدف permissive hypotension في النزيف، ومش هدف في الـ dissection.",
        "D — ده هدف pre-eclampsia."
       ]
      },
      {
       "q": "عيان عنده hemorrhagic shock بعد 1.5 لتر crystalloids والنزيف لسه مش متحكم فيه. إيه اللي الشابتر بيقوله؟",
       "opts": [
        "A. زوّد crystalloids أكتر لحد ما الضغط يرجع.",
        "B. السوائل الزيادة بتعمل dilutional coagulopathy ومش بتحسن oxygen delivery، فالدعم الأساسي vasopressors وblood products مع التحكم في المصدر.",
        "C. ابدأ norepinephrine واهداف الضغط MAP 65 أو أكتر في كل الحالات.",
        "D. استنى نتيجة الـ cross-match قبل أي تدخل."
       ],
       "ans": "B",
       "why": "الشابتر بيقول إن الإفراط في crystalloids غلطة شائعة وخطيرة في النزيف الشديد غير المتحكم فيه، لأنها مش بتنقل أكسجين ولا بتدعم التجلط، وإن الدعم يبقى vasopressors وblood products مع hemorrhage control، والسوائل بحد أقصى 1.5-2 لتر في مرحلة damage control.",
       "others": [
        "A — ده بالظبط الخطأ اللي الشابتر بيحذر منه.",
        "C — في النزيف الهدف SBP 80-90 (permissive hypotension) ما عدا TBI، مش MAP 65 في كل الحالات.",
        "D — الانتظار معناه فقد وقت في عيان بينزف، والتدخل بيبدأ قبل النتيجة."
       ]
      },
      {
       "q": "عيان عنده anaphylactic shock وبيهبط رغم السوائل. إيه أهم خطوة وإيه اللي بعدها حسب الشابتر؟",
       "opts": [
        "A. corticosteroids الأول وبعدين السوائل.",
        "B. Epinephrine 0.5 مجم عضل أو 50 ميكروجرام وريد فورًا، وبعدها دعم الدورة بـ 20 مل/كجم crystalloid وepinephrine infusion لو الضغط لسه واطي، ولو refractory hypotension ضيف vasopressors.",
        "C. antihistamines لوحدها كافية.",
        "D. استنى serum tryptase قبل ما تتصرف."
       ],
       "ans": "B",
       "why": "الشابتر بيحط epinephrine في الترتيب الثالث مع تعليق THE MOST IMPORTANT — DO NOT DELAY، وبعدها دعم الدورة بـ 20 مل/كجم crystalloid وepinephrine infusion 1-10 ميكروجرام/دقيقة لو الضغط مستمر في الهبوط، ولو refractory تضيف vasopressors (norepinephrine وvasopressin).",
       "others": [
        "A — الـ corticosteroids جزء من الأدوية المساعدة، مش الخط الأول.",
        "C — الـ antihistamines للأعراض الجلدية بس.",
        "D — الـ serum tryptase بيدعم التشخيص بأثر رجعي ومش للقرار الحاد."
       ]
      }
     ]
    },{
        "id": "ch8",
        "n": 8,
        "en": "Disturbed consciousness level",
        "ar": "اضطراب مستوى الوعي",
        "audio": {
         "src": "audio/fa-ch8.mp3",
         "dur": "16:08",
         "title": "8. Disturbed consciousness level",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">اضطراب مستوى الوعي: الأسباب</h4>\n<p>الـ <b>disturbance in consciousness</b> حالة طارئة محتاجة تقييم سريع وتثبيت وتشخيص، وبتتراوح من <b>confusion</b> و<b>disorientation</b> لحد <b>stupor</b> و<b>coma</b>. وفيه أمراض وخلل وظيفي كتير ممكن تسبب <b>DCL</b>، فالتشخيص الأولي لازم يشمل تقييم كذا عضو مش بس <b>brain imaging</b>.</p>\n<p>الأسباب بتتقسم أربع مجموعات: <b>structural (anatomical)</b>، وفيها <b>hemorrhage</b> (<b>extradural</b> و<b>subdural</b> و<b>subarachnoid</b> و<b>intra-axial</b>) و<b>masses</b> زي <b>tumors</b> و<b>contusions</b> و<b>acute hydrocephalus</b>. و<b>cerebral perfusion problems</b>، وفيها <b>cerebrovascular stroke</b> و<b>brain edema</b>. و<b>functional causes</b>، وفيها <b>seizures</b> والأسباب الأيضية: <b>sepsis</b> و<b>glucose</b> و<b>liver</b> و<b>kidney</b> و<b>electrolytes</b> و<b>endocrine</b> و<b>acid-base problems</b> و<b>temperature abnormalities</b> و<b>post-concussion in trauma</b>. و<b>inflammatory causes</b>، وتشمل <b>infectious</b> (<b>meningitis</b> و<b>encephalitis</b>) و<b>non-infectious</b> (<b>vasculitis</b> و<b>auto-immune encephalitis</b>).</p>\n<p><b>N.B.</b> في حالة الـ <b>trauma</b> تدور على الأسباب المسطّرة بس، أما في الحالات <b>non-traumatic</b> فكل الأسباب ممكنة ما عدا <b>extradural hemorrhage</b> و<b>postconcussion</b>.</p>\n<p>والأهداف الأساسية أثناء الإدارة: منع المضاعفات القاتلة (أساسًا <b>airway obstruction</b> و<b>aspiration</b>)، واكتشاف الأمراض القابلة للعكس (<b>extradural hemorrhage</b> و<b>acute hydrocephalus</b> و<b>metabolic problems</b> و<b>cerebrovascular stroke</b>).</p>\n<h4 class=\"sh\">المسار المتدرج لإدارة DCL الحاد</h4>\n<ul><li><b>Maintain ABCs</b>.</li><li><b>Consider the critical medical reversible problems</b>، ومختصرة في <b>DON'T</b>: <b>D</b> <b>Dextrose</b> لو فيه شك في <b>hypoglycemia</b> أو سكر غير معروف، <b>O</b> <b>Oxygen</b> لو فيه <b>hypoxia</b>، <b>N</b> <b>Naloxone</b> (<b>0.4 لـ 2 مجم</b>) لو فيه شك في <b>opioid overdose</b>، <b>T</b> <b>Thiamine</b> (<b>100 مجم</b>) قبل الجلوكوز في عيان الـ <b>alcoholic</b> و<b>malnourished</b>.</li><li><b>Instant laboratory investigations</b>: أهم تحليل في أول دقايق هو <b>random blood sugar</b>، ومعاه <b>blood gases</b> و<b>electrolytes</b> و<b>liver &amp; kidney functions</b> و<b>sepsis markers</b>.</li><li><b>Urgent non-contrast brain CT</b>: حجر الأساس في التشخيص لأنه بيكتشف أغلب أسباب <b>DCL</b> الـ <b>correctable organic</b> (<b>bleeding</b> و<b>brain edema</b> و<b>hydrocephalus</b>).</li><li><b>If the CT brain was normal</b>: في الحالات <b>non-traumatic</b> فكر في <b>metabolic pathologies</b> و<b>brainstem pathologies</b> والجلطات المبكرة؛ وفي الحالات <b>traumatic</b> فكر في <b>post-concussion brain insult</b>.</li><li><b>Toxicology screening</b> في البول والدم.</li></ul>\n<p><b>أهم أولويات التشخيص في الدقايق الأولى</b>: في الحالات <b>non-traumatic</b> الـ <b>hypoglycemia</b> (بتقتل بسرعة وسهلة الاكتشاف والعلاج)، والـ <b>cerebrovascular stroke</b> (بتتعالج كويس لو اتشخصت في الـ <b>golden hours</b>)، والـ <b>acute hydrocephalus</b> (طوارئ جراحة أعصاب). وفي الحالات <b>traumatic</b>: <b>extradural hemorrhage</b> و<b>brain edema</b>.</p>\n<p><b>Note</b>: الـ <b>urgent</b> مش دايمًا هو الأخطر. الـ <b>urgent</b> هو المرض اللي <b>serious + reversible</b>؛ ولو المرض خطير لكن مش سهل علاجه، فاكتشافه مش هيغيّر نتيجة العيان.</p>\n<h4 class=\"sh\">الجلطة الدماغية</h4>\n<p>الاكتشاف المبكر مهم لأنها <b>treatable pathology</b> في أول ساعات. والـ <b>ischemic stroke</b> بتتعالج حسب الوقت المنقضي من البداية: <b>revascularization</b> بـ <b>thrombolytics</b> في أول <b>4.5 ساعة</b>، وبـ <b>endovascular intervention</b> في أول <b>24 ساعة</b>.</p>\n<p>والـ <b>BE-FAST mnemonic</b> بتساعد في اكتشاف الجلطة: <b>B</b> <b>Balance</b> (فقد توازن أو تناسق حاد)، <b>E</b> <b>Eyes</b> (تشوش أو ازدواج في الرؤية)، <b>F</b> <b>Facial weakness or asymmetry</b>، <b>A</b> <b>Arm or leg weakness</b>، <b>S</b> <b>Speech difficulty</b>، <b>T</b> <b>Time is brain</b>.</p>\n<p><b>إمتى العيان ياخد thrombolytic therapy؟</b> لو الشروط دي متوفرة: تشخيص <b>ischemic stroke</b> مؤكد سريريًا وبالتصوير، ووقت البداية معروف وفي نافذة <b>4.5 ساعة</b>، والـ <b>CT</b> استبعد <b>hemorrhage</b> و<b>mass lesions</b>، و<b>absolute contraindications</b> مستبعدة زي <b>bleeding diathesis</b> والجراحة الحديثة، والضغط أقل من <b>185/110 مم زئبق</b> (ولازم ينزل قبل الـ <b>thrombolytics</b> لو أعلى من كده).</p>\n<h4 class=\"sh\">ورقة أدوية الجلطة الإسكيمية</h4>\n<ul><li><b>Antiplatelet therapy</b> (لو مش هيعمل <b>thrombolysis</b>، أو بعد <b>24 ساعة</b> من الـ <b>thrombolysis</b>، وبعد ما الـ <b>CT</b> يستبعد أي <b>hemorrhage</b>): <b>Aspirin</b> تحميل <b>160 لـ 325 مجم</b> فم أو عن طريق <b>NG tube</b> مرة واحدة، وصيانة <b>75 لـ 150 مجم</b> يوميًا. ولو الـ <b>aspirin</b> ممنوع، <b>Clopidogrel</b> تحميل <b>300 مجم</b> ثم <b>75 مجم</b> يوميًا.</li><li><b>VTE prophylaxis</b>: <b>low-dose LMWH</b> زي <b>enoxaparin 40 مجم تحت الجلد</b> يوميًا، أو <b>unfractionated heparin 5000 وحدة تحت الجلد كل 8 لـ 12 ساعة</b> (تبدأ بعد <b>24 ساعة</b> من الـ <b>thrombolysis</b> أو فورًا لو مفيش خطر نزيف).</li><li><b>Statin therapy</b>: <b>high-intensity statin</b> زي <b>atorvastatin 40 لـ 80 مجم</b> فم يوميًا بغض النظر عن نسبة الكوليسترول الأساسية، إلا لو ممنوع، لأنه بيدي فايدة خفض الدهون وتثبيت اللويحة مع بعض.</li><li><b>Blood pressure control</b> (بس لو أعلى من حدود محددة): <b>continuous IV antihypertensives</b> لو الضغط أكتر من <b>220/120 مم زئبق</b> (بدون <b>reperfusion therapy</b>) أو أكتر من <b>185/110</b> (قبل <b>tPA</b>)، والأدوية الشائعة <b>labetalol</b> و<b>nicardipine</b> و<b>clevidipine</b>. و<b>N.B.</b> تجنب الهبوط المفاجئ في الضغط للحفاظ على <b>cerebral perfusion</b>.</li><li><b>Glycemic control</b>: <b>insulin infusion</b> وريد أو نظام تحت الجلد لإبقاء السكر <b>140 لـ 180 مجم/دل</b>، ومفيش <b>oral hypoglycemics</b> في مرحلة الـ <b>ICU</b>.</li><li><b>Supportive &amp; symptom-based drugs</b>: <b>paracetamol</b> للحرارة (أكتر من <b>37.5 درجة</b>)، و<b>osmotherapy</b> (<b>mannitol</b> أو <b>hypertonic saline</b>) لـ <b>cerebral edema</b> لو محتاج، و<b>proton pump inhibitor</b> لو على <b>dual antiplatelets</b> أو <b>anticoagulation</b> أو معرض لخطر <b>stress ulcer</b>.</li></ul>\n<p><b>Important note</b>: في الـ <b>cardioembolic strokes</b> (<b>⁦40%⁩</b> من كل الجلطات الإسكيمية) الـ <b>full anticoagulation</b> مطلوب لمنع التكرار، لكن ممكن يعمل <b>hemorrhagic transformation</b> حسب حجم الاحتشاء. فأكثر ممارسة مقبولة إنك تبدأ بـ <b>antiplatelets</b> وبعدها تنتقل لـ <b>full anticoagulation</b> في خلال <b>10 لـ 14 يوم</b> من بداية الجلطة.</p>\n<h4 class=\"sh\">ارتفاع ضغط المخ: التقييم والمراقبة</h4>\n<p>كل الأدلة الحالية بتقترح إدارة <b>increased intracranial pressure (ICP)</b> على <b>tiers</b>، يعني مستويات أو طبقات.</p>\n<p><b>Initial assessment &amp; monitoring</b>: الأولويات الطارئة هي تأمين <b>airway</b> و<b>breathing</b> و<b>circulation</b>، والحفاظ على <b>hemodynamic stability</b> و<b>normothermia</b>، وتأمين المسلك الهوائي في العيان الـ <b>comatose</b>. والمراقبة: <b>invasive monitoring</b> هي الـ <b>gold standard</b>، وخصوصًا <b>external ventricular drain (EVD)</b> اللي بيسمح كمان بتصريف <b>CSF</b>.</p>\n<h4 class=\"sh\">Tier 0: التدابير الأساسية</h4>\n<ul><li><b>Positioning</b>: ارفع رأس السرير <b>30 درجة</b>، وخلي الرقبة في وضع <b>neutral</b> لتجنب انسداد وريدي، وفك الـ <b>cervical collar</b> لو موجود.</li><li><b>Avoid hypotension</b> لتحسين <b>cerebral perfusion pressure (CPP)</b>؛ ولو العيان أصلًا <b>hypertensive</b> ومحتاج تحكم، استخدم أدوية قصيرة المفعول زي <b>labetalol</b> أو <b>esmolol</b>.</li><li><b>Seizure prophylaxis</b> في الحالات عالية الخطورة زي <b>severe traumatic brain injury</b>.</li></ul>\n<h4 class=\"sh\">Tier 1: العلاج الطبي الأول</h4>\n<ul><li><b>Hyperosmolar therapy</b>: <b>Mannitol</b> <b>0.25 لـ 1 جم/كجم bolus</b> مع مراقبة <b>osmolarity</b> بحيث تكون <b>320 mOsm/kg</b> أو أقل، أو <b>hypertonic saline (HTS)</b> <b>⁦3%⁩</b> كـ <b>bolus</b> أو <b>infusion</b> (<b>2 لـ 5 مل/كجم</b>، والجرعة المعتادة للبالغ <b>150 لـ 250 مل</b>) مع هدف <b>sodium</b> حوالي <b>145 لـ 155 meq/L</b>.</li><li><b>CSF drainage</b> عن طريق <b>EVD</b> لخفض الـ <b>ICP</b> ومراقبته، وفعال بشكل خاص لو فيه <b>hydrocephalus</b> أو <b>mass effect</b>.</li></ul>\n<h4 class=\"sh\">Tier 2: التصعيد المتوسط</h4>\n<ul><li><b>Mild hyperventilation</b>: خفض <b>PaCO2</b> لفترة قصيرة لـ <b>30 لـ 35 مم زئبق</b> (بحد أقصى <b>24 ساعة</b>) لإحداث <b>vasoconstriction</b>، مع مراقبة <b>cerebral oxygenation</b> عن قرب لو ممكن بسبب خطر <b>ischemia</b>.</li><li><b>Intensify sedation</b>: تعميق التهدئة (زي <b>propofol infusion</b>) لتقليل <b>cerebral metabolic demand</b>، مع مراقبة الضغط بحذر وإدارة <b>hypotension</b> لو حصل.</li><li><b>Hypothermia</b> (<b>32 لـ 34 درجة</b>) ممكن تساعد في خفض الـ <b>ICP</b>، ولو مش ممكن فالحد الأدنى تتجنب الحمى.</li><li><b>Barbiturates</b> مع <b>EEG monitoring</b> خيار تاني، ومحجوزة للـ <b>refractory ICP</b> بسبب خطر <b>cardiovascular suppression</b>.</li></ul>\n<h4 class=\"sh\">Tier 3: العلاج الجراحي الإنقاذي</h4>\n<ul><li><b>Decompressive surgery</b>: <b>resection or evacuation</b> للـ <b>mass lesions</b> لو موجودة زي <b>hematoma</b> و<b>abscess</b> و<b>tense pneumocephalus</b>.</li><li><b>Decompressive craniectomy</b>: إزالة جزء من قبة الجمجمة للسماح بتورم المخ، وده بيقلل الـ <b>ICP</b> فورًا، ولازم تكون كبيرة بدرجة كافية (<b>12 × 15 سم</b> أو أكتر). ومضاعفاتها <b>hydrocephalus</b> و<b>hygroma</b> و<b>infection</b>.</li></ul>\n<p><b>Monitoring &amp; weaning</b>: لما الـ <b>ICP</b> يتضبط أكتر من <b>24 ساعة</b>، قلل <b>barbiturates</b> و<b>sedation</b> و<b>hyperosmolar therapy</b> بالتدريج، وشيل <b>ICP monitor</b> بعد حوالي <b>72 ساعة</b> من الاستقرار. والـ <b>cranioplasty</b> (إرجاع الـ <b>bone flap</b>) بتتخطط، والأفضل بين <b>15 لـ 90 يوم</b> بعد الـ <b>craniectomy</b>.</p>\n<h4 class=\"sh\">حالة الصرع المستمر (status epilepticus)</h4>\n<p><b>Status epilepticus (SE)</b> طوارئ عصبية ناتجة عن فشل آليات إنهاء النوبة أو بدء آليات بتؤدي لنوبات مطولة. وعمليًا بتتعرف كـ <b>continuous seizure activity</b> لمدة <b>5 دقايق</b> أو أكتر، أو نوبات متكررة بدون رجوع الوعي للأساس بينهم.</p>\n<p>والتقسيم: <b>Convulsive SE</b> نوبات <b>generalized tonic-clonic</b> لمدة <b>5 دقايق</b> أو أكتر أو متكررة بدون رجوع للأساس. و<b>Non-convulsive SE</b> نشاط نوبي مستمر بدون أعراض حركية بارزة، وغالبًا بيتكشف بالـ <b>EEG</b>. و<b>Refractory SE</b> نوبات مستمرة رغم <b>first-line</b> (<b>benzodiazepine</b>) و<b>second-line</b> (<b>antiseizure drug</b>) بشكل كافي. و<b>Super-refractory SE</b> نوبات مستمرة <b>24 ساعة</b> أو أكتر بعد بدء <b>anesthetic therapy</b> أو بترجع عند سحبها.</p>\n<h4 class=\"sh\">الجدول الزمني لعلاج status epilepticus</h4>\n<ul><li><b>أول 5 لـ 10 دقايق: first line antiseizure therapy</b>. الـ <b>benzodiazepines</b> أول اختيار، وأي واحد من: <b>Lorazepam</b> <b>0.1 مجم/كجم</b> وريد (بحد أقصى <b>4 مجم</b>)، أو <b>Midazolam</b> <b>0.2 مجم/كجم</b> عضل أو أنف أو وريد (بحد أقصى <b>10 مجم</b>)، أو <b>Diazepam</b> <b>0.15 لـ 0.2 مجم/كجم</b> وريد أو شرجي (بحد أقصى <b>10 لـ 20 مجم</b>). وتكرر مرة واحدة لو مفيش استجابة في <b>5 لـ 10 دقايق</b>، مع بدء <b>full continuous monitoring</b>.</li><li><b>10 لـ 20 دقيقة: second line antiepileptic loading</b> لو النوبات استمرت بعد الـ <b>benzodiazepines</b>، وواحد من: <b>Levetiracetam</b> <b>40 لـ 60 مجم/كجم</b> وريد (بحد أقصى <b>4.5 جم</b>)، أو <b>Fosphenytoin</b> <b>20 مجم PE/كجم</b> وريد (بحد أقصى <b>1500 مجم PE</b>)، أو <b>Valproate</b> <b>40 لـ 60 مجم/كجم</b> وريد (بحد أقصى <b>3000 مجم</b>).</li><li><b>20 لـ 40 دقيقة: refractory status epilepticus</b>. أمّن المسلك الهوائي مع <b>intubation</b> لو لسه، و<b>continuous EEG monitoring</b> لو ممكن، واعمل <b>coma</b> بـ <b>continuous infusion</b> لواحد من: <b>Midazolam</b> (<b>0.1 لـ 0.4 مجم/كجم/ساعة</b>)، أو <b>Propofol</b> (ابدأ <b>1 لـ 2 مجم/كجم</b> وعدّل لحد <b>4 لـ 10 مجم/كجم/ساعة</b>)، أو <b>Ketamine</b> (خصوصًا لو <b>hypotensive</b> أو في الحالات الـ <b>refractory</b>، ابدأ <b>1 مجم/كجم/ساعة</b> وعدّل لحد <b>5 مجم/كجم/ساعة</b>).</li><li><b>40 لـ 60 دقيقة: super-refractory status epilepticus</b>. حسّن أهداف الـ <b>continuous EEG</b>، وفكر في <b>thiopental</b> أو <b>pentobarbital infusion</b>، وإضافة <b>ketamine</b>، و<b>immunotherapy</b> لو فيه شك في سبب <b>autoimmune</b>. واطلب مساعدة <b>expert neurologist</b>.</li></ul>\n<p><b>Parallel actions and investigations</b> أثناء كده: <b>blood glucose</b> و<b>electrolytes</b> و<b>Ca/Mg/Phos</b>، و<b>ABG</b> و<b>lactate</b>، ومستويات <b>antiepileptic drugs</b> لو العيان معروف عنده صرع، و<b>toxicology screening</b> و<b>infection screening</b>، و<b>CT/MRI brain</b> بعد الاستقرار.</p>",
        "questions": [
            {
                "q": "عيان فاقد الوعي ووصل الطوارئ، ولسه مفيش أي تحاليل. إيه أهم تحليل في أول دقايق حسب الشابتر، وإيه اللي بيتعمل معاه في نفس المسار؟",
                "opts": [
                    "A. CT brain على طول قبل أي حاجة.",
                    "B. random blood sugar، ومعاه DON'T: dextrose لو فيه شك في hypoglycemia، oxygen لو فيه hypoxia، naloxone لو فيه شك في opioid overdose، وthiamine قبل الجلوكوز في الـ alcoholic والـ malnourished.",
                    "C. toxicology screening الأول.",
                    "D. lumbar puncture."
                ],
                "ans": "B",
                "why": "الشابتر بيقول إن أهم تحليل في أول دقايق هو random blood sugar، وإن المسار المتدرج بيبدأ بـ ABCs وبعدها DON'T (Dextrose وOxygen وNaloxone وThiamine قبل الجلوكوز في الـ alcoholic والـ malnourished)، وبعدها التحاليل الفورية ثم CT brain بدون صبغة.",
                "others": [
                    "A — الـ CT حجر الأساس لكن مش أول خطوة، والأولوية للـ ABCs وللأسباب القابلة للعكس فورًا.",
                    "C — الـ toxicology في خطوة متأخرة (الخطوة السادسة).",
                    "D — مش مذكور كخطوة في المسار المتدرج، والـ CT هو التصوير المطلوب."
                ]
            },
            {
                "q": "عيان عنده جلطة إسكيمية، الضغط 195/115، ومستوفي شروط الـ thrombolysis. إيه اللي الشابتر بيقوله؟",
                "opts": [
                    "A. ابدأ الـ thrombolytics على طول والضغط مش مهم.",
                    "B. الضغط لازم ينزل لأقل من 185/110 قبل الـ thrombolytics، مع تجنب الهبوط المفاجئ للحفاظ على cerebral perfusion.",
                    "C. نزّل الضغط لأقل من 140/90 قبل أي حاجة.",
                    "D. الضغط ده مش محتاج تدخل."
                ],
                "ans": "B",
                "why": "الشابتر بيحط من شروط الـ thrombolytic therapy إن الضغط أقل من 185/110 مم زئبق، وإن الضغط لازم ينزل قبل الـ thrombolytics لو أعلى من كده، وبيحذر من الهبوط المفاجئ للحفاظ على cerebral perfusion.",
                "others": [
                    "A — الشابتر بيشترط الضغط أقل من 185/110 قبل الحقن.",
                    "C — الهدف ده مش مذكور، والتدخل المستمر مطلوب فقط لو الضغط فوق 220/120 بدون reperfusion أو فوق 185/110 قبل tPA.",
                    "D — فيه حد واضح لازم يتحقق قبل الحقن."
                ]
            },
            {
                "q": "عيان عنده increased ICP بعد إصابة مخ شديدة، والـ Tier 0 و Tier 1 مش كافيين. إيه اللي في Tier 2؟",
                "opts": [
                    "A. decompressive craniectomy على طول.",
                    "B. mild hyperventilation لـ PaCO2 30-35 مم زئبق، وتعميق التهدئة، وhypothermia 32-34 درجة، وbarbiturates مع EEG.",
                    "C. mannitol bolus بس.",
                    "D. CSF drainage بس."
                ],
                "ans": "B",
                "why": "Tier 2 هو التصعيد المتوسط: mild hyperventilation لخفض PaCO2 لـ 30-35 مم زئبق (بحد أقصى 24 ساعة)، وتعميق التهدئة، وhypothermia 32-34 درجة، وbarbiturates مع EEG محجوزة للـ refractory بسبب خطر cardiovascular suppression.",
                "others": [
                    "A — الـ craniectomy في Tier 3، والعلاج الجراحي هو المستوى الأخير.",
                    "C — الـ mannitol في Tier 1 (hyperosmolar therapy).",
                    "D — الـ CSF drainage عبر EVD في Tier 1."
                ]
            },
            {
                "q": "عيان عنده convulsive status epilepticus، خد benzodiazepine ومحصلش استجابة بعد 5 لـ 10 دقايق. إيه الخطوة الجاية والجرعة؟",
                "opts": [
                    "A. كرر الـ benzodiazepine للأبد.",
                    "B. second line antiepileptic loading: levetiracetam 40-60 مجم/كجم (بحد أقصى 4.5 جم) أو fosphenytoin 20 مجم PE/كجم (بحد أقصى 1500 مجم PE) أو valproate 40-60 مجم/كجم (بحد أقصى 3000 مجم).",
                    "C. midazolam infusion فورًا.",
                    "D. CT brain قبل أي دواء."
                ],
                "ans": "B",
                "why": "الشابتر بيحدد في 10-20 دقيقة second line antiepileptic loading لو النوبات استمرت بعد الـ benzodiazepines، بالجرعات دي بالظبط.",
                "others": [
                    "A — التكرار مرة واحدة في 5-10 دقايق، وبعدها تنتقل للخط التاني.",
                    "C — الـ infusion (midazolam أو propofol أو ketamine) في مرحلة refractory status epilepticus 20-40 دقيقة.",
                    "D — التصوير بعد الاستقرار، والعلاج ميتأخرش."
                ]
            }
        ]
    },{
        "id": "ch9",
        "n": 9,
        "en": "Acute kidney injury in critically ill patients",
        "ar": "إصابة الكلى الحادة في العيان الحرج",
        "audio": {
         "src": "audio/fa-ch9.mp3",
         "dur": "12:58",
         "title": "9. Acute kidney injury in critically ill patients",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">المقدمة وتصنيف الشدة (KDIGO)</h4>\n<p>الـ <b>acute kidney injury (AKI)</b> مضاعفة شائعة وخطيرة في العيان الحرج، ومرتبطة بزيادة الـ <b>morbidity</b> والـ <b>mortality</b> وطول الإقامة في الـ <b>ICU</b>. ودور طبيب العناية إنه يشخص ويقيّم ويدير الـ <b>AKI</b> بسرعة لمنع التقدم وتقليل المضاعفات، والشابتر ده بيدي نظرة مختصرة على الـ <b>pathophysiology</b> والأسباب والتقييم الأولي والإدارة المبكرة.</p>\n<p>والتصنيف حسب <b>KDIGO</b> بيعتمد على الـ <b>serum creatinine</b> والـ <b>urine output</b>:</p>\n<ul><li><b>Stage 1</b>: الـ <b>creatinine</b> من <b>1.5 لـ 1.9</b> ضعف الأساس، أو زيادة بمقدار <b>0.3 مجم/دل</b> أو أكتر، والـ <b>urine output</b> أقل من <b>0.5 مل/كجم/ساعة</b> لمدة <b>6 لـ 12 ساعة</b>.</li><li><b>Stage 2</b>: الـ <b>creatinine</b> من <b>2 لـ 2.9</b> ضعف الأساس، والـ <b>urine output</b> أقل من <b>0.5 مل/كجم/ساعة</b> لمدة <b>12 ساعة</b> أو أكتر.</li><li><b>Stage 3</b>: الـ <b>creatinine</b> <b>3</b> أضعاف الأساس، أو زيادة لـ <b>4 مجم/دل</b> أو أكتر، أو بدء <b>RRT</b>.</li></ul>\n<p><b>Note</b>: لما تستخدم الـ <b>urine output</b> لتعريف الـ <b>AKI</b>، لازم الـ <b>oliguria</b> تستمر أكتر من <b>6 ساعات</b>؛ فما تستعجلش وتحكم على العيان إنه <b>AKI</b> قبل ما تعدي <b>6 ساعات</b> من الـ <b>oliguria</b>.</p>\n<h4 class=\"sh\">الفيزيولوجيا المرضية في الـ ICU</h4>\n<p>الـ <b>AKI</b> ناتجة عن طيف واسع من الأذى، وبيتصنف عادةً لـ <b>prerenal</b> (نقص الـ <b>renal perfusion</b> بسبب <b>hypotension</b> أو <b>hypovolemia</b> أو <b>shock</b>)، و<b>intrinsic (renal)</b> (أذى تركيبي في الـ <b>glomeruli</b> أو <b>tubules</b> أو <b>interstitium</b> أو <b>vasculature</b>)، و<b>postrenal</b> (انسداد في تدفق البول).</p>\n<p>وأشهر سبب للـ <b>intrinsic</b> هو <b>tubular injury (acute tubular necrosis, ATN)</b>، وهو أنجح سبب للـ <b>AKI</b> في العيان الحرج. والـ <b>ATN</b> بتيجي من <b>ischemia</b> أو <b>sepsis</b> أو <b>nephrotoxins</b>، وخلل وظيفة الـ <b>tubules</b> بيؤدي لـ <b>decreased GFR</b> و<b>tubular obstruction</b> و<b>filtrate back-leak</b> و<b>dysregulated reabsorption/secretion</b>.</p>\n<h4 class=\"sh\">ليه خلل الـ tubules أشيع من خلل الـ glomeruli في الـ ICU؟</h4>\n<p>الـ <b>tubular system</b> بيتأثر بالـ <b>acute ischemic insults</b> أكتر من الـ <b>glomerular system</b>. وأمراض الـ <b>glomeruli</b> (زي <b>glomerulonephritis</b>) عادةً <b>immune-mediated</b> وفرصتها أقل إنها تظهر كـ <b>de novo AKI</b> في عيان الـ <b>ICU</b>. أما الـ <b>tubular injury</b> فبتحصل مباشرة من <b>hemodynamic instability</b> و<b>sepsis</b> و<b>nephrotoxic medications</b> و<b>contrast exposure</b>، وكل دي مشاكل شائعة في العناية.</p>\n<p><b>وليه الـ ATN بتظهر بـ oliguria مع إن وظيفة الـ tubules الأساسية هي إعادة امتصاص الـ glomerular filtrate؟</b> ده تناقض ظاهري، والسبب إن الـ <b>tubular reabsorption</b> مضطربة بس العيان غالبًا <b>oliguric</b> لثلاث أسباب: (1) <b>reduced GFR</b> بسبب <b>intrarenal vasoconstriction</b> و<b>tubuloglomerular feedback</b>، و(2) <b>tubular obstruction</b> بالخلايا الميتة والـ <b>casts</b>، و(3) <b>back-leak</b> للـ <b>filtrate</b> في الـ <b>interstitium</b> من خلال الـ <b>epithelium</b> المتضرر. فإجمالي الـ <b>urine output</b> بيقل رغم اضطراب الامتصاص. وفي مرحلة الـ <b>recovery</b> بيتحسن الـ <b>GFR</b> قبل ما ترجع قدرة الـ <b>tubules</b> على الامتصاص، وده سبب الـ <b>polyuric phase</b> في الـ <b>AKI</b>.</p>\n<h4 class=\"sh\">جدول: أمراض الـ glomeruli مقابل أمراض الـ tubules</h4>\n<ul><li><b>Primary site of injury</b>: في الـ <b>glomerular disease</b> الـ <b>glomerular capillaries</b> و<b>basement membrane</b>، وفي الـ <b>tubular disease (ATN)</b> الـ <b>tubular epithelial cells</b>.</li><li><b>Main physiological role</b>: في الـ <b>glomerular</b> الـ <b>filtration of plasma</b> اللي بتحدد الـ <b>GFR</b>، وفي الـ <b>tubular</b> الـ <b>reabsorption &amp; secretion</b> اللي بتحدد توازن الـ <b>electrolyte</b> والسوائل.</li><li><b>Effect of injury</b>: في الـ <b>glomerular</b> اضطراب في الـ <b>filtration barrier</b> بيؤدي لـ <b>proteinuria</b> و<b>hematuria</b>، وفي الـ <b>tubular</b> اضطراب في الـ <b>reabsorption/secretion</b> بيؤدي لاختلال الـ <b>electrolyte/acid-base</b>.</li><li><b>Typical urine findings</b>: في الـ <b>glomerular</b> <b>RBC casts</b> و<b>dysmorphic RBCs</b> و<b>proteinuria</b> وغالبًا بكميات كبيرة، وفي الـ <b>tubular</b> <b>muddy brown granular casts</b> و<b>epithelial cell casts</b> و<b>mild proteinuria</b>.</li><li><b>Urine volume</b>: في الـ <b>glomerular</b> عادةً محفوظ أو قليل شوية، وفي الـ <b>tubular</b> <b>oliguria</b> في بداية الـ <b>ATN</b> و<b>polyuria</b> في مرحلة الـ <b>recovery</b>.</li><li><b>Clinical features</b>: في الـ <b>glomerular</b> <b>edema</b> و<b>hypertension</b> و<b>hematuria</b>، وفي الـ <b>tubular</b> <b>AKI</b> مع <b>oliguria/anuria</b> و<b>uremia</b> و<b>hyperkalemia</b> و<b>acidosis</b>.</li><li><b>ICU relevance</b>: الـ <b>glomerular</b> <b>rare</b> كـ <b>new-onset</b> في العناية، والـ <b>tubular</b> هي <b>most common AKI cause in ICU</b>.</li></ul>\n<h4 class=\"sh\">التقييم الأولي للعيان اللي عنده AKI</h4>\n<ul><li><b>History and risk factors</b>: <b>hypotension</b> و<b>sepsis</b> و<b>trauma</b> و<b>surgery</b> والتعرّض لـ <b>nephrotoxin</b> (<b>aminoglycosides</b> و<b>contrast</b> و<b>NSAIDs</b>).</li><li><b>Evaluate for pre-renal and post-renal possibilities</b>: حافظ على <b>MAP أكتر من 65 مم زئبق</b> وقيّم حالة الـ <b>volume status</b>، وما تستخدمش الـ <b>low CVP</b> كعلامة على الـ <b>hypovolemia</b> لأن ده خطأ كبير وممكن يكون قاتل: الـ <b>low CVP</b> قيمة طبيعية ومش معناها إن العيان <b>hypovolemic</b>. واستبعد علامات الانسداد (<b>bladder distension</b> بالـ <b>ultrasound</b>، و<b>catheter blockage</b>).</li><li><b>Investigations</b>: <b>serum creatinine</b> و<b>urea</b> و<b>electrolytes</b> (<b>K</b> و<b>Mg</b> و<b>phosphate</b>) و<b>acid-base status</b>؛ و<b>urinalysis</b> و<b>urine microscopy</b> للـ <b>casts</b> و<b>proteinuria</b> و<b>hematuria</b>.</li><li><b>Imaging</b>: <b>ultrasound</b> لاستبعاد الانسداد وتقييم حجم الكلية و<b>echogenicity</b>.</li></ul>\n<h4 class=\"sh\">استراتيجية الإدارة</h4>\n<p><b>1) تثبيت الـ renal perfusion</b>: اضمن <b>adequate renal perfusion</b> بتظبيط الـ <b>fluid balance</b> والـ <b>mean arterial pressure</b> (<b>MAP أكتر من 65 مم زئبق</b>). والـ <b>high CVP</b> بيضر الـ <b>renal perfusion</b> لأن <b>renal perfusion pressure = MAP − CVP</b>؛ فلازم تتجنب الـ <b>high CVP</b>، ولو موجود حاول ترفع الـ <b>MAP</b> بشكل معتدل تعويضًا لتأثيره على الـ <b>renal perfusion pressure</b>.</p>\n<p><b>2) تصحيح الـ hypovolemia لو موجودة</b> بـ <b>boluses</b> من الـ <b>balanced crystalloids</b> (<b>Ringer's lactate</b> أو <b>acetate</b>، وتجنب الـ <b>normal saline</b>).</p>\n<p>والطرق المناسبة لتأكيد الـ <b>hypovolemia</b>:</p>\n<ul><li>وجود الـ <b>oliguria</b> شرط ضروري لاقتراح احتمال الـ <b>hypovolemia</b>. ولو العيان عنده <b>impaired chemistry</b> (<b>urea</b> و<b>creatinine</b> و<b>K</b> و<b>blood gases</b>) بدون <b>oliguria</b>، فدي مش <b>pre-renal pathology</b>. لكن وجود الـ <b>oliguria</b> بيقترح الـ <b>hypovolemia</b> ومش بيؤكدها، لأن الـ <b>oliguria</b> موجودة في أمراض كتير وما ينفعش تبقى العلامة الوحيدة.</li><li>اكتشاف <b>low cardiac output</b> (أو <b>VTI</b>) اللي بيزيد مع <b>passive leg raising test</b> أو بعد إعطاء <b>250 مل crystalloid</b> على <b>10 دقايق</b> (<b>fluid challenge test</b>).</li><li>تاريخ واضح جدًا لفقد سوائل: عيان واصل جديد بـ <b>burn</b> أو <b>DKA</b> أو <b>high output fistula</b> أو <b>bleeding</b> أو عجوز <b>neglected</b>.</li></ul>\n<p><b>N.B.</b> إعطاء سوائل لعيان عنده <b>low CVP</b> ما يتعملش أبدًا، لأن الـ <b>low CVP</b> قيمة طبيعية ومش بتعكس الـ <b>hypovolemia</b>.</p>\n<p>والطرق المناسبة لاستبعاد الـ <b>hypovolemia</b>:</p>\n<ul><li>لو العيان <b>not oliguric</b>، فالحالة أقل احتمالًا إنها <b>pre-renal</b>.</li><li>وجود <b>edema</b> سريريًا (زي ورم في الطرفين العلوي والسفلي) أو بالأشعة (<b>B lines</b> في <b>lung ultrasound</b> و<b>pleural effusion</b> و<b>pericardial effusion</b> و<b>ascites</b> و<b>abdominal wall edema</b>).</li><li>وجود <b>high cardiac output</b> (أو <b>VTI</b>) بيستبعد الـ <b>hypovolemia</b>.</li><li>الـ <b>high CVP</b> ممكن يساعد في القرار لأنه بيعكس إن إعطاء سوائل هيضر؛ وهو ممكن يعكس <b>systemic venous congestion</b>، لكن ممكن كمان يكون بسبب <b>right-sided heart failure</b>.</li></ul>\n<p><b>3) تحديد وإزالة العوامل المحرّضة</b> (زي الأدوية الـ <b>nephrotoxic</b> ومصدر الـ <b>sepsis</b>) و<b>تعديل جرعات الأدوية حسب creatinine clearance</b>.</p>\n<p><b>4)</b> لو الـ <b>pre-renal</b> والـ <b>post-renal</b> اتستبعدوا، فسبب الـ <b>AKI</b> في الأغلب <b>renal etiology</b> وإدارتها غالبًا <b>conservative</b>.</p>\n<p><b>5) تدابير داعمة عامة في كل الحالات</b>:</p>\n<ul><li><b>Strict monitoring</b>: الـ <b>fluid balance</b> (in/out) كل <b>4 ساعات</b>؛ والـ <b>chemistry</b>: <b>serum K</b> و<b>blood gases</b> كل <b>12 ساعة</b> وبعد كل تصحيح؛ وباقي وظايف الكلى (<b>serum creatinine</b> و<b>urea</b>) تتقاس يوميًا.</li><li>قلل السوائل وحافظ على <b>zero balance</b> لتجنب الـ <b>fluid overload</b>.</li><li>صحّح المشاكل الخطيرة: <b>diuresis</b> لو فيه <b>congestion</b>، و<b>anti-hyperkalemia measures</b>، و<b>sodium bicarbonate</b> في الـ <b>metabolic acidosis</b> لو الـ <b>pH أقل من 7.2</b>.</li></ul>\n<p><b>6) الـ Renal Replacement Therapy (RRT)</b>: دواعيها بتتلخص في <b>critical clinical and metabolic pathologies resistant to medical correction</b>:</p>\n<ul><li><b>Refractory hyperkalemia</b> (<b>K أكتر من 7 mmol/L</b>).</li><li><b>Persistent acidosis</b> رغم التصحيح القوي بـ <b>NaHCO3</b>.</li><li><b>Severe congestion</b> مش مستجيبة للـ <b>aggressive diuresis</b>.</li><li><b>Uremic complications</b> (<b>encephalopathy</b> و<b>pericarditis</b>).</li><li><b>Persistent anuria</b> لمدة أكتر من <b>48 ساعة</b>.</li></ul>\n<p>و<b>اختيار الـ modality</b> بين <b>intermittent hemodialysis</b> و<b>continuous RRT</b> بيعتمد على <b>hemodynamic stability</b> والموارد المتاحة.</p>\n<h4 class=\"sh\">دواعي المدرات في العيان الحرج</h4>\n<ul><li>علاج الـ <b>fluid overload</b> (حتى لو الضغط واطي).</li><li>الوقاية من الـ <b>fluid overload</b> (زي عيان <b>oliguric</b> محتاج سوائل أساسية زي منتجات الدم أو التغذية).</li><li><b>Forced diuresis</b> لإزالة السموم.</li><li><b>Stress dose furosemide</b> (<b>10 لـ 20 مجم</b>) لعيان <b>CVS stable</b> و<b>well hydrated</b> وعنده <b>oliguria</b> أكتر من <b>3 ساعات</b> أثناء الجراحة أو <b>6 ساعات</b> في الـ <b>ICU</b>.</li></ul>\n<h4 class=\"sh\">المسار المتدرج للـ AKI</h4>\n<p>المسار بيبدأ بسؤال واحد: العيان <b>with oliguria</b> ولا <b>without oliguria</b>؟</p>\n<ul><li>لو <b>with oliguria</b>: حافظ على <b>MAP أكتر من 65 مم زئبق</b>، وافحص الـ <b>volume status</b> (<b>NOT CVP</b>)، واستبعد الـ <b>post-renal obstruction</b>. لو كل حاجة طبيعية، فمفيش <b>pre-renal</b> ولا <b>post-renal pathology</b>.</li><li>ولو <b>without oliguria</b>: الطريق بيوصّل مباشرة لنفس النقطة، إن الـ <b>renal pathology is confirmed</b>.</li><li>لما تتأكد الـ <b>renal pathology</b>، تعمل <b>5 نقط</b>: (1) تصحيح المشاكل الخطيرة: <b>congestion</b> يروح <b>diuresis</b>، و<b>hyperkalemia</b> تتصحح، و<b>acidosis</b> تتصحح؛ و(2) انتظار الـ <b>recovery</b>، ولو فيه <b>persistent anuria لمدة 48 ساعة</b> يروح <b>RRT</b>؛ و(3) تقليل السوائل؛ و(4) وقف الأدوية الـ <b>nephrotoxic</b> وتعديل الجرعات؛ و(5) لو المشكلة مستمرة رغم التصحيح الكامل أو فيه <b>uremic encephalopathy</b>، يروح <b>renal replacement therapy</b>.</li></ul>\n<h4 class=\"sh\">أخطاء شائعة لازم تتجنبها</h4>\n<ul><li>ما تستخدمش الـ <b>low CVP</b> كعلامة على الـ <b>hypovolemia</b>.</li><li>ما تستخدمش <b>dopamine</b> بجرعة <b>renal dose</b>.</li><li>ما تدّيش <b>diuretics</b> للوقاية من الـ <b>AKI</b> أو علاجه؛ استخدمها للوقاية من الـ <b>congestion</b> أو علاجه.</li></ul>",
        "questions": [
            {
                "q": "عيان في الـ ICU عنده oliguria، والـ CVP واطي (3 مم زئبق). إيه التصرف الصح حسب الشابتر؟",
                "opts": [
                    "A. تديله سوائل بسرعة لأن الـ low CVP معناه hypovolemia.",
                    "B. ما تعتمدش على الـ CVP: تحافظ على MAP أكتر من 65، وتقيّم الـ volume status بطرق تانية (passive leg raising أو fluid challenge)، وتستبعد الانسداد.",
                    "C. تبدأ dopamine بجرعة renal dose.",
                    "D. تبدأ RRT على طول."
                ],
                "ans": "B",
                "why": "الشابتر بيقول صريح إن low CVP قيمة طبيعية ومش بتعكس hypovolemia، وإن استخدامها كعلامة على الـ hypovolemia خطأ كبير وممكن يكون قاتل، والبديل إنك تحافظ على MAP أكتر من 65 وتقيّم الـ volume status وتستبعد الـ post-renal obstruction.",
                "others": [
                    "A — الشابتر بيحذر إن إعطاء سوائل لعيان low CVP ما يتعملش أبدًا.",
                    "C — dopamine بجرعة renal من الأخطاء الشائعة اللي لازم تتجنب.",
                    "D — الـ RRT لدواعي محددة (hyperkalemia refractory، acidosis مستمر، congestion شديد، uremic complications، أو anuria أكتر من 48 ساعة)."
                ]
            },
            {
                "q": "عيان عنده ATN وoliguria، وزميلك مستغرب: إزاي الـ tubules اللي وظيفتها الامتصاص بتعمل oliguria؟ إيه التفسير الصح؟",
                "opts": [
                    "A. لأن الـ tubular reabsorption بيزيد في الـ ATN.",
                    "B. لأن reduced GFR بسبب intrarenal vasoconstriction وtubuloglomerular feedback، مع tubular obstruction بالخلايا الميتة والـ casts، وback-leak للـ filtrate في الـ interstitium.",
                    "C. لأن الـ glomeruli بتتوقف تمامًا.",
                    "D. لأن الـ ADH بيقل في الـ ATN."
                ],
                "ans": "B",
                "why": "الشابتر بيشرح التناقض بثلاث ميكانيزمات: reduced GFR، وtubular obstruction بالخلايا النخرية والـ casts، وback-leak للـ filtrate في الـ interstitium من الـ epithelium المتضرر، فإجمالي الـ urine output بيقل رغم اضطراب الامتصاص.",
                "others": [
                    "A — الامتصاص مضطرب مش زايد، والـ oliguria سببها الميكانيزمات التلاتة.",
                    "C — الـ GFR بيقل مش بتتوقف، والـ polyuric phase بتحصل في الـ recovery.",
                    "D — الـ ADH مش تفسير الشابتر هنا."
                ]
            },
            {
                "q": "عيان عنده AKI ومش محتاج RRT لسه. إيه أهداف المراقبة والتدابير الداعمة اللي الشابتر بيحددها؟",
                "opts": [
                    "A. fluid balance كل 12 ساعة، وK وblood gases أسبوعيًا.",
                    "B. fluid balance كل 4 ساعات، وserum K وblood gases كل 12 ساعة وبعد كل تصحيح، وcreatinine وurea يوميًا، مع تقليل السوائل والحفاظ على zero balance.",
                    "C. مفيش مراقبة مطلوبة غير creatinine يوميًا.",
                    "D. سوائل بكميات كبيرة للحفاظ على urine output."
                ],
                "ans": "B",
                "why": "الشابتر بيحدد strict monitoring: fluid balance كل 4 ساعات، وchemistry (serum K وblood gases) كل 12 ساعة وبعد كل تصحيح، ووظايف الكلى (creatinine وurea) يوميًا، مع تقليل السوائل والحفاظ على zero balance لتجنب fluid overload.",
                "others": [
                    "A — التوقيتات غلط، والـ fluid balance كل 4 ساعات والـ chemistry كل 12 ساعة.",
                    "C — المراقبة أوسع من كده بكتير.",
                    "D — الشابتر بيقول العكس: restrict fluids وkeep zero balance."
                ]
            },
            {
                "q": "إيه دواعي الـ RRT الخمسة اللي الشابتر بيلخصها؟",
                "opts": [
                    "A. أي عيان عنده oliguria أكتر من 6 ساعات.",
                    "B. refractory hyperkalemia (K أكتر من 7)، acidosis مستمر رغم NaHCO3، severe congestion مش مستجيبة للـ diuresis، uremic complications (encephalopathy وpericarditis)، وpersistent anuria أكتر من 48 ساعة.",
                    "C. creatinine أكتر من 2 مجم/دل.",
                    "D. كل عيان AKI في الـ ICU."
                ],
                "ans": "B",
                "why": "الشابتر بيلخص دواعي الـ RRT في critical clinical and metabolic pathologies resistant to medical correction، وبيسرد الخمسة: refractory hyperkalemia، persistent acidosis، severe congestion، uremic complications، وpersistent anuria أكتر من 48 ساعة.",
                "others": [
                    "A — الـ oliguria 6 ساعات هي حد تعريف الـ AKI مش دواعي RRT.",
                    "C — الـ creatinine لوحده مش من الدواعي المذكورة.",
                    "D — الإدارة الأساسية conservative، والـ RRT للدواعي دي بس."
                ]
            }
        ]
    },{
        "id": "ch10",
        "n": 10,
        "en": "Acid-base disorders and interpretation of blood gases",
        "ar": "اضطرابات الـ acid-base وتفسير الـ blood gases",
        "audio": {
         "src": "audio/fa-ch10.mp3",
         "dur": "10:35",
         "title": "10. Acid-base disorders and interpretation of blood gases",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<p>تحليل الـ <b>arterial blood gas (ABG)</b> أداة تشخيصية سريعة لتقييم الـ <b>acid-base</b> والـ <b>ventilatory</b> والـ <b>oxygenation status</b>. والمسار المنظم بيديك نظرة شاملة على الـ <b>mixed disorders</b>، وبيساعدك تحدد السبب الأساسي وتوجّه العلاج.</p>\n<h4 class=\"sh\">الخطوات الأربع لتفسير الـ ABG</h4>\n<p><b>1) افحص الـ pH</b> (الطبيعي <b>7.35 لـ 7.45</b>): لو <b>pH أقل من 7.35</b> يبقى <b>acidemia</b>، ولو <b>pH أكتر من 7.45</b> يبقى <b>alkalemia</b>.</p>\n<p><b>2) افحص الـ CO2</b> لتحديد الاضطراب الأساسي: لو الـ <b>CO2</b> بيتحرك في نفس اتجاه الـ <b>pH</b> فالاضطراب الأساسي <b>metabolic</b>، ولو بيتحرك في الاتجاه المعاكس فالاضطراب الأساسي <b>respiratory</b>.</p>\n<p><b>3) افحص الـ expected compensation</b> لتحديد الـ <b>mixed disorders</b>: لو القيم المقاسة خرجت عن حدود التعويض المتوقع، فتشك في <b>mixed disorder</b>.</p>\n<h4 class=\"sh\">جدول قواعد التعويض</h4>\n<ul><li><b>Metabolic acidosis</b>: الـ <b>expected PaCO2</b> = (<b>1.5 × HCO3</b>) + <b>8 ± 2</b>. ولو الـ <b>actual CO2 أعلى</b> من المتوقع يبقى فيه <b>concomitant respiratory acidosis</b> (حتى لو الـ <b>CO2</b> أصلًا واطي)، ولو الـ <b>actual CO2 أقل</b> من المتوقع يبقى فيه <b>concomitant respiratory alkalosis</b>.</li><li><b>Metabolic alkalosis</b>: الـ <b>expected PaCO2</b> = (<b>0.7 × HCO3</b>) + <b>20 ± 5</b>.</li><li><b>Respiratory acidosis</b>: في الحالة <b>Acute</b> كل <b>10 مم زئبق</b> زيادة في الـ <b>CO2</b> فوق <b>40 مم زئبق</b> بيقابلها زيادة <b>1 mmol/L</b> في الـ <b>HCO3</b>؛ وفي الحالة <b>Chronic</b> كل <b>10 مم زئبق</b> زيادة بتقابلها زيادة <b>3 لـ 4 mmol/L</b> في الـ <b>HCO3</b>. ولو الـ <b>actual HCO3 أعلى</b> من المتوقع يبقى فيه <b>concomitant metabolic alkalosis</b> (حتى لو الـ <b>HCO3</b> أصلًا عالي).</li><li><b>Respiratory alkalosis</b>: في الحالة <b>Acute</b> كل <b>10 مم زئبق</b> نقص في الـ <b>CO2</b> تحت <b>40 مم زئبق</b> بيقابلها نقص <b>2 mmol/L</b> في الـ <b>HCO3</b>؛ وفي الحالة <b>Chronic</b> كل <b>10 مم زئبق</b> نقص بتقابلها نقص <b>4 لـ 5 mmol/L</b> في الـ <b>HCO3</b>. ولو الـ <b>actual HCO3 أقل</b> من المتوقع يبقى فيه <b>concomitant metabolic acidosis</b>.</li></ul>\n<h4 class=\"sh\">4) حساب الـ anion gap في حالة الـ metabolic acidosis</h4>\n<ul><li><b>الحساب</b>: <b>anion gap = (Na + K) − (Cl + HCO3)</b>.</li><li><b>القيمة الطبيعية</b>: أقل من <b>12 mmol/L</b>.</li><li><b>إمتى يتحسب؟</b> في الـ <b>metabolic acidosis</b>.</li><li><b>الدلالة</b>: الـ <b>elevated anion gap</b> بيعكس تراكم <b>unmeasured anions</b> زي الـ <b>lactate</b> أو الـ <b>ketones</b>، أما الـ <b>normal anion gap acidosis</b> فبيعكس فقد الـ <b>bicarbonate</b>.</li><li><b>تأثير الـ hypoalbuminemia</b>: كل <b>1 جم/لتر</b> نقص في الـ <b>albumin</b> بيقلل الـ <b>anion gap</b> بحوالي <b>0.25 mmol/L</b>، فاستخدم المعادلة المصححة: <b>corrected anion gap = anion gap − [0.25 (40 − serum albumin)]</b>. و<b>N.B.</b> استخدم <b>serum albumin</b> بالـ <b>g/L</b> مش بالـ <b>mg/dL</b> (الأول عشرة أضعاف التاني).</li><li><b>تأثير الـ hypophosphatemia</b>: ممكن تحتاج تصحيح إضافي بإضافة <b>1.5 × [phosphate] mmol/L</b> للقيمة.</li></ul>\n<p><b>عيوب الـ anion gap</b>:</p>\n<ul><li><b>reduced anions</b>، يعني <b>hypoalbuminemia</b>، وهي شائعة في المرض الحرج، وبتقلل الـ <b>anion gap</b> وتخفي <b>elevated AG</b>.</li><li><b>unmeasured cations</b> زي الـ <b>lithium</b> و<b>hyperglobulinemia</b> بتقلل الـ <b>anion gap</b>.</li><li><b>hypercalcemia</b> و<b>hypermagnesemia</b> بتقلل الـ <b>anion gap</b>.</li><li>أغلب أسباب الـ <b>acid-base disorders</b> بتتشخص سريريًا من غير حاجة لمعادلات معقدة.</li></ul>\n<h4 class=\"sh\">الـ Gap-gap (delta-delta)</h4>\n<ul><li>الـ <b>gap-gap</b> بيستخدم لتقييم الـ <b>mixed acid-base disorders</b> في العيان اللي عنده <b>metabolic acidosis</b>.</li><li><b>Gap-Gap = change in anion gap (AG − 12) / change in HCO3 (24 − HCO3)</b>.</li><li>التفسير: لو الناتج <b>حوالي 1</b> يبقى <b>pure high-anion-gap metabolic acidosis</b>؛ ولو <b>أكتر من 1.2</b> يبقى فيه <b>concurrent metabolic alkalosis</b> أو <b>chronic respiratory acidosis</b> (الـ <b>HCO3</b> أعلى من المتوقع)؛ ولو <b>أقل من 0.8</b> يبقى فيه <b>additional normal-anion-gap metabolic acidosis</b> (الـ <b>HCO3</b> أقل من المتوقع).</li><li><b>القيمة السريرية</b>: بيساعد تكشف <b>hidden mixed acid-base disorders</b> اللي مش واضحة من الـ <b>pH</b> أو الـ <b>bicarbonate</b> لوحدهم، وده بيوجه تشخيص وعلاج أدق.</li></ul>\n<h4 class=\"sh\">1) الـ Metabolic Acidosis</h4>\n<ul><li><b>Diagnosis</b>: <b>low pH</b> مع <b>low HCO3</b>.</li><li><b>High anion gap</b>: <b>sepsis</b>، و<b>lactic acidosis</b> بسبب <b>circulatory failure</b>، و<b>renal impairment</b>، و<b>DKA</b>، و<b>methanol</b>، و<b>salicylates</b>، و<b>propylene glycol</b>، و<b>isoniazid/iron</b>، و<b>ethylene glycol</b>.</li><li><b>Normal anion gap</b>: <b>diarrhea</b>، و<b>renal tubular acidosis</b>، و<b>early renal failure</b>، و<b>ureteric diversions</b>.</li><li><b>Management</b>: عالج السبب (<b>insulin</b> في الـ <b>DKA</b>، و<b>fluids/oxygen</b> في الـ <b>lactic acidosis</b>، و<b>dialysis</b> في الفشل الكلوي والسموم).</li><li><b>IV bicarbonate</b> لو الـ <b>pH أقل من 7.2</b> والسبب مش سهل تصحيحه بسرعة. والجرعة بتختلف حسب شدة الـ <b>acidosis</b> واستجابة العيان، والبداية المعتادة <b>50 meq</b>، وتتكرر كل <b>6 لـ 12 ساعة</b> وتزيد حسب الاستجابة، وممكن تتصاعد لحد <b>continuous infusion</b>.</li><li>أهم <b>side effect</b> للـ <b>IV bicarbonate</b> هو زيادة <b>serum sodium</b>، وممكن كمان يزود الـ <b>PCO2</b> وده بيحتاج <b>ventilatory status</b> كافي لطرده.</li></ul>\n<h4 class=\"sh\">2) الـ Metabolic Alkalosis</h4>\n<ul><li><b>Diagnosis</b>: <b>high pH</b> مع <b>high HCO3</b>.</li><li><b>Chloride-responsive</b>: <b>vomiting</b> و<b>gastric suction</b> و<b>diuretics</b>.</li><li><b>Chloride-resistant</b>: <b>primary hyperaldosteronism</b> و<b>Cushing's</b> و<b>severe hypokalemia</b>.</li><li><b>Management</b>: <b>normal saline</b> وتعويض <b>potassium</b> في الحالات الـ <b>chloride-responsive</b>؛ وعلاج السبب الـ <b>endocrine</b> في الحالات الـ <b>chloride-resistant</b>؛ وفي الحالات الـ <b>refractory</b>: <b>acetazolamide</b> أو <b>dialysis</b>.</li></ul>\n<h4 class=\"sh\">3) الـ Respiratory Acidosis</h4>\n<ul><li><b>Diagnosis</b>: <b>low pH</b> مع <b>high PaCO2</b>.</li><li><b>Acute</b>: <b>hypoventilation</b> بسبب <b>respiratory depression</b> أو أمراض <b>neuromuscular</b> حادة أو <b>upper airway obstruction</b>؛ والأمراض الشديدة في الـ <b>lower airway</b> (<b>acute severe asthma</b> و<b>acute COPD exacerbation</b>).</li><li><b>Chronic</b>: <b>COPD</b> و<b>obesity hypoventilation</b> وأمراض <b>neuromuscular</b> المزمنة.</li><li><b>Management</b>: أمّن المسلك الهوائي وحسّن التهوية، وفكر في وسايل أكتر توغلًا (<b>NIV</b> أو <b>invasive MV</b> في الحالات الشديدة)، وعالج السبب (<b>reversal of drugs</b> و<b>bronchodilators</b> و<b>secretion clearance</b>).</li></ul>\n<h4 class=\"sh\">4) الـ Respiratory Alkalosis</h4>\n<ul><li><b>Diagnosis</b>: <b>high pH</b> مع <b>low PaCO2</b>.</li><li><b>Hypoxemia</b> (بسبب أمراض <b>lung parenchymal</b> أو <b>pleural</b>) اللي بتعمل <b>tachypnea</b> و<b>hyperventilation</b> (<b>PE</b> و<b>pneumonia</b> و<b>high altitude</b>).</li><li>أمراض الـ <b>CNS</b> اللي بتعمل <b>hyperventilation</b> (<b>stroke</b> و<b>trauma</b> و<b>anxiety</b> و<b>fever</b> و<b>sepsis</b> و<b>pregnancy</b>).</li><li><b>Iatrogenic</b>: <b>high minute ventilation</b> في العيان اللي على <b>mechanical ventilation</b>.</li><li><b>Management</b>: <b>oxygen</b> للـ <b>hypoxemia</b>، وعلاج <b>pain</b> و<b>fever</b> و<b>anxiety</b> و<b>infection</b>، وتعديل إعدادات الـ <b>ventilator</b> بتقليل الـ <b>minute ventilation</b> لو السبب <b>iatrogenic</b>.</li></ul>\n<p><b>N.B.</b> الـ <b>respiratory alkalosis</b> بتحصل في حالات الـ <b>hypoxemia</b> بسبب أمراض في الـ <b>lung parenchyma</b> أو الـ <b>pleura</b>، ومش بسبب الـ <b>hypoventilation</b> ولا أمراض المسالك الهوائية الشديدة؛ لأن الأخيرة عادةً بتعمل <b>respiratory acidosis</b>.</p>\n<h4 class=\"sh\">الـ Mixed Disorders</h4>\n<ul><li><b>Diagnosis</b>: تعويض الاضطراب الأساسي بينحرف عن المعادلة المتوقعة، أو وجود <b>normal pH</b> مع <b>abnormal CO2</b> و<b>HCO3</b>.</li><li><b>Examples</b>: <b>sepsis/salicylate poisoning</b> = <b>metabolic acidosis + respiratory alkalosis</b>؛ و<b>COPD on diuretics</b> = <b>respiratory acidosis + metabolic alkalosis</b>.</li></ul>\n<h4 class=\"sh\">مبادئ الإدارة الأساسية في كل اضطرابات الـ acid-base</h4>\n<ul><li><b>Treat the cause first</b> (<b>DKA</b> و<b>sepsis</b> و<b>hypoventilation</b> و<b>hypoxemia</b>).</li><li><b>Support the physiology</b>: حافظ على <b>oxygen delivery</b> والـ <b>perfusion</b> والـ <b>electrolytes</b>.</li><li><b>Avoid overshoot</b>: التصحيح الزيادة ممكن يكون خطر زي الاضطراب الأساسي نفسه.</li><li><b>Use dialysis</b> في اضطرابات الـ <b>metabolic</b> المستعصية أو <b>toxin ingestion</b>.</li></ul>",
        "questions": [
            {
                "q": "عيان عنده metabolic acidosis، والـ anion gap المحسوب 10 mmol/L، والـ albumin عنده 20 جم/لتر. إيه اللي الشابتر بيقوله عن الـ anion gap هنا؟",
                "opts": [
                    "A. الـ anion gap طبيعي، فالحالة normal anion gap acidosis.",
                    "B. لازم تصحح الـ anion gap للـ albumin: corrected AG = AG − [0.25 (40 − serum albumin)]، لأن كل 1 جم/لتر نقص في الـ albumin بيقلل الـ anion gap بحوالي 0.25 mmol/L.",
                    "C. الـ anion gap مش بيتحسب في الـ metabolic acidosis.",
                    "D. تضيف 1.5 × [phosphate] وبس."
                ],
                "ans": "B",
                "why": "الشابتر بيقول إن الـ anion gap بيتأثر بالـ hypoalbuminemia، وكل 1 جم/لتر نقص في الـ albumin بيقلل الـ anion gap بحوالي 0.25 mmol/L، فلازم تستخدم المعادلة المصححة corrected anion gap = anion gap − [0.25 (40 − serum albumin)]، وبالـ g/L مش mg/dL.",
                "others": [
                    "A — الـ hypoalbuminemia بتخفي elevated AG، فالحكم بالطبيعي من غير تصحيح غلط.",
                    "C — الشابتر بيقول إنه بيتحسب في الـ metabolic acidosis.",
                    "D — تصحيح الـ phosphate إضافة تانية منفصلة، مش بديل عن تصحيح الـ albumin."
                ]
            },
            {
                "q": "مريض DKA عنده pH 7.05 والسبب (الـ DKA) بيتصحح بسرعة بالأنسولين والسوائل. إمتى تديله IV bicarbonate وحاجات إيه لازم تخلي بالك منها؟",
                "opts": [
                    "A. تديله bicarbonate على طول في أي acidosis.",
                    "B. الـ IV bicarbonate لو pH أقل من 7.2 والسبب مش سهل تصحيحه بسرعة؛ والبداية المعتادة 50 meq وتتكرر كل 6 لـ 12 ساعة، وأهم side effect زيادة serum sodium، وممكن يزود PCO2 فيحتاج ventilatory status كافي.",
                    "C. bicarbonate ممنوع تمامًا في الـ ICU.",
                    "D. تديله 500 meq مرة واحدة."
                ],
                "ans": "B",
                "why": "الشابتر بيحدد شرطين للـ IV bicarbonate: pH أقل من 7.2 وأن السبب مش سهل تصحيحه بسرعة، وبيحدد الجرعة (بداية 50 meq، تكرار كل 6 لـ 12 ساعة، تصعيد لحد continuous infusion حسب الاستجابة)، وأهم side effect (زيادة serum sodium) وخطر زيادة PCO2 اللي بيحتاج تهوية كافية.",
                "others": [
                    "A — فيه شرط pH أقل من 7.2 وشرط إن السبب مش سريع التصحيح.",
                    "C — الشابتر بيستخدمه بشروط.",
                    "D — الجرعة غلط تمامًا، والبداية 50 meq."
                ]
            },
            {
                "q": "عيان على الـ mechanical ventilation، وعنده high pH وlow PaCO2، ومفيش hypoxemia ولا أعراض CNS. إيه التفسير والتصرف؟",
                "opts": [
                    "A. respiratory acidosis ومحتاج زيادة minute ventilation.",
                    "B. respiratory alkalosis iatrogenic من high minute ventilation، والتصرف تعديل إعدادات الـ ventilator بتقليل الـ minute ventilation.",
                    "C. metabolic alkalosis ومحتاج normal saline.",
                    "D. mixed disorder ولا يتعمل حاجة."
                ],
                "ans": "B",
                "why": "الشابتر بيذكر الـ iatrogenic high minute ventilation في العيان اللي على mechanical ventilation كسبب للـ respiratory alkalosis (high pH وlow PaCO2)، وبيقول في الإدارة: عدّل إعدادات الـ ventilator بتقليل الـ minute ventilation لو السبب iatrogenic.",
                "others": [
                    "A — respiratory acidosis بتكون low pH مع high PaCO2، والعكس هنا.",
                    "C — metabolic alkalosis بتكون high pH مع high HCO3، والـ PaCO2 هنا واطي.",
                    "D — السبب واضح والتصرف محدد."
                ]
            },
            {
                "q": "إيه مبادئ الإدارة الأربعة اللي الشابتر بيحددها لكل اضطرابات الـ acid-base؟",
                "opts": [
                    "A. bicarbonate وdialysis وventilation وdiuretics.",
                    "B. عالج السبب أولًا، وادعم الفسيولوجيا (oxygen delivery وperfusion وelectrolytes)، وتجنب الـ overshoot لأن التصحيح الزيادة ممكن يكون خطر زي الاضطراب نفسه، واستخدم الـ dialysis في الاضطرابات الـ metabolic المستعصية أو toxin ingestion.",
                    "C. صحح الـ pH للرقم الطبيعي بأي طريقة.",
                    "D. استنى التعويض الطبيعي من غير تدخل."
                ],
                "ans": "B",
                "why": "الشابتر بيسرد المبادئ الأربعة: Treat the cause first، وSupport the physiology، وAvoid overshoot (overcorrection can be as dangerous as the primary disorder)، وUse dialysis for refractory metabolic disorders or toxin ingestion.",
                "others": [
                    "A — دي وسايل مش المبادئ الأربعة.",
                    "C — الشابتر بيحذر من الـ overshoot صريح.",
                    "D — فيه حالات محتاجة تدخل، والمبادئ بتقول عالج السبب وادعم الفسيولوجيا."
                ]
            }
        ]
    },{
        "id": "ch11",
        "n": 11,
        "en": "Common metabolic disorders in the ICU",
        "ar": "الاضطرابات الأيضية الشائعة في العناية",
        "audio": {
         "src": "audio/fa-ch11.mp3",
         "dur": "20:57",
         "title": "11. Common metabolic disorders in the ICU",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">الحُماض الكيتوني السكري (DKA): التشخيص</h4>\n<p><b>المعايير التشخيصية الأساسية، وكلها لازم تكون موجودة</b>:</p>\n<ul><li><b>Hyperglycemia</b>: سكر الدم الشعري <b>200 مجم/دل</b> أو أكتر.</li><li><b>Ketosis</b>: <b>blood ketones</b> <b>3.0 mmol/L</b> أو أكتر، <b>أو</b> <b>urine ketones</b> <b>++</b> أو أكتر بالـ <b>dipstick</b>.</li><li><b>Metabolic acidosis</b>: <b>arterial/venous pH أقل من 7.3</b>، أو <b>serum bicarbonate أقل من 15 mmol/L</b>.</li></ul>\n<p><b>العلامات الداعمة</b>: أعراض زي <b>polyuria</b> و<b>polydipsia</b> و<b>weight loss</b> و<b>fatigue</b> و<b>vomiting</b> و<b>abdominal pain</b> و<b>Kussmaul breathing</b> و<b>altered mental status</b>. وفي التحاليل: <b>raised anion-gap metabolic acidosis</b>، وعلامات <b>dehydration</b> (<b>elevated urea/creatinine</b>)، و<b>possible leukocytosis</b> لو فيه عدوى.</p>\n<h4 class=\"sh\">DKA: أول 60 دقيقة</h4>\n<ul><li><b>ABC approach</b>: قيّم الحاجة لتأمين المسلك الهوائي في حالة الـ <b>severe acidosis</b> والـ <b>disturbed consciousness level</b>.</li><li><b>Fluid resuscitation</b>: لو <b>SBP أكتر من 90 مم زئبق</b> ابدأ بـ <b>1 لتر balanced crystalloids</b> في أول ساعة؛ ولو <b>SBP أقل من 90</b> ادّي <b>500 مل على 10 لـ 15 دقيقة</b> وكرر لحد ما الـ <b>SBP</b> يبقى أكتر من 90 أو لحد <b>ثلاث boluses</b>. ولو مفيش تحسن بعد الثلاث boluses، فده <b>ICU admission</b> و<b>vasopressor infusion</b> لحد تقييم حجم السوائل بشكل نهائي. وانتباه خاص وتقييم أدق للسوائل في عيان الـ <b>cardiac</b> والـ <b>renal</b> والأطفال و<b>elderly</b> والـ <b>pregnant</b>.</li><li><b>Insulin infusion</b>: <b>0.1 unit/kg/h</b>، إلا لو فيه <b>severe hypokalemia</b>. ولو العيان بياخد <b>long-acting insulin analogue</b> زي <b>Lantus</b>، كمّل بنفس الجرعة والتوقيت.</li><li><b>Potassium check</b>: لو <b>أقل من 3.5 mmol/L</b> صحح البوتاسيوم <b>قبل</b> بدء الأنسولين؛ ولو بين <b>3.5 لـ 5.5</b> ضيف <b>40 mmol KCl</b> لكل لتر <b>crystalloid</b>؛ ولو <b>أكتر من 5.5</b> فمفيش تصحيح مطلوب.</li><li><b>Other investigations</b>: <b>kidney functions</b> و<b>CBC</b> و<b>electrolytes</b> و<b>ECG</b>.</li></ul>\n<h4 class=\"sh\">DKA: الإدارة بعد كده</h4>\n<ul><li><b>Monitoring</b>: <b>vital signs</b> والـ <b>urine output</b>؛ و<b>blood sugar</b> و<b>ketones</b> كل ساعة؛ و<b>serum potassium</b> و<b>venous blood gases</b> بعد ساعة ثم كل <b>ساعتين</b> لحد حل الـ <b>DKA</b>.</li><li><b>Fluid resuscitation</b>: <b>1 لتر balanced crystalloids كل ساعتين</b> على مدى الـ <b>4 ساعات</b> الجاية؛ ثم <b>1 لتر كل 4 ساعات</b> للـ <b>4 ساعات</b> اللي بعدها؛ وضيف <b>⁦10%⁩ glucose</b> بمعدل <b>125 مل/ساعة</b> لو <b>blood glucose أقل من 250 مجم/لتر</b>.</li><li><b>Insulin infusion</b>: قلل بنسبة <b>⁦50%⁩</b> لو الـ <b>random blood sugar أقل من 250</b>؛ وزود المعدل لو الأهداف مش بتتحقق: <b>blood sugar</b> مش بينزل بـ <b>50 مجم/لتر/ساعة</b>، أو <b>venous bicarbonate</b> مش بيطلع بـ <b>3 mmol/L/ساعة</b>، أو <b>blood ketones</b> مش بتقل بـ <b>0.5 mmol/L/ساعة</b>.</li><li><b>Detect precipitating causes</b> وعالجها، زي <b>infection</b> أو <b>missed insulin</b>.</li><li><b>Resolution of DKA</b> يتأكد لما <b>blood ketones أقل من 0.6 mmol/L</b>، و<b>venous pH 7.3</b> أو أكتر، و<b>serum bicarbonate 18 mmol/L</b> أو أكتر.</li></ul>\n<p><b>Critical alarms necessitating ICU admission and senior management</b>:</p>\n<ul><li><b>Persistent CVS failure</b> أو <b>oliguria</b> رغم <b>adequate fluid resuscitation</b>.</li><li><b>Disturbed consciousness level</b>.</li><li><b>Oxygen saturation أقل من ⁦92%⁩</b>.</li><li><b>Laboratory</b>: <b>pH أقل من 7</b>، <b>serum bicarbonate أقل من 10 mmol/L</b>، <b>ketones أكتر من 6 mmol/L</b>، <b>K أقل من 3.5 mmol/L</b>، <b>anion gap أكتر من 16</b>.</li><li><b>Vulnerable patients</b>: الحوامل، والأعمار المتطرفة، وأصحاب مشاكل القلب والكلى.</li></ul>\n<h4 class=\"sh\">DKA: نصائح وأخطاء شائعة</h4>\n<ul><li>فيه خبراء و<b>guidelines</b> لسه بيوصوا بـ <b>normal saline</b> بدل الـ <b>balanced crystalloid</b> في الإنعاش، خوفًا من إحداث أو تفاقم <b>cerebral edema</b> مع الـ <b>hypotonic balanced crystalloids</b>. والأدلة الحديثة بتدعم استخدام الـ <b>balanced crystalloids</b> لأنه أكتر فسيولوجية، إلا لو العيان <b>unconscious</b>.</li><li><b>Rapid correction of glucose level</b> لازم تتجنب، لأنها بتزود خطر <b>cerebral edema</b>.</li><li><b>Cerebral edema</b> هي <b>أشيع سبب للوفاة</b> في عيان الـ <b>DKA</b>.</li><li>تصحيح الـ <b>pH</b> بالـ <b>sodium bicarbonate</b> ممكن يتفكر فيه في الـ <b>severe acidosis</b> بـ <b>pH أقل من 7</b>.</li><li>ما تسمحش بحدوث <b>hypoglycemia</b>، لأنها بتعمل <b>rebound ketosis</b> و<b>brain damage</b>.</li><li>ما تعتمدش على <b>urinary ketone clearance</b> لتقييم حل الـ <b>DKA</b>؛ لأن <b>urine ketones</b> ممكن تفضل موجودة <b>24 ساعة</b> بعد حل الـ <b>DKA</b>.</li><li>ولو العيان عمل <b>DKA أثناء الجراحة</b> أو أثناء الإقامة في الـ <b>ICU</b> ومفيش علامات واضحة لـ <b>hypovolemia</b>، ما تكونش عدواني في تعويض السوائل، وقيّم الـ <b>fluid responsiveness</b>.</li></ul>\n<h4 class=\"sh\">الفشل الكبدي الحاد على المزمن (ACLF)</h4>\n<p>الـ <b>Acute-on-Chronic Liver Failure</b> متلازمة بتتميز بـ <b>acute decompensation of chronic liver disease</b> و<b>organ failure(s)</b> و<b>high short-term mortality</b>.</p>\n<p><b>العوامل المحرّضة الشائعة</b>: <b>infection</b>، وهي الأكثر شيوعًا زي <b>SBP</b> و<b>pneumonia</b>؛ و<b>alcohol-related hepatitis</b>؛ و<b>gastrointestinal bleeding</b>؛ و<b>drug-induced liver injury</b>؛ و<b>portal vein thrombosis</b>. وفي <b>⁦40%⁩</b> من الحالات مفيش محرّض محدد.</p>\n<p><b>Step 1: تحديد وعلاج المحرّض</b></p>\n<ul><li><b>Spontaneous bacterial peritonitis (SBP)</b>: <b>ascitic fluid tap</b> للـ <b>PMN count</b> والـ <b>culture</b>؛ و<b>empirical antibiotics</b> من عيلة <b>3rd generation cephalosporins</b>؛ و<b>albumin</b> <b>1.5 جم/كجم</b> في اليوم الأول و<b>1 جم/كجم</b> في اليوم الثالث.</li><li><b>GI bleeding</b>: <b>resuscitation</b> و<b>vasoactive drugs</b> (<b>terlipressin/octreotide</b>) و<b>endoscopic therapy</b> و<b>prophylactic antibiotics</b>.</li><li><b>Alcoholic hepatitis</b>: <b>corticosteroids</b> في عيانين مختارين.</li><li><b>HBV reactivation</b>: <b>antivirals</b>.</li></ul>\n<p><b>Step 2: دعم الأعضاء</b></p>\n<ul><li><b>Hemodynamics</b>: <b>fluid optimization</b> و<b>norepinephrine</b> بهدف <b>MAP أكتر من 65 مم زئبق</b>.</li><li><b>Respiratory</b>: <b>intubation</b> في الـ <b>advanced encephalopathy</b> أو الـ <b>ARDS</b>.</li><li><b>Coagulation</b>: صحح الـ <b>INR</b> بس لو فيه نزيف أو إجراء تداخلي، ومفيش <b>routine transfusion</b>.</li></ul>\n<p><b>تفاصيل دعم الأعضاء</b></p>\n<ul><li><b>Hepatorenal syndrome</b>: <b>albumin</b> <b>1 جم/كجم/يوم</b> لمدة يومين ثم <b>20 لـ 40 جم/يوم</b>؛ و<b>vasopressors</b> (<b>terlipressin</b> أو <b>norepinephrine</b>) أو (<b>midodrine</b> + <b>octreotide</b>)؛ و<b>renal replacement therapy</b> لو محتاج زي أي <b>AKI</b>.</li><li><b>Hepatic encephalopathy</b>: <b>lactulose</b> بجرعة أولية <b>20 لـ 30 جم</b> فم أو عن طريق <b>NG tube</b> كل <b>1 لـ 2 ساعة</b> لحد أول <b>bowel movement</b>؛ وصيانة <b>15 لـ 30 جم</b> كل <b>8 لـ 12 ساعة</b>؛ والهدف <b>2 لـ 3 soft stools</b> في اليوم؛ والبديل لو الفم مش ممكن <b>rectal lactulose</b> (<b>300 مل lactulose</b> في <b>700 مل ماء</b>). و<b>Rifaximin</b>، وهو <b>non-absorbable antibiotic</b> بيقلل البكتيريا المنتجة للأمونيا في الأمعاء، بجرعة <b>550 مجم</b> فم مرتين يوميًا.</li><li><b>Ascites</b>: <b>salt restriction</b> أقل من <b>2 جم/يوم</b>؛ و<b>diuretics</b> <b>spironolactone</b> و<b>furosemide</b>؛ ولو <b>tense ascites</b> فـ <b>large-volume paracentesis</b> مع <b>albumin</b> <b>6 لـ 8 جم</b> لكل لتر سوائل مسحوبة.</li></ul>\n<p><b>Step 3: الرعاية الأيضية والتغذوية</b>: <b>glucose</b> لتجنب الـ <b>hypoglycemia</b> بالتسريب؛ و<b>electrolytes</b> بتصحيح <b>Na</b> و<b>K</b> و<b>phosphate</b> و<b>Mg</b>؛ و<b>nutrition</b> بـ <b>early enteral feeding</b>، والـ <b>protein restriction</b> مش مطلوبة بشكل روتيني.</p>\n<p><b>Step 4: تقييم إمكانية الزراعة (transplant)</b>.</p>\n<h4 class=\"sh\">ارتفاع البوتاسيوم (hyperkalemia)</h4>\n<p>الـ <b>hyperkalemia</b> بتتعرف كـ <b>serum potassium أكتر من 5.5 mmol/L</b>، وبتتصنف: <b>mild</b> من <b>5.5 لـ 5.9</b>؛ و<b>moderate</b> من <b>6.0 لـ 6.4</b>؛ و<b>severe</b> <b>6.5 أو أكتر</b> أو أي مستوى مع <b>ECG changes</b>. وهي حالة مهددة للحياة بسبب تأثيرها على الـ <b>cardiac conduction</b>.</p>\n<p><b>الفيزيولوجيا المرضية</b>: خلل في الإخراج الكلوي (زي <b>AKI</b> و<b>CKD</b> و<b>hypoaldosteronism</b>)، أو <b>transcellular shift</b> (زي <b>acidosis</b> و<b>crush injury</b> و<b>rhabdomyolysis</b> و<b>hemolysis</b>).</p>\n<p><b>العلامات</b>: <b>neuromuscular</b> زي <b>weakness</b> و<b>flaccid paralysis</b>؛ و<b>cardiac</b> زي <b>conduction abnormalities</b> و<b>arrhythmias</b>.</p>\n<ul><li><b>من 5.5 لـ 6.5 mmol/L</b>: <b>tall peaked T waves</b> بقاعدة ضيقة، وأفضل رؤية في الـ <b>precordial leads</b>.</li><li><b>من 6.5 لـ 8.0 mmol/L</b>: <b>peaked T waves</b> و<b>prolonged PR interval</b> و<b>decrease amplitude of P waves</b> و<b>widening of QRS complex</b>.</li><li><b>أكتر من 8.0 mmol/L</b>: <b>absence of T wave</b>، و<b>intraventricular blocks</b>، و<b>fascicular blocks</b>، و<b>bundle branch blocks</b>، و<b>QRS axis shift</b>، و<b>progressive widening of QRS</b> لحد <b>bizarre morphology</b> و<b>sine wave pattern</b> (نظم <b>sinoventricular</b>) و<b>VF</b> و<b>asystole</b>.</li></ul>\n<p><b>مبادئ الإدارة</b>: تثبيت <b>cardiac membrane</b>، وتحويل البوتاسيوم لداخل الخلية، وإخراج البوتاسيوم من الجسم.</p>\n<h4 class=\"sh\">إدارة الـ hyperkalemia الحادة</h4>\n<ul><li><b>استبعد hemolyzed sample</b> أولًا.</li><li>لو العيان على <b>chronic regular dialysis</b>، عجّل جلسة الغسيل الجاية.</li><li><b>Cardiac membrane stabilization</b>: دواعيها <b>ECG changes</b> أو <b>K 6.5 mmol/L أو أكتر</b> (حتى بدون <b>ECG changes</b>). والعلاج <b>calcium gluconate ⁦10%⁩</b>: <b>10 مل وريد على 2 لـ 5 دقايق</b>، وتتكرر بعد <b>5 لـ 10 دقايق</b> لو <b>ECG changes</b> استمرت.</li><li><b>Shift potassium intracellularly</b>: <b>insulin + glucose</b>، <b>regular insulin 10 units وريد</b> مع <b>25 جم glucose</b> (وبينزل البوتاسيوم <b>0.6 لـ 1.2 mmol/L</b>)؛ و<b>B2-agonist (salbutamol)</b> <b>5 مجم/ساعتين nebulized</b>؛ و<b>sodium bicarbonate</b> بس لو فيه <b>metabolic acidosis</b>.</li><li><b>Remove potassium from the body</b>: <b>loop diuretics</b> لو الـ <b>urine output</b> كافي والعيان مش في <b>shock</b>؛ و<b>hemodialysis</b> في الـ <b>life-threatening hyperkalemia</b> المستعصية على كل التدابير أو لو العيان أصلًا على غسيل منتظم فعجّل الجلسة؛ و<b>GI potassium binders</b>، ودي <b>slow onset</b> ومش للطوارئ وبس كـ <b>adjuvant</b> في الحالات المستمرة: <b>sodium polystyrene sulfonate</b> <b>15 لـ 60 جم</b> يوميًا، و<b>sodium zirconium cyclosilicate</b> <b>10 جم</b> ثلاث مرات يوميًا، و<b>patiromer</b> <b>8.4 جم/يوم</b>.</li></ul>\n<h4 class=\"sh\">انخفاض البوتاسيوم (hypokalemia)</h4>\n<p><b>التعريف</b>: <b>serum potassium أقل من 3.5 mmol/L</b>، والشدودة: <b>mild</b> من <b>3.0 لـ 3.5</b>، و<b>moderate</b> من <b>2.5 لـ 3.0</b>، و<b>severe أقل من 2.5</b>.</p>\n<p><b>الأسباب الشائعة</b>: <b>diuretics</b>، و<b>GI losses</b> (<b>vomiting</b> و<b>diarrhea</b> و<b>NG suction</b>)، و<b>metabolic alkalosis</b>، و<b>insulin therapy</b>، و<b>beta-agonists</b>، و<b>hypomagnesemia</b>.</p>\n<p><b>العلامات</b>: أعراض زي <b>weakness</b> و<b>cramps</b> و<b>ileus</b> و<b>paralysis</b>؛ وتغيرات <b>ECG</b>: <b>flattened T waves</b> و<b>ST depression</b> و<b>U waves</b> و<b>arrhythmias</b> (<b>VT</b> و<b>VF</b>).</p>\n<ul><li><b>Replacement</b>: <b>oral</b> وده المفضل لو الأمعاء شغالة والحالة mild أو moderate، بـ <b>potassium chloride 40 لـ 100 mmol/يوم</b> جرعات مقسمة. و<b>IV</b> في الحالات الشديدة أو اللي مش قادرة تاخد فم: <b>20 لـ 40 mmol KCl</b> بالتسريب على <b>2 لـ 4 ساعات</b>، والمعدل بيتعدل حسب الشدة، والتخفيف بيتعدل حسب حالة السوائل. ويفضل التعويض في <b>CVL</b> لو الجرعة كبيرة أو متكررة، والـ <b>peripheral line</b> مقبول بس مخفف.</li><li><b>Recheck serum K</b> كل <b>2 لـ 4 ساعات</b> حسب الشدة.</li><li>تجنب المحاليل اللي فيها <b>glucose</b> لأنها ممكن تزود الـ <b>hypokalemia</b> عن طريق إطلاق الـ <b>insulin</b>.</li><li><b>Correct contributing factors</b>: تعويض <b>magnesium</b> وريد لو واطي؛ ووقف الأدوية المتسببة زي <b>loop/thiazide diuretics</b> و<b>steroids</b> و<b>beta-agonists</b>؛ وعلاج السبب الأساسي زي <b>GI losses</b> و<b>alkalosis</b> و<b>insulin excess</b>.</li></ul>\n<p><b>Common mistake</b>: ما تستعجلش بالتصحيح الوريدي في الحالات البسيطة اللي مفيش فيها أعراض واتكشفت صدفة في تحاليل روتينية.</p>\n<h4 class=\"sh\">انخفاض الصوديوم (hyponatremia)</h4>\n<p><b>التعريف</b>: <b>serum sodium أقل من 135 mmol/L</b>. والتصنيف والعلامات: <b>mild</b> من <b>130 لـ 134</b> مع <b>nausea</b> و<b>headache</b>؛ و<b>moderate</b> من <b>125 لـ 129</b> مع <b>vomiting</b> و<b>confusion</b>؛ و<b>severe أقل من 125</b> مع <b>coma</b> و<b>convulsions</b>.</p>\n<p><b>أهم مضاعفة لازم تتجنبها</b>: في الحالات الحادة (<b>أقل من 48 ساعة</b>) <b>cerebral edema</b>، وفي الحالات المزمنة (<b>أكتر من 48 ساعة</b>) <b>osmotic demyelination</b> لو التصحيح زيادة.</p>\n<p><b>Step 1: التصحيح الطارئ في الحالات الشديدة الأعراض</b></p>\n<ul><li><b>الدواعي</b>: أعراض شديدة زي <b>DCL</b> و<b>convulsion</b> و<b>cardiorespiratory distress</b>؛ أو أعراض متوسطة زي <b>vomiting</b> و<b>confusion</b> في عيانين عاليي الخطورة للتطور لمضاعفات مهددة للحياة.</li><li><b>Regimen</b>: <b>American</b> <b>100 مل NaCl ⁦3%⁩</b> على <b>10 دقايق</b> لحد <b>3 مرات</b>؛ و<b>European</b> <b>150 مل NaCl ⁦3%⁩</b> على <b>20 دقيقة</b> لحد <b>مرتين</b>؛ ولو الأعراض mild أو moderate وخطر الـ <b>herniation</b> واطي <b>0.5 لـ 2 مل/كجم/ساعة</b>.</li><li><b>Desired rate of correction</b>: <b>4 لـ 6 mEq/L</b> في <b>1 لـ 2 ساعة</b>.</li></ul>\n<p><b>Step 2: تأكيد إنها hypotonic hyponatremia حقيقية</b> بقياس <b>serum osmolality</b>: <b>hypotonic (true)</b> أقل من <b>280 mOsm/kg</b>؛ و<b>isotonic (pseudo)</b> من <b>280 لـ 295</b>، وفيها زيادة مواد مذابة في الدم (<b>lipids</b> أو <b>proteins</b>) بتعمل <b>laboratory artifact</b>؛ و<b>hypertonic (trans-locational)</b> بزيادة <b>effective osmoles</b> (<b>glucose</b> و<b>mannitol</b>) اللي بترفع الـ <b>serum osmolality</b> وبتسحب الماء للـ <b>intravascular space</b>.</p>\n<p><b>Step 3: تحديد نوع الـ hyponatremia بتقييم الـ volume status</b>:</p>\n<ul><li><b>Hypovolemic hyponatremia</b>: أعد الـ <b>volume</b> (<b>normal saline</b> + <b>salt tablets</b>) ووقف الـ <b>diuretics</b> لو موجودة.</li><li><b>Euvolemic hyponatremia</b>: <b>fluid restriction</b> ± (<b>diuretics</b>، <b>salt tablets</b>، <b>tolvaptan</b> وهو <b>vasopressin antagonist</b>).</li><li><b>Hypervolemic hyponatremia</b>: <b>fluid restriction</b> (± <b>loop diuretics</b>) وعلاج السبب.</li></ul>\n<p><b>Step 4: تحديد السبب بالظبط بدراسات البول</b>: <b>urinary Na أكتر من 30 mEq/L</b> يبقى أسباب كلوية أو <b>SIADH</b>؛ و<b>urinary Na أقل من 30</b> يبقى أسباب <b>extrarenal</b>.</p>\n<p><b>Step 5: المتابعة وأهداف التصحيح</b>: تابع مستوى الوعي و<b>serum Na كل 6 ساعات</b>؛ وحدود التصحيح <b>أقل من 8 mmol/L في اليوم</b>.</p>\n<p>وفي المسار السريري: <b>hypovolemia</b> مع <b>urine Na أكتر من 30</b> معناها <b>renal loss</b> (<b>diuretics</b> و<b>glucosuria</b>)، وعلاجها وقف المدرات وتعويض الحجم وملح فم مع الأكل، وفكر في <b>fludrocortisone</b> لو الـ <b>K</b> واطي؛ ولو <b>urine Na أقل من 30</b> فـ <b>non-renal loss</b> (<b>diarrhea</b> و<b>bleeding</b>). و<b>euvolemia</b> مع <b>urine Na أكتر من 30</b> و<b>أكتر من 1003</b> و<b>أكتر من 100 mOsm/kg</b> معناها <b>SIADH</b> أو <b>glucocorticoid deficiency</b> أو <b>hypothyroid</b>، ولو أقل من كده فـ <b>excessive water intake</b> أو <b>low salt intake</b>، والعلاج <b>fluid restriction</b> و<b>loop diuretics</b>، ولو <b>SIADH</b> فيه <b>tolvaptan</b> و<b>urea</b> و<b>SGLT2i</b>. و<b>hypervolemia</b> مع <b>urine Na أكتر من 30</b> معناها <b>AKI</b> أو <b>CKD</b>، ولو أقل من 30 فـ <b>heart failure</b> و<b>cirrhosis</b> و<b>nephrotic</b>، وفي الآخر <b>treat the cause</b>.</p>\n<h4 class=\"sh\">ارتفاع الصوديوم (hypernatremia)</h4>\n<p><b>التعريف والعلامات</b>: <b>serum sodium أكتر من 145 mmol/L</b>، وده بيعكس <b>water deficit</b> نسبةً للصوديوم. والعلامات بتبدأ من <b>thirst</b> و<b>lethargy</b> و<b>weakness</b> لحد <b>confusion</b> و<b>convulsions</b> وأخيرًا <b>coma</b>.</p>\n<p><b>التصنيف</b>: <b>mild</b> من <b>146 لـ 149</b>؛ و<b>moderate</b> من <b>150 لـ 159</b>؛ و<b>severe</b> <b>159 أو أكتر</b>.</p>\n<p><b>الفيزيولوجيا المرضية</b>: <b>free water loss</b> وهي أشيع سبب؛ و<b>impaired thirst</b> أو عدم الوصول للماء؛ و<b>excess sodium gain</b> وهي أقل شيوعًا.</p>\n<p><b>Step 1: تقييم الـ volume status</b>: <b>hypovolemic</b> (فقد ماء وصوديوم والماء هو الغالب)؛ و<b>euvolemic</b> (فقد ماء صافي زي <b>diabetes insipidus</b>)؛ و<b>hypervolemic</b> (زيادة صوديوم).</p>\n<p><b>Step 2: تحديد السبب</b>: <b>urine osmolality</b> وهي <b>الاختبار الأساسي</b>: <b>أقل من 300 mOsm/kg</b> معناها <b>renal loss of water</b> زي <b>DI</b>؛ و<b>أكتر من 600 mOsm/kg</b> معناها <b>extrarenal loss of water</b>. و<b>desmopressin test</b> بيفرق بين <b>central DI</b> و<b>renal DI</b>.</p>\n<p><b>Step 3: تقييم الشدة والمزمن/الحاد</b>: <b>acute (أقل من 48 ساعة)</b> التصحيح السريع بيتحمل؛ و<b>chronic (أكتر من 48 ساعة)</b> التصحيح البطيء إجباري (<b>0.5 mmol/L/ساعة</b> يعني <b>12 mmol/L/يوم</b>).</p>\n<p><b>Step 4: حساب عجز الماء</b>: <b>Water deficit = TBW × ([serum Na/140] − 1)</b>، و<b>TBW ≈ 0.6</b> للرجالة و<b>0.5</b> للستات و<b>0.45</b> للعجوز، مضروبة في <b>BW</b>.</p>\n<p><b>Step 5: استراتيجية تعويض السوائل</b>:</p>\n<ul><li><b>Hypovolemic hypernatremia</b>: أعد الـ <b>volume deficit</b> بـ <b>⁦0.9%⁩ NaCl</b> وبعدها انتقل لتصحيح الصوديوم بـ <b>free water</b> أو <b>⁦0.45%⁩ NaCl</b>.</li><li><b>Euvolemic hypernatremia</b> زي <b>DI</b>: صحح الـ <b>water deficit</b> بـ <b>free water</b> من <b>D⁦5%⁩</b>. وإدارة الـ <b>DI</b>: في <b>central DI</b> <b>desmopressin</b>، وفي <b>nephrogenic DI</b> <b>thiazides</b>.</li><li><b>Hypervolemic hypernatremia</b>: إزالة الصوديوم بـ <b>diuretics</b> مع <b>D⁦5%⁩</b> أو <b>free water</b>.</li></ul>\n<p><b>Clinical tips</b>: أشيع أسباب الـ <b>hypernatremia</b> المكتسبة في الـ <b>ICU</b> في غير مرضى الأعصاب هي: <b>inadequate free water</b>، و<b>excess diuretics</b>، و<b>high sodium load</b> في السوائل الوريدية اليومية. وفي وصف سوائل الصيانة استخدم سوائل خالية من الصوديوم زي <b>D5</b> أو <b>D10</b> وقلل السوائل الغنية بالصوديوم لأقل من <b>1 لتر</b>. والتصحيح السريع للـ <b>hypernatremia</b> بيؤدي لـ <b>brain edema</b>، والـ <b>urine osmolality</b> هي الاختبار الأساسي.</p>",
        "questions": [
            {
                "q": "عيان DKA وواصل، والـ SBP 80، والـ potassium 3.2 mmol/L. إيه الترتيب الصح لأول 60 دقيقة حسب الشابتر؟",
                "opts": [
                    "A. ابدأ insulin 0.1 unit/kg/h فورًا وبعدها صحح البوتاسيوم.",
                    "B. سوائل: 500 مل balanced crystalloids على 10-15 دقيقة وكرر لحد SBP أكتر من 90 أو 3 boluses، وصحح البوتاسيوم قبل بدء الأنسولين لأنه أقل من 3.5.",
                    "C. ابدأ 1 لتر سوائل في أول ساعة مهما كان الضغط.",
                    "D. أعمل CT مخ قبل أي حاجة."
                ],
                "ans": "B",
                "why": "الشابتر بيقول: لو SBP أقل من 90 ادّي 500 مل على 10-15 دقيقة وكرر لحد ما الضغط يبقى أكتر من 90 أو لحد 3 boluses، ولو البوتاسيوم أقل من 3.5 صححه قبل بدء الأنسولين، والأنسولين 0.1 unit/kg/h إلا لو فيه severe hypokalemia.",
                "others": [
                    "A — الأنسولين قبل تصحيح البوتاسيوم خطر، والشابتر بيقول صحح البوتاسيوم الأول لو أقل من 3.5.",
                    "C — الـ 1 لتر في أول ساعة للعيان اللي SBP أكتر من 90، مش للعيان الهابط.",
                    "D — مفيش حاجة في الشابتر عن تصوير المخ في أول 60 دقيقة."
                ]
            },
            {
                "q": "عيان DKA بقاله 6 ساعات على الأنسولين. إيه اللي يؤكد إن الـ DKA اتحل؟",
                "opts": [
                    "A. blood glucose أقل من 200.",
                    "B. blood ketones أقل من 0.6 mmol/L، وvenous pH 7.3 أو أكتر، وserum bicarbonate 18 mmol/L أو أكتر.",
                    "C. urine ketones بقت سالبة.",
                    "D. العيان بقى واعي."
                ],
                "ans": "B",
                "why": "الشابتر بيحدد Resolution of DKA بثلاث معايير: blood ketones أقل من 0.6 mmol/L، وvenous pH 7.3 أو أكتر، وserum bicarbonate 18 mmol/L أو أكتر.",
                "others": [
                    "A — سكر الدم لوحده مش معيار حل، والشابتر بيقول ما تعتمدش على حاجة واحدة.",
                    "C — الشابتر بيقول صريح: ما تعتمدش على urinary ketone clearance، لأن urine ketones ممكن تفضل 24 ساعة بعد حل الـ DKA.",
                    "D — تحسن الوعي مش معيار الحل المذكور."
                ]
            },
            {
                "q": "عيان عنده hyperkalemia وserum K = 6.8 mmol/L، والـ ECG لسه طبيعي. إيه أول خطوة علاجية حسب الشابتر؟",
                "opts": [
                    "A. مفيش حاجة لأن الـ ECG طبيعي.",
                    "B. cardiac membrane stabilization بـ calcium gluconate 10% 10 مل وريد على 2-5 دقايق، لأن الدواعي تشمل K 6.5 أو أكتر حتى بدون ECG changes، وبعدها shift ثم remove.",
                    "C. hemodialysis فورًا.",
                    "D. sodium bicarbonate على طول."
                ],
                "ans": "B",
                "why": "الشابتر بيقول إن تثبيت الـ cardiac membrane دواعيه ECG changes أو K 6.5 mmol/L أو أكتر (حتى بدون ECG changes)، والجرعة calcium gluconate 10% 10 مل وريد على 2-5 دقايق وتتكرر بعد 5-10 دقايق لو التغيرات استمرت، وبعدها الـ shift ثم الـ removal.",
                "others": [
                    "A — الـ K نفسه دواعي تثبيت الغشاء حتى لو الـ ECG طبيعي.",
                    "C — الغسيل للحالات المهددة للحياة المستعصية على كل التدابير، أو لو العيان أصلًا على غسيل منتظم.",
                    "D — bicarbonate بس لو فيه metabolic acidosis، ومش أول خطوة."
                ]
            },
            {
                "q": "عيان عنده hyponatremia شديدة الأعراض (تشنجات)، ووصل بعد 3 ساعات من بداية الأعراض. إيه التصحيح الصح ومعدل التصحيح المطلوب؟",
                "opts": [
                    "A. NaCl 3% جرعة 100 مل على 10 دقايق لحد 3 مرات (أو 150 مل على 20 دقيقة لحد مرتين)، بهدف 4-6 mEq/L في 1-2 ساعة.",
                    "B. normal saline بسرعة لحد ما الصوديوم يرجع طبيعي.",
                    "C. fluid restriction بس.",
                    "D. تصحيح الصوديوم 12 mmol/L في أول ساعة."
                ],
                "ans": "A",
                "why": "الشابتر بيقول في Step 1: التصحيح الطارئ للحالات الشديدة الأعراض بـ 100 مل NaCl 3% على 10 دقايق لحد 3 مرات (American) أو 150 مل على 20 دقيقة لحد مرتين (European)، والـ desired rate of correction 4-6 mEq/L في 1-2 ساعة.",
                "others": [
                    "B — الـ normal saline مش العلاج هنا؛ التصحيح بالـ 3% NaCl، والـ normal saline مكانه في الحالات الـ hypovolemic مع تصحيح البوتاسيوم.",
                    "C — الـ fluid restriction للحالات الـ euvolemic غير الشديدة الأعراض، مش للتشنجات.",
                    "D — المعدل ده أعلى بكتير من المطلوب: الهدف 4-6 mEq/L في 1-2 ساعة، وحدود التصحيح أقل من 8 mmol/L في اليوم."
                ]
            }
        ]
    },
    {
        "id": "ch12",
        "n": 12,
        "en": "Nutrition in critically ill patients",
        "ar": "التغذية في مرضى العناية المركزة",
        "audio": {
         "src": "audio/fa-ch12.mp3",
         "dur": "8:04",
         "title": "12. Nutrition in critically ill patients",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">طرق التغذية</h4>\n<ul><li><b>Oral</b>: الأكل عن طريق الفم.</li><li><b>Enteral nutrition</b>: عن طريق <b>nasogastric tubes</b>، أو <b>feeding gastrostomy</b>، أو <b>feeding jejunostomy</b>.</li><li><b>Parenteral nutrition</b>: إما <b>total parenteral nutrition</b>، أو <b>partial (supplementary) nutrition</b> جنب الطريق الفموي أو المعوي.</li></ul>\n<h4 class=\"sh\">المقاربة العامة للتغذية والسوائل في العناية</h4>\n<ul><li><b>1)</b> لو العيان يقدر ياخد أكل فموي ← ابدأ <b>oral feeding</b>.</li><li><b>2)</b> لو مش قادر ياخد فموي ← ابدأ <b>enteral feeding</b> لو ممكن.</li><li><b>3)</b> لو الـ <b>enteral</b> مش ممكن والعيان <b>malnourished</b> ← ابدأ <b>parenteral nutrition</b>.</li><li><b>4)</b> لو الـ <b>enteral</b> مش ممكن والعيان <b>مش malnourished</b> ← ادّي <b>non-nutritional intravenous fluids</b> (<b>balanced crystalloids</b> وجلوكوز ⁦5%⁩).</li><li><b>5)</b> لو العيان عدّى <b>3-7 أيام</b> على سوائل وريدية غير غذائية ولسه مش قادر يوصل احتياجه الكامل عن طريق الفم أو المعي ← ابدأ <b>parenteral nutrition</b>.</li><li><b>6)</b> في كل الحالات، الاحتياج الغذائي الكامل لازم يتوصل له خلال <b>3-7 أيام</b>، ومش من أول يوم. الفكرة إن الجسم ما يستحملش الحمل الكامل من أول لحظة، فالزيادة بتكون بالتدريج.</li><li><b>7)</b> لو اتدت crystalloids غير غذائية:<br><b>a.</b> أغلب سوائل الـ maintenance تكون <b>low sodium content</b> (جلوكوز ⁦5%⁩ أو ⁦10%⁩)، والسوائل الغنية بالصوديوم (crystalloids) ما تزيدش عن <b>1 لتر في اليوم</b>.<br><b>b.</b> لما تكتب crystalloids، استخدم <b>balanced solutions</b> (<b>Ringer's lactate</b> أو <b>acetate</b>) بدل <b>normal saline</b>، لتجنب <b>hyperchloremic metabolic acidosis</b> وإصابة الكلى.<br><b>c.</b> الاستثناءات اللي فيها نفضّل <b>normal saline</b> على الـ balanced: عيان <b>neurocritical</b> (لتجنب <b>brain edema</b>)، وعيان <b>metabolic alkalosis</b>.</li><li><b>8)</b> لو العيان عنده <b>high output fistula</b> أو فقد كبير في سوائل الـ <b>GIT</b> (زي الـ <b>ileus</b>)، تعويض الفقد ده يكون بـ <b>sodium-rich crystalloids</b>، ومش بمحاليل الجلوكوز.</li></ul>\n<h4 class=\"sh\">التوقيت: إمتى نبدأ التغذية؟</h4>\n<ul><li>التغذية الفموية أو المعوية تبدأ <b>مبكرًا</b>، خلال <b>24-48 ساعة</b>، لما يكون ممكن، في كل العيانين.</li><li>الـ <b>supplemental</b> أو <b>total parenteral nutrition</b> تتضاف لو العيان مش بياخد احتياجه الغذائي الكامل عن طريق المعي خلال <b>3-7 أيام</b>، إلا لو كان <b>severely malnourished</b> فتبدأ بدري.</li></ul>\n<h4 class=\"sh\">الموانع المطلقة للتغذية المعوية</h4>\n<ul><li><b>Uncontrolled shock</b>: هبوط مستمر في الضغط مع <b>vasopressors</b> بجرعات عالية أو متزايدة.</li><li><b>Uncontrolled life-threatening hypoxemia</b> أو <b>hypercapnia</b> أو <b>acidosis</b>.</li><li><b>Bowel ischemia</b> أو <b>obstruction</b>.</li><li><b>Active gastrointestinal bleeding</b>.</li><li><b>Abdominal compartment syndrome</b>.</li><li><b>High output intestinal fistula</b> لما مفيش وصول موثوق للتغذية تحت الفتحة (<b>distal feeding access</b>).</li><li>لو حجم الـ <b>gastric aspirate</b> أكتر من <b>500 مل/6 ساعات</b>.</li></ul>\n<h4 class=\"sh\">حالات بيتحجب فيها الأكل من غير داعي</h4>\n<p>الحالات دي بيتوقف فيها الـ enteral أو الـ oral feeding بالغلط، وده خلافًا لتوصيات <b>ESPEN</b> (<b>European Society for Clinical Nutrition and Metabolism</b>):</p>\n<ul><li>بعد <b>جراحة أو إصابة في الجهاز الهضمي</b> من غير <b>obstruction</b> أو <b>ischemia</b> أو شك في استمرارية الـ <b>GIT</b>.</li><li>بعد <b>جراحة الشريان الأورطي</b> (<b>aortic surgery</b>).</li><li><b>Acute pancreatitis</b>.</li><li>لما يكون مفيش <b>bowel sounds</b> بالسمع.</li><li>العيانين على <b>ECMO</b>.</li></ul>\n<h4 class=\"sh\">الطاقة (Energy)</h4>\n<ul><li>ابدأ بـ <b>hypocaloric feeding</b>، وبعدها زوّد لحد ما توصل الاحتياج الكامل خلال <b>3 أيام</b>.</li><li>لو متاح، استخدم <b>indirect calorimetry</b> لتحديد احتياج السعرات؛ ولو مش متاح استخدم <b>predictive equations</b> (<b>25-30 kcal/kg/day</b>).</li><li>كمية الجلوكوز (في الـ <b>parenteral</b>) أو الكاربوهيدرات (في الـ <b>enteral</b>) ما تزيدش عن <b>5 جم/كجم/يوم</b>، والدهون ما تزيدش عن <b>1.5 جم/كجم/يوم</b>.</li></ul>\n<p>ملحوظة: صفحة 89 في الكتاب مكتوب فيها <b>5 g/day</b>، والرقم ده غلطة مطبعية في الوحدة، والصح <b>5 جم/كجم/يوم</b>.</p>\n<h4 class=\"sh\">البروتينات (Proteins)</h4>\n<ul><li>ابدأ بـ <b>0.8 جم/كجم</b> وزوّد بالتدريج لحد <b>1.3 جم/كجم/يوم</b>.</li></ul>\n<h4 class=\"sh\">طرق الوصول للتغذية المعوية</h4>\n<ul><li><b>Short term</b>: <b>nasogastric tube</b> (وده الـ <b>standard</b>)، أو <b>nasojejunal tube</b> لو فيه <b>gastric intolerance</b>.</li><li><b>Long term</b> (أكتر من <b>4 أسابيع</b>): <b>percutaneous gastrostomy</b> أو <b>jejunostomy</b>.</li></ul>\n<h4 class=\"sh\">دواعي التغذية بعد الـ pylorus (post-pyloric feeding)</h4>\n<ul><li><b>Recurrent aspiration</b>: شفط متكرر.</li><li><b>Persistent feeding intolerance</b> رغم استخدام الـ <b>prokinetics</b>.</li><li><b>Severe gastroparesis</b>.</li></ul>\n<p>الفكرة إن الأكل يعدّي المعدة اللي مش متحملة، فيقل خطر الشفط.</p>\n<h4 class=\"sh\">مضاعفات وأضرار التغذية المعوية</h4>\n<ul><li><b>Metabolic</b>: سوء التحكم في السكر (<b>poor glycemic control</b>)، و<b>refeeding syndrome</b>.</li><li><b>Infectious</b>: <b>aspiration pneumonia</b>.</li><li><b>Mechanical</b>: <b>clogged tube</b>، و<b>misplacement</b>.</li><li><b>GIT intolerance</b>: <b>diarrhea</b>، و<b>constipation</b>، و<b>vomiting</b>، و<b>dysmotility</b>.</li></ul>\n<h4 class=\"sh\">مضاعفات وأضرار التغذية الوريدية</h4>\n<ul><li><b>Catheter-related</b>: <b>infections</b>، و<b>catheter malposition</b>، و<b>thrombosis</b>، و<b>pneumothorax</b>.</li><li><b>Metabolic</b>: <b>hyperglycemia</b>، واضطرابات <b>electrolytes</b> و<b>acid-base</b>.</li><li><b>Nutritional</b>: نقص أو سمية الـ <b>micronutrients</b> (<b>trace elements</b> و<b>vitamins</b>).</li><li><b>Costly</b>.</li><li><b>Not physiologic</b>: فقدان سلامة الـ <b>gut integrity</b> وزيادة خطر <b>bacterial translocation</b>.</li><li><b>Cholestasis</b>: <b>steatosis</b>، و<b>transaminitis</b>، و<b>gallbladder sludge/stones</b>.</li></ul>\n<h4 class=\"sh\">متلازمة إعادة التغذية (Refeeding syndrome)</h4>\n<ul><li><b>Definition</b>: اضطراب أيضي ممكن يكون قاتل، بيحصل بعد رجوع التغذية (وخصوصًا الكاربوهيدرات) في العيانين الـ <b>malnourished</b>.</li><li><b>Pathophysiology</b>: اندفاع مفاجئ في الأنسولين ← دخول <b>phosphate</b> و<b>potassium</b> و<b>magnesium</b> لجوه الخلية. وده بيؤدي لـ <b>ATP depletion</b> و<b>cardiac and respiratory failure</b>.</li><li><b>High-risk patients</b>: <b>starvation</b> أو قعدة طويلة في العناية مع <b>underfeeding</b>، و<b>chronic alcoholism</b>، و<b>low BMI</b>.</li><li><b>Diagnostic hallmark</b>: <b>hypophosphatemia</b> (أكتر marker حساس).</li><li><b>Prevention</b>: متابعة قريبة وتصحيح للإلكتروليتات في أول أسبوع وخصوصًا <b>serum phosphate</b>؛ و<b>thiamine 100 مجم/يوم</b> في أول <b>7-10 أيام</b>؛ وبدء التغذية بالتدريج في العيان اللي كان ناقص تغذية لفترة طويلة.</li></ul>\n<h4 class=\"sh\">رسائل الشابتر (Take-home messages)</h4>\n<ul><li>استخدم المعي (<b>the gut</b>) كل ما يكون ممكن.</li><li>فرّق بين الموانع الحقيقية والموانع الزائفة للتغذية المعوية.</li><li>التغذية الوريدية مش مستعجلة في العيان اللي تغذيته كويسة.</li><li>الـ <b>supplemental PN</b> ممكن يتفكر فيه بعد <b>يوم 3-7</b>، ومش قبل كده.</li></ul>",
        "questions": [
            {
                "q": "عيان في العناية مش قادر ياخد أكل فموي، والـ enteral مش ممكن، وتغذيته كويسة (مش malnourished). إيه أول حاجة تعملها؟",
                "opts": [
                    "A. ابدأ total parenteral nutrition فورًا.",
                    "B. ادّي non-nutritional IV fluids: balanced crystalloids وجلوكوز 5%، ولو عدّى 3-7 أيام ولسه مش قادر يوصل احتياجه ابدأ parenteral nutrition.",
                    "C. ادّي normal saline 0.9% بمعدل عالي لتغطية السوائل.",
                    "D. ابدأ enteral feeding رغم إنه مش ممكن."
                ],
                "ans": "B",
                "why": "الشابتر بيرتب الخطوات: لو الـ enteral مش ممكن والعيان مش malnourished، ادّي سوائل وريدية غير غذائية (balanced crystalloids وجلوكوز 5%)، ولو عدّى 3-7 أيام ولسه مش قادر يوصل احتياجه الكامل يبقى ابدأ parenteral nutrition.",
                "others": [
                    "A — التغذية الوريدية مش مستعجلة في العيان اللي تغذيته كويسة، والبداية بتكون بسوائل غير غذائية.",
                    "C — الشابتر بيفضّل الـ balanced solutions على الـ normal saline لتجنب hyperchloremic metabolic acidosis وإصابة الكلى، والـ maintenance يكون low sodium.",
                    "D — السؤال بيقول الـ enteral مش ممكن، فمينفعش تبدأه."
                ]
            },
            {
                "q": "أي واحدة من دول مانع مطلق (absolute contraindication) للتغذية المعوية؟",
                "opts": [
                    "A. مفيش bowel sounds بالسمع.",
                    "B. حجم الـ gastric aspirate أكتر من 500 مل في 6 ساعات.",
                    "C. العيان على ECMO.",
                    "D. العيان بعد جراحة الشريان الأورطي."
                ],
                "ans": "B",
                "why": "من الموانع المطلقة في الشابتر: حجم gastric aspirate أكتر من 500 مل/6 ساعات، مع uncontrolled shock وuncontrolled hypoxemia/hypercapnia/acidosis وbowel ischemia أو obstruction وactive GI bleeding وabdominal compartment syndrome وhigh output fistula من غير distal access موثوق.",
                "others": [
                    "A — مفيش bowel sounds بالسمع من الحالات اللي بيتحجب فيها الأكل من غير داعي، وخلافًا لتوصيات ESPEN.",
                    "C — العيان على ECMO كذلك من الحالات اللي بيتحجب فيها الأكل غلط.",
                    "D — بعد جراحة الشريان الأورطي كذلك، وده مش مانع مطلق."
                ]
            },
            {
                "q": "عيان نحيف جدًا وقعد فترة طويلة على تغذية قليلة، وبدأنا نغذيه. إيه الـ diagnostic hallmark لمتلازمة إعادة التغذية، وإيه الوقاية الصح؟",
                "opts": [
                    "A. hypocalcemia؛ والوقاية إعطاء calcium.",
                    "B. hypophosphatemia؛ والوقاية متابعة وتصحيح الإلكتروليتات في أول أسبوع وخصوصًا serum phosphate، وthiamine 100 مجم/يوم في أول 7-10 أيام، وبدء التغذية بالتدريج.",
                    "C. hyperkalemia؛ والوقاية إعطاء insulin.",
                    "D. hypernatremia؛ والوقاية تقييد السوائل."
                ],
                "ans": "B",
                "why": "الـ diagnostic hallmark هو hypophosphatemia (أكتر marker حساس)، والوقاية: متابعة وتصحيح الإلكتروليتات في أول أسبوع وخصوصًا الفوسفات، وthiamine 100 مجم/يوم في أول 7-10 أيام، وبدء التغذية بالتدريج في العيان اللي كان ناقص تغذية لفترة طويلة.",
                "others": [
                    "A — الشابتر بيقول hypophosphatemia مش hypocalcemia.",
                    "C — الـ potassium بينزل جوه الخلية في المتلازمة، مش بيطلع.",
                    "D — الصوديوم مش هو الـ hallmark هنا."
                ]
            },
            {
                "q": "إيه اللي بيخلي مضاعفات التغذية الوريدية توصف بأنها not physiologic؟",
                "opts": [
                    "A. إنها غالية (costly).",
                    "B. فقدان سلامة الـ gut integrity وزيادة خطر bacterial translocation.",
                    "C. إنها بتعمل pneumothorax.",
                    "D. إنها بتعمل cholestasis."
                ],
                "ans": "B",
                "why": "الشابتر بيحط not physiologic في قائمة أضرار الـ parenteral nutrition، ومعناها فقدان سلامة الـ gut integrity وزيادة خطر bacterial translocation.",
                "others": [
                    "A — الـ costly بند منفصل في نفس القائمة.",
                    "C — الـ pneumothorax من المضاعفات المتعلقة بالـ catheter.",
                    "D — الـ cholestasis بند منفصل كذلك."
                ]
            }
        ]
    }
,
    {
        "id": "ch13",
        "n": 13,
        "en": "Sepsis and infections",
        "ar": "الـ sepsis والعدوى في العناية",
        "audio": {
         "src": "audio/fa-ch13.mp3",
         "dur": "9:15",
         "title": "Sepsis and infections",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">التعريفات</h4>\n<ul><li><b>Sepsis</b>: خلل وظيفي في الأعضاء مهدد للحياة (<b>life-threatening organ dysfunction</b>) ناتج عن استجابة مناعية غير منظمة للعدوى (<b>dysregulated host response to infection</b>).</li><li><b>Septic shock</b>: sepsis مع هبوط مستمر في الضغط محتاج <b>vasopressors</b> للحفاظ على <b>MAP ≥ 65 مم زئبق</b>، مع دليل على <b>hypoperfusion</b> (زي <b>lactate > 2 mmol/L</b>) رغم <b>adequate fluid resuscitation</b>.</li></ul>\n<h4 class=\"sh\">إمتى تشك في الـ sepsis؟</h4>\n<p>أي عيان عنده عدوى وظهر عليه <b>organ dysfunction</b> جديد (زيادة <b>SOFA</b> نقطتين) لازم يتحسب <b>sepsis</b> لحد ما يثبت العكس.</p>\n<p>والشك بيزيد لو فيه أي من العلامات دي: <b>fever</b> أو <b>hypothermia</b>، و<b>altered mental status</b>، و<b>hypotension</b> أو <b>tachycardia</b>، و<b>tachypnea</b> أو <b>hypoxemia</b>، و<b>oliguria</b>، و<b>elevated lactate</b>.</p>\n<h4 class=\"sh\">أول 10-15 دقيقة: A. تقييم سريع ودعم الأعضاء (ABCDE)</h4>\n<ul><li>ادعم أي <b>organ failure</b> موجود، وصحح أي حالة مهددة للحياة <b>قبل</b> أي إجراء تاني.</li><li>ده بيشمل تأمين المسلك الهوائي و<b>respiratory support</b> لو محتاج، وتصحيح الـ <b>hypotension</b>، وتصحيح أي <b>severe acid-base disturbance</b>.</li></ul>\n<h4 class=\"sh\">B. تحديد مصدر العدوى</h4>\n<p>أشيع مصادر العدوى في عيان الـ ICU:</p>\n<ul><li><b>Lines and catheters</b>، وده بيشمل الـ <b>venous and arterial lines</b> والـ <b>drains</b> و<b>urine catheters</b>.</li><li><b>Lungs</b>.</li><li><b>Urinary tract</b>.</li><li><b>Intra-abdominal</b>: <b>bowel ischemia</b>، و<b>anastomotic leakage</b>، و<b>collections and abscesses</b>، و<b>cholangitis</b>، و<b>pancreatitis</b>.</li><li><b>Bloodstream infection</b>.</li><li><b>Skin and soft tissue</b>: <b>bedsores</b> و<b>surgical wounds</b>.</li><li><b>CNS</b>: <b>meningitis</b>، و<b>encephalitis</b>، و<b>brain abscess</b>.</li></ul>\n<h4 class=\"sh\">C. الفحوصات الأولية</h4>\n<ul><li><b>Blood cultures ×2</b> من مكانين مختلفين.</li><li><b>Culture</b> من المصدر المشتبه فيه (بول، بصاق، جرح، إلخ).</li><li><b>CBC</b> و<b>CRP</b> مع أو بدون <b>procalcitonin</b>.</li><li><b>Renal and liver function</b>.</li><li><b>Lactate</b> و/أو <b>capillary refill time</b> كـ <b>baseline</b>.</li><li><b>Focused imaging</b> حسب المصدر المشتبه فيه.</li></ul>\n<h4 class=\"sh\">لو sepsis شديد ومفيش مصدر واضح</h4>\n<p>لما يكون فيه <b>highly suspected sepsis</b> ومفيش <b>source</b> ظاهر، دوّر على الحاجات دي:</p>\n<ul><li><b>Early anastomotic leak</b>.</li><li><b>Infected hematoma</b> في مكان الجراحة وفي الأنسجة تحت الجلد.</li><li><b>Deep pelvic abscess</b>.</li><li><b>Retained foreign body</b>.</li><li><b>Infected prosthesis or implant</b>.</li><li><b>Infective endocarditis</b>، وخصوصًا لو فيه <b>central venous catheter</b>.</li><li>وفكر في <b>fungal bloodstream infection</b>.</li></ul>\n<h4 class=\"sh\">D. الإدارة التفصيلية: المضادات الحيوية</h4>\n<ul><li>تبدأ <b>early as possible</b>، وخلال <b>ساعة واحدة</b> من تشخيص <b>definitive sepsis</b>.</li><li><b>Broad-spectrum</b> في البداية، وبعدها <b>de-escalate</b>.</li><li>قبل ما تختار، راجع: الـ <b>likely organism</b> اللي لازم تغطيه، والـ <b>penetration</b> لمكان العدوى، وهل محتاج <b>loading dose</b>، وحالة الكلى والكبد عشان تحسّن الاختيار.</li><li>الـ <b>reassessment</b> بعد <b>48-72 ساعة</b>: راجع نتيجة الـ <b>culture</b>، و<b>de-escalate</b> لو ممكن، ووقف التغطية غير اللازمة، والمدة المعتادة <b>5-7 أيام</b>، وممكن تقصر لو الـ <b>organ failure</b> خفّ والمصدر اتشال والـ <b>markers</b> بتنزل.</li></ul>\n<h4 class=\"sh\">دواعي مضادات الـ MDR ومضادات الفطريات</h4>\n<ul><li><b>Anti-MDR drugs</b> ليها داعي لما يكون فيه <b>culture</b> وعدوى مؤكدة (مش مجرد <b>colonization</b>)؛ أو <b>empirically</b> لو فيه استخدام مطوّل لـ <b>broad-spectrum drugs</b> من غير استجابة، أو إقامة مطوّلة في وحدة فيها <b>high prevalence of MDR</b>، أو <b>colonization</b> أو عدوى سابقة بـ <b>MDR</b>.</li><li><b>Antifungal drugs</b> بتتكتب على أساس <b>case-by-case</b> في عيانين مختارين عندهم sepsis وعوامل خطر، زي <b>immunosuppression</b>، و<b>prolonged antibiotics</b>، و<b>prolonged hospitalization</b>، و<b>intra-abdominal source of infection</b>.</li></ul>\n<h4 class=\"sh\">إنعاش السوائل في الـ septic shock</h4>\n<ul><li><b>Type</b>: <b>balanced crystalloid</b> (<b>Ringer's lactate</b> أو <b>acetate</b>) لتجنب <b>hyperchloremic metabolic acidosis</b>. و<b>albumin 4%</b> ممكن يفيد أحيانًا في مرحلة الإنعاش في الـ <b>severe septic shock</b> اللي محتاج كميات كبيرة، لكن استخدامه مش مدعوم بأدلة قوية، والفايدة المحتملة لازم تتوزن بتكلفته العالية جدًا. و<b>avoid</b> الـ <b>unbalanced crystalloids</b> (<b>normal saline</b>) والـ <b>gelatin</b> والـ <b>starch colloids</b>.</li><li><b>Amount</b>: الجرعة الأولية المقترحة <b>30 مل/كجم</b> من الـ <b>crystalloid</b> وريد خلال أول <b>3 ساعات</b> من الدخول لأغلب عيانين الـ <b>septic shock</b>، <b>إلا</b> لو كان اتعمله <b>resuscitation</b> في مكان تاني، أو فيه علامات واضحة لـ <b>fluid overload</b>.</li><li><b>Monitoring</b>: <b>point-of-care ultrasound</b> على القلب والرئتين بيتوصى بيه في الإنعاش الأولي لأي عيان <b>hemodynamically unstable</b>، عشان تحدد نوع الـ <b>shock</b> (<b>pump failure</b>، أو <b>right-sided strain</b>، أو <b>hypovolemia</b>، أو <b>vasodilatation</b>)، وتقيّم الـ <b>fluid responsiveness</b>، أو على الأقل الـ <b>fluid tolerance</b>.</li><li>تابع استجابة العيان للسوائل (الفايدة والضرر) وما تدّيش سوائل <b>blindly</b>.</li><li>ما تديرش السوائل بالـ <b>urine output</b> لوحده، يعني ما تخليش هدفك تصحيح الـ <b>oliguria</b> بالسوائل، لأن الـ <b>oliguria</b> ليها أسباب كتير غير الـ <b>hypovolemia</b>، وزيادة السوائل في عيان عنده <b>AKI</b> ممكن تعمل <b>serious congestion</b>.</li></ul>\n<h4 class=\"sh\">الـ Vasopressors</h4>\n<ul><li>خط العلاج الأول في الـ <b>septic shock</b> (وتقريبًا في أي <b>circulatory failure</b>) هو <b>norepinephrine</b>، وممكن يبدأ من <b>peripheral line</b>.</li><li>خط العلاج التاني، لو الـ <b>norepinephrine</b> وصل <b>0.5 mcg/kg/min</b> من غير ما تحقق الأهداف، هو <b>vasopressin</b> أو <b>epinephrine</b>.</li><li><b>Not recommended</b>: <b>terlipressin</b> ولا <b>levosimendan</b>. و<b>dopamine</b> كذلك مش موصى به بسبب تأثيره المسبّب للـ <b>arrhythmia</b>.</li></ul>\n<h4 class=\"sh\">الأهداف (Targets)</h4>\n<ul><li><b>MAP > 65 مم زئبق</b>، وفي العيانين الكبار في السن <b>> 60-65 مم زئبق</b>.</li><li>ما تستهدفش <b>MAP</b> أعلى في العيان اللي <b>perfusion</b> عنده كفاية على <b>MAP 65</b>.</li><li>وما تستهدفش <b>MAP</b> أعلى في عيان الـ <b>chronic hypertension</b>.</li></ul>\n<h4 class=\"sh\">E. العلاجات المساعدة (Adjunctive therapies)</h4>\n<ul><li><b>Corticosteroids</b>: <b>hydrocortisone 200 مجم/يوم</b>.</li><li><b>Glycemic control</b>: أقل من <b>180 مجم/دل</b>.</li><li><b>Respiratory and nutritional support</b>، و<b>DVT</b> و<b>stress ulcer prophylaxis</b> لما يكونوا مطلوبين، من غير أي فرق عن أي عيان critically ill.</li><li><b>Sodium bicarbonate</b> لتصحيح الـ <b>metabolic acidosis</b> بـ <b>pH أقل من 7.2</b>، وخصوصًا في الـ <b>AKI</b>.</li></ul>\n<h4 class=\"sh\">أخطاء شائعة في إدارة الـ sepsis</h4>\n<ul><li>التفريق بين <b>surgical sepsis</b> و<b>medical sepsis</b> حجر أساس في الإدارة.</li><li>ما تدّيش سوائل زيادة (<b>أكتر من 2 لتر</b>) من غير تقييم دقيق.</li><li>تأخير الـ <b>vasopressors</b> لحد ما يتم تركيب <b>CVC</b>، وده خطأ شائع.</li><li>الـ <b>bacterial colonization</b> من غير علامات عدوى ما ياخدش مضادات حيوية.</li><li>تأخير الـ <b>de-escalation</b> للمضادات الحيوية، لأنك بتعالج عيان مش <b>markers</b>.</li><li>العيان اللي عنده <b>low diastolic blood pressure</b> (<b>أقل من 50 مم زئبق</b>) عادةً ما بيستجيبش للسوائل لوحدها، وعشان كده خبراء كتير بيقترحوا بدء الـ <b>vasopressors</b> بدري في الحالات دي، حتى قبل اختبار الـ <b>fluid responsiveness</b>.</li></ul>",
        "questions": [
            {
                "q": "عيان septic shock لسه داخل العناية، ومعمول له resuscitation كويس قبل كده في الطوارئ. إيه الكمية والنوع الصح للسوائل؟",
                "opts": [
                    "A. 30 مل/كجم balanced crystalloid خلال أول 3 ساعات مهما كانت حالته.",
                    "B. balanced crystalloid، والجرعة الأولية المقترحة 30 مل/كجم خلال أول 3 ساعات لأغلب العيانين، إلا لو كان اتعمله resuscitation في مكان تاني أو فيه علامات واضحة لـ fluid overload.",
                    "C. normal saline بمعدل كبير لحد ما الضغط يتحسن.",
                    "D. starch colloids لحين تحسن الضغط."
                ],
                "ans": "B",
                "why": "الشابتر بيقول النوع balanced crystalloid (Ringer's lactate أو acetate) لتجنب hyperchloremic metabolic acidosis، والكمية المقترحة 30 مل/كجم خلال أول 3 ساعات لأغلب عيانين septic shock، إلا لو سبق إنعاشه في مكان تاني أو فيه علامات واضحة لـ fluid overload.",
                "others": [
                    "A — الاستثناء موجود صريح في الشابتر، والعيان هنا اتعمله resuscitation قبل كده.",
                    "C — الـ normal saline من الـ unbalanced crystalloids اللي الشابتر بيقول نتجنبها.",
                    "D — الـ starch colloids من الحاجات اللي لازم تتجنب."
                ]
            },
            {
                "q": "عيان septic shock على norepinephrine بجرعة 0.5 mcg/kg/min ولسه مش محقق الـ targets. إيه الخطوة التالية؟",
                "opts": [
                    "A. أضيف dopamine.",
                    "B. أضيف vasopressin أو epinephrine.",
                    "C. أبدأ terlipressin.",
                    "D. أزود الـ norepinephrine لأقصى جرعة الأول."
                ],
                "ans": "B",
                "why": "الشابتر بيقول خط العلاج الأول هو norepinephrine، وخط العلاج التاني لو الـ norepinephrine وصل 0.5 mcg/kg/min من غير ما تحقق الأهداف هو vasopressin أو epinephrine.",
                "others": [
                    "A — الـ dopamine مش موصى به بسبب تأثيره المسبّب للـ arrhythmia.",
                    "C — الـ terlipressin من الأدوية اللي الشابتر بيقول not recommended.",
                    "D — الشابتر بيحدد 0.5 mcg/kg/min كنتيجة للانتقال لخط تاني، مش الزيادة."
                ]
            },
            {
                "q": "إمتى تعيد تقييم المضادات الحيوية في عيان sepsis، وإيه المدة المعتادة للعلاج؟",
                "opts": [
                    "A. بعد 24 ساعة، والمدة 14 يوم.",
                    "B. بعد 48-72 ساعة: راجع الـ cultures، وde-escalate لو ممكن، ووقف التغطية غير اللازمة؛ والمدة المعتادة 5-7 أيام، وممكن تقصر لو الـ organ failure خفّ والمصدر اتشال والـ markers بتنزل.",
                    "C. بعد أسبوع، والمدة لحد ما الـ CRP يرجع طبيعي.",
                    "D. مش محتاج إعادة تقييم طالما العيان مستقر."
                ],
                "ans": "B",
                "why": "الشابتر بيحدد reassessment بعد 48-72 ساعة بمراجعة الـ cultures والـ de-escalation ووقف التغطية غير اللازمة، والمدة المعتادة 5-7 أيام، وممكن تقصر لو الـ organ failure خفّ والمصدر اتشال والـ markers بتنزل.",
                "others": [
                    "A — المدة والتوقيت مختلفين عن الشابتر.",
                    "C — الشابتر بيقول تعالج عيان مش markers، والـ CRP لوحده مش هدف.",
                    "D — الـ reassessment جزء أساسي من الإدارة."
                ]
            },
            {
                "q": "عيان sepsis والـ diastolic blood pressure أقل من 50 مم زئبق. إيه اللي الشابتر بينصح بيه؟",
                "opts": [
                    "A. سوائل بس لحد ما الضغط يتحسن.",
                    "B. العيان ده عادةً ما بيستجيبش للسوائل لوحدها، وخبراء كتير بيقترحوا بدء الـ vasopressors بدري، حتى قبل اختبار الـ fluid responsiveness.",
                    "C. أستنى لحد ما أركّب CVC وأبدأ الـ vasopressors بعده.",
                    "D. أبدأ dopamine."
                ],
                "ans": "B",
                "why": "من الأخطاء الشائعة في الشابتر إن العيان اللي عنده low diastolic blood pressure أقل من 50 مم زئبق عادةً ما بيستجيبش للسوائل لوحدها، وعشان كده خبراء كتير بيقترحوا بدء الـ vasopressors بدري، حتى قبل اختبار الـ fluid responsiveness.",
                "others": [
                    "A — الشابتر بيقول ما تديرش السوائل بالـ urine output وبتحسن الضغط بالسوائل لوحدها في الحالة دي.",
                    "C — تأخير الـ vasopressors لحد تركيب الـ CVC من الأخطاء الشائعة، والـ norepinephrine ممكن يبدأ من peripheral line.",
                    "D — الـ dopamine مش موصى به للـ arrhythmia."
                ]
            }
        ]
    }
,
    {
        "id": "ch14",
        "n": 14,
        "en": "Antibiotics in critical care",
        "ar": "المضادات الحيوية في العناية",
        "audio": {
         "src": "audio/fa-ch14.mp3",
         "dur": "15:27",
         "title": "Antibiotics in critical care",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">اختيار المضاد الحيوي حسب الحالة</h4>\n<table><thead><tr><th>الحالة</th><th>الاختيار</th></tr></thead><tbody><tr><td><b>Community-Acquired Pneumonia</b> (severe / ICU)</td><td><b>β-lactam</b> + <b>macrolide</b> أو <b>fluoroquinolone</b>. وضيف تغطية <b>MRSA</b> لو: <b>post-influenza</b>، أو <b>necrotizing pneumonia</b>، أو <b>MRSA colonization</b> سابقة.</td></tr><tr><td><b>Hospital-Acquired / Ventilator-Associated Pneumonia</b></td><td><b>Anti-pseudomonal β-lactam</b> (زي <b>piperacillin-tazobactam</b> أو <b>carbapenem</b>) + تغطية <b>MRSA</b> (<b>vancomycin</b> أو <b>teicoplanin</b> أو <b>linezolid</b>).</td></tr><tr><td><b>Urinary Tract Infection</b> (severe / ICU)</td><td><b>Broad spectrum β-lactam</b> (زي <b>carbapenem</b>).</td></tr><tr><td><b>Bloodstream Infection</b> (unknown source)</td><td><b>Broad spectrum β-lactam</b> (<b>piperacillin-tazobactam</b> أو <b>carbapenem</b>)، + <b>vancomycin</b> لو فيه شك في <b>line-related infection</b>.</td></tr><tr><td><b>Skin & Soft Tissue Infection</b></td><td><b>β-lactam</b> مع أو بدون تغطية <b>MRSA</b>؛ ولو <b>necrotizing</b> ضيف <b>clindamycin</b> لتثبيط إنتاج الـ <b>toxin</b>.</td></tr><tr><td><b>Community acquired abdominal sepsis</b></td><td><b>Broad spectrum β-lactam</b> مع أو بدون <b>metronidazole</b> لو الـ <b>β-lactam</b> مش بيغطي الـ <b>anaerobes</b>.</td></tr><tr><td><b>Hospital acquired and complicated abdominal sepsis</b> (زي <b>anastomotic leaks</b>)</td><td><b>Broad spectrum β-lactam</b> (<b>carbapenem</b> أو <b>piperacillin-tazobactam</b>) + دواء <b>anti-MRSA</b> + <b>antifungal</b> لو فيه خطر عالي لعدوى فطرية (أكتر من عامل من: <b>upper GI perforation</b>، <b>recurrent surgery</b>، <b>prolonged ICU stay</b>، <b>TPN</b>، <b>Candida</b> في الـ <b>cultures</b>، <b>immunosuppression</b>).</td></tr><tr><td><b>Central Line–Associated Infection</b></td><td><b>Vancomycin</b> + تغطية <b>gram-negative</b> لو العيان <b>unstable</b>.</td></tr><tr><td><b>CNS Infection</b> (suspected meningitis)</td><td><b>Ceftriaxone</b> + <b>vancomycin</b>.</td></tr></tbody></table>\n<h4 class=\"sh\">إدارة الـ carbapenem resistant gram-negative bacilli</h4>\n<ul><li><b>Acinetobacter baumannii</b>: مفيش دواء مفرد في الجدول؛ بيتعالج بجمع اتنين أو أكتر من: <b>polymyxin</b>، <b>aminoglycoside</b>، <b>tigecycline</b>، <b>sulbactam combinations</b>، حسب الـ <b>susceptibility</b>.</li><li><b>Enterobacteriaceae</b>: <b>ceftazidime-avibactam + aztreonam</b>؛ أو جمع اتنين أو أكتر من: <b>polymyxin</b>، <b>aminoglycoside</b>، <b>tigecycline</b>، <b>fosfomycin</b>.</li><li><b>Pseudomonas aeruginosa</b>: <b>ceftolozane-tazobactam</b>؛ أو جمع اتنين أو أكتر من: <b>polymyxin</b>، <b>aminoglycoside</b>، <b>fosfomycin</b>.</li></ul>\n<p><b>المضاد الحيوي الأهم في جراحة العناية هو الـ source control</b>، يعني السيطرة على المصدر نفسه، مش المضاد لوحده.</p>\n<h4 class=\"sh\">الجرعات والأعراض الجانبية للمضادات الشائعة</h4>\n<table><thead><tr><th>المضاد (الاسم التجاري)</th><th>الجرعة والتحفظات</th></tr></thead><tbody><tr><td><b>Penicillins</b><br>Ampicillin+sulbactam (Unasyn)</td><td>1.5 جم/4 ساعات — <b>Renal adjust</b></td></tr><tr><td>Piperacillin+tazobactam (Tazocin)</td><td>4.5 جم/6 ساعات — <b>Renal adjust</b></td></tr><tr><td><b>Cephalosporin</b><br>Ceftriaxone (Rocephin)</td><td>2 جم/24 ساعة</td></tr><tr><td>Cefoprazone (Cephobid)</td><td>1-2 جم/8-12 ساعة</td></tr><tr><td>Cefipime (Maxipime)</td><td>1-2 جم/8-12 ساعة</td></tr><tr><td>Ceftaroline (Zonoforo)</td><td>600 مجم/12 ساعة</td></tr><tr><td>Ceftazidime-avibactam (Zavicefta)</td><td>2.5 جم/8 ساعات</td></tr><tr><td><b>Cephalosporin side effect</b></td><td>الـ <b>convulsions</b> مكتوبة كـ side effect لعيلة الـ <b>cephalosporin</b> في الجدول.</td></tr><tr><td><b>Carbapenems</b><br>Imipenem-cilastatin (Tienam)</td><td>500 مجم/6 ساعات — <b>Renal / CNS</b></td></tr><tr><td>Meopenem (Meropenam)</td><td>1 جم/8 ساعات — <b>Renal / CNS</b></td></tr><tr><td>Ertapenem (Invanz)</td><td>1 جم/24 ساعة — <b>Renal / CNS</b></td></tr><tr><td><b>Monobactam</b><br>Aztreonam</td><td>1-2 جم/24 ساعة</td></tr><tr><td><b>Glycopeptides</b><br>Vancomycin</td><td>25-30 مجم/كجم ثم 15 مجم/كجم/12 ساعة — <b>Nephrotoxic</b> و<b>Red man</b> — <b>Adjust maintenance dose</b></td></tr><tr><td>Teicoplanin (Targocid)</td><td>800 مجم/12 ساعة 5 جرعات، وبعدها 400 مجم/24 ساعة — <b>Nephrotoxic</b> — <b>Renal adjustment</b></td></tr><tr><td><b>Colistin</b> (polymyxin)</td><td>9 مليون unit ثم 4.5 مليون/12 ساعة — <b>Adjust maintenance dose</b></td></tr><tr><td><b>Macrolides</b><br>Erythromycin</td><td>500 مجم/6 ساعات</td></tr><tr><td>Azithromycin (Zithromax)</td><td>500 مجم مرة واحدة ثم 250 مجم/24 ساعة</td></tr><tr><td><b>Quinolones</b><br>Ciprofloxacin (Cipro)</td><td>400 مجم/8-12 ساعة — <b>Pediatric</b> و<b>Geriatric</b></td></tr><tr><td>Levofloxacin (Tavanic)</td><td>500 مجم/24 ساعة — <b>Pediatric</b> و<b>Geriatric</b></td></tr><tr><td>Moxifloxacin (Moxifloxacin)</td><td>400 مجم/24 ساعة — <b>Pediatric</b> و<b>Geriatric</b></td></tr><tr><td><b>Linezolid</b> (Zyvox)</td><td>600 مجم/12 ساعة — <b>Cover the line</b></td></tr><tr><td><b>Clindamycin</b> (Dalacin)</td><td>600 مجم/8 ساعات — <b>Pseudo-membrane colitis</b></td></tr><tr><td><b>Fosfomycin</b> (Monuril)</td><td>3 جم/24 ساعة</td></tr><tr><td><b>Metronidazole</b> (Flagyl)</td><td>7.5 مجم/كجم/8 ساعات، أو 500 مجم/8 ساعات — <b>Child C patient</b></td></tr><tr><td><b>Tigecycline</b> (Tygacil)</td><td>100 مجم مرة واحدة ثم 50 مجم/12 ساعة — <b>↑ Liver enzymes</b> — <b>Child A, B, C</b></td></tr><tr><td><b>Aminoglycoside</b><br>Gentamicin</td><td>3-6 مجم/كجم/24 ساعة — <b>Nephrotoxic</b> و<b>ototoxic</b></td></tr><tr><td>Amikacin</td><td>1-1.5 مجم/24 ساعة — <b>Nephrotoxic</b> و<b>ototoxic</b></td></tr></tbody></table>\n<p>ملحوظة: الـ Amikacin في صفحة 97 مكتوب فيها <b>1-1.5 mg/24hr</b>، والوحدة غلطة مطبعية، والجرعة بالجرام <b>1-1.5 gm/24hr</b>.</p>\n<h4 class=\"sh\">عائلات مضادات الفطريات</h4>\n<p>العدوى الفطرية حالة خطيرة في العيان الحرج، والـ <b>mortality</b> فيها <b>20-40%</b> في الـ <b>candidiasis</b> وأكتر من <b>50%</b> في الـ <b>aspergillosis</b>.</p>\n<ul><li><b>Polyenes</b>: <b>Amphotericin B</b> (<b>Fungizone</b>). الـ <b>action</b>: تكوين <b>pores</b> في الـ <b>cell membrane</b>، و<b>fungicidal</b>. الـ <b>pros</b>: <b>very potent</b>، و<b>rapid killing</b>، و<b>post antifungal effect</b>. الـ <b>cons</b>: <b>highly nephrotoxic</b>. الاستخدام: خط أول في <b>histoplasmosis</b> و<b>blastomycosis</b> و<b>mucormycosis</b>، وخط تاني لغيرهم زي <b>aspergillosis</b> و<b>coccidioidomycosis</b>.</li><li><b>Azoles</b>: <b>Fluconazole</b> و<b>Voriconazole</b>. الـ <b>action</b>: تثبيط تصنيع الـ <b>ergosterol</b> ← <b>growth arrest</b>، و<b>fungistatic</b>. الـ <b>pros</b>: <b>oral form</b> متاح، و<b>wide distribution</b> وده بيشمل الـ <b>CNS</b> و<b>high urine concentrations</b>. الـ <b>cons</b>: <b>Voriconazole</b> <b>hepatotoxic</b> ومش مفيد في عدوى البول، و<b>Fluconazole</b> محتاج <b>renal adjustment</b>، والاتنين فيهم <b>resistance</b> و<b>drug interactions</b>. الاستخدام: <b>Fluconazole</b> في الـ <b>prophylaxis</b> وعلاج الـ <b>oral and systemic candidiasis</b>؛ و<b>Voriconazole</b> زي الـ <b>fluconazole</b> + <b>oesophageal candidiasis</b> + خط أول في الـ <b>aspergillosis</b>.</li><li><b>Echinocandins</b>: <b>Caspofungin</b> (<b>Cancidas</b>)، و<b>Micafungin</b> (<b>Mycamine</b>)، و<b>Anidulafungin</b> (<b>Ecalta</b>). الـ <b>action</b>: تثبيط تصنيع الـ <b>beta glucan</b> ← مثبط لتصنيع الـ <b>cell wall</b>، و<b>fungicidal</b>. الـ <b>pros</b>: <b>less side effects</b> و<b>few drug interactions</b>. الـ <b>cons</b>: <b>no CNS penetration</b>، و<b>no eye penetration</b>، و<b>no reach to urine</b>، و<b>expensive</b>. الاستخدام: خط أول في الـ <b>invasive and abdominal candidiasis</b>، وللـ <b>prophylaxis</b>.</li></ul>\n<p><b>N.B.</b>: الـ <b>Voriconazole</b> <b>fungicidal</b> ضد الـ <b>aspergillus</b>.</p>\n<h4 class=\"sh\">الـ spectrum لمضادات الفطريات</h4>\n<table><thead><tr><th>الدواء</th><th>التغطية</th></tr></thead><tbody><tr><td><b>Amphotericin B</b></td><td>++ في <b>Candida albicans</b> و<b>parapsilosis</b> و<b>tropicalis</b>، و<b>glabrata</b>، و<b>krusei</b>، و<b>Aspergillus fumigatus</b> و<b>niger</b>، و<b>Cryptococcus</b> و<b>Blastomyces</b> و<b>Coccidioides</b>، و<b>Histoplasma capsulatum</b>، و<b>Mucor</b>؛ + في <b>Aspergillus flavus</b>؛ - في <b>Candida lusitaniae</b> و<b>Aspergillus terreus</b>.</td></tr><tr><td><b>Fluconazole</b></td><td>++ في <b>Candida albicans</b> و<b>parapsilosis</b> و<b>tropicalis</b>، و<b>lusitaniae</b>، و<b>Cryptococcus</b> و<b>Blastomyces</b> و<b>Coccidioides</b>؛ + في <b>glabrata</b> و<b>Histoplasma capsulatum</b>؛ - في <b>krusei</b> و<b>Aspergillus fumigatus</b> و<b>niger</b> و<b>flavus</b> و<b>terreus</b> و<b>Mucor</b>.</td></tr><tr><td><b>Voriconazole</b></td><td>++ في كل الـ <b>Candida</b> المذكورة (albicans، parapsilosis، tropicalis، glabrata، krusei، lusitaniae)، وفي كل الـ <b>Aspergillus</b> (fumigatus، niger، flavus، terreus)، وفي <b>Cryptococcus</b> و<b>Blastomyces</b> و<b>Coccidioides</b> و<b>Histoplasma capsulatum</b>؛ - في <b>Mucor</b>.</td></tr><tr><td><b>Echinocandins</b></td><td>++ في <b>Candida albicans</b> و<b>parapsilosis</b> و<b>tropicalis</b>، و<b>krusei</b>، و<b>lusitaniae</b>؛ + في <b>glabrata</b> و<b>Aspergillus fumigatus</b> و<b>niger</b> و<b>flavus</b> و<b>terreus</b>؛ - في <b>Cryptococcus</b> و<b>Blastomyces</b> و<b>Coccidioides</b>، و<b>Histoplasma capsulatum</b>، و<b>Mucor</b>.</td></tr></tbody></table>\n<h4 class=\"sh\">الـ candidiasis في البطن</h4>\n<ul><li>الـ <b>empiric antifungal therapy</b> بيتفكر فيها في العيان اللي عنده دليل سريري على <b>intra-abdominal infection</b> مع <b>risk factors for candidiasis</b>: <b>recent abdominal surgery</b>، و<b>anastomotic leakage</b>، و<b>necrotizing pancreatitis</b>.</li><li>اختيار المضاد الفطري زي الـ <b>candidemia</b> في غير الـ <b>neutropenic</b>، ومدة العلاج بتتحدد بكفاية الـ <b>source control</b>.</li></ul>\n<h4 class=\"sh\">الـ candidiasis في الجهاز التنفسي</h4>\n<ul><li>عزل الـ <b>candida</b> من إفرازات الجهاز التنفسي معناه عادةً <b>colonization</b>، ونادرًا ما يحتاج علاج.</li></ul>\n<h4 class=\"sh\">الـ candidiasis في المسالك البولية</h4>\n<p><b>Asymptomatic</b>:</p>\n<ul><li>شيل العوامل المهيئة (<b>catheter</b>).</li><li>و<b>NO antifungal drugs</b> إلا في حالتين: العيانين الـ <b>high-risk</b> (<b>neutropenic</b> أو <b>very low-birth-weight infants</b>)، ودول بيتعالجوا كأنهم <b>candidemia</b>؛ والعيان اللي داخل إجراءات <b>urological</b>، وده بياخد <b>oral fluconazole</b> كام يوم قبل وبعد الجراحة.</li></ul>\n<p><b>Symptomatic</b>:</p>\n<ul><li>شيل العوامل المهيئة (<b>catheter</b>، <b>obstruction</b>، <b>nephrostomy</b>، <b>stents</b>).</li><li>العلاج الفطري: لو الـ <b>species</b> حساسة للـ <b>fluconazole</b> ← <b>oral fluconazole</b> لمدة <b>14 يومًا</b>؛ ولو <b>fluconazole-resistant</b> ← <b>oral Amphotericin B</b> أو <b>flucytosine</b> لمدة <b>7-10 أيام</b>، مع أو بدون <b>irrigation</b> بـ <b>Amphotericin B</b> في حالة الـ <b>cystitis</b>.</li></ul>\n<h4 class=\"sh\">الـ invasive candidiasis في غير الـ neutropenic: اختيار الدواء الأول</h4>\n<ul><li><b>Echinocandin</b> هو الاختيار الأول، والـ <b>fluconazole</b> بديل مناسب في العيان اللي مش في حالة حرجة واللي مش متوقع إنه عنده <b>fluconazole-resistant candida species</b>.</li><li>اختبار الحساسية للـ <b>azole</b> ضروري لكل العيانين، واختبار الحساسية للـ <b>echinocandin</b> ضروري في عيان <b>candida glabrata</b> و<b>candida parapsilosis</b>.</li><li>فكر في الانتقال من الـ <b>echinocandin</b> لـ <b>fluconazole</b> بعد <b>5-7 أيام</b> من الاستقرار في عيان الـ <b>isolate</b> عنده حساس للـ <b>fluconazole</b>؛ أو لـ <b>voriconazole</b> أو <b>high-dose fluconazole</b> في <b>candida glabrata</b> الحساسة لأي منهم.</li><li>استخدم <b>Amphotericin B</b> لو الـ <b>isolate</b> مقاوم لكل الأدوية التانية أو مفيش دواء تاني متاح، وانقل لـ <b>fluconazole</b> بعد <b>5-7 أيام</b> لو الـ <b>isolate</b> طلع حساس.</li></ul>\n<h4 class=\"sh\">خطوط الإدارة والمتابعة</h4>\n<ul><li>شيل الـ <b>intravascular catheters</b> لو فيه شك إنها مصدر العدوى.</li><li><b>Ophthalmologic examination</b> إجباري لكل العيانين خلال <b>أسبوع</b> من التشخيص.</li><li><b>Blood cultures</b> كل يومين لحد ما الـ <b>candidemia</b> تتشفي.</li><li>مدة العلاج: <b>14 يومًا</b> بعد <b>documented clearance</b> واختفاء أعراض الـ <b>candidemia</b>.</li></ul>\n<h4 class=\"sh\">العلاج الفطري التجريبي في الـ suspected invasive candidiasis</h4>\n<ul><li>الـ <b>empiric antifungal therapy</b> لازم تتفكر في العيان الحرج اللي عنده <b>risk factors for invasive candidiasis</b> ومفيش سبب تاني معروف للحمى، وتبنى على التقييم السريري لعوامل الخطر والـ <b>surrogate markers</b> و/أو بيانات الـ <b>culture</b> من أماكن غير معقمة (<b>nonsterile sites</b>).</li><li>وتبدأ <b>as soon as possible</b> في العيان اللي عنده عوامل الخطر دي مع علامات <b>septic shock</b>.</li><li>وفكر في <b>وقف</b> العلاج الفطري في العيان اللي مفيش استجابة سريرية للعلاج التجريبي بعد <b>4-5 أيام</b> ومفيش دليل لاحق على <b>invasive candidiasis</b> بعد بدء العلاج، أو كان عنده <b>negative non-culture-based diagnostic assay</b>.</li></ul>\n<h4 class=\"sh\">الوقاية (Prophylaxis)</h4>\n<ul><li><b>Fluconazole</b> أو <b>echinocandin</b> ممكن يُستخدموا للوقاية في العيان اللي عنده خطر عالي لـ <b>invasive candidiasis</b>.</li><li><b>Daily bathing</b> لعيان الـ <b>ICU</b> بـ <b>chlorhexidine</b> ممكن يتفكر فيه لتقليل خطر عدوى الدم، وده بيشمل الـ <b>candidemia</b>.</li></ul>\n<h4 class=\"sh\">جرعات مضادات الفطريات والـ adjustments</h4>\n<table><thead><tr><th>الدواء</th><th>الجرعة والـ adjustments</th></tr></thead><tbody><tr><td><b>Fluconazole</b> (Diflucan)</td><td>Loading 800 مجم — Maintenance 400 مجم/12 ساعة — <b>Renal adjust</b>: Yes — <b>Hepatic adjust</b>: No</td></tr><tr><td><b>Amphotericin B</b> (Fungizone)</td><td>Maintenance 3-5 مجم/كجم/24 ساعة — <b>Renal adjust</b>: Yes — <b>Hepatic adjust</b>: No</td></tr><tr><td><b>Voriconazole</b> (Vfend)</td><td>Loading 6 مجم/كجم/12 ساعة مرتين — Maintenance 4 مجم/كجم/12 ساعة — <b>Renal adjust</b>: Yes — <b>Hepatic adjust</b>: Yes</td></tr><tr><td><b>Caspofungin</b> (Cancidas)</td><td>Loading 70 مجم على ساعة — Maintenance 50 مجم/24 ساعة — <b>Renal adjust</b>: No — <b>Hepatic adjust</b>: Yes</td></tr><tr><td><b>Micafungin</b> (Mycamine)</td><td>Maintenance 100 مجم/24 ساعة infusion — <b>Renal adjust</b>: No — <b>Hepatic adjust</b>: No</td></tr><tr><td><b>Anidulafungin</b> (Ecalta)</td><td>Loading 200 مجم IV infusion — Maintenance 100 مجم/24 ساعة — <b>Renal adjust</b>: No — <b>Hepatic adjust</b>: No</td></tr></tbody></table>",
        "questions": [
            {
                "q": "عيان في العناية على mechanical ventilation وجاله hospital-acquired pneumonia. إيه التغطية الصح؟",
                "opts": [
                    "A. ceftriaxone + azithromycin.",
                    "B. anti-pseudomonal β-lactam (زي piperacillin-tazobactam أو carbapenem) + تغطية MRSA (vancomycin أو teicoplanin أو linezolid).",
                    "C. vancomycin لوحده.",
                    "D. ciprofloxacin لوحده."
                ],
                "ans": "B",
                "why": "الشابتر بيقول الـ Hospital-Acquired / Ventilator-Associated Pneumonia تغطيتها anti-pseudomonal β-lactam زي piperacillin-tazobactam أو carbapenem، مع تغطية MRSA بـ vancomycin أو teicoplanin أو linezolid.",
                "others": [
                    "A — ده اختيار الـ community-acquired pneumonia الشديد، مش الـ hospital-acquired.",
                    "C — الـ vancomycin لوحده مش بيغطي الـ gram-negative.",
                    "D — الـ quinolone لوحده مش الاختيار في الحالة دي."
                ]
            },
            {
                "q": "في عدوى بكتيريا resistant للـ carbapenems، إيه اللي الشابتر بيعتبره المضاد الحيوي الأهم في جراحة العناية؟",
                "opts": [
                    "A. polymyxin.",
                    "B. الـ source control.",
                    "C. tigecycline.",
                    "D. fosfomycin."
                ],
                "ans": "B",
                "why": "بعد جدول الـ carbapenem resistant gram-negative bacilli الشابتر بيقول بالحرف إن المضاد الحيوي الأهم في surgical ICU هو الـ source control.",
                "others": [
                    "A — الـ polymyxin من خيارات الجمع حسب الـ susceptibility، مش الأهم.",
                    "C — الـ tigecycline كذلك من خيارات الجمع.",
                    "D — الـ fosfomycin كذلك."
                ]
            },
            {
                "q": "عيان عنده candidemia ولسه في حالة حرجة. إيه الدواء الأول، وإمتى تنقل لدواء تاني؟",
                "opts": [
                    "A. fluconazole أول، وانقل بعد أسبوع.",
                    "B. echinocandin أول؛ وفكر في الانتقال لـ fluconazole بعد 5-7 أيام من الاستقرار لو الـ isolate حساس، أو لـ voriconazole أو high-dose fluconazole في candida glabrata الحساسة.",
                    "C. Amphotericin B أول لكل العيانين.",
                    "D. flucytosine أول."
                ],
                "ans": "B",
                "why": "الشابتر بيقول الـ echinocandin هو الاختيار الأول، والـ fluconazole بديل في العيان اللي مش حرج ومش متوقع عنده species مقاومة؛ والانتقال من الـ echinocandin لـ fluconazole بعد 5-7 أيام من الاستقرار لو الـ isolate حساس، أو لـ voriconazole أو high-dose fluconazole في candida glabrata.",
                "others": [
                    "A — الـ fluconazole مش الاختيار الأول في العيان الحرج.",
                    "C — الـ Amphotericin B بيتحفظ للـ isolate المقاوم لكل حاجة أو لما مفيش دواء تاني، وهو highly nephrotoxic.",
                    "D — الـ flucytosine مش الاختيار الأول هنا."
                ]
            },
            {
                "q": "عيان عنده candiduria من غير أي أعراض، ولسه مركّب urinary catheter، ومش neutropenic. إيه الصح؟",
                "opts": [
                    "A. oral fluconazole 14 يوم.",
                    "B. شيل الـ catheter، ومفيش مضادات فطرية إلا لو العيان neutropenic أو داخل إجراء urological.",
                    "C. Amphotericin B irrigation فورًا.",
                    "D. flucytosine 7-10 أيام."
                ],
                "ans": "B",
                "why": "في الـ asymptomatic urinary tract candidiasis الشابتر بيقول شيل العوامل المهيئة زي الـ catheter، ومفيش antifungal drugs إلا في العيانين high-risk (neutropenic أو very low-birth-weight infants) اللي بيتعالجوا كأنهم candidemia، أو العيان اللي داخل إجراءات urological فياخد oral fluconazole كام يوم قبل وبعد الجراحة.",
                "others": [
                    "A — الـ 14 يوم للـ symptomatic الحساس للـ fluconazole.",
                    "C — الـ irrigation بـ Amphotericin B في حالة الـ cystitis symptomatic، مش هنا.",
                    "D — الـ flucytosine للـ symptomatic المقاوم للـ fluconazole."
                ]
            }
        ]
    }
,
    {
        "id": "ch15",
        "n": 15,
        "en": "Essential ICU medications",
        "ar": "أدوية العناية الأساسية",
        "audio": {
         "src": "audio/fa-ch15.mp3",
         "dur": "10:20",
         "title": "Essential ICU medications",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">الوقاية من قرحة الـ stress</h4>\n<p>دواعي الوقاية:</p>\n<ul><li><b>عيان very high risk</b>: <b>liver cell failure</b>، أو <b>mechanical ventilation</b> من غير <b>enteral feeding</b>.</li><li><b>عيان high risk</b>: <b>coagulopathy</b> (معرّفة بـ <b>INR > 1.5</b> أو <b>platelets < 50,000</b>) + أي من: <b>mechanical ventilation with enteral feeding</b>، أو <b>shock</b>، أو <b>sepsis</b>، أو <b>AKI</b>.</li></ul>\n<p>طرق الوقاية:</p>\n<ul><li><b>Proton pump inhibitors</b> و<b>H2 blockers</b>، والاتنين ينفعوا، والـ <b>PPI</b> أكتر فاعلية.</li><li><b>Early enteral nutrition</b> كافية لوحدها لمنع قرحة الـ stress في العيان اللي عنده خطر <b>low or moderate</b> لنزيف الجزء العلوي من الجهاز الهضمي.</li></ul>\n<p>من الأخطاء الشائعة في العناية والممارسة الطبية الإفراط في إعطاء الوقاية من قرحة الـ stress لأي عيان في المستشفى أو بعد الجراحة من غير داعي حقيقي. والممارسة دي ليها عواقب:</p>\n<ul><li><b>بتزود حدوث العدوى</b> (وخصوصًا الـ <b>pneumonia</b>)، والعدوى أكتر شيوعًا وأخطر من نزيف الجزء العلوي من الجهاز الهضمي.</li><li><b>Dysbiosis</b> ونتايجها الوحشة.</li><li>زيادة الـ <b>costs</b> و<b>drug interactions</b>.</li></ul>\n<h4 class=\"sh\">الوقاية من الـ DVT: مين يحتاجها؟</h4>\n<ul><li>العيان في المستشفى بياخد <b>pharmacological DVT prophylaxis</b> لو الـ <b>Padua score ≥ 4</b>.</li></ul>\n<p>والـ <b>Padua score</b> بيتحسب من البنود دي:</p>\n<table><thead><tr><th>النقط</th><th>البند</th></tr></thead><tbody><tr><td><b>3 points</b></td><td>أي من: <b>immobility for 3 days</b>، <b>active cancer</b>، <b>previous VTE</b>، <b>known thrombophilic condition</b>.</td></tr><tr><td><b>2 points</b></td><td><b>Recent trauma or surgery</b> (خلال شهر أو أقل).</td></tr><tr><td><b>1 point</b></td><td>أي من: <b>age ≥ 70</b>، <b>obesity</b>، <b>heart failure</b>، <b>respiratory failure</b>، <b>MI</b>، <b>stroke</b>، <b>acute infection</b>، <b>hormonal treatment</b>.</td></tr></tbody></table>\n<p><b>N.B.</b>: أغلب العيانين الحرجين، وخصوصًا في وحدات الجراحة، عندهم <b>immobility for 3 days</b> (3 نقط) و<b>recent trauma or surgery</b> (نقطتين) وأي من بنود النقطة الواحدة، فبيجمعوا الـ 4 نقط بسهولة.</p>\n<h4 class=\"sh\">الوقاية الدوائية: إمتى تكون ممنوعة، وإمتى نستخدم الوسيلة الميكانيكية</h4>\n<p>ممنوعة في:</p>\n<ul><li><b>Active bleeding</b>.</li><li>أول فترة بعد الجراحة مع خطر نزيف عالي (<b>early postoperative period with high risk of bleeding</b>).</li><li><b>Recent intracranial bleeding</b>.</li><li><b>Coagulopathy</b> (<b>INR > 1.5</b> و<b>platelets < 50,000</b>).</li></ul>\n<p>الـ <b>mechanical prophylaxis</b> (<b>intermittent pneumatic compression</b>):</p>\n<ul><li>بتستخدم لما تكون الوقاية الدوائية ممنوعة.</li><li>مفيش فايدة موثقة من إضافة الوقاية الميكانيكية للعيان اللي بياخد الوقاية الدوائية أصلًا.</li></ul>\n<h4 class=\"sh\">أدوية وجرعات الوقاية من الـ DVT</h4>\n<table><thead><tr><th>الحالة</th><th>الجرعة</th></tr></thead><tbody><tr><td><b>Average weight patient</b></td><td><b>enoxaparin 40 مجم/24 ساعة</b></td></tr><tr><td><b>Obese patient</b></td><td><b>enoxaparin 40 مجم/12 ساعة</b></td></tr><tr><td><b>Renal impairment</b> أو <b>high risk of bleeding</b></td><td><b>unfractionated heparin 5000 unit/8 ساعات</b></td></tr><tr><td><b>Heparin-induced thrombocytopenia</b></td><td><b>fondaparinux 2.5 مجم/24 ساعة</b></td></tr><tr><td><b>Direct oral anticoagulants</b></td><td>تنفع للوقاية في العيان اللي <b>مش حرج</b> (زي بعد تركيب مفصل): <b>Apixaban 2.5 مجم/12 ساعة</b> أو <b>Rivaroxaban 10 مجم/24 ساعة</b>. و<b>avoid rivaroxaban</b> في الـ <b>renal impairment</b>.</td></tr></tbody></table>\n<h4 class=\"sh\">الـ therapeutic anticoagulation</h4>\n<p>دواعي مضادات التخثر العلاجية:</p>\n<ul><li><b>Deep venous thrombosis</b>.</li><li><b>Venous thromboembolism</b>.</li><li><b>Atrial fibrillation</b> مع خطر عالي لجلطة مخية.</li><li><b>Acute coronary syndromes</b>.</li><li><b>Mechanical cardiac valves</b>.</li><li><b>ECMO</b>.</li></ul>\n<table><thead><tr><th>الدواء</th><th>الجرعة</th></tr></thead><tbody><tr><td><b>Enoxaparin</b></td><td>الوقاية من الجلطة في الـ <b>atrial fibrillation</b>: <b>1 مجم/12 ساعة</b>.</td></tr><tr><td><b>Fondaparinux</b></td><td><b>7.5 مجم/24 ساعة</b>، ولو <b>body weight > 100 kg</b> تبقى <b>10 مجم/24 ساعة</b>.</td></tr><tr><td><b>Heparin</b></td><td><b>60-80 unit/kg</b> ثم <b>12-18 unit/kg/h</b>، والهدف <b>PTT</b> من 1.5 لـ 2 مثل الـ <b>control</b>.</td></tr><tr><td><b>Warfarin</b></td><td><b>2-5 مجم/24 ساعة</b> ثم تعديل، والهدف <b>INR 2-3</b> (و<b>2.5-3.5</b> في الـ <b>prosthetic valves</b>).</td></tr><tr><td><b>Apixaban</b></td><td>للوقاية في الـ <b>AF</b>: <b>5 مجم/12 ساعة</b>، أو <b>2.5 مجم/12 ساعة</b> لو <b>age > 80</b> أو <b>weight < 60 kg</b> أو <b>creatinine > 1.5 mg/dL</b>. ولعلاج الـ <b>DVT وpulmonary embolism</b>: <b>10 مجم/12 ساعة</b> لمدة <b>7 أيام</b> وبعدها <b>5 مجم/12 ساعة</b>.</td></tr><tr><td><b>Rivaroxaban</b></td><td>للوقاية في الـ <b>AF</b>: <b>20 مجم/24 ساعة</b>، أو <b>15 مجم/24 ساعة</b> في الـ <b>renal impairment</b>. ولعلاج الـ <b>DVT وpulmonary embolism</b>: <b>15 مجم/12 ساعة</b> لمدة <b>7 أيام</b> وبعدها <b>20 مجم/24 ساعة</b>.</td></tr></tbody></table>\n<h4 class=\"sh\">الـ Sedation في العيان الحرج: الأهداف وأدوات التقييم</h4>\n<ul><li>أهداف الـ <b>sedation</b>: تخفيف <b>pain and anxiety</b>، وتحسين <b>patient-ventilator synchrony</b>، والسماح بالإجراءات التداخلية، ومنع إيذاء النفس ونزع الأجهزة.</li><li>أدوات التقييم: <b>Richmond Agitation Sedation scale (RASS)</b>، و<b>CAM-ICU</b> لتحري الـ <b>delirium</b>.</li></ul>\n<h4 class=\"sh\">القواعد الذهبية في الـ sedation</h4>\n<ul><li><b>Analgesia first then hypnosis</b>: التسكين الفعّال ممكن يلغي الحاجة للـ <b>sedation</b> أو يقللها.</li><li>استهدف <b>lightest effective sedation</b>، يعني <b>RASS −1 لـ 0</b>. أنت عايز عيان هادي ومتفاعل، مش بيتخانق مع الـ <b>ventilator</b>، وبيستجيب للأوامر اللفظية (<b>RASS 0</b>) أو للمنبه غير المؤلم (<b>RASS −1</b>).</li><li><b>Stop sedation daily</b> وأعد التقييم، لأن احتياج الـ <b>sedation</b> بيقل مع الوقت.</li><li>حاول <b>de-escalate</b> أدوية الـ <b>sedation</b> في أقرب وقت.</li><li><b>Avoid benzodiazepines</b>، وخصوصًا بالـ <b>infusion</b>، لأن كام ساعة من <b>benzodiazepine infusion</b> ممكن تحتاج أيام عشان الوعي يرجع.</li></ul>\n<h4 class=\"sh\">أدوية وبروتوكولات الـ sedation</h4>\n<table><thead><tr><th>الدواء</th><th>المميزات والجرعة</th></tr></thead><tbody><tr><td><b>Dexmedetomidine</b></td><td>الدواء الأكثر توصية، لما يكون متاح، في العيان اللي مش معرض لخطر <b>hypotension</b> و<b>bradycardia</b>. فعّال جدًا في منع وعلاج الـ <b>delirium</b>، وبيسمح بـ <b>cooperative sedation</b>، و<b>minimal respiratory depression</b> فممكن يُستخدم أثناء الـ <b>weaning</b>. الجرعة: <b>0.2 mcg/kg/h</b>، مع أو بدون <b>loading 0.5 mcg/kg</b> على 20 دقيقة.</td></tr><tr><td><b>Fentanyl</b></td><td><b>Rapid onset</b> و<b>hemodynamic stability</b> أكتر من الـ <b>dexmedetomidine</b>، لكن ممكن يتراكم مع الاستخدام المطوّل، مع <b>habituation</b> و<b>probable addiction</b>. الجرعة: <b>initial bolus 0.5-2 mcg/kg</b>، و<b>infusion 0.5-3 mcg/kg/h</b> مع التعديل حسب استجابة العيان.</td></tr><tr><td><b>Propofol</b></td><td><b>Rapid onset and offset</b>، وأهم عيوبه الـ <b>hypotension</b> و<b>hypertiglyceridemia</b>. الجرعة: <b>300-900 mcg/kg/h</b>.</td></tr><tr><td><b>Ketamine</b></td><td>الاختيار في العيان الـ <b>hemodynamically unstable</b>، ولازم يتجمع مع أدوية <b>sedation</b> تانية ومش لوحده. الجرعة: <b>1-3 mg/kg/h</b>.</td></tr></tbody></table>\n<h4 class=\"sh\">الـ neuromuscular blockers في العيان الحرج</h4>\n<p>دواعي استخدامها:</p>\n<ul><li><b>Severe ARDS</b> (وأحيانًا الـ <b>moderate</b>) لما يكون الـ <b>patient-ventilator asynchrony</b> مساهم بشكل واضح في الـ <b>hypoxemia</b> بعد فشل الـ <b>deep sedation</b>.</li><li><b>Refractory status epilepticus</b>.</li><li>أحيانًا في ارتفاع الـ <b>intracranial tension</b>.</li></ul>\n<p>والبروتوكول المقترح في الـ ARDS:</p>\n<ul><li>ابدأ بـ <b>light sedation</b>، ولو فشل عمّق الـ <b>sedation</b>، ولو فشل استخدم <b>intermittent neuromuscular blockers</b>، ولو فشل استخدم <b>continuous neuromuscular blockers</b>، وحاول تعمل <b>de-escalate</b> على فترات منتظمة، وخلي مدة الـ <b>NM blockers</b> <b>48 ساعة</b> كحد أقصى.</li><li>الدواء الموصى به هو <b>cisatracurium</b>: <b>bolus 0.2 mg/kg</b> ثم <b>infusion 1-3 mcg/kg/min</b>.</li></ul>",
        "questions": [
            {
                "q": "عيان في العناية على mechanical ventilation، وبياخد enteral feeding، وعنده coagulopathy (INR 1.7) وsepsis. إيه الصح بخصوص الوقاية من قرحة الـ stress؟",
                "opts": [
                    "A. مش محتاج وقاية خالص.",
                    "B. محتاج وقاية: coagulopathy (INR > 1.5) مع sepsis من بنود الـ high risk.",
                    "C. محتاج وقاية بس لو عنده liver cell failure.",
                    "D. الـ early enteral nutrition كفاية لوحده في الحالة دي."
                ],
                "ans": "B",
                "why": "الشابتر بيقول العيان high risk هو اللي عنده coagulopathy (INR > 1.5 أو platelets < 50,000) + أي من: mechanical ventilation with enteral feeding، أو shock، أو sepsis، أو AKI. والعيان ده عنده التلاتة: التهوية مع التغذية المعوية، والـ coagulopathy، والـ sepsis.",
                "others": [
                    "A — عنده بنود الـ high risk.",
                    "C — الـ liver cell failure من بنود الـ very high risk، مش الشرط الوحيد.",
                    "D — الـ early enteral nutrition كافية في خطر low أو moderate، مش في الـ high risk."
                ]
            },
            {
                "q": "عيان وزنه 130 كجم ومحتاج وقاية دوائية من الـ DVT، ووظايف الكلى سليمة. إيه الجرعة؟",
                "opts": [
                    "A. enoxaparin 40 مجم/24 ساعة.",
                    "B. enoxaparin 40 مجم/12 ساعة.",
                    "C. unfractionated heparin 5000 unit/8 ساعات.",
                    "D. rivaroxaban 10 مجم/24 ساعة."
                ],
                "ans": "B",
                "why": "الشابتر بيقول العيان الـ obese بياخد enoxaparin 40 مجم/12 ساعة، والعيان متوسط الوزن 40 مجم/24 ساعة.",
                "others": [
                    "A — دي جرعة متوسط الوزن.",
                    "C — دي للعيان اللي عنده renal impairment أو high risk of bleeding.",
                    "D — الـ DOACs للعيان اللي مش حرج، والـ rivaroxaban بيتجنب في الـ renal impairment."
                ]
            },
            {
                "q": "إيه الهدف الصح لمستوى الـ sedation في العيان على الـ ventilator؟",
                "opts": [
                    "A. عيان نايم تمامًا ومش بيستجيب.",
                    "B. RASS −1 لـ 0: عيان هادي ومتفاعل، بيستجيب للأوامر اللفظية أو للمنبه غير المؤلم، ومش بيتخانق مع الـ ventilator.",
                    "C. RASS +2 عشان يفضل صاحي.",
                    "D. benzodiazepine infusion مستمر عشان الاستقرار."
                ],
                "ans": "B",
                "why": "الشابتر بيقول استهدف lightest effective sedation، يعني RASS −1 لـ 0: عيان هادي ومتفاعل، بيستجيب للأوامر اللفظية (RASS 0) أو للمنبه غير المؤلم (RASS −1)، ومش بيتخانق مع الـ ventilator.",
                "others": [
                    "A — ده تخدير عميق مش هدف.",
                    "C — RASS +2 ده عيان متحفز مش هادي.",
                    "D — الشابتر بيقول avoid benzodiazepines وخصوصًا بالـ infusion."
                ]
            },
            {
                "q": "عيان ARDS شديد والـ asynchrony مساهم في الـ hypoxemia بعد فشل الـ deep sedation. إيه الدواء والجرعة في بروتوكول الـ neuromuscular blockers؟",
                "opts": [
                    "A. cisatracurium bolus 0.2 mg/kg ثم infusion 1-3 mcg/kg/min، ومدة أقصاها 48 ساعة.",
                    "B. cisatracurium infusion 10 mcg/kg/min لحد ما يتحسن.",
                    "C. vecuronium bolus 0.1 mg/kg لمدة أسبوع.",
                    "D. مفيش neuromuscular blockers في الـ ARDS خالص."
                ],
                "ans": "A",
                "why": "الشابتر بيقول الدواء الموصى به هو cisatracurium: bolus 0.2 mg/kg ثم infusion 1-3 mcg/kg/min، مع محاولة de-escalate على فترات منتظمة وحد أقصى 48 ساعة للـ NM blockers.",
                "others": [
                    "B — المعدل والهدف مختلفين عن الشابتر.",
                    "C — الـ vecuronium مش مذكور، والمدة المطوّلة مخالفة لحد الـ 48 ساعة.",
                    "D — الشابتر بيحدد دواعيها في الـ severe ARDS."
                ]
            }
        ]
    }

   ]
  },
{
    "id": "med",
    "en": "MED Guide ICU",
    "ar": "دليل العناية المركزة",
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
        "en": "Introduction to ICU",
        "ar": "مقدمة في العناية المركزة",
        "audio": {
         "src": "audio/med-ch1.mp3",
         "dur": "7:48",
         "title": "Introduction to ICU",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">إيه هي الـ intensive care؟</h4>\n<ul><li>الـ <span class=\"tm\">intensive care</span> هي وحدة داخل المستشفى مصممة لتقديم رعاية متقدمة للمرضى اللي بيعانوا من حالات خطيرة للغاية، والمرضى دول محتاجين مراقبة دقيقة ومستدامة للأجهزة الحيوية، زي <span class=\"tm\">heart</span> و<span class=\"tm\">lungs</span> و<span class=\"tm\">brain</span>.</li><li>والـ <span class=\"tm\">critical care</span> هي المكان اللي بيتلقى فيه المرضى اللي بيعانوا من حالات صحية حرجة، وحالتهم خطيرة ومهددة للحياة، وبالتالي محتاجين دعم لأجهزة الجسم الأساسية.</li></ul>\n<h4 class=\"sh\">إزاي نشأت وحدات العناية المركزة</h4>\n<p>مجالات ممارسة الـ <span class=\"tm\">critical care</span> بدأت تتطور في أواخر الستينات، late <b class=\"num\">1960s</b>، استجابة لحاجتين:</p>\n<ul><li>تطورات في <span class=\"tm\">medical science and technology</span>، يعني العلم والتكنولوجيا الطبية.</li><li>تغيّرات مرتبطة في <span class=\"tm\">community values and attitudes</span>، يعني قيم واتجاهات المجتمع.</li></ul>\n<h4 class=\"sh\">أنواع وحدات العناية المركزة</h4>\n<p>الرعاية المركزة مش نوع واحد، فيه وحدات متعددة، وكل واحدة بتتناسب مع احتياجات المرضى المختلفة:</p>\n<ul><li><span class=\"tm\">General ICU</span>: وحدة العناية العامة، وبيتم فيها استقبال المرضى اللي بيعانوا من حالات حرجة متنوعة، زي الـ <span class=\"tm\">poisoning</span> أو الإصابات الشديدة الناتجة عن الحوادث.</li><li><span class=\"tm\">Cardiac ICU</span>: وحدة العناية القلبية، ومخصصة للمرضى اللي بيعانوا من أمراض القلب الحرجة، زي الـ <span class=\"tm\">heart attacks</span> أو جراحات القلب.</li><li><span class=\"tm\">Surgical ICU</span>: وحدة العناية الجراحية، وبيتم فيها متابعة المرضى بعد العمليات الجراحية الكبرى عشان استقرار حالتهم الصحية بعد الجراحة.</li><li><span class=\"tm\">Neuro ICU</span>: وحدة العناية العصبية، وبتختص برعاية المرضى اللي بيعانوا من إصابات في الدماغ أو الجهاز العصبي، زي الـ <span class=\"tm\">strokes</span> أو إصابات الرأس.</li><li><span class=\"tm\">Pediatric ICU</span>: وحدة العناية للأطفال، وبتقدم رعاية للأطفال اللي بيعانوا من حالات حرجة محتاجة رعاية متخصصة.</li></ul>\n<h4 class=\"sh\">مين المريض اللي محتاج عناية مركزة؟</h4>\n<ul><li>المريض اللي حالته بتتطلب مراقبة دقيقة ودعمًا للأجهزة الحيوية.</li><li>والـ <span class=\"tm\">critical illness</span> يعني مرضى بيعانوا من فشل في الأجهزة الحيوية، زي الـ <span class=\"tm\">respiratory failure</span>، أو <span class=\"tm\">heart failure</span>، أو <span class=\"tm\">kidney failure</span>، والمرضى دول محتاجين دعم متواصل وإجراءات مستمرة للحفاظ على حياتهم.</li></ul>\n<h4 class=\"sh\">حالات تانية بتدخل العناية المركزة</h4>\n<ul><li><span class=\"tm\">Severe Trauma</span>: الإصابات الشديدة، زي حوادث الطرق، أو الإصابات الناتجة عن النزيف الحاد، أو الإصابات النافذة، أو إصابات الرأس. والعيانين دول ممكن يحتاجوا أجهزة دعم الحياة زي <span class=\"tm\">artificial respiration</span>.</li><li><span class=\"tm\">Post-Surgical Recovery</span>: التعافي بعد العمليات الجراحية الكبرى، زي جراحة القلب المفتوح أو زراعة الأعضاء، وبيحتاج مراقبة دقيقة بعد الجراحة لضمان استقرار حالة المريض.</li></ul>\n<h4 class=\"sh\">فريق العمل الطبي في وحدة العناية المركزة</h4>\n<p>الرعاية في وحدة العناية المركزة بتتطلب فريقًا متخصصًا من الأطباء والممرضين وغيرهم من المتخصصين:</p>\n<ul><li><span class=\"tm\">ICU Doctors</span>: أطباء مدربين بشكل خاص على التعامل مع الحالات الحرجة اللي بتتطلب تدخلًا فوريًا، وبيقوموا بمراقبة حالة المريض بشكل مستمر لضمان استقرار الوظائف الحيوية.</li><li><span class=\"tm\">ICU Nurses</span>: تمريض العناية المركزة، وهم في الخط الأمامي لرعاية المرضى، وبيقوموا بمراقبة الأجهزة الحيوية والتأكد من أن كل شيء بيعمل بشكل صحيح.</li><li><span class=\"tm\">Support Staff</span>: الفريق المساعد، وبيشمل <span class=\"tm\">respiratory therapists</span> و<span class=\"tm\">dietitians</span>، واللي بيقدموا الدعم في العناية بالتنفس وتغذية المريض.</li></ul>\n<h4 class=\"sh\">الأجهزة الأساسية في وحدة العناية المركزة</h4>\n<p>الوحدة مجهزة بأحدث التقنيات اللي بتساعد في الحفاظ على حياة المرضى:</p>\n<ul><li><span class=\"tm\">Ventilators</span>: أجهزة التنفس الصناعي، وبتُستخدم لمساعدة المرضى اللي مش قادرين يتنفسوا بشكل طبيعي، وبتتحكم في دخول الهواء وخروجه من الرئة.</li><li><span class=\"tm\">Monitors</span>: أجهزة المراقبة، وبتقوم بمراقبة الوظائف الحيوية زي ضربات القلب، وضغط الدم، ونسبة الأكسجين في الدم، وبتمكّن الفريق الطبي من معرفة حالة المريض في كل لحظة.</li><li><span class=\"tm\">Infusion Pumps</span>: مضخات السوائل، وبتقوم بإعطاء المريض الجرعات الدقيقة من الأدوية أو السوائل اللي بيتحاجها عبر الوريد.</li><li><span class=\"tm\">Suction machine</span>: جهاز شفط، وبيتستخدم لإزالة الإفرازات أو السوائل من مجرى التنفس لتجنب انسداده.</li><li><span class=\"tm\">Nebulizer</span>: جهاز البخار، وبيتستخدم عشان يوصل الدواء السائل للرئة عن طريق رذاذ لعلاج مشاكل الجهاز التنفسي.</li><li><span class=\"tm\">Arterial Blood Gases Device</span>: جهاز تحليل غازات الدم الشرياني، لتقييم مستويات الأكسجين وثاني أكسيد الكربون ووظائف الرئة وغيرها من الوظائف.</li></ul>\n<h4 class=\"sh\">العناية بالمريض في وحدة العناية المركزة</h4>\n<p>العناية بالمرضى في العناية المركزة مش مقتصرة على الأجهزة بس، بل بتشمل جوانب تانية:</p>\n<ul><li><span class=\"tm\">Physical Care</span>: العناية الجسدية، زي تحريك المريض بانتظام لتجنب تقرحات الفراش، <span class=\"tm\">bed sores</span>، وضمان حصوله على التغذية الكافية.</li><li><span class=\"tm\">Emotional and Family Support</span>: الدعم النفسي والعاطفي، ووجود العائلة حوالين المريض ممكن يكون ليه تأثير إيجابي على عملية التعافي.</li></ul>\n<h4 class=\"sh\">أولويات الدخول لوحدة العناية المركزة</h4>\n<p>تحديد أولوية دخول المريض للعناية المركزة بيعتمد على الحالة الصحية وخطورة الموقف، وفيه بعض الحالات اللي بتعطى أولوية أعلى من غيرها:</p>\n<ul><li><b class=\"num\">1. Patients in Immediate Life-Threatening Situations</b>: مرضى محتاجين رعاية فورية لأن حياتهم مهددة، زي مريض بيعاني من فشل تنفسي حاد أو سكتة قلبية.</li><li><b class=\"num\">2. Patients with Severe Trauma</b>: المرضى اللي اتعرضوا لإصابات شديدة، زي حالات النزيف الحاد أو إصابات الرأس الخطيرة، ومحتاجين تدخلًا سريعًا لدعم الوظائف الحيوية.</li><li><b class=\"num\">3. Post-Operative Patients</b>: المرضى بعد العمليات الجراحية الكبرى، زي جراحة القلب المفتوح أو زراعة الأعضاء، وبيحتاجوا مراقبة مكثفة بعد الجراحة.</li><li><b class=\"num\">4. Patients with Multiple Organ Failure</b>: مرضى بيعانوا من فشل في أكتر من جهاز حيوي، وحالتهم محتاجة دعم مستمر.</li><li><b class=\"num\">5. Patients at Risk of Rapid Deterioration</b>: مرضى حالتهم ممكن تتدهور بسرعة، واللي مش لازم يكونوا في حالة حرجة جدًا في اللحظة الحالية، لكن احتمالية تدهورهم عالية لو ما تمش وضعهم تحت المراقبة الدقيقة.</li></ul>\n<h4 class=\"sh\">تصميم وحدة العناية المركزة</h4>\n<p>تصميم الـ ICU ممكن يختلف من <span class=\"tm\">open plan</span> لـ <span class=\"tm\">cubicles and single rooms</span>، وتصميمات كتير جديدة فيها خليط من الاتنين. والجدول بيعرض مميزات وعيوب الوحدات ذات الغرف الفردية:</p>\n<table><thead><tr><th>المميزات</th><th>العيوب</th></tr></thead><tbody><tr><td>تقليل مستويات الضوضاء (<span class=\"tm\">reduced noise levels</span>).</td><td>نسبة الممرض للمريض <b class=\"num\">1:1</b>، ومحتاجين موظفين إضافيين للتغطية وقت الوجبات.</td></tr><tr><td>عزل المرضى المعديين أو ناقصي المناعة.</td><td>الممرضين بيحسّوا بالعزلة لما يفضلوا فترات طويلة مع مرضى فاقدين الوعي.</td></tr><tr><td>منع رؤية المريض الآخر المصاب بشكل مزعج.</td><td></td></tr><tr><td>خصوصية للمرضى في المرحلة النهائية من المرض، ولأطفالهم وعائلاتهم.</td><td></td></tr></tbody></table>\n<h4 class=\"sh\">جدول الأولويات: مين الأنسب للدخول؟</h4>\n<table><thead><tr><th>الأولوية</th><th>الوصف والأمثلة</th></tr></thead><tbody><tr><td><b class=\"num\">Priority 1</b></td><td><span class=\"tm\">Critically ill & unstable</span>: خلل في جهاز واحد مع احتمال تعافي جيد، ومحتاج <span class=\"tm\">ventilator support</span> أو <span class=\"tm\">invasive monitoring</span> أو <span class=\"tm\">vasoactive drugs</span>. أمثلة: تثبيت وتهوية بعد الجراحة، فشل تنفسي حاد قابل للعلاج زي الربو، الإصابات الشديدة.</td></tr><tr><td><b class=\"num\">Priority 2</b></td><td><span class=\"tm\">Intensive monitoring needed</span>: مرض مزمن أو أمراض مصاحبة ممكن تتدهور بسرعة، لكن مش حرج لحظة الدخول. أمثلة: حالات القلب أو الرئة أو الكلى المزمنة مع نوبات حادة أو بعد جراحة كبرى، وضعف عضلي عصبي متزايد.</td></tr><tr><td><b class=\"num\">Priority 3</b></td><td><span class=\"tm\">Critically ill, limited recovery</span>: مرض متقدم بيحد من التعافي، والرعاية المركزة ممكن تخفف الأعراض مع قيود على التدخل. أمثلة: سرطان منتشر مع عدوى، مرض قلبي أو رئوي في مراحله النهائية مع مضاعفات حادة.</td></tr><tr><td><b class=\"num\">Priority 4</b></td><td><span class=\"tm\">Generally unsuitable for ICU</span>: حالات غالبًا غير قابلة للرجوع، والدخول بيبقى في حالات خاصة بقرار مدير الوحدة. أمثلة: موت دماغي، فشل أعضاء نهائي من غير خيار زراعة، سرطان متقدم مش مستجيب للعلاج.</td></tr></tbody></table>",
        "questions": [
        {
            "q": "إيه اللي بيميّز وحدة العناية المركزة عن باقي أقسام المستشفى؟",
            "opts": [
                "A. إنها وحدة بتقدم رعاية متقدمة لحالات خطيرة للغاية، مع مراقبة دقيقة ومستدامة للأجهزة الحيوية.",
                "B. إنها وحدة للعمليات الجراحية الكبرى بس.",
                "C. إنها وحدة للفحوصات والتحاليل.",
                "D. إنها وحدة للأمراض المزمنة المستقرة."
            ],
            "ans": "A",
            "why": "الشابتر بيعرّف الـ intensive care كوحدة داخل المستشفى مصممة لتقديم رعاية متقدمة للمرضى اللي بيعانوا من حالات خطيرة للغاية، ومحتاجين مراقبة دقيقة ومستدامة للأجهزة الحيوية زي heart وlungs وbrain.",
            "others": [
                "B — الجراحة ليها وحدة خاصة، الـ Surgical ICU، ومش ده تعريف العناية المركزة.",
                "C — الفحوصات مش وظيفة الوحدة.",
                "D — العناية المركزة للحالات الحرجة والمهددة للحياة، مش للمستقرة."
            ]
        },
        {
            "q": "مجالات الـ critical care بدأت تتطور في أواخر الستينات استجابة لإيه؟",
            "opts": [
                "A. تطورات في العلم والتكنولوجيا الطبية، وتغيّرات في قيم واتجاهات المجتمع.",
                "B. زيادة عدد المستشفيات بس.",
                "C. ظهور المضادات الحيوية.",
                "D. انخفاض تكلفة الرعاية."
            ],
            "ans": "A",
            "why": "الصفحة بتقول إن مجالات ممارسة الـ critical care بدأت تتطور في أواخر الـ 1960s استجابة لحاجتين: تطورات في الـ medical science and technology، وتغيّرات مرتبطة في الـ community values and attitudes.",
            "others": [
                "B — مش مذكور.",
                "C — مش السبب المذكور في الصفحة.",
                "D — مش مذكور."
            ]
        },
        {
            "q": "مريض عنده إصابة في الرأس بعد حادثة، أنهي وحدة عناية هي المناسبة؟",
            "opts": [
                "A. Cardiac ICU.",
                "B. Neuro ICU.",
                "C. Pediatric ICU.",
                "D. General ICU."
            ],
            "ans": "B",
            "why": "الـ Neuro ICU بتختص برعاية المرضى اللي بيعانوا من إصابات في الدماغ أو الجهاز العصبي، زي الـ strokes أو إصابات الرأس.",
            "others": [
                "A — دي لأمراض القلب الحرجة وجراحات القلب.",
                "C — دي للأطفال.",
                "D — العناية العامة للحالات الحرجة المتنوعة زي التسمم أو الإصابات الشديدة، والـ neuro أخص بحالة الرأس."
            ]
        },
        {
            "q": "إيه معنى الـ critical illness في سياق العناية المركزة؟",
            "opts": [
                "A. أي مرض مزمن مستقر.",
                "B. فشل في الأجهزة الحيوية، زي respiratory failure أو heart failure أو kidney failure، محتاج دعم متواصل وإجراءات مستمرة للحفاظ على الحياة.",
                "C. ارتفاع بسيط في الحرارة.",
                "D. كسر بسيط في الذراع."
            ],
            "ans": "B",
            "why": "الشابتر بيعرّف الـ critical illness كمرضى بيعانوا من فشل في الأجهزة الحيوية، زي respiratory failure أو heart failure أو kidney failure، ومحتاجين دعم متواصل وإجراءات مستمرة للحفاظ على حياتهم.",
            "others": [
                "A — المرض المزمن المستقر مش critical illness.",
                "C — مش دليل على فشل أعضاء.",
                "D — مش مهدد للحياة بالشكل ده."
            ]
        },
        {
            "q": "أنهي جهاز هو المسؤول عن التحكم في دخول الهواء وخروجه من الرئة؟",
            "opts": [
                "A. الـ Monitors.",
                "B. الـ Ventilators.",
                "C. الـ Infusion pumps.",
                "D. الـ Nebulizer."
            ],
            "ans": "B",
            "why": "الشابتر بيقول إن الـ ventilators، أجهزة التنفس الصناعي، بتستخدم لمساعدة المرضى اللي مش قادرين يتنفسوا بشكل طبيعي، وبتتحكم في دخول الهواء وخروجه من الرئة.",
            "others": [
                "A — الـ monitors للمراقبة مش للتهوية.",
                "C — المضخات لإعطاء الأدوية والسوائل.",
                "D — الـ nebulizer لإيصال الدواء رذاذًا للرئة."
            ]
        },
        {
            "q": "عيان بعد إصابة رأس خطيرة ومحتاج متابعة مستمرة لضربات القلب وضغط الدم ونسبة الأكسجين. أنهي جهاز بيخدم الهدف ده؟",
            "opts": [
                "A. الـ Monitors.",
                "B. الـ Suction machine.",
                "C. الـ Arterial Blood Gases Device.",
                "D. الـ Nebulizer."
            ],
            "ans": "A",
            "why": "الـ monitors بتقوم بمراقبة الوظائف الحيوية زي ضربات القلب وضغط الدم ونسبة الأكسجين في الدم، وبتمكّن الفريق الطبي من معرفة حالة المريض في كل لحظة.",
            "others": [
                "B — الشفط لإزالة الإفرازات من مجرى التنفس.",
                "C — ده بيحلل غازات الدم في عينة، مش مراقبة مستمرة.",
                "D — البخار لإيصال دواء للرئة."
            ]
        },
        {
            "q": "إيه من دول من عيوب الوحدات ذات الغرف الفردية في الـ ICU؟",
            "opts": [
                "A. زيادة مستويات الضوضاء.",
                "B. نسبة الممرض للمريض واحد لواحد والحاجة لموظفين إضافيين، وإحساس الممرضين بالعزلة.",
                "C. عدم القدرة على عزل المرضى المعديين.",
                "D. منع الخصوصية عن العائلات."
            ],
            "ans": "B",
            "why": "جدول الكتاب بيحط في العيوب إن نسبة الممرض للمريض واحد لواحد، وإن فيه حاجة لموظفين إضافيين للتغطية وقت الوجبات، وإن الممرضين بيحسوا بالعزلة لما يفضلوا فترات طويلة مع مرضى فاقدين الوعي.",
            "others": [
                "A — تقليل الضوضاء من المميزات.",
                "C — العزل من المميزات.",
                "D — الخصوصية من المميزات."
            ]
        },
        {
            "q": "في جدول أولويات الدخول، المريض اللي عنده موت دماغي أو فشل أعضاء نهائي من غير خيار زراعة بيقع في أنهي أولوية؟",
            "opts": [
                "A. الأولوية الأولى.",
                "B. الأولوية التانية.",
                "C. الأولوية التالتة.",
                "D. الأولوية الرابعة، غير مناسب عمومًا للعناية المركزة."
            ],
            "ans": "D",
            "why": "الأولوية الرابعة في الجدول هي generally unsuitable for ICU، والحالات دي غالبًا غير قابلة للرجوع، والدخول بيبقى في حالات خاصة بقرار مدير الوحدة، وأمثلتها الموت الدماغي وفشل الأعضاء النهائي من غير خيار زراعة والسرطان المتقدم غير المستجيب.",
            "others": [
                "A — دي للحالات الحرجة وغير المستقرة مع احتمال تعافي جيد.",
                "B — دي للمرضى اللي محتاجين مراقبة مكثفة.",
                "C — دي للمرضى الحرجين مع تعاف محدود."
            ]
        }
    ]
        ,"cards": [
        {
            "q": "إيه تعريف الـ intensive care؟",
            "a": "وحدة داخل المستشفى مصممة لتقديم رعاية متقدمة للمرضى اللي بيعانوا من حالات خطيرة للغاية، ومحتاجين مراقبة دقيقة ومستدامة للأجهزة الحيوية زي القلب والرئتين والمخ."
        },
        {
            "q": "إيه تعريف الـ critical care؟",
            "a": "المكان اللي بيتلقى فيه المرضى اللي بيعانوا من حالات صحية حرجة، وحالتهم خطيرة ومهددة للحياة، ومحتاجين دعم لأجهزة الجسم الأساسية."
        },
        {
            "q": "إمتى بدأت مجالات الـ critical care تتطور واستجابة لإيه؟",
            "a": "في أواخر الـ 1960s، استجابة لتطورات في الـ medical science and technology، وتغيّرات مرتبطة في الـ community values and attitudes."
        },
        {
            "q": "أنواع وحدات العناية المركزة الخمسة؟",
            "a": "General ICU، وCardiac ICU، وSurgical ICU، وNeuro ICU، وPediatric ICU."
        },
        {
            "q": "فريق العمل في وحدة العناية المركزة؟",
            "a": "ICU Doctors، وICU Nurses، وSupport Staff اللي بيشمل respiratory therapists وdietitians."
        },
        {
            "q": "الأجهزة الأساسية في وحدة العناية المركزة؟",
            "a": "Ventilators، وMonitors، وInfusion Pumps، وSuction machine، وNebulizer، وArterial Blood Gases Device."
        },
        {
            "q": "جوانب العناية بالمريض في العناية المركزة غير الأجهزة؟",
            "a": "Physical Care، زي تحريك المريض لتجنب bed sores والتغذية الكافية، وEmotional and Family Support لأن وجود العائلة ليه تأثير إيجابي على التعافي."
        },
        {
            "q": "أولويات دخول العناية المركزة الخمسة بالترتيب؟",
            "a": "حالات مهددة للحياة فورًا، ثم الإصابات الشديدة، ثم ما بعد العمليات الجراحية الكبرى، ثم فشل الأجهزة المتعدد، ثم المرضى المعرضين لتدهور سريع."
        },
        {
            "q": "مميزات الغرف الفردية في تصميم الـ ICU؟",
            "a": "تقليل الضوضاء، وعزل المرضى المعديين أو ناقصي المناعة، ومنع رؤية المريض الآخر المصاب، وخصوصية للمرضى في المرحلة النهائية ولعائلاتهم."
        },
        {
            "q": "جدول أولويات الدخول: الأولوية الأولى والتانية والتالتة والرابعة؟",
            "a": "Priority 1: حرج وغير مستقر مع احتمال تعافي جيد. Priority 2: محتاج مراقبة مكثفة مع مرض مزمن ممكن يتدهور. Priority 3: حرج مع تعاف محدود بسبب مرض متقدم. Priority 4: غير مناسب عمومًا للعناية المركزة زي الموت الدماغي وفشل الأعضاء النهائي."
        }
    ]
      },
{
      "id": "ch2",
      "n": 2,
      "en": "Introduction to the respiratory system",
      "ar": "مقدمة في الجهاز التنفسي",
      "html": "<h4 class=\"sh\">إيه هو الجهاز التنفسي؟</h4>\n<p>الجهاز التنفسي بيتكون من مجموعة من الأعضاء، ووظيفته الرئيسية هي إدخال الأكسجين وإخراج ثاني أكسيد الكربون، وبجانب إنه بيوفر الحماية من الجزيئات الضارة والجراثيم، ويساعد على الـ <b>smelling</b> والـ <b>speaking</b>.</p>\n<h4 class=\"sh\">وظائف الجهاز التنفسي</h4>\n<ul><li>الوظيفة الأساسية هي الـ <b>gas exchange</b>، يعني تبادل الغازات، حيث بيسحب الأكسجين الضروري من الهواء ويخرجه عبر عملية الـ <b>exhalation</b>.</li><li>وبيساعد كمان في: <b>Warming and moisturizing air</b> لضمان توافقه مع حرارة ورطوبة الجسم، و<b>Protecting your airways</b> من الجزيئات اللي قد تكون مؤذية أو ضارة، و<b>allowing you to talk</b>، و<b>helping you smell</b> عن طريق نقل جزيئات الهواء العطرية للخلايا العصبية.</li></ul>\n<h4 class=\"sh\">أجزاء الجهاز التنفسي</h4>\n<p>الجهاز التنفسي بيتقسم لجزئين: <b>Upper Respiratory Tract</b> و<b>Lower Respiratory Tract</b>.</p>\n<ul><li><b>Upper Respiratory Tract</b>: بيتكون من الأنف، والـ <b>sinuses</b>، والفم، والـ <b>pharynx</b>، والـ <b>larynx</b>.</li><li><b>Lower Respiratory Tract</b>: بيشمل الـ <b>trachea</b>، والـ <b>diaphragm</b>، والـ <b>lungs</b>، والـ <b>bronchi</b>، والـ <b>bronchioles</b>، والـ <b>alveoli</b> اللي بيتم فيها تبادل الأكسجين وثاني أكسيد الكربون.</li></ul>\n<h4 class=\"sh\">الجهاز التنفسي والدورة الدموية</h4>\n<p>الجهاز التنفسي بيجيب الأكسجين للخلايا، والجهاز الدوري هو اللي بيوزع الدم الغني بالأكسجين على الخلايا عبر الـ <b>trachea</b> والـ <b>bronchial tubes</b> اللي بتتفرع للـ <b>alveoli</b>، وهناك بيتم تبادل الغازات مع الدم.</p>\n<h4 class=\"sh\">الشهيق والزفير</h4>\n<p>أثناء الـ <b>inhalation</b>، عضلة الـ <b>diaphragm</b> بتتقلص وبتتسطح، والقفص الصدري بيتحرك لأعلى ولبره، وبالتالي بيتكوّن ضغط سالب ويدخل الهواء للرئتين. وأثناء الـ <b>exhalation</b> بيحدث العكس.</p>\n<h4 class=\"sh\">إزاي الجهاز التنفسي بينضف الهواء؟</h4>\n<ul><li><b>nose hairs</b>: شعيرات الأنف بتحجز الجزيئات الكبيرة.</li><li><b>tiny hairs called cilia</b>: الشعيرات الدقيقة اللي بتحرك المخاط والجزيئات لأعلى.</li><li><b>mucus</b>: المخاط اللي بيلتقط الجزيئات والجراثيم.</li></ul>\n<h4 class=\"sh\">تشريح الرئة</h4>\n<ul><li>الرئة اليمنى فيها <b>upper lobe</b> و<b>middle lobe</b> و<b>lower lobe</b>، وبينهم <b>oblique fissure</b>.</li><li>الرئة الشمال فيها <b>upper lobe</b> و<b>lower lobe</b>، وفيها <b>cardiac notch</b>.</li><li>ومن المناطق المهمة: <b>apex</b> و<b>hilum</b>، و<b>trachea</b> اللي بتتفرع لـ <b>bronchus</b> ثم <b>bronchioles</b> وتنتهي عند <b>base of lung</b>.</li></ul>\n<h4 class=\"sh\">إزاي بيتخلص من ثاني أكسيد الكربون</h4>\n<p>ثاني أكسيد الكربون بيتجمع من الخلايا وينتقل بالدم للرئتين، وهناك بيخرج مع الزفير، وده اللي بيحافظ على توازن الغازات في الدم.</p>\n<h4 class=\"sh\">أمراض الجهاز التنفسي وأعراضه وتقييمه وعلاجه</h4>\n<ul><li>أمثلة الأمراض: <b>idiopathic pulmonary fibrosis</b>، حيث نسيج الرئة بيتليّف ومش بيشتغل صح، و<b>sarcoidosis</b>، حيث بتتكوّن تجمعات من الخلايا الالتهابية اسمها <b>granulomas</b> في الرئتين والعقد اللمفاوية.</li><li>الأعراض: <b>shortness of breath</b>، و<b>runny or stuffy nose</b>، و<b>cyanosis</b> يعني ازرقاق الجلد أو الشفايف أو الأظافر.</li><li>التقييم: <b>pulse oximetry</b> لقياس مستوى الأكسجين في الدم، و<b>pulmonary function tests</b>، و<b>chest X-rays</b>، و<b>arterial blood gas</b>.</li><li>العلاج: <b>inhaled corticosteroids or bronchodilators</b> وخصوصًا للربو، و<b>antiviral, antibiotic, or antifungal medications</b>، و<b>antihistamines</b>، و<b>leukotriene modifiers</b>، و<b>pulmonary rehabilitation</b>، و<b>surgery or lung transplant</b> في الحالات الشديدة.</li></ul>",
      "questions": [
        {
          "q": "إيه الوظيفة الأساسية للجهاز التنفسي؟",
          "opts": [
            "A. تبادل الغازات: سحب الأكسجين وإخراج ثاني أكسيد الكربون.",
            "B. إنتاج الدم.",
            "C. هضم الطعام.",
            "D. تنظيم سكر الدم."
          ],
          "ans": "A",
          "why": "الشابتر بيقول الوظيفة الأساسية هي الـ gas exchange، حيث بيسحب الأكسجين الضروري من الهواء ويخرجه عبر عملية الـ exhalation، وبجانب ده وظائف تانية زي التدفئة والترطيب والحماية والتحدث والشم.",
          "others": [
            "B — إنتاج الدم مش وظيفة الرئة.",
            "C — الهضم مش من وظايفه.",
            "D — تنظيم سكر الدم وظيفة هرمونية."
          ]
        },
        {
          "q": "أنهي مجموعة بتمثل الـ Upper Respiratory Tract؟",
          "opts": [
            "A. الأنف والـ sinuses والفم والـ pharynx والـ larynx.",
            "B. الـ trachea والـ bronchi والـ alveoli.",
            "C. الـ diaphragm والـ lungs.",
            "D. الـ alveoli والـ bronchioles."
          ],
          "ans": "A",
          "why": "الشابتر بيقول الـ Upper Respiratory Tract بيتكون من الأنف والـ sinuses والفم والـ pharynx والـ larynx، أما الـ Lower Respiratory Tract فبيشمل الـ trachea والـ diaphragm والـ lungs والـ bronchi والـ bronchioles والـ alveoli.",
          "others": [
            "B — دي أجزاء من الـ lower tract.",
            "C — دي أجزاء من الـ lower tract.",
            "D — دي أجزاء من الـ lower tract."
          ]
        },
        {
          "q": "إيه اللي بيحصل أثناء الـ inhalation؟",
          "opts": [
            "A. الـ diaphragm بيسترخي والقفص الصدري بيضيق.",
            "B. الـ diaphragm بيتقلص وبيتسطح والقفص الصدري بيتحرك لأعلى ولبره، فيتكوّن ضغط سالب ويدخل الهواء.",
            "C. الهواء بيخرج من الرئتين.",
            "D. الـ alveoli بتقفل."
          ],
          "ans": "B",
          "why": "الشابتر بيقول أثناء الـ inhalation عضلة الـ diaphragm بتتقلص وبتتسطح، والقفص الصدري بيتحرك لأعلى ولبره، وبالتالي بيتكوّن ضغط سالب ويدخل الهواء للرئتين.",
          "others": [
            "A — ده عكس الشهيق.",
            "C — ده الزفير.",
            "D — مش مذكور."
          ]
        },
        {
          "q": "إيه دور الـ cilia في تنضيف الهواء؟",
          "opts": [
            "A. بتحجز الجزيئات الكبيرة بس.",
            "B. شعيرات دقيقة بتحرك المخاط والجزيئات لأعلى.",
            "C. بتفرز الأكسجين.",
            "D. بتوسع الشعب الهوائية."
          ],
          "ans": "B",
          "why": "الشابتر بيذكر تلات آليات لتنضيف الهواء: nose hairs اللي بتحجز الجزيئات الكبيرة، وtiny hairs called cilia اللي بتحرك المخاط والجزيئات لأعلى، وmucus اللي بيلتقط الجزيئات والجراثيم.",
          "others": [
            "A — دي وظيفة nose hairs.",
            "C — مش وظيفتها.",
            "D — التوسيع مش وظيفة الـ cilia."
          ]
        },
        {
          "q": "عيان عنده ازرقاق في الشفايف والأظافر، إيه المصطلح اللي الشابتر بيستخدمه؟",
          "opts": [
            "A. cyanosis.",
            "B. sarcoidosis.",
            "C. fibrosis.",
            "D. granuloma."
          ],
          "ans": "A",
          "why": "الشابتر بيحط blue skin, lips, or nails (cyanosis) ضمن أعراض مشاكل الجهاز التنفسي.",
          "others": [
            "B — دي مرض مناعي التهابي.",
            "C — دي تليف.",
            "D — دي تجمعات خلايا التهابية."
          ]
        },
        {
          "q": "أنهي مجموعة من أدوات التقييم بيذكرها الشابتر لمشاكل الجهاز التنفسي؟",
          "opts": [
            "A. pulse oximetry وpulmonary function tests وchest X-rays وarterial blood gas.",
            "B. EEG و lumbar puncture.",
            "C. bone marrow biopsy.",
            "D. endoscopy و colonoscopy."
          ],
          "ans": "A",
          "why": "الشابتر بيقول التقييم بيستخدم pulse oximetry لقياس مستوى الأكسجين في الدم، وpulmonary function tests، وchest X-rays، وarterial blood gas.",
          "others": [
            "B — دي للجهاز العصبي.",
            "C — دي للنخاع.",
            "D — دي للجهاز الهضمي."
          ]
        }
      ],
      "cards": [
        {
          "q": "تعريف ووظيفة الجهاز التنفسي؟",
          "a": "مجموعة من الأعضاء وظيفتها إدخال الأكسجين وإخراج ثاني أكسيد الكربون، مع حماية من الجزيئات الضارة والجراثيم، والمساعدة على الشم والكلام."
        },
        {
          "q": "وظايف الجهاز التنفسي غير تبادل الغازات؟",
          "a": "Warming and moisturizing air، وProtecting your airways، وallowing you to talk، وhelping you smell."
        },
        {
          "q": "أجزاء الـ Upper Respiratory Tract؟",
          "a": "الأنف، والـ sinuses، والفم، والـ pharynx، والـ larynx."
        },
        {
          "q": "أجزاء الـ Lower Respiratory Tract؟",
          "a": "الـ trachea، والـ diaphragm، والـ lungs، والـ bronchi، والـ bronchioles، والـ alveoli اللي بيتم فيها تبادل الأكسجين وثاني أكسيد الكربون."
        },
        {
          "q": "ميكانيزم الشهيق؟",
          "a": "الـ diaphragm بيتقلص وبيتسطح، والقفص الصدري بيتحرك لأعلى ولبره، فيتكوّن ضغط سالب ويدخل الهواء للرئتين، والزفير بيحدث بالعكس."
        },
        {
          "q": "آليات تنضيف الهواء التلاتة؟",
          "a": "nose hairs بتحجز الجزيئات الكبيرة، وcilia بتحرك المخاط والجزيئات لأعلى، وmucus بيلتقط الجزيئات والجراثيم."
        },
        {
          "q": "فصوص الرئة اليمنى والشمال والعلامات التشريحية المهمة؟",
          "a": "اليمنى فيها upper وmiddle وlower lobe مع oblique fissure، والشمال فيها upper وlower lobe مع cardiac notch، ومن العلامات apex وhilum وtrachea وbronchus وbronchioles وbase of lung."
        },
        {
          "q": "أعراض مشاكل الجهاز التنفسي في الشابتر؟",
          "a": "shortness of breath، وrunny or stuffy nose، وcyanosis اللي هو ازرقاق الجلد أو الشفايف أو الأظافر."
        },
        {
          "q": "خيارات علاج مشاكل الجهاز التنفسي؟",
          "a": "inhaled corticosteroids or bronchodilators، وantiviral أو antibiotic أو antifungal medications، وantihistamines، وleukotriene modifiers، وpulmonary rehabilitation، وsurgery or lung transplant في الحالات الشديدة."
        }
      ]
    }
   ]
  },
{
    "id": "dm",
    "en": "Diabetic Maze",
    "ar": "متاهة السكري",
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
        "en": "Insulin physiology",
        "ar": "فسيولوجيا الإنسولين",
        "audio": {
         "src": "audio/dm-ch1.mp3",
         "dur": "7:32",
         "title": "Insulin physiology",
         "desc": "الشابتر كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">الـ insulin: الهرمون البنائي الأساسي (anabolic)</h4>\n<p>الـ <span class=\"tm\">insulin</span> هو الهرمون <span class=\"tm\">anabolic</span> الأساسي في الجسم، وبيتحكم في مسارات كتير:</p>\n<ul><li>بيزوّد: <span class=\"tm\">glycolysis</span>، و<span class=\"tm\">glycogen synthesis</span>، و<span class=\"tm\">protein synthesis</span>، و<span class=\"tm\">glucose uptake</span> في العضل والنسيج الدهني، و<span class=\"tm\">uptake of ions</span> وخصوصًا <span class=\"tm\">K+</span> و<b class=\"num\">PO4</b>.</li><li>وبيقلّل: <span class=\"tm\">lipolysis</span>، و<span class=\"tm\">ketogenesis</span>، و<span class=\"tm\">gluconeogenesis</span>، و<span class=\"tm\">proteolysis</span>، و<span class=\"tm\">glycogenolysis</span>.</li></ul>\n<p>والـ insulin هرمون <span class=\"tm\">peptide</span> بتنتجه الـ <span class=\"tm\">B-cells</span> في جزر البنكرياس، وهو <span class=\"tm\">polypeptide</span> من <b class=\"num\">51 amino acid</b>، مكوّن من <span class=\"tm\">A-chain</span> و<span class=\"tm\">B-chain</span> مرتبطين بـ <span class=\"tm\">disulfide bonds</span>.</p>\n<h4 class=\"sh\">الـ insulin composition والـ proinsulin</h4>\n<ul><li>الـ <span class=\"tm\">precursor</span> اسمه <span class=\"tm\">preproinsulin</span>، وبيتنتج في الـ <span class=\"tm\">rough endoplasmic reticulum</span> في خلايا بيتا البنكرياسية.</li><li>بيتقسّم بعد كده لـ <span class=\"tm\">proinsulin</span> وبيتنقل للـ <span class=\"tm\">Golgi apparatus</span>، وهناك بيتعبّى في <span class=\"tm\">secretory granules</span>.</li><li>وأثناء نضوج الحبيبات، الـ <span class=\"tm\">proinsulin</span> بيتقسّم لـ <b class=\"num\">3 peptide chains</b>: الـ <span class=\"tm\">insulin</span> (سلسلتين، A وB) والـ <span class=\"tm\">C-peptide</span>.</li></ul>\n<h4 class=\"sh\">الـ C-peptide</h4>\n<ul><li>تاريخيًا كان بيتحسب إنه من غير نشاط حيوي، لكن الدراسات بتقول إنه ممكن يحسّن تدفق الدم في الشعيرات في القدمين، ويقلل إفراز الألبومين في البول، ويحسّن وظيفة الأعصاب في مرضى <b class=\"num\">T1DM</b>.</li><li>الـ <span class=\"tm\">C-peptide</span> بيتكوّن من <b class=\"num\">31 amino acid</b>، وبيتفرز من خلايا بيتا وقت انفصال الـ insulin عن الـ proinsulin، وبيتخلص منه أساسًا عن طريق الكلى، و<span class=\"tm\">half-life</span> بتاعه أطول من الـ insulin بـ <b class=\"num\">3-4</b> أضعاف.</li><li>بيتربط بأغشية الخلايا وبيحفّز <span class=\"tm\">endothelial nitric oxide synthase (eNOS)</span> و<span class=\"tm\">Na+/K+-ATPase</span>.</li></ul>\n<p>فوائد الـ C-peptide:</p>\n<ul><li><span class=\"tm\">Kidney</span>: تأثير وقائي على وظائف الكلى.</li><li><span class=\"tm\">Nervous System</span>: تحسّن وظيفة الأعصاب الطرفية وتقليل التغيّرات التركيبية.</li><li><span class=\"tm\">Vascular Endothelium and Circulation</span>: تحسّن وظيفة البطانة الوعائية.</li><li><span class=\"tm\">Heart</span>: تحسّن تدفق الدم التاجي وقوة انقباض القلب، وتأثيرات <span class=\"tm\">anti-inflammatory</span> و<span class=\"tm\">cytoprotective</span> و<span class=\"tm\">anti-apoptotic</span>، وتحسّن الـ <span class=\"tm\">cardiac autonomic dysfunction</span>.</li></ul>\n<h4 class=\"sh\">إمتى يكون الـ insulin عالي وإمتى يكون منخفض؟</h4>\n<table><thead><tr><th>الزيادة</th><th>النقص</th></tr></thead><tbody><tr><td><span class=\"tm\">Elevated in</span></td><td><span class=\"tm\">Suppressed in</span></td></tr><tr><td><span class=\"tm\">Insulinoma</span> (ورم في البنكرياس)، و<span class=\"tm\">sulfonylurea intoxication</span>، و<span class=\"tm\">non-insulinoma pancreatogenous hypoglycemia syndrome (NIPHS)</span>، وحالات الـ <span class=\"tm\">insulin resistance</span> زي <span class=\"tm\">obesity</span> و<span class=\"tm\">Cushing</span> و<span class=\"tm\">polycystic ovary</span>، و<span class=\"tm\">chronic kidney disease</span>.</td><td><b class=\"num\">Type 1 diabetes mellitus</b>، و<span class=\"tm\">exogenous insulin injection</span>.</td></tr></tbody></table>\n<h4 class=\"sh\">تخزين الـ insulin وانتشاره</h4>\n<ul><li>الـ <span class=\"tm\">insulin monomers</span> بتتجمّع في صورة <span class=\"tm\">hexamers</span> عشان تتخزن في حالة غير نشطة لحد ما تكون جاهزة للإفراز في الدم. وبعد الإفراز، الـ <span class=\"tm\">hexamer</span> بيتفكك لـ <span class=\"tm\">monomers</span> اللي بترتبط بالـ <span class=\"tm\">insulin receptor</span>.</li><li>الـ <span class=\"tm\">zinc</span> مهم لتخزين الـ insulin: أيونين زنك بينسّقوا <b class=\"num\">6 insulin monomers</b> ويكوّنوا الـ <span class=\"tm\">hexamer</span>، وصورة الـ hexamer أكتر استقرارًا وغير نشطة.</li><li>ولما الـ <span class=\"tm\">storage vesicle</span> تتحد مع غشاء الخلية وتفرّغ محتواها في السائل بين الخلوي، الـ <span class=\"tm\">hexamer</span> بيذوب لـ <span class=\"tm\">monomers</span> وهي الصورة النشطة حيويًا.</li></ul>\n<h4 class=\"sh\">مراحل إفراز الـ insulin</h4>\n<p>عندنا نوعين من الـ <span class=\"tm\">secretory granules</span>:</p>\n<ul><li><b class=\"num\">Readily releasable granules (5%)</b>: مسؤولة عن الإفراز السريع لكميات صغيرة من الـ insulin استجابةً للوجبات.</li><li>وباقي الحبيبات مسؤولة عن الإفراز المستمر، <b class=\"num\">sustained insulin release (95%)</b>.</li></ul>\n<p>وإفراز الـ insulin بيتقسم لمرحلتين:</p>\n<ul><li><span class=\"tm\">First / bolus phase</span>: الـ insulin بيتفرز بعد <b class=\"num\">2 minutes</b> من الوجبة وبيفضل لمدة <b class=\"num\">10 minutes</b>.</li><li><span class=\"tm\">Second phase / sustained</span>: إفراز مستمر طول ما الـ glucose عالي.</li></ul>\n<p>وآلية الإفراز خطوة بخطوة:</p>\n<ul><li><b class=\"num\">Step 1: Glucose Entry</b>: الجلوكوز بيدخل خلايا بيتا عن طريق <b class=\"num\">GLUT2 transporter</b>، وهو <span class=\"tm\">insulin independent receptor</span>.</li><li><b class=\"num\">Step 2: Glucose Metabolism</b>: الجلوكوز بيمر بـ <span class=\"tm\">glycolysis</span> وبعدها <span class=\"tm\">mitochondrial metabolism</span>.</li><li><b class=\"num\">Step 3: Increase in ATP Production</b>: عمليات الأيض بتزوّد نسبة <span class=\"tm\">ATP/ADP</span> جوه الخلية.</li><li><b class=\"num\">Step 4: Closure of KATP Channels</b>: زيادة نسبة الـ ATP/ADP بتقفل قنوات البوتاسيوم الحساسة للـ ATP، <span class=\"tm\">KATP channels</span>.</li><li><b class=\"num\">Step 5: Membrane Depolarization</b>: قفل قنوات البوتاسيوم بيسبب <span class=\"tm\">depolarization</span> لغشاء خلية بيتا.</li><li><b class=\"num\">Step 6: Opening of Calcium Channels</b>: الـ depolarization بيفتح قنوات الكالسيوم المعتمدة على الجهد، <span class=\"tm\">voltage-dependent calcium channels (VDCCs)</span>.</li><li><b class=\"num\">Step 7: Calcium Influx</b>: أيونات الكالسيوم بتدخل الخلية من القنوات دي.</li><li><b class=\"num\">Step 8: Insulin Exocytosis</b>: زيادة الكالسيوم جوه الخلية بتحفّز اندماج حبيبات الـ insulin مع غشاء الخلية، وده بيؤدي لإفراز الـ insulin.</li></ul>\n<h4 class=\"sh\">آلية عمل الـ insulin</h4>\n<ul><li>الـ insulin بيرتبط بالـ <span class=\"tm\">insulin receptor (IR)</span>، وهو بروتين <span class=\"tm\">heterotetrameric</span> مكوّن من <span class=\"tm\">two extracellular alpha units</span> و<span class=\"tm\">two transmembrane beta units</span>.</li><li>الارتباط بالـ <span class=\"tm\">alpha subunit</span> بيحفّز نشاط <span class=\"tm\">tyrosine kinase</span> الموجود في الـ <span class=\"tm\">beta subunit</span>.</li><li>المستقبل المرتبط بيقدر يعمل <span class=\"tm\">phosphorylation</span> لعدد كبير من المركبات داخل الخلية زي <span class=\"tm\">insulin receptor substrates (IRS)</span>.</li><li>والبروتينات المنشّطة دي بتؤدي لتنشيط جزيئات إشارة زي <b class=\"num\">PI3 kinase</b> و<span class=\"tm\">Akt</span>.</li><li>والـ <span class=\"tm\">Akt</span> مسؤول عن تسهيل انتقال <b class=\"num\">GLUT4</b> لغشاء الخلية وزيادة نشاط <span class=\"tm\">glycogen synthase</span>.</li></ul>\n<h4 class=\"sh\">تنظيم إفراز الـ insulin</h4>\n<p>1. <span class=\"tm\">Amino Acids</span>: أحماض أمينية زي <span class=\"tm\">Arginine</span>، وهو <span class=\"tm\">cationic amino acid</span> بيسبب <span class=\"tm\">membrane depolarization</span>، و<span class=\"tm\">Alanine</span> و<span class=\"tm\">Leucine</span> و<span class=\"tm\">Glutamine</span> عن طريق دورة الـ <span class=\"tm\">Krebs cycle</span> لتوليد الـ ATP، كلهم بيزوّدوا إفراز الـ insulin.</p>\n<p>2. <span class=\"tm\">GIT Hormones (Incretins)</span>: الـ <b class=\"num\">GLP-1</b> والـ <span class=\"tm\">GIP</span> هرمونات incretin بتتفرز من الجهاز الهضمي بعد الأكل، وبيحسّنوا إفراز الـ insulin المعتمد على الجلوكوز من خلايا بيتا. والـ <b class=\"num\">GLP-1</b> كمان بيثبّط إفراز الـ <span class=\"tm\">glucagon</span>، وبيبطّئ تفريغ المعدة، وبيزود الإحساس بالشبع. والاتنين بيتعطّلوا بسرعة بواسطة إنزيم <b class=\"num\">dipeptidyl peptidase-4 (DPP-4)</b>.</p>\n<p>3. <span class=\"tm\">Blood glucose</span>: الجلوكوز هو المحفّز الأساسي لإفراز الـ insulin، وزيادة سكر الدم بتزود إفرازه.</p>\n<h4 class=\"sh\">ناقلات الجلوكوز (Glucose transporters)</h4>\n<p>فيه <b class=\"num\">13</b> نوع منهم، لكن عندنا فهم كويس لـ <b class=\"num\">4</b> أنواع:</p>\n<ul><li><b class=\"num\">GLUT 1, 2, 3</b> غير معتمدين على الـ insulin، يعني مش محتاجين insulin للتنشيط، على عكس <b class=\"num\">GLUT 4</b> اللي معتمد على الـ insulin.</li><li><b class=\"num\">GLUT 1</b>: موجود خصوصًا في <span class=\"tm\">RBCs</span> و<span class=\"tm\">Blood Brain Barrier</span>. و<b class=\"num\">GLUT 3</b>: في <span class=\"tm\">Brain</span> و<span class=\"tm\">placenta</span>. والاتنين ليهم انجذاب قوي للجلوكوز عشان يضمنوا إن الأعضاء دي عندها جلوكوز كافي لوظيفتها.</li><li><b class=\"num\">GLUT 2</b>: في <span class=\"tm\">liver</span> و<span class=\"tm\">kidney</span> و<span class=\"tm\">gut</span> و<span class=\"tm\">pancreatic B cells</span>، وبيتنقل الجلوكوز بس لما سكر الدم يكون عالي، وهو <span class=\"tm\">bidirectional transporter</span> يعني بيقدر ياخد الجلوكوز ويطلقه عن طريق <span class=\"tm\">gluconeogenesis</span> و<span class=\"tm\">glycogenolysis</span> في نسيج الكبد.</li><li><b class=\"num\">GLUT 4</b>: <span class=\"tm\">insulin dependent transporter</span>، موجود في <span class=\"tm\">skeletal muscle</span> و<span class=\"tm\">adipose tissue</span>، وموجود جوه الخلية وبيتحرك ناحية غشاء الخلية لما الـ insulin يرتبط بمستقبله.</li></ul>",
        "questions": [
        {
            "q": "إيه اللي بيحصل للـ insulin hexamer بعد الإفراز؟",
            "opts": [
                "A. بيفضل hexamer ويرتبط بالمستقبل كده.",
                "B. بيتفكك لـ monomers وهي الصورة النشطة حيويًا اللي بترتبط بالمستقبل.",
                "C. بيتحول لـ proinsulin.",
                "D. بيتكسر في الكبد على طول."
            ],
            "ans": "B",
            "why": "الكتاب بيقول إن الـ monomers بتتجمّع في صورة hexamers للتخزين في حالة غير نشطة، وبعد الإفراز الـ hexamer بيتفكك لـ monomers اللي بترتبط بالـ insulin receptor، والـ hexamer نفسه أكتر استقرارًا وغير نشط.",
            "others": [
                "A — الـ hexamer صورة تخزين غير نشطة.",
                "C — الـ proinsulin هو precursor قبل التقسيم، مش ناتج بعد الإفراز.",
                "D — مش مذكور في الكتاب."
            ]
        },
        {
            "q": "أنهي transporter في خلايا بيتا البنكرياسية هو المسؤول عن دخول الجلوكوز كأول خطوة في إفراز الـ insulin؟",
            "opts": [
                "A. GLUT4.",
                "B. GLUT2.",
                "C. GLUT1.",
                "D. GLUT3."
            ],
            "ans": "B",
            "why": "الخطوة الأولى في آلية الإفراز هي دخول الجلوكوز لخلايا بيتا عن طريق GLUT2، وهو insulin independent receptor، وبعدها glycolysis وأيض الميتوكوندريا وزيادة ATP/ADP وقفل KATP ثم depolarization.",
            "others": [
                "A — GLUT4 معتمد على الـ insulin وموجود في العضل والنسيج الدهني.",
                "C — GLUT1 في كريات الدم الحمراء وحاجز الدم المخي.",
                "D — GLUT3 في المخ والمشيمة."
            ]
        },
        {
            "q": "مريض عنده زيادة في الـ insulin، وأنهي حالة من دول بتزوّد الـ insulin فعلًا؟",
            "opts": [
                "A. Type 1 diabetes mellitus.",
                "B. Insulinoma.",
                "C. exogenous insulin injection.",
                "D. مفيش حاجة منهم."
            ],
            "ans": "B",
            "why": "جدول الكتاب بيحط الـ insulinoma (ورم في البنكرياس) في خانة Elevated in، مع sulfonylurea intoxication وNIPHS وحالات insulin resistance زي obesity وCushing وPCOS وchronic kidney disease.",
            "others": [
                "A — دي في خانة Suppressed in.",
                "C — دي كمان في خانة Suppressed in.",
                "D — فيه إجابة صحيحة."
            ]
        },
        {
            "q": "إيه الفرق الأساسي بين GLUT4 وباقي الناقلات المذكورة؟",
            "opts": [
                "A. GLUT4 insulin dependent وموجود في العضل الهيكلي والنسيج الدهني، وبيتحرك لغشاء الخلية لما الـ insulin يرتبط بمستقبله.",
                "B. GLUT4 موجود في كريات الدم الحمراء.",
                "C. GLUT4 مش بيتأثر بالـ insulin خالص.",
                "D. GLUT4 موجود في المشيمة."
            ],
            "ans": "A",
            "why": "الكتاب بيقول إن GLUT 1 و2 و3 غير معتمدين على الـ insulin، أما GLUT4 فهو insulin dependent، موجود في skeletal muscle وadipose tissue، وموجود جوه الخلية وبيتحرك ناحية الغشاء لما الـ insulin يرتبط بمستقبله.",
            "others": [
                "B — دي GLUT1.",
                "C — العكس، هو المعتمد على الـ insulin.",
                "D — دي GLUT3."
            ]
        },
        {
            "q": "الـ C-peptide بيتكون من كام حمض أميني، وبيتخلص منه الجسم أساسًا عن طريق إيه؟",
            "opts": [
                "A. 31 حمض أميني، وعن طريق الكلى.",
                "B. 51 حمض أميني، وعن طريق الكبد.",
                "C. 31 حمض أميني، وعن طريق الرئة.",
                "D. 21 حمض أميني، وعن طريق الكلى."
            ],
            "ans": "A",
            "why": "الكتاب بيقول إن الـ C-peptide بيتكون من 31 amino acid، وبيتفرز من خلايا بيتا وقت انفصال الـ insulin عن الـ proinsulin، وبيتخلص منه أساسًا عن طريق الكلى، ونصف عمره أطول من الـ insulin بـ 3-4 أضعاف.",
            "others": [
                "B — الـ 51 حمض أميني هي عدد أحماض الـ insulin نفسه.",
                "C — مش الرئة.",
                "D — العدد غلط."
            ]
        },
        {
            "q": "إيه دور الزنك في تخزين الـ insulin؟",
            "opts": [
                "A. بيحوّل الـ insulin لـ proinsulin.",
                "B. أيونين زنك بينسّقوا 6 insulin monomers ويكوّنوا الـ hexamer الأكتر استقرارًا وغير النشط.",
                "C. بيزيد نشاط الـ insulin داخل الحبيبة.",
                "D. بيمنع ارتباط الـ insulin بمستقبله."
            ],
            "ans": "B",
            "why": "الكتاب بيقول إن الزنك مهم لتخزين الـ insulin، لأن أيونين زنك بينسّقوا 6 monomers ويكوّنوا الـ hexamer، وصورة الـ hexamer أكتر استقرارًا وغير نشطة، وبعد الإفراز بيتفكك لـ monomers نشطة.",
            "others": [
                "A — الـ proinsulin precursor قبل التقسيم.",
                "C — الـ hexamer غير نشط.",
                "D — الارتباط بالمستقبل بيحصل بالـ monomers بعد الإفراز."
            ]
        },
        {
            "q": "أنهي ناقل جلوكوز بيقدر ياخد الجلوكوز ويطلقه في نسيج الكبد؟",
            "opts": [
                "A. GLUT1.",
                "B. GLUT2.",
                "C. GLUT3.",
                "D. GLUT4."
            ],
            "ans": "B",
            "why": "الـ GLUT2 موجود في الكبد والكلى والأمعاء وخلايا بيتا، وبيتنقل الجلوكوز بس لما سكر الدم عالي، وهو bidirectional transporter يعني بيقدر ياخد الجلوكوز ويطلقه عن طريق gluconeogenesis وglycogenolysis في الكبد.",
            "others": [
                "A — في كريات الدم الحمراء وحاجز الدم المخي.",
                "C — في المخ والمشيمة.",
                "D — معتمد على الـ insulin في العضل والنسيج الدهني."
            ]
        },
        {
            "q": "إيه تأثيرات الـ GLP-1 غير تحسين إفراز الـ insulin؟",
            "opts": [
                "A. بيزود إفراز الـ glucagon.",
                "B. بيثبّط الـ glucagon، وبيبطّئ تفريغ المعدة، وبيزود الشبع، وبيتكسر بـ DPP-4.",
                "C. بيقلل الشبع.",
                "D. مفيش تأثيرات تانية."
            ],
            "ans": "B",
            "why": "الكتاب بيقول إن الـ GLP-1 بيثبّط إفراز الـ glucagon، وبيبطّئ تفريغ المعدة، وبيزود الإحساس بالشبع، وإن الـ GLP-1 والـ GIP بيتعطّلوا بسرعة بواسطة إنزيم DPP-4.",
            "others": [
                "A — بيثبّط مش بيزود.",
                "C — بيزود الشبع.",
                "D — فيه تأثيرات مذكورة."
            ]
        }
    ]
        ,"cards": [
        {
            "q": "إيه اللي بيزوده الـ insulin وإيه اللي بيقلله؟",
            "a": "بيزود glycolysis وglycogen synthesis وprotein synthesis وglucose uptake في العضل والنسيج الدهني وuptake of ions وخصوصًا K+ وPO4، وبيقلل lipolysis وketogenesis وgluconeogenesis وproteolysis وglycogenolysis."
        },
        {
            "q": "تركيب الـ insulin؟",
            "a": "هرمون peptide من 51 amino acid، مكوّن من A-chain وB-chain مرتبطين بـ disulfide bonds، وبتنتجه B-cells في جزر البنكرياس."
        },
        {
            "q": "مراحل تصنيع الـ insulin؟",
            "a": "preproinsulin في الـ rough endoplasmic reticulum، بيتقسّم لـ proinsulin وينتقل للـ Golgi ويتعبّى في secretory granules، وأثناء النضوج بيتقسّم لـ 3 chains: insulin (A وB) وC-peptide."
        },
        {
            "q": "الـ C-peptide: عدده وإخراجه ونصف عمره ووظائفه؟",
            "a": "31 amino acid، بيتخلص منه عن طريق الكلى، half-life أطول من الـ insulin بـ 3-4 أضعاف، وبيحفّز eNOS وNa+/K+-ATPase، وليه فوائد على الكلى والأعصاب والبطانة الوعائية والقلب."
        },
        {
            "q": "إمتى يكون الـ insulin عالي وإمتى منخفض؟",
            "a": "عالي في insulinoma وsulfonylurea intoxication وNIPHS وحالات insulin resistance (obesity وCushing وPCOS) وchronic kidney disease، ومنخفض في type 1 diabetes mellitus وexogenous insulin injection."
        },
        {
            "q": "تخزين الـ insulin والزنك؟",
            "a": "الـ monomers بتتجمّع في hexamers للتخزين غير النشط، وأيونين زنك بينسّقوا 6 monomers، وبعد الإفراز الـ hexamer بيذوب لـ monomers نشطة بترتبط بالمستقبل."
        },
        {
            "q": "الحبيبات الإفرازية ومراحل الإفراز؟",
            "a": "readily releasable granules 5% للإفراز السريع مع الوجبات، وباقي 95% للإفراز المستمر. المرحلة الأولى bolus بعد دقيقتين من الوجبة وتستمر 10 دقائق، والتانية مستمرة طول ما الجلوكوز عالي."
        },
        {
            "q": "خطوات إفراز الـ insulin الثمانية؟",
            "a": "دخول الجلوكوز عن طريق GLUT2، ثم glycolysis وأيض ميتوكوندري، ثم زيادة ATP/ADP، ثم قفل KATP channels، ثم depolarization، ثم فتح VDCCs، ثم دخول الكالسيوم، ثم exocytosis للحبيبات."
        },
        {
            "q": "آلية عمل الـ insulin من المستقبل للخلية؟",
            "a": "بيرتبط بمستقبل heterotetrameric (وحدتين alpha خارجيتين ووحدتين beta عبر الغشاء)، بيحفّز tyrosine kinase، بيعمل phosphorylation لـ IRS، بينشّط PI3 kinase وAkt، والـ Akt بيسهّل انتقال GLUT4 للغشاء وبيزود نشاط glycogen synthase."
        },
        {
            "q": "ناقلات الجلوكوز الأربعة وأماكنها؟",
            "a": "GLUT1 في RBCs وBlood Brain Barrier، GLUT3 في المخ والمشيمة، GLUT2 في الكبد والكلى والأمعاء وخلايا بيتا وهو bidirectional، وGLUT4 المعتمد على الـ insulin في العضل الهيكلي والنسيج الدهني."
        },
        {
            "q": "تنظيم إفراز الـ insulin؟",
            "a": "الأحماض الأمينية زي arginine وalanine وleucine وglutamine، وهرمونات الإنكريتين GLP-1 وGIP اللي بيتكسرا بـ DPP-4، وسكر الدم اللي هو المحفّز الأساسي."
        }
    ]
      }
    ]
  }
   ]
};
