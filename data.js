/* ICU data — Paul Marino: the lecture library index. Learning lists the twelve
   modules and their lectures; nothing is playable until a module is voiced. */
window.APP_DATA = {
 "app": {
  "id": "icu",
  "name": "ICU",
  "subtitle": "مراجعة الفصول",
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
     "html": "<h4 class=\"sh\">إيه هو الـ critical care؟</h4>\n<p>الـ <span class=\"tm\">critical care medicine</span> هي تشخيص وإدارة الـ <span class=\"tm\">vital organ failure</span> والحالات اللي بتهدد الحياة، واللي محتاجة دعم للـ <span class=\"tm\">acute physiological derangements</span>، ومراقبة مستمرة، ومستوى عالي من الـ <span class=\"tm\">nursing care</span>.</p>\n<h4 class=\"sh\">الأهداف الأساسية للـ critical care</h4>\n<ul>\n<li><span class=\"tm\">Early recognition</span>: كثير من مضاعفات الـ <span class=\"tm\">ICU</span> بتتجنب بالتعرف المبكر والعلاج الشديد والـ <span class=\"tm\">prophylaxis</span>.</li>\n<li><span class=\"tm\">Physiological support</span>: دعم الأعضاء اللي واقفة (<span class=\"tm\">ventilation</span>، <span class=\"tm\">vasopressors</span>، <span class=\"tm\">dialysis</span>).</li>\n<li><span class=\"tm\">Monitoring</span>: متابعة مستمرة، بالـ <span class=\"tm\">clinical judgment</span> وبالأدوات المتقدمة مع بعض.</li>\n<li><span class=\"tm\">Multidisciplinary care</span>: تعاون بين الـ <span class=\"tm\">intensivists</span> والـ <span class=\"tm\">nurses</span> والـ <span class=\"tm\">respiratory therapists</span> والـ <span class=\"tm\">pharmacists</span> والأخصائيين.</li>\n</ul>\n<p>وفي نفس البند: إدارة العيان الحرج فيها شقين. إدارة الـ <span class=\"tm\">primary pathology</span> (زي <span class=\"tm\">cardiac</span> أو <span class=\"tm\">surgical pathology</span>) ودي دور الطبيب الأساسي، وإدارة الـ <span class=\"tm\">vital organ failure</span> (زي <span class=\"tm\">respiratory</span> / <span class=\"tm\">CVS failure</span>) ودي دور الـ <span class=\"tm\">intensivist</span>.</p>\n<h4 class=\"sh\">إمتى العيان يدخل الـ ICU</h4>\n<ul>\n<li><span class=\"tm\">Respiratory failure</span>: فشل في الـ <span class=\"tm\">gas oxygenation</span>، أو <span class=\"tm\">respiratory acidosis</span>، أو زيادة الـ <span class=\"tm\">work of breathing</span>، أو <span class=\"tm\">airway</span> مش مضمون.</li>\n<li><span class=\"tm\">Hemodynamic instability</span>: <span class=\"tm\">circulatory shock</span>، أو اضطراب نظم متقدم، أو حالات قلبية نشطة زي <span class=\"tm\">coronary syndromes</span> والـ <span class=\"tm\">infective endocarditis</span>.</li>\n<li><span class=\"tm\">Severe ongoing sepsis</span>، خصوصاً لو الـ <span class=\"tm\">septic focus</span> مش متحدد (المصدر مش معروف) أو لسه ما اتشالش (<span class=\"tm\">surgical pathology</span> معقدة).</li>\n<li><span class=\"tm\">Acute neurological emergencies</span>: <span class=\"tm\">coma</span>، <span class=\"tm\">stroke</span>، <span class=\"tm\">convulsions</span>، خصوصاً لو الـ <span class=\"tm\">upper airway</span> مش مضمون (معرض للانسداد أو الـ <span class=\"tm\">aspiration</span>) أو في تدخل كبير جاي (<span class=\"tm\">cath lab</span> أو جراحة).</li>\n<li><span class=\"tm\">Postoperative monitoring</span> بعد عمليات مختارة: مفيش تعريف واحد موحد لدخول الـ <span class=\"tm\">ICU</span> بعد الجراحات، والموضوع بيعتمد على الـ <span class=\"tm\">local protocols</span>، ومستوى الرعاية في الأقسام العادية، والـ <span class=\"tm\">surgical</span> والـ <span class=\"tm\">anesthetic course</span>، وتوفر أسرّة الـ <span class=\"tm\">ICU</span>. بس في عمليات بتدخل بشكل روتيني: <span class=\"tm\">cardiac</span> / <span class=\"tm\">major thoracic surgeries</span>، <span class=\"tm\">aortic</span> / <span class=\"tm\">carotid surgeries</span>، <span class=\"tm\">major head and neck surgeries</span>، <span class=\"tm\">oesophageal</span> / <span class=\"tm\">pancreatic resection</span>، والـ <span class=\"tm\">transplantation</span>.</li>\n<li><span class=\"tm\">Postoperative monitoring</span> للمرضى عالي المخاطر: اللي عندهم خطر <span class=\"tm\">organ failure</span> أثناء أو بعد العملية (<span class=\"tm\">poor systolic function</span>، <span class=\"tm\">uncontrolled arrhythmias</span>، <span class=\"tm\">severe valvular lesions</span>، <span class=\"tm\">critical cardiac ischemia</span>، <span class=\"tm\">baseline hypoxemia</span>)، واللي محتاجين مراقبة قريبة (خطر كبير لـ <span class=\"tm\">major cardiac events</span>).</li>\n</ul>\n<h4 class=\"sh\">يوم العمل في الـ ICU</h4>\n<ol>\n<li><span class=\"tm\">Morning handover</span> من فريق الليل.</li>\n<li>تحديد مهام اليوم والمشاكل اللي محتاجة انتباه في الـ <span class=\"tm\">round</span>.</li>\n<li><span class=\"tm\">Multidisciplinary rounds</span>: مراجعة الـ <span class=\"tm\">vitals</span> والـ <span class=\"tm\">labs</span> والـ <span class=\"tm\">imaging</span>، وحل أي <span class=\"tm\">organ failure</span> غير متشخص (الوصول للسبب ووضع خطة)، وتعديل خطة العلاج (<span class=\"tm\">ventilation</span>، <span class=\"tm\">fluids</span>، <span class=\"tm\">nutrition</span>، <span class=\"tm\">drugs</span>)، و <span class=\"tm\">de-escalation</span> لأي دعم أو تدخل مش محتاجه، وأخيراً إيه اللي محتاج عشان العيان يخرج من الـ <span class=\"tm\">ICU</span>.</li>\n<li><span class=\"tm\">Reassessments</span> على فترات منتظمة، خصوصاً بعد نتائج تحاليل جديدة.</li>\n<li><span class=\"tm\">Evening handoff</span> وتخطيط، ومراجعة الـ <span class=\"tm\">ins and outs</span> وتعديل السوائل على أساسها.</li>\n</ol>\n<h4 class=\"sh\">Pearls للـ ICU physicians</h4>\n<ul>\n<li>ماتجريش ورا كل رقم: عالج العيان مش الأرقام.</li>\n<li>ماتسيبش أي <span class=\"tm\">organ failure</span> من غير تشخيص.</li>\n<li>حاول تربط كل أو أغلب مشاكل العيان بـ <span class=\"tm\">primary pathology</span> واحدة، لأن في الغالب سبب واحد لمعظم المشاكل.</li>\n</ul>",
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
            "why": "الفصل بيقسم الإدارة لشقين: الـ primary pathology دور الطبيب الأساسي، والـ vital organ failure دور الـ intensivist. الشقين شغلانة واحدة، بس مش دور واحد.",
            "others": [
                "A — التحكم الجراحي هو نفسه الـ primary pathology، وده شغل الجراح.",
                "C — المضاد الحيوي جزء من خطة الفريق، والـ multidisciplinary care مش إن واحد يقرر لوحده.",
                "D — الـ intensivist مش بياخد دور حد، بيشتغل جنب الفريق في شقه هو."
            ]
        },
        {
            "q": "أنهي عيان من دول بيستوفي بشكل واضح indication لدخول الـ ICU زي ما الفصل بيقول؟",
            "opts": [
                "A. عيان عنده 30 سنة، gastroenteritis، بيشرب سوائل بالفم، والـ vitals طبيعية.",
                "B. عيان عنده 58 سنة، pneumonia، الـ SpO2 ⁦88%⁩ على 15 L non-rebreather، والـ RR 34، والـ ABG: pH 7.28 و PaCO2 58.",
                "C. عيان عنده 45 سنة، جاله epistaxis مرة واحدة ووقفت، والـ Hb 13.",
                "D. عيان عنده 70 سنة، chronic stable angina، دخل العيادة ماشي على رجليه."
            ],
            "ans": "B",
            "why": "فيه تلات حاجات من الفصل مع بعض: فشل في الـ gas oxygenation، وrespiratory acidosis، وزيادة الـ work of breathing. دول أهم indication في الفصل.",
            "others": [
                "A — gastroenteritis بيتعالج بالفم والـ vitals مستقرة، مفيش فشل عضو.",
                "C — نزيف وقف والهيموجلوبين طبيعي، مفيش hemodynamic instability ولا فشل تنفسي.",
                "D — angina مستقرة مش حالة قلبية نشطة، والفصل بيقول coronary syndromes النشطة مش المرض المزمن المستقر."
            ]
        },
        {
            "q": "أنهي عملية من دول عادةً بتحتاج دخول الـ ICU بشكل روتيني، زي ما الفصل بيقول؟",
            "opts": [
                "A. Elective inguinal hernia repair.",
                "B. Oesophageal resection.",
                "C. Knee arthroscopy.",
                "D. Cataract surgery."
            ],
            "ans": "B",
            "why": "الفصل بيحط oesophageal و pancreatic resection في قائمة العمليات اللي بتدخل الـ ICU روتينياً، مع cardiac و major thoracic، وaortic و carotid، وmajor head and neck، والـ transplantation.",
            "others": [
                "A — hernia repair بسيطة ومفيش داعي لرعاية مركزة.",
                "C — arthroscopy عملية يوم واحد، مفيش فشل عضو متوقع.",
                "D — cataract surgery تحت تخدير موضعي ومش محتاجة رعاية مركزة. وخد بالك إن الفصل بيقول إن القاعدة نفسها مش مطلقة: مفيش تعريف موحد لدخول الـ ICU بعد الجراحات، والقرار بيعتمد على الـ protocols ومستوى الرعاية في الأقسام والـ surgical والـ anesthetic course وتوفر الأسرّة."
            ]
        },
        {
            "q": "في الـ multidisciplinary round على عيان عنده organ failure لسه مش متشخص، أنهي تصرف أقرب لطريقة الفصل؟",
            "opts": [
                "A. تكرر التحاليل كل ساعتين لحد ما كل رقم غير طبيعي يرجع طبيعي.",
                "B. تدور على primary pathology واحدة تربط أغلب المشاكل، وتحط خطة لإدارتها، وتظبط الدعم، وتشيل الدعم اللي مش محتاجه، وتسأل إيه الناقص عشان العيان يخرج من الـ ICU.",
                "C. تأجل أي تعديل في الخطة لحد الـ evening handoff.",
                "D. تسيب الـ organ failure غير المتشخص للفريق اللي بعده."
            ],
            "ans": "B",
            "why": "دي خطوات الـ round في الفصل: مراجعة، حل الـ undifferentiated organ failure، تعديل الخطة، de-escalation، وسؤال الخروج من الـ ICU.",
            "others": [
                "A — ده بالظبط اللي الفصل بينهى عنه: ماتجريش ورا كل رقم، عالج العيان مش الأرقام.",
                "C — التأجيل بيضيع الوقت، والـ reassessment على فترات منتظمة جزء من الشغل.",
                "D — ماتسيبش أي organ failure من غير تشخيص، ودي من التلات pearls."
            ]
        },
        {
            "q": "في إدارة العيان الحرج، إيه الفرق بين دور الطبيب الأساسي ودور الـ intensivist زي ما الفصل بيقول؟",
            "opts": [
                "A. الطبيب الأساسي بيدير الـ vital organ failure والـ intensivist بيدير الـ primary pathology.",
                "B. الطبيب الأساسي بيدير الـ primary pathology زي الـ cardiac أو الـ surgical pathology، والـ intensivist بيدير الـ vital organ failure زي الـ respiratory والـ CVS failure.",
                "C. الاتنين بيعملوا نفس الحاجة بالظبط.",
                "D. الـ intensivist بيعمل التشخيص بس."
            ],
            "ans": "B",
            "why": "الفصل بيقول إن إدارة العيان الحرج فيها شقين: إدارة الـ primary pathology زي الـ cardiac أو الـ surgical pathology ودي دور الطبيب الأساسي، وإدارة الـ vital organ failure زي الـ respiratory والـ CVS failure ودي دور الـ intensivist.",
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
            "q": "عيان داخل بعد جراحة كبرى، وأنهي مجموعة من العمليات الفصل بيقول إنها بتدخل الـ ICU بشكل روتيني؟",
            "opts": [
                "A. جراحات الجلد البسيطة.",
                "B. cardiac وmajor thoracic surgeries وaortic وcarotid surgeries وmajor head and neck، وoesophageal وpancreatic resection، والـ transplantation.",
                "C. استئصال الزايدة بالمنظار في عيان شاب سليم.",
                "D. جراحات العيون البسيطة."
            ],
            "ans": "B",
            "why": "الفصل بيقول إن في عمليات بتدخل الـ ICU بشكل روتيني: cardiac وmajor thoracic surgeries، وaortic وcarotid surgeries، وmajor head and neck surgeries، وoesophageal وpancreatic resection، والـ transplantation.",
            "others": [
                "A — مش من القائمة.",
                "C — مش روتيني.",
                "D — مش من القائمة."
            ]
        },
        {
            "q": "إيه من دول من الـ pearls اللي الفصل بيوصي بيها أطباء العناية؟",
            "opts": [
                "A. عالج الأرقام حتى لو العيان مش متأثر.",
                "B. عالج العيان مش الأرقام، وما تسيبش organ failure من غير تشخيص، وحاول تربط أغلب المشاكل بـ primary pathology واحدة.",
                "C. سيب أي organ failure لحد ما يتشخص لوحده.",
                "D. اتعامل مع كل مشكلة كأنها مرض مستقل."
            ],
            "ans": "B",
            "why": "الـ pearls التلاتة في الفصل: ما تجريش ورا كل رقم وعالج العيان مش الأرقام، وما تسيبش أي organ failure من غير تشخيص، وحاول تربط كل أو أغلب مشاكل العيان بـ primary pathology واحدة لأن في الغالب سبب واحد لمعظم المشاكل.",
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
            "q": "دواعي دخول الـ ICU الخمسة في الفصل؟",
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
      "desc": "الفصل كامل بالصوت"
     }
    },
    {
     "id": "ch2",
     "n": 2,
     "en": "Airway Management",
     "ar": "إدارة المسالك الهوائية",
     "html": "<h4 class=\"sh\">إيه هو الـ airway management وليه هو أساس الشغل</h4>\n<p>الـ <span class=\"tm\">airway management</span> عمود أساسي في الـ <span class=\"tm\">critical care</span>. قلة الخبرة فيه بتعمل <span class=\"tm\">critical events</span> وقت الشغل نفسه: <span class=\"tm\">severe hypoxemia</span> أو <span class=\"tm\">hypotension</span> لحد <span class=\"tm\">cardiac arrest</span>. عشان كده التعرف المبكر على الـ <span class=\"tm\">deteriorating airway</span> والتدخل السريع والمناسب هو اللي بيقلل الـ <span class=\"tm\">morbidity</span> والـ <span class=\"tm\">mortality</span>.</p>\n<h4 class=\"sh\">طرق إدارة الـ airway</h4>\n<p><span class=\"tm\">Basic airway maneuvers and devices</span>: بتستخدم لما المشكلة تكون <span class=\"tm\">upper airway obstruction</span> بس، وهي <span class=\"tm\">head tilt–chin lift</span> أو <span class=\"tm\">jaw thrust</span>، و <span class=\"tm\">nasopharyngeal</span> أو <span class=\"tm\">oropharyngeal airway</span>.</p>\n<p><span class=\"tm\">Advanced airway devices</span>: بتستخدم لأغراض أقدم، زي توفير <span class=\"tm\">positive pressure ventilation</span> ومنع <span class=\"tm\">aspiration</span> لمحتوى المعدة، وهي:</p>\n<ul>\n<li><span class=\"tm\">Supraglottic devices</span>: ودي مش بتحمي من الـ <span class=\"tm\">aspiration</span>.</li>\n<li><span class=\"tm\">Tracheal intubation</span>.</li>\n<li><span class=\"tm\">Surgical airway</span> زي الـ <span class=\"tm\">tracheostomy</span>.</li>\n</ul>\n<h4 class=\"sh\">دواعي الـ tracheal intubation</h4>\n<ol>\n<li><span class=\"tm\">Respiratory failure</span>:<br>— <b class=\"num\">Hypoxemic failure (Type 1)</b>: <span class=\"tm\">refractory hypoxia</span> رغم الوسايل غير التداخلية، يعني <b class=\"num\">PaO2</b> أقل من 60 أو <b class=\"num\">SpO2</b> ثابتة تحت ⁦90%⁩ على <b class=\"num\">high FiO2</b>.<br>— <b class=\"num\">Hypercapnic failure (Type 2)</b>: <span class=\"tm\">respiratory acidosis</span> بـ <span class=\"tm\">pH</span> أقل من 7.25 مع <b class=\"num\">elevated PaCO2</b>.<br>— <span class=\"tm\">Excessive work of breathing</span>: ودي بتعتبر <span class=\"tm\">impending respiratory failure</span>، وعلاماتها <span class=\"tm\">signs of impending exhaustion</span>: استخدام <span class=\"tm\">accessory respiratory muscles</span>، و <span class=\"tm\">paradoxical breathing</span>، و <span class=\"tm\">respiratory rate</span> أكتر من 35 في الدقيقة، و <span class=\"tm\">diaphoresis</span>، و <span class=\"tm\">altered mentation</span>.</li>\n<li><span class=\"tm\">Inability to maintain airway patency</span>: <span class=\"tm\">progressive upper airway obstruction</span> زي <span class=\"tm\">edema</span> أو <span class=\"tm\">tumor</span> أو <span class=\"tm\">epiglottitis</span> أو <span class=\"tm\">trauma</span>، أو <span class=\"tm\">reduced consciousness</span> بـ <span class=\"tm\">GCS</span> أقل من 8، وده بيعرّض العيان لخطر <span class=\"tm\">soft tissue collapse</span>.</li>\n<li><span class=\"tm\">Inability to protect the airway</span>: <span class=\"tm\">decreased level of consciousness</span>، أو فقدان <span class=\"tm\">airway protective reflexes</span> زي <span class=\"tm\">gag</span> / <span class=\"tm\">cough reflex</span> في <span class=\"tm\">bulbar palsy</span>، أو <span class=\"tm\">severe facial trauma</span> أو <span class=\"tm\">burns</span>، أو <span class=\"tm\">airway obstruction</span> من <span class=\"tm\">tumor</span> أو <span class=\"tm\">swelling</span>، أو خطر <span class=\"tm\">aspiration</span> زي <span class=\"tm\">massive vomiting</span> أو <span class=\"tm\">GI bleeding</span>.</li>\n<li><span class=\"tm\">Advanced and worsening hemodynamic instability</span>: وده بند <span class=\"tm\">highly subjective</span> بيتقيّم لكل عيان لوحده. الـ <span class=\"tm\">high dose of vasopressors</span>، يعني <span class=\"tm\">norepinephrine</span> أكتر من 0.2 mcg/kg/min، عادةً بيحتاج <span class=\"tm\">mechanical ventilatory support</span>، خصوصاً لو الـ <span class=\"tm\">primary pathology</span> مش متحكم فيها. بس في حالات قليلة ممكن نسيب العيان من غير تنبيب بشرط إن جرعة الـ <span class=\"tm\">vasopressor</span> مش بتزيد، وإن الـ <span class=\"tm\">attending expert</span> شايف إن الـ <span class=\"tm\">positive pressure ventilation</span> والـ <span class=\"tm\">sedation</span> هيعملوا <span class=\"tm\">cardiovascular instability</span> أشد.</li>\n</ol>\n<h4 class=\"sh\">ليه التنبيب في الـ ICU أصعب من الأوضة</h4>\n<p>الـ <span class=\"tm\">intubation</span> في الـ ICU أخطر وأصعب من الأوضة لأربع أسباب:</p>\n<ul>\n<li>العيان عادةً <span class=\"tm\">not paralyzed</span>.</li>\n<li><span class=\"tm\">Full stomach</span>: احتمال <span class=\"tm\">aspiration</span> أكبر، وصعب نـ<span class=\"tm\">ventilate</span> بالـ <span class=\"tm\">facemask</span> لو التنبيب فشل.</li>\n<li><span class=\"tm\">Airway edema</span>.</li>\n<li><span class=\"tm\">Not properly preoxygenated</span>، وساعات التنبيب بيحصل في وجود <span class=\"tm\">severe hypoxia</span>، وده بيخلي العيان مش قادر يستحمل محاولات طويلة.</li>\n</ul>\n<h4 class=\"sh\">تقييم الـ airway قبل التنبيب</h4>\n<p>الـ <span class=\"tm\">anatomical airway assessment</span> طريقة منظمة للتنبؤ بالـ <span class=\"tm\">difficult airway</span> وتوجيه القرار. مكونات <span class=\"tm\">LEMON</span> هي:</p>\n<ul>\n<li><span class=\"tm\">L: Look</span> من بره: <span class=\"tm\">facial trauma</span>، <span class=\"tm\">beard</span>، <span class=\"tm\">large tongue</span>، <span class=\"tm\">obesity</span>.</li>\n<li><span class=\"tm\">E: Evaluate</span> بقاعدة <b class=\"num\">3-3-2</b>.</li>\n<li><span class=\"tm\">M: Mallampati score</span> من <span class=\"tm\">Class I</span> لـ <span class=\"tm\">Class IV</span>.</li>\n<li><span class=\"tm\">O: Obstruction</span> زي <span class=\"tm\">tumor</span> أو <span class=\"tm\">abscess</span> أو <span class=\"tm\">angioedema</span>.</li>\n<li><span class=\"tm\">N: Neck mobility</span> زي <span class=\"tm\">cervical collar</span> أو <span class=\"tm\">arthritis</span>.</li>\n</ul>\n<h4 class=\"sh\">قاعدة الـ 3-3-2</h4>\n<ul>\n<li><span class=\"tm\">التلاتة الأولى: mouth opening</span>. اطلب من العيان يفتح بقّه، ولازم تدخل 3 صوابع من صوابع العيان نفسه بين الـ <span class=\"tm\">upper</span> والـ <span class=\"tm\">lower incisors</span>. مسافة أقل من 3 صوابع معناها <span class=\"tm\">limited mouth opening</span>، وده بيعمّل صعوبة في إدخال <span class=\"tm\">laryngoscope blade</span>.</li>\n<li><span class=\"tm\">التلاتة التانية: mandibular space</span>. قيس من نهاية الذقن (<span class=\"tm\">mentum</span>) للـ <span class=\"tm\">hyoid bone</span> في الرقبة تحت تفاحة آدم بشوية، ولازم تكون 3 <span class=\"tm\">finger breadths</span> على الأقل. مسافة أقل معناها <span class=\"tm\">small submandibular space</span>، وده بيحد من حركة اللسان أثناء الـ <span class=\"tm\">laryngoscopy</span>.</li>\n<li><span class=\"tm\">الاتنين: laryngeal position</span>. قيس من الـ <span class=\"tm\">hyoid bone</span> للـ <span class=\"tm\">thyroid notch</span>، ولازم تكون <b class=\"num\">2 finger breadths</b> على الأقل. مسافة أقل ممكن تعني <span class=\"tm\">more anterior larynx</span>، وده بيصعّب رؤية الـ <span class=\"tm\">glottis</span>.</li>\n</ul>\n<h4 class=\"sh\">التقييم الفسيولوجي: الـ physiologically difficult airway</h4>\n<p>الـ <span class=\"tm\">physiologically difficult airway</span> هي الحالة اللي فيها تأمين الـ <span class=\"tm\">airway</span> نفسه ممكن يعمل <span class=\"tm\">life-threatening derangement</span> في الـ <span class=\"tm\">oxygenation</span> أو الـ <span class=\"tm\">circulation</span> أو الـ <span class=\"tm\">pH</span>.</p>\n<p>أسبابه:</p>\n<ul>\n<li><span class=\"tm\">Hypoxemia</span>.</li>\n<li><span class=\"tm\">Hemodynamic instability</span>: <span class=\"tm\">BP</span> واطي أو على الحد، أو <span class=\"tm\">shock index</span> عالي.</li>\n<li><span class=\"tm\">Metabolic acidosis</span>.</li>\n<li><span class=\"tm\">High oxygen demand</span> زي الـ <span class=\"tm\">sepsis</span> والـ <span class=\"tm\">pregnancy</span> والـ <span class=\"tm\">trauma</span>.</li>\n</ul>\n<p>مبادئ الإدارة:</p>\n<ul>\n<li><span class=\"tm\">Preoxygenation</span> لمدة 3–5 دقايق بـ <b class=\"num\">⁦100%⁩ oxygen</b> أو بـ <span class=\"tm\">non-invasive positive pressure</span>، أو حتى <span class=\"tm\">gentle manual ventilation</span> بالـ <span class=\"tm\">bag</span> لو مفيش خطر <span class=\"tm\">aspiration</span>.</li>\n<li><span class=\"tm\">Apneic oxygenation</span> بـ <span class=\"tm\">nasal cannula</span> على 15 لتر في الدقيقة أثناء الـ <span class=\"tm\">laryngoscopy</span>.</li>\n<li><span class=\"tm\">Hemodynamic optimization</span>: <span class=\"tm\">fluid bolus</span> لو العيان <span class=\"tm\">volume responsive</span>، وابدأ أو ظبّط الـ <span class=\"tm\">vasopressors</span> قبل الـ <span class=\"tm\">induction</span> لو الـ <span class=\"tm\">MAP</span> واطي أو على الحد.</li>\n<li><span class=\"tm\">Gentle induction</span>: استخدم أدوية أقل تأثير على الـ <span class=\"tm\">hemodynamics</span> زي <span class=\"tm\">ketamine</span> / <span class=\"tm\">ketamine-lidocaine</span> / <span class=\"tm\">ketofol</span> / <span class=\"tm\">etomidate</span>.</li>\n</ul>\n<h4 class=\"sh\">احتياطات أثناء تركيب أو تغيير أنبوبة في الـ ICU</h4>\n<ul>\n<li>لازم يكون في <span class=\"tm\">two persons</span> على الأقل.</li>\n<li><span class=\"tm\">Adequate preoxygenation</span>.</li>\n<li>الـ <span class=\"tm\">neuromuscular blocker</span> يكون جنبك جاهز. عادةً مش محتاجه في ⁦80%⁩ من الحالات، بس في حالات بيكون منقذ للحياة. خلي ampoule جنبك من غير ما تسحبها في السرنجة.</li>\n<li>راجع معدات الإنقاذ <span class=\"tm\">BBBSSS</span>: <span class=\"tm\">Ambu bag</span>، <span class=\"tm\">Bougie</span>، <span class=\"tm\">Blades</span> (laryngoscope)، <span class=\"tm\">Suction</span>، <span class=\"tm\">Stylet</span>، <span class=\"tm\">Supraglottic devices</span>.</li>\n<li>ماتديش <span class=\"tm\">muscle relaxant</span> غير لما تكون شايف الـ <span class=\"tm\">vocal cords</span> ومتأكد إنك تقدر تنبّب أو على الأقل تأكسج العيان.</li>\n<li>لو بتغيّر الأنبوبة، ماتشيلش القديمة غير لما تشوف الـ <span class=\"tm\">vocal cords</span> بالـ <span class=\"tm\">laryngoscope</span> وتتأكد إنك قادر تدخل الجديدة.</li>\n</ul>\n<h4 class=\"sh\">الـ tracheostomy: الفوايد والمضاعفات</h4>\n<p>الـ <span class=\"tm\">tracheostomy</span> بتحتاج في عيان الـ ICU اللي محتاج <span class=\"tm\">prolonged airway access</span>، وبتتعمل <span class=\"tm\">percutaneously</span> عند السرير أو <span class=\"tm\">surgically</span> في الأوضة.</p>\n<p>الفوايد:</p>\n<ul>\n<li><span class=\"tm\">Suction</span> أسهل و <span class=\"tm\">oral care</span> أحسن من الـ <span class=\"tm\">tracheal tube</span>.</li>\n<li>بتقلل <span class=\"tm\">laryngeal</span> / <span class=\"tm\">vocal cord injuries</span> والـ <span class=\"tm\">edema</span> والـ <span class=\"tm\">erosions</span>، وبالتالي بتقلل <span class=\"tm\">dysphagia</span> / <span class=\"tm\">dysphonia</span> والـ <span class=\"tm\">aspiration</span> بعد الـ <span class=\"tm\">weaning</span>.</li>\n<li>بتحتاج <span class=\"tm\">sedation</span> أقل وبتدي <span class=\"tm\">better patient comfort</span>.</li>\n<li>بتسمح للعيان يتحرك ويقعد على كرسي وهو على الـ <span class=\"tm\">ventilation</span>.</li>\n<li>بتسهّل الـ <span class=\"tm\">weaning</span> لما يكون فيه <span class=\"tm\">repeated failure</span>، وبتسهّل الرجوع للـ <span class=\"tm\">ventilator</span> لو الـ <span class=\"tm\">weaning</span> فشل.</li>\n</ul>\n<p>المضاعفات: <span class=\"tm\">bleeding</span> — <span class=\"tm\">infection</span> — <span class=\"tm\">tracheal stenosis</span> على المدى الطويل — <span class=\"tm\">dislodgement</span> أو <span class=\"tm\">blockage</span> — والتركيب الغلط اللي بيعمل <span class=\"tm\">false pathway</span>، وده خطير لأنه بيبوّظ الـ <span class=\"tm\">ventilation</span> وبيعمل <span class=\"tm\">surgical emphysema</span>.</p>\n<h4 class=\"sh\">إمتى نعمل الـ tracheostomy</h4>\n<p>القاعدة إن الـ <span class=\"tm\">tracheostomy</span> بتتعمل لو العيان ما اتعملوش <span class=\"tm\">weaning</span> من الـ <span class=\"tm\">ventilator</span> لمدة 14 يوم. بس فيه معايير بتخلي الـ <span class=\"tm\">early tracheostomy</span> أفضل:</p>\n<ul>\n<li>العيان <b class=\"num\">already intubated for 4 days</b>، وعمرك ما تعمل tracheostomy قبل 4 أيام.</li>\n<li>الحالة <b class=\"num\">unlikely to be resolved within 14 days</b>، زي <span class=\"tm\">severe disturbed consciousness level</span> أو <span class=\"tm\">severe respiratory failure</span> اللي الـ <span class=\"tm\">weaning</span> فيها مش ممكن أو فشل كذا مرة.</li>\n<li>فيه <span class=\"tm\">high chance for survival</span>: ماتعملش <span class=\"tm\">early tracheostomy</span> في عيان متوقع يموت في أسبوع أو اتنين، زي <span class=\"tm\">late metastatic cancer</span> أو <span class=\"tm\">profound CNS failure</span> أو <span class=\"tm\">severe uncontrolled sepsis</span>.</li>\n</ul>\n<h4 class=\"sh\">حاجات عملية قبل الـ tracheostomy</h4>\n<ul>\n<li>تتعمل والعيان <span class=\"tm\">clinically stable</span>: مش على جرعات <span class=\"tm\">vasopressors</span> عالية، ومش على <span class=\"tm\">ventilatory parameters</span> عالية، ومن غير <span class=\"tm\">severe coagulopathy</span>.</li>\n<li><span class=\"tm\">Percutaneous dilatational tracheostomy</span> بتفضّل على الـ <span class=\"tm\">surgical</span> بشرط <span class=\"tm\">low bleeding risk</span>، و <span class=\"tm\">expert operator</span>، و <span class=\"tm\">favorable anatomy</span>: مش <span class=\"tm\">morbid obese</span>، ولا <span class=\"tm\">previous tracheostomy</span>، ولا <span class=\"tm\">neck radiation</span> أو <span class=\"tm\">surgery</span>، ولا <span class=\"tm\">cervical trauma</span>، ولا <span class=\"tm\">goiter</span>.</li>\n<li>التخطيط وأخذ الـ <span class=\"tm\">consent</span> يبدأوا يوم أو اتنين قبل ميعاد العملية، ومعاهم اعتبارات <span class=\"tm\">financial</span> / <span class=\"tm\">communication</span>.</li>\n</ul>\n<h4 class=\"sh\">الرعاية بعد الـ tracheostomy</h4>\n<p>في الساعات الأولى:</p>\n<ul>\n<li>اتأكد من الوضع: <span class=\"tm\">distal end</span> الأنبوبة يكون 4–6 سم فوق الـ <span class=\"tm\">carina</span>، واتجنب الربط الواسع أو الضيق، والحركة تكون محدودة بصبع واحد.</li>\n<li>راجع <span class=\"tm\">airway pressures</span>، وخلي <span class=\"tm\">cuff pressure</span> من 25 لـ 35 <b class=\"num\">cmH2O</b>.</li>\n<li><span class=\"tm\">Full equipment</span> للـ <span class=\"tm\">urgent oral intubation</span> يكون موجود دايمًا.</li>\n<li>في أول كام ساعة الـ <span class=\"tm\">frequent regular suction</span> ضروري، لأن في العادة فيه <span class=\"tm\">minor bleeding</span> عند الـ <span class=\"tm\">stoma</span> وجو الـ <span class=\"tm\">trachea</span>، وده بيسد الأنبوبة بسهولة.</li>\n</ul>\n<p>من يوم 0 لـ 4:</p>\n<ul>\n<li>راقب <span class=\"tm\">hemorrhage</span> / <span class=\"tm\">infection</span>.</li>\n<li>راقب <span class=\"tm\">surgical emphysema</span>، وهي مضاعفة خطيرة، والـ <span class=\"tm\">pneumothorax</span>؛ ولو مشكوك فيه: <span class=\"tm\">auscultation</span> / <span class=\"tm\">X-ray</span>.</li>\n<li><span class=\"tm\">Regular suction</span> / <span class=\"tm\">dressing</span> / <span class=\"tm\">humidification</span>.</li>\n<li><span class=\"tm\">Head elevation</span> وخليها في <span class=\"tm\">median position</span>.</li>\n<li>ماتشيلش الأنبوبة لأي سبب في أول 4 أيام، عشان تتجنب الـ <span class=\"tm\">false track</span>. ولو في ضرورة ملحة للشيل في الفترة دي، ماتحاولش تركبها تاني غير بحضور <span class=\"tm\">ENT surgeon</span>.</li>\n<li><span class=\"tm\">N.B.</span>: ممكن تستخدم <span class=\"tm\">suction catheter</span>، بعد قطع الوصلة الكاوتش، كـ <span class=\"tm\">guide</span> للأنبوبة وقت الشيل وإعادة التركيب عشان تتجنب <span class=\"tm\">false track</span>، بس الطريقة دي مش بتضمن <span class=\"tm\">safe reinsertion</span>، خصوصاً في المراحل الأولى.</li>\n</ul>\n<p>بعد يوم 4:</p>\n<ul>\n<li>غيّر الـ <span class=\"tm\">fixation</span> كل يوم أو لو اتوسخت.</li>\n<li>فرّغ الـ <span class=\"tm\">cuff</span> بانتظام وقت ما العيان بيتنفس لوحده.</li>\n</ul>\n<h4 class=\"sh\">لو العيان اللي عنده tracheostomy تعب تنفسيًا</h4>\n<ol>\n<li>حاول تمرر <span class=\"tm\">suction catheter</span>. لو عدّى بسهولة، دوّر على سبب تاني للتعب بس خد في اعتبارك <span class=\"tm\">partial obstruction</span>. ولو الـ <span class=\"tm\">catheter</span> مش عادي، انتقل للخطوة اللي بعدها.</li>\n<li>فرّغ الـ <span class=\"tm\">cuff</span> / <span class=\"tm\">look, listen and feel</span> عند البق والـ <span class=\"tm\">tracheostomy opening</span>؛ لو العيان اتحسن، يبقى فيه <span class=\"tm\">partial obstruction</span>.</li>\n<li>شيل الأنبوبة و <span class=\"tm\">look, listen and feel</span>، وادي <span class=\"tm\">oxygen</span> عند البق وعند الـ <span class=\"tm\">stoma</span>. لو العيان ماحصلش تحسن والأنبوبة سليمة، غطي الـ <span class=\"tm\">stoma</span> واعمل <span class=\"tm\">standard oral airway maneuvers</span>: <span class=\"tm\">bag and mask</span> — <span class=\"tm\">orotracheal intubation</span> — <span class=\"tm\">supraglottic devices</span>.</li>\n</ol>\n<p><span class=\"tm\">N.B.</span>: لو التعب حصل والعيان موصول بالـ <span class=\"tm\">ventilator</span> والـ <span class=\"tm\">asynchrony</span> هي السبب المتوقع، زيادة الـ <span class=\"tm\">sedation</span> ممكن تحسّن الحالة.</p>\n<h4 class=\"sh\">شيل الـ tracheostomy (decannulation)</h4>\n<p>قبل ما تشيل الـ <span class=\"tm\">tracheostomy</span>، لازم العيان يكون:</p>\n<ul>\n<li><span class=\"tm\">Weaned</span> من الـ <span class=\"tm\">ventilator</span> لمدة 24–48 ساعة متصلة.</li>\n<li><span class=\"tm\">Able to cough and swallow</span>.</li>\n<li><span class=\"tm\">Not needing frequent suction</span>.</li>\n</ul>\n<p><span class=\"tm\">N.B.</span>: رغم إن النقطة دي مش عملية في كل المستشفيات، الـ <span class=\"tm\">guidelines</span> بتقترح <span class=\"tm\">nasal endoscopy</span> لفحص مكان الـ <span class=\"tm\">cuff</span> بحثًا عن <span class=\"tm\">secretions</span> وبواقي أكل قبل الـ <span class=\"tm\">decannulation</span>.</p>",
     "questions": [
        {
            "q": "عيان عنده 62 سنة، بعد نزيف مخي بقى GCS 7 ولسه مش متنبب. أنهي بند من دواعي التنبيب في الفصل بيوصف الحالة دي؟",
            "opts": [
                "A. Inability to maintain airway patency بسبب reduced consciousness.",
                "B. Inability to protect the airway بسبب severe facial trauma.",
                "C. Hypoxemic respiratory failure.",
                "D. Advanced hemodynamic instability."
            ],
            "ans": "A",
            "why": "الفصل بيحط reduced consciousness بـ GCS أقل من 8 تحت بند inability to maintain airway patency، لأن فيه خطر soft tissue collapse.",
            "others": [
                "B — الـ facial trauma بند تاني، وهو inability to protect the airway، ومالوش وجود في الحالة دي.",
                "C — مفيش هنا كلام عن hypoxia ولا PaO2 ولا SpO2، والـ hypoxemic failure ليه معايير رقمية واضحة.",
                "D — البند ده عن جرعات vasopressors عالية، والحالة مش بتتكلم عن hemodynamic instability."
            ]
        },
        {
            "q": "عيان septic وضغطه على الحد ومحتاج تنبيب. أنهي مجموعة تصرفات تتفق مع مبادئ إدارة الـ physiologically difficult airway في الفصل؟",
            "opts": [
                "A. تبدأ الـ induction فورًا وتظبط الـ vasopressors بعد التنبيب.",
                "B. Preoxygenation من 3 لـ 5 دقايق، وapneic oxygenation بـ nasal cannula على 15 لتر، وتظبط الـ vasopressors أو fluid bolus قبل الـ induction، وتختار دواء أقل تأثير على الـ hemodynamics زي ketamine أو etomidate.",
                "C. تدي propofol بجرعة كبيرة عشان تضمن إن العيان مش هيقاوم.",
                "D. تستنى الضغط يرتفع لوحده قبل التنبيب."
            ],
            "ans": "B",
            "why": "الفصل بيجمع الأربعة مع بعض: preoxygenation، وapneic oxygenation، وhemodynamic optimization قبل الـ induction، وgentle induction بأدوية أقل تأثير على الـ hemodynamics.",
            "others": [
                "A — الفصل بيقول ابدأ أو ظبط الـ vasopressors قبل الـ induction، مش بعده.",
                "C — المطلوب أقل تأثير على الـ hemodynamics، والـ propofol بجرعة كبيرة بيهبط الضغط.",
                "D — الـ hemodynamic instability نفسها من أسباب الـ physiologically difficult airway، والانتظار من غير تدخل بيسيب العيان في نفس الخطر."
            ]
        },
        {
            "q": "عيان متنبب من 6 أيام، الـ weaning فشل مرتين، وحالته المتوقعة إنها ماتتحلش في أسبوعين. أنهي قرار يتفق مع الفصل؟",
            "opts": [
                "A. نستنى لليوم 14 قبل أي tracheostomy.",
                "B. نعمل early tracheostomy، لأن من معاييرها إن العيان متنبب 4 أيام والحالة مش متوقعة تتحل في 14 يوم، وفيه chance للنجاة.",
                "C. نعمل tracheostomy النهاردة حتى لو العيان على جرعات vasopressors عالية.",
                "D. نأجل لأن الـ weaning فشل مرتين بس."
            ],
            "ans": "B",
            "why": "القاعدة في الفصل 14 يوم، بس الـ early tracheostomy بتتعمل لو العيان متنبب 4 أيام، والحالة مش متوقعة تتحل في 14 يوم، وفيه chance للنجاة، والحالة دي فيها التلاتة.",
            "others": [
                "A — الـ 14 يوم هي القاعدة العامة، والـ early tracheostomy ليها معايير بتسبقها.",
                "C — الفصل بيشترط clinically stable، مش جرعات vasopressors عالية.",
                "D — تكرار فشل الـ weaning من أسباب الـ early tracheostomy، مش سبب تأجيل."
            ]
        },
        {
            "q": "عيان عنده tracheostomy بدأ يتعب تنفسيًا. أنهي أول خطوة في الفصل؟",
            "opts": [
                "A. تشيل الأنبوبة على طول وتنبه بالـ bag and mask.",
                "B. تمرر suction catheter، ولو عدّى بسهولة تدور على سبب تاني مع وضع partial obstruction في الحسبان.",
                "C. تزود الـ sedation فورًا.",
                "D. تغيّر الـ fixation وتستنى."
            ],
            "ans": "B",
            "why": "الفصل بيبدأ بالـ suction catheter: لو عدّى بسهولة تدور على سبب تاني، ولو مش عادي تنتقل لتفريغ الـ cuff وبعدها شيل الأنبوبة.",
            "others": [
                "A — شيل الأنبوبة هو الخطوة التالتة، بعد الـ suction وتفريغ الـ cuff.",
                "C — زيادة الـ sedation بند خاص بالـ asynchrony مع الـ ventilator، مش أول خطوة في التعب التنفسي عمومًا.",
                "D — تغيير الـ fixation من رعاية ما بعد اليوم الرابع، ومالوش علاقة بالـ distress الحاد."
            ]
        },
        {
            "q": "عيان في الـ ICU بقى فجأة عنده acute severe hypoxia مع hypotension. إيه الاحتمالين اللي لازم تفكر فيهم فورًا زي ما الفصل بيقول؟",
            "opts": [
                "A. massive pulmonary embolism وtension pneumothorax.",
                "B. pneumonia وpleural effusion.",
                "C. bronchial asthma وCOPD.",
                "D. pulmonary edema وARDS."
            ],
            "ans": "A",
            "why": "الفصل بيقول في خطوة استبعاد الـ obstructive shock، يعني acute severe hypoxia مع hypotension، فكر في احتمالين بس: massive pulmonary embolism وtension pneumothorax، وتفويتهم معناه خسارة العيان.",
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
            "why": "السيناريو التالت في خلاصة الفصل هو الـ respiratory acidosis، وهنا تبدأ بـ noninvasive ventilation وبعدها تصعّد، ومفيش مكان لـ simple oxygen delivery ولا high-flow nasal cannula.",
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
            "why": "الفصل بيقول إن failure of gas exchange يا إما impaired oxygenation يا إما impaired ventilation من الـ lower airway، وبتفرق بينهم بالـ respiratory acidosis: مفيش acidosis مع مشاكل الأكسجين، وفيه acidosis مع مشاكل التهوية.",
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
            "why": "الفصل بيقول لو مفيش lung sliding تسأل على lung point: لو موجود فالـ pneumothorax مؤكدة 100%، ولو مش موجود تطلب CT أو X-ray. أما وجود B lines أو pleural sliding فبيستبعد الـ pneumothorax.",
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
            "q": "ترتيب تصعيد الأكسجين في الفصل؟",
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
            "q": "خطوات التشخيص بالترتيب في الفصل؟",
            "a": "Detect and manage rapidly lethal emergencies، ثم البحث عن lower airway pathology، ثم pleural وlung parenchymal pathologies بالتصوير، ثم تقييم احتمال الـ venous thromboembolism، وأخيرًا localized obstructive pathology زي mucus plug بالـ bronchoscopy."
        },
        {
            "q": "الـ basic rules للتشخيص في الفصل؟",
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
      "desc": "الفصل كامل بالصوت"
     }
    },
    {
     "id": "ch3",
     "n": 3,
     "en": "Respiratory failure: physiology and initial management",
     "ar": "الفشل التنفسي: الفسيولوجيا والعلاج الأولي",
     "html": "<h4 class=\"sh\">إزاي تتعامل مع الـ acute respiratory failure</h4>\n<p>التعامل العملي مع الـ <span class=\"tm\">acute respiratory failure</span> بيمشي على تلات خطوات أساسية:</p>\n<ol>\n<li><span class=\"tm\">Rapid stabilization</span> للحالات اللي بتهدد الحياة فورًا: <span class=\"tm\">airway obstruction</span>، أو <span class=\"tm\">acute hypoventilation</span>، أو <span class=\"tm\">obstructive shock</span>.</li>\n<li>تحديد <span class=\"tm\">the cause</span>، يعني السبب، عن طريق الـ <span class=\"tm\">etiological classification</span>.</li>\n<li>فهم الـ <span class=\"tm\">pathophysiology</span>، يعني mechanism اللي بيعمل الفشل.</li>\n</ol>\n<p>والخطوتين التانية والتالتة بيمشوا <span class=\"tm\">in parallel</span>، يعني مع بعض. تحديد الـ <span class=\"tm\">etiology</span>، زي <span class=\"tm\">infection</span> أو <span class=\"tm\">congestion</span> أو <span class=\"tm\">pneumothorax</span>، بيوصلك للـ <span class=\"tm\">causative management</span>، يعني علاج السبب. وفهم الـ <span class=\"tm\">pathophysiology</span>، زي <span class=\"tm\">shunt</span> أو <span class=\"tm\">dead space</span> أو <span class=\"tm\">hypoventilation</span>، بيوجّه اختيار طريقة الـ <span class=\"tm\">respiratory support</span>: <span class=\"tm\">simple oxygen therapy</span> أو <span class=\"tm\">non-invasive ventilation</span> أو <span class=\"tm\">invasive ventilation</span>.</p>\n<h4 class=\"sh\">ليه فهم الـ pathophysiology مهم</h4>\n<p>خد مثالين لعيانين عندهم <span class=\"tm\">acute postoperative hypoxemia</span>. العيان <span class=\"tm\">A</span> عنده نقص أكسجين بسبب <span class=\"tm\">residual effect</span> من <span class=\"tm\">narcotic</span> أو <span class=\"tm\">neuromuscular blocking drugs</span>، يعني مخدر أو مرخي لسه بيأثر. والعيان <span class=\"tm\">B</span> عنده نقص أكسجين بسبب <span class=\"tm\">parenchymal lung injury</span> من <span class=\"tm\">massive transfusion</span>.</p>\n<p>السؤال: هل إضافة أكسجين بقناع بسيط أو <span class=\"tm\">venturi mask</span> تنفع كأول خطة في الاتنين؟ الإجابة: لا. لأن سبب الـ <span class=\"tm\">hypoxia</span> في العيان <span class=\"tm\">A</span> هو <span class=\"tm\">hypoventilation</span>، يعني تهوية ناقصة، وفي العيان <span class=\"tm\">B</span> هو <span class=\"tm\">parenchymal lung pathology</span> بتأثر على <span class=\"tm\">gas diffusion</span>. فإضافة الأكسجين خطوة مفيدة كبداية في العيان <span class=\"tm\">B</span>، لكنها <span class=\"tm\">useless</span> في العيان <span class=\"tm\">A</span>، واللي محتاج <span class=\"tm\">positive pressure ventilation</span> لحد ما سبب الـ <span class=\"tm\">hypoventilation</span> يتشخص ويتعالج.</p>\n<h4 class=\"sh\">التقسيم حسب السبب (etiological classification)</h4>\n<ol>\n<li><span class=\"tm\">Neuromuscular pathology</span> اللي بتعمل <span class=\"tm\">hypoventilation</span>: <span class=\"tm\">central depression</span> لمركز التنفس زي الأدوية، أو <span class=\"tm\">neurologic disorders</span> زي <span class=\"tm\">spinal cord injury</span> / <span class=\"tm\">peripheral nerve disorders</span>، أو <span class=\"tm\">neuromuscular disorders</span> زي <span class=\"tm\">myasthenia gravis</span> / <span class=\"tm\">overdose of muscle relaxants</span>.</li>\n<li><span class=\"tm\">Upper airway pathology</span> والـ <span class=\"tm\">obstruction</span>.</li>\n<li><span class=\"tm\">Lower airway pathology</span>، يعني مشاكل الـ <span class=\"tm\">bronchial tree</span>.</li>\n<li><span class=\"tm\">Pleural pathology</span> زي <span class=\"tm\">pleural effusion</span> / <span class=\"tm\">pneumothorax</span>.</li>\n<li><span class=\"tm\">Parenchymal lung disease</span> زي <span class=\"tm\">congestion</span> / <span class=\"tm\">infection</span>.</li>\n<li><span class=\"tm\">Vascular occlusion</span> زي <span class=\"tm\">venous thromboembolism</span>.</li>\n</ol>\n<h4 class=\"sh\">التقسيم حسب mechanism (pathophysiological classification)</h4>\n<ol>\n<li><span class=\"tm\">Alveolar hypoventilation</span>، وبتشمل كل مشاكل <span class=\"tm\">extrapulmonary</span> والـ <span class=\"tm\">upper airway</span>.</li>\n<li><span class=\"tm\">Obstructive lung disease</span>، وبتشمل أمراض الـ <span class=\"tm\">lower airway</span>.</li>\n<li><span class=\"tm\">Restrictive lung disease</span>، وبتشمل معظم أمراض الـ <span class=\"tm\">pleural</span> والـ <span class=\"tm\">lung parenchymal</span>.</li>\n<li><span class=\"tm\">Dead space</span>، زي الـ <span class=\"tm\">venous thromboembolism</span>.</li>\n</ol>\n<p>وبشكل عام الـ <span class=\"tm\">acute respiratory failure</span> إما <span class=\"tm\">alveolar hypoventilation</span>، سواء سببها <span class=\"tm\">central</span> أو <span class=\"tm\">peripheral</span>، وإما <span class=\"tm\">disorders of gas diffusion</span> بسبب <span class=\"tm\">shunt</span> أو <span class=\"tm\">dead space</span>. وعلى كده بنقسمها نوعين أساسيين.</p>\n<h4 class=\"sh\">النوع الأول والنوع التاني</h4>\n<p><span class=\"tm\">Type I respiratory failure</span>: بيشمل <span class=\"tm\">disorders of gas diffusion</span>، يعني <span class=\"tm\">restrictive lung disease</span> اللي بتعمل <span class=\"tm\">shunt</span>، وبيتميز بـ <span class=\"tm\">hypoxia</span>.</p>\n<p><span class=\"tm\">Type II respiratory failure</span>: بيشمل <span class=\"tm\">advanced obstructive disorders</span> / <span class=\"tm\">massive dead space</span> / <span class=\"tm\">alveolar hypoventilation</span>، وبيتميز بـ <span class=\"tm\">hypoxia</span> / <span class=\"tm\">hypercarbia</span> مع بعض.</p>\n<p>وهنا <span class=\"tm\">keynote</span> مهم: مشاكل <span class=\"tm\">gas diffusion</span> زي الـ <span class=\"tm\">shunt</span> بتعمل <span class=\"tm\">hypoxia without hypercarbia</span>، لأن <b class=\"num\">CO2</b> قدرته على الانتشار <b class=\"num\">20 times</b> أكتر من <b class=\"num\">O2</b>. وعشان كده مشاكل الانتشار عادةً بتبقى معاها <span class=\"tm\">hypocarbia</span> بسبب زيادة <span class=\"tm\">respiratory rate</span>.</p>\n<p>وبالمقابل: أي وقت تلاقي <b class=\"num\">increased CO2</b> مع <span class=\"tm\">respiratory acidosis</span>، فكر في <span class=\"tm\">alveolar hypoventilation</span> أو <span class=\"tm\">advanced obstructive airway disorder</span>، وأمراض الـ <span class=\"tm\">parenchymal lung</span> بتبقى <span class=\"tm\">unlikely</span>، زي <span class=\"tm\">congestion</span> / <span class=\"tm\">ARDS</span> / <span class=\"tm\">consolidation</span> والمشاكل <span class=\"tm\">pleural</span>.</p>\n<h4 class=\"sh\">إزاي الـ pathophysiology بيغيّر خطة العلاج</h4>\n<p><span class=\"tm\">Type I failure</span>، يعني مشكلة <span class=\"tm\">gas diffusion</span> بتعمل <span class=\"tm\">hypoxia</span>، بتدعمها في الأول بزيادة نسبة الأكسجين: <span class=\"tm\">simple mask</span>، بعدها <span class=\"tm\">higher flow masks</span>، بعدها <span class=\"tm\">high-flow nasal cannula</span>. ولو الأكسجين البسيط ماثبّتش العيان، تنتقل لـ <span class=\"tm\">positive pressure ventilation</span>، <span class=\"tm\">non-invasive</span> في الأول وبعدها <span class=\"tm\">invasive</span>.</p>\n<p><span class=\"tm\">Type II failure</span>، يعني <span class=\"tm\">alveolar hypoventilation</span> والمراحل المتقدمة من <span class=\"tm\">obstructive lung disorders</span>، <span class=\"tm\">does not benefit</span> من زيادة نسبة الأكسجين، والعلاج الفعّال فيها <span class=\"tm\">positive pressure ventilation</span>، سواء <span class=\"tm\">invasive</span> أو <span class=\"tm\">non-invasive</span>. والـ <span class=\"tm\">advanced obstructive lung disease</span> مع <span class=\"tm\">respiratory acidosis</span> تبدأ فيها بـ <span class=\"tm\">non-invasive ventilation</span>، ومفيش مكان لـ <span class=\"tm\">simple oxygen therapy</span>. أما <span class=\"tm\">alveolar hypoventilation</span>، سواء <span class=\"tm\">central</span> أو <span class=\"tm\">peripheral respiratory depression</span>، فبتاخد <span class=\"tm\">invasive ventilation</span> من الأول.</p>\n<h4 class=\"sh\">الخطوط الأساسية للعلاج الأولي</h4>\n<ol>\n<li><span class=\"tm\">Detect and control</span> بسرعة للحالات <span class=\"tm\">rapidly lethal</span>.</li>\n<li>توفير طريقة <span class=\"tm\">support</span> تضمن <span class=\"tm\">adequate gas exchange</span>.</li>\n<li>تشخيص السبب وبدء علاجه.</li>\n</ol>\n<p>والـ <span class=\"tm\">rapidly lethal pathologies</span> هي: <span class=\"tm\">upper airway obstruction</span>، و <span class=\"tm\">acute hypoventilation</span>، و <span class=\"tm\">obstructive shock</span>، واللي معناه <span class=\"tm\">tension pneumothorax</span> / <span class=\"tm\">massive venous thromboembolism</span>.</p>\n<p>أما طرق الدعم فبتترتب كده: <span class=\"tm\">simple oxygen supplementation</span> عن طريق الفم أو الأنف، بعدها <span class=\"tm\">high flow masks</span> زي <span class=\"tm\">venturi masks</span>، بعدها <span class=\"tm\">high-flow nasal cannula</span>، بعدها <span class=\"tm\">noninvasive positive pressure ventilation</span> عن طريق <span class=\"tm\">CPAP mask</span>، بعدها <span class=\"tm\">invasive positive pressure ventilation</span> عن طريق <span class=\"tm\">tracheal tube</span>، وأخيرًا <span class=\"tm\">extracorporeal membrane oxygenation</span> يعني <span class=\"tm\">ECMO</span>.</p>\n<p>وأدوات تشخيص السبب: <span class=\"tm\">clinical examination</span>، يعني <span class=\"tm\">history</span> / <span class=\"tm\">auscultation</span> / <span class=\"tm\">pattern of breathing</span> وفحص <span class=\"tm\">lower limbs</span>، و <span class=\"tm\">arterial blood gases</span>، والـ <span class=\"tm\">imaging</span>: <span class=\"tm\">chest X-ray</span> / <span class=\"tm\">CT</span> / <span class=\"tm\">ultrasound</span>، وأخيرًا <span class=\"tm\">ventilator mechanics</span> في العيان المتنبب، يعني <span class=\"tm\">lung compliance</span> / <span class=\"tm\">airway resistance</span>.</p>\n<h4 class=\"sh\">الخطوات بالترتيب في التشخيص</h4>\n<ol>\n<li><span class=\"tm\">Detect and manage rapidly lethal emergencies</span>، وفيها تلات حاجات: <span class=\"tm\">a</span>) اتأكد إن الـ <span class=\"tm\">upper airway</span> مفتوح و <span class=\"tm\">patent</span>، ودي أول حاجة في أي عيان بيهبط. <span class=\"tm\">b</span>) استبعد الـ <span class=\"tm\">hypoventilation</span>، وهي بتحصل في <span class=\"tm\">central respiratory depression</span> / <span class=\"tm\">spinal cord injuries</span> / <span class=\"tm\">neuromuscular disorders</span>، ومصدر قلق خاص في الـ <span class=\"tm\">postoperative</span> بسبب عدم اكتمال الإفاقة وتأثير أدوية التخدير. <span class=\"tm\">c</span>) استبعد الـ <span class=\"tm\">obstructive shock</span>، يعني <span class=\"tm\">acute severe hypoxia</span> مع <span class=\"tm\">hypotension</span>، وساعتها فكر في احتمالين بس: <span class=\"tm\">massive pulmonary embolism</span> / <span class=\"tm\">tension pneumothorax</span>، وتفويتهم معناه خسارة العيان. الـ <span class=\"tm\">pulmonary embolism</span> مش بيتشخص بدقة غير بـ <span class=\"tm\">CT pulmonary angiography</span>، لكن الـ <span class=\"tm\">fatal pulmonary embolism</span> ممكن يتلقط بـ <span class=\"tm\">bedside echocardiography</span>. والـ <span class=\"tm\">tension pneumothorax</span> ليها سيناريو خاص، لأنها بتحصل في العيان المتنبب، خصوصاً عيان الـ <span class=\"tm\">ARDS</span> اللي ضغوط الشهيق عنده بتتجاوز الـ <span class=\"tm\">protective lung strategy</span>.</li>\n<li><span class=\"tm\">Search for lower airway pathology</span>، وعلامتها <span class=\"tm\">wheezy</span> أو <span class=\"tm\">silent chest</span>. وبتتلقط بالـ <span class=\"tm\">auscultation</span> و/أو بـ <span class=\"tm\">pattern of respiratory effort</span>، يعني مجهود الزفير واستخدام <span class=\"tm\">accessory expiratory muscles</span> زي عضلات البطن. ونقطة مهمة: الـ <span class=\"tm\">severe bronchospasm</span> ممكن تظهر بـ <span class=\"tm\">SILENT chest</span>، وده بيلخبط التشخيص، والتشخيص ساعتها بيعتمد على <span class=\"tm\">accessory expiratory effort</span> و<b class=\"num\">increased CO2</b>.</li>\n<li><span class=\"tm\">Search for pleural and lung parenchymal pathologies</span>، وهنا الـ <span class=\"tm\">lung imaging</span> أساسي. واختيار أداة التصوير بيعتمد على استقرار العيان وعلى الإمكانيات في الوحدة: <span class=\"tm\">equipment</span> / <span class=\"tm\">physician skills</span>. العيان المستقر ياخد <span class=\"tm\">CT</span>، وغير المستقر <span class=\"tm\">bedside X-ray</span> أو <span class=\"tm\">lung ultrasound</span>.</li>\n<li>لو كل ده سلبي، <span class=\"tm\">evaluate the possibility of venous thromboembolism</span>. والمشكلة الأساسية إن تشخيصها الدقيق محتاج <span class=\"tm\">CT pulmonary angiography</span> أو <span class=\"tm\">V/Q scan</span>. وكل أنظمة الـ <span class=\"tm\">clinical scoring</span> للـ <span class=\"tm\">pulmonary embolism</span> كويسة كـ <span class=\"tm\">negative</span> ومش كويسة كـ <span class=\"tm\">positive</span>، يعني بتستخدم لاستبعاد العيان مش لتأكيد التشخيص. والبحث عن <span class=\"tm\">pulmonary embolism</span> ضروري لما التصوير الأولي يوريك مفيش مشكلة <span class=\"tm\">parenchymal</span> ولا <span class=\"tm\">pleural</span>.</li>\n<li>لو كل الخطوات دي فشلت، حتى مع <span class=\"tm\">CT pulmonary angiography</span>، فآخر سبب محتمل هو <span class=\"tm\">localized obstructive pathology</span> في الـ <span class=\"tm\">bronchial tree</span>، زي <span class=\"tm\">mucus plug</span>، والـ <span class=\"tm\">bronchoscopy</span> بتساعد في تشخيصها.</li>\n</ol>\n<h4 class=\"sh\">التشخيص بالـ ultrasound</h4>\n<p>الـ <span class=\"tm\">ultrasound-based approach</span> بيمشي بنفس الترتيب: <span class=\"tm\">evaluate for congestion</span>، ولو لقيت <span class=\"tm\">effusion</span> أو <span class=\"tm\">B lines</span> فالنتيجة <span class=\"tm\">interstitial syndrome</span>، يعني <span class=\"tm\">congestion</span> أو <span class=\"tm\">ARDS</span>. بعدها <span class=\"tm\">evaluate for consolidation</span>، ولو لقيت <span class=\"tm\">hepatization</span> فالـ <span class=\"tm\">consolidation</span> متأكد. بعدها <span class=\"tm\">evaluate for pneumothorax</span>: لو في <span class=\"tm\">B lines</span> فالـ <span class=\"tm\">pneumothorax</span> مستبعدة، ولو في <span class=\"tm\">real images</span> زي <span class=\"tm\">effusion</span> أو <span class=\"tm\">consolidation</span> فمستبعدة <b class=\"num\">⁦100%⁩</b>، ولو في <span class=\"tm\">clear pleural sliding</span> يبقى مش pneumothorax، ولو مفيش sliding تسأل على <span class=\"tm\">lung point</span>: لو موجود فالـ <span class=\"tm\">pneumothorax</span> مؤكدة <b class=\"num\">⁦100%⁩</b>، ولو مش موجود تطلب <span class=\"tm\">CT</span> أو <span class=\"tm\">X-ray</span>. وأخيرًا لو مفيش أي <span class=\"tm\">abnormality</span>، فكر في <span class=\"tm\">pulmonary embolism</span> أو <span class=\"tm\">obstructive airway disorders</span>.</p>\n<p>وملاحظتين: الـ <span class=\"tm\">mixed pathologies</span> بتتجمع مع بعض بشكل شائع، والـ <span class=\"tm\">deep parenchymal lesions</span> زي الـ <span class=\"tm\">consolidation</span> ممكن ماتبانش بالـ <span class=\"tm\">ultrasound</span>.</p>\n<p>وفي <span class=\"tm\">basic rules</span> للتشخيص: أمراض الـ <span class=\"tm\">parenchymal</span> والـ <span class=\"tm\">pleural</span> عمرها ما تتشخص من غير <span class=\"tm\">imaging</span>. والتقييم المثالي للـ <span class=\"tm\">acute respiratory failure</span> لازم يشمل تصوير، ويفضل <span class=\"tm\">CT chest</span> مع <span class=\"tm\">ultrasound</span>، أو <span class=\"tm\">X-ray</span> كبديل. والـ <span class=\"tm\">normal non-contrast imaging</span> في عيان عنده <span class=\"tm\">acute respiratory failure</span> معناها إن السبب إما <span class=\"tm\">vascular pathology</span> زي <span class=\"tm\">thromboembolism</span>، أو <span class=\"tm\">acute airway pathology</span>.</p>\n<h4 class=\"sh\">خلاصة الدعم التنفسي</h4>\n<p>الـ <span class=\"tm\">summarized supportive management</span> بيسأل تلات أسئلة بالترتيب. السؤال الأول: إيه هي المشكلة الحالية؟ لو المشكلة <span class=\"tm\">increased work of breathing</span>، العلامات <span class=\"tm\">tachypnea</span> واستخدام <span class=\"tm\">accessory muscles</span>. ولو المشكلة <span class=\"tm\">failure of gas exchange</span>، يا إما <span class=\"tm\">impaired oxygenation</span> يا إما <span class=\"tm\">impaired ventilation</span> من الـ <span class=\"tm\">lower airway</span>، وبتفرق بينهم بالـ <span class=\"tm\">respiratory acidosis</span>: مفيش acidosis مع مشاكل الأكسجين، وفيه acidosis مع مشاكل التهوية. ولو المشكلة <span class=\"tm\">hypoventilation</span>، فسببها <span class=\"tm\">neuromuscular</span> أو <span class=\"tm\">upper airway pathology</span>.</p>\n<p>السؤال التاني: إيه هو الدعم الأولي؟ بتصعّد الأكسجين مستهدفًا <b class=\"num\">SpO2</b> أكتر من ⁦90%⁩ و <span class=\"tm\">RR</span> أقل من 30 في الدقيقة، وده بالترتيب: <span class=\"tm\">simple mask</span>، بعدها <b class=\"num\">high-flow O2 mask</b>، بعدها <span class=\"tm\">non-rebreathing mask</span>، بعدها <span class=\"tm\">high flow nasal cannula</span>، بعدها <span class=\"tm\">NIPPV</span> مستهدفة <b class=\"num\">SpO2</b> أكتر من ⁦90%⁩ و <span class=\"tm\">pH</span> طبيعي، بعدها <span class=\"tm\">invasive mechanical ventilation</span> وأخيرًا <span class=\"tm\">ECMO</span>. أما الـ <span class=\"tm\">hypoventilation</span> فتروح على طول لـ <span class=\"tm\">invasive mechanical ventilation</span>.</p>\n<p>والسؤال التالت: إزاي تصعّد الدعم؟ والخلاصة تلات سيناريوهات. السيناريو الأول <span class=\"tm\">hypoventilation</span>، سواء <span class=\"tm\">central respiratory depression</span> أو <span class=\"tm\">upper airway obstruction</span>، والعلاج <span class=\"tm\">invasive ventilation</span> من الأول لأنها <span class=\"tm\">emergency</span>. السيناريو التاني <span class=\"tm\">hypoxia</span> و/أو <span class=\"tm\">increased work of breathing</span> من غير <span class=\"tm\">respiratory acidosis</span>، وهنا تصعّد دعم الأكسجين من <b class=\"num\">simple O2 supplementation</b> لحد <span class=\"tm\">ECMO</span>. والسيناريو التالت <span class=\"tm\">respiratory acidosis</span>، وهنا تبدأ بـ <span class=\"tm\">noninvasive ventilation</span> وبعدها تصعّد، ومفيش مكان لـ <span class=\"tm\">simple oxygen delivery</span> ولا <span class=\"tm\">high-flow nasal cannula</span>.</p>",
     "questions": [
        {
            "q": "عيان بعد عملية كبيرة عنده hypoxemia، والسبب في الأغلب residual effect من المخدر والمرخي. إيه التصرف الصح حسب الفصل؟",
            "opts": [
                "A. تكفي أكسجين بقناع بسيط وتستنى.",
                "B. Positive pressure ventilation، لأن السبب hypoventilation والأكسجين لوحده useless هنا.",
                "C. تبدأ high-flow nasal cannula وتقفل الموضوع.",
                "D. تستنى نتيجة الـ CT الأول."
            ],
            "ans": "B",
            "why": "الفصل بيقول إن سبب الـ hypoxia في الحالة دي هو hypoventilation، وإضافة الأكسجين useless فيها، واللي محتاج positive pressure ventilation لحد ما السبب يتشخص ويتعالج.",
            "others": [
                "A — القناع البسيط مفيد في مشاكل الـ diffusion، مش في الـ hypoventilation.",
                "C — الـ high-flow nasal cannula بند في تصعيد الأكسجين لمشاكل الـ diffusion، مش علاج الـ hypoventilation.",
                "D — الانتظار من غير دعم بيسيب العيان في hypoxia، والدعم مش متوقف على التصوير."
            ]
        },
        {
            "q": "عيان عنده respiratory acidosis وPaCO2 عالي، والـ imaging مافيهوش أي مشكلة parenchymal ولا pleural. أنهي استنتاج يتفق مع الـ keynote في الفصل؟",
            "opts": [
                "A. المشكلة في الأغلب parenchymal lung disease زي ARDS أو consolidation.",
                "B. فكر في alveolar hypoventilation أو advanced obstructive airway disorder، لأن أمراض الـ parenchymal بتبقى unlikely مع ارتفاع الـ CO2.",
                "C. ده shunt نموذجي، والـ shunt بيعمل hypercarbia دايمًا.",
                "D. مفيش داعي تدور على سبب، ابدأ أكسجين بقناع بسيط."
            ],
            "ans": "B",
            "why": "الـ keynote بيقول: أي وقت تلاقي increased CO2 مع respiratory acidosis، اشك في alveolar hypoventilation أو advanced obstructive airway disorder، وأمراض الـ parenchymal تبقى unlikely.",
            "others": [
                "A — الفصل بيستبعد أمراض الـ parenchymal في الوجود مع respiratory acidosis.",
                "C — الـ shunt بيعمل hypoxia بدون hypercarbia، لأن CO2 بينتشر 20 مرة أكتر من O2.",
                "D — respiratory acidosis مفيش مكان فيها لـ simple oxygen، والبداية noninvasive ventilation."
            ]
        },
        {
            "q": "عيان على الـ ventilator وعنده ARDS، وبقى فجأة عنده hypoxia شديدة وهبوط في الضغط. أنهي احتمال لازم تفكره فيه فورًا حسب الفصل؟",
            "opts": [
                "A. Tension pneumothorax، لأنها بتحصل في العيان المتنبب خصوصاً مع ARDS اللي ضغوط الشهيق عنده بتتجاوز الـ protective lung strategy.",
                "B. Bronchospasm، وده بيبان دايمًا بـ wheezy chest مش silent.",
                "C. Mucus plug، وده أول حاجة تتشخص بالـ bronchoscopy.",
                "D. Pulmonary embolism مستبعدة لأن العيان على ventilator."
            ],
            "ans": "A",
            "why": "الفصل بيحط tension pneumothorax وmassive pulmonary embolism كأسباب obstructive shock، وبيقول إن الـ tension pneumothorax ليها سيناريو خاص في العيان المتنبب، خصوصاً ARDS مع تجاوز الـ protective lung strategy.",
            "others": [
                "B — الفصل بيقول إن الـ severe bronchospasm ممكن تظهر بـ silent chest، فالقاعدة دي مش مطلقة.",
                "C — الـ mucus plug آخر احتمال في الترتيب، بعد التصوير واستبعاد الـ PE.",
                "D — الـ PE من الاحتمالات المطروحة، والـ bedside echocardiography ممكن تلقط الـ fatal PE."
            ]
        },
        {
            "q": "عيان عنده respiratory acidosis بسبب advanced obstructive lung disease. إيه أول خطوة في الدعم حسب الفصل؟",
            "opts": [
                "A. أكسجين بقناع بسيط.",
                "B. Non-invasive ventilation كخطوة أولى، ومفيش مكان لـ simple oxygen therapy.",
                "C. High-flow nasal cannula.",
                "D. ECMO على طول."
            ],
            "ans": "B",
            "why": "الفصل بيقول إن الـ advanced obstructive lung disease مع respiratory acidosis تبدأ بـ non-invasive ventilation، وإنه مفيش مكان لـ simple oxygen therapy.",
            "others": [
                "A — الفصل بينفي الـ simple oxygen في الـ respiratory acidosis.",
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
            "why": "الفصل بيقول إن إضافة الأكسجين خطوة مفيدة كبداية في العيان اللي عنده parenchymal lung pathology بتأثر على gas diffusion، لكنها useless في العيان اللي سبب الـ hypoxia عنده hypoventilation، واللي محتاج positive pressure ventilation لحد ما السبب يتشخص ويتعالج.",
            "others": [
                "A — السبب مختلف فالتعامل مختلف.",
                "C — مفيد في الـ parenchymal.",
                "D — العكس."
            ]
        },
        {
            "q": "عيان عنده hypoxia من غير hypercarbia. إيه التفسير زي ما الفصل بيقول؟",
            "opts": [
                "A. مشاكل الـ gas diffusion زي الـ shunt، لأن قدرة CO2 على الانتشار 20 ضعف O2، فمشاكل الانتشار بتبقى معاها hypocarbia بسبب زيادة respiratory rate.",
                "B. alveolar hypoventilation.",
                "C. advanced obstructive airway disease.",
                "D. massive dead space."
            ],
            "ans": "A",
            "why": "الـ keynote في الفصل إن مشاكل gas diffusion زي الـ shunt بتعمل hypoxia without hypercarbia لأن CO2 قدرته على الانتشار 20 مرة أكتر من O2، وعشان كده مشاكل الانتشار عادة بتبقى معاها hypocarbia بسبب زيادة respiratory rate.",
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
            "why": "الفصل بيقول أي وقت تلاقي increased CO2 مع respiratory acidosis، فكر في alveolar hypoventilation أو advanced obstructive airway disorder، وأمراض الـ parenchymal زي congestion وARDS وconsolidation والمشاكل pleural بتبقى unlikely.",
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
            "why": "الفصل بيقول إن الـ alveolar hypoventilation، سواء central أو peripheral respiratory depression، بتاخد invasive ventilation من الأول، لأنها emergency، ومفيش مكان لـ simple oxygen therapy ولا high-flow nasal cannula في المسار ده.",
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
            "q": "الـ basic rules التشخيصية في الفصل؟",
            "a": "أمراض الـ parenchymal والـ pleural عمرها ما تتشخص من غير imaging، والتقييم المثالي للـ acute respiratory failure لازم يشمل تصوير ويفضل CT مع ultrasound أو X-ray كبديل، والـ normal non-contrast imaging معناها سبب vascular أو acute airway pathology."
        }
    ],
     "audio": {
      "src": "audio/fa-ch3.mp3",
      "dur": "19:50",
      "title": "3. Respiratory failure: physiology and initial management",
      "desc": "الفصل كامل بالصوت"
     }
    },
    {
     "id": "ch4",
     "n": 4,
     "en": "Management of critical respiratory emergencies",
     "ar": "إدارة الطوارئ التنفسية الحرجة",
     "html": "<h4 class=\"sh\">Acute severe asthma (status asthmaticus)</h4>\n<p><b class=\"num\">Step 1: immediate assessment</b>. قيّم شدة الحالة وعلامات الـ <span class=\"tm\">impending respiratory failure</span>، يعني الفشل التنفسي اللي جاي: <span class=\"tm\">severe dyspnea</span> أو عدم القدرة على الكلام، و <span class=\"tm\">RR</span> أكتر من 30 في الدقيقة، واستخدام <span class=\"tm\">accessory muscles</span>، و <span class=\"tm\">silent chest</span> يعني صدر ساكت، و<b class=\"num\">SpO2</b> أقل من ⁦90%⁩، و<b class=\"num\">rising PaCO2</b> اللي بيعمل <span class=\"tm\">respiratory acidosis</span>، وتغير في <span class=\"tm\">mental status</span>.</p>\n<p><b class=\"num\">Step 2: initial medical therapy</b>. الأكسجين مستهدف <b class=\"num\">SpO2</b> من 94 لـ ⁦98%⁩. والـ <span class=\"tm\">bronchodilators</span>: <b class=\"num\">nebulized short-acting β2 agonists</b>، بالـ <span class=\"tm\">nebulizer</span> 2.5 لـ 5 مجم كل 20 دقيقة، أو <span class=\"tm\">continuous nebulizer</span> 5 لـ 10 مجم في الساعة في الحالات الـ <span class=\"tm\">refractory</span>، أو <span class=\"tm\">metered-dose inhaler (MDI)</span> من 4 لـ 10 بخات في الساعة. و <span class=\"tm\">ipratropium bromide</span> ممكن يتضاف في الهجمات الشديدة 0.5 مجم كل 20 دقيقة. والـ <span class=\"tm\">systemic corticosteroids</span>: <span class=\"tm\">IV methylprednisolone</span> أو <span class=\"tm\">oral prednisone</span>.</p>\n<p><b class=\"num\">Step 3: adjunctive therapies</b> لو الاستجابة للعلاج الأولي مش كافية: <span class=\"tm\">IV magnesium sulfate</span> 2 جم، و <span class=\"tm\">ketamine</span> للـ <span class=\"tm\">sedation</span> والـ <span class=\"tm\">bronchodilation</span>، و <span class=\"tm\">epinephrine</span> لو في شك في <span class=\"tm\">anaphylaxis</span>.</p>\n<p><b class=\"num\">Step 4: escalation of respiratory support</b>. الـ <span class=\"tm\">non-invasive ventilation</span> عادةً <span class=\"tm\">not effective</span> في الربو، وممكن تتجرب بحذر في العيان المتعاون. ودواعي التنبيب: <span class=\"tm\">refractory hypoxemia</span> أو <span class=\"tm\">respiratory acidosis</span>، و <span class=\"tm\">respiratory exhaustion</span>، وتغير الـ <span class=\"tm\">mental status</span>، و <span class=\"tm\">hemodynamic instability</span>.</p>\n<p><b class=\"num\">Step 5: mechanical ventilation strategy</b>. الهدف الأساسي منع الـ <span class=\"tm\">dynamic hyperinflation</span>، يعني فرط الانتفاخ الديناميكي. والإعدادات: <span class=\"tm\">tidal volume</span> من 6 لـ 8 مل/كجم، و <span class=\"tm\">low respiratory rate</span>، و <span class=\"tm\">long expiratory time</span> بنسبة <span class=\"tm\">I:E</span> لحد 1:4، و <span class=\"tm\">minimal external PEEP</span>، وقبول <span class=\"tm\">permissive hypercapnia</span> بشرط إن الـ <span class=\"tm\">pH</span> 7.20 أو أكتر. وممكن تحتاج <span class=\"tm\">deep sedation</span> وأحيانًا <span class=\"tm\">neuromuscular blockade</span>.</p>\n<p><b class=\"num\">Step 6: rescue therapies</b> للحالات الـ <span class=\"tm\">refractory</span>: <span class=\"tm\">continuous ketamine infusion</span>، و <span class=\"tm\">extracorporeal membrane oxygenation (ECMO)</span>.</p>\n<h4 class=\"sh\">Acute exacerbation of COPD (AECOPD)</h4>\n<p><b class=\"num\">Step 1: initial assessment</b>. العلامات اللي بتقول إن التدهور شديد: <span class=\"tm\">marked dyspnea</span>، وزيادة <span class=\"tm\">work of breathing</span>، و <span class=\"tm\">hypoxemia</span>، و <span class=\"tm\">hypercapnia</span> مع <span class=\"tm\">respiratory acidosis</span>، وتغير في <span class=\"tm\">mental status</span>.</p>\n<p><b class=\"num\">Step 2: initial medical therapy</b>. الأكسجين <span class=\"tm\">controlled</span> مستهدف <b class=\"num\">SpO2</b> من 88 لـ ⁦92%⁩، والـ <b class=\"num\">higher SpO2</b> لازم تتجنب. والـ <span class=\"tm\">bronchodilators</span>: <b class=\"num\">short-acting β2 agonists</b> زي <span class=\"tm\">salbutamol</span>، بالـ <span class=\"tm\">nebulizer</span> 2.5 مجم كل 20 دقيقة لتلات جرعات وبعدها 2.5 مجم كل 4 ساعات، أو <span class=\"tm\">MDI</span> من 2 لـ 4 بخات كل 20 دقيقة وبعدها كل 4 ساعات. و <span class=\"tm\">short-acting anticholinergics</span> زي <span class=\"tm\">ipratropium</span> 0.5 مجم كل 4 لـ 6 ساعات. والـ <span class=\"tm\">systemic corticosteroids</span>: <span class=\"tm\">prednisone</span> 40 مجم يوميًا لمدة 5 أيام.</p>\n<p><b class=\"num\">Step 3: antibiotics</b>. دواعيه: زيادة <span class=\"tm\">sputum purulence</span> مع <span class=\"tm\">dyspnea</span>، أو زيادة حجم البلغم، أو لو العيان احتاج <span class=\"tm\">mechanical ventilation</span>. والميكروبات الشائعة: <span class=\"tm\">Haemophilus influenzae</span>، و <span class=\"tm\">Streptococcus pneumoniae</span>، و <span class=\"tm\">Moraxella catarrhalis</span>.</p>\n<p><b class=\"num\">Step 4: non-invasive ventilation</b>، وهي <span class=\"tm\">first-line support</span>. دواعيها: <span class=\"tm\">respiratory acidosis</span> بـ <span class=\"tm\">pH</span> 7.35 أو أقل مع <b class=\"num\">PaCO2</b> أكتر من 45، أو <span class=\"tm\">severe dyspnea</span> مع زيادة <span class=\"tm\">work of breathing</span>. وموانعها: عدم القدرة على حماية الـ <span class=\"tm\">airway</span>، أو <span class=\"tm\">severe agitation</span>، أو <span class=\"tm\">hemodynamic instability</span>.</p>\n<p><b class=\"num\">Step 5: indications for intubation</b>: فشل الـ <span class=\"tm\">NIV</span> في تصحيح الـ <span class=\"tm\">hypoxemia</span> أو الـ <span class=\"tm\">respiratory acidosis</span> أو زيادة <span class=\"tm\">work of breathing</span>، أو عيان <span class=\"tm\">uncooperative</span> أو <span class=\"tm\">unconscious</span>، أو <span class=\"tm\">cardiopulmonary arrest</span>.</p>\n<p><b class=\"num\">Step 6: mechanical ventilation strategy</b>. الهدف تقليل الـ <span class=\"tm\">air trapping</span> والـ <span class=\"tm\">dynamic hyperinflation</span>. والمبادئ: <span class=\"tm\">low respiratory rate</span>، و <span class=\"tm\">tidal volume</span> من 6 لـ 8 مل/كجم، و <span class=\"tm\">prolonged expiratory time</span>، و <span class=\"tm\">moderate external PEEP</span>، وقبول <span class=\"tm\">permissive hypercapnia</span> بشرط <span class=\"tm\">pH</span> 7.20 أو أكتر.</p>\n<h4 class=\"sh\">Management of ARDS</h4>\n<p>الـ <span class=\"tm\">ARDS</span> بيمشي على مسار من خمس خطوات، وأول خطوة هي الـ <span class=\"tm\">basic management</span>. لو العيان <span class=\"tm\">improving</span> يبقى تتابع وتخطط لتقليل الدعم. ولو <span class=\"tm\">not improving</span> تسأل السؤال التاني: هل في <span class=\"tm\">asynchrony</span>؟</p>\n<p>الـ <b class=\"num\">Box 1: basic management</b>: <span class=\"tm\">conservative fluid management</span>، و <span class=\"tm\">TV</span> من 4 لـ 8 مل/كجم مع <span class=\"tm\">PP</span> أقل من 30 سم ماء، و <span class=\"tm\">driving pressure</span> أقل من 15 سم ماء، وضبط الـ <span class=\"tm\">PEEP</span> بجداول <b class=\"num\">PEEP/FiO2</b> أو بـ <span class=\"tm\">lung mechanics</span>، وفي الـ <span class=\"tm\">asymmetrical consolidation</span> تفكر تنيم العيان على الـ <span class=\"tm\">dependent position</span> للرئة السليمة.</p>\n<p>لو في <span class=\"tm\">asynchrony</span>، الـ <b class=\"num\">Box 2</b> بيقول: <span class=\"tm\">deep sedation</span>، وحسب النوع: <span class=\"tm\">auto-trigger</span> تعالج بفحص الـ <span class=\"tm\">sensitivity</span> وتنظيف الإفرازات، و <span class=\"tm\">ineffective trigger</span> تفحص الـ <span class=\"tm\">sensitivity</span> والـ <span class=\"tm\">auto-PEEP</span>، و <span class=\"tm\">double triggering</span> تزيد الـ <span class=\"tm\">TV</span> أو وقت الشهيق، و <span class=\"tm\">air hunger</span> تختار <span class=\"tm\">variable flow</span> أو <span class=\"tm\">autoflow</span> أو تزود تدفق الشهيق. وبعد كده تسأل: هل في <span class=\"tm\">severe ARDS</span> بـ <span class=\"tm\">PF ratio</span> أقل من 150 أو <span class=\"tm\">pH</span> أقل من 7.25؟ لو لأ، تفضل تتابع. ولو أيوه، تفكر في <span class=\"tm\">non-parenchymal pathology</span> زي <span class=\"tm\">PE</span> أو مشكلة في الـ <span class=\"tm\">airway</span>.</p>\n<p>والـ <b class=\"num\">Box 3: additional therapy</b>: الـ <span class=\"tm\">prone position</span> من 16 لـ 20 ساعة في اليوم، وتتوقف لما <span class=\"tm\">PF ratio</span> يبقى أكتر من 150 على <b class=\"num\">FiO2</b> 0.6 أو أقل و <span class=\"tm\">PEEP</span> 10 أو أقل في وضع الاستلقاء. والـ <span class=\"tm\">paralysis</span> في حالات الـ <span class=\"tm\">marked asynchrony</span> رغم الـ <span class=\"tm\">deep sedation</span>، ومش روتيني، ويبدأ <span class=\"tm\">boluses</span> ولو مش كافي يتحول لـ <span class=\"tm\">infusion</span>، ويحاول يوقفه في خلال 48 ساعة. والـ <span class=\"tm\">higher PEEP</span> أعلى من جدول <b class=\"num\">PEEP/FiO2</b> بـ 4 لـ 6 سم ماء ممكن يتجرب ومش في الـ <span class=\"tm\">guidelines</span>. وزيادة نسبة <span class=\"tm\">I:E</span> ممكن تتجرب ومش في الـ <span class=\"tm\">guidelines</span>. والـ <span class=\"tm\">lung recruitment manoeuvre</span> اتوصت ضده في <b class=\"num\">ESICM 2023</b>. والـ <span class=\"tm\">inhaled nitric oxide</span> يتجرب لو <span class=\"tm\">PF ratio</span> أقل من 100 وكل العلاجات التانية فشلت.</p>\n<p>وبعد الـ <span class=\"tm\">additional therapy</span>: لو <span class=\"tm\">improving</span> تتابع وتخطط لتقليل الدعم، ولو <span class=\"tm\">not improving</span> تروح لمعايير الـ <span class=\"tm\">ECMO</span>: <span class=\"tm\">PF ratio</span> أقل من 80 لمدة 6 ساعات، أو <span class=\"tm\">PF ratio</span> أقل من 50 لمدة 3 ساعات.</p>",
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
       "why": "الفصل بيحدد في الربو الحاد هدف SpO2 من 94 لـ ⁦98%⁩، والمدى 88 لـ ⁦92%⁩ هو بتاع الـ AECOPD مش الربو.",
       "others": [
        "A — ده هدف الـ controlled oxygen therapy في تدهور الـ COPD.",
        "C — مفيش نص على هدف فوق ⁦99%⁩ في الفصل.",
        "D — الفصل بيحدد هدف رقمي لكل حالة، مش إحساس."
       ]
      },
      {
       "q": "عيان عنده acute severe asthma واتنبط. أنهي إعدادات متنفس تتفق مع Step 5 في الفصل؟",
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
       "q": "عيان عنده AECOPD، الـ pH 7.28 والـ PaCO2 62، وصاحي ومتعاون وضغطه مستقر. إيه الخطوة اللي الفصل بيعتبرها first-line support؟",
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
       "q": "عيان عنده ARDS على المتنفس، والـ PF ratio 70 لمدة 6 ساعات، وكل العلاجات الإضافية اتعملت ومفيش تحسن. إيه اللي الفصل بيقول عليه في المرحلة دي؟",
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
        "D — الـ PEEP جزء من الـ basic management، وبيتضبط بجداول PEEP/FiO2 أو mechanics الرئة."
       ]
      }
     ],
     "audio": {
      "src": "audio/fa-ch4.mp3",
      "dur": "13:23",
      "title": "4. Management of critical respiratory emergencies",
      "desc": "الفصل كامل بالصوت"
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
      "desc": "الفصل كامل بالصوت"
     },
     "html": "<h4 class=\"sh\">High-flow nasal cannula: الفسيولوجيا والمزايا</h4>\n<p>الـ <span class=\"tm\">high-flow nasal cannula</span>، يعني الكانيولا الأنفية عالية التدفق، أساسها توصيل الأكسجين بتدفق غازي عالي <b class=\"num\">30 لتر في الدقيقة أو أكتر</b>، ولحد <b class=\"num\">60 لـ 80 لتر في الدقيقة</b>، بنسبة <b class=\"num\">FiO2</b> ثابتة من <b class=\"num\">0.21</b> لـ <b class=\"num\">1.0</b>. والتسخين لحرارة <b class=\"num\">34 لـ 37 درجة</b> والـ <span class=\"tm\">humidification</span>، يعني الترطيب، ضروريين في التدفق العالي ده عشان التوصيل يبقى مريح للعيان.</p>\n<p>ومزايا التدفق العالي ستة: بيسمح بتوصيل الـ <b class=\"num\">FiO2</b> المطلوب فعليًا، لأن التدفق بيكون أعلى من <span class=\"tm\">inspiratory peak flow</span> بتاع العيان. وبيعمل <span class=\"tm\">PEEP</span> بسيط غير قابل للتعديل، وأعلى شوية لو الفم مقفول، بمقدار <b class=\"num\">0.5 لـ 0.7 سم ماء لكل 10 لتر/دقيقة تدفق</b>. وبيقلل <span class=\"tm\">work of breathing</span> عن طريق <span class=\"tm\">washout</span> للـ <span class=\"tm\">dead space</span> في المسلك الهوائي العلوي أثناء الزفير، فبيبقى في غاز جديد بنسبة <b class=\"num\">FiO2</b> مضبوطة في بداية كل شهيق. وبيقلل <span class=\"tm\">respiratory rate</span>، لأن التدفق العالي بيعمل تأثير مقاومة على الزفير فيطوّله. ويساعد في <span class=\"tm\">mucociliary clearance</span> للإفرازات بالغاز المرطّب. وسهل التطبيق، وعادةً بيسبب <span class=\"tm\">minimal discomfort</span> مقارنة بالـ <span class=\"tm\">non-invasive ventilation</span>.</p>\n<p><span class=\"tm\">إزاي تظبط الـ HFNC؟</span> التدفق الأولي <b class=\"num\">40 لـ 60 لتر/دقيقة</b> وبعدها تعدل حسب <span class=\"tm\">RR</span> / <span class=\"tm\">work of breathing</span>. والـ <b class=\"num\">FiO2</b> الأولي <b class=\"num\">80 لـ ⁦100%⁩</b> وبعدها تعدل حسب <b class=\"num\">SpO2</b>. وتعيد التقييم على: <b class=\"num\">SpO2</b>، و <span class=\"tm\">RR</span> أكتر من 30 في الدقيقة، وعلامات <span class=\"tm\">fatigue</span>. وفي <span class=\"tm\">ROX index</span>: بيتحسب <b class=\"num\">(SpO2/FiO2)/RR</b>، زي (100/0.21)/15 = 31.7. وتفسيره: <span class=\"tm\">ROX</span> أكتر من <b class=\"num\">4.88</b> يعني <span class=\"tm\">HFNC</span> ناجحة، و <span class=\"tm\">ROX</span> أقل من <b class=\"num\">3.85</b> يعني خطر <span class=\"tm\">failure</span>.</p>\n<h4 class=\"sh\">CPAP والـ PEEP</h4>\n<p>الـ <span class=\"tm\">CPAP</span> طريقة تنفسية <span class=\"tm\">noninvasive</span> بيعيش فيها العيان على مستوى ضغط موجب ثابت أثناء الشهيق والزفير. وممكن تتقدم بـ <span class=\"tm\">ICU ventilators</span> أو بـ <span class=\"tm\">continuous-flow open circuits</span>.</p>\n<p>والـ <span class=\"tm\">PEEP</span> مش ليه تأثير مباشر على التهوية، لكن بيساعدها بشكل غير مباشر بخمس mechanisms: موازنة الحمل الميكانيكي الناتج عن <span class=\"tm\">residual end-expiratory alveolar pressure</span>، يعني <span class=\"tm\">dynamic hyperinflation</span> أو <span class=\"tm\">intrinsic PEEP</span> في تدهور الـ <span class=\"tm\">COPD</span>. وتقليل <span class=\"tm\">atelectasis</span> خصوصًا بعد جراحات البطن أو الصدر. وعمل <span class=\"tm\">mechanical stent</span> بيحافظ على انفتاح المسلك الهوائي العلوي زي <span class=\"tm\">OSA</span>. وتوفير ضغط خارجي <span class=\"tm\">threshold</span> يتغلب على <span class=\"tm\">critical opening pressure</span> للمسالك الهوائية زي عيان السمنة. وتسهيل <span class=\"tm\">alveolar recruitment</span> وده بيحسن الأكسجة في العيان اللي عنده <span class=\"tm\">hypoxemia</span> بسبب فقد <span class=\"tm\">aerated alveoli</span> زي الالتهاب الرئوي والـ <span class=\"tm\">ARDS</span>.</p>\n<p>وفي عيان <span class=\"tm\">left ventricular dysfunction</span> للـ <span class=\"tm\">PEEP</span> فوائد إضافية: بيزود الضغط داخل الصدر فبيقلل <span class=\"tm\">preload</span> وبيقلل <span class=\"tm\">work of breathing</span>، وبيقلل <span class=\"tm\">afterload</span> على البطين الشمال لأن تقلبات الضغط السلبي داخل الصدر اللي بتعملها عضلات التنفس بتقل. والفوايد دي <span class=\"tm\">negligible</span> في القلب الطبيعي، لكن <span class=\"tm\">PEEP</span> فعّال في <span class=\"tm\">cardiogenic pulmonary edema</span>.</p>\n<p>ومن عيوب الـ <span class=\"tm\">PEEP</span>: لو استخدمته لتحسين الأكسجة، لازم تقدّر تأثيره على <span class=\"tm\">work of breathing</span>، لأن <span class=\"tm\">excessive PEEP</span> بيعمل <span class=\"tm\">hyperinflation</span> وبيقلل كفاءة انقباض الحجاب الحاجز. ومن دواعي الـ <span class=\"tm\">CPAP</span> من غير تهوية بضغط موجب: <span class=\"tm\">obstructive sleep apnea</span>.</p>\n<h4 class=\"sh\">Non-invasive ventilation (NIV)</h4>\n<p><span class=\"tm\">الدواعي الأساسية</span>: <span class=\"tm\">acidotic hypercapnic ventilatory failure</span> زي تدهور الـ <span class=\"tm\">COPD</span>، و <span class=\"tm\">mild ARDS</span>، و <span class=\"tm\">cardiogenic pulmonary edema</span>، وممكن تستخدم بعد <span class=\"tm\">extubation</span> للعيان عالي المخاطر خصوصًا الـ <b class=\"num\">CO2 retainers</b>.</p>\n<p><span class=\"tm\">الموانع</span>: الحاجة الفورية للتنبيب بسبب <span class=\"tm\">hypoventilation</span>، أو <span class=\"tm\">severe hemodynamic instability</span>، أو <span class=\"tm\">severe hypoxemia</span> زي <span class=\"tm\">advanced ARDS</span>، أو عدم القدرة على حماية الـ <span class=\"tm\">airway</span> من الـ <span class=\"tm\">aspiration</span> في عيان وعيه مضطرب أو عنده أعراض <span class=\"tm\">bulbar</span>.</p>\n<p><span class=\"tm\">إزاي تظبط المتنفس للـ NIV؟</span> في الـ <span class=\"tm\">mode</span>: لو في <span class=\"tm\">respiratory acidosis</span> ابدأ <span class=\"tm\">BiPAP</span> بـ <span class=\"tm\">driving pressure</span> ابتدائي <b class=\"num\">10 لـ 12 سم ماء</b>، و<b class=\"num\">PEEP 5 سم ماء</b>، و<b class=\"num\">backup RR 10 لـ 16</b>، وبعدها عدّل الـ <span class=\"tm\">driving pressure</span> حسب الـ <span class=\"tm\">pH</span>. ولو في <span class=\"tm\">hypoxia</span> بس من غير <span class=\"tm\">respiratory acidosis</span> ابدأ <span class=\"tm\">CPAP</span> من <b class=\"num\">5 لـ 10 سم ماء</b>، ولو الـ <span class=\"tm\">hypoxia refractory</span> تصعّد للـ <span class=\"tm\">BiPAP</span>.</p>\n<p>والـ <span class=\"tm\">oxygen</span>: عدّل الـ <b class=\"num\">FiO2</b> عشان توصل <b class=\"num\">SpO2</b> أكتر من <b class=\"num\">⁦94%⁩</b>، أو <b class=\"num\">88 لـ ⁦92%⁩</b> في <b class=\"num\">chronic CO2 retainers</b>. والـ <span class=\"tm\">monitoring</span>: <span class=\"tm\">RR</span>، وعلامات <span class=\"tm\">fatigue</span>، و<b class=\"num\">SpO2</b>، و <span class=\"tm\">pH</span>، ومستوى الوعي، وراحة العيان.</p>\n<p><span class=\"tm\">علامات الفشل</span>: سوء الأكسجة، وسوء <span class=\"tm\">respiratory acidosis</span>، وفشل <span class=\"tm\">CVS</span> أو <span class=\"tm\">CNS</span>، وهياج العيان أو عدم تحمله. و <span class=\"tm\">note</span> مهم: الـ <span class=\"tm\">NIV</span> الناجحة معناها إنك تقدر تطبق الماسك على العيان <b class=\"num\">4 لـ 6 ساعات</b> وتفصله <b class=\"num\">2 لـ 4 ساعات</b>. ولو مش قادر تفصله بانتظام، لازم تنتقل للـ <span class=\"tm\">invasive ventilation</span>.</p>\n<h4 class=\"sh\">Invasive mechanical ventilation ودواعيها</h4>\n<p>الدواعي تلاتة: <span class=\"tm\">respiratory failure</span> بـ <span class=\"tm\">hypoxemia</span> (<b class=\"num\">PaO2</b> أقل من 60 مم زئبق)، أو <span class=\"tm\">excessive work of breathing</span>، أو <span class=\"tm\">hypercapnia</span> مع <span class=\"tm\">acidosis</span> مش بتستجيب للدعم التنفسي غير الجائر. و <span class=\"tm\">airway protection</span> في اضطراب الوعي أو خطر <span class=\"tm\">aspiration</span> أو <span class=\"tm\">airway obstruction</span>. و <span class=\"tm\">profound CVS failure</span> لتقليل <span class=\"tm\">work of breathing</span> وتحسين توصيل الأكسجين.</p>\n<p>و<b class=\"num\">the 6-S approach</b> قايمة مراجعة للعيان المتنبب في الـ <span class=\"tm\">ICU round</span>، وبتقيّم انفتاح المسلك الهوائي، وتبادل الغازات، وmechanics الرئة والتوافق، وكفاية التهدئة، والأهلية للفطام. والستة بنود:</p>\n<ul>\n<li><span class=\"tm\">Suction</span>: التأكد من انفتاح الأنبوبة الرغامية والمسالك القريبة، بفحص <span class=\"tm\">TV</span> والـ <span class=\"tm\">auscultation</span> وعلامات <span class=\"tm\">airway obstruction</span>.</li>\n<li><span class=\"tm\">Saturation</span>: تقييم كفاية تبادل الغازات بـ <b class=\"num\">SpO2</b> و <span class=\"tm\">blood gases</span>.</li>\n<li><span class=\"tm\">Spirometry</span>: تقييم mechanics الرئة و <span class=\"tm\">work of breathing</span> بـ <span class=\"tm\">TV</span> / <span class=\"tm\">plateau pressure</span> / <span class=\"tm\">RR</span> / <span class=\"tm\">compliance</span> / <span class=\"tm\">resistance</span> والـ <span class=\"tm\">loops</span>.</li>\n<li><span class=\"tm\">Synchrony</span>: اكتشاف <span class=\"tm\">patient-ventilator asynchrony</span> بفحص <span class=\"tm\">flow</span> / <span class=\"tm\">pressure waveforms</span>.</li>\n<li><span class=\"tm\">Sedation</span>: أقل تهدئة ممكنة مع تحمل العيان للمتنفس، بضبط <span class=\"tm\">RASS</span> على <b class=\"num\">0 لـ -1</b>، و <span class=\"tm\">daily sedation vacation</span>، ومراجعة الأدوية والجرعات.</li>\n<li><span class=\"tm\">SBT</span>: الفطام لما ممكن، بفحص الأهلية وبدء <span class=\"tm\">SBT</span> والـ <span class=\"tm\">extubation</span> لو نجح.</li>\n</ul>\n<h4 class=\"sh\">تصنيف أنماط التهوية حسب نوع الشهيق</h4>\n<ul>\n<li><span class=\"tm\">Controlled mandatory ventilation (CMV)</span>: ممكن <span class=\"tm\">pressure</span> أو <span class=\"tm\">volume targeted</span>، وبيقدم نوع واحد من الشهيق هو <span class=\"tm\">mandatory breath</span>، بمعدل ثابت من غير أي فرصة للعيان إنه يبدأ شهيق، لأن مجهود العيان <span class=\"tm\">not sensed</span>. وعيوبه: مش مناسب للعيان غير المشلول بسبب <span class=\"tm\">marked asynchrony</span>، وبيحتاج <span class=\"tm\">dense sedation</span>، والمدة الطويلة بتعمل <span class=\"tm\">diaphragmatic weakness</span>.</li>\n<li><span class=\"tm\">Assisted controlled ventilation (AC)</span>: ممكن <span class=\"tm\">pressure</span> أو <span class=\"tm\">volume targeted</span>، وبيقدم نوعين من الشهيق، <span class=\"tm\">mandatory</span> / <span class=\"tm\">assisted</span>. بيضمن حد أدنى من الشهيق في الدقيقة وبيسمح للعيان إنه يبدأ أكتر، وبيضمن دعم كامل لكل شهيق، ومناسب جدًا لعيان الـ <span class=\"tm\">respiratory failure</span>. وعيوبه: ممكن يعمل <span class=\"tm\">hyperventilation</span> في العيان اللي معدل تنفسه عالي زي العيان العصبي، وبيحتاج <span class=\"tm\">dense sedation</span>، والمدة الطويلة بتعمل <span class=\"tm\">diaphragmatic weakness</span>.</li>\n<li><span class=\"tm\">Synchronized intermittent mandatory ventilation (SIMV)</span>: بيقدم تلات أنواع من الشهيق، <span class=\"tm\">mandatory</span> / <span class=\"tm\">assisted</span> / <span class=\"tm\">spontaneous</span>، وبيضمن حد أدنى في الدقيقة وبيسمح بشهيق إضافي، وده مناسب للعيان العصبي، لأن العيان لو معدل تنفسه عالي معظم الشهيق الإضافي هيبقى <span class=\"tm\">spontaneous</span> مش <span class=\"tm\">assisted</span>، وده بيقلل احتمال الـ <span class=\"tm\">hyperventilation</span>. وعيوبه: مش مناسب لعيان الـ <span class=\"tm\">respiratory failure</span> اللي عنده <span class=\"tm\">work of breathing</span> عالي، وبيحتاج <span class=\"tm\">adequate sedation</span>، والمدة الطويلة بتعمل <span class=\"tm\">diaphragmatic weakness</span>.</li>\n<li><span class=\"tm\">Spontaneous mode</span> أو <span class=\"tm\">pressure support (PS)</span>: نوع واحد من الشهيق هو <span class=\"tm\">spontaneous</span>، وكل الشهيق بيبدأه العيان من غير حد أدنى لمعدل التنفس. مناسب للعيان اللي حالته بتتحسن واللي مخطط للفطام، وأقل الأنماط في احتياج الـ <span class=\"tm\">sedation</span> وأحسنها في <span class=\"tm\">synchronization</span>، وبيعمل تدريب لعضلات التنفس وبيقلل حدوث <span class=\"tm\">diaphragmatic dysfunction</span>. وعيبه: مش مناسب في <span class=\"tm\">severe respiratory failure</span> ولا في <span class=\"tm\">poor respiratory drive</span>.</li>\n</ul>\n<h4 class=\"sh\">تصنيف حسب الهدف: ضغط ولا حجم</h4>\n<ul>\n<li><span class=\"tm\">Pressure target</span>: ضغط ثابت و <span class=\"tm\">TV</span> متغير. ميزته ضغط ثابت وده بيقلل <span class=\"tm\">barotrauma</span>، وبيعوّض التسريبات الصغيرة، وتوافق أفضل. وخطره الأساسي <span class=\"tm\">hypoventilation</span> لو في زيادة في <span class=\"tm\">airway resistance</span> أو نقص في <span class=\"tm\">lung compliance</span>.</li>\n<li><span class=\"tm\">Volume target</span>: <span class=\"tm\">TV</span> ثابت وضغط متغير. ميزته <span class=\"tm\">guaranteed minute ventilation</span>، ومفيد لما تحتاج تحكم دقيق في التهوية زي <span class=\"tm\">metabolic acidosis</span>. وخطره الأساسي <span class=\"tm\">barotrauma</span> لو في نقص في <span class=\"tm\">compliance</span>.</li>\n<li>ونصيحة عامة: أي هدف تستخدمه، راقب المتغير غير المتحكم فيه، يعني راقب الـ <span class=\"tm\">TV</span> لما تستخدم <span class=\"tm\">PC mode</span>، وراقب ضغوط المسلك الهوائي لما تستخدم <span class=\"tm\">VC</span>.</li>\n</ul>\n<h4 class=\"sh\">إزاي تظبط المتنفس حسب المرض</h4>\n<ul>\n<li><span class=\"tm\">Restrictive lung disease</span>: المشاكل <span class=\"tm\">hypoxemia</span> / <span class=\"tm\">low compliance</span> اللي بتهيّئ لـ <span class=\"tm\">ventilator induced lung injury (VILI)</span>. الهدف تحسين الأكسجة وتجنب <span class=\"tm\">VILI</span>. والـ <span class=\"tm\">tidal volume</span> من <b class=\"num\">4 لـ 6 مل/كجم</b> وأقل شوية لو الـ <span class=\"tm\">compliance</span> واطية. والـ <span class=\"tm\">respiratory rate</span> من <b class=\"num\">18 لـ 20</b> في الدقيقة، وأعلى شوية لتعويض الـ <span class=\"tm\">TV</span> الواطي. ونسبة <span class=\"tm\">I:E</span> <b class=\"num\">1:2</b>، بوقت شهيق أطول نسبيًا لتحسين الأكسجة. والـ <span class=\"tm\">PEEP</span> <span class=\"tm\">moderate to high</span> من <b class=\"num\">8 لـ 15 سم ماء</b>. والـ <b class=\"num\">FiO2</b> أقل نسبة ممكنة عشان <b class=\"num\">SpO2</b> أكتر من <b class=\"num\">⁦92%⁩</b>. والضغوط: <span class=\"tm\">plateau pressure</span> أقل من <b class=\"num\">30 سم ماء</b> و <span class=\"tm\">driving pressure</span> أقل من <b class=\"num\">15 سم ماء</b>.</li>\n<li><span class=\"tm\">Obstructive lung disease</span>: المشاكل <span class=\"tm\">hypoxemia</span> / <span class=\"tm\">respiratory acidosis</span> / <span class=\"tm\">high airway resistance</span> اللي بتهيّئ لـ <span class=\"tm\">air trapping</span>. الهدف تحسين الأكسجة وطرد الـ <b class=\"num\">CO2</b> وتجنب الـ <span class=\"tm\">air trapping</span>. والـ <span class=\"tm\">tidal volume</span> من <b class=\"num\">6 لـ 8 مل/كجم</b>. والـ <span class=\"tm\">respiratory rate</span> من <b class=\"num\">12 لـ 16</b> في الدقيقة. ونسبة <span class=\"tm\">I:E</span> من <b class=\"num\">1:3 لـ 1:4</b>، بوقت زفير أطول نسبيًا للسماح بالزفير. والـ <span class=\"tm\">PEEP</span> <span class=\"tm\">low</span> يعني <b class=\"num\">5 سم ماء</b>، إلا لو في حاجة لتعويض الـ <span class=\"tm\">intrinsic PEEP</span>. والـ <b class=\"num\">FiO2</b> أقل نسبة ممكنة عشان <b class=\"num\">SpO2</b> من <b class=\"num\">88 لـ ⁦92%⁩</b>.</li>\n</ul>\n<h4 class=\"sh\">الفطام من التهوية الجائرة</h4>\n<p><span class=\"tm\">أهلية الـ spontaneous awakening trial</span>: تبادل غازات كافي بـ <span class=\"tm\">oxygen saturation</span> أكتر من <b class=\"num\">⁦92%⁩</b> على <b class=\"num\">FiO2</b> من <b class=\"num\">30 لـ ⁦40%⁩</b> و <span class=\"tm\">pH</span> طبيعي على أقل إعدادات للمتنفس. ومفيش علامات زيادة <span class=\"tm\">work of breathing</span>: <span class=\"tm\">RR</span> أقل من <b class=\"num\">30 لـ 35</b>، و <span class=\"tm\">rapid shallow breathing index</span> أقل من <b class=\"num\">100 لـ 105</b>، ومفيش استخدام لعضلات التنفس المساعدة. واستقرار <span class=\"tm\">CVS</span> بدون <span class=\"tm\">vasopressors</span> أو بجرعة واطية. وتحكم كافي في الـ <span class=\"tm\">primary pathology</span>. والـ <span class=\"tm\">CNS</span> صعب تقييمه بدقة والعيان مهدأ، لكن المتوقع إنه يبان وعي كويس و <span class=\"tm\">cough reflex</span> بعد وقف الـ <span class=\"tm\">sedation</span>. والإجراء: وقف الـ <span class=\"tm\">sedation</span> وراقب تحمل العيان.</p>\n<p><span class=\"tm\">الـ SBT</span>: الطرق إما <span class=\"tm\">pressure support ventilation</span> على أقل الإعدادات (<span class=\"tm\">PS</span> من <b class=\"num\">0 لـ 5 سم ماء</b> و <span class=\"tm\">PEEP</span> من <b class=\"num\">0 لـ 5 سم ماء</b>)، أو <span class=\"tm\">T-piece</span>. والمدة من <b class=\"num\">30 لـ 120 دقيقة</b>، والمدة الأطول غير مشجعة لأنها مرتبطة بـ <span class=\"tm\">respiratory fatigue</span> / <span class=\"tm\">weaning failure</span>. والمراقبة: تبادل الغازات بـ <span class=\"tm\">oxygen saturation</span> / <span class=\"tm\">pH</span>، و <span class=\"tm\">work of breathing</span> بـ <span class=\"tm\">RR</span> أقل من <b class=\"num\">35</b> ومن غير عضلات مساعدة، و <span class=\"tm\">CVS</span> بضغط ونبض مستقرين في حدود <b class=\"num\">⁦20%⁩</b> من الأساس، و <span class=\"tm\">CNS</span> بـ <span class=\"tm\">GCS</span> أكتر من <b class=\"num\">8</b> بعد وقف التهدئة مع <span class=\"tm\">cough reflex</span> كويس. وطرق جديدة: تقييم <span class=\"tm\">diaphragmatic excursion</span> بالـ <span class=\"tm\">ultrasound</span>، ولو أكتر من <b class=\"num\">2 سم</b> فالفطام في الأغلب ناجح.</p>\n<p><span class=\"tm\">الـ extubation</span>: الطريقة إما على <span class=\"tm\">ordinary oxygen mask</span> أو على <span class=\"tm\">non-invasive ventilation</span>، والأخيرة مشجعة في العيان اللي عنده ارتفاع مزمن في الـ <b class=\"num\">CO2</b> زي الـ <span class=\"tm\">COPD</span>. والمراقبة بنفس معايير الفطام. والفشل معناه علامات فشل <span class=\"tm\">respiratory</span> أو <span class=\"tm\">CVS</span> أو <span class=\"tm\">CNS</span>، وساعتها <span class=\"tm\">reintubation</span>.</p>\n<p><span class=\"tm\">نصايح إضافية أثناء الفطام</span>: اعمل <span class=\"tm\">cuff leak test</span> في العيان اللي عنده <span class=\"tm\">deemed airway edema</span>، ولو النتيجة موجبة أجّل الفطام وادّي <span class=\"tm\">steroids</span> ليوم واحد، ويفضل <b class=\"num\">100 مجم solumedrol كل 6 ساعات</b>. ويفضل تتأكد إن الرئة <span class=\"tm\">dry</span> قبل الفطام بـ <span class=\"tm\">lung ultrasound</span> / <span class=\"tm\">BNP</span> والـ <span class=\"tm\">auscultation</span> وغياب علامات <span class=\"tm\">generalized edema</span> / <span class=\"tm\">negative fluid balance</span>، ولو في شك في رئة مبللة ادّي <span class=\"tm\">diuretics</span> وفكر تأجل الفطام. ولو فشل الـ <span class=\"tm\">extubation</span>، تروح على طول للـ <span class=\"tm\">invasive ventilation</span>، ومتبدأش بـ <span class=\"tm\">NIV</span> في عيان عنده فشل واضح بعد الـ <span class=\"tm\">extubation</span>. وعمرك ما تفطم عيان عنده <span class=\"tm\">poor cough reflex</span>، خصوصًا لو الـ <span class=\"tm\">primary pathology</span> عصبي.</p><h4 class=\"sh\">مشاكل mechanics الرئة والـ asynchrony الشائعة</h4>\n<p>الجدول الأخير في الفصل بيجمع ست مشاكل بتقابلك على المتنفس، ولكل واحدة <span class=\"tm\">features</span> على الـ <span class=\"tm\">waveform</span>، و <span class=\"tm\">cause</span>، و <span class=\"tm\">treatment</span>.</p>\n<ul>\n<li><span class=\"tm\">Increased peak airway pressure</span>: السبب زيادة <span class=\"tm\">airway resistance</span>، والعلاج علاج السبب زي الـ <span class=\"tm\">suction</span>.</li>\n<li><span class=\"tm\">Increased plateau airway pressure</span>: السبب نقص <span class=\"tm\">lung compliance</span> مع أو من غير زيادة <span class=\"tm\">airway resistance</span>، والعلاج علاج السبب.</li>\n<li><span class=\"tm\">Air-trapping</span> يعني <span class=\"tm\">intrinsic PEEP</span> أو <span class=\"tm\">dynamic hyperinflation</span>: السبب زيادة <span class=\"tm\">airway resistance</span> اللي بتعمل <span class=\"tm\">incomplete expiration</span> مع زيادة <span class=\"tm\">RR</span>، والإدارة: علاج السبب، وتحسين الـ <span class=\"tm\">sedation</span>، وتطويل <span class=\"tm\">expiratory time</span>، وتطبيق <span class=\"tm\">extrinsic PEEP</span>.</li>\n<li><span class=\"tm\">Ineffective triggering</span>: السبب <span class=\"tm\">excessive sedation</span> أو <span class=\"tm\">weakness</span> أو <span class=\"tm\">auto-PEEP</span> أو <span class=\"tm\">high set trigger</span>، والعلاج تحسين الـ <span class=\"tm\">sedation</span> وإدارة الـ <span class=\"tm\">auto-PEEP</span> وضبط إعداد الـ <span class=\"tm\">trigger</span>.</li>\n<li><span class=\"tm\">Flow starvation</span> يعني <span class=\"tm\">air hunger</span>: السبب إن <span class=\"tm\">inspiratory flow</span> مش كافي لطلب العيان، وده بيبان كـ <span class=\"tm\">concave pressure-time curve</span>، والعلاج زيادة الـ <span class=\"tm\">tidal volume</span> أو الـ <span class=\"tm\">flow</span>، أو التحويل لـ <span class=\"tm\">pressure mode</span>.</li>\n<li><span class=\"tm\">Double cycling</span> بسبب <span class=\"tm\">early cycling</span> يعني <span class=\"tm\">breath stacking</span>: السبب إن مجهود الشهيق بيستمر بعد وقت الشهيق المضبوط فيطلع شهيق تاني من غير زفير، والعلاج زيادة <span class=\"tm\">TV</span> أو <span class=\"tm\">inspiratory time</span>، والتفكير في التحويل لـ <span class=\"tm\">PSV</span>، والتفكير في <span class=\"tm\">paralysis</span>.</li>\n</ul>",
     "questions": [
      {
       "q": "عيان عنده COPD exacerbation مع respiratory acidosis، واتقرر NIV. إيه إعداد البداية اللي الفصل بيقوله؟",
       "opts": [
        "A. CPAP 10 سم ماء بس، من غير BiPAP.",
        "B. BiPAP بـ driving pressure من 10 لـ 12 سم ماء، وPEEP 5 سم ماء، وbackup RR من 10 لـ 16، وبعدها تعدّل الـ driving pressure حسب الـ pH.",
        "C. BiPAP بـ driving pressure 25 سم ماء من الأول.",
        "D. مفيش إعداد محدد، المهم إن العيان يتحمل الماسك."
       ],
       "ans": "B",
       "why": "الفصل بيقول: لو في respiratory acidosis، ابدأ BiPAP بـ driving pressure 10-12 سم ماء و PEEP 5 سم ماء و backup RR 10-16، وبعدها عدّل الـ driving pressure حسب الـ pH.",
       "others": [
        "A — الـ CPAP لوحده بيبدأ بيه العيان اللي عنده hypoxia من غير acidosis، ومش هو السيناريو هنا.",
        "C — الـ 25 سم ماء أعلى بكتير من البداية اللي الفصل بيحددها.",
        "D — الفصل بيحدد إعدادات بداية وأرقام واضحة، مش مبدأ عام."
       ]
      },
      {
       "q": "عيان على المتنفس ومعدل تنفسه عالي، وفي double triggering على الـ waveform. إيه التصرف حسب Box 2 في الفصل؟",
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
       "q": "عيان عنده obstructive lung disease على المتنفس. أنهي إعدادات تتفق مع جدول الفصل؟",
       "opts": [
        "A. TV 4-6 مل/كجم، RR 18-20، I:E 1:2، PEEP 8-15 سم ماء، و SpO2 هدف أكتر من ⁦92%⁩.",
        "B. TV 6-8 مل/كجم، RR 12-16، I:E من 1:3 لـ 1:4، PEEP 5 سم ماء إلا لو في حاجة لتعويض intrinsic PEEP، و SpO2 من 88 لـ ⁦92%⁩.",
        "C. TV 10 مل/كجم، RR 20، I:E 1:1، PEEP عالي.",
        "D. مفيش فرق بين المريض الانسدادي والتقييدي في الإعدادات."
       ],
       "ans": "B",
       "why": "جدول الفصل للـ obstructive: TV 6-8 مل/كجم، RR 12-16، I:E من 1:3 لـ 1:4 لوقت زفير أطول، PEEP واطي 5 سم ماء إلا لو محتاج تعويض الـ intrinsic PEEP، و SpO2 من 88 لـ ⁦92%⁩.",
       "others": [
        "A — دي إعدادات الـ restrictive lung disease بالحرف.",
        "C — TV عالي و I:E 1:1 بيزودوا الـ air trapping.",
        "D — الفصل بيعرض جدولين مختلفين تمامًا للمرضين."
       ]
      },
      {
       "q": "عيان متنبب، والـ SBT نجح بعد 45 دقيقة، بس عنده deemed airway edema. إيه اللي الفصل بيقوله قبل الفطام؟",
       "opts": [
        "A. افطم على طول، والـ cuff leak مش مهم.",
        "B. اعمل cuff leak test، ولو موجبة أجّل الفطام وادّي steroids ليوم واحد، يفضل 100 مجم solumedrol كل 6 ساعات.",
        "C. ابدأ NIV فورًا بعد الفطام حتى لو في فشل واضح.",
        "D. استنى أسبوع قبل أي محاولة فطام."
       ],
       "ans": "B",
       "why": "من النصايح الإضافية أثناء الفطام: اعمل cuff leak test في العيان اللي عنده deemed airway edema، ولو موجبة أجّل الفطام وادّي steroids ليوم واحد، يفضل 100 مجم solumedrol كل 6 ساعات.",
       "others": [
        "A — الفصل بيطلب الـ cuff leak test صريحًا في الحالة دي.",
        "C — الفصل بيقول لو فشل الـ extubation تروح على طول للـ invasive ventilation، ومتبدأش NIV في فشل واضح بعد الـ extubation.",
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
      "desc": "الفصل كامل بالصوت"
     },
     "html": "<h4 class=\"sh\">مسار الـ MINUTES في أول 30 دقيقة</h4>\n<p>في الـ <span class=\"tm\">undifferentiated shock</span>، يعني الصدمة قبل ما نوعها يتحدد، في مسار واحد بيتعمل مهما كان السبب، ولازم يخلص في أول <b class=\"num\">30 دقيقة</b> من لحظة التعرف على الصدمة، وبيتلخص في كلمة <span class=\"tm\">MINUTES</span>:</p>\n<ul>\n<li><span class=\"tm\">M</span>: <span class=\"tm\">Maintain the ABC</span>، مع <span class=\"tm\">compress major bleeding</span> / <span class=\"tm\">decompress tension pneumothorax</span>.</li>\n<li><span class=\"tm\">IN</span>: <span class=\"tm\">Infuse vasopressors</span> و/أو <span class=\"tm\">fluids</span>.</li>\n<li><span class=\"tm\">IN</span>: <span class=\"tm\">Investigate</span> بتحاليل بسيطة، <span class=\"tm\">ABG</span> / <span class=\"tm\">HB</span>.</li>\n<li><span class=\"tm\">U</span>: <span class=\"tm\">Ultrasound</span> لتحديد نوع الصدمة.</li>\n<li><span class=\"tm\">TE</span>: <span class=\"tm\">Treat the etiology</span>، يعني عالج السبب.</li>\n<li><span class=\"tm\">S</span>: <span class=\"tm\">Stabilize</span> باقي أعضاء الجسم.</li>\n</ul>\n<h4 class=\"sh\">التعرف على الصدمة</h4>\n<p>علامات <span class=\"tm\">poor systemic perfusion</span> السريرية بتتشاف من تلات شبابيك: المخ (<span class=\"tm\">mental status</span>)، والكلى (<span class=\"tm\">urine output</span>)، والأهم الجلد. وعلامات تانية: <span class=\"tm\">prolonged capillary refill time</span> أكتر من <b class=\"num\">3 ثواني</b>، و <span class=\"tm\">shock index</span> وهو <span class=\"tm\">heart rate</span> مقسوم على <span class=\"tm\">systolic arterial blood pressure</span>، ولما يبقى <b class=\"num\">0.7 لـ 0.8</b> أو أكتر.</p>\n<p>و <span class=\"tm\">serum lactate</span> هو الـ <span class=\"tm\">gold standard</span> في تعريف الصدمة، لكن لازم تفتكر إن <span class=\"tm\">hyperlactatemia</span> ممكن تبقى موجودة في حالات تانية، زي <span class=\"tm\">convulsions</span> / <span class=\"tm\">liver failure</span>.</p>\n<h4 class=\"sh\">M — الحفاظ على الـ ABC (الدقيقة صفر)</h4>\n<p>في الدقيقة صفر في مهمتين. الأولى توفير <span class=\"tm\">basic and advanced life support</span> لو محتاج، يعني تأمين <span class=\"tm\">airway patency</span> / <span class=\"tm\">adequate ventilation</span> ووجود <span class=\"tm\">central pulse</span>. والتانية، وهي الأولوية بعد كده: تحديد وعلاج فوري للأسباب <span class=\"tm\">rapidly fatal</span> للصدمة، زي <span class=\"tm\">compression of external bleeding</span> / <span class=\"tm\">needle decompression of tension pneumothorax</span>.</p>\n<h4 class=\"sh\">IN — Vasopressors والـ fluids (من 0 لـ 10 دقايق)</h4>\n<p>بعد تقييم الـ <span class=\"tm\">ABC</span>، الهدف الأساسي إنقاذ العيان هو إرجاع <span class=\"tm\">vital organ perfusion</span>. و <span class=\"tm\">infuse</span> معناها ضخ <span class=\"tm\">vasopressors</span> و/أو <span class=\"tm\">fluids</span> في خلال دقايق.</p>\n<p>وفي سؤال <span class=\"tm\">fluids</span> ولا <span class=\"tm\">vasopressors</span>؟ الفصل بيقول إن بدء وربما تصعيد الـ <span class=\"tm\">vasopressors</span> في أول <b class=\"num\">5 دقايق</b> لحد ما السبب والنوع يتحدد قرار معقول لتجنب <span class=\"tm\">organ damage</span>. ورغم إن <span class=\"tm\">fluid infusion</span> هي خط العلاج الأول لما يكون <span class=\"tm\">fluid deficit</span> واضح، الأدلة بتزيد على إن بدء الـ <span class=\"tm\">vasopressors</span> بدري آمن للحفاظ على <span class=\"tm\">tissue perfusion</span> وتحسين <span class=\"tm\">venous return</span>. وأهم من كده: <span class=\"tm\">excessive vasodilatation</span> هي الـ <span class=\"tm\">most common pathophysiology</span> للصدمة، ودي محتاجة <span class=\"tm\">vasopressor therapy</span>.</p>\n<p><span class=\"tm\">إمتى الـ vasopressors تبقى هي خط العلاج الأساسي؟</span> لو في <span class=\"tm\">clear fluid congestion</span> / <span class=\"tm\">edema</span> أو <span class=\"tm\">hypoxia</span>. أو لو نوع الصدمة واضح <span class=\"tm\">obstructive</span> أو <span class=\"tm\">cardiogenic</span>. أو لو <span class=\"tm\">hypotension</span> عميق وجاد ومفيش وقت تصححه بالسوائل. أو لو <span class=\"tm\">diastolic blood pressure</span> أقل من <b class=\"num\">40 مم زئبق</b> أو <span class=\"tm\">diastolic shock index</span> <b class=\"num\">3</b> أو أكتر. أو لو العيان خد بالفعل <b class=\"num\">30 مل/كجم</b> من غير تحسن ومن غير <span class=\"tm\">clear fluid loss</span>. أو لو في <span class=\"tm\">active uncontrolled bleeding</span> والعيان خد بالفعل <b class=\"num\">1.5 لتر crystalloids</b>، وفي الحالة دي السوائل الزيادة بتعمل <span class=\"tm\">dilutional coagulopathy</span> ومش بتحسن <span class=\"tm\">oxygen delivery</span>، فالدعم الأساسي يبقى <span class=\"tm\">vasopressors</span> / <span class=\"tm\">blood products</span> ومش crystalloids أكتر.</p>\n<p>وبالنسبة للـ <span class=\"tm\">vasopressors</span>: النوع، الخط الأول في أغلب عيان الصدمة هو <span class=\"tm\">norepinephrine</span>. والمسار، ممكن تبدأ <span class=\"tm\">peripherally</span> بتخفيف واطي من غير ما تضيع وقت في <span class=\"tm\">central venous catheter</span>. والهدف، <span class=\"tm\">MAP</span> <b class=\"num\">65 مم زئبق</b> أو أكتر هدف مناسب في مرحلة الإنقاذ الأولى في معظم أنواع الصدمة، أما في <span class=\"tm\">hemorrhagic shock</span> فأهداف أقل (<span class=\"tm\">SBP</span> حوالي <b class=\"num\">90 مم زئبق</b>) بتبقى أنسب، إلا لو في <span class=\"tm\">brain injury</span>، لحد ما مصدر النزيف يتأمن.</p>\n<h4 class=\"sh\">IN — Investigate (من 0 لـ 10 دقايق)</h4>\n<p>التحاليل الأساسية: <span class=\"tm\">VBG</span> بيدي تقييم سريع وشامل فيه <span class=\"tm\">serum lactate</span> / <span class=\"tm\">hemoglobin</span> / <span class=\"tm\">glucose</span>. ولو في شك في <span class=\"tm\">acute myocardial ischemia</span> لازم تطلب <span class=\"tm\">ECG</span> / <span class=\"tm\">cardiac biomarkers</span> في المرحلة دي. و <span class=\"tm\">N.B.</span> تحاليل تانية زي <span class=\"tm\">organ functions</span> / <span class=\"tm\">electrolytes</span> / <span class=\"tm\">complete blood count</span> لازم تتعمل، بس ما تأخرش إدارة أول <b class=\"num\">10 دقايق</b>.</p>\n<h4 class=\"sh\">U — Ultrasound (من 10 لـ 20 دقيقة)</h4>\n<p>الهدف الأساسي في المرحلة دي: اكتشاف نوع الصدمة، وتقييم <span class=\"tm\">fluid responsiveness</span> و/أو <span class=\"tm\">fluid overload</span>. وعشان كده الـ <span class=\"tm\">point-of-care ultrasound (POCUS)</span> أفضل أداة تشخيصية في الإدارة الأولية للصدمة غير المحددة، لخمس أسباب: بيحدد نوع الصدمة بسرعة ودقة، وده مهم خصوصًا لو في <span class=\"tm\">fatal pathologies</span> زي <span class=\"tm\">obstructive shock</span>. وبيقدم معلومات عن <span class=\"tm\">fluid status</span>، يعني <span class=\"tm\">responsiveness</span> / <span class=\"tm\">congestion</span> / <span class=\"tm\">tolerance</span>، مهما كان نوع الصدمة. و <span class=\"tm\">cost-effective</span> وموجود عادةً في كل قسم طوارئ ورعاية. و <span class=\"tm\">feasible</span> في أغلب العيانين ومش محتاج مستهلكات غالية. وأغلب أطباء الطوارئ والرعاية بقوا متمكنين من الـ <span class=\"tm\">POCUS</span>. وأخيرًا بيسمح بتقييم شامل لعدة أجهزة في وقت قصير ومن غير تحريك العيان.</p>\n<p>ومن المنطقي عمل الفحص ده في أول <b class=\"num\">10 لـ 20 دقيقة</b> بعد التعرف على الصدمة، حسب توفر الجهاز ووجود شخص مدرب.</p>\n<p><span class=\"tm\">الأسئلة اللي الـ ultrasound بيجاوبها</span>: هل العيان عنده <span class=\"tm\">critical obstructive pathology</span>؟ هل عنده <span class=\"tm\">severe systolic dysfunction</span>؟ هل في <span class=\"tm\">obvious anatomical left-sided valvopathy</span> زي <span class=\"tm\">large vegetation</span>؟ هل العيان ممكن يستفيد من <span class=\"tm\">fluid bolus</span> أو على الأقل يتحمله؟ ولو الصورة مش كفاية، الـ <span class=\"tm\">ultrasound</span> لسه مفيد في تقييم <span class=\"tm\">fluid tolerance</span> بفحص الرئة والـ <span class=\"tm\">IVC</span> واستبعاد <span class=\"tm\">obstructive shock</span>. ولو في <span class=\"tm\">echocardiographer</span> خبير، ممكن فحص أدق للـ <span class=\"tm\">stroke volume</span> / <span class=\"tm\">heart valves</span> / <span class=\"tm\">diastolic function</span>.</p>\n<p><span class=\"tm\">ولو الـ ultrasound مش متاح؟</span> في علامات سريرية بتحسن التشخيص: <span class=\"tm\">acute hypoxia</span> (بتوجه لـ <span class=\"tm\">obstructive pathology</span>)، و <span class=\"tm\">wide pulse pressure</span> (بتوجه لـ <span class=\"tm\">distributive pathology</span>)، و <span class=\"tm\">congested neck veins</span> (بتوجه لـ <span class=\"tm\">obstructive</span>)، و <span class=\"tm\">lower limb edema</span> (بتوجه لـ <span class=\"tm\">cardiogenic</span>).</p>\n<h4 class=\"sh\">TE — علاج السبب (من 20 لـ 30 دقيقة)</h4>\n<p>لما السبب يتحدد، التدخلات العلاجية تتوجه لعكس الـ <span class=\"tm\">underlying pathology</span>. و <span class=\"tm\">pulmonary embolism</span> / <span class=\"tm\">cardiac tamponade</span> حالتين مهمين لازم يتعاملوا بشكل مناسب في المرحلة دي، وهما مش مذكورين في الدقايق الأولى لأن تشخيصهم وإدارتهم عادةً مبنية على الـ <span class=\"tm\">ultrasound</span>.</p>\n<p>والإدارة الأولية لباقي أسباب الصدمة: <span class=\"tm\">early antibiotics</span> / <span class=\"tm\">cultures</span> وإزالة المصدر في حالات <span class=\"tm\">sepsis</span>، و <span class=\"tm\">hemorrhage control</span> / <span class=\"tm\">transfusion</span> وعلاج <span class=\"tm\">coagulopathy</span> في <span class=\"tm\">hemorrhagic shock</span>، والإدارة الطبية والتداخلية لأمراض القلب.</p>\n<h4 class=\"sh\">S — Stabilize (من الدقيقة 30)</h4>\n<p>المرحلة دي هدفها تثبيت <span class=\"tm\">systemic organ perfusion</span> واستمرار دعم الأعضاء الحيوية، وتصحيح أدق ومخصص للمشاكل الموجودة عشان تحسن الـ <span class=\"tm\">perfusion</span> وتقلل <span class=\"tm\">organ injury</span>: تابع <span class=\"tm\">urine output</span> وإصابة الكبد و <span class=\"tm\">electrolytes</span>. وأعد تقييم وتصحيح أي <span class=\"tm\">residual acid-base</span> / <span class=\"tm\">electrolyte disorders</span>. و <span class=\"tm\">deescalate</span> أي دعم <span class=\"tm\">hemodynamic</span> أو <span class=\"tm\">respiratory</span> مش محتاج. واعمل تصوير أدق زي <span class=\"tm\">CT</span> وفحص <span class=\"tm\">ultrasound</span> متقدم. وتابع مؤشرات <span class=\"tm\">peripheral perfusion</span> لتحديد استجابة العيان للإنعاش: <span class=\"tm\">lactate clearance</span> ممكن يتقيّم، لكن حركيته بطيئة وعادةً مش بتعكس تقدم العيان في فترة قصيرة، و <span class=\"tm\">capillary refill time</span> ممكن يبقى أنسب للمتابعة على فترات أقصر.</p>\n<h4 class=\"sh\">خلاصة الإدارة الأولية للصدمة</h4>\n<ul>\n<li>حافظ على <span class=\"tm\">ABC</span> وتحكم في الحالات <span class=\"tm\">rapidly lethal</span> (<span class=\"tm\">massive bleeding</span> / <span class=\"tm\">tension pneumothorax</span>).</li>\n<li>حافظ على <span class=\"tm\">tissue perfusion</span> بالـ <span class=\"tm\">vasopressors</span> في خلال <b class=\"num\">5 دقايق</b> عشان <span class=\"tm\">MAP</span> أكتر من <b class=\"num\">65</b>، ما عدا عيان النزيف.</li>\n<li>لو العيان <span class=\"tm\">CLEARLY hypovolemic</span> أو <span class=\"tm\">congested</span>، اعمل إدارة السوائل على الأساس ده.</li>\n<li>ولو مش واضح إذا كان <span class=\"tm\">hypovolemic</span> ولا لأ، ومفيش ضرر واضح من السوائل (مفيش <span class=\"tm\">edema</span> ولا <span class=\"tm\">hypoxia</span>)، ادّي <span class=\"tm\">fluid test</span> بـ <b class=\"num\">boluses 300 لـ 500 مل</b> وراقب استجابة <span class=\"tm\">cardiac output</span>، أو <span class=\"tm\">pulse pressure</span> لو مفيش <span class=\"tm\">CO monitor</span>.</li>\n<li>دوّر على نوع الصدمة (<span class=\"tm\">pathophysiology</span>) وسببها (<span class=\"tm\">etiology</span>)، لأن النوع بيوجّه الدعم والسبب بيسمح بالتحكم فيه. وأفضل أداة لتحديد نوع الصدمة هي <span class=\"tm\">heart and lung ultrasound</span>.</li>\n<li>وبعد كده افحص باقي الأعضاء وعالج أي فشل تاني زي <span class=\"tm\">AKI</span> / <span class=\"tm\">electrolytes</span>.</li>\n</ul>\n<h4 class=\"sh\">إدارة السوائل في الـ circulatory failure</h4>\n<p><span class=\"tm\">fluid responsiveness</span> معناها قدرة البطين الشمال على زيادة <span class=\"tm\">cardiac output</span> استجابة لـ <span class=\"tm\">fluid bolus</span>. ولازم تتقيّم في العيان اللي عنده <span class=\"tm\">circulatory failure</span> أو <span class=\"tm\">acute kidney injury</span> وحالته السوائلية <span class=\"tm\">UNCLEAR</span>. أما لو في <span class=\"tm\">clear fluid loss</span> زي <span class=\"tm\">acute burn</span> أو <span class=\"tm\">acute bleeding</span>، أو <span class=\"tm\">clear congestion</span> زي وذمة الرئة أو الأطراف، فمفيش مكان لتقييم الـ <span class=\"tm\">fluid responsiveness</span> أصلًا.</p>\n<p><span class=\"tm\">إزاي تتقيّم؟</span> الطريقة الأكثر تطبيقًا في كل أنواع العيانين وفي كل الأماكن هي <span class=\"tm\">fluid challenge</span> بـ <b class=\"num\">250 لـ 300 مل في 10 دقايق</b>، وقياس <span class=\"tm\">stroke volume</span> أو <span class=\"tm\">VTI</span> لو ممكن، أو <span class=\"tm\">pulse pressure</span> لو مفيش <span class=\"tm\">cardiac output monitor</span>. ولو الـ <span class=\"tm\">stroke volume</span> أو <span class=\"tm\">VTI</span> أو <span class=\"tm\">pulse pressure</span> زادوا <b class=\"num\">10 لـ ⁦15%⁩</b>، فالعيان <span class=\"tm\">responder</span>. وطريقة تانية سهلة: <span class=\"tm\">passive leg raising test</span> وقياس نفس المتغيرات. ولو العيان متنبب ومشلول، ممكن تستخدم <span class=\"tm\">pulse pressure variation</span> (القيمة الفاصلة أكتر من <b class=\"num\">⁦13%⁩</b> يعني <span class=\"tm\">responder</span>) أو <span class=\"tm\">stroke volume variation</span> (أكتر من <b class=\"num\">⁦10%⁩</b>).</p>\n<p><span class=\"tm\">والخطوة اللي بعدها لو العيان responder؟</span> ادّي <span class=\"tm\">fluid boluses</span> <b class=\"num\">500 مل</b> في الأوضاع العادية، و<b class=\"num\">250 مل</b> في العيان الـ <span class=\"tm\">borderline</span> زي عيان القلب أو الـ <span class=\"tm\">hypoxic</span> أو اللي عنده ضعف كلوي. و <span class=\"tm\">توقف السوائل</span> لو: الـ <span class=\"tm\">circulatory failure</span> تحسن و <span class=\"tm\">MAP</span> أكتر من <b class=\"num\">65</b>، أو العيان بقى <span class=\"tm\">non-responder</span>، أو ظهرت أي علامة منبهة (<span class=\"tm\">edema</span> أو <span class=\"tm\">hypoxia</span> أو ارتفاع حاد في <span class=\"tm\">CVP</span>)، أو وصلت <b class=\"num\">1.5 لتر</b>، ولو العيان لسه <span class=\"tm\">responder</span> بعد النقطة دي تدور على فقد نشط زي <span class=\"tm\">bleeding</span>. و <span class=\"tm\">N.B.</span>: متنساش إن إجمالي <span class=\"tm\">total blood volume</span> من <b class=\"num\">5 لـ 6 لتر</b>، فلو دخلت للعيان <b class=\"num\">1.5 لـ 2 لتر</b> من غير تحسن، فالـ <span class=\"tm\">hypovolemia</span> مش محتملة، إلا لو في <span class=\"tm\">active bleeding</span>.</p>\n<p><span class=\"tm\">fluid tolerance</span> مفهوم بيتعمل لما اختبارات الـ <span class=\"tm\">responsiveness</span> مش ممكنة أو نتايجها في منطقة رمادية، ومعناه: لو العيان مش <span class=\"tm\">responder</span> بشكل واضح، هل هيتحمل <span class=\"tm\">fluid test</span> ولا لأ؟ والتنفيذ إما بالـ <span class=\"tm\">ultrasound</span>: لو الـ <span class=\"tm\">IVC</span> مش متوسعة بشكل واضح (أقل من <b class=\"num\">2 سم</b>) والـ <span class=\"tm\">systolic function</span> كويسة والرئة مش مبللة (مفيش <span class=\"tm\">B lines</span>)، فالعيان <span class=\"tm\">fluid tolerant</span> وادّي سوائل. أو سريريًا: لو مفيش <span class=\"tm\">hypoxia</span> ولا <span class=\"tm\">lower limb edema</span> ولا <span class=\"tm\">congested neck veins</span>، فالعيان <span class=\"tm\">fluid tolerant</span> وادّي سوائل.</p>\n<p><span class=\"tm\">وإيه هو سائل الاختيار في إنعاش الصدمة؟</span> في معظم أنواع العيانين <span class=\"tm\">balanced crystalloid solution</span> زي <span class=\"tm\">Ringer's lactate</span> أو <span class=\"tm\">acetate</span>. ميزته الأساسية إن محتواه من الكلوريد واطي، وده بيقلل حدوث <span class=\"tm\">hyperchloremic acidosis</span> اللي بتعتبر من المضاعفات الشائعة للـ <span class=\"tm\">normal saline</span>. وعيبه الأساسي إنه <span class=\"tm\">hypotonic</span>، وده بيخليه غير مناسب لعيان <span class=\"tm\">neurosurgery</span>. وفي عيان <span class=\"tm\">neurosurgical</span> استخدم <span class=\"tm\">normal saline</span> لتجنب <span class=\"tm\">brain edema</span>. وفي <span class=\"tm\">metabolic alkalosis</span> استخدم <span class=\"tm\">normal saline</span>. وفي <span class=\"tm\">AKI</span> أو <span class=\"tm\">hyperkalemia</span> استخدم <span class=\"tm\">balanced crystalloid</span> لتجنب <span class=\"tm\">acidosis</span> اللي هيزود الـ <span class=\"tm\">hyperkalemia</span>. وفي <span class=\"tm\">surgical bleeding in the OR</span> ممكن تستخدم <span class=\"tm\">starch colloids</span> بكمية محدودة لتقليل الحاجة لـ <span class=\"tm\">blood products</span>، وتتجنبها في <span class=\"tm\">sepsis</span> أو <span class=\"tm\">AKI</span>. وفي <span class=\"tm\">septic shock</span> ممكن <b class=\"num\">albumin ⁦5%⁩</b> للإنعاش (مش لتصحيح <span class=\"tm\">serum albumin</span>) مع اعتبار <span class=\"tm\">cost-benefit</span>، وتفكر فيها لما يكون العيان خد كمية كبيرة من الـ <span class=\"tm\">crystalloids</span>.</p>\n<h4 class=\"sh\">تحديد نوع الصدمة</h4>\n<p>في أربع أنواع أساسية: <span class=\"tm\">cardiogenic</span> / <span class=\"tm\">hypovolemia</span> / <span class=\"tm\">distributive</span> / <span class=\"tm\">obstructive</span>. لكن في تلات ملاحظات مهمة أثناء التقييم. الأولى إن الـ <span class=\"tm\">obstructive shock</span> ليها تلات أنواع فرعية مختلفة تمامًا في التشخيص والإدارة (<span class=\"tm\">tamponade</span> / <span class=\"tm\">tension pneumothorax</span> / <span class=\"tm\">thromboembolism</span>)، فممكن نعتبرها تلات أنواع مختلفة مش نوع واحد. والتانية إن <span class=\"tm\">most common cause of shock is distributive</span>، وأغلبها <span class=\"tm\">septic</span>، وبتمثل تلتي العيانين، وأقل الأنواع <span class=\"tm\">obstructive</span>، وأي عيان سببه غير واضح بيتعامل كـ <span class=\"tm\">distributive</span> لحد ما يثبت العكس. والتالتة إنك حتى لو مش متأكد من النوع، عندك تلات مهام: اكتشف وعالج الـ <span class=\"tm\">lethal pathologies</span>، وأرجع الـ <span class=\"tm\">tissue perfusion</span> بسرعة، واعرف هل العيان محتاج <span class=\"tm\">fluid administration</span> ولا <span class=\"tm\">fluid removal</span> ولا <span class=\"tm\">maintenance</span> بس. ولو المهام دي اتعملت، تقدر تاخد وقتك في تحديد النوع والسبب.</p>\n<h4 class=\"sh\">الأنواع والعلامات التشخيصية لكل نوع</h4>\n<ul>\n<li><span class=\"tm\">Hypovolemic shock</span> (نزفي أو غير نزفي): سريريًا تاريخ صدمة أو حرق أو مصدر نزيف، و <span class=\"tm\">narrow pulse pressure</span>، و <span class=\"tm\">oliguria</span>، و <span class=\"tm\">low HB</span> لو في نزيف. وبالـ <span class=\"tm\">ultrasound</span>: <span class=\"tm\">good systolic function</span>، و <span class=\"tm\">collapsed IVC</span>، ورئة ناشفة (مفيش <span class=\"tm\">B lines</span>)، و <span class=\"tm\">cardiac output</span> أو <span class=\"tm\">VTI</span> واطي وبيستجيب للـ <span class=\"tm\">fluid challenge</span>.</li>\n<li><span class=\"tm\">Cardiogenic shock</span>: سريريًا تاريخ مرض قلبي، و <span class=\"tm\">narrow pulse pressure</span>، و <span class=\"tm\">ECG findings</span>، و <span class=\"tm\">cardiac biomarkers</span> (<span class=\"tm\">BNP</span> / <span class=\"tm\">Troponin</span>). وبالـ <span class=\"tm\">ultrasound</span>: <span class=\"tm\">poor systolic function</span>، و <span class=\"tm\">distended IVC</span>، ورئة مبللة (<span class=\"tm\">multiple B lines</span>)، و <span class=\"tm\">cardiac output</span> أو <span class=\"tm\">VTI</span> واطي جدًا ومش بيستجيب للـ <span class=\"tm\">fluid challenge</span>. و <span class=\"tm\">N.B.</span> وجود <span class=\"tm\">poor systolic function</span> / <span class=\"tm\">low CO</span> مش بيضمن إن الصدمة <span class=\"tm\">cardiogenic</span>، لأن العيان ممكن يكون <span class=\"tm\">hypovolemic</span> لسبب تاني، فلازم <span class=\"tm\">fluid responsiveness test</span> زي <span class=\"tm\">passive leg raising</span> أو <span class=\"tm\">fluid challenge</span> إلا لو في <span class=\"tm\">clear edema</span>.</li>\n<li><span class=\"tm\">Distributive shock</span>: سريريًا وجود <span class=\"tm\">septic focus</span> أو سبب محفّز (<span class=\"tm\">neurogenic</span> أو <span class=\"tm\">anaphylactic</span>)، و <span class=\"tm\">wide pulse pressure</span> مع <span class=\"tm\">low DBP</span> عادةً أقل من <b class=\"num\">50 مم زئبق</b>، وأعراض جلدية في الـ <span class=\"tm\">anaphylaxis</span> زي <span class=\"tm\">skin wheels</span>. وبالـ <span class=\"tm\">ultrasound</span>: <span class=\"tm\">good systolic function</span>، و <span class=\"tm\">IVC</span> متغيرة لكن عادةً منخمصة، ورئة ناشفة إلا لو في سوائل اتاخدت قريب أو <span class=\"tm\">ARDS</span>، و <span class=\"tm\">cardiac output</span> عالي أو طبيعي. و <span class=\"tm\">N.B.</span> أحيانًا الـ <span class=\"tm\">sepsis</span> بيعمل <span class=\"tm\">septic cardiomyopathy</span>، وفيها العيان عنده كل علامات الصدمة التوزيعية ما عدا <span class=\"tm\">poor left or right systolic function</span>.</li>\n<li><span class=\"tm\">Obstructive (tamponade)</span>: سريريًا <span class=\"tm\">Beck's triad</span> ونبض ضعيف و <span class=\"tm\">congested neck veins</span> / <span class=\"tm\">muffled heart sounds</span>. وبالـ <span class=\"tm\">ultrasound</span>: <span class=\"tm\">good systolic function</span>، و <span class=\"tm\">distended IVC</span>، ورئة ناشفة، و <span class=\"tm\">pericardial collection</span> بتضغط على الغرف اليمين (<span class=\"tm\">RV diastolic collapse</span>)، و <span class=\"tm\">cardiac output</span> واطي.</li>\n<li><span class=\"tm\">Obstructive (tension pneumothorax)</span>: بتحصل عادةً في عيان <span class=\"tm\">mechanically ventilated</span> بضغوط عالية و <span class=\"tm\">low compliance</span> زي <span class=\"tm\">ARDS</span>، أو بعد تدخلات على المسلك الهوائي زي <span class=\"tm\">bronchoscope</span> أو <span class=\"tm\">recruitment manoeuver</span>. و <span class=\"tm\">acute severe hypoxia</span>، وعيان بيهبط وممكن يعمل <span class=\"tm\">arrest</span> في دقايق، و <span class=\"tm\">diminished air entry</span> / <span class=\"tm\">shifted mediastinum</span> / <span class=\"tm\">unilateral chest wall distension</span>. وبالـ <span class=\"tm\">ultrasound</span>: <span class=\"tm\">good systolic function</span>، و <span class=\"tm\">distended IVC</span>، ورئة عليها علامات <span class=\"tm\">pneumothorax</span>، و <span class=\"tm\">cardiac output</span> واطي. و <span class=\"tm\">N.B.</span> الـ <span class=\"tm\">tension pneumothorax</span> لازم تتشك فيها <span class=\"tm\">CLINICALLY</span> وتتعالج <span class=\"tm\">INSTANTLY</span> من غير فحوصات كتير، لأنها <span class=\"tm\">rapidly fatal</span>.</li>\n<li><span class=\"tm\">Obstructive (venous thromboembolism)</span>: <span class=\"tm\">acute hypoxia</span>، وتاريخ <span class=\"tm\">risk factors of DVT</span>، وأنظمة تسجيل موجبة (<span class=\"tm\">YEARS</span> / <span class=\"tm\">WELLS</span> / <span class=\"tm\">Revised Geneva</span>). وبالـ <span class=\"tm\">ultrasound</span>: <span class=\"tm\">good systolic function</span>، و <span class=\"tm\">distended IVC</span>، وعلامات <span class=\"tm\">RV failure</span> (الجانب اليمين متوسع، و <span class=\"tm\">reduced TAPSE</span>)، ورئة ناشفة، و <span class=\"tm\">cardiac output</span> واطي.</li>\n</ul>\n<p>و <span class=\"tm\">Triple-C Triple-V</span> اختصار بسيط وفعّال لاستخدام الـ <span class=\"tm\">point-of-care ultrasound</span> في إدارة الصدمة، وبيقيّم تلات حاجات: نوع الصدمة، و <span class=\"tm\">fluid responsiveness</span>، و <span class=\"tm\">fluid tolerance</span>. الـ <span class=\"tm\">C</span> الأولى <span class=\"tm\">Compression</span>، وبتبان فيها علامة <span class=\"tm\">tamponade</span> وبتوصل للـ <span class=\"tm\">obstructive shock</span>. والتانية <span class=\"tm\">Cardiac output</span>، ولو عالي بتوصل لـ <span class=\"tm\">distributive</span>، ولو واطي بتعمل <span class=\"tm\">fluid responsiveness test</span> اللي بيوصل لـ <span class=\"tm\">hypovolemic</span>. والتالتة <span class=\"tm\">Congestion</span>، و <span class=\"tm\">B lines</span> معناها <span class=\"tm\">fluid intolerance</span> وبتوصل لـ <span class=\"tm\">cardiogenic shock</span>. والـ <span class=\"tm\">V</span> الأولى <span class=\"tm\">Ventricles</span>، وفشل البطين الشمال بيوصل لـ <span class=\"tm\">cardiogenic</span>، و <span class=\"tm\">RV size</span> المتوسع مع <span class=\"tm\">septal shift</span> / <span class=\"tm\">TAPSE</span> الواطي بيوصل لـ <span class=\"tm\">pulmonary embolism</span>. والتانية <span class=\"tm\">Valves</span>، و <span class=\"tm\">flail leaflet</span> معناها <span class=\"tm\">acute regurgitation</span>. والتالتة <span class=\"tm\">Vegetation</span>، و <span class=\"tm\">vegetation</span> أو <span class=\"tm\">mass perforation</span> معناها <span class=\"tm\">infective endocarditis</span>.</p>",
     "questions": [
      {
       "q": "عيان عنده undifferentiated shock، والـ diastolic blood pressure 35 مم زئبق، وضغطه واطي بشكل عميق. إيه اللي الفصل بيقوله عن vasopressors في الحالة دي؟",
       "opts": [
        "A. لازم تخلص 30 مل/كجم سوائل الأول قبل أي vasopressor.",
        "B. الـ vasopressors تبقى خط العلاج الأساسي، لأن الـ DBP أقل من 40، وممكن تبدأ norepinephrine من مسار طرفي بتخفيف واطي من غير انتظار central line.",
        "C. تبدأ dopamine من central line إلزاميًا.",
        "D. تستنى نتيجة الـ CT قبل أي دعم."
       ],
       "ans": "B",
       "why": "الفصل بيحط من دواعي إن الـ vasopressors تبقى خط العلاج الأساسي: diastolic blood pressure أقل من 40 مم زئبق أو diastolic shock index 3 أو أكتر. والنوع الأول norepinephrine، والمسار ممكن طرفي بتخفيف واطي من غير انتظار central venous catheter.",
       "others": [
        "A — الـ 30 مل/كجم شرط لتحويل الخطة لو اتدت من غير تحسن ومن غير clear fluid loss، مش شرط مسبق في الضغط العميق.",
        "C — الفصل بيقول norepinephrine هو الخط الأول في أغلب العيانين، وبيشجع البدء الطرفي.",
        "D — التأخير في الضغط العميق معناه organ damage، والمسار معمول لأول 30 دقيقة."
       ]
      },
      {
       "q": "عيان على المتنفس ومشلول، وحالته السوائلية غير واضحة. إيه الطريقة اللي الفصل بيذكرها لتقييم fluid responsiveness في الحالة دي؟",
       "opts": [
        "A. قياس CVP بس.",
        "B. pulse pressure variation بقيمة فاصلة أكتر من ⁦13%⁩ أو stroke volume variation أكتر من ⁦10%⁩.",
        "C. fluid challenge 1.5 لتر مرة واحدة.",
        "D. مفيش طريقة، لازم CT."
       ],
       "ans": "B",
       "why": "الفصل بيقول: لو العيان متنبب ومشلول، ممكن تستخدم pulse pressure variation (أكتر من ⁦13%⁩ يعني responder) أو stroke volume variation (أكتر من ⁦10%⁩).",
       "others": [
        "A — الـ CVP مش مذكور كأداة لتقييم الاستجابة في الفصل.",
        "C — الـ fluid challenge 250-300 مل في 10 دقايق، والـ 1.5 لتر هو حد التوقف مش اختبار.",
        "D — في طريقة واضحة ومحددة للعيان المتنبب والمشلول."
       ]
      },
      {
       "q": "عيان عنده septic shock بعد كمية كبيرة من crystalloids. إيه سائل الإنعاش الأنسب حسب الفصل، وإيه السائل اللي تتجنبه؟",
       "opts": [
        "A. Normal saline، وتتجنب balanced crystalloid.",
        "B. Balanced crystalloid، وممكن albumin ⁦5%⁩ للإنعاش مع اعتبار cost-benefit، وتتجنب starch colloids في sepsis.",
        "C. Starch colloids بكمية كبيرة.",
        "D. مفيش فرق بين السوائل في sepsis."
       ],
       "ans": "B",
       "why": "الفصل بيقول إن balanced crystalloid هو سائل الاختيار في معظم الأنواع بسبب انخفاض الكلوريد، وإن albumin ⁦5%⁩ ممكن يستخدم للإنعاش في septic shock مع اعتبار cost-benefit خصوصًا بعد كمية كبيرة من crystalloids، وإن starch colloids تتجنب في sepsis أو AKI.",
       "others": [
        "A — الـ normal saline بيزيد خطر hyperchloremic acidosis، وهو المفضل في neurosurgery أو metabolic alkalosis مش هنا.",
        "C — الفصل بيقول تتجنب الـ starch في sepsis صريحًا.",
        "D — الفصل بيفرّق بين السوائل حسب الحالة."
       ]
      },
      {
       "q": "عيان متنبب بسبب ARDS، وبقى فجأة عنده hypoxia شديدة وضغطه بيهبط. إيه أنسب تصرف حسب الفصل؟",
       "opts": [
        "A. تطلب CT فورًا لتأكيد التشخيص.",
        "B. تشك سريريًا في tension pneumothorax وتتعامل معاها فورًا، لأنها rapidly fatal، والسيناريو ده هو سيناريوها الكلاسيكي في العيان المتنبب.",
        "C. تفترض إنها septic shock وتبدأ antibiotics بس.",
        "D. تزود الـ tidal volume."
       ],
       "ans": "B",
       "why": "الفصل بيقول إن tension pneumothorax بتحصل عادةً في عيان mechanically ventilated بضغوط عالية وlow compliance زي ARDS، وإنها لازم تتشك فيها CLINICALLY وتتعالج INSTANTLY من غير فحوصات كتير لأنها rapidly fatal.",
       "others": [
        "A — الفصل بيقول صريح إن التشخيص سريري والتعامل فوري، والتصوير بيأخر.",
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
      "desc": "الفصل كامل بالصوت"
     },
     "html": "<h4 class=\"sh\">الطوارئ الضغطية الحادة</h4>\n<p>في فرق جوهري بين <span class=\"tm\">hypertensive urgency</span> / <span class=\"tm\">hypertensive emergency</span>، والفرق مش في رقم الضغط، الفرق في وجود تلف عضو مستهدف حاد ولا لأ. الـ <span class=\"tm\">hypertensive urgency</span> هي ضغط <b class=\"num\">180/120 مم زئبق</b> أو أكتر <span class=\"tm\">من غير acute target-organ damage</span>، والعرض السريري صداع وقلق ورعاف من الأنف، لكن مفيش دليل على تأذي عضو نهائي. والإدارة هنا خارجية أو في القسم، و <span class=\"tm\">rapid BP reduction مش مطلوبة</span>.</p>\n<p>والـ <span class=\"tm\">hypertensive emergency</span> هي نفس الأرقام لكن <span class=\"tm\">مع acute target-organ damage</span>، زي <span class=\"tm\">encephalopathy</span> أو <span class=\"tm\">intracerebral hemorrhage</span> أو <span class=\"tm\">acute coronary syndrome</span> أو <span class=\"tm\">hypertensive pulmonary edema</span> أو <span class=\"tm\">aortic dissection</span> أو <span class=\"tm\">eclampsia</span>. ودي محتاجة رعاية فورية بمستوى <span class=\"tm\">ICU</span> / <span class=\"tm\">parenteral antihypertensive therapy</span>. والسبب في التفريق إن خفض الضغط بسرعة في الـ urgency بيعمل ضرر من غير فايدة، وفي الـ emergency التأخير بيكمل تلف العضو.</p>\n<h4 class=\"sh\">أهداف الضغط حسب العضو المستهدف</h4>\n<ul><li><span class=\"tm\">Acute cerebral hemorrhage</span>: <span class=\"tm\">SBP</span> أقل من <b class=\"num\">180 مم زئبق</b> فورًا.</li><li><span class=\"tm\">Acute ischemic stroke</span>: لو <span class=\"tm\">thrombolytic</span> فالهدف <span class=\"tm\">BP</span> أقل من <b class=\"num\">185/110 مم زئبق</b>، ولو <span class=\"tm\">no thrombolytic</span> فالهدف أقل من <b class=\"num\">220/120 مم زئبق</b>.</li><li><span class=\"tm\">Hypertensive encephalopathy أو AKI</span>: في أول ساعة نزول <b class=\"num\">20 لـ ⁦25%⁩</b>، وبعد <b class=\"num\">2 لـ 6 ساعات</b> الضغط أقل من <b class=\"num\">160/100 مم زئبق</b>.</li><li><span class=\"tm\">Aortic dissection</span>: <span class=\"tm\">SBP</span> أقل من <b class=\"num\">120 مم زئبق</b> و <span class=\"tm\">HR</span> أقل من <b class=\"num\">60</b> في خلال <b class=\"num\">20 دقيقة</b>.</li><li><span class=\"tm\">Acute pulmonary edema</span>: <span class=\"tm\">SBP</span> أقل من <b class=\"num\">140 مم زئبق</b> في أول ساعة.</li><li><span class=\"tm\">Acute coronary syndrome</span>: <span class=\"tm\">SBP</span> أقل من <b class=\"num\">140 مم زئبق</b> في أول ساعة.</li><li><span class=\"tm\">Pre-eclampsia</span>: <span class=\"tm\">BP</span> أقل من <b class=\"num\">160/105 مم زئبق</b> فورًا.</li></ul>\n<p>والأدوية المفضلة في الجدول: <span class=\"tm\">labetalol</span> / <span class=\"tm\">nicardipine</span>، والبديل <span class=\"tm\">nitroprusside</span>، ما عدا <span class=\"tm\">aortic dissection</span> فالمفضل <span class=\"tm\">esmolol</span> أو <span class=\"tm\">labetalol</span> مع <span class=\"tm\">nicardipine</span> أو <span class=\"tm\">nitroglycerin</span> أو <span class=\"tm\">nitroprusside</span>، والـ <span class=\"tm\">acute pulmonary edema</span> / <span class=\"tm\">acute coronary syndrome</span> فيهم <span class=\"tm\">nitroglycerin</span>، والـ <span class=\"tm\">pulmonary edema</span> معاها <span class=\"tm\">diuretics</span>، والـ <span class=\"tm\">pre-eclampsia</span> معاها <b class=\"num\">MgSO4</b>.</p>\n<p><span class=\"tm\">N.B.</span> تجنب <span class=\"tm\">hydralazine</span> في أغلب الحالات: بيزود الـ <span class=\"tm\">ischemia</span> بسبب <span class=\"tm\">reflex tachycardia</span>، واستجابته للضغط <span class=\"tm\">unpredictable</span>.</p>\n<h4 class=\"sh\">أدوية الوريد الشائعة في الطوارئ الضغطية</h4>\n<ul><li><span class=\"tm\">Nitroglycerin</span>، من عيلة <span class=\"tm\">nitric oxide donor</span>، بجرعة <b class=\"num\">10 لـ 400 ميكروجرام/دقيقة</b>، ومحاذير: <span class=\"tm\">RV infarction</span> وارتفاع <span class=\"tm\">ICP</span>.</li><li><span class=\"tm\">Nitroprusside</span>، <span class=\"tm\">nitric oxide donor</span>، <b class=\"num\">0.25 لـ 10 ميكروجرام/كجم/دقيقة</b>، ومحاذير: <span class=\"tm\">pregnancy</span> وأمراض الكلى والكبد وارتفاع <span class=\"tm\">ICP</span>.</li><li><span class=\"tm\">Phentolamine</span>، <span class=\"tm\">alpha blocker</span>، <b class=\"num\">0.5 لـ 1 مجم/كجم</b> وبعدها <b class=\"num\">50 لـ 300 ميكروجرام/دقيقة</b>.</li><li><span class=\"tm\">Esmolol</span>، <b class=\"num\">selective B1 blocker</b>، <b class=\"num\">500 لـ 1000 ميكروجرام/كجم bolus</b> وبعدها <b class=\"num\">100 لـ 300 ميكروجرام/كجم/دقيقة</b>، ومحاذير: <span class=\"tm\">heart failure</span> / <span class=\"tm\">heart block</span> / <span class=\"tm\">asthma</span>.</li><li><span class=\"tm\">Metoprolol</span>، <b class=\"num\">selective B1 blocker</b>، <b class=\"num\">2.5 لـ 5 مجم كل 5 دقايق</b> (بحد أقصى <b class=\"num\">15 مجم</b>) وبعدها كل <b class=\"num\">4 لـ 6 ساعات</b>، ونفس المحاذير.</li><li><span class=\"tm\">Labetalol</span>، <span class=\"tm\">non-selective B blocker</span>، <b class=\"num\">10 لـ 20 مجم slow bolus</b> وبعدها <b class=\"num\">0.5 لـ 10 مجم/دقيقة</b> (بحد أقصى <b class=\"num\">300 مجم</b>)، ونفس المحاذير.</li><li><span class=\"tm\">Nicardipine</span>، <span class=\"tm\">Ca channel blocker</span>، <b class=\"num\">5 لـ 15 مجم/ساعة</b>، ومحذور في <span class=\"tm\">coronary ischemia</span>.</li><li><span class=\"tm\">Clevidipine</span>، <span class=\"tm\">Ca channel blocker</span>، <b class=\"num\">1 لـ 16 مجم/ساعة</b>، ومحذور في <span class=\"tm\">coronary ischemia</span>.</li></ul>\n<h4 class=\"sh\">صدمة النزيف: التصنيف</h4>\n<p>الـ <span class=\"tm\">hemorrhagic shock</span> بتتقسم أربع درجات حسب نسبة فقد الدم، مع علاماتها:</p>\n<ul><li><span class=\"tm\">Class I</span>: فقد <b class=\"num\">أكتر من 750 مل</b> (<b class=\"num\">⁦15%⁩</b>)، <span class=\"tm\">HR</span> أقل من <b class=\"num\">100</b>، <span class=\"tm\">ABP</span> طبيعي، <span class=\"tm\">PP</span> طبيعي، <span class=\"tm\">RR</span> <b class=\"num\">14 لـ 20</b>، والحالة الذهنية <span class=\"tm\">slightly anxious</span>.</li><li><span class=\"tm\">Class II</span>: <b class=\"num\">750 لـ 1500 مل</b> (<b class=\"num\">15 لـ ⁦30%⁩</b>)، <span class=\"tm\">HR</span> <b class=\"num\">100 لـ 120</b>، <span class=\"tm\">ABP</span> طبيعي، <span class=\"tm\">PP</span> نازل، <span class=\"tm\">RR</span> <b class=\"num\">20 لـ 30</b>، <span class=\"tm\">mildly anxious</span>.</li><li><span class=\"tm\">Class III</span>: <b class=\"num\">1500 لـ 2000 مل</b> (<b class=\"num\">30 لـ ⁦40%⁩</b>)، <span class=\"tm\">HR</span> <b class=\"num\">120 لـ 140</b>، <span class=\"tm\">ABP</span> نازل، <span class=\"tm\">PP</span> نازل، <span class=\"tm\">RR</span> <b class=\"num\">30 لـ 40</b>، <span class=\"tm\">confused</span>.</li><li><span class=\"tm\">Class IV</span>: <b class=\"num\">أكتر من 2000 مل</b> (<b class=\"num\">أكتر من ⁦40%⁩</b>)، <span class=\"tm\">HR</span> أكتر من <b class=\"num\">140</b>، <span class=\"tm\">ABP</span> نازل، <span class=\"tm\">PP</span> نازل، <span class=\"tm\">RR</span> أكتر من <b class=\"num\">35</b>، <span class=\"tm\">lethargic</span>.</li></ul>\n<p>ونسبة الفقد محسوبة على <span class=\"tm\">total blood volume</span> لمريض وزنه <b class=\"num\">70 كجم</b>. والملاحظة العملية إن الضغط مش بيرجع غير في <span class=\"tm\">Class III</span>، يعني النبض والـ <span class=\"tm\">pulse pressure</span> والحالة الذهنية بتبدأ تتحرك قبل الضغط، وده اللي بيخلي الاعتماد على الضغط لوحده فخ.</p>\n<h4 class=\"sh\">إدارة صدمة النزيف: قبل وبعد وقف النزيف</h4>\n<p>الإدارة بتتقسم مرحلتين، والفرق بينهم هو <span class=\"tm\">hemostasis</span> اتعمل ولا لأ. <span class=\"tm\">Before hemostasis</span>، يعني النزيف مش متحكم فيه، الأهداف: منع فقد دم زيادة، والحفاظ على أقل <span class=\"tm\">perfusion</span> بيخلي العيان عايش. والتدخلات: <span class=\"tm\">ABCs</span> / <span class=\"tm\">wide peripheral lines</span> / <span class=\"tm\">tranexamic</span>، و <span class=\"tm\">permissive hypotension</span> لتقليل النزيف (<span class=\"tm\">SBP</span> <b class=\"num\">80 لـ 90 مم زئبق</b>، ما عدا <span class=\"tm\">TBI</span> فالهدف <span class=\"tm\">MAP</span> أكتر من <b class=\"num\">65</b>)، والتحكم في مصدر النزيف (<span class=\"tm\">compression</span> / <span class=\"tm\">endoscopy</span> / <span class=\"tm\">surgery</span> / <span class=\"tm\">intervention radiology</span>)، وتفعيل <span class=\"tm\">massive transfusion protocol</span> لو محتاج مع <span class=\"tm\">minimize crystalloids</span> (<b class=\"num\">maximum 1.5-2 liters</b>). وكل ده اسمه <span class=\"tm\">damage control resuscitation</span>.</p>\n<p>و <span class=\"tm\">After hemostasis</span>، يعني النزيف اتحكم فيه، الأهداف: منع <span class=\"tm\">lethal triad</span> (<span class=\"tm\">coagulopathy</span> / <span class=\"tm\">acidosis</span> / <span class=\"tm\">hypothermia</span>)، وإرجاع <span class=\"tm\">perfusion</span> للحفاظ على وظايف الأعضاء. والتدخلات: تصحيح <span class=\"tm\">anemia</span> / <span class=\"tm\">coagulopathy</span> (<span class=\"tm\">HB</span> أكتر من <b class=\"num\">7</b>، <span class=\"tm\">INR</span> أقل من <b class=\"num\">1.5</b>، <span class=\"tm\">PLT</span> أكتر من <b class=\"num\">50,000</b>، <span class=\"tm\">Fibrinogen</span> أكتر من <b class=\"num\">1.5 جم/دل</b>)، وإرجاع <span class=\"tm\">MAP</span> لأكتر من <b class=\"num\">65 مم زئبق</b>، ومتابعة <span class=\"tm\">perfusion markers</span> / <span class=\"tm\">electrolytes</span> / <span class=\"tm\">VBGs</span>، ومتابعة وظايف الأعضاء وإدارة المضاعفات. وكل ده اسمه <span class=\"tm\">optimizing organ perfusion</span>.</p>\n<p><span class=\"tm\">N.B.</span> إعطاء <span class=\"tm\">excessive crystalloids</span> غلطة شائعة وخطيرة في النزيف الشديد غير المتحكم فيه: السوائل دي مش بتنقل أكسجين ومش بتدعم التجلط.</p>\n<h4 class=\"sh\">دليل نقل الدم</h4>\n<ul><li><span class=\"tm\">Target hemoglobin</span>: هدف <span class=\"tm\">restrictive</span> (<b class=\"num\">7 لـ 7.5 جم/دل</b>) في تقريبًا كل العيانين الحرجين، وهدف <span class=\"tm\">liberal</span> (<b class=\"num\">9 لـ 10 جم/دل</b>) في <span class=\"tm\">acute coronary syndrome</span> / <span class=\"tm\">neurosurgical</span>.</li><li><span class=\"tm\">Target platelet</span>: في النزيف أو العمليات الهدف <b class=\"num\">أكتر من 50 لـ 100 × 10⁹/لتر</b> (قيمة فاصلة خلافية)، وفي غير النازف وغير الجراحي انقل لو <span class=\"tm\">PLT</span> <b class=\"num\">10 × 10⁹/لتر</b> أو أقل، وما تنقلش لو أكتر من <b class=\"num\">100 × 10⁹/لتر</b>.</li><li><span class=\"tm\">Target INR</span>: لو نزيف نشط أو إجراء تداخلي مخطط فالهدف <span class=\"tm\">INR</span> أقل من <b class=\"num\">1.5</b>، وما تنقلش <span class=\"tm\">fresh frozen plasma</span> في أي عيان عنده <span class=\"tm\">coagulopathy</span> من غير نزيف نشط أو إجراء مخطط، يعني <span class=\"tm\">treat patient and do not treat numbers</span>.</li><li><span class=\"tm\">Target fibrinogen</span>: انقل <span class=\"tm\">fibrinogen</span> (<b class=\"num\">2 لـ 4 جم</b>) للحفاظ على <span class=\"tm\">fibrinogen level</span> أكتر من <b class=\"num\">1.5 جم/دل</b>.</li></ul>\n<h4 class=\"sh\">النزيف الكبير وبروتوكول النقل المكثف</h4>\n<p><span class=\"tm\">Definition of major hemorrhage</span>: فقد أكتر من <b class=\"num\">⁦40%⁩</b> من <span class=\"tm\">total blood volume</span>، يعني <b class=\"num\">4 لتر في 24 ساعة</b> أو <b class=\"num\">2 لتر في 3 ساعات</b> أو <b class=\"num\">أكتر من 150 مل/دقيقة</b>.</p>\n<p>وأهم توصيات الـ <span class=\"tm\">massive transfusion protocol</span>: النسبة الموصى بها بين منتجات الدم (<span class=\"tm\">plasma</span> / <span class=\"tm\">platelets</span> / <span class=\"tm\">RBC units</span>) بين <b class=\"num\">1:1:1</b>، وبعدها تعامل فردي حسب <span class=\"tm\">coagulation profile</span> / <span class=\"tm\">hemoglobin level</span>. وانتباه خاص لنقطتين: استخدام <span class=\"tm\">blood warmer</span>، واستخدام <span class=\"tm\">tranexamic acid</span> في خلال <b class=\"num\">3 ساعات</b> من الصدمة. وتالتًا، إما إعطاء <b class=\"num\">1 جم calcium chloride</b> تجريبيًا بعد كل <b class=\"num\">4 وحدات RBC</b>، أو متابعة دقيقة لـ <span class=\"tm\">serum electrolytes</span>.</p>\n<h4 class=\"sh\">الرجفان الأذيني: منع الجلطات</h4>\n<p>في <span class=\"tm\">stroke prevention</span>، الحالة الأولى <span class=\"tm\">rheumatic mitral stenosis</span> أو <span class=\"tm\">mechanical valve</span>: العلاج <span class=\"tm\">Warfarin</span> / <span class=\"tm\">INR</span> بين <b class=\"num\">2 و 3</b>. وكل باقي العيانين يتعمل لهم <span class=\"tm\">CHA₂DS₂VASc</span>: الرجل صفر والست <b class=\"num\">1</b> معناها <span class=\"tm\">no prophylaxis</span>، والرجل <b class=\"num\">1</b> والست <b class=\"num\">2</b> معناها <span class=\"tm\">NOAC preferred</span>، والرجل أكتر من <b class=\"num\">1</b> والست أكتر من <b class=\"num\">2</b> معناها <span class=\"tm\">NOAC essential</span>.</p>\n<p>والـ <span class=\"tm\">CHA₂DS₂VASc score</span> مكوناته: <span class=\"tm\">congestive heart failure</span> / <span class=\"tm\">hypertension</span> و<b class=\"num\">age >75</b> (<span class=\"tm\">نقطتين</span>) و <span class=\"tm\">diabetes</span> / <span class=\"tm\">stroke or TIA or embolism</span> (<span class=\"tm\">نقطتين</span>) و <span class=\"tm\">vascular disease</span> و<b class=\"num\">age 65-75</b> و <span class=\"tm\">sex category: female</span>.</p>\n<h4 class=\"sh\">التحكم في المعدل ولا في النظم</h4>\n<p>القرار بين <span class=\"tm\">rate control</span> / <span class=\"tm\">rhythm control</span> بيميل حسب العيان. عوامل المريض: السن الأصغر، والتاريخ الأقصر، والأعراض الأكتر، واختيار المريض نفسه، وصعوبة التحكم في المعدل، كل دي بتفضل <span class=\"tm\">rhythm control</span>؛ والسن الأكبر، والتاريخ الأطول، وأعراض أقل، وسهولة التحكم في المعدل، بتفضل <span class=\"tm\">rate control</span>. والفحص والأناتومي: <span class=\"tm\">small LA</span> / <span class=\"tm\">LV dysfunction</span> / <span class=\"tm\">more AV regurgitation</span> بتفضل <span class=\"tm\">rhythm control</span>، و <span class=\"tm\">large LA</span> / <span class=\"tm\">good LV function</span> / <span class=\"tm\">less AV regurgitation</span> بتفضل <span class=\"tm\">rate control</span>.</p>\n<h4 class=\"sh\">قرار التحويل الكهربي (cardioversion)</h4>\n<p>لو العيان <span class=\"tm\">hemodynamically unstable</span> بسبب الـ <span class=\"tm\">AF</span>، الطريق على طول <span class=\"tm\">emergency cardioversion</span>. ولو <span class=\"tm\">hemodynamically stable</span>، الأول تشوف: هل هو <span class=\"tm\">post cardiac surgery</span> أو عنده <span class=\"tm\">LA appendage (LAA) occlusion</span>؟ لو آه، تروح تعمل تصوير لاستبعاد <span class=\"tm\">thrombus</span> وتقييم كفاية سد الـ <span class=\"tm\">LAA</span>، ولو فيه <span class=\"tm\">thrombus</span> تمنع الجلطات <b class=\"num\">3 لـ 6 أسابيع</b> وبعدها تعيد التصوير. ولو لأ، لازم تأكيد عدم وجود <span class=\"tm\">cardiac thrombus</span>، إما بالتصوير أو بـ <b class=\"num\">3 أسابيع</b> من <span class=\"tm\">uninterrupted anticoagulation</span>. ولو مفيش تأكيد، تدور على <b class=\"num\">onset > 48 hours</b> أو خطر عالي للجلطة زي <span class=\"tm\">previous thromboembolism</span> أو <span class=\"tm\">prosthetic valve</span>؛ لو أي واحدة موجودة تروح للتصوير، ولو كلهم لأ تروح على <span class=\"tm\">proceed to cardioversion</span>.</p>\n<h4 class=\"sh\">التحكم السريع في المعدل والتحويل</h4>\n<p>في <span class=\"tm\">acute rate control</span>: العيان <span class=\"tm\">hemodynamically unstable</span> يروح <span class=\"tm\">direct cardioversion</span>. والـ <span class=\"tm\">stable</span> لو <span class=\"tm\">good systolic function</span> فالخط الأول <span class=\"tm\">beta blocker</span> أو <span class=\"tm\">verapamil</span> أو <span class=\"tm\">diltiazem</span>، والخط التاني <span class=\"tm\">digoxin</span> / <span class=\"tm\">amiodarone</span>. ولو <span class=\"tm\">poor systolic function</span> فالعلاج <span class=\"tm\">amiodarone</span>. وفي الحالتين تضيف <span class=\"tm\">magnesium</span>.</p>\n<p>وفي الـ <span class=\"tm\">cardioversion</span>: <span class=\"tm\">electrical</span> دواعيها العيان <span class=\"tm\">unstable</span> لإرجاع <span class=\"tm\">sinus rhythm</span>، والعيان <span class=\"tm\">stable</span> ممكن تستخدمها لـ <span class=\"tm\">rhythm control</span> أو لو فشل التحويل الدوائي؛ وتبدأ بـ <b class=\"num\">200 J biphasic</b>، ولو فشلت تحسّن <span class=\"tm\">electrode vector</span> وتستخدم طاقة أعلى وتضيف <span class=\"tm\">antidysrhythmic drugs</span>. والـ <span class=\"tm\">pharmacological</span>: في <span class=\"tm\">normal LV function</span> <span class=\"tm\">amiodarone</span> / <span class=\"tm\">ibutilide</span> / <span class=\"tm\">procainamide</span>، وفي <span class=\"tm\">reduced LV function</span> <span class=\"tm\">amiodarone</span>، وفي <span class=\"tm\">AF outside hospital</span> <span class=\"tm\">propafenone</span> / <span class=\"tm\">flecainide</span> / <span class=\"tm\">pill-in-the-pocket</span>.</p>\n<h4 class=\"sh\">أدوية الرجفان الأذيني</h4>\n<ul><li><span class=\"tm\">Amiodarone</span>: <span class=\"tm\">rate control</span> تحميل <b class=\"num\">300 مجم</b> على ساعة ثم <b class=\"num\">10 لـ 50 مجم/ساعة</b> لمدة <b class=\"num\">24 ساعة</b>، وصيانة <b class=\"num\">200 مجم/يوم</b> فم أو <b class=\"num\">150 مجم/يوم</b> وريد. و <span class=\"tm\">rhythm control</span> تحميل <b class=\"num\">300 مجم</b> أو <b class=\"num\">5 لـ 7 مجم/كجم</b> على <b class=\"num\">24 ساعة</b> وريد ثم <b class=\"num\">200 مجم/يوم</b>، والصيانة <b class=\"num\">1200 لـ 3000 مجم</b> على <b class=\"num\">24 ساعة</b> وريد.</li><li><span class=\"tm\">Propafenone</span>: <span class=\"tm\">rhythm control</span> <b class=\"num\">600 مجم single oral dose</b>، وصيانة <b class=\"num\">150 لـ 300 مجم كل 8 ساعات</b> فم.</li><li><span class=\"tm\">Verapamil</span>: تحميل <b class=\"num\">5 لـ 10 مجم</b> على دقيقتين (ممكن تتكرر مرتين) ثم <b class=\"num\">5 مجم/ساعة</b> تسريب، وصيانة <b class=\"num\">180 لـ 480 مجم/يوم</b> <span class=\"tm\">ER</span>.</li><li><span class=\"tm\">Diltiazem</span>: تحميل <b class=\"num\">0.25 مجم/كجم</b> على دقيقتين (ممكن تتكرر مرتين) ثم <b class=\"num\">5 لـ 15 مجم/ساعة</b>، وصيانة <b class=\"num\">120 لـ 360 مجم/يوم</b> <span class=\"tm\">ER</span>.</li><li><span class=\"tm\">Digoxin</span>: <b class=\"num\">0.25 لـ 0.5 مجم</b> ثم <b class=\"num\">0.25 مجم كل 6 ساعات</b> لمدة <b class=\"num\">24 ساعة</b>، وصيانة <b class=\"num\">0.0625 لـ 0.25 مجم/يوم</b>.</li><li><span class=\"tm\">Metoprolol tartrate</span>: <b class=\"num\">2.5 لـ 5 مجم</b> على دقيقتين لحد <b class=\"num\">3 جرعات</b>، وصيانة <b class=\"num\">25 لـ 200 مجم/12 ساعة</b> فم. و <span class=\"tm\">Metoprolol succinate</span> صيانة <b class=\"num\">50 لـ 400 مجم/يوم</b> فم.</li><li><span class=\"tm\">Atenolol</span> صيانة <b class=\"num\">25 لـ 100 مجم/يوم</b> فم، و <span class=\"tm\">Bisoprolol</span> صيانة <b class=\"num\">2.5 لـ 10 مجم/يوم</b> فم.</li><li><b class=\"num\">MgSO4</b>: موصى به في <b class=\"num\">2023 guidelines</b> أثناء <span class=\"tm\">acute rate control</span> في الـ <span class=\"tm\">AF</span> كإضافة للأدوية التانية، ومفيش جرعة واضحة، لكن أغلب الخبراء بيستخدموا <b class=\"num\">3 لـ 5 جم</b>.</li></ul>\n<h4 class=\"sh\">صدمة القلب (cardiogenic shock)</h4>\n<p>في <span class=\"tm\">stepwise approach</span>: أول ما الصدمة تتأكد، تدور على العلامات: <span class=\"tm\">low cardiac output</span>، و <span class=\"tm\">high jugular venous pressure</span>، و <span class=\"tm\">systolic dysfunction</span> مع <span class=\"tm\">distended IVC</span>، و <span class=\"tm\">elevated BNP</span> / <span class=\"tm\">wet lungs</span>. وبعدها تأكيد <span class=\"tm\">cardiogenic shock</span> بـ <span class=\"tm\">full investigations</span>: <span class=\"tm\">ECG</span> / <span class=\"tm\">echocardiography</span> / <span class=\"tm\">biomarkers</span>. وبعد التأكيد تلات مسارات: <span class=\"tm\">maintain perfusion pressure</span>، و <span class=\"tm\">fluid management</span>، و <span class=\"tm\">treat the cause</span>.</p>\n<p><span class=\"tm\">Maintain perfusion pressure</span>: الهدف <span class=\"tm\">SBP</span> أكتر من <b class=\"num\">90 مم زئبق</b> بـ <span class=\"tm\">norepinephrine</span> (الخط الأول)، وابدأ <span class=\"tm\">inotrope</span> لو فيه <span class=\"tm\">persistent hypoperfusion</span>، ولو <span class=\"tm\">refractory shock</span> فكر في <span class=\"tm\">mechanical support</span>.</p>\n<p><span class=\"tm\">Criteria of refractory shock</span>: <span class=\"tm\">increasing lactate</span>، و <span class=\"tm\">cardiac index</span> أقل من <b class=\"num\">2.2 لتر</b>، و <span class=\"tm\">cardiac power output</span> <b class=\"num\">0.6 وات</b> أو أقل.</p>\n<p><span class=\"tm\">Fluid management</span>: هل العيان <span class=\"tm\">congested</span>؟ لو لأ، أكد <span class=\"tm\">fluid responsiveness</span> بـ <span class=\"tm\">passive leg raising</span> أو <span class=\"tm\">cautious fluid challenge</span>؛ ولو آه، استخدم <span class=\"tm\">diuretics</span>.</p>\n<p><span class=\"tm\">Treat the cause</span>: <span class=\"tm\">ischemia</span> يروح <span class=\"tm\">reperfusion</span>، و <span class=\"tm\">control arrhythmias</span>، و <span class=\"tm\">acute valvular pathologies</span>، و <span class=\"tm\">right ventricular failure</span>.</p>\n<p>و <span class=\"tm\">cardiac power output</span> بيتحسب <b class=\"num\">CO × MAP / 451</b>، والمدى الطبيعي <b class=\"num\">0.8 لـ 1.1 وات</b>، وأقل من <b class=\"num\">0.6</b> بيزيد <span class=\"tm\">mortality</span>، والتمرين بيرفع <span class=\"tm\">CPO</span> لحد <b class=\"num\">6 أضعاف</b>.</p>\n<h4 class=\"sh\">الاحتقان الوريدي: التشخيص</h4>\n<ul><li><span class=\"tm\">Clinical congestion</span>: <span class=\"tm\">peripheral edema</span> / <span class=\"tm\">pleural and pericardial effusion</span> / <span class=\"tm\">ascites</span>.</li><li><span class=\"tm\">BNP</span>: المستويات الواطية (<span class=\"tm\">BNP</span> أقل من <b class=\"num\">100 بيكوجرام/مل</b> أو <span class=\"tm\">NT-proBNP</span> أقل من <b class=\"num\">250 بيكوجرام/مل</b>) بتستبعد الاحتقان. والمستويات العالية جدًا (<span class=\"tm\">BNP</span> أكتر من <b class=\"num\">500</b> أو <span class=\"tm\">NT-proBNP</span> أكتر من <b class=\"num\">1000</b>) بترجح الاحتقان، و <span class=\"tm\">sepsis</span> احتمال تاني. والمنطقة الرمادية (<b class=\"num\">BNP 100-500</b> أو <b class=\"num\">NT-proBNP 250-1000</b>) معناها استبعد أسباب تانية زي <span class=\"tm\">AKI</span> / <span class=\"tm\">ARDS</span> / <span class=\"tm\">pulmonary hypertension</span> / <span class=\"tm\">sepsis</span>.</li><li><span class=\"tm\">Vascular pedicle width</span> في أشعة الصدر: الطبيعي أقل من <b class=\"num\">7 سم</b>.</li><li><span class=\"tm\">Lung ultrasound</span>: الـ <span class=\"tm\">B-profile</span> بترجح بقوة احتقان الرئة (وغالبًا الجهازي)، لكن الـ <span class=\"tm\">B-profile</span> ممكن تكون بسبب <span class=\"tm\">localized lung pathology</span> مش <span class=\"tm\">generalized fluid overload</span>.</li><li><span class=\"tm\">Distended IVC</span> في المسار الطولي: <span class=\"tm\">IVC</span> متوسعة (<b class=\"num\">أكتر من 2.1 سم</b>) وغير قابلة للانخماص بترجح احتقان، لكن نفس الملامح موجودة في <span class=\"tm\">heart failure</span> وفي أنواع مختلفة من <span class=\"tm\">obstructive shock</span>.</li><li><span class=\"tm\">Playboy bunny sign</span> في المسار العرضي للـ <span class=\"tm\">IVC</span>.</li></ul>\n<h4 class=\"sh\">إدارة الاحتقان الوريدي</h4>\n<p>لو فيه <span class=\"tm\">features of congestion</span>، الأول افحص <span class=\"tm\">obstructive pathology</span> وتأكد إن <span class=\"tm\">bladder</span> فاضي. وبعدها: هل العيان <span class=\"tm\">diuretic naive</span> (مفيش علاج مزمن)؟ لو آه، <b class=\"num\">furosemide 20-80 مجم</b>؛ ولو لأ، <span class=\"tm\">double the usual dose</span>. وبعد ساعتين تشوف الاستجابة الكافية: <span class=\"tm\">spot urine Na</span> أكتر من <b class=\"num\">50-70 meq/L</b>، و <span class=\"tm\">urine output</span> أكتر من <b class=\"num\">150 مل/ساعة</b>.</p>\n<p>ولو الاستجابة مش كافية، ضاعف الجرعة وأعد الفحص كل <span class=\"tm\">ساعتين</span> لحد استجابة كافية أو الوصول لأقصى جرعة. ولو لسه مش كافي، فكر في <span class=\"tm\">continuous infusion</span> مع استبعاد أسباب <span class=\"tm\">diuretic resistance</span>، وبعدها <span class=\"tm\">combination therapy</span>: الخط الأول <span class=\"tm\">thiazide</span>، والتاني <span class=\"tm\">spironolactone</span> / <span class=\"tm\">acetazolamide</span>، وبعدها فكر في <span class=\"tm\">ultrafiltration</span>. ولو الاستجابة كافية والعيان لسه محتقن، كرر كل <b class=\"num\">6 لـ 12 ساعة</b> لحد ما يبقى <span class=\"tm\">euvolemic</span>؛ ولو بقى <span class=\"tm\">euvolemic</span>، حدد الوزن الحالي كـ <span class=\"tm\">dry weight</span> وانقل للعلاج الفموي.</p>\n<p><span class=\"tm\">إمتى تفحص الاحتقان؟</span> في <span class=\"tm\">respiratory failure</span> (عشان تستبعد إن الاحتقان هو سبب الفشل)، وفي <span class=\"tm\">renal and cardiac failure</span> (عشان تحدد الحاجة للـ <span class=\"tm\">diuresis</span> أو <span class=\"tm\">dialysis</span>)، وأثناء وصف السوائل في المرور اليومي بالـ <span class=\"tm\">ICU</span> عشان يبقى عندك <span class=\"tm\">fluid plan</span> للعيان.</p>\n<p><span class=\"tm\">N.B.</span> من الأسباب الشائعة جدًا للاحتقان إعطاء سوائل وريدية من غير داعي في الأقسام، فلما تشك في <span class=\"tm\">fluid overload</span> في أي عيان، راجع الـ <span class=\"tm\">input and output</span> في آخر <b class=\"num\">48 ساعة</b> عشان تكتشف <span class=\"tm\">positive fluid balance</span> مفرط.</p>\n<h4 class=\"sh\">المدرات الشائعة</h4>\n<ul><li><span class=\"tm\">Furosemide</span> (<span class=\"tm\">loop diuretic</span>): البداية فم <b class=\"num\">30-60 دقيقة</b> ووريد <b class=\"num\">5 دقايق</b>، والمدة <b class=\"num\">6-8 ساعات</b>، وجرعة الفم <b class=\"num\">20-40 مجم</b> والوريد <b class=\"num\">20-40 مجم</b>، والتكرار <span class=\"tm\">QD أو BID</span>، والحد الأقصى <b class=\"num\">600 مجم</b>، والتمثيل <span class=\"tm\">renal</span>.</li><li><span class=\"tm\">Torsemide</span> (<span class=\"tm\">loop diuretic</span>): البداية فم <b class=\"num\">30-60 دقيقة</b>، والمدة <b class=\"num\">12-16 ساعة</b>، وجرعة الفم <b class=\"num\">10-20 مجم</b>، والتكرار <span class=\"tm\">QD</span>، والحد الأقصى <b class=\"num\">200 مجم</b>، والتمثيل <span class=\"tm\">hepatic</span>.</li><li><span class=\"tm\">Hydrochlorothiazide</span> (<span class=\"tm\">thiazide</span>): البداية فم <b class=\"num\">120 دقيقة</b>، والمدة <b class=\"num\">6-12 ساعة</b>، وجرعة الفم <b class=\"num\">25 مجم</b>، والتكرار <span class=\"tm\">QD أو BID</span>، والحد الأقصى <b class=\"num\">200 مجم</b>، والتمثيل <span class=\"tm\">renal</span>.</li><li><span class=\"tm\">Acetazolamide</span> (<span class=\"tm\">CA inhibitor</span>): البداية فم <b class=\"num\">60-90 دقيقة</b> ووريد <b class=\"num\">2-10 دقايق</b>، والمدة <b class=\"num\">18-24 ساعة</b> فم و<b class=\"num\">4 ساعات</b> وريد، وجرعة الفم <b class=\"num\">250-375 مجم</b> والوريد <b class=\"num\">500 مجم</b>، والتكرار <span class=\"tm\">QD</span>، والحد الأقصى <b class=\"num\">1500 مجم</b>، والتمثيل <span class=\"tm\">renal</span>.</li><li><span class=\"tm\">Spironolactone</span> (<span class=\"tm\">K-sparing</span>): البداية فم <b class=\"num\">2.6-4.3 ساعة</b>، والمدة <b class=\"num\">24 ساعة</b>، وجرعة الفم <b class=\"num\">12.5-25 مجم</b>، والتكرار <span class=\"tm\">QD</span>، والحد الأقصى <b class=\"num\">100 مجم</b>، والتمثيل <span class=\"tm\">hepatic</span>.</li></ul>\n<h4 class=\"sh\">صدمة الحساسية (anaphylactic shock)</h4>\n<p><span class=\"tm\">Criteria for diagnosis</span>: بداية حادة، وإصابة الجلد و/أو الغشاء المخاطي (زي <span class=\"tm\">wheals</span> / <span class=\"tm\">flushing</span> / <span class=\"tm\">swollen lips-tongue</span>)، وضعف في المسلك الهوائي أو التنفس أو الدورة الدموية. و <span class=\"tm\">N.B.</span> الـ <span class=\"tm\">anaphylaxis</span> لازم تتشك فيها في أي <span class=\"tm\">acute hypotension</span> بعد تعرض معروف لمادة مثيرة للحساسية.</p>\n<p><span class=\"tm\">Acute management</span> بالترتيب: (1) وقف العامل المسبب لو معروف. (2) <span class=\"tm\">Supine position</span> مع رفع الأطراف. (3) <span class=\"tm\">Epinephrine</span> <b class=\"num\">0.5 مجم عضل</b> أو <b class=\"num\">50 ميكروجرام وريد</b>، وده <span class=\"tm\">THE MOST IMPORTANT — DO NOT DELAY</span>. (4) دعم المسلك الهوائي والتنفس مع <span class=\"tm\">early intubation</span> لو فيه <span class=\"tm\">stridor</span> أو <span class=\"tm\">massive edema</span>. (5) دعم الدورة: <b class=\"num\">20 مل/كجم crystalloid bolus</b>، و <span class=\"tm\">epinephrine infusion</span> <b class=\"num\">1 لـ 10 ميكروجرام/دقيقة</b> لو الضغط لسه واطي. (6) أدوية: <span class=\"tm\">histamine antagonists</span> (لأعراض الجلد بس)، و <span class=\"tm\">corticosteroids</span> (<b class=\"num\">methylprednisolone 1-2 مجم/كجم</b>)، و <span class=\"tm\">bronchodilators</span>.</p>\n<p>ولو <span class=\"tm\">refractory hypotension</span>: أضف <span class=\"tm\">vasopressors</span> تانية (<span class=\"tm\">norepinephrine</span> / <span class=\"tm\">vasopressin</span>)، و <span class=\"tm\">glucagon</span> لو العيان على <span class=\"tm\">beta blockers</span>، و <span class=\"tm\">Sugammadex</span> لو الـ <span class=\"tm\">rocuronium</span> كان السبب. والخط الأخير في الـ <span class=\"tm\">refractory hypotension</span> والـ <span class=\"tm\">hypoxia</span> هو <span class=\"tm\">ECMO</span>. وبالنسبة للتحاليل، <span class=\"tm\">serum tryptase</span> تشخيصي لكن مش للحالة الحادة، بيدعم التشخيص بأثر رجعي.</p>\n<h4 class=\"sh\">الجلطة الرئوية الحادة: التشخيص</h4>\n<p>في <b class=\"num\">2026 guidelines</b>، العيان <span class=\"tm\">hemodynamically stable</span> يبدأ بـ <span class=\"tm\">PE rule-out criteria</span>: لو كلها <span class=\"tm\">negative</span> فالجلطة <span class=\"tm\">ruled out</span>، ولو أي واحدة موجبة تروح لـ <span class=\"tm\">clinical score</span> (<span class=\"tm\">Wells</span> أو <span class=\"tm\">Geneva</span>). الاحتمال العالي يروح على طول <span class=\"tm\">CT pulmonary angiography</span>. والاحتمال المتوسط يعمل <span class=\"tm\">D dimer</span>: لو أكتر من <b class=\"num\">1000</b> يروح تصوير، ولو <b class=\"num\">500 لـ 1000</b> يطبق <span class=\"tm\">YEARS</span> ولو <b class=\"num\">أكبر من أو يساوي 1</b> يروح تصوير، ولو أقل من <b class=\"num\">500</b> فمفيش جلطة. والاحتمال الواطي يعمل <span class=\"tm\">D dimer</span>، ولو <b class=\"num\">0 YEARS</b> فالجلطة <span class=\"tm\">ruled out</span>.</p>\n<p>والعيان <span class=\"tm\">hemodynamically unstable</span> يبدأ بـ <span class=\"tm\">echocardiography</span>: لو مفيش <span class=\"tm\">RV failure</span> تدور على سبب تاني للصدمة، ولو فيه <span class=\"tm\">RV failure</span> تسأل: هل <span class=\"tm\">CT angiography</span> متاح وممكن فورًا؟ لو آه، اعمله، ولو موجب تعامل كـ <span class=\"tm\">high-risk PE</span>. ولو مش متاح أو مش ممكن، تعامل كـ <span class=\"tm\">high-risk PE</span> على طول.</p>\n<p>والـ <span class=\"tm\">PE rule-out criteria (PERC)</span>: السن أكتر من <b class=\"num\">70 سنة</b>، و <span class=\"tm\">heart rate</span> أكتر من <b class=\"num\">100/دقيقة</b>، و<b class=\"num\">SpO2</b> أقل من <b class=\"num\">⁦95%⁩</b> على هواء الغرفة، وتورم ساق واحدة، و <span class=\"tm\">hemoptysis</span>، وتاريخ <span class=\"tm\">DVT</span> أو <span class=\"tm\">PE</span>، واستخدام <span class=\"tm\">hormone</span>، وجراحة أو صدمة في آخر <b class=\"num\">4 أسابيع</b>. و <span class=\"tm\">Wells score</span>: الجلطة هي التشخيص الأرجح <b class=\"num\">3</b>، وعلامات <span class=\"tm\">DVT</span> <b class=\"num\">3</b>، و <span class=\"tm\">HR</span> أكتر من <b class=\"num\">100</b> بـ <b class=\"num\">1.5</b>، وجراحة أو <b class=\"num\">3 أيام immobilization</b> في آخر <b class=\"num\">4 أسابيع</b> بـ <b class=\"num\">1.5</b>، وتاريخ <span class=\"tm\">PE</span> أو <span class=\"tm\">DVT</span> بـ <b class=\"num\">1.5</b>، و <span class=\"tm\">hemoptysis</span> <b class=\"num\">1</b>، و <span class=\"tm\">active cancer</span> <b class=\"num\">1</b>.</p>\n<h4 class=\"sh\">إدارة الجلطة الرئوية</h4>\n<p>الإدارة بتتلخص في أربع محاور. الأول <span class=\"tm\">therapeutic anticoagulation</span>: <span class=\"tm\">DOAC</span> في الحالات <span class=\"tm\">subclinical</span> والحالات <span class=\"tm\">symptomatic</span> بـ <span class=\"tm\">low sPESI</span>؛ و <span class=\"tm\">LMWH</span> في الحالات <span class=\"tm\">symptomatic</span> بـ <span class=\"tm\">high sPESI</span> وفي العيان اللي عنده <span class=\"tm\">incipient</span> أو <span class=\"tm\">actual CVS failure</span>؛ و <span class=\"tm\">UFH</span> في العيان اللي عنده <span class=\"tm\">severe refractory CVS failure</span>. والتاني <span class=\"tm\">respiratory and hemodynamic support</span> حسب شدة الفشل التنفسي والدوري مع <span class=\"tm\">conservative fluid therapy</span>. والتالت <span class=\"tm\">reperfusion</span>، ووسايله <span class=\"tm\">thrombolysis</span> / <span class=\"tm\">catheter directed thrombolysis (CDT)</span> / <span class=\"tm\">mechanical thrombectomy (MT)</span> / <span class=\"tm\">surgical embolectomy (SE)</span>، ودواعيه <span class=\"tm\">moderate recommendation</span> في <span class=\"tm\">incipient CVS failure</span> / <span class=\"tm\">strong recommendation</span> في <span class=\"tm\">actual CVS failure</span>. والرابع <span class=\"tm\">IVC filter</span> لو في <span class=\"tm\">contraindication</span> للـ <span class=\"tm\">anticoagulation</span> أو العيان لسه بيعمل جلطات رغم إنه على <span class=\"tm\">anticoagulation</span> كامل.</p>\n<p><span class=\"tm\">Tips about reperfusion</span>: أعظم فايدة للـ <span class=\"tm\">thrombolysis</span> لما تتاخد في خلال <b class=\"num\">48 ساعة</b> من بداية الأعراض، ولسه مفيدة في العيان اللي عنده أعراض لحد <b class=\"num\">14 يوم</b>. والجرعات: <span class=\"tm\">streptokinase</span> <b class=\"num\">1.5 مليون وحدة</b>، أو <span class=\"tm\">recombinant tissue plasminogen activator (Alteplase)</span> <b class=\"num\">100 مجم</b> على <span class=\"tm\">ساعتين</span>. والتدخلات البديلة: <span class=\"tm\">percutaneous catheter-directed treatment</span> (<span class=\"tm\">thrombolysis</span> أو <span class=\"tm\">mechanical thrombectomy</span>) و <span class=\"tm\">surgical pulmonary embolectomy</span>، وتتاخد في الاعتبار لو الـ <span class=\"tm\">thrombolysis</span> ممنوع أو فشل.</p>\n<h4 class=\"sh\">تصنيف شدة الجلطة الرئوية</h4>\n<p>الـ <b class=\"num\">2026 guidelines</b> قسمت العيانين <span class=\"tm\">خمس فئات</span> حسب الشدة (<span class=\"tm\">A-B-C-D-E</span>) مع تصنيفات فرعية، والإدارة بتعتمد على التصنيف ده. <span class=\"tm\">Category A</span> <span class=\"tm\">subclinical</span>. و <span class=\"tm\">Category B</span> <span class=\"tm\">symptomatic low sPESI</span> (<b class=\"num\">B1-B2</b>). و <span class=\"tm\">Category C</span> <span class=\"tm\">symptomatic high sPESI</span> (<b class=\"num\">C1-C2-C3</b>). و <span class=\"tm\">Category D</span> <span class=\"tm\">incipient cardiopulmonary failure</span>: <b class=\"num\">D1</b> <span class=\"tm\">transient hypotension</span> و<b class=\"num\">D2</b> <span class=\"tm\">normotensive shock</span>. و <span class=\"tm\">Category E</span> <span class=\"tm\">cardiopulmonary failure</span>: <b class=\"num\">E1</b> <span class=\"tm\">hypotension</span> و<b class=\"num\">E2</b> <span class=\"tm\">refractory hypotension or arrest</span>.</p>\n<p>والـ <span class=\"tm\">anticoagulation</span>: <span class=\"tm\">DOAC</span> في <span class=\"tm\">A</span> / <span class=\"tm\">B</span>، و <span class=\"tm\">LMWH</span> من <span class=\"tm\">C</span> لحد <b class=\"num\">E1</b>، و <span class=\"tm\">LMWH</span> أو <span class=\"tm\">UFH</span> في <b class=\"num\">E2</b>. والـ <span class=\"tm\">support</span>: <span class=\"tm\">vasopressor</span> و/أو <span class=\"tm\">inotrope</span> من <span class=\"tm\">D</span>، و <span class=\"tm\">respiratory modifier</span> لو فيه <span class=\"tm\">respiratory failure</span> بدءًا من <b class=\"num\">simple O2</b> والتصعيد بعدها، و <span class=\"tm\">ECMO</span> في <b class=\"num\">E2</b>. والـ <span class=\"tm\">reperfusion</span>: <span class=\"tm\">moderate recommendation</span> في <span class=\"tm\">D</span> (<span class=\"tm\">systemic thrombolytic</span> أو <span class=\"tm\">CDT</span> أو <span class=\"tm\">MT</span>)، و <span class=\"tm\">strong recommendation</span> في <b class=\"num\">E1</b> (<span class=\"tm\">systemic thrombolytic</span> أو <span class=\"tm\">CDT</span> أو <span class=\"tm\">MT</span> أو <span class=\"tm\">SE</span>)، و <span class=\"tm\">strong recommendation</span> في <b class=\"num\">E2</b> (<span class=\"tm\">systemic thrombolytic</span>).</p>\n<p><span class=\"tm\">High sPESI</span> معناه وجود أي من: <b class=\"num\">age > 80</b>، أو <span class=\"tm\">cancer</span>، أو <span class=\"tm\">chronic cardiopulmonary disease</span>، أو <span class=\"tm\">SBP</span> أقل من <b class=\"num\">100 مم زئبق</b>، أو <span class=\"tm\">HR</span> أكتر من <b class=\"num\">110/دقيقة</b>، أو <b class=\"num\">SpO2</b> أقل من <b class=\"num\">⁦90%⁩</b>. و <span class=\"tm\">normotensive shock</span> معناه <span class=\"tm\">poor peripheral perfusion</span> (زي <span class=\"tm\">elevated serum lactate</span> أو <span class=\"tm\">prolonged capillary refill time</span>) مع <span class=\"tm\">normal blood pressure values</span>.</p>",
     "questions": [
      {
       "q": "عيان جاله ضغط 190/120 مع صداع وقلق، والفحص والتحاليل مفيهمش دليل على acute target-organ damage. إيه التصرف الصح حسب الفصل؟",
       "opts": [
        "A. خفض الضغط بسرعة بـ nitroprusside وريد.",
        "B. دي hypertensive urgency: إدارة خارجية أو في القسم، و rapid BP reduction مش مطلوبة.",
        "C. دي hypertensive emergency ومحتاجة ICU.",
        "D. أعمل ECG وأستنى النتيجة قبل أي قرار."
       ],
       "ans": "B",
       "why": "الفصل بيفرّق بين urgency وemergency بوجود acute target-organ damage مش بالرقم: الأرقام نفسها (180/120 أو أكتر) بدون تلف عضو حاد = hypertensive urgency، والإدارة خارجية أو في القسم وrapid BP reduction مش مطلوبة.",
       "others": [
        "A — الخفض السريع بغير داعي بيعمل ضرر من غير فايدة، والـ nitroprusside مكانه في الـ emergency.",
        "C — مفيش target-organ damage، فهي مش emergency.",
        "D — الـ ECG مش هو الفاصل في القرار هنا، الفاصل هو وجود تلف عضو حاد."
       ]
      },
      {
       "q": "عيان عنده aortic dissection. إيه هدف الضغط والنبض اللي الفصل بيحدده، وإيه الدواء المفضل؟",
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
       "q": "عيان عنده hemorrhagic shock بعد 1.5 لتر crystalloids والنزيف لسه مش متحكم فيه. إيه اللي الفصل بيقوله؟",
       "opts": [
        "A. زوّد crystalloids أكتر لحد ما الضغط يرجع.",
        "B. السوائل الزيادة بتعمل dilutional coagulopathy ومش بتحسن oxygen delivery، فالدعم الأساسي vasopressors وblood products مع التحكم في المصدر.",
        "C. ابدأ norepinephrine واهداف الضغط MAP 65 أو أكتر في كل الحالات.",
        "D. استنى نتيجة الـ cross-match قبل أي تدخل."
       ],
       "ans": "B",
       "why": "الفصل بيقول إن الإفراط في crystalloids غلطة شائعة وخطيرة في النزيف الشديد غير المتحكم فيه، لأنها مش بتنقل أكسجين ولا بتدعم التجلط، وإن الدعم يبقى vasopressors وblood products مع hemorrhage control، والسوائل بحد أقصى 1.5-2 لتر في مرحلة damage control.",
       "others": [
        "A — ده بالظبط الخطأ اللي الفصل بيحذر منه.",
        "C — في النزيف الهدف SBP 80-90 (permissive hypotension) ما عدا TBI، مش MAP 65 في كل الحالات.",
        "D — الانتظار معناه فقد وقت في عيان بينزف، والتدخل بيبدأ قبل النتيجة."
       ]
      },
      {
       "q": "عيان عنده anaphylactic shock وبيهبط رغم السوائل. إيه أهم خطوة وإيه اللي بعدها حسب الفصل؟",
       "opts": [
        "A. corticosteroids الأول وبعدين السوائل.",
        "B. Epinephrine 0.5 مجم عضل أو 50 ميكروجرام وريد فورًا، وبعدها دعم الدورة بـ 20 مل/كجم crystalloid وepinephrine infusion لو الضغط لسه واطي، ولو refractory hypotension ضيف vasopressors.",
        "C. antihistamines لوحدها كافية.",
        "D. استنى serum tryptase قبل ما تتصرف."
       ],
       "ans": "B",
       "why": "الفصل بيحط epinephrine في الترتيب الثالث مع تعليق THE MOST IMPORTANT — DO NOT DELAY، وبعدها دعم الدورة بـ 20 مل/كجم crystalloid وepinephrine infusion 1-10 ميكروجرام/دقيقة لو الضغط مستمر في الهبوط، ولو refractory تضيف vasopressors (norepinephrine وvasopressin).",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">اضطراب مستوى الوعي: الأسباب</h4>\n<p>الـ <span class=\"tm\">disturbance in consciousness</span> حالة طارئة محتاجة تقييم سريع وتثبيت وتشخيص، وبتتراوح من <span class=\"tm\">confusion</span> / <span class=\"tm\">disorientation</span> لحد <span class=\"tm\">stupor</span> / <span class=\"tm\">coma</span>. وفيه أمراض وخلل وظيفي كتير ممكن تسبب <span class=\"tm\">DCL</span>، فالتشخيص الأولي لازم يشمل تقييم كذا عضو مش بس <span class=\"tm\">brain imaging</span>.</p>\n<p>الأسباب بتتقسم أربع مجموعات: <span class=\"tm\">structural (anatomical)</span>، وفيها <span class=\"tm\">hemorrhage</span> (<span class=\"tm\">extradural</span> / <span class=\"tm\">subdural</span> / <span class=\"tm\">subarachnoid</span> / <span class=\"tm\">intra-axial</span>) و <span class=\"tm\">masses</span> زي <span class=\"tm\">tumors</span> / <span class=\"tm\">contusions</span> / <span class=\"tm\">acute hydrocephalus</span>. و <span class=\"tm\">cerebral perfusion problems</span>، وفيها <span class=\"tm\">cerebrovascular stroke</span> / <span class=\"tm\">brain edema</span>. و <span class=\"tm\">functional causes</span>، وفيها <span class=\"tm\">seizures</span> والأسباب الأيضية: <span class=\"tm\">sepsis</span> / <span class=\"tm\">glucose</span> / <span class=\"tm\">liver</span> / <span class=\"tm\">kidney</span> / <span class=\"tm\">electrolytes</span> / <span class=\"tm\">endocrine</span> / <span class=\"tm\">acid-base problems</span> / <span class=\"tm\">temperature abnormalities</span> / <span class=\"tm\">post-concussion in trauma</span>. و <span class=\"tm\">inflammatory causes</span>، وتشمل <span class=\"tm\">infectious</span> (<span class=\"tm\">meningitis</span> / <span class=\"tm\">encephalitis</span>) و <span class=\"tm\">non-infectious</span> (<span class=\"tm\">vasculitis</span> / <span class=\"tm\">auto-immune encephalitis</span>).</p>\n<p><span class=\"tm\">N.B.</span> في حالة الـ <span class=\"tm\">trauma</span> تدور على الأسباب المسطّرة بس، أما في الحالات <span class=\"tm\">non-traumatic</span> فكل الأسباب ممكنة ما عدا <span class=\"tm\">extradural hemorrhage</span> / <span class=\"tm\">postconcussion</span>.</p>\n<p>والأهداف الأساسية أثناء الإدارة: منع المضاعفات القاتلة (أساسًا <span class=\"tm\">airway obstruction</span> / <span class=\"tm\">aspiration</span>)، واكتشاف الأمراض القابلة للعكس (<span class=\"tm\">extradural hemorrhage</span> / <span class=\"tm\">acute hydrocephalus</span> / <span class=\"tm\">metabolic problems</span> / <span class=\"tm\">cerebrovascular stroke</span>).</p>\n<h4 class=\"sh\">المسار المتدرج لإدارة DCL الحاد</h4>\n<ul><li><span class=\"tm\">Maintain ABCs</span>.</li><li><span class=\"tm\">Consider the critical medical reversible problems</span>، ومختصرة في <span class=\"tm\">DON'T</span>: <span class=\"tm\">D</span> <span class=\"tm\">Dextrose</span> لو فيه شك في <span class=\"tm\">hypoglycemia</span> أو سكر غير معروف، <span class=\"tm\">O</span> <span class=\"tm\">Oxygen</span> لو فيه <span class=\"tm\">hypoxia</span>، <span class=\"tm\">N</span> <span class=\"tm\">Naloxone</span> (<b class=\"num\">0.4 لـ 2 مجم</b>) لو فيه شك في <span class=\"tm\">opioid overdose</span>، <span class=\"tm\">T</span> <span class=\"tm\">Thiamine</span> (<b class=\"num\">100 مجم</b>) قبل الجلوكوز في عيان الـ <span class=\"tm\">alcoholic</span> / <span class=\"tm\">malnourished</span>.</li><li><span class=\"tm\">Instant laboratory investigations</span>: أهم تحليل في أول دقايق هو <span class=\"tm\">random blood sugar</span>، ومعاه <span class=\"tm\">blood gases</span> / <span class=\"tm\">electrolytes</span> / <span class=\"tm\">liver &amp; kidney functions</span> / <span class=\"tm\">sepsis markers</span>.</li><li><span class=\"tm\">Urgent non-contrast brain CT</span>: حجر الأساس في التشخيص لأنه بيكتشف أغلب أسباب <span class=\"tm\">DCL</span> الـ <span class=\"tm\">correctable organic</span> (<span class=\"tm\">bleeding</span> / <span class=\"tm\">brain edema</span> / <span class=\"tm\">hydrocephalus</span>).</li><li><span class=\"tm\">If the CT brain was normal</span>: في الحالات <span class=\"tm\">non-traumatic</span> فكر في <span class=\"tm\">metabolic pathologies</span> / <span class=\"tm\">brainstem pathologies</span> والجلطات المبكرة؛ وفي الحالات <span class=\"tm\">traumatic</span> فكر في <span class=\"tm\">post-concussion brain insult</span>.</li><li><span class=\"tm\">Toxicology screening</span> في البول والدم.</li></ul>\n<p><span class=\"tm\">أهم أولويات التشخيص في الدقايق الأولى</span>: في الحالات <span class=\"tm\">non-traumatic</span> الـ <span class=\"tm\">hypoglycemia</span> (بتقتل بسرعة وسهلة الاكتشاف والعلاج)، والـ <span class=\"tm\">cerebrovascular stroke</span> (بتتعالج كويس لو اتشخصت في الـ <span class=\"tm\">golden hours</span>)، والـ <span class=\"tm\">acute hydrocephalus</span> (طوارئ جراحة أعصاب). وفي الحالات <span class=\"tm\">traumatic</span>: <span class=\"tm\">extradural hemorrhage</span> / <span class=\"tm\">brain edema</span>.</p>\n<p><span class=\"tm\">Note</span>: الـ <span class=\"tm\">urgent</span> مش دايمًا هو الأخطر. الـ <span class=\"tm\">urgent</span> هو المرض اللي <span class=\"tm\">serious + reversible</span>؛ ولو المرض خطير لكن مش سهل علاجه، فاكتشافه مش هيغيّر نتيجة العيان.</p>\n<h4 class=\"sh\">الجلطة الدماغية</h4>\n<p>الاكتشاف المبكر مهم لأنها <span class=\"tm\">treatable pathology</span> في أول ساعات. والـ <span class=\"tm\">ischemic stroke</span> بتتعالج حسب الوقت المنقضي من البداية: <span class=\"tm\">revascularization</span> بـ <span class=\"tm\">thrombolytics</span> في أول <b class=\"num\">4.5 ساعة</b>، وبـ <span class=\"tm\">endovascular intervention</span> في أول <b class=\"num\">24 ساعة</b>.</p>\n<p>والـ <span class=\"tm\">BE-FAST mnemonic</span> بتساعد في اكتشاف الجلطة: <span class=\"tm\">B</span> <span class=\"tm\">Balance</span> (فقد توازن أو تناسق حاد)، <span class=\"tm\">E</span> <span class=\"tm\">Eyes</span> (تشوش أو ازدواج في الرؤية)، <span class=\"tm\">F</span> <span class=\"tm\">Facial weakness or asymmetry</span>، <span class=\"tm\">A</span> <span class=\"tm\">Arm or leg weakness</span>، <span class=\"tm\">S</span> <span class=\"tm\">Speech difficulty</span>، <span class=\"tm\">T</span> <span class=\"tm\">Time is brain</span>.</p>\n<p><span class=\"tm\">إمتى العيان ياخد thrombolytic therapy؟</span> لو الشروط دي متوفرة: تشخيص <span class=\"tm\">ischemic stroke</span> مؤكد سريريًا وبالتصوير، ووقت البداية معروف وفي نافذة <b class=\"num\">4.5 ساعة</b>، والـ <span class=\"tm\">CT</span> استبعد <span class=\"tm\">hemorrhage</span> / <span class=\"tm\">mass lesions</span>، و <span class=\"tm\">absolute contraindications</span> مستبعدة زي <span class=\"tm\">bleeding diathesis</span> والجراحة الحديثة، والضغط أقل من <b class=\"num\">185/110 مم زئبق</b> (ولازم ينزل قبل الـ <span class=\"tm\">thrombolytics</span> لو أعلى من كده).</p>\n<h4 class=\"sh\">ورقة أدوية الجلطة الإسكيمية</h4>\n<ul><li><span class=\"tm\">Antiplatelet therapy</span> (لو مش هيعمل <span class=\"tm\">thrombolysis</span>، أو بعد <b class=\"num\">24 ساعة</b> من الـ <span class=\"tm\">thrombolysis</span>، وبعد ما الـ <span class=\"tm\">CT</span> يستبعد أي <span class=\"tm\">hemorrhage</span>): <span class=\"tm\">Aspirin</span> تحميل <b class=\"num\">160 لـ 325 مجم</b> فم أو عن طريق <span class=\"tm\">NG tube</span> مرة واحدة، وصيانة <b class=\"num\">75 لـ 150 مجم</b> يوميًا. ولو الـ <span class=\"tm\">aspirin</span> ممنوع، <span class=\"tm\">Clopidogrel</span> تحميل <b class=\"num\">300 مجم</b> ثم <b class=\"num\">75 مجم</b> يوميًا.</li><li><span class=\"tm\">VTE prophylaxis</span>: <span class=\"tm\">low-dose LMWH</span> زي <b class=\"num\">enoxaparin 40 مجم تحت الجلد</b> يوميًا، أو <b class=\"num\">unfractionated heparin 5000 وحدة تحت الجلد كل 8 لـ 12 ساعة</b> (تبدأ بعد <b class=\"num\">24 ساعة</b> من الـ <span class=\"tm\">thrombolysis</span> أو فورًا لو مفيش خطر نزيف).</li><li><span class=\"tm\">Statin therapy</span>: <span class=\"tm\">high-intensity statin</span> زي <b class=\"num\">atorvastatin 40 لـ 80 مجم</b> فم يوميًا بغض النظر عن نسبة cholesterol الأساسية، إلا لو ممنوع، لأنه بيدي فايدة خفض الدهون وتثبيت اللويحة مع بعض.</li><li><span class=\"tm\">Blood pressure control</span> (بس لو أعلى من حدود محددة): <span class=\"tm\">continuous IV antihypertensives</span> لو الضغط أكتر من <b class=\"num\">220/120 مم زئبق</b> (بدون <span class=\"tm\">reperfusion therapy</span>) أو أكتر من <b class=\"num\">185/110</b> (قبل <span class=\"tm\">tPA</span>)، والأدوية الشائعة <span class=\"tm\">labetalol</span> / <span class=\"tm\">nicardipine</span> / <span class=\"tm\">clevidipine</span>. و <span class=\"tm\">N.B.</span> تجنب الهبوط المفاجئ في الضغط للحفاظ على <span class=\"tm\">cerebral perfusion</span>.</li><li><span class=\"tm\">Glycemic control</span>: <span class=\"tm\">insulin infusion</span> وريد أو نظام تحت الجلد لإبقاء السكر <b class=\"num\">140 لـ 180 مجم/دل</b>، ومفيش <span class=\"tm\">oral hypoglycemics</span> في مرحلة الـ <span class=\"tm\">ICU</span>.</li><li><span class=\"tm\">Supportive &amp; symptom-based drugs</span>: <span class=\"tm\">paracetamol</span> للحرارة (أكتر من <b class=\"num\">37.5 درجة</b>)، و <span class=\"tm\">osmotherapy</span> (<span class=\"tm\">mannitol</span> أو <span class=\"tm\">hypertonic saline</span>) لـ <span class=\"tm\">cerebral edema</span> لو محتاج، و <span class=\"tm\">proton pump inhibitor</span> لو على <span class=\"tm\">dual antiplatelets</span> أو <span class=\"tm\">anticoagulation</span> أو معرض لخطر <span class=\"tm\">stress ulcer</span>.</li></ul>\n<p><span class=\"tm\">Important note</span>: في الـ <span class=\"tm\">cardioembolic strokes</span> (<b class=\"num\">⁦40%⁩</b> من كل الجلطات الإسكيمية) الـ <span class=\"tm\">full anticoagulation</span> مطلوب لمنع التكرار، لكن ممكن يعمل <span class=\"tm\">hemorrhagic transformation</span> حسب حجم الاحتشاء. فأكثر ممارسة مقبولة إنك تبدأ بـ <span class=\"tm\">antiplatelets</span> وبعدها تنتقل لـ <span class=\"tm\">full anticoagulation</span> في خلال <b class=\"num\">10 لـ 14 يوم</b> من بداية الجلطة.</p>\n<h4 class=\"sh\">ارتفاع ضغط المخ: التقييم والمراقبة</h4>\n<p>كل الأدلة الحالية بتقترح إدارة <span class=\"tm\">increased intracranial pressure (ICP)</span> على <span class=\"tm\">tiers</span>، يعني مستويات أو طبقات.</p>\n<p><span class=\"tm\">Initial assessment &amp; monitoring</span>: الأولويات الطارئة هي تأمين <span class=\"tm\">airway</span> / <span class=\"tm\">breathing</span> / <span class=\"tm\">circulation</span>، والحفاظ على <span class=\"tm\">hemodynamic stability</span> / <span class=\"tm\">normothermia</span>، وتأمين المسلك الهوائي في العيان الـ <span class=\"tm\">comatose</span>. والمراقبة: <span class=\"tm\">invasive monitoring</span> هي الـ <span class=\"tm\">gold standard</span>، وخصوصًا <span class=\"tm\">external ventricular drain (EVD)</span> اللي بيسمح كمان بتصريف <span class=\"tm\">CSF</span>.</p>\n<h4 class=\"sh\">Tier 0: التدابير الأساسية</h4>\n<ul><li><span class=\"tm\">Positioning</span>: ارفع رأس السرير <b class=\"num\">30 درجة</b>، وخلي الرقبة في وضع <span class=\"tm\">neutral</span> لتجنب انسداد وريدي، وفك الـ <span class=\"tm\">cervical collar</span> لو موجود.</li><li><span class=\"tm\">Avoid hypotension</span> لتحسين <span class=\"tm\">cerebral perfusion pressure (CPP)</span>؛ ولو العيان أصلًا <span class=\"tm\">hypertensive</span> ومحتاج تحكم، استخدم أدوية قصيرة المفعول زي <span class=\"tm\">labetalol</span> أو <span class=\"tm\">esmolol</span>.</li><li><span class=\"tm\">Seizure prophylaxis</span> في الحالات عالية الخطورة زي <span class=\"tm\">severe traumatic brain injury</span>.</li></ul>\n<h4 class=\"sh\">Tier 1: العلاج الطبي الأول</h4>\n<ul><li><span class=\"tm\">Hyperosmolar therapy</span>: <span class=\"tm\">Mannitol</span> <b class=\"num\">0.25 لـ 1 جم/كجم bolus</b> مع مراقبة <span class=\"tm\">osmolarity</span> بحيث تكون <b class=\"num\">320 mOsm/kg</b> أو أقل، أو <span class=\"tm\">hypertonic saline (HTS)</span> <b class=\"num\">⁦3%⁩</b> كـ <span class=\"tm\">bolus</span> أو <span class=\"tm\">infusion</span> (<b class=\"num\">2 لـ 5 مل/كجم</b>، والجرعة المعتادة للبالغ <b class=\"num\">150 لـ 250 مل</b>) مع هدف <span class=\"tm\">sodium</span> حوالي <b class=\"num\">145 لـ 155 meq/L</b>.</li><li><span class=\"tm\">CSF drainage</span> عن طريق <span class=\"tm\">EVD</span> لخفض الـ <span class=\"tm\">ICP</span> ومراقبته، وفعال بشكل خاص لو فيه <span class=\"tm\">hydrocephalus</span> أو <span class=\"tm\">mass effect</span>.</li></ul>\n<h4 class=\"sh\">Tier 2: التصعيد المتوسط</h4>\n<ul><li><span class=\"tm\">Mild hyperventilation</span>: خفض <b class=\"num\">PaCO2</b> لفترة قصيرة لـ <b class=\"num\">30 لـ 35 مم زئبق</b> (بحد أقصى <b class=\"num\">24 ساعة</b>) لإحداث <span class=\"tm\">vasoconstriction</span>، مع مراقبة <span class=\"tm\">cerebral oxygenation</span> عن قرب لو ممكن بسبب خطر <span class=\"tm\">ischemia</span>.</li><li><span class=\"tm\">Intensify sedation</span>: تعميق التهدئة (زي <span class=\"tm\">propofol infusion</span>) لتقليل <span class=\"tm\">cerebral metabolic demand</span>، مع مراقبة الضغط بحذر وإدارة <span class=\"tm\">hypotension</span> لو حصل.</li><li><span class=\"tm\">Hypothermia</span> (<b class=\"num\">32 لـ 34 درجة</b>) ممكن تساعد في خفض الـ <span class=\"tm\">ICP</span>، ولو مش ممكن فالحد الأدنى تتجنب الحمى.</li><li><span class=\"tm\">Barbiturates</span> مع <span class=\"tm\">EEG monitoring</span> خيار تاني، ومحجوزة للـ <span class=\"tm\">refractory ICP</span> بسبب خطر <span class=\"tm\">cardiovascular suppression</span>.</li></ul>\n<h4 class=\"sh\">Tier 3: العلاج الجراحي الإنقاذي</h4>\n<ul><li><span class=\"tm\">Decompressive surgery</span>: <span class=\"tm\">resection or evacuation</span> للـ <span class=\"tm\">mass lesions</span> لو موجودة زي <span class=\"tm\">hematoma</span> / <span class=\"tm\">abscess</span> / <span class=\"tm\">tense pneumocephalus</span>.</li><li><span class=\"tm\">Decompressive craniectomy</span>: إزالة جزء من قبة الجمجمة للسماح بتورم المخ، وده بيقلل الـ <span class=\"tm\">ICP</span> فورًا، ولازم تكون كبيرة بدرجة كافية (<b class=\"num\">12 × 15 سم</b> أو أكتر). ومضاعفاتها <span class=\"tm\">hydrocephalus</span> / <span class=\"tm\">hygroma</span> / <span class=\"tm\">infection</span>.</li></ul>\n<p><span class=\"tm\">Monitoring &amp; weaning</span>: لما الـ <span class=\"tm\">ICP</span> يتضبط أكتر من <b class=\"num\">24 ساعة</b>، قلل <span class=\"tm\">barbiturates</span> / <span class=\"tm\">sedation</span> / <span class=\"tm\">hyperosmolar therapy</span> بالتدريج، وشيل <span class=\"tm\">ICP monitor</span> بعد حوالي <b class=\"num\">72 ساعة</b> من الاستقرار. والـ <span class=\"tm\">cranioplasty</span> (إرجاع الـ <span class=\"tm\">bone flap</span>) بتتخطط، والأفضل بين <b class=\"num\">15 لـ 90 يوم</b> بعد الـ <span class=\"tm\">craniectomy</span>.</p>\n<h4 class=\"sh\">حالة الصرع المستمر (status epilepticus)</h4>\n<p><span class=\"tm\">Status epilepticus (SE)</span> طوارئ عصبية ناتجة عن فشل آليات إنهاء النوبة أو بدء آليات بتؤدي لنوبات مطولة. وعمليًا بتتعرف كـ <span class=\"tm\">continuous seizure activity</span> لمدة <b class=\"num\">5 دقايق</b> أو أكتر، أو نوبات متكررة بدون رجوع الوعي للأساس بينهم.</p>\n<p>والتقسيم: <span class=\"tm\">Convulsive SE</span> نوبات <span class=\"tm\">generalized tonic-clonic</span> لمدة <b class=\"num\">5 دقايق</b> أو أكتر أو متكررة بدون رجوع للأساس. و <span class=\"tm\">Non-convulsive SE</span> نشاط نوبي مستمر بدون أعراض حركية بارزة، وغالبًا بيتكشف بالـ <span class=\"tm\">EEG</span>. و <span class=\"tm\">Refractory SE</span> نوبات مستمرة رغم <span class=\"tm\">first-line</span> (<span class=\"tm\">benzodiazepine</span>) و <span class=\"tm\">second-line</span> (<span class=\"tm\">antiseizure drug</span>) بشكل كافي. و <span class=\"tm\">Super-refractory SE</span> نوبات مستمرة <b class=\"num\">24 ساعة</b> أو أكتر بعد بدء <span class=\"tm\">anesthetic therapy</span> أو بترجع عند سحبها.</p>\n<h4 class=\"sh\">الجدول الزمني لعلاج status epilepticus</h4>\n<ul><li><b class=\"num\">أول 5 لـ 10 دقايق: first line antiseizure therapy</b>. الـ <span class=\"tm\">benzodiazepines</span> أول اختيار، وأي واحد من: <span class=\"tm\">Lorazepam</span> <b class=\"num\">0.1 مجم/كجم</b> وريد (بحد أقصى <b class=\"num\">4 مجم</b>)، أو <span class=\"tm\">Midazolam</span> <b class=\"num\">0.2 مجم/كجم</b> عضل أو أنف أو وريد (بحد أقصى <b class=\"num\">10 مجم</b>)، أو <span class=\"tm\">Diazepam</span> <b class=\"num\">0.15 لـ 0.2 مجم/كجم</b> وريد أو شرجي (بحد أقصى <b class=\"num\">10 لـ 20 مجم</b>). وتكرر مرة واحدة لو مفيش استجابة في <b class=\"num\">5 لـ 10 دقايق</b>، مع بدء <span class=\"tm\">full continuous monitoring</span>.</li><li><b class=\"num\">10 لـ 20 دقيقة: second line antiepileptic loading</b> لو النوبات استمرت بعد الـ <span class=\"tm\">benzodiazepines</span>، وواحد من: <span class=\"tm\">Levetiracetam</span> <b class=\"num\">40 لـ 60 مجم/كجم</b> وريد (بحد أقصى <b class=\"num\">4.5 جم</b>)، أو <span class=\"tm\">Fosphenytoin</span> <b class=\"num\">20 مجم PE/كجم</b> وريد (بحد أقصى <b class=\"num\">1500 مجم PE</b>)، أو <span class=\"tm\">Valproate</span> <b class=\"num\">40 لـ 60 مجم/كجم</b> وريد (بحد أقصى <b class=\"num\">3000 مجم</b>).</li><li><b class=\"num\">20 لـ 40 دقيقة: refractory status epilepticus</b>. أمّن المسلك الهوائي مع <span class=\"tm\">intubation</span> لو لسه، و <span class=\"tm\">continuous EEG monitoring</span> لو ممكن، واعمل <span class=\"tm\">coma</span> بـ <span class=\"tm\">continuous infusion</span> لواحد من: <span class=\"tm\">Midazolam</span> (<b class=\"num\">0.1 لـ 0.4 مجم/كجم/ساعة</b>)، أو <span class=\"tm\">Propofol</span> (ابدأ <b class=\"num\">1 لـ 2 مجم/كجم</b> وعدّل لحد <b class=\"num\">4 لـ 10 مجم/كجم/ساعة</b>)، أو <span class=\"tm\">Ketamine</span> (خصوصًا لو <span class=\"tm\">hypotensive</span> أو في الحالات الـ <span class=\"tm\">refractory</span>، ابدأ <b class=\"num\">1 مجم/كجم/ساعة</b> وعدّل لحد <b class=\"num\">5 مجم/كجم/ساعة</b>).</li><li><b class=\"num\">40 لـ 60 دقيقة: super-refractory status epilepticus</b>. حسّن أهداف الـ <span class=\"tm\">continuous EEG</span>، وفكر في <span class=\"tm\">thiopental</span> أو <span class=\"tm\">pentobarbital infusion</span>، وإضافة <span class=\"tm\">ketamine</span>، و <span class=\"tm\">immunotherapy</span> لو فيه شك في سبب <span class=\"tm\">autoimmune</span>. واطلب مساعدة <span class=\"tm\">expert neurologist</span>.</li></ul>\n<p><span class=\"tm\">Parallel actions and investigations</span> أثناء كده: <span class=\"tm\">blood glucose</span> / <span class=\"tm\">electrolytes</span> / <span class=\"tm\">Ca/Mg/Phos</span>، و <span class=\"tm\">ABG</span> / <span class=\"tm\">lactate</span>، ومستويات <span class=\"tm\">antiepileptic drugs</span> لو العيان معروف عنده صرع، و <span class=\"tm\">toxicology screening</span> / <span class=\"tm\">infection screening</span>، و <span class=\"tm\">CT/MRI brain</span> بعد الاستقرار.</p>",
        "questions": [
            {
                "q": "عيان فاقد الوعي ووصل الطوارئ، ولسه مفيش أي تحاليل. إيه أهم تحليل في أول دقايق حسب الفصل، وإيه اللي بيتعمل معاه في نفس المسار؟",
                "opts": [
                    "A. CT brain على طول قبل أي حاجة.",
                    "B. random blood sugar، ومعاه DON'T: dextrose لو فيه شك في hypoglycemia، oxygen لو فيه hypoxia، naloxone لو فيه شك في opioid overdose، وthiamine قبل الجلوكوز في الـ alcoholic والـ malnourished.",
                    "C. toxicology screening الأول.",
                    "D. lumbar puncture."
                ],
                "ans": "B",
                "why": "الفصل بيقول إن أهم تحليل في أول دقايق هو random blood sugar، وإن المسار المتدرج بيبدأ بـ ABCs وبعدها DON'T (Dextrose وOxygen وNaloxone وThiamine قبل الجلوكوز في الـ alcoholic والـ malnourished)، وبعدها التحاليل الفورية ثم CT brain بدون صبغة.",
                "others": [
                    "A — الـ CT حجر الأساس لكن مش أول خطوة، والأولوية للـ ABCs وللأسباب القابلة للعكس فورًا.",
                    "C — الـ toxicology في خطوة متأخرة (الخطوة السادسة).",
                    "D — مش مذكور كخطوة في المسار المتدرج، والـ CT هو التصوير المطلوب."
                ]
            },
            {
                "q": "عيان عنده جلطة إسكيمية، الضغط 195/115، ومستوفي شروط الـ thrombolysis. إيه اللي الفصل بيقوله؟",
                "opts": [
                    "A. ابدأ الـ thrombolytics على طول والضغط مش مهم.",
                    "B. الضغط لازم ينزل لأقل من 185/110 قبل الـ thrombolytics، مع تجنب الهبوط المفاجئ للحفاظ على cerebral perfusion.",
                    "C. نزّل الضغط لأقل من 140/90 قبل أي حاجة.",
                    "D. الضغط ده مش محتاج تدخل."
                ],
                "ans": "B",
                "why": "الفصل بيحط من شروط الـ thrombolytic therapy إن الضغط أقل من 185/110 مم زئبق، وإن الضغط لازم ينزل قبل الـ thrombolytics لو أعلى من كده، وبيحذر من الهبوط المفاجئ للحفاظ على cerebral perfusion.",
                "others": [
                    "A — الفصل بيشترط الضغط أقل من 185/110 قبل الحقن.",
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
                "why": "الفصل بيحدد في 10-20 دقيقة second line antiepileptic loading لو النوبات استمرت بعد الـ benzodiazepines، بالجرعات دي بالظبط.",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">المقدمة وتصنيف الشدة (KDIGO)</h4>\n<p>الـ <span class=\"tm\">acute kidney injury (AKI)</span> مضاعفة شائعة وخطيرة في العيان الحرج، ومرتبطة بزيادة الـ <span class=\"tm\">morbidity</span> والـ <span class=\"tm\">mortality</span> وطول الإقامة في الـ <span class=\"tm\">ICU</span>. ودور طبيب العناية إنه يشخص ويقيّم ويدير الـ <span class=\"tm\">AKI</span> بسرعة لمنع التقدم وتقليل المضاعفات، والفصل ده بيدي نظرة مختصرة على الـ <span class=\"tm\">pathophysiology</span> والأسباب والتقييم الأولي والإدارة المبكرة.</p>\n<p>والتصنيف حسب <span class=\"tm\">KDIGO</span> بيعتمد على الـ <span class=\"tm\">serum creatinine</span> والـ <span class=\"tm\">urine output</span>:</p>\n<ul><li><b class=\"num\">Stage 1</b>: الـ <span class=\"tm\">creatinine</span> من <b class=\"num\">1.5 لـ 1.9</b> ضعف الأساس، أو زيادة بمقدار <b class=\"num\">0.3 مجم/دل</b> أو أكتر، والـ <span class=\"tm\">urine output</span> أقل من <b class=\"num\">0.5 مل/كجم/ساعة</b> لمدة <b class=\"num\">6 لـ 12 ساعة</b>.</li><li><b class=\"num\">Stage 2</b>: الـ <span class=\"tm\">creatinine</span> من <b class=\"num\">2 لـ 2.9</b> ضعف الأساس، والـ <span class=\"tm\">urine output</span> أقل من <b class=\"num\">0.5 مل/كجم/ساعة</b> لمدة <b class=\"num\">12 ساعة</b> أو أكتر.</li><li><b class=\"num\">Stage 3</b>: الـ <span class=\"tm\">creatinine</span> <b class=\"num\">3</b> أضعاف الأساس، أو زيادة لـ <b class=\"num\">4 مجم/دل</b> أو أكتر، أو بدء <span class=\"tm\">RRT</span>.</li></ul>\n<p><span class=\"tm\">Note</span>: لما تستخدم الـ <span class=\"tm\">urine output</span> لتعريف الـ <span class=\"tm\">AKI</span>، لازم الـ <span class=\"tm\">oliguria</span> تستمر أكتر من <b class=\"num\">6 ساعات</b>؛ فما تستعجلش وتحكم على العيان إنه <span class=\"tm\">AKI</span> قبل ما تعدي <b class=\"num\">6 ساعات</b> من الـ <span class=\"tm\">oliguria</span>.</p>\n<h4 class=\"sh\">الفيزيولوجيا المرضية في الـ ICU</h4>\n<p>الـ <span class=\"tm\">AKI</span> ناتجة عن طيف واسع من الأذى، وبيتصنف عادةً لـ <span class=\"tm\">prerenal</span> (نقص الـ <span class=\"tm\">renal perfusion</span> بسبب <span class=\"tm\">hypotension</span> أو <span class=\"tm\">hypovolemia</span> أو <span class=\"tm\">shock</span>)، و <span class=\"tm\">intrinsic (renal)</span> (أذى تركيبي في الـ <span class=\"tm\">glomeruli</span> أو <span class=\"tm\">tubules</span> أو <span class=\"tm\">interstitium</span> أو <span class=\"tm\">vasculature</span>)، و <span class=\"tm\">postrenal</span> (انسداد في تدفق البول).</p>\n<p>وأشهر سبب للـ <span class=\"tm\">intrinsic</span> هو <span class=\"tm\">tubular injury (acute tubular necrosis, ATN)</span>، وهو أنجح سبب للـ <span class=\"tm\">AKI</span> في العيان الحرج. والـ <span class=\"tm\">ATN</span> بتيجي من <span class=\"tm\">ischemia</span> أو <span class=\"tm\">sepsis</span> أو <span class=\"tm\">nephrotoxins</span>، وخلل وظيفة الـ <span class=\"tm\">tubules</span> بيؤدي لـ <span class=\"tm\">decreased GFR</span> / <span class=\"tm\">tubular obstruction</span> / <span class=\"tm\">filtrate back-leak</span> / <span class=\"tm\">dysregulated reabsorption/secretion</span>.</p>\n<h4 class=\"sh\">ليه خلل الـ tubules أشيع من خلل الـ glomeruli في الـ ICU؟</h4>\n<p>الـ <span class=\"tm\">tubular system</span> بيتأثر بالـ <span class=\"tm\">acute ischemic insults</span> أكتر من الـ <span class=\"tm\">glomerular system</span>. وأمراض الـ <span class=\"tm\">glomeruli</span> (زي <span class=\"tm\">glomerulonephritis</span>) عادةً <span class=\"tm\">immune-mediated</span> وفرصتها أقل إنها تظهر كـ <span class=\"tm\">de novo AKI</span> في عيان الـ <span class=\"tm\">ICU</span>. أما الـ <span class=\"tm\">tubular injury</span> فبتحصل مباشرة من <span class=\"tm\">hemodynamic instability</span> / <span class=\"tm\">sepsis</span> / <span class=\"tm\">nephrotoxic medications</span> / <span class=\"tm\">contrast exposure</span>، وكل دي مشاكل شائعة في العناية.</p>\n<p><span class=\"tm\">وليه الـ ATN بتظهر بـ oliguria مع إن وظيفة الـ tubules الأساسية هي إعادة امتصاص الـ glomerular filtrate؟</span> ده تناقض ظاهري، والسبب إن الـ <span class=\"tm\">tubular reabsorption</span> مضطربة بس العيان غالبًا <span class=\"tm\">oliguric</span> لثلاث أسباب: (1) <span class=\"tm\">reduced GFR</span> بسبب <span class=\"tm\">intrarenal vasoconstriction</span> / <span class=\"tm\">tubuloglomerular feedback</span>، و(2) <span class=\"tm\">tubular obstruction</span> بالخلايا الميتة والـ <span class=\"tm\">casts</span>، و(3) <span class=\"tm\">back-leak</span> للـ <span class=\"tm\">filtrate</span> في الـ <span class=\"tm\">interstitium</span> من خلال الـ <span class=\"tm\">epithelium</span> المتضرر. فإجمالي الـ <span class=\"tm\">urine output</span> بيقل رغم اضطراب الامتصاص. وفي مرحلة الـ <span class=\"tm\">recovery</span> بيتحسن الـ <span class=\"tm\">GFR</span> قبل ما ترجع قدرة الـ <span class=\"tm\">tubules</span> على الامتصاص، وده سبب الـ <span class=\"tm\">polyuric phase</span> في الـ <span class=\"tm\">AKI</span>.</p>\n<h4 class=\"sh\">جدول: أمراض الـ glomeruli مقابل أمراض الـ tubules</h4>\n<ul><li><span class=\"tm\">Primary site of injury</span>: في الـ <span class=\"tm\">glomerular disease</span> الـ <span class=\"tm\">glomerular capillaries</span> / <span class=\"tm\">basement membrane</span>، وفي الـ <span class=\"tm\">tubular disease (ATN)</span> الـ <span class=\"tm\">tubular epithelial cells</span>.</li><li><span class=\"tm\">Main physiological role</span>: في الـ <span class=\"tm\">glomerular</span> الـ <span class=\"tm\">filtration of plasma</span> اللي بتحدد الـ <span class=\"tm\">GFR</span>، وفي الـ <span class=\"tm\">tubular</span> الـ <span class=\"tm\">reabsorption &amp; secretion</span> اللي بتحدد توازن الـ <span class=\"tm\">electrolyte</span> والسوائل.</li><li><span class=\"tm\">Effect of injury</span>: في الـ <span class=\"tm\">glomerular</span> اضطراب في الـ <span class=\"tm\">filtration barrier</span> بيؤدي لـ <span class=\"tm\">proteinuria</span> / <span class=\"tm\">hematuria</span>، وفي الـ <span class=\"tm\">tubular</span> اضطراب في الـ <span class=\"tm\">reabsorption/secretion</span> بيؤدي لاختلال الـ <span class=\"tm\">electrolyte/acid-base</span>.</li><li><span class=\"tm\">Typical urine findings</span>: في الـ <span class=\"tm\">glomerular</span> <span class=\"tm\">RBC casts</span> / <span class=\"tm\">dysmorphic RBCs</span> / <span class=\"tm\">proteinuria</span> وغالبًا بكميات كبيرة، وفي الـ <span class=\"tm\">tubular</span> <span class=\"tm\">muddy brown granular casts</span> / <span class=\"tm\">epithelial cell casts</span> / <span class=\"tm\">mild proteinuria</span>.</li><li><span class=\"tm\">Urine volume</span>: في الـ <span class=\"tm\">glomerular</span> عادةً محفوظ أو قليل شوية، وفي الـ <span class=\"tm\">tubular</span> <span class=\"tm\">oliguria</span> في بداية الـ <span class=\"tm\">ATN</span> / <span class=\"tm\">polyuria</span> في مرحلة الـ <span class=\"tm\">recovery</span>.</li><li><span class=\"tm\">Clinical features</span>: في الـ <span class=\"tm\">glomerular</span> <span class=\"tm\">edema</span> / <span class=\"tm\">hypertension</span> / <span class=\"tm\">hematuria</span>، وفي الـ <span class=\"tm\">tubular</span> <span class=\"tm\">AKI</span> مع <span class=\"tm\">oliguria/anuria</span> / <span class=\"tm\">uremia</span> / <span class=\"tm\">hyperkalemia</span> / <span class=\"tm\">acidosis</span>.</li><li><span class=\"tm\">ICU relevance</span>: الـ <span class=\"tm\">glomerular</span> <span class=\"tm\">rare</span> كـ <span class=\"tm\">new-onset</span> في العناية، والـ <span class=\"tm\">tubular</span> هي <span class=\"tm\">most common AKI cause in ICU</span>.</li></ul>\n<h4 class=\"sh\">التقييم الأولي للعيان اللي عنده AKI</h4>\n<ul><li><span class=\"tm\">History and risk factors</span>: <span class=\"tm\">hypotension</span> / <span class=\"tm\">sepsis</span> / <span class=\"tm\">trauma</span> / <span class=\"tm\">surgery</span> والتعرّض لـ <span class=\"tm\">nephrotoxin</span> (<span class=\"tm\">aminoglycosides</span> / <span class=\"tm\">contrast</span> / <span class=\"tm\">NSAIDs</span>).</li><li><span class=\"tm\">Evaluate for pre-renal and post-renal possibilities</span>: حافظ على <b class=\"num\">MAP أكتر من 65 مم زئبق</b> وقيّم حالة الـ <span class=\"tm\">volume status</span>، وما تستخدمش الـ <span class=\"tm\">low CVP</span> كعلامة على الـ <span class=\"tm\">hypovolemia</span> لأن ده خطأ كبير وممكن يكون قاتل: الـ <span class=\"tm\">low CVP</span> قيمة طبيعية ومش معناها إن العيان <span class=\"tm\">hypovolemic</span>. واستبعد علامات الانسداد (<span class=\"tm\">bladder distension</span> بالـ <span class=\"tm\">ultrasound</span>، و <span class=\"tm\">catheter blockage</span>).</li><li><span class=\"tm\">Investigations</span>: <span class=\"tm\">serum creatinine</span> / <span class=\"tm\">urea</span> / <span class=\"tm\">electrolytes</span> (<span class=\"tm\">K</span> / <span class=\"tm\">Mg</span> / <span class=\"tm\">phosphate</span>) و <span class=\"tm\">acid-base status</span>؛ و <span class=\"tm\">urinalysis</span> / <span class=\"tm\">urine microscopy</span> للـ <span class=\"tm\">casts</span> / <span class=\"tm\">proteinuria</span> / <span class=\"tm\">hematuria</span>.</li><li><span class=\"tm\">Imaging</span>: <span class=\"tm\">ultrasound</span> لاستبعاد الانسداد وتقييم حجم الكلية و <span class=\"tm\">echogenicity</span>.</li></ul>\n<h4 class=\"sh\">استراتيجية الإدارة</h4>\n<p><b class=\"num\">1) تثبيت الـ renal perfusion</b>: اضمن <span class=\"tm\">adequate renal perfusion</span> بتظبيط الـ <span class=\"tm\">fluid balance</span> والـ <span class=\"tm\">mean arterial pressure</span> (<b class=\"num\">MAP أكتر من 65 مم زئبق</b>). والـ <span class=\"tm\">high CVP</span> بيضر الـ <span class=\"tm\">renal perfusion</span> لأن <span class=\"tm\">renal perfusion pressure = MAP − CVP</span>؛ فلازم تتجنب الـ <span class=\"tm\">high CVP</span>، ولو موجود حاول ترفع الـ <span class=\"tm\">MAP</span> بشكل معتدل تعويضًا لتأثيره على الـ <span class=\"tm\">renal perfusion pressure</span>.</p>\n<p><b class=\"num\">2) تصحيح الـ hypovolemia لو موجودة</b> بـ <span class=\"tm\">boluses</span> من الـ <span class=\"tm\">balanced crystalloids</span> (<span class=\"tm\">Ringer's lactate</span> أو <span class=\"tm\">acetate</span>، وتجنب الـ <span class=\"tm\">normal saline</span>).</p>\n<p>والطرق المناسبة لتأكيد الـ <span class=\"tm\">hypovolemia</span>:</p>\n<ul><li>وجود الـ <span class=\"tm\">oliguria</span> شرط ضروري لاقتراح احتمال الـ <span class=\"tm\">hypovolemia</span>. ولو العيان عنده <span class=\"tm\">impaired chemistry</span> (<span class=\"tm\">urea</span> / <span class=\"tm\">creatinine</span> / <span class=\"tm\">K</span> / <span class=\"tm\">blood gases</span>) بدون <span class=\"tm\">oliguria</span>، فدي مش <span class=\"tm\">pre-renal pathology</span>. لكن وجود الـ <span class=\"tm\">oliguria</span> بيقترح الـ <span class=\"tm\">hypovolemia</span> ومش بيؤكدها، لأن الـ <span class=\"tm\">oliguria</span> موجودة في أمراض كتير وما ينفعش تبقى العلامة الوحيدة.</li><li>اكتشاف <span class=\"tm\">low cardiac output</span> (أو <span class=\"tm\">VTI</span>) اللي بيزيد مع <span class=\"tm\">passive leg raising test</span> أو بعد إعطاء <b class=\"num\">250 مل crystalloid</b> على <b class=\"num\">10 دقايق</b> (<span class=\"tm\">fluid challenge test</span>).</li><li>تاريخ واضح جدًا لفقد سوائل: عيان واصل جديد بـ <span class=\"tm\">burn</span> أو <span class=\"tm\">DKA</span> أو <span class=\"tm\">high output fistula</span> أو <span class=\"tm\">bleeding</span> أو عجوز <span class=\"tm\">neglected</span>.</li></ul>\n<p><span class=\"tm\">N.B.</span> إعطاء سوائل لعيان عنده <span class=\"tm\">low CVP</span> ما يتعملش أبدًا، لأن الـ <span class=\"tm\">low CVP</span> قيمة طبيعية ومش بتعكس الـ <span class=\"tm\">hypovolemia</span>.</p>\n<p>والطرق المناسبة لاستبعاد الـ <span class=\"tm\">hypovolemia</span>:</p>\n<ul><li>لو العيان <span class=\"tm\">not oliguric</span>، فالحالة أقل احتمالًا إنها <span class=\"tm\">pre-renal</span>.</li><li>وجود <span class=\"tm\">edema</span> سريريًا (زي ورم في الطرفين العلوي والسفلي) أو بالأشعة (<span class=\"tm\">B lines</span> في <span class=\"tm\">lung ultrasound</span> / <span class=\"tm\">pleural effusion</span> / <span class=\"tm\">pericardial effusion</span> / <span class=\"tm\">ascites</span> / <span class=\"tm\">abdominal wall edema</span>).</li><li>وجود <span class=\"tm\">high cardiac output</span> (أو <span class=\"tm\">VTI</span>) بيستبعد الـ <span class=\"tm\">hypovolemia</span>.</li><li>الـ <span class=\"tm\">high CVP</span> ممكن يساعد في القرار لأنه بيعكس إن إعطاء سوائل هيضر؛ وهو ممكن يعكس <span class=\"tm\">systemic venous congestion</span>، لكن ممكن كمان يكون بسبب <span class=\"tm\">right-sided heart failure</span>.</li></ul>\n<p><b class=\"num\">3) تحديد وإزالة العوامل المحرّضة</b> (زي الأدوية الـ <span class=\"tm\">nephrotoxic</span> ومصدر الـ <span class=\"tm\">sepsis</span>) و <span class=\"tm\">تعديل جرعات الأدوية حسب creatinine clearance</span>.</p>\n<p><b class=\"num\">4)</b> لو الـ <span class=\"tm\">pre-renal</span> والـ <span class=\"tm\">post-renal</span> اتستبعدوا، فسبب الـ <span class=\"tm\">AKI</span> في الأغلب <span class=\"tm\">renal etiology</span> وإدارتها غالبًا <span class=\"tm\">conservative</span>.</p>\n<p><b class=\"num\">5) تدابير داعمة عامة في كل الحالات</b>:</p>\n<ul><li><span class=\"tm\">Strict monitoring</span>: الـ <span class=\"tm\">fluid balance</span> (in/out) كل <b class=\"num\">4 ساعات</b>؛ والـ <span class=\"tm\">chemistry</span>: <span class=\"tm\">serum K</span> / <span class=\"tm\">blood gases</span> كل <b class=\"num\">12 ساعة</b> وبعد كل تصحيح؛ وباقي وظايف الكلى (<span class=\"tm\">serum creatinine</span> / <span class=\"tm\">urea</span>) تتقاس يوميًا.</li><li>قلل السوائل وحافظ على <span class=\"tm\">zero balance</span> لتجنب الـ <span class=\"tm\">fluid overload</span>.</li><li>صحّح المشاكل الخطيرة: <span class=\"tm\">diuresis</span> لو فيه <span class=\"tm\">congestion</span>، و <span class=\"tm\">anti-hyperkalemia measures</span>، و <span class=\"tm\">sodium bicarbonate</span> في الـ <span class=\"tm\">metabolic acidosis</span> لو الـ <b class=\"num\">pH أقل من 7.2</b>.</li></ul>\n<p><b class=\"num\">6) الـ Renal Replacement Therapy (RRT)</b>: دواعيها بتتلخص في <span class=\"tm\">critical clinical and metabolic pathologies resistant to medical correction</span>:</p>\n<ul><li><span class=\"tm\">Refractory hyperkalemia</span> (<b class=\"num\">K أكتر من 7 mmol/L</b>).</li><li><span class=\"tm\">Persistent acidosis</span> رغم التصحيح القوي بـ <b class=\"num\">NaHCO3</b>.</li><li><span class=\"tm\">Severe congestion</span> مش مستجيبة للـ <span class=\"tm\">aggressive diuresis</span>.</li><li><span class=\"tm\">Uremic complications</span> (<span class=\"tm\">encephalopathy</span> / <span class=\"tm\">pericarditis</span>).</li><li><span class=\"tm\">Persistent anuria</span> لمدة أكتر من <b class=\"num\">48 ساعة</b>.</li></ul>\n<p>و <span class=\"tm\">اختيار الـ modality</span> بين <span class=\"tm\">intermittent hemodialysis</span> / <span class=\"tm\">continuous RRT</span> بيعتمد على <span class=\"tm\">hemodynamic stability</span> والموارد المتاحة.</p>\n<h4 class=\"sh\">دواعي المدرات في العيان الحرج</h4>\n<ul><li>علاج الـ <span class=\"tm\">fluid overload</span> (حتى لو الضغط واطي).</li><li>الوقاية من الـ <span class=\"tm\">fluid overload</span> (زي عيان <span class=\"tm\">oliguric</span> محتاج سوائل أساسية زي منتجات الدم أو التغذية).</li><li><span class=\"tm\">Forced diuresis</span> لإزالة السموم.</li><li><span class=\"tm\">Stress dose furosemide</span> (<b class=\"num\">10 لـ 20 مجم</b>) لعيان <span class=\"tm\">CVS stable</span> / <span class=\"tm\">well hydrated</span> وعنده <span class=\"tm\">oliguria</span> أكتر من <b class=\"num\">3 ساعات</b> أثناء الجراحة أو <b class=\"num\">6 ساعات</b> في الـ <span class=\"tm\">ICU</span>.</li></ul>\n<h4 class=\"sh\">المسار المتدرج للـ AKI</h4>\n<p>المسار بيبدأ بسؤال واحد: العيان <span class=\"tm\">with oliguria</span> ولا <span class=\"tm\">without oliguria</span>؟</p>\n<ul><li>لو <span class=\"tm\">with oliguria</span>: حافظ على <b class=\"num\">MAP أكتر من 65 مم زئبق</b>، وافحص الـ <span class=\"tm\">volume status</span> (<span class=\"tm\">NOT CVP</span>)، واستبعد الـ <span class=\"tm\">post-renal obstruction</span>. لو كل حاجة طبيعية، فمفيش <span class=\"tm\">pre-renal</span> ولا <span class=\"tm\">post-renal pathology</span>.</li><li>ولو <span class=\"tm\">without oliguria</span>: الطريق بيوصّل مباشرة لنفس النقطة، إن الـ <span class=\"tm\">renal pathology is confirmed</span>.</li><li>لما تتأكد الـ <span class=\"tm\">renal pathology</span>، تعمل <b class=\"num\">5 نقط</b>: (1) تصحيح المشاكل الخطيرة: <span class=\"tm\">congestion</span> يروح <span class=\"tm\">diuresis</span>، و <span class=\"tm\">hyperkalemia</span> تتصحح، و <span class=\"tm\">acidosis</span> تتصحح؛ و(2) انتظار الـ <span class=\"tm\">recovery</span>، ولو فيه <b class=\"num\">persistent anuria لمدة 48 ساعة</b> يروح <span class=\"tm\">RRT</span>؛ و(3) تقليل السوائل؛ و(4) وقف الأدوية الـ <span class=\"tm\">nephrotoxic</span> وتعديل الجرعات؛ و(5) لو المشكلة مستمرة رغم التصحيح الكامل أو فيه <span class=\"tm\">uremic encephalopathy</span>، يروح <span class=\"tm\">renal replacement therapy</span>.</li></ul>\n<h4 class=\"sh\">أخطاء شائعة لازم تتجنبها</h4>\n<ul><li>ما تستخدمش الـ <span class=\"tm\">low CVP</span> كعلامة على الـ <span class=\"tm\">hypovolemia</span>.</li><li>ما تستخدمش <span class=\"tm\">dopamine</span> بجرعة <span class=\"tm\">renal dose</span>.</li><li>ما تدّيش <span class=\"tm\">diuretics</span> للوقاية من الـ <span class=\"tm\">AKI</span> أو علاجه؛ استخدمها للوقاية من الـ <span class=\"tm\">congestion</span> أو علاجه.</li></ul>",
        "questions": [
            {
                "q": "عيان في الـ ICU عنده oliguria، والـ CVP واطي (3 مم زئبق). إيه التصرف الصح حسب الفصل؟",
                "opts": [
                    "A. تديله سوائل بسرعة لأن الـ low CVP معناه hypovolemia.",
                    "B. ما تعتمدش على الـ CVP: تحافظ على MAP أكتر من 65، وتقيّم الـ volume status بطرق تانية (passive leg raising أو fluid challenge)، وتستبعد الانسداد.",
                    "C. تبدأ dopamine بجرعة renal dose.",
                    "D. تبدأ RRT على طول."
                ],
                "ans": "B",
                "why": "الفصل بيقول صريح إن low CVP قيمة طبيعية ومش بتعكس hypovolemia، وإن استخدامها كعلامة على الـ hypovolemia خطأ كبير وممكن يكون قاتل، والبديل إنك تحافظ على MAP أكتر من 65 وتقيّم الـ volume status وتستبعد الـ post-renal obstruction.",
                "others": [
                    "A — الفصل بيحذر إن إعطاء سوائل لعيان low CVP ما يتعملش أبدًا.",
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
                "why": "الفصل بيشرح التناقض بثلاث mechanisms: reduced GFR، وtubular obstruction بالخلايا النخرية والـ casts، وback-leak للـ filtrate في الـ interstitium من الـ epithelium المتضرر، فإجمالي الـ urine output بيقل رغم اضطراب الامتصاص.",
                "others": [
                    "A — الامتصاص مضطرب مش زايد، والـ oliguria سببها mechanisms التلاتة.",
                    "C — الـ GFR بيقل مش بتتوقف، والـ polyuric phase بتحصل في الـ recovery.",
                    "D — الـ ADH مش تفسير الفصل هنا."
                ]
            },
            {
                "q": "عيان عنده AKI ومش محتاج RRT لسه. إيه أهداف المراقبة والتدابير الداعمة اللي الفصل بيحددها؟",
                "opts": [
                    "A. fluid balance كل 12 ساعة، وK وblood gases أسبوعيًا.",
                    "B. fluid balance كل 4 ساعات، وserum K وblood gases كل 12 ساعة وبعد كل تصحيح، وcreatinine وurea يوميًا، مع تقليل السوائل والحفاظ على zero balance.",
                    "C. مفيش مراقبة مطلوبة غير creatinine يوميًا.",
                    "D. سوائل بكميات كبيرة للحفاظ على urine output."
                ],
                "ans": "B",
                "why": "الفصل بيحدد strict monitoring: fluid balance كل 4 ساعات، وchemistry (serum K وblood gases) كل 12 ساعة وبعد كل تصحيح، ووظايف الكلى (creatinine وurea) يوميًا، مع تقليل السوائل والحفاظ على zero balance لتجنب fluid overload.",
                "others": [
                    "A — التوقيتات غلط، والـ fluid balance كل 4 ساعات والـ chemistry كل 12 ساعة.",
                    "C — المراقبة أوسع من كده بكتير.",
                    "D — الفصل بيقول العكس: restrict fluids وkeep zero balance."
                ]
            },
            {
                "q": "إيه دواعي الـ RRT الخمسة اللي الفصل بيلخصها؟",
                "opts": [
                    "A. أي عيان عنده oliguria أكتر من 6 ساعات.",
                    "B. refractory hyperkalemia (K أكتر من 7)، acidosis مستمر رغم NaHCO3، severe congestion مش مستجيبة للـ diuresis، uremic complications (encephalopathy وpericarditis)، وpersistent anuria أكتر من 48 ساعة.",
                    "C. creatinine أكتر من 2 مجم/دل.",
                    "D. كل عيان AKI في الـ ICU."
                ],
                "ans": "B",
                "why": "الفصل بيلخص دواعي الـ RRT في critical clinical and metabolic pathologies resistant to medical correction، وبيسرد الخمسة: refractory hyperkalemia، persistent acidosis، severe congestion، uremic complications، وpersistent anuria أكتر من 48 ساعة.",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<p>تحليل الـ <span class=\"tm\">arterial blood gas (ABG)</span> أداة تشخيصية سريعة لتقييم الـ <span class=\"tm\">acid-base</span> والـ <span class=\"tm\">ventilatory</span> والـ <span class=\"tm\">oxygenation status</span>. والمسار المنظم بيديك نظرة شاملة على الـ <span class=\"tm\">mixed disorders</span>، وبيساعدك تحدد السبب الأساسي وتوجّه العلاج.</p>\n<h4 class=\"sh\">الخطوات الأربع لتفسير الـ ABG</h4>\n<p><b class=\"num\">1) افحص الـ pH</b> (الطبيعي <b class=\"num\">7.35 لـ 7.45</b>): لو <b class=\"num\">pH أقل من 7.35</b> يبقى <span class=\"tm\">acidemia</span>، ولو <b class=\"num\">pH أكتر من 7.45</b> يبقى <span class=\"tm\">alkalemia</span>.</p>\n<p><b class=\"num\">2) افحص الـ CO2</b> لتحديد الاضطراب الأساسي: لو الـ <b class=\"num\">CO2</b> بيتحرك في نفس اتجاه الـ <span class=\"tm\">pH</span> فالاضطراب الأساسي <span class=\"tm\">metabolic</span>، ولو بيتحرك في الاتجاه المعاكس فالاضطراب الأساسي <span class=\"tm\">respiratory</span>.</p>\n<p><b class=\"num\">3) افحص الـ expected compensation</b> لتحديد الـ <span class=\"tm\">mixed disorders</span>: لو القيم المقاسة خرجت عن حدود التعويض المتوقع، فتشك في <span class=\"tm\">mixed disorder</span>.</p>\n<h4 class=\"sh\">جدول قواعد التعويض</h4>\n<ul><li><span class=\"tm\">Metabolic acidosis</span>: الـ <b class=\"num\">expected PaCO2</b> = (<b class=\"num\">1.5 × HCO3</b>) + <b class=\"num\">8 ± 2</b>. ولو الـ <b class=\"num\">actual CO2 أعلى</b> من المتوقع يبقى فيه <span class=\"tm\">concomitant respiratory acidosis</span> (حتى لو الـ <b class=\"num\">CO2</b> أصلًا واطي)، ولو الـ <b class=\"num\">actual CO2 أقل</b> من المتوقع يبقى فيه <span class=\"tm\">concomitant respiratory alkalosis</span>.</li><li><span class=\"tm\">Metabolic alkalosis</span>: الـ <b class=\"num\">expected PaCO2</b> = (<b class=\"num\">0.7 × HCO3</b>) + <b class=\"num\">20 ± 5</b>.</li><li><span class=\"tm\">Respiratory acidosis</span>: في الحالة <span class=\"tm\">Acute</span> كل <b class=\"num\">10 مم زئبق</b> زيادة في الـ <b class=\"num\">CO2</b> فوق <b class=\"num\">40 مم زئبق</b> بيقابلها زيادة <b class=\"num\">1 mmol/L</b> في الـ <b class=\"num\">HCO3</b>؛ وفي الحالة <span class=\"tm\">Chronic</span> كل <b class=\"num\">10 مم زئبق</b> زيادة بتقابلها زيادة <b class=\"num\">3 لـ 4 mmol/L</b> في الـ <b class=\"num\">HCO3</b>. ولو الـ <b class=\"num\">actual HCO3 أعلى</b> من المتوقع يبقى فيه <span class=\"tm\">concomitant metabolic alkalosis</span> (حتى لو الـ <b class=\"num\">HCO3</b> أصلًا عالي).</li><li><span class=\"tm\">Respiratory alkalosis</span>: في الحالة <span class=\"tm\">Acute</span> كل <b class=\"num\">10 مم زئبق</b> نقص في الـ <b class=\"num\">CO2</b> تحت <b class=\"num\">40 مم زئبق</b> بيقابلها نقص <b class=\"num\">2 mmol/L</b> في الـ <b class=\"num\">HCO3</b>؛ وفي الحالة <span class=\"tm\">Chronic</span> كل <b class=\"num\">10 مم زئبق</b> نقص بتقابلها نقص <b class=\"num\">4 لـ 5 mmol/L</b> في الـ <b class=\"num\">HCO3</b>. ولو الـ <b class=\"num\">actual HCO3 أقل</b> من المتوقع يبقى فيه <span class=\"tm\">concomitant metabolic acidosis</span>.</li></ul>\n<h4 class=\"sh\">4) حساب الـ anion gap في حالة الـ metabolic acidosis</h4>\n<ul><li><span class=\"tm\">الحساب</span>: <b class=\"num\">anion gap = (Na + K) − (Cl + HCO3)</b>.</li><li><span class=\"tm\">القيمة الطبيعية</span>: أقل من <b class=\"num\">12 mmol/L</b>.</li><li><span class=\"tm\">إمتى يتحسب؟</span> في الـ <span class=\"tm\">metabolic acidosis</span>.</li><li><span class=\"tm\">الدلالة</span>: الـ <span class=\"tm\">elevated anion gap</span> بيعكس تراكم <span class=\"tm\">unmeasured anions</span> زي الـ <span class=\"tm\">lactate</span> أو الـ <span class=\"tm\">ketones</span>، أما الـ <span class=\"tm\">normal anion gap acidosis</span> فبيعكس فقد الـ <span class=\"tm\">bicarbonate</span>.</li><li><span class=\"tm\">تأثير الـ hypoalbuminemia</span>: كل <b class=\"num\">1 جم/لتر</b> نقص في الـ <span class=\"tm\">albumin</span> بيقلل الـ <span class=\"tm\">anion gap</span> بحوالي <b class=\"num\">0.25 mmol/L</b>، فاستخدم المعادلة المصححة: <b class=\"num\">corrected anion gap = anion gap − [0.25 (40 − serum albumin)]</b>. و <span class=\"tm\">N.B.</span> استخدم <span class=\"tm\">serum albumin</span> بالـ <span class=\"tm\">g/L</span> مش بالـ <span class=\"tm\">mg/dL</span> (الأول عشرة أضعاف التاني).</li><li><span class=\"tm\">تأثير الـ hypophosphatemia</span>: ممكن تحتاج تصحيح إضافي بإضافة <b class=\"num\">1.5 × [phosphate] mmol/L</b> للقيمة.</li></ul>\n<p><span class=\"tm\">عيوب الـ anion gap</span>:</p>\n<ul><li><span class=\"tm\">reduced anions</span>، يعني <span class=\"tm\">hypoalbuminemia</span>، وهي شائعة في المرض الحرج، وبتقلل الـ <span class=\"tm\">anion gap</span> وتخفي <span class=\"tm\">elevated AG</span>.</li><li><span class=\"tm\">unmeasured cations</span> زي الـ <span class=\"tm\">lithium</span> / <span class=\"tm\">hyperglobulinemia</span> بتقلل الـ <span class=\"tm\">anion gap</span>.</li><li><span class=\"tm\">hypercalcemia</span> / <span class=\"tm\">hypermagnesemia</span> بتقلل الـ <span class=\"tm\">anion gap</span>.</li><li>أغلب أسباب الـ <span class=\"tm\">acid-base disorders</span> بتتشخص سريريًا من غير حاجة لمعادلات معقدة.</li></ul>\n<h4 class=\"sh\">الـ Gap-gap (delta-delta)</h4>\n<ul><li>الـ <span class=\"tm\">gap-gap</span> بيستخدم لتقييم الـ <span class=\"tm\">mixed acid-base disorders</span> في العيان اللي عنده <span class=\"tm\">metabolic acidosis</span>.</li><li><b class=\"num\">Gap-Gap = change in anion gap (AG − 12) / change in HCO3 (24 − HCO3)</b>.</li><li>التفسير: لو الناتج <b class=\"num\">حوالي 1</b> يبقى <span class=\"tm\">pure high-anion-gap metabolic acidosis</span>؛ ولو <b class=\"num\">أكتر من 1.2</b> يبقى فيه <span class=\"tm\">concurrent metabolic alkalosis</span> أو <span class=\"tm\">chronic respiratory acidosis</span> (الـ <b class=\"num\">HCO3</b> أعلى من المتوقع)؛ ولو <b class=\"num\">أقل من 0.8</b> يبقى فيه <span class=\"tm\">additional normal-anion-gap metabolic acidosis</span> (الـ <b class=\"num\">HCO3</b> أقل من المتوقع).</li><li><span class=\"tm\">القيمة السريرية</span>: بيساعد تكشف <span class=\"tm\">hidden mixed acid-base disorders</span> اللي مش واضحة من الـ <span class=\"tm\">pH</span> أو الـ <span class=\"tm\">bicarbonate</span> لوحدهم، وده بيوجه تشخيص وعلاج أدق.</li></ul>\n<h4 class=\"sh\">1) الـ Metabolic Acidosis</h4>\n<ul><li><span class=\"tm\">Diagnosis</span>: <span class=\"tm\">low pH</span> مع <b class=\"num\">low HCO3</b>.</li><li><span class=\"tm\">High anion gap</span>: <span class=\"tm\">sepsis</span>، و <span class=\"tm\">lactic acidosis</span> بسبب <span class=\"tm\">circulatory failure</span>، و <span class=\"tm\">renal impairment</span>، و <span class=\"tm\">DKA</span>، و <span class=\"tm\">methanol</span>، و <span class=\"tm\">salicylates</span>، و <span class=\"tm\">propylene glycol</span>، و <span class=\"tm\">isoniazid/iron</span>، و <span class=\"tm\">ethylene glycol</span>.</li><li><span class=\"tm\">Normal anion gap</span>: <span class=\"tm\">diarrhea</span>، و <span class=\"tm\">renal tubular acidosis</span>، و <span class=\"tm\">early renal failure</span>، و <span class=\"tm\">ureteric diversions</span>.</li><li><span class=\"tm\">Management</span>: عالج السبب (<span class=\"tm\">insulin</span> في الـ <span class=\"tm\">DKA</span>، و <span class=\"tm\">fluids/oxygen</span> في الـ <span class=\"tm\">lactic acidosis</span>، و <span class=\"tm\">dialysis</span> في الفشل الكلوي والسموم).</li><li><span class=\"tm\">IV bicarbonate</span> لو الـ <b class=\"num\">pH أقل من 7.2</b> والسبب مش سهل تصحيحه بسرعة. والجرعة بتختلف حسب شدة الـ <span class=\"tm\">acidosis</span> واستجابة العيان، والبداية المعتادة <b class=\"num\">50 meq</b>، وتتكرر كل <b class=\"num\">6 لـ 12 ساعة</b> وتزيد حسب الاستجابة، وممكن تتصاعد لحد <span class=\"tm\">continuous infusion</span>.</li><li>أهم <span class=\"tm\">side effect</span> للـ <span class=\"tm\">IV bicarbonate</span> هو زيادة <span class=\"tm\">serum sodium</span>، وممكن كمان يزود الـ <b class=\"num\">PCO2</b> وده بيحتاج <span class=\"tm\">ventilatory status</span> كافي لطرده.</li></ul>\n<h4 class=\"sh\">2) الـ Metabolic Alkalosis</h4>\n<ul><li><span class=\"tm\">Diagnosis</span>: <span class=\"tm\">high pH</span> مع <b class=\"num\">high HCO3</b>.</li><li><span class=\"tm\">Chloride-responsive</span>: <span class=\"tm\">vomiting</span> / <span class=\"tm\">gastric suction</span> / <span class=\"tm\">diuretics</span>.</li><li><span class=\"tm\">Chloride-resistant</span>: <span class=\"tm\">primary hyperaldosteronism</span> / <span class=\"tm\">Cushing's</span> / <span class=\"tm\">severe hypokalemia</span>.</li><li><span class=\"tm\">Management</span>: <span class=\"tm\">normal saline</span> وتعويض <span class=\"tm\">potassium</span> في الحالات الـ <span class=\"tm\">chloride-responsive</span>؛ وعلاج السبب الـ <span class=\"tm\">endocrine</span> في الحالات الـ <span class=\"tm\">chloride-resistant</span>؛ وفي الحالات الـ <span class=\"tm\">refractory</span>: <span class=\"tm\">acetazolamide</span> أو <span class=\"tm\">dialysis</span>.</li></ul>\n<h4 class=\"sh\">3) الـ Respiratory Acidosis</h4>\n<ul><li><span class=\"tm\">Diagnosis</span>: <span class=\"tm\">low pH</span> مع <b class=\"num\">high PaCO2</b>.</li><li><span class=\"tm\">Acute</span>: <span class=\"tm\">hypoventilation</span> بسبب <span class=\"tm\">respiratory depression</span> أو أمراض <span class=\"tm\">neuromuscular</span> حادة أو <span class=\"tm\">upper airway obstruction</span>؛ والأمراض الشديدة في الـ <span class=\"tm\">lower airway</span> (<span class=\"tm\">acute severe asthma</span> / <span class=\"tm\">acute COPD exacerbation</span>).</li><li><span class=\"tm\">Chronic</span>: <span class=\"tm\">COPD</span> / <span class=\"tm\">obesity hypoventilation</span> وأمراض <span class=\"tm\">neuromuscular</span> المزمنة.</li><li><span class=\"tm\">Management</span>: أمّن المسلك الهوائي وحسّن التهوية، وفكر في وسايل أكتر توغلًا (<span class=\"tm\">NIV</span> أو <span class=\"tm\">invasive MV</span> في الحالات الشديدة)، وعالج السبب (<span class=\"tm\">reversal of drugs</span> / <span class=\"tm\">bronchodilators</span> / <span class=\"tm\">secretion clearance</span>).</li></ul>\n<h4 class=\"sh\">4) الـ Respiratory Alkalosis</h4>\n<ul><li><span class=\"tm\">Diagnosis</span>: <span class=\"tm\">high pH</span> مع <b class=\"num\">low PaCO2</b>.</li><li><span class=\"tm\">Hypoxemia</span> (بسبب أمراض <span class=\"tm\">lung parenchymal</span> أو <span class=\"tm\">pleural</span>) اللي بتعمل <span class=\"tm\">tachypnea</span> / <span class=\"tm\">hyperventilation</span> (<span class=\"tm\">PE</span> / <span class=\"tm\">pneumonia</span> / <span class=\"tm\">high altitude</span>).</li><li>أمراض الـ <span class=\"tm\">CNS</span> اللي بتعمل <span class=\"tm\">hyperventilation</span> (<span class=\"tm\">stroke</span> / <span class=\"tm\">trauma</span> / <span class=\"tm\">anxiety</span> / <span class=\"tm\">fever</span> / <span class=\"tm\">sepsis</span> / <span class=\"tm\">pregnancy</span>).</li><li><span class=\"tm\">Iatrogenic</span>: <span class=\"tm\">high minute ventilation</span> في العيان اللي على <span class=\"tm\">mechanical ventilation</span>.</li><li><span class=\"tm\">Management</span>: <span class=\"tm\">oxygen</span> للـ <span class=\"tm\">hypoxemia</span>، وعلاج <span class=\"tm\">pain</span> / <span class=\"tm\">fever</span> / <span class=\"tm\">anxiety</span> / <span class=\"tm\">infection</span>، وتعديل إعدادات الـ <span class=\"tm\">ventilator</span> بتقليل الـ <span class=\"tm\">minute ventilation</span> لو السبب <span class=\"tm\">iatrogenic</span>.</li></ul>\n<p><span class=\"tm\">N.B.</span> الـ <span class=\"tm\">respiratory alkalosis</span> بتحصل في حالات الـ <span class=\"tm\">hypoxemia</span> بسبب أمراض في الـ <span class=\"tm\">lung parenchyma</span> أو الـ <span class=\"tm\">pleura</span>، ومش بسبب الـ <span class=\"tm\">hypoventilation</span> ولا أمراض المسالك الهوائية الشديدة؛ لأن الأخيرة عادةً بتعمل <span class=\"tm\">respiratory acidosis</span>.</p>\n<h4 class=\"sh\">الـ Mixed Disorders</h4>\n<ul><li><span class=\"tm\">Diagnosis</span>: تعويض الاضطراب الأساسي بينحرف عن المعادلة المتوقعة، أو وجود <span class=\"tm\">normal pH</span> مع <b class=\"num\">abnormal CO2</b> و<b class=\"num\">HCO3</b>.</li><li><span class=\"tm\">Examples</span>: <span class=\"tm\">sepsis/salicylate poisoning</span> = <span class=\"tm\">metabolic acidosis + respiratory alkalosis</span>؛ و <span class=\"tm\">COPD on diuretics</span> = <span class=\"tm\">respiratory acidosis + metabolic alkalosis</span>.</li></ul>\n<h4 class=\"sh\">مبادئ الإدارة الأساسية في كل اضطرابات الـ acid-base</h4>\n<ul><li><span class=\"tm\">Treat the cause first</span> (<span class=\"tm\">DKA</span> / <span class=\"tm\">sepsis</span> / <span class=\"tm\">hypoventilation</span> / <span class=\"tm\">hypoxemia</span>).</li><li><span class=\"tm\">Support the physiology</span>: حافظ على <span class=\"tm\">oxygen delivery</span> والـ <span class=\"tm\">perfusion</span> والـ <span class=\"tm\">electrolytes</span>.</li><li><span class=\"tm\">Avoid overshoot</span>: التصحيح الزيادة ممكن يكون خطر زي الاضطراب الأساسي نفسه.</li><li><span class=\"tm\">Use dialysis</span> في اضطرابات الـ <span class=\"tm\">metabolic</span> المستعصية أو <span class=\"tm\">toxin ingestion</span>.</li></ul>",
        "questions": [
            {
                "q": "عيان عنده metabolic acidosis، والـ anion gap المحسوب 10 mmol/L، والـ albumin عنده 20 جم/لتر. إيه اللي الفصل بيقوله عن الـ anion gap هنا؟",
                "opts": [
                    "A. الـ anion gap طبيعي، فالحالة normal anion gap acidosis.",
                    "B. لازم تصحح الـ anion gap للـ albumin: corrected AG = AG − [0.25 (40 − serum albumin)]، لأن كل 1 جم/لتر نقص في الـ albumin بيقلل الـ anion gap بحوالي 0.25 mmol/L.",
                    "C. الـ anion gap مش بيتحسب في الـ metabolic acidosis.",
                    "D. تضيف 1.5 × [phosphate] وبس."
                ],
                "ans": "B",
                "why": "الفصل بيقول إن الـ anion gap بيتأثر بالـ hypoalbuminemia، وكل 1 جم/لتر نقص في الـ albumin بيقلل الـ anion gap بحوالي 0.25 mmol/L، فلازم تستخدم المعادلة المصححة corrected anion gap = anion gap − [0.25 (40 − serum albumin)]، وبالـ g/L مش mg/dL.",
                "others": [
                    "A — الـ hypoalbuminemia بتخفي elevated AG، فالحكم بالطبيعي من غير تصحيح غلط.",
                    "C — الفصل بيقول إنه بيتحسب في الـ metabolic acidosis.",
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
                "why": "الفصل بيحدد شرطين للـ IV bicarbonate: pH أقل من 7.2 وأن السبب مش سهل تصحيحه بسرعة، وبيحدد الجرعة (بداية 50 meq، تكرار كل 6 لـ 12 ساعة، تصعيد لحد continuous infusion حسب الاستجابة)، وأهم side effect (زيادة serum sodium) وخطر زيادة PCO2 اللي بيحتاج تهوية كافية.",
                "others": [
                    "A — فيه شرط pH أقل من 7.2 وشرط إن السبب مش سريع التصحيح.",
                    "C — الفصل بيستخدمه بشروط.",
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
                "why": "الفصل بيذكر الـ iatrogenic high minute ventilation في العيان اللي على mechanical ventilation كسبب للـ respiratory alkalosis (high pH وlow PaCO2)، وبيقول في الإدارة: عدّل إعدادات الـ ventilator بتقليل الـ minute ventilation لو السبب iatrogenic.",
                "others": [
                    "A — respiratory acidosis بتكون low pH مع high PaCO2، والعكس هنا.",
                    "C — metabolic alkalosis بتكون high pH مع high HCO3، والـ PaCO2 هنا واطي.",
                    "D — السبب واضح والتصرف محدد."
                ]
            },
            {
                "q": "إيه مبادئ الإدارة الأربعة اللي الفصل بيحددها لكل اضطرابات الـ acid-base؟",
                "opts": [
                    "A. bicarbonate وdialysis وventilation وdiuretics.",
                    "B. عالج السبب أولًا، وادعم الفسيولوجيا (oxygen delivery وperfusion وelectrolytes)، وتجنب الـ overshoot لأن التصحيح الزيادة ممكن يكون خطر زي الاضطراب نفسه، واستخدم الـ dialysis في الاضطرابات الـ metabolic المستعصية أو toxin ingestion.",
                    "C. صحح الـ pH للرقم الطبيعي بأي طريقة.",
                    "D. استنى التعويض الطبيعي من غير تدخل."
                ],
                "ans": "B",
                "why": "الفصل بيسرد المبادئ الأربعة: Treat the cause first، وSupport the physiology، وAvoid overshoot (overcorrection can be as dangerous as the primary disorder)، وUse dialysis for refractory metabolic disorders or toxin ingestion.",
                "others": [
                    "A — دي وسايل مش المبادئ الأربعة.",
                    "C — الفصل بيحذر من الـ overshoot صريح.",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">الحُماض الكيتوني السكري (DKA): التشخيص</h4>\n<p><span class=\"tm\">المعايير التشخيصية الأساسية، وكلها لازم تكون موجودة</span>:</p>\n<ul><li><span class=\"tm\">Hyperglycemia</span>: سكر الدم الشعري <b class=\"num\">200 مجم/دل</b> أو أكتر.</li><li><span class=\"tm\">Ketosis</span>: <span class=\"tm\">blood ketones</span> <b class=\"num\">3.0 mmol/L</b> أو أكتر، <span class=\"tm\">أو</span> <span class=\"tm\">urine ketones</span> <span class=\"tm\">++</span> أو أكتر بالـ <span class=\"tm\">dipstick</span>.</li><li><span class=\"tm\">Metabolic acidosis</span>: <b class=\"num\">arterial/venous pH أقل من 7.3</b>، أو <b class=\"num\">serum bicarbonate أقل من 15 mmol/L</b>.</li></ul>\n<p><span class=\"tm\">العلامات الداعمة</span>: أعراض زي <span class=\"tm\">polyuria</span> / <span class=\"tm\">polydipsia</span> / <span class=\"tm\">weight loss</span> / <span class=\"tm\">fatigue</span> / <span class=\"tm\">vomiting</span> / <span class=\"tm\">abdominal pain</span> / <span class=\"tm\">Kussmaul breathing</span> / <span class=\"tm\">altered mental status</span>. وفي التحاليل: <span class=\"tm\">raised anion-gap metabolic acidosis</span>، وعلامات <span class=\"tm\">dehydration</span> (<span class=\"tm\">elevated urea/creatinine</span>)، و <span class=\"tm\">possible leukocytosis</span> لو فيه عدوى.</p>\n<h4 class=\"sh\">DKA: أول 60 دقيقة</h4>\n<ul><li><span class=\"tm\">ABC approach</span>: قيّم الحاجة لتأمين المسلك الهوائي في حالة الـ <span class=\"tm\">severe acidosis</span> والـ <span class=\"tm\">disturbed consciousness level</span>.</li><li><span class=\"tm\">Fluid resuscitation</span>: لو <b class=\"num\">SBP أكتر من 90 مم زئبق</b> ابدأ بـ <b class=\"num\">1 لتر balanced crystalloids</b> في أول ساعة؛ ولو <b class=\"num\">SBP أقل من 90</b> ادّي <b class=\"num\">500 مل على 10 لـ 15 دقيقة</b> وكرر لحد ما الـ <span class=\"tm\">SBP</span> يبقى أكتر من 90 أو لحد <span class=\"tm\">ثلاث boluses</span>. ولو مفيش تحسن بعد الثلاث boluses، فده <span class=\"tm\">ICU admission</span> / <span class=\"tm\">vasopressor infusion</span> لحد تقييم حجم السوائل بشكل نهائي. وانتباه خاص وتقييم أدق للسوائل في عيان الـ <span class=\"tm\">cardiac</span> والـ <span class=\"tm\">renal</span> والأطفال و <span class=\"tm\">elderly</span> والـ <span class=\"tm\">pregnant</span>.</li><li><span class=\"tm\">Insulin infusion</span>: <b class=\"num\">0.1 unit/kg/h</b>، إلا لو فيه <span class=\"tm\">severe hypokalemia</span>. ولو العيان بياخد <span class=\"tm\">long-acting insulin analogue</span> زي <span class=\"tm\">Lantus</span>، كمّل بنفس الجرعة والتوقيت.</li><li><span class=\"tm\">Potassium check</span>: لو <b class=\"num\">أقل من 3.5 mmol/L</b> صحح البوتاسيوم <span class=\"tm\">قبل</span> بدء الأنسولين؛ ولو بين <b class=\"num\">3.5 لـ 5.5</b> ضيف <b class=\"num\">40 mmol KCl</b> لكل لتر <span class=\"tm\">crystalloid</span>؛ ولو <b class=\"num\">أكتر من 5.5</b> فمفيش تصحيح مطلوب.</li><li><span class=\"tm\">Other investigations</span>: <span class=\"tm\">kidney functions</span> / <span class=\"tm\">CBC</span> / <span class=\"tm\">electrolytes</span> / <span class=\"tm\">ECG</span>.</li></ul>\n<h4 class=\"sh\">DKA: الإدارة بعد كده</h4>\n<ul><li><span class=\"tm\">Monitoring</span>: <span class=\"tm\">vital signs</span> والـ <span class=\"tm\">urine output</span>؛ و <span class=\"tm\">blood sugar</span> / <span class=\"tm\">ketones</span> كل ساعة؛ و <span class=\"tm\">serum potassium</span> / <span class=\"tm\">venous blood gases</span> بعد ساعة ثم كل <span class=\"tm\">ساعتين</span> لحد حل الـ <span class=\"tm\">DKA</span>.</li><li><span class=\"tm\">Fluid resuscitation</span>: <b class=\"num\">1 لتر balanced crystalloids كل ساعتين</b> على مدى الـ <b class=\"num\">4 ساعات</b> الجاية؛ ثم <b class=\"num\">1 لتر كل 4 ساعات</b> للـ <b class=\"num\">4 ساعات</b> اللي بعدها؛ وضيف <b class=\"num\">⁦10%⁩ glucose</b> بمعدل <b class=\"num\">125 مل/ساعة</b> لو <b class=\"num\">blood glucose أقل من 250 مجم/لتر</b>.</li><li><span class=\"tm\">Insulin infusion</span>: قلل بنسبة <b class=\"num\">⁦50%⁩</b> لو الـ <b class=\"num\">random blood sugar أقل من 250</b>؛ وزود المعدل لو الأهداف مش بتتحقق: <span class=\"tm\">blood sugar</span> مش بينزل بـ <b class=\"num\">50 مجم/لتر/ساعة</b>، أو <span class=\"tm\">venous bicarbonate</span> مش بيطلع بـ <b class=\"num\">3 mmol/L/ساعة</b>، أو <span class=\"tm\">blood ketones</span> مش بتقل بـ <b class=\"num\">0.5 mmol/L/ساعة</b>.</li><li><span class=\"tm\">Detect precipitating causes</span> وعالجها، زي <span class=\"tm\">infection</span> أو <span class=\"tm\">missed insulin</span>.</li><li><span class=\"tm\">Resolution of DKA</span> يتأكد لما <b class=\"num\">blood ketones أقل من 0.6 mmol/L</b>، و<b class=\"num\">venous pH 7.3</b> أو أكتر، و<b class=\"num\">serum bicarbonate 18 mmol/L</b> أو أكتر.</li></ul>\n<p><span class=\"tm\">Critical alarms necessitating ICU admission and senior management</span>:</p>\n<ul><li><span class=\"tm\">Persistent CVS failure</span> أو <span class=\"tm\">oliguria</span> رغم <span class=\"tm\">adequate fluid resuscitation</span>.</li><li><span class=\"tm\">Disturbed consciousness level</span>.</li><li><b class=\"num\">Oxygen saturation أقل من ⁦92%⁩</b>.</li><li><span class=\"tm\">Laboratory</span>: <b class=\"num\">pH أقل من 7</b>، <b class=\"num\">serum bicarbonate أقل من 10 mmol/L</b>، <b class=\"num\">ketones أكتر من 6 mmol/L</b>، <b class=\"num\">K أقل من 3.5 mmol/L</b>، <b class=\"num\">anion gap أكتر من 16</b>.</li><li><span class=\"tm\">Vulnerable patients</span>: الحوامل، والأعمار المتطرفة، وأصحاب مشاكل القلب والكلى.</li></ul>\n<h4 class=\"sh\">DKA: نصائح وأخطاء شائعة</h4>\n<ul><li>فيه خبراء و <span class=\"tm\">guidelines</span> لسه بيوصوا بـ <span class=\"tm\">normal saline</span> بدل الـ <span class=\"tm\">balanced crystalloid</span> في الإنعاش، خوفًا من إحداث أو تفاقم <span class=\"tm\">cerebral edema</span> مع الـ <span class=\"tm\">hypotonic balanced crystalloids</span>. والأدلة الحديثة بتدعم استخدام الـ <span class=\"tm\">balanced crystalloids</span> لأنه أكتر فسيولوجية، إلا لو العيان <span class=\"tm\">unconscious</span>.</li><li><span class=\"tm\">Rapid correction of glucose level</span> لازم تتجنب، لأنها بتزود خطر <span class=\"tm\">cerebral edema</span>.</li><li><span class=\"tm\">Cerebral edema</span> هي <span class=\"tm\">أشيع سبب للوفاة</span> في عيان الـ <span class=\"tm\">DKA</span>.</li><li>تصحيح الـ <span class=\"tm\">pH</span> بالـ <span class=\"tm\">sodium bicarbonate</span> ممكن يتفكر فيه في الـ <span class=\"tm\">severe acidosis</span> بـ <b class=\"num\">pH أقل من 7</b>.</li><li>ما تسمحش بحدوث <span class=\"tm\">hypoglycemia</span>، لأنها بتعمل <span class=\"tm\">rebound ketosis</span> / <span class=\"tm\">brain damage</span>.</li><li>ما تعتمدش على <span class=\"tm\">urinary ketone clearance</span> لتقييم حل الـ <span class=\"tm\">DKA</span>؛ لأن <span class=\"tm\">urine ketones</span> ممكن تفضل موجودة <b class=\"num\">24 ساعة</b> بعد حل الـ <span class=\"tm\">DKA</span>.</li><li>ولو العيان عمل <span class=\"tm\">DKA أثناء الجراحة</span> أو أثناء الإقامة في الـ <span class=\"tm\">ICU</span> ومفيش علامات واضحة لـ <span class=\"tm\">hypovolemia</span>، ما تكونش عدواني في تعويض السوائل، وقيّم الـ <span class=\"tm\">fluid responsiveness</span>.</li></ul>\n<h4 class=\"sh\">الفشل الكبدي الحاد على المزمن (ACLF)</h4>\n<p>الـ <span class=\"tm\">Acute-on-Chronic Liver Failure</span> متلازمة بتتميز بـ <span class=\"tm\">acute decompensation of chronic liver disease</span> / <span class=\"tm\">organ failure(s)</span> / <span class=\"tm\">high short-term mortality</span>.</p>\n<p><span class=\"tm\">العوامل المحرّضة الشائعة</span>: <span class=\"tm\">infection</span>، وهي الأكثر شيوعًا زي <span class=\"tm\">SBP</span> / <span class=\"tm\">pneumonia</span>؛ و <span class=\"tm\">alcohol-related hepatitis</span>؛ و <span class=\"tm\">gastrointestinal bleeding</span>؛ و <span class=\"tm\">drug-induced liver injury</span>؛ و <span class=\"tm\">portal vein thrombosis</span>. وفي <b class=\"num\">⁦40%⁩</b> من الحالات مفيش محرّض محدد.</p>\n<p><b class=\"num\">Step 1: تحديد وعلاج المحرّض</b></p>\n<ul><li><span class=\"tm\">Spontaneous bacterial peritonitis (SBP)</span>: <span class=\"tm\">ascitic fluid tap</span> للـ <span class=\"tm\">PMN count</span> والـ <span class=\"tm\">culture</span>؛ و <span class=\"tm\">empirical antibiotics</span> من عيلة <b class=\"num\">3rd generation cephalosporins</b>؛ و <span class=\"tm\">albumin</span> <b class=\"num\">1.5 جم/كجم</b> في اليوم الأول و<b class=\"num\">1 جم/كجم</b> في اليوم الثالث.</li><li><span class=\"tm\">GI bleeding</span>: <span class=\"tm\">resuscitation</span> / <span class=\"tm\">vasoactive drugs</span> (<span class=\"tm\">terlipressin/octreotide</span>) و <span class=\"tm\">endoscopic therapy</span> / <span class=\"tm\">prophylactic antibiotics</span>.</li><li><span class=\"tm\">Alcoholic hepatitis</span>: <span class=\"tm\">corticosteroids</span> في عيانين مختارين.</li><li><span class=\"tm\">HBV reactivation</span>: <span class=\"tm\">antivirals</span>.</li></ul>\n<p><b class=\"num\">Step 2: دعم الأعضاء</b></p>\n<ul><li><span class=\"tm\">Hemodynamics</span>: <span class=\"tm\">fluid optimization</span> / <span class=\"tm\">norepinephrine</span> بهدف <b class=\"num\">MAP أكتر من 65 مم زئبق</b>.</li><li><span class=\"tm\">Respiratory</span>: <span class=\"tm\">intubation</span> في الـ <span class=\"tm\">advanced encephalopathy</span> أو الـ <span class=\"tm\">ARDS</span>.</li><li><span class=\"tm\">Coagulation</span>: صحح الـ <span class=\"tm\">INR</span> بس لو فيه نزيف أو إجراء تداخلي، ومفيش <span class=\"tm\">routine transfusion</span>.</li></ul>\n<p><span class=\"tm\">تفاصيل دعم الأعضاء</span></p>\n<ul><li><span class=\"tm\">Hepatorenal syndrome</span>: <span class=\"tm\">albumin</span> <b class=\"num\">1 جم/كجم/يوم</b> لمدة يومين ثم <b class=\"num\">20 لـ 40 جم/يوم</b>؛ و <span class=\"tm\">vasopressors</span> (<span class=\"tm\">terlipressin</span> أو <span class=\"tm\">norepinephrine</span>) أو (<span class=\"tm\">midodrine</span> + <span class=\"tm\">octreotide</span>)؛ و <span class=\"tm\">renal replacement therapy</span> لو محتاج زي أي <span class=\"tm\">AKI</span>.</li><li><span class=\"tm\">Hepatic encephalopathy</span>: <span class=\"tm\">lactulose</span> بجرعة أولية <b class=\"num\">20 لـ 30 جم</b> فم أو عن طريق <span class=\"tm\">NG tube</span> كل <b class=\"num\">1 لـ 2 ساعة</b> لحد أول <span class=\"tm\">bowel movement</span>؛ وصيانة <b class=\"num\">15 لـ 30 جم</b> كل <b class=\"num\">8 لـ 12 ساعة</b>؛ والهدف <b class=\"num\">2 لـ 3 soft stools</b> في اليوم؛ والبديل لو الفم مش ممكن <span class=\"tm\">rectal lactulose</span> (<b class=\"num\">300 مل lactulose</b> في <b class=\"num\">700 مل ماء</b>). و <span class=\"tm\">Rifaximin</span>، وهو <span class=\"tm\">non-absorbable antibiotic</span> بيقلل البكتيريا المنتجة للأمونيا في الأمعاء، بجرعة <b class=\"num\">550 مجم</b> فم مرتين يوميًا.</li><li><span class=\"tm\">Ascites</span>: <span class=\"tm\">salt restriction</span> أقل من <b class=\"num\">2 جم/يوم</b>؛ و <span class=\"tm\">diuretics</span> <span class=\"tm\">spironolactone</span> / <span class=\"tm\">furosemide</span>؛ ولو <span class=\"tm\">tense ascites</span> فـ <span class=\"tm\">large-volume paracentesis</span> مع <span class=\"tm\">albumin</span> <b class=\"num\">6 لـ 8 جم</b> لكل لتر سوائل مسحوبة.</li></ul>\n<p><b class=\"num\">Step 3: الرعاية الأيضية والتغذوية</b>: <span class=\"tm\">glucose</span> لتجنب الـ <span class=\"tm\">hypoglycemia</span> بالتسريب؛ و <span class=\"tm\">electrolytes</span> بتصحيح <span class=\"tm\">Na</span> / <span class=\"tm\">K</span> / <span class=\"tm\">phosphate</span> / <span class=\"tm\">Mg</span>؛ و <span class=\"tm\">nutrition</span> بـ <span class=\"tm\">early enteral feeding</span>، والـ <span class=\"tm\">protein restriction</span> مش مطلوبة بشكل روتيني.</p>\n<p><b class=\"num\">Step 4: تقييم إمكانية الزراعة (transplant)</b>.</p>\n<h4 class=\"sh\">ارتفاع البوتاسيوم (hyperkalemia)</h4>\n<p>الـ <span class=\"tm\">hyperkalemia</span> بتتعرف كـ <b class=\"num\">serum potassium أكتر من 5.5 mmol/L</b>، وبتتصنف: <span class=\"tm\">mild</span> من <b class=\"num\">5.5 لـ 5.9</b>؛ و <span class=\"tm\">moderate</span> من <b class=\"num\">6.0 لـ 6.4</b>؛ و <span class=\"tm\">severe</span> <b class=\"num\">6.5 أو أكتر</b> أو أي مستوى مع <span class=\"tm\">ECG changes</span>. وهي حالة مهددة للحياة بسبب تأثيرها على الـ <span class=\"tm\">cardiac conduction</span>.</p>\n<p><span class=\"tm\">الفيزيولوجيا المرضية</span>: خلل في الإخراج الكلوي (زي <span class=\"tm\">AKI</span> / <span class=\"tm\">CKD</span> / <span class=\"tm\">hypoaldosteronism</span>)، أو <span class=\"tm\">transcellular shift</span> (زي <span class=\"tm\">acidosis</span> / <span class=\"tm\">crush injury</span> / <span class=\"tm\">rhabdomyolysis</span> / <span class=\"tm\">hemolysis</span>).</p>\n<p><span class=\"tm\">العلامات</span>: <span class=\"tm\">neuromuscular</span> زي <span class=\"tm\">weakness</span> / <span class=\"tm\">flaccid paralysis</span>؛ و <span class=\"tm\">cardiac</span> زي <span class=\"tm\">conduction abnormalities</span> / <span class=\"tm\">arrhythmias</span>.</p>\n<ul><li><b class=\"num\">من 5.5 لـ 6.5 mmol/L</b>: <span class=\"tm\">tall peaked T waves</span> بقاعدة ضيقة، وأفضل رؤية في الـ <span class=\"tm\">precordial leads</span>.</li><li><b class=\"num\">من 6.5 لـ 8.0 mmol/L</b>: <span class=\"tm\">peaked T waves</span> / <span class=\"tm\">prolonged PR interval</span> / <span class=\"tm\">decrease amplitude of P waves</span> / <span class=\"tm\">widening of QRS complex</span>.</li><li><b class=\"num\">أكتر من 8.0 mmol/L</b>: <span class=\"tm\">absence of T wave</span>، و <span class=\"tm\">intraventricular blocks</span>، و <span class=\"tm\">fascicular blocks</span>، و <span class=\"tm\">bundle branch blocks</span>، و <span class=\"tm\">QRS axis shift</span>، و <span class=\"tm\">progressive widening of QRS</span> لحد <span class=\"tm\">bizarre morphology</span> / <span class=\"tm\">sine wave pattern</span> (نظم <span class=\"tm\">sinoventricular</span>) و <span class=\"tm\">VF</span> / <span class=\"tm\">asystole</span>.</li></ul>\n<p><span class=\"tm\">مبادئ الإدارة</span>: تثبيت <span class=\"tm\">cardiac membrane</span>، وتحويل البوتاسيوم لداخل الخلية، وإخراج البوتاسيوم من الجسم.</p>\n<h4 class=\"sh\">إدارة الـ hyperkalemia الحادة</h4>\n<ul><li><span class=\"tm\">استبعد hemolyzed sample</span> أولًا.</li><li>لو العيان على <span class=\"tm\">chronic regular dialysis</span>، عجّل جلسة الغسيل الجاية.</li><li><span class=\"tm\">Cardiac membrane stabilization</span>: دواعيها <span class=\"tm\">ECG changes</span> أو <b class=\"num\">K 6.5 mmol/L أو أكتر</b> (حتى بدون <span class=\"tm\">ECG changes</span>). والعلاج <b class=\"num\">calcium gluconate ⁦10%⁩</b>: <b class=\"num\">10 مل وريد على 2 لـ 5 دقايق</b>، وتتكرر بعد <b class=\"num\">5 لـ 10 دقايق</b> لو <span class=\"tm\">ECG changes</span> استمرت.</li><li><span class=\"tm\">Shift potassium intracellularly</span>: <span class=\"tm\">insulin + glucose</span>، <b class=\"num\">regular insulin 10 units وريد</b> مع <b class=\"num\">25 جم glucose</b> (وبينزل البوتاسيوم <b class=\"num\">0.6 لـ 1.2 mmol/L</b>)؛ و<b class=\"num\">B2-agonist (salbutamol)</b> <b class=\"num\">5 مجم/ساعتين nebulized</b>؛ و <span class=\"tm\">sodium bicarbonate</span> بس لو فيه <span class=\"tm\">metabolic acidosis</span>.</li><li><span class=\"tm\">Remove potassium from the body</span>: <span class=\"tm\">loop diuretics</span> لو الـ <span class=\"tm\">urine output</span> كافي والعيان مش في <span class=\"tm\">shock</span>؛ و <span class=\"tm\">hemodialysis</span> في الـ <span class=\"tm\">life-threatening hyperkalemia</span> المستعصية على كل التدابير أو لو العيان أصلًا على غسيل منتظم فعجّل الجلسة؛ و <span class=\"tm\">GI potassium binders</span>، ودي <span class=\"tm\">slow onset</span> ومش للطوارئ وبس كـ <span class=\"tm\">adjuvant</span> في الحالات المستمرة: <span class=\"tm\">sodium polystyrene sulfonate</span> <b class=\"num\">15 لـ 60 جم</b> يوميًا، و <span class=\"tm\">sodium zirconium cyclosilicate</span> <b class=\"num\">10 جم</b> ثلاث مرات يوميًا، و <span class=\"tm\">patiromer</span> <b class=\"num\">8.4 جم/يوم</b>.</li></ul>\n<h4 class=\"sh\">انخفاض البوتاسيوم (hypokalemia)</h4>\n<p><span class=\"tm\">التعريف</span>: <b class=\"num\">serum potassium أقل من 3.5 mmol/L</b>، والشدودة: <span class=\"tm\">mild</span> من <b class=\"num\">3.0 لـ 3.5</b>، و <span class=\"tm\">moderate</span> من <b class=\"num\">2.5 لـ 3.0</b>، و<b class=\"num\">severe أقل من 2.5</b>.</p>\n<p><span class=\"tm\">الأسباب الشائعة</span>: <span class=\"tm\">diuretics</span>، و <span class=\"tm\">GI losses</span> (<span class=\"tm\">vomiting</span> / <span class=\"tm\">diarrhea</span> / <span class=\"tm\">NG suction</span>)، و <span class=\"tm\">metabolic alkalosis</span>، و <span class=\"tm\">insulin therapy</span>، و <span class=\"tm\">beta-agonists</span>، و <span class=\"tm\">hypomagnesemia</span>.</p>\n<p><span class=\"tm\">العلامات</span>: أعراض زي <span class=\"tm\">weakness</span> / <span class=\"tm\">cramps</span> / <span class=\"tm\">ileus</span> / <span class=\"tm\">paralysis</span>؛ وتغيرات <span class=\"tm\">ECG</span>: <span class=\"tm\">flattened T waves</span> / <span class=\"tm\">ST depression</span> / <span class=\"tm\">U waves</span> / <span class=\"tm\">arrhythmias</span> (<span class=\"tm\">VT</span> / <span class=\"tm\">VF</span>).</p>\n<ul><li><span class=\"tm\">Replacement</span>: <span class=\"tm\">oral</span> وده المفضل لو الأمعاء شغالة والحالة mild أو moderate، بـ <b class=\"num\">potassium chloride 40 لـ 100 mmol/يوم</b> جرعات مقسمة. و <span class=\"tm\">IV</span> في الحالات الشديدة أو اللي مش قادرة تاخد فم: <b class=\"num\">20 لـ 40 mmol KCl</b> بالتسريب على <b class=\"num\">2 لـ 4 ساعات</b>، والمعدل بيتعدل حسب الشدة، والتخفيف بيتعدل حسب حالة السوائل. ويفضل التعويض في <span class=\"tm\">CVL</span> لو الجرعة كبيرة أو متكررة، والـ <span class=\"tm\">peripheral line</span> مقبول بس مخفف.</li><li><span class=\"tm\">Recheck serum K</span> كل <b class=\"num\">2 لـ 4 ساعات</b> حسب الشدة.</li><li>تجنب المحاليل اللي فيها <span class=\"tm\">glucose</span> لأنها ممكن تزود الـ <span class=\"tm\">hypokalemia</span> عن طريق إطلاق الـ <span class=\"tm\">insulin</span>.</li><li><span class=\"tm\">Correct contributing factors</span>: تعويض <span class=\"tm\">magnesium</span> وريد لو واطي؛ ووقف الأدوية المتسببة زي <span class=\"tm\">loop/thiazide diuretics</span> / <span class=\"tm\">steroids</span> / <span class=\"tm\">beta-agonists</span>؛ وعلاج السبب الأساسي زي <span class=\"tm\">GI losses</span> / <span class=\"tm\">alkalosis</span> / <span class=\"tm\">insulin excess</span>.</li></ul>\n<p><span class=\"tm\">Common mistake</span>: ما تستعجلش بالتصحيح الوريدي في الحالات البسيطة اللي مفيش فيها أعراض واتكشفت صدفة في تحاليل روتينية.</p>\n<h4 class=\"sh\">انخفاض الصوديوم (hyponatremia)</h4>\n<p><span class=\"tm\">التعريف</span>: <b class=\"num\">serum sodium أقل من 135 mmol/L</b>. والتصنيف والعلامات: <span class=\"tm\">mild</span> من <b class=\"num\">130 لـ 134</b> مع <span class=\"tm\">nausea</span> / <span class=\"tm\">headache</span>؛ و <span class=\"tm\">moderate</span> من <b class=\"num\">125 لـ 129</b> مع <span class=\"tm\">vomiting</span> / <span class=\"tm\">confusion</span>؛ و<b class=\"num\">severe أقل من 125</b> مع <span class=\"tm\">coma</span> / <span class=\"tm\">convulsions</span>.</p>\n<p><span class=\"tm\">أهم مضاعفة لازم تتجنبها</span>: في الحالات الحادة (<b class=\"num\">أقل من 48 ساعة</b>) <span class=\"tm\">cerebral edema</span>، وفي الحالات المزمنة (<b class=\"num\">أكتر من 48 ساعة</b>) <span class=\"tm\">osmotic demyelination</span> لو التصحيح زيادة.</p>\n<p><b class=\"num\">Step 1: التصحيح الطارئ في الحالات الشديدة الأعراض</b></p>\n<ul><li><span class=\"tm\">الدواعي</span>: أعراض شديدة زي <span class=\"tm\">DCL</span> / <span class=\"tm\">convulsion</span> / <span class=\"tm\">cardiorespiratory distress</span>؛ أو أعراض متوسطة زي <span class=\"tm\">vomiting</span> / <span class=\"tm\">confusion</span> في عيانين عاليي الخطورة للتطور لمضاعفات مهددة للحياة.</li><li><span class=\"tm\">Regimen</span>: <span class=\"tm\">American</span> <b class=\"num\">100 مل NaCl ⁦3%⁩</b> على <b class=\"num\">10 دقايق</b> لحد <b class=\"num\">3 مرات</b>؛ و <span class=\"tm\">European</span> <b class=\"num\">150 مل NaCl ⁦3%⁩</b> على <b class=\"num\">20 دقيقة</b> لحد <span class=\"tm\">مرتين</span>؛ ولو الأعراض mild أو moderate وخطر الـ <span class=\"tm\">herniation</span> واطي <b class=\"num\">0.5 لـ 2 مل/كجم/ساعة</b>.</li><li><span class=\"tm\">Desired rate of correction</span>: <b class=\"num\">4 لـ 6 mEq/L</b> في <b class=\"num\">1 لـ 2 ساعة</b>.</li></ul>\n<p><b class=\"num\">Step 2: تأكيد إنها hypotonic hyponatremia حقيقية</b> بقياس <span class=\"tm\">serum osmolality</span>: <span class=\"tm\">hypotonic (true)</span> أقل من <b class=\"num\">280 mOsm/kg</b>؛ و <span class=\"tm\">isotonic (pseudo)</span> من <b class=\"num\">280 لـ 295</b>، وفيها زيادة مواد مذابة في الدم (<span class=\"tm\">lipids</span> أو <span class=\"tm\">proteins</span>) بتعمل <span class=\"tm\">laboratory artifact</span>؛ و <span class=\"tm\">hypertonic (trans-locational)</span> بزيادة <span class=\"tm\">effective osmoles</span> (<span class=\"tm\">glucose</span> / <span class=\"tm\">mannitol</span>) اللي بترفع الـ <span class=\"tm\">serum osmolality</span> وبتسحب الماء للـ <span class=\"tm\">intravascular space</span>.</p>\n<p><b class=\"num\">Step 3: تحديد نوع الـ hyponatremia بتقييم الـ volume status</b>:</p>\n<ul><li><span class=\"tm\">Hypovolemic hyponatremia</span>: أعد الـ <span class=\"tm\">volume</span> (<span class=\"tm\">normal saline</span> + <span class=\"tm\">salt tablets</span>) ووقف الـ <span class=\"tm\">diuretics</span> لو موجودة.</li><li><span class=\"tm\">Euvolemic hyponatremia</span>: <span class=\"tm\">fluid restriction</span> ± (<span class=\"tm\">diuretics</span>، <span class=\"tm\">salt tablets</span>، <span class=\"tm\">tolvaptan</span> وهو <span class=\"tm\">vasopressin antagonist</span>).</li><li><span class=\"tm\">Hypervolemic hyponatremia</span>: <span class=\"tm\">fluid restriction</span> (± <span class=\"tm\">loop diuretics</span>) وعلاج السبب.</li></ul>\n<p><b class=\"num\">Step 4: تحديد السبب بالظبط بدراسات البول</b>: <b class=\"num\">urinary Na أكتر من 30 mEq/L</b> يبقى أسباب كلوية أو <span class=\"tm\">SIADH</span>؛ و<b class=\"num\">urinary Na أقل من 30</b> يبقى أسباب <span class=\"tm\">extrarenal</span>.</p>\n<p><b class=\"num\">Step 5: المتابعة وأهداف التصحيح</b>: تابع مستوى الوعي و<b class=\"num\">serum Na كل 6 ساعات</b>؛ وحدود التصحيح <b class=\"num\">أقل من 8 mmol/L في اليوم</b>.</p>\n<p>وفي المسار السريري: <span class=\"tm\">hypovolemia</span> مع <b class=\"num\">urine Na أكتر من 30</b> معناها <span class=\"tm\">renal loss</span> (<span class=\"tm\">diuretics</span> / <span class=\"tm\">glucosuria</span>)، وعلاجها وقف المدرات وتعويض الحجم وملح فم مع الأكل، وفكر في <span class=\"tm\">fludrocortisone</span> لو الـ <span class=\"tm\">K</span> واطي؛ ولو <b class=\"num\">urine Na أقل من 30</b> فـ <span class=\"tm\">non-renal loss</span> (<span class=\"tm\">diarrhea</span> / <span class=\"tm\">bleeding</span>). و <span class=\"tm\">euvolemia</span> مع <b class=\"num\">urine Na أكتر من 30</b> و<b class=\"num\">أكتر من 1003</b> و<b class=\"num\">أكتر من 100 mOsm/kg</b> معناها <span class=\"tm\">SIADH</span> أو <span class=\"tm\">glucocorticoid deficiency</span> أو <span class=\"tm\">hypothyroid</span>، ولو أقل من كده فـ <span class=\"tm\">excessive water intake</span> أو <span class=\"tm\">low salt intake</span>، والعلاج <span class=\"tm\">fluid restriction</span> / <span class=\"tm\">loop diuretics</span>، ولو <span class=\"tm\">SIADH</span> فيه <span class=\"tm\">tolvaptan</span> / <span class=\"tm\">urea</span> و<b class=\"num\">SGLT2i</b>. و <span class=\"tm\">hypervolemia</span> مع <b class=\"num\">urine Na أكتر من 30</b> معناها <span class=\"tm\">AKI</span> أو <span class=\"tm\">CKD</span>، ولو أقل من 30 فـ <span class=\"tm\">heart failure</span> / <span class=\"tm\">cirrhosis</span> / <span class=\"tm\">nephrotic</span>، وفي الآخر <span class=\"tm\">treat the cause</span>.</p>\n<h4 class=\"sh\">ارتفاع الصوديوم (hypernatremia)</h4>\n<p><span class=\"tm\">التعريف والعلامات</span>: <b class=\"num\">serum sodium أكتر من 145 mmol/L</b>، وده بيعكس <span class=\"tm\">water deficit</span> نسبةً للصوديوم. والعلامات بتبدأ من <span class=\"tm\">thirst</span> / <span class=\"tm\">lethargy</span> / <span class=\"tm\">weakness</span> لحد <span class=\"tm\">confusion</span> / <span class=\"tm\">convulsions</span> وأخيرًا <span class=\"tm\">coma</span>.</p>\n<p><span class=\"tm\">التصنيف</span>: <span class=\"tm\">mild</span> من <b class=\"num\">146 لـ 149</b>؛ و <span class=\"tm\">moderate</span> من <b class=\"num\">150 لـ 159</b>؛ و <span class=\"tm\">severe</span> <b class=\"num\">159 أو أكتر</b>.</p>\n<p><span class=\"tm\">الفيزيولوجيا المرضية</span>: <span class=\"tm\">free water loss</span> وهي أشيع سبب؛ و <span class=\"tm\">impaired thirst</span> أو عدم الوصول للماء؛ و <span class=\"tm\">excess sodium gain</span> وهي أقل شيوعًا.</p>\n<p><b class=\"num\">Step 1: تقييم الـ volume status</b>: <span class=\"tm\">hypovolemic</span> (فقد ماء وصوديوم والماء هو الغالب)؛ و <span class=\"tm\">euvolemic</span> (فقد ماء صافي زي <span class=\"tm\">diabetes insipidus</span>)؛ و <span class=\"tm\">hypervolemic</span> (زيادة صوديوم).</p>\n<p><b class=\"num\">Step 2: تحديد السبب</b>: <span class=\"tm\">urine osmolality</span> وهي <span class=\"tm\">الاختبار الأساسي</span>: <b class=\"num\">أقل من 300 mOsm/kg</b> معناها <span class=\"tm\">renal loss of water</span> زي <span class=\"tm\">DI</span>؛ و<b class=\"num\">أكتر من 600 mOsm/kg</b> معناها <span class=\"tm\">extrarenal loss of water</span>. و <span class=\"tm\">desmopressin test</span> بيفرق بين <span class=\"tm\">central DI</span> / <span class=\"tm\">renal DI</span>.</p>\n<p><b class=\"num\">Step 3: تقييم الشدة والمزمن/الحاد</b>: <b class=\"num\">acute (أقل من 48 ساعة)</b> التصحيح السريع بيتحمل؛ و<b class=\"num\">chronic (أكتر من 48 ساعة)</b> التصحيح البطيء إجباري (<b class=\"num\">0.5 mmol/L/ساعة</b> يعني <b class=\"num\">12 mmol/L/يوم</b>).</p>\n<p><b class=\"num\">Step 4: حساب عجز الماء</b>: <b class=\"num\">Water deficit = TBW × ([serum Na/140] − 1)</b>، و<b class=\"num\">TBW ≈ 0.6</b> للرجالة و<b class=\"num\">0.5</b> للستات و<b class=\"num\">0.45</b> للعجوز، مضروبة في <span class=\"tm\">BW</span>.</p>\n<p><b class=\"num\">Step 5: استراتيجية تعويض السوائل</b>:</p>\n<ul><li><span class=\"tm\">Hypovolemic hypernatremia</span>: أعد الـ <span class=\"tm\">volume deficit</span> بـ <b class=\"num\">⁦0.9%⁩ NaCl</b> وبعدها انتقل لتصحيح الصوديوم بـ <span class=\"tm\">free water</span> أو <b class=\"num\">⁦0.45%⁩ NaCl</b>.</li><li><span class=\"tm\">Euvolemic hypernatremia</span> زي <span class=\"tm\">DI</span>: صحح الـ <span class=\"tm\">water deficit</span> بـ <span class=\"tm\">free water</span> من <b class=\"num\">D⁦5%⁩</b>. وإدارة الـ <span class=\"tm\">DI</span>: في <span class=\"tm\">central DI</span> <span class=\"tm\">desmopressin</span>، وفي <span class=\"tm\">nephrogenic DI</span> <span class=\"tm\">thiazides</span>.</li><li><span class=\"tm\">Hypervolemic hypernatremia</span>: إزالة الصوديوم بـ <span class=\"tm\">diuretics</span> مع <b class=\"num\">D⁦5%⁩</b> أو <span class=\"tm\">free water</span>.</li></ul>\n<p><span class=\"tm\">Clinical tips</span>: أشيع أسباب الـ <span class=\"tm\">hypernatremia</span> المكتسبة في الـ <span class=\"tm\">ICU</span> في غير مرضى الأعصاب هي: <span class=\"tm\">inadequate free water</span>، و <span class=\"tm\">excess diuretics</span>، و <span class=\"tm\">high sodium load</span> في السوائل الوريدية اليومية. وفي وصف سوائل الصيانة استخدم سوائل خالية من الصوديوم زي <b class=\"num\">D5</b> أو <b class=\"num\">D10</b> وقلل السوائل الغنية بالصوديوم لأقل من <b class=\"num\">1 لتر</b>. والتصحيح السريع للـ <span class=\"tm\">hypernatremia</span> بيؤدي لـ <span class=\"tm\">brain edema</span>، والـ <span class=\"tm\">urine osmolality</span> هي الاختبار الأساسي.</p>",
        "questions": [
            {
                "q": "عيان DKA وواصل، والـ SBP 80، والـ potassium 3.2 mmol/L. إيه الترتيب الصح لأول 60 دقيقة حسب الفصل؟",
                "opts": [
                    "A. ابدأ insulin 0.1 unit/kg/h فورًا وبعدها صحح البوتاسيوم.",
                    "B. سوائل: 500 مل balanced crystalloids على 10-15 دقيقة وكرر لحد SBP أكتر من 90 أو 3 boluses، وصحح البوتاسيوم قبل بدء الأنسولين لأنه أقل من 3.5.",
                    "C. ابدأ 1 لتر سوائل في أول ساعة مهما كان الضغط.",
                    "D. أعمل CT مخ قبل أي حاجة."
                ],
                "ans": "B",
                "why": "الفصل بيقول: لو SBP أقل من 90 ادّي 500 مل على 10-15 دقيقة وكرر لحد ما الضغط يبقى أكتر من 90 أو لحد 3 boluses، ولو البوتاسيوم أقل من 3.5 صححه قبل بدء الأنسولين، والأنسولين 0.1 unit/kg/h إلا لو فيه severe hypokalemia.",
                "others": [
                    "A — الأنسولين قبل تصحيح البوتاسيوم خطر، والفصل بيقول صحح البوتاسيوم الأول لو أقل من 3.5.",
                    "C — الـ 1 لتر في أول ساعة للعيان اللي SBP أكتر من 90، مش للعيان الهابط.",
                    "D — مفيش حاجة في الفصل عن تصوير المخ في أول 60 دقيقة."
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
                "why": "الفصل بيحدد Resolution of DKA بثلاث معايير: blood ketones أقل من 0.6 mmol/L، وvenous pH 7.3 أو أكتر، وserum bicarbonate 18 mmol/L أو أكتر.",
                "others": [
                    "A — سكر الدم لوحده مش معيار حل، والفصل بيقول ما تعتمدش على حاجة واحدة.",
                    "C — الفصل بيقول صريح: ما تعتمدش على urinary ketone clearance، لأن urine ketones ممكن تفضل 24 ساعة بعد حل الـ DKA.",
                    "D — تحسن الوعي مش معيار الحل المذكور."
                ]
            },
            {
                "q": "عيان عنده hyperkalemia وserum K = 6.8 mmol/L، والـ ECG لسه طبيعي. إيه أول خطوة علاجية حسب الفصل؟",
                "opts": [
                    "A. مفيش حاجة لأن الـ ECG طبيعي.",
                    "B. cardiac membrane stabilization بـ calcium gluconate 10% 10 مل وريد على 2-5 دقايق، لأن الدواعي تشمل K 6.5 أو أكتر حتى بدون ECG changes، وبعدها shift ثم remove.",
                    "C. hemodialysis فورًا.",
                    "D. sodium bicarbonate على طول."
                ],
                "ans": "B",
                "why": "الفصل بيقول إن تثبيت الـ cardiac membrane دواعيه ECG changes أو K 6.5 mmol/L أو أكتر (حتى بدون ECG changes)، والجرعة calcium gluconate 10% 10 مل وريد على 2-5 دقايق وتتكرر بعد 5-10 دقايق لو التغيرات استمرت، وبعدها الـ shift ثم الـ removal.",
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
                "why": "الفصل بيقول في Step 1: التصحيح الطارئ للحالات الشديدة الأعراض بـ 100 مل NaCl 3% على 10 دقايق لحد 3 مرات (American) أو 150 مل على 20 دقيقة لحد مرتين (European)، والـ desired rate of correction 4-6 mEq/L في 1-2 ساعة.",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">طرق التغذية</h4>\n<ul><li><span class=\"tm\">Oral</span>: الأكل عن طريق الفم.</li><li><span class=\"tm\">Enteral nutrition</span>: عن طريق <span class=\"tm\">nasogastric tubes</span>، أو <span class=\"tm\">feeding gastrostomy</span>، أو <span class=\"tm\">feeding jejunostomy</span>.</li><li><span class=\"tm\">Parenteral nutrition</span>: إما <span class=\"tm\">total parenteral nutrition</span>، أو <span class=\"tm\">partial (supplementary) nutrition</span> جنب الطريق الفموي أو المعوي.</li></ul>\n<h4 class=\"sh\">المقاربة العامة للتغذية والسوائل في العناية</h4>\n<ul><li><b class=\"num\">1)</b> لو العيان يقدر ياخد أكل فموي ← ابدأ <span class=\"tm\">oral feeding</span>.</li><li><b class=\"num\">2)</b> لو مش قادر ياخد فموي ← ابدأ <span class=\"tm\">enteral feeding</span> لو ممكن.</li><li><b class=\"num\">3)</b> لو الـ <span class=\"tm\">enteral</span> مش ممكن والعيان <span class=\"tm\">malnourished</span> ← ابدأ <span class=\"tm\">parenteral nutrition</span>.</li><li><b class=\"num\">4)</b> لو الـ <span class=\"tm\">enteral</span> مش ممكن والعيان <span class=\"tm\">مش malnourished</span> ← ادّي <span class=\"tm\">non-nutritional intravenous fluids</span> (<span class=\"tm\">balanced crystalloids</span> وجلوكوز ⁦5%⁩).</li><li><b class=\"num\">5)</b> لو العيان عدّى <b class=\"num\">3-7 أيام</b> على سوائل وريدية غير غذائية ولسه مش قادر يوصل احتياجه الكامل عن طريق الفم أو المعي ← ابدأ <span class=\"tm\">parenteral nutrition</span>.</li><li><b class=\"num\">6)</b> في كل الحالات، الاحتياج الغذائي الكامل لازم يتوصل له خلال <b class=\"num\">3-7 أيام</b>، ومش من أول يوم. الفكرة إن الجسم ما يستحملش الحمل الكامل من أول لحظة، فالزيادة بتكون بالتدريج.</li><li><b class=\"num\">7)</b> لو اتدت crystalloids غير غذائية:<br><span class=\"tm\">a.</span> أغلب سوائل الـ maintenance تكون <span class=\"tm\">low sodium content</span> (جلوكوز ⁦5%⁩ أو ⁦10%⁩)، والسوائل الغنية بالصوديوم (crystalloids) ما تزيدش عن <b class=\"num\">1 لتر في اليوم</b>.<br><span class=\"tm\">b.</span> لما تكتب crystalloids، استخدم <span class=\"tm\">balanced solutions</span> (<span class=\"tm\">Ringer's lactate</span> أو <span class=\"tm\">acetate</span>) بدل <span class=\"tm\">normal saline</span>، لتجنب <span class=\"tm\">hyperchloremic metabolic acidosis</span> وإصابة الكلى.<br><span class=\"tm\">c.</span> الاستثناءات اللي فيها نفضّل <span class=\"tm\">normal saline</span> على الـ balanced: عيان <span class=\"tm\">neurocritical</span> (لتجنب <span class=\"tm\">brain edema</span>)، وعيان <span class=\"tm\">metabolic alkalosis</span>.</li><li><b class=\"num\">8)</b> لو العيان عنده <span class=\"tm\">high output fistula</span> أو فقد كبير في سوائل الـ <span class=\"tm\">GIT</span> (زي الـ <span class=\"tm\">ileus</span>)، تعويض الفقد ده يكون بـ <span class=\"tm\">sodium-rich crystalloids</span>، ومش بمحاليل الجلوكوز.</li></ul>\n<h4 class=\"sh\">التوقيت: إمتى نبدأ التغذية؟</h4>\n<ul><li>التغذية الفموية أو المعوية تبدأ <span class=\"tm\">مبكرًا</span>، خلال <b class=\"num\">24-48 ساعة</b>، لما يكون ممكن، في كل العيانين.</li><li>الـ <span class=\"tm\">supplemental</span> أو <span class=\"tm\">total parenteral nutrition</span> تتضاف لو العيان مش بياخد احتياجه الغذائي الكامل عن طريق المعي خلال <b class=\"num\">3-7 أيام</b>، إلا لو كان <span class=\"tm\">severely malnourished</span> فتبدأ بدري.</li></ul>\n<h4 class=\"sh\">الموانع المطلقة للتغذية المعوية</h4>\n<ul><li><span class=\"tm\">Uncontrolled shock</span>: هبوط مستمر في الضغط مع <span class=\"tm\">vasopressors</span> بجرعات عالية أو متزايدة.</li><li><span class=\"tm\">Uncontrolled life-threatening hypoxemia</span> أو <span class=\"tm\">hypercapnia</span> أو <span class=\"tm\">acidosis</span>.</li><li><span class=\"tm\">Bowel ischemia</span> أو <span class=\"tm\">obstruction</span>.</li><li><span class=\"tm\">Active gastrointestinal bleeding</span>.</li><li><span class=\"tm\">Abdominal compartment syndrome</span>.</li><li><span class=\"tm\">High output intestinal fistula</span> لما مفيش وصول موثوق للتغذية تحت الفتحة (<span class=\"tm\">distal feeding access</span>).</li><li>لو حجم الـ <span class=\"tm\">gastric aspirate</span> أكتر من <b class=\"num\">500 مل/6 ساعات</b>.</li></ul>\n<h4 class=\"sh\">حالات بيتحجب فيها الأكل من غير داعي</h4>\n<p>الحالات دي بيتوقف فيها الـ enteral أو الـ oral feeding بالغلط، وده خلافًا لتوصيات <span class=\"tm\">ESPEN</span> (<span class=\"tm\">European Society for Clinical Nutrition and Metabolism</span>):</p>\n<ul><li>بعد <span class=\"tm\">جراحة أو إصابة في الجهاز الهضمي</span> من غير <span class=\"tm\">obstruction</span> أو <span class=\"tm\">ischemia</span> أو شك في استمرارية الـ <span class=\"tm\">GIT</span>.</li><li>بعد <span class=\"tm\">جراحة الشريان الأورطي</span> (<span class=\"tm\">aortic surgery</span>).</li><li><span class=\"tm\">Acute pancreatitis</span>.</li><li>لما يكون مفيش <span class=\"tm\">bowel sounds</span> بالسمع.</li><li>العيانين على <span class=\"tm\">ECMO</span>.</li></ul>\n<h4 class=\"sh\">الطاقة (Energy)</h4>\n<ul><li>ابدأ بـ <span class=\"tm\">hypocaloric feeding</span>، وبعدها زوّد لحد ما توصل الاحتياج الكامل خلال <b class=\"num\">3 أيام</b>.</li><li>لو متاح، استخدم <span class=\"tm\">indirect calorimetry</span> لتحديد احتياج السعرات؛ ولو مش متاح استخدم <span class=\"tm\">predictive equations</span> (<b class=\"num\">25-30 kcal/kg/day</b>).</li><li>كمية الجلوكوز (في الـ <span class=\"tm\">parenteral</span>) أو الكاربوهيدرات (في الـ <span class=\"tm\">enteral</span>) ما تزيدش عن <b class=\"num\">5 جم/كجم/يوم</b>، والدهون ما تزيدش عن <b class=\"num\">1.5 جم/كجم/يوم</b>.</li></ul>\n<p>ملحوظة: صفحة 89 في الكتاب مكتوب فيها <b class=\"num\">5 g/day</b>، والرقم ده غلطة مطبعية في الوحدة، والصح <b class=\"num\">5 جم/كجم/يوم</b>.</p>\n<h4 class=\"sh\">البروتينات (Proteins)</h4>\n<ul><li>ابدأ بـ <b class=\"num\">0.8 جم/كجم</b> وزوّد بالتدريج لحد <b class=\"num\">1.3 جم/كجم/يوم</b>.</li></ul>\n<h4 class=\"sh\">طرق الوصول للتغذية المعوية</h4>\n<ul><li><span class=\"tm\">Short term</span>: <span class=\"tm\">nasogastric tube</span> (وده الـ <span class=\"tm\">standard</span>)، أو <span class=\"tm\">nasojejunal tube</span> لو فيه <span class=\"tm\">gastric intolerance</span>.</li><li><span class=\"tm\">Long term</span> (أكتر من <b class=\"num\">4 أسابيع</b>): <span class=\"tm\">percutaneous gastrostomy</span> أو <span class=\"tm\">jejunostomy</span>.</li></ul>\n<h4 class=\"sh\">دواعي التغذية بعد الـ pylorus (post-pyloric feeding)</h4>\n<ul><li><span class=\"tm\">Recurrent aspiration</span>: شفط متكرر.</li><li><span class=\"tm\">Persistent feeding intolerance</span> رغم استخدام الـ <span class=\"tm\">prokinetics</span>.</li><li><span class=\"tm\">Severe gastroparesis</span>.</li></ul>\n<p>الفكرة إن الأكل يعدّي المعدة اللي مش متحملة، فيقل خطر الشفط.</p>\n<h4 class=\"sh\">مضاعفات وأضرار التغذية المعوية</h4>\n<ul><li><span class=\"tm\">Metabolic</span>: سوء التحكم في السكر (<span class=\"tm\">poor glycemic control</span>)، و <span class=\"tm\">refeeding syndrome</span>.</li><li><span class=\"tm\">Infectious</span>: <span class=\"tm\">aspiration pneumonia</span>.</li><li><span class=\"tm\">Mechanical</span>: <span class=\"tm\">clogged tube</span>، و <span class=\"tm\">misplacement</span>.</li><li><span class=\"tm\">GIT intolerance</span>: <span class=\"tm\">diarrhea</span>، و <span class=\"tm\">constipation</span>، و <span class=\"tm\">vomiting</span>، و <span class=\"tm\">dysmotility</span>.</li></ul>\n<h4 class=\"sh\">مضاعفات وأضرار التغذية الوريدية</h4>\n<ul><li><span class=\"tm\">Catheter-related</span>: <span class=\"tm\">infections</span>، و <span class=\"tm\">catheter malposition</span>، و <span class=\"tm\">thrombosis</span>، و <span class=\"tm\">pneumothorax</span>.</li><li><span class=\"tm\">Metabolic</span>: <span class=\"tm\">hyperglycemia</span>، واضطرابات <span class=\"tm\">electrolytes</span> / <span class=\"tm\">acid-base</span>.</li><li><span class=\"tm\">Nutritional</span>: نقص أو سمية الـ <span class=\"tm\">micronutrients</span> (<span class=\"tm\">trace elements</span> / <span class=\"tm\">vitamins</span>).</li><li><span class=\"tm\">Costly</span>.</li><li><span class=\"tm\">Not physiologic</span>: فقدان سلامة الـ <span class=\"tm\">gut integrity</span> وزيادة خطر <span class=\"tm\">bacterial translocation</span>.</li><li><span class=\"tm\">Cholestasis</span>: <span class=\"tm\">steatosis</span>، و <span class=\"tm\">transaminitis</span>، و <span class=\"tm\">gallbladder sludge/stones</span>.</li></ul>\n<h4 class=\"sh\">متلازمة إعادة التغذية (Refeeding syndrome)</h4>\n<ul><li><span class=\"tm\">Definition</span>: اضطراب أيضي ممكن يكون قاتل، بيحصل بعد رجوع التغذية (وخصوصًا الكاربوهيدرات) في العيانين الـ <span class=\"tm\">malnourished</span>.</li><li><span class=\"tm\">Pathophysiology</span>: اندفاع مفاجئ في الأنسولين ← دخول <span class=\"tm\">phosphate</span> / <span class=\"tm\">potassium</span> / <span class=\"tm\">magnesium</span> لجوه الخلية. وده بيؤدي لـ <span class=\"tm\">ATP depletion</span> / <span class=\"tm\">cardiac and respiratory failure</span>.</li><li><span class=\"tm\">High-risk patients</span>: <span class=\"tm\">starvation</span> أو قعدة طويلة في العناية مع <span class=\"tm\">underfeeding</span>، و <span class=\"tm\">chronic alcoholism</span>، و <span class=\"tm\">low BMI</span>.</li><li><span class=\"tm\">Diagnostic hallmark</span>: <span class=\"tm\">hypophosphatemia</span> (أكتر marker حساس).</li><li><span class=\"tm\">Prevention</span>: متابعة قريبة وتصحيح للإلكتروليتات في أول أسبوع وخصوصًا <span class=\"tm\">serum phosphate</span>؛ و<b class=\"num\">thiamine 100 مجم/يوم</b> في أول <b class=\"num\">7-10 أيام</b>؛ وبدء التغذية بالتدريج في العيان اللي كان ناقص تغذية لفترة طويلة.</li></ul>\n<h4 class=\"sh\">رسائل الفصل (Take-home messages)</h4>\n<ul><li>استخدم المعي (<span class=\"tm\">the gut</span>) كل ما يكون ممكن.</li><li>فرّق بين الموانع الحقيقية والموانع Pseudomonas للتغذية المعوية.</li><li>التغذية الوريدية مش مستعجلة في العيان اللي تغذيته كويسة.</li><li>الـ <span class=\"tm\">supplemental PN</span> ممكن يتفكر فيه بعد <b class=\"num\">يوم 3-7</b>، ومش قبل كده.</li></ul>",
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
                "why": "الفصل بيرتب الخطوات: لو الـ enteral مش ممكن والعيان مش malnourished، ادّي سوائل وريدية غير غذائية (balanced crystalloids وجلوكوز 5%)، ولو عدّى 3-7 أيام ولسه مش قادر يوصل احتياجه الكامل يبقى ابدأ parenteral nutrition.",
                "others": [
                    "A — التغذية الوريدية مش مستعجلة في العيان اللي تغذيته كويسة، والبداية بتكون بسوائل غير غذائية.",
                    "C — الفصل بيفضّل الـ balanced solutions على الـ normal saline لتجنب hyperchloremic metabolic acidosis وإصابة الكلى، والـ maintenance يكون low sodium.",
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
                "why": "من الموانع المطلقة في الفصل: حجم gastric aspirate أكتر من 500 مل/6 ساعات، مع uncontrolled shock وuncontrolled hypoxemia/hypercapnia/acidosis وbowel ischemia أو obstruction وactive GI bleeding وabdominal compartment syndrome وhigh output fistula من غير distal access موثوق.",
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
                    "A — الفصل بيقول hypophosphatemia مش hypocalcemia.",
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
                "why": "الفصل بيحط not physiologic في قائمة أضرار الـ parenteral nutrition، ومعناها فقدان سلامة الـ gut integrity وزيادة خطر bacterial translocation.",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">التعريفات</h4>\n<ul><li><span class=\"tm\">Sepsis</span>: خلل وظيفي في الأعضاء مهدد للحياة (<span class=\"tm\">life-threatening organ dysfunction</span>) ناتج عن استجابة مناعية غير منظمة للعدوى (<span class=\"tm\">dysregulated host response to infection</span>).</li><li><span class=\"tm\">Septic shock</span>: sepsis مع هبوط مستمر في الضغط محتاج <span class=\"tm\">vasopressors</span> للحفاظ على <b class=\"num\">MAP ≥ 65 مم زئبق</b>، مع دليل على <span class=\"tm\">hypoperfusion</span> (زي <b class=\"num\">lactate > 2 mmol/L</b>) رغم <span class=\"tm\">adequate fluid resuscitation</span>.</li></ul>\n<h4 class=\"sh\">إمتى تشك في الـ sepsis؟</h4>\n<p>أي عيان عنده عدوى وظهر عليه <span class=\"tm\">organ dysfunction</span> جديد (زيادة <span class=\"tm\">SOFA</span> نقطتين) لازم يتحسب <span class=\"tm\">sepsis</span> لحد ما يثبت العكس.</p>\n<p>والشك بيزيد لو فيه أي من العلامات دي: <span class=\"tm\">fever</span> أو <span class=\"tm\">hypothermia</span>، و <span class=\"tm\">altered mental status</span>، و <span class=\"tm\">hypotension</span> أو <span class=\"tm\">tachycardia</span>، و <span class=\"tm\">tachypnea</span> أو <span class=\"tm\">hypoxemia</span>، و <span class=\"tm\">oliguria</span>، و <span class=\"tm\">elevated lactate</span>.</p>\n<h4 class=\"sh\">أول 10-15 دقيقة: A. تقييم سريع ودعم الأعضاء (ABCDE)</h4>\n<ul><li>ادعم أي <span class=\"tm\">organ failure</span> موجود، وصحح أي حالة مهددة للحياة <span class=\"tm\">قبل</span> أي إجراء تاني.</li><li>ده بيشمل تأمين المسلك الهوائي و <span class=\"tm\">respiratory support</span> لو محتاج، وتصحيح الـ <span class=\"tm\">hypotension</span>، وتصحيح أي <span class=\"tm\">severe acid-base disturbance</span>.</li></ul>\n<h4 class=\"sh\">B. تحديد مصدر العدوى</h4>\n<p>أشيع مصادر العدوى في عيان الـ ICU:</p>\n<ul><li><span class=\"tm\">Lines and catheters</span>، وده بيشمل الـ <span class=\"tm\">venous and arterial lines</span> والـ <span class=\"tm\">drains</span> / <span class=\"tm\">urine catheters</span>.</li><li><span class=\"tm\">Lungs</span>.</li><li><span class=\"tm\">Urinary tract</span>.</li><li><span class=\"tm\">Intra-abdominal</span>: <span class=\"tm\">bowel ischemia</span>، و <span class=\"tm\">anastomotic leakage</span>، و <span class=\"tm\">collections and abscesses</span>، و <span class=\"tm\">cholangitis</span>، و <span class=\"tm\">pancreatitis</span>.</li><li><span class=\"tm\">Bloodstream infection</span>.</li><li><span class=\"tm\">Skin and soft tissue</span>: <span class=\"tm\">bedsores</span> / <span class=\"tm\">surgical wounds</span>.</li><li><span class=\"tm\">CNS</span>: <span class=\"tm\">meningitis</span>، و <span class=\"tm\">encephalitis</span>، و <span class=\"tm\">brain abscess</span>.</li></ul>\n<h4 class=\"sh\">C. الفحوصات الأولية</h4>\n<ul><li><b class=\"num\">Blood cultures ×2</b> من مكانين مختلفين.</li><li><span class=\"tm\">Culture</span> من المصدر المشتبه فيه (بول، بصاق، جرح، إلخ).</li><li><span class=\"tm\">CBC</span> / <span class=\"tm\">CRP</span> مع أو بدون <span class=\"tm\">procalcitonin</span>.</li><li><span class=\"tm\">Renal and liver function</span>.</li><li><span class=\"tm\">Lactate</span> و/أو <span class=\"tm\">capillary refill time</span> كـ <span class=\"tm\">baseline</span>.</li><li><span class=\"tm\">Focused imaging</span> حسب المصدر المشتبه فيه.</li></ul>\n<h4 class=\"sh\">لو sepsis شديد ومفيش مصدر واضح</h4>\n<p>لما يكون فيه <span class=\"tm\">highly suspected sepsis</span> ومفيش <span class=\"tm\">source</span> ظاهر، دوّر على الحاجات دي:</p>\n<ul><li><span class=\"tm\">Early anastomotic leak</span>.</li><li><span class=\"tm\">Infected hematoma</span> في مكان الجراحة وفي الأنسجة تحت الجلد.</li><li><span class=\"tm\">Deep pelvic abscess</span>.</li><li><span class=\"tm\">Retained foreign body</span>.</li><li><span class=\"tm\">Infected prosthesis or implant</span>.</li><li><span class=\"tm\">Infective endocarditis</span>، وخصوصًا لو فيه <span class=\"tm\">central venous catheter</span>.</li><li>وفكر في <span class=\"tm\">fungal bloodstream infection</span>.</li></ul>\n<h4 class=\"sh\">D. الإدارة التفصيلية: المضادات الحيوية</h4>\n<ul><li>تبدأ <span class=\"tm\">early as possible</span>، وخلال <span class=\"tm\">ساعة واحدة</span> من تشخيص <span class=\"tm\">definitive sepsis</span>.</li><li><span class=\"tm\">Broad-spectrum</span> في البداية، وبعدها <span class=\"tm\">de-escalate</span>.</li><li>قبل ما تختار، راجع: الـ <span class=\"tm\">likely organism</span> اللي لازم تغطيه، والـ <span class=\"tm\">penetration</span> لمكان العدوى، وهل محتاج <span class=\"tm\">loading dose</span>، وحالة الكلى والكبد عشان تحسّن الاختيار.</li><li>الـ <span class=\"tm\">reassessment</span> بعد <b class=\"num\">48-72 ساعة</b>: راجع نتيجة الـ <span class=\"tm\">culture</span>، و <span class=\"tm\">de-escalate</span> لو ممكن، ووقف التغطية غير اللازمة، والمدة المعتادة <b class=\"num\">5-7 أيام</b>، وممكن تقصر لو الـ <span class=\"tm\">organ failure</span> خفّ والمصدر اتشال والـ <span class=\"tm\">markers</span> بتنزل.</li></ul>\n<h4 class=\"sh\">دواعي مضادات الـ MDR ومضادات الفطريات</h4>\n<ul><li><span class=\"tm\">Anti-MDR drugs</span> ليها داعي لما يكون فيه <span class=\"tm\">culture</span> وعدوى مؤكدة (مش مجرد <span class=\"tm\">colonization</span>)؛ أو <span class=\"tm\">empirically</span> لو فيه استخدام مطوّل لـ <span class=\"tm\">broad-spectrum drugs</span> من غير استجابة، أو إقامة مطوّلة في وحدة فيها <span class=\"tm\">high prevalence of MDR</span>، أو <span class=\"tm\">colonization</span> أو عدوى سابقة بـ <span class=\"tm\">MDR</span>.</li><li><span class=\"tm\">Antifungal drugs</span> بتتكتب على أساس <span class=\"tm\">case-by-case</span> في عيانين مختارين عندهم sepsis وعوامل خطر، زي <span class=\"tm\">immunosuppression</span>، و <span class=\"tm\">prolonged antibiotics</span>، و <span class=\"tm\">prolonged hospitalization</span>، و <span class=\"tm\">intra-abdominal source of infection</span>.</li></ul>\n<h4 class=\"sh\">إنعاش السوائل في الـ septic shock</h4>\n<ul><li><span class=\"tm\">Type</span>: <span class=\"tm\">balanced crystalloid</span> (<span class=\"tm\">Ringer's lactate</span> أو <span class=\"tm\">acetate</span>) لتجنب <span class=\"tm\">hyperchloremic metabolic acidosis</span>. و<b class=\"num\">albumin 4%</b> ممكن يفيد أحيانًا في مرحلة الإنعاش في الـ <span class=\"tm\">severe septic shock</span> اللي محتاج كميات كبيرة، لكن استخدامه مش مدعوم بأدلة قوية، والفايدة المحتملة لازم تتوزن بتكلفته العالية جدًا. و <span class=\"tm\">avoid</span> الـ <span class=\"tm\">unbalanced crystalloids</span> (<span class=\"tm\">normal saline</span>) والـ <span class=\"tm\">gelatin</span> والـ <span class=\"tm\">starch colloids</span>.</li><li><span class=\"tm\">Amount</span>: الجرعة الأولية المقترحة <b class=\"num\">30 مل/كجم</b> من الـ <span class=\"tm\">crystalloid</span> وريد خلال أول <b class=\"num\">3 ساعات</b> من الدخول لأغلب عيانين الـ <span class=\"tm\">septic shock</span>، <span class=\"tm\">إلا</span> لو كان اتعمله <span class=\"tm\">resuscitation</span> في مكان تاني، أو فيه علامات واضحة لـ <span class=\"tm\">fluid overload</span>.</li><li><span class=\"tm\">Monitoring</span>: <span class=\"tm\">point-of-care ultrasound</span> على القلب والرئتين بيتوصى بيه في الإنعاش الأولي لأي عيان <span class=\"tm\">hemodynamically unstable</span>، عشان تحدد نوع الـ <span class=\"tm\">shock</span> (<span class=\"tm\">pump failure</span>، أو <span class=\"tm\">right-sided strain</span>، أو <span class=\"tm\">hypovolemia</span>، أو <span class=\"tm\">vasodilatation</span>)، وتقيّم الـ <span class=\"tm\">fluid responsiveness</span>، أو على الأقل الـ <span class=\"tm\">fluid tolerance</span>.</li><li>تابع استجابة العيان للسوائل (الفايدة والضرر) وما تدّيش سوائل <span class=\"tm\">blindly</span>.</li><li>ما تديرش السوائل بالـ <span class=\"tm\">urine output</span> لوحده، يعني ما تخليش هدفك تصحيح الـ <span class=\"tm\">oliguria</span> بالسوائل، لأن الـ <span class=\"tm\">oliguria</span> ليها أسباب كتير غير الـ <span class=\"tm\">hypovolemia</span>، وزيادة السوائل في عيان عنده <span class=\"tm\">AKI</span> ممكن تعمل <span class=\"tm\">serious congestion</span>.</li></ul>\n<h4 class=\"sh\">الـ Vasopressors</h4>\n<ul><li>خط العلاج الأول في الـ <span class=\"tm\">septic shock</span> (وتقريبًا في أي <span class=\"tm\">circulatory failure</span>) هو <span class=\"tm\">norepinephrine</span>، وممكن يبدأ من <span class=\"tm\">peripheral line</span>.</li><li>خط العلاج التاني، لو الـ <span class=\"tm\">norepinephrine</span> وصل <b class=\"num\">0.5 mcg/kg/min</b> من غير ما تحقق الأهداف، هو <span class=\"tm\">vasopressin</span> أو <span class=\"tm\">epinephrine</span>.</li><li><span class=\"tm\">Not recommended</span>: <span class=\"tm\">terlipressin</span> ولا <span class=\"tm\">levosimendan</span>. و <span class=\"tm\">dopamine</span> كذلك مش موصى به بسبب تأثيره المسبّب للـ <span class=\"tm\">arrhythmia</span>.</li></ul>\n<h4 class=\"sh\">الأهداف (Targets)</h4>\n<ul><li><b class=\"num\">MAP > 65 مم زئبق</b>، وفي العيانين الكبار في السن <b class=\"num\">> 60-65 مم زئبق</b>.</li><li>ما تستهدفش <span class=\"tm\">MAP</span> أعلى في العيان اللي <span class=\"tm\">perfusion</span> عنده كفاية على <b class=\"num\">MAP 65</b>.</li><li>وما تستهدفش <span class=\"tm\">MAP</span> أعلى في عيان الـ <span class=\"tm\">chronic hypertension</span>.</li></ul>\n<h4 class=\"sh\">E. العلاجات المساعدة (Adjunctive therapies)</h4>\n<ul><li><span class=\"tm\">Corticosteroids</span>: <b class=\"num\">hydrocortisone 200 مجم/يوم</b>.</li><li><span class=\"tm\">Glycemic control</span>: أقل من <b class=\"num\">180 مجم/دل</b>.</li><li><span class=\"tm\">Respiratory and nutritional support</span>، و <span class=\"tm\">DVT</span> / <span class=\"tm\">stress ulcer prophylaxis</span> لما يكونوا مطلوبين، من غير أي فرق عن أي عيان critically ill.</li><li><span class=\"tm\">Sodium bicarbonate</span> لتصحيح الـ <span class=\"tm\">metabolic acidosis</span> بـ <b class=\"num\">pH أقل من 7.2</b>، وخصوصًا في الـ <span class=\"tm\">AKI</span>.</li></ul>\n<h4 class=\"sh\">أخطاء شائعة في إدارة الـ sepsis</h4>\n<ul><li>التفريق بين <span class=\"tm\">surgical sepsis</span> / <span class=\"tm\">medical sepsis</span> حجر أساس في الإدارة.</li><li>ما تدّيش سوائل زيادة (<b class=\"num\">أكتر من 2 لتر</b>) من غير تقييم دقيق.</li><li>تأخير الـ <span class=\"tm\">vasopressors</span> لحد ما يتم تركيب <span class=\"tm\">CVC</span>، وده خطأ شائع.</li><li>الـ <span class=\"tm\">bacterial colonization</span> من غير علامات عدوى ما ياخدش مضادات حيوية.</li><li>تأخير الـ <span class=\"tm\">de-escalation</span> للمضادات الحيوية، لأنك بتعالج عيان مش <span class=\"tm\">markers</span>.</li><li>العيان اللي عنده <span class=\"tm\">low diastolic blood pressure</span> (<b class=\"num\">أقل من 50 مم زئبق</b>) عادةً ما بيستجيبش للسوائل لوحدها، وعشان كده خبراء كتير بيقترحوا بدء الـ <span class=\"tm\">vasopressors</span> بدري في الحالات دي، حتى قبل اختبار الـ <span class=\"tm\">fluid responsiveness</span>.</li></ul>",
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
                "why": "الفصل بيقول النوع balanced crystalloid (Ringer's lactate أو acetate) لتجنب hyperchloremic metabolic acidosis، والكمية المقترحة 30 مل/كجم خلال أول 3 ساعات لأغلب عيانين septic shock، إلا لو سبق إنعاشه في مكان تاني أو فيه علامات واضحة لـ fluid overload.",
                "others": [
                    "A — الاستثناء موجود صريح في الفصل، والعيان هنا اتعمله resuscitation قبل كده.",
                    "C — الـ normal saline من الـ unbalanced crystalloids اللي الفصل بيقول نتجنبها.",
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
                "why": "الفصل بيقول خط العلاج الأول هو norepinephrine، وخط العلاج التاني لو الـ norepinephrine وصل 0.5 mcg/kg/min من غير ما تحقق الأهداف هو vasopressin أو epinephrine.",
                "others": [
                    "A — الـ dopamine مش موصى به بسبب تأثيره المسبّب للـ arrhythmia.",
                    "C — الـ terlipressin من الأدوية اللي الفصل بيقول not recommended.",
                    "D — الفصل بيحدد 0.5 mcg/kg/min كنتيجة للانتقال لخط تاني، مش الزيادة."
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
                "why": "الفصل بيحدد reassessment بعد 48-72 ساعة بمراجعة الـ cultures والـ de-escalation ووقف التغطية غير اللازمة، والمدة المعتادة 5-7 أيام، وممكن تقصر لو الـ organ failure خفّ والمصدر اتشال والـ markers بتنزل.",
                "others": [
                    "A — المدة والتوقيت مختلفين عن الفصل.",
                    "C — الفصل بيقول تعالج عيان مش markers، والـ CRP لوحده مش هدف.",
                    "D — الـ reassessment جزء أساسي من الإدارة."
                ]
            },
            {
                "q": "عيان sepsis والـ diastolic blood pressure أقل من 50 مم زئبق. إيه اللي الفصل بينصح بيه؟",
                "opts": [
                    "A. سوائل بس لحد ما الضغط يتحسن.",
                    "B. العيان ده عادةً ما بيستجيبش للسوائل لوحدها، وخبراء كتير بيقترحوا بدء الـ vasopressors بدري، حتى قبل اختبار الـ fluid responsiveness.",
                    "C. أستنى لحد ما أركّب CVC وأبدأ الـ vasopressors بعده.",
                    "D. أبدأ dopamine."
                ],
                "ans": "B",
                "why": "من الأخطاء الشائعة في الفصل إن العيان اللي عنده low diastolic blood pressure أقل من 50 مم زئبق عادةً ما بيستجيبش للسوائل لوحدها، وعشان كده خبراء كتير بيقترحوا بدء الـ vasopressors بدري، حتى قبل اختبار الـ fluid responsiveness.",
                "others": [
                    "A — الفصل بيقول ما تديرش السوائل بالـ urine output وبتحسن الضغط بالسوائل لوحدها في الحالة دي.",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">اختيار المضاد الحيوي حسب الحالة</h4>\n<div class=\"tw\"><table><thead><tr><th>الحالة</th><th>الاختيار</th></tr></thead><tbody><tr><td><span class=\"tm\">Community-Acquired Pneumonia</span> (severe / ICU)</td><td><span class=\"tm\">β-lactam</span> + <span class=\"tm\">macrolide</span> أو <span class=\"tm\">fluoroquinolone</span>. وضيف تغطية <span class=\"tm\">MRSA</span> لو: <span class=\"tm\">post-influenza</span>، أو <span class=\"tm\">necrotizing pneumonia</span>، أو <span class=\"tm\">MRSA colonization</span> سابقة.</td></tr><tr><td><span class=\"tm\">Hospital-Acquired / Ventilator-Associated Pneumonia</span></td><td><span class=\"tm\">Anti-pseudomonal β-lactam</span> (زي <span class=\"tm\">piperacillin-tazobactam</span> أو <span class=\"tm\">carbapenem</span>) + تغطية <span class=\"tm\">MRSA</span> (<span class=\"tm\">vancomycin</span> أو <span class=\"tm\">teicoplanin</span> أو <span class=\"tm\">linezolid</span>).</td></tr><tr><td><span class=\"tm\">Urinary Tract Infection</span> (severe / ICU)</td><td><span class=\"tm\">Broad spectrum β-lactam</span> (زي <span class=\"tm\">carbapenem</span>).</td></tr><tr><td><span class=\"tm\">Bloodstream Infection</span> (unknown source)</td><td><span class=\"tm\">Broad spectrum β-lactam</span> (<span class=\"tm\">piperacillin-tazobactam</span> أو <span class=\"tm\">carbapenem</span>)، + <span class=\"tm\">vancomycin</span> لو فيه شك في <span class=\"tm\">line-related infection</span>.</td></tr><tr><td><span class=\"tm\">Skin & Soft Tissue Infection</span></td><td><span class=\"tm\">β-lactam</span> مع أو بدون تغطية <span class=\"tm\">MRSA</span>؛ ولو <span class=\"tm\">necrotizing</span> ضيف <span class=\"tm\">clindamycin</span> لتثبيط إنتاج الـ <span class=\"tm\">toxin</span>.</td></tr><tr><td><span class=\"tm\">Community acquired abdominal sepsis</span></td><td><span class=\"tm\">Broad spectrum β-lactam</span> مع أو بدون <span class=\"tm\">metronidazole</span> لو الـ <span class=\"tm\">β-lactam</span> مش بيغطي الـ <span class=\"tm\">anaerobes</span>.</td></tr><tr><td><span class=\"tm\">Hospital acquired and complicated abdominal sepsis</span> (زي <span class=\"tm\">anastomotic leaks</span>)</td><td><span class=\"tm\">Broad spectrum β-lactam</span> (<span class=\"tm\">carbapenem</span> أو <span class=\"tm\">piperacillin-tazobactam</span>) + دواء <span class=\"tm\">anti-MRSA</span> + <span class=\"tm\">antifungal</span> لو فيه خطر عالي لعدوى فطرية (أكتر من عامل من: <span class=\"tm\">upper GI perforation</span>، <span class=\"tm\">recurrent surgery</span>، <span class=\"tm\">prolonged ICU stay</span>، <span class=\"tm\">TPN</span>، <span class=\"tm\">Candida</span> في الـ <span class=\"tm\">cultures</span>، <span class=\"tm\">immunosuppression</span>).</td></tr><tr><td><span class=\"tm\">Central Line–Associated Infection</span></td><td><span class=\"tm\">Vancomycin</span> + تغطية <span class=\"tm\">gram-negative</span> لو العيان <span class=\"tm\">unstable</span>.</td></tr><tr><td><span class=\"tm\">CNS Infection</span> (suspected meningitis)</td><td><span class=\"tm\">Ceftriaxone</span> + <span class=\"tm\">vancomycin</span>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">إدارة الـ carbapenem resistant gram-negative bacilli</h4>\n<ul><li><span class=\"tm\">Acinetobacter baumannii</span>: مفيش دواء مفرد في الجدول؛ بيتعالج بجمع اتنين أو أكتر من: <span class=\"tm\">polymyxin</span>، <span class=\"tm\">aminoglycoside</span>، <span class=\"tm\">tigecycline</span>، <span class=\"tm\">sulbactam combinations</span>، حسب الـ <span class=\"tm\">susceptibility</span>.</li><li><span class=\"tm\">Enterobacteriaceae</span>: <span class=\"tm\">ceftazidime-avibactam + aztreonam</span>؛ أو جمع اتنين أو أكتر من: <span class=\"tm\">polymyxin</span>، <span class=\"tm\">aminoglycoside</span>، <span class=\"tm\">tigecycline</span>، <span class=\"tm\">fosfomycin</span>.</li><li><span class=\"tm\">Pseudomonas aeruginosa</span>: <span class=\"tm\">ceftolozane-tazobactam</span>؛ أو جمع اتنين أو أكتر من: <span class=\"tm\">polymyxin</span>، <span class=\"tm\">aminoglycoside</span>، <span class=\"tm\">fosfomycin</span>.</li></ul>\n<p><span class=\"tm\">المضاد الحيوي الأهم في جراحة العناية هو الـ source control</span>، يعني السيطرة على المصدر نفسه، مش المضاد لوحده.</p>\n<h4 class=\"sh\">الجرعات والأعراض الجانبية للمضادات الشائعة</h4>\n<div class=\"tw\"><table><thead><tr><th>المضاد (الاسم التجاري)</th><th>الجرعة والتحفظات</th></tr></thead><tbody><tr><td><span class=\"tm\">Penicillins</span><br>Ampicillin+sulbactam (Unasyn)</td><td>1.5 جم/4 ساعات — <span class=\"tm\">Renal adjust</span></td></tr><tr><td>Piperacillin+tazobactam (Tazocin)</td><td>4.5 جم/6 ساعات — <span class=\"tm\">Renal adjust</span></td></tr><tr><td><span class=\"tm\">Cephalosporin</span><br>Ceftriaxone (Rocephin)</td><td>2 جم/24 ساعة</td></tr><tr><td>Cefoprazone (Cephobid)</td><td>1-2 جم/8-12 ساعة</td></tr><tr><td>Cefipime (Maxipime)</td><td>1-2 جم/8-12 ساعة</td></tr><tr><td>Ceftaroline (Zonoforo)</td><td>600 مجم/12 ساعة</td></tr><tr><td>Ceftazidime-avibactam (Zavicefta)</td><td>2.5 جم/8 ساعات</td></tr><tr><td><span class=\"tm\">Cephalosporin side effect</span></td><td>الـ <span class=\"tm\">convulsions</span> مكتوبة كـ side effect لعيلة الـ <span class=\"tm\">cephalosporin</span> في الجدول.</td></tr><tr><td><span class=\"tm\">Carbapenems</span><br>Imipenem-cilastatin (Tienam)</td><td>500 مجم/6 ساعات — <span class=\"tm\">Renal / CNS</span></td></tr><tr><td>Meopenem (Meropenam)</td><td>1 جم/8 ساعات — <span class=\"tm\">Renal / CNS</span></td></tr><tr><td>Ertapenem (Invanz)</td><td>1 جم/24 ساعة — <span class=\"tm\">Renal / CNS</span></td></tr><tr><td><span class=\"tm\">Monobactam</span><br>Aztreonam</td><td>1-2 جم/24 ساعة</td></tr><tr><td><span class=\"tm\">Glycopeptides</span><br>Vancomycin</td><td>25-30 مجم/كجم ثم 15 مجم/كجم/12 ساعة — <span class=\"tm\">Nephrotoxic</span> / <span class=\"tm\">Red man</span> — <span class=\"tm\">Adjust maintenance dose</span></td></tr><tr><td>Teicoplanin (Targocid)</td><td>800 مجم/12 ساعة 5 جرعات، وبعدها 400 مجم/24 ساعة — <span class=\"tm\">Nephrotoxic</span> — <span class=\"tm\">Renal adjustment</span></td></tr><tr><td><span class=\"tm\">Colistin</span> (polymyxin)</td><td>9 مليون unit ثم 4.5 مليون/12 ساعة — <span class=\"tm\">Adjust maintenance dose</span></td></tr><tr><td><span class=\"tm\">Macrolides</span><br>Erythromycin</td><td>500 مجم/6 ساعات</td></tr><tr><td>Azithromycin (Zithromax)</td><td>500 مجم مرة واحدة ثم 250 مجم/24 ساعة</td></tr><tr><td><span class=\"tm\">Quinolones</span><br>Ciprofloxacin (Cipro)</td><td>400 مجم/8-12 ساعة — <span class=\"tm\">Pediatric</span> / <span class=\"tm\">Geriatric</span></td></tr><tr><td>Levofloxacin (Tavanic)</td><td>500 مجم/24 ساعة — <span class=\"tm\">Pediatric</span> / <span class=\"tm\">Geriatric</span></td></tr><tr><td>Moxifloxacin (Moxifloxacin)</td><td>400 مجم/24 ساعة — <span class=\"tm\">Pediatric</span> / <span class=\"tm\">Geriatric</span></td></tr><tr><td><span class=\"tm\">Linezolid</span> (Zyvox)</td><td>600 مجم/12 ساعة — <span class=\"tm\">Cover the line</span></td></tr><tr><td><span class=\"tm\">Clindamycin</span> (Dalacin)</td><td>600 مجم/8 ساعات — <span class=\"tm\">Pseudo-membrane colitis</span></td></tr><tr><td><span class=\"tm\">Fosfomycin</span> (Monuril)</td><td>3 جم/24 ساعة</td></tr><tr><td><span class=\"tm\">Metronidazole</span> (Flagyl)</td><td>7.5 مجم/كجم/8 ساعات، أو 500 مجم/8 ساعات — <span class=\"tm\">Child C patient</span></td></tr><tr><td><span class=\"tm\">Tigecycline</span> (Tygacil)</td><td>100 مجم مرة واحدة ثم 50 مجم/12 ساعة — <span class=\"tm\">↑ Liver enzymes</span> — <span class=\"tm\">Child A, B, C</span></td></tr><tr><td><span class=\"tm\">Aminoglycoside</span><br>Gentamicin</td><td>3-6 مجم/كجم/24 ساعة — <span class=\"tm\">Nephrotoxic</span> / <span class=\"tm\">ototoxic</span></td></tr><tr><td>Amikacin</td><td>1-1.5 مجم/24 ساعة — <span class=\"tm\">Nephrotoxic</span> / <span class=\"tm\">ototoxic</span></td></tr></tbody></table></div>\n<p>ملحوظة: الـ Amikacin في صفحة 97 مكتوب فيها <b class=\"num\">1-1.5 mg/24hr</b>، والوحدة غلطة مطبعية، والجرعة بالجرام <b class=\"num\">1-1.5 gm/24hr</b>.</p>\n<h4 class=\"sh\">عائلات مضادات الفطريات</h4>\n<p>العدوى الفطرية حالة خطيرة في العيان الحرج، والـ <span class=\"tm\">mortality</span> فيها <b class=\"num\">20-40%</b> في الـ <span class=\"tm\">candidiasis</span> وأكتر من <b class=\"num\">50%</b> في الـ <span class=\"tm\">aspergillosis</span>.</p>\n<ul><li><span class=\"tm\">Polyenes</span>: <span class=\"tm\">Amphotericin B</span> (<span class=\"tm\">Fungizone</span>). الـ <span class=\"tm\">action</span>: تكوين <span class=\"tm\">pores</span> في الـ <span class=\"tm\">cell membrane</span>، و <span class=\"tm\">fungicidal</span>. الـ <span class=\"tm\">pros</span>: <span class=\"tm\">very potent</span>، و <span class=\"tm\">rapid killing</span>، و <span class=\"tm\">post antifungal effect</span>. الـ <span class=\"tm\">cons</span>: <span class=\"tm\">highly nephrotoxic</span>. الاستخدام: خط أول في <span class=\"tm\">histoplasmosis</span> / <span class=\"tm\">blastomycosis</span> / <span class=\"tm\">mucormycosis</span>، وخط تاني لغيرهم زي <span class=\"tm\">aspergillosis</span> / <span class=\"tm\">coccidioidomycosis</span>.</li><li><span class=\"tm\">Azoles</span>: <span class=\"tm\">Fluconazole</span> / <span class=\"tm\">Voriconazole</span>. الـ <span class=\"tm\">action</span>: تثبيط تصنيع الـ <span class=\"tm\">ergosterol</span> ← <span class=\"tm\">growth arrest</span>، و <span class=\"tm\">fungistatic</span>. الـ <span class=\"tm\">pros</span>: <span class=\"tm\">oral form</span> متاح، و <span class=\"tm\">wide distribution</span> وده بيشمل الـ <span class=\"tm\">CNS</span> / <span class=\"tm\">high urine concentrations</span>. الـ <span class=\"tm\">cons</span>: <span class=\"tm\">Voriconazole</span> <span class=\"tm\">hepatotoxic</span> ومش مفيد في عدوى البول، و <span class=\"tm\">Fluconazole</span> محتاج <span class=\"tm\">renal adjustment</span>، والاتنين فيهم <span class=\"tm\">resistance</span> / <span class=\"tm\">drug interactions</span>. الاستخدام: <span class=\"tm\">Fluconazole</span> في الـ <span class=\"tm\">prophylaxis</span> وعلاج الـ <span class=\"tm\">oral and systemic candidiasis</span>؛ و <span class=\"tm\">Voriconazole</span> زي الـ <span class=\"tm\">fluconazole</span> + <span class=\"tm\">oesophageal candidiasis</span> + خط أول في الـ <span class=\"tm\">aspergillosis</span>.</li><li><span class=\"tm\">Echinocandins</span>: <span class=\"tm\">Caspofungin</span> (<span class=\"tm\">Cancidas</span>)، و <span class=\"tm\">Micafungin</span> (<span class=\"tm\">Mycamine</span>)، و <span class=\"tm\">Anidulafungin</span> (<span class=\"tm\">Ecalta</span>). الـ <span class=\"tm\">action</span>: تثبيط تصنيع الـ <span class=\"tm\">beta glucan</span> ← مثبط لتصنيع الـ <span class=\"tm\">cell wall</span>، و <span class=\"tm\">fungicidal</span>. الـ <span class=\"tm\">pros</span>: <span class=\"tm\">less side effects</span> / <span class=\"tm\">few drug interactions</span>. الـ <span class=\"tm\">cons</span>: <span class=\"tm\">no CNS penetration</span>، و <span class=\"tm\">no eye penetration</span>، و <span class=\"tm\">no reach to urine</span>، و <span class=\"tm\">expensive</span>. الاستخدام: خط أول في الـ <span class=\"tm\">invasive and abdominal candidiasis</span>، وللـ <span class=\"tm\">prophylaxis</span>.</li></ul>\n<p><span class=\"tm\">N.B.</span>: الـ <span class=\"tm\">Voriconazole</span> <span class=\"tm\">fungicidal</span> ضد الـ <span class=\"tm\">aspergillus</span>.</p>\n<h4 class=\"sh\">الـ spectrum لمضادات الفطريات</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>التغطية</th></tr></thead><tbody><tr><td><span class=\"tm\">Amphotericin B</span></td><td>++ في <span class=\"tm\">Candida albicans</span> / <span class=\"tm\">parapsilosis</span> / <span class=\"tm\">tropicalis</span>، و <span class=\"tm\">glabrata</span>، و <span class=\"tm\">krusei</span>، و <span class=\"tm\">Aspergillus fumigatus</span> / <span class=\"tm\">niger</span>، و <span class=\"tm\">Cryptococcus</span> / <span class=\"tm\">Blastomyces</span> / <span class=\"tm\">Coccidioides</span>، و <span class=\"tm\">Histoplasma capsulatum</span>، و <span class=\"tm\">Mucor</span>؛ + في <span class=\"tm\">Aspergillus flavus</span>؛ - في <span class=\"tm\">Candida lusitaniae</span> / <span class=\"tm\">Aspergillus terreus</span>.</td></tr><tr><td><span class=\"tm\">Fluconazole</span></td><td>++ في <span class=\"tm\">Candida albicans</span> / <span class=\"tm\">parapsilosis</span> / <span class=\"tm\">tropicalis</span>، و <span class=\"tm\">lusitaniae</span>، و <span class=\"tm\">Cryptococcus</span> / <span class=\"tm\">Blastomyces</span> / <span class=\"tm\">Coccidioides</span>؛ + في <span class=\"tm\">glabrata</span> / <span class=\"tm\">Histoplasma capsulatum</span>؛ - في <span class=\"tm\">krusei</span> / <span class=\"tm\">Aspergillus fumigatus</span> / <span class=\"tm\">niger</span> / <span class=\"tm\">flavus</span> / <span class=\"tm\">terreus</span> / <span class=\"tm\">Mucor</span>.</td></tr><tr><td><span class=\"tm\">Voriconazole</span></td><td>++ في كل الـ <span class=\"tm\">Candida</span> المذكورة (albicans، parapsilosis، tropicalis، glabrata، krusei، lusitaniae)، وفي كل الـ <span class=\"tm\">Aspergillus</span> (fumigatus، niger، flavus، terreus)، وفي <span class=\"tm\">Cryptococcus</span> / <span class=\"tm\">Blastomyces</span> / <span class=\"tm\">Coccidioides</span> / <span class=\"tm\">Histoplasma capsulatum</span>؛ - في <span class=\"tm\">Mucor</span>.</td></tr><tr><td><span class=\"tm\">Echinocandins</span></td><td>++ في <span class=\"tm\">Candida albicans</span> / <span class=\"tm\">parapsilosis</span> / <span class=\"tm\">tropicalis</span>، و <span class=\"tm\">krusei</span>، و <span class=\"tm\">lusitaniae</span>؛ + في <span class=\"tm\">glabrata</span> / <span class=\"tm\">Aspergillus fumigatus</span> / <span class=\"tm\">niger</span> / <span class=\"tm\">flavus</span> / <span class=\"tm\">terreus</span>؛ - في <span class=\"tm\">Cryptococcus</span> / <span class=\"tm\">Blastomyces</span> / <span class=\"tm\">Coccidioides</span>، و <span class=\"tm\">Histoplasma capsulatum</span>، و <span class=\"tm\">Mucor</span>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">الـ candidiasis في البطن</h4>\n<ul><li>الـ <span class=\"tm\">empiric antifungal therapy</span> بيتفكر فيها في العيان اللي عنده دليل سريري على <span class=\"tm\">intra-abdominal infection</span> مع <span class=\"tm\">risk factors for candidiasis</span>: <span class=\"tm\">recent abdominal surgery</span>، و <span class=\"tm\">anastomotic leakage</span>، و <span class=\"tm\">necrotizing pancreatitis</span>.</li><li>اختيار المضاد الفطري زي الـ <span class=\"tm\">candidemia</span> في غير الـ <span class=\"tm\">neutropenic</span>، ومدة العلاج بتتحدد بكفاية الـ <span class=\"tm\">source control</span>.</li></ul>\n<h4 class=\"sh\">الـ candidiasis في الجهاز التنفسي</h4>\n<ul><li>عزل الـ <span class=\"tm\">candida</span> من إفرازات الجهاز التنفسي معناه عادةً <span class=\"tm\">colonization</span>، ونادرًا ما يحتاج علاج.</li></ul>\n<h4 class=\"sh\">الـ candidiasis في المسالك البولية</h4>\n<p><span class=\"tm\">Asymptomatic</span>:</p>\n<ul><li>شيل العوامل المهيئة (<span class=\"tm\">catheter</span>).</li><li>و <span class=\"tm\">NO antifungal drugs</span> إلا في حالتين: العيانين الـ <span class=\"tm\">high-risk</span> (<span class=\"tm\">neutropenic</span> أو <span class=\"tm\">very low-birth-weight infants</span>)، ودول بيتعالجوا كأنهم <span class=\"tm\">candidemia</span>؛ والعيان اللي داخل إجراءات <span class=\"tm\">urological</span>، وده بياخد <span class=\"tm\">oral fluconazole</span> كام يوم قبل وبعد الجراحة.</li></ul>\n<p><span class=\"tm\">Symptomatic</span>:</p>\n<ul><li>شيل العوامل المهيئة (<span class=\"tm\">catheter</span>، <span class=\"tm\">obstruction</span>، <span class=\"tm\">nephrostomy</span>، <span class=\"tm\">stents</span>).</li><li>العلاج الفطري: لو الـ <span class=\"tm\">species</span> حساسة للـ <span class=\"tm\">fluconazole</span> ← <span class=\"tm\">oral fluconazole</span> لمدة <b class=\"num\">14 يومًا</b>؛ ولو <span class=\"tm\">fluconazole-resistant</span> ← <span class=\"tm\">oral Amphotericin B</span> أو <span class=\"tm\">flucytosine</span> لمدة <b class=\"num\">7-10 أيام</b>، مع أو بدون <span class=\"tm\">irrigation</span> بـ <span class=\"tm\">Amphotericin B</span> في حالة الـ <span class=\"tm\">cystitis</span>.</li></ul>\n<h4 class=\"sh\">الـ invasive candidiasis في غير الـ neutropenic: اختيار الدواء الأول</h4>\n<ul><li><span class=\"tm\">Echinocandin</span> هو الاختيار الأول، والـ <span class=\"tm\">fluconazole</span> بديل مناسب في العيان اللي مش في حالة حرجة واللي مش متوقع إنه عنده <span class=\"tm\">fluconazole-resistant candida species</span>.</li><li>اختبار الحساسية للـ <span class=\"tm\">azole</span> ضروري لكل العيانين، واختبار الحساسية للـ <span class=\"tm\">echinocandin</span> ضروري في عيان <span class=\"tm\">candida glabrata</span> / <span class=\"tm\">candida parapsilosis</span>.</li><li>فكر في الانتقال من الـ <span class=\"tm\">echinocandin</span> لـ <span class=\"tm\">fluconazole</span> بعد <b class=\"num\">5-7 أيام</b> من الاستقرار في عيان الـ <span class=\"tm\">isolate</span> عنده حساس للـ <span class=\"tm\">fluconazole</span>؛ أو لـ <span class=\"tm\">voriconazole</span> أو <span class=\"tm\">high-dose fluconazole</span> في <span class=\"tm\">candida glabrata</span> الحساسة لأي منهم.</li><li>استخدم <span class=\"tm\">Amphotericin B</span> لو الـ <span class=\"tm\">isolate</span> مقاوم لكل الأدوية التانية أو مفيش دواء تاني متاح، وانقل لـ <span class=\"tm\">fluconazole</span> بعد <b class=\"num\">5-7 أيام</b> لو الـ <span class=\"tm\">isolate</span> طلع حساس.</li></ul>\n<h4 class=\"sh\">خطوط الإدارة والمتابعة</h4>\n<ul><li>شيل الـ <span class=\"tm\">intravascular catheters</span> لو فيه شك إنها مصدر العدوى.</li><li><span class=\"tm\">Ophthalmologic examination</span> إجباري لكل العيانين خلال <span class=\"tm\">أسبوع</span> من التشخيص.</li><li><span class=\"tm\">Blood cultures</span> كل يومين لحد ما الـ <span class=\"tm\">candidemia</span> تتشفي.</li><li>مدة العلاج: <b class=\"num\">14 يومًا</b> بعد <span class=\"tm\">documented clearance</span> واختفاء أعراض الـ <span class=\"tm\">candidemia</span>.</li></ul>\n<h4 class=\"sh\">العلاج الفطري التجريبي في الـ suspected invasive candidiasis</h4>\n<ul><li>الـ <span class=\"tm\">empiric antifungal therapy</span> لازم تتفكر في العيان الحرج اللي عنده <span class=\"tm\">risk factors for invasive candidiasis</span> ومفيش سبب تاني معروف للحمى، وتبنى على التقييم السريري لعوامل الخطر والـ <span class=\"tm\">surrogate markers</span> و/أو بيانات الـ <span class=\"tm\">culture</span> من أماكن غير معقمة (<span class=\"tm\">nonsterile sites</span>).</li><li>وتبدأ <span class=\"tm\">as soon as possible</span> في العيان اللي عنده عوامل الخطر دي مع علامات <span class=\"tm\">septic shock</span>.</li><li>وفكر في <span class=\"tm\">وقف</span> العلاج الفطري في العيان اللي مفيش استجابة سريرية للعلاج التجريبي بعد <b class=\"num\">4-5 أيام</b> ومفيش دليل لاحق على <span class=\"tm\">invasive candidiasis</span> بعد بدء العلاج، أو كان عنده <span class=\"tm\">negative non-culture-based diagnostic assay</span>.</li></ul>\n<h4 class=\"sh\">الوقاية (Prophylaxis)</h4>\n<ul><li><span class=\"tm\">Fluconazole</span> أو <span class=\"tm\">echinocandin</span> ممكن يُستخدموا للوقاية في العيان اللي عنده خطر عالي لـ <span class=\"tm\">invasive candidiasis</span>.</li><li><span class=\"tm\">Daily bathing</span> لعيان الـ <span class=\"tm\">ICU</span> بـ <span class=\"tm\">chlorhexidine</span> ممكن يتفكر فيه لتقليل خطر عدوى الدم، وده بيشمل الـ <span class=\"tm\">candidemia</span>.</li></ul>\n<h4 class=\"sh\">جرعات مضادات الفطريات والـ adjustments</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>الجرعة والـ adjustments</th></tr></thead><tbody><tr><td><span class=\"tm\">Fluconazole</span> (Diflucan)</td><td>Loading 800 مجم — Maintenance 400 مجم/12 ساعة — <span class=\"tm\">Renal adjust</span>: Yes — <span class=\"tm\">Hepatic adjust</span>: No</td></tr><tr><td><span class=\"tm\">Amphotericin B</span> (Fungizone)</td><td>Maintenance 3-5 مجم/كجم/24 ساعة — <span class=\"tm\">Renal adjust</span>: Yes — <span class=\"tm\">Hepatic adjust</span>: No</td></tr><tr><td><span class=\"tm\">Voriconazole</span> (Vfend)</td><td>Loading 6 مجم/كجم/12 ساعة مرتين — Maintenance 4 مجم/كجم/12 ساعة — <span class=\"tm\">Renal adjust</span>: Yes — <span class=\"tm\">Hepatic adjust</span>: Yes</td></tr><tr><td><span class=\"tm\">Caspofungin</span> (Cancidas)</td><td>Loading 70 مجم على ساعة — Maintenance 50 مجم/24 ساعة — <span class=\"tm\">Renal adjust</span>: No — <span class=\"tm\">Hepatic adjust</span>: Yes</td></tr><tr><td><span class=\"tm\">Micafungin</span> (Mycamine)</td><td>Maintenance 100 مجم/24 ساعة infusion — <span class=\"tm\">Renal adjust</span>: No — <span class=\"tm\">Hepatic adjust</span>: No</td></tr><tr><td><span class=\"tm\">Anidulafungin</span> (Ecalta)</td><td>Loading 200 مجم IV infusion — Maintenance 100 مجم/24 ساعة — <span class=\"tm\">Renal adjust</span>: No — <span class=\"tm\">Hepatic adjust</span>: No</td></tr></tbody></table></div>",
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
                "why": "الفصل بيقول الـ Hospital-Acquired / Ventilator-Associated Pneumonia تغطيتها anti-pseudomonal β-lactam زي piperacillin-tazobactam أو carbapenem، مع تغطية MRSA بـ vancomycin أو teicoplanin أو linezolid.",
                "others": [
                    "A — ده اختيار الـ community-acquired pneumonia الشديد، مش الـ hospital-acquired.",
                    "C — الـ vancomycin لوحده مش بيغطي الـ gram-negative.",
                    "D — الـ quinolone لوحده مش الاختيار في الحالة دي."
                ]
            },
            {
                "q": "في عدوى بكتيريا resistant للـ carbapenems، إيه اللي الفصل بيعتبره المضاد الحيوي الأهم في جراحة العناية؟",
                "opts": [
                    "A. polymyxin.",
                    "B. الـ source control.",
                    "C. tigecycline.",
                    "D. fosfomycin."
                ],
                "ans": "B",
                "why": "بعد جدول الـ carbapenem resistant gram-negative bacilli الفصل بيقول بالحرف إن المضاد الحيوي الأهم في surgical ICU هو الـ source control.",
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
                "why": "الفصل بيقول الـ echinocandin هو الاختيار الأول، والـ fluconazole بديل في العيان اللي مش حرج ومش متوقع عنده species مقاومة؛ والانتقال من الـ echinocandin لـ fluconazole بعد 5-7 أيام من الاستقرار لو الـ isolate حساس، أو لـ voriconazole أو high-dose fluconazole في candida glabrata.",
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
                "why": "في الـ asymptomatic urinary tract candidiasis الفصل بيقول شيل العوامل المهيئة زي الـ catheter، ومفيش antifungal drugs إلا في العيانين high-risk (neutropenic أو very low-birth-weight infants) اللي بيتعالجوا كأنهم candidemia، أو العيان اللي داخل إجراءات urological فياخد oral fluconazole كام يوم قبل وبعد الجراحة.",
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">الوقاية من قرحة الـ stress</h4>\n<p>دواعي الوقاية:</p>\n<ul><li><span class=\"tm\">عيان very high risk</span>: <span class=\"tm\">liver cell failure</span>، أو <span class=\"tm\">mechanical ventilation</span> من غير <span class=\"tm\">enteral feeding</span>.</li><li><span class=\"tm\">عيان high risk</span>: <span class=\"tm\">coagulopathy</span> (معرّفة بـ <b class=\"num\">INR > 1.5</b> أو <b class=\"num\">platelets < 50,000</b>) + أي من: <span class=\"tm\">mechanical ventilation with enteral feeding</span>، أو <span class=\"tm\">shock</span>، أو <span class=\"tm\">sepsis</span>، أو <span class=\"tm\">AKI</span>.</li></ul>\n<p>طرق الوقاية:</p>\n<ul><li><span class=\"tm\">Proton pump inhibitors</span> و<b class=\"num\">H2 blockers</b>، والاتنين ينفعوا، والـ <span class=\"tm\">PPI</span> أكتر فاعلية.</li><li><span class=\"tm\">Early enteral nutrition</span> كافية لوحدها لمنع قرحة الـ stress في العيان اللي عنده خطر <span class=\"tm\">low or moderate</span> لنزيف الجزء العلوي من الجهاز الهضمي.</li></ul>\n<p>من الأخطاء الشائعة في العناية والممارسة الطبية الإفراط في إعطاء الوقاية من قرحة الـ stress لأي عيان في المستشفى أو بعد الجراحة من غير داعي حقيقي. والممارسة دي ليها عواقب:</p>\n<ul><li><span class=\"tm\">بتزود حدوث العدوى</span> (وخصوصًا الـ <span class=\"tm\">pneumonia</span>)، والعدوى أكتر شيوعًا وأخطر من نزيف الجزء العلوي من الجهاز الهضمي.</li><li><span class=\"tm\">Dysbiosis</span> ونتايجها الوحشة.</li><li>زيادة الـ <span class=\"tm\">costs</span> / <span class=\"tm\">drug interactions</span>.</li></ul>\n<h4 class=\"sh\">الوقاية من الـ DVT: مين يحتاجها؟</h4>\n<ul><li>العيان في المستشفى بياخد <span class=\"tm\">pharmacological DVT prophylaxis</span> لو الـ <b class=\"num\">Padua score ≥ 4</b>.</li></ul>\n<p>والـ <span class=\"tm\">Padua score</span> بيتحسب من البنود دي:</p>\n<div class=\"tw\"><table><thead><tr><th>النقط</th><th>البند</th></tr></thead><tbody><tr><td><b class=\"num\">3 points</b></td><td>أي من: <b class=\"num\">immobility for 3 days</b>، <span class=\"tm\">active cancer</span>، <span class=\"tm\">previous VTE</span>، <span class=\"tm\">known thrombophilic condition</span>.</td></tr><tr><td><b class=\"num\">2 points</b></td><td><span class=\"tm\">Recent trauma or surgery</span> (خلال شهر أو أقل).</td></tr><tr><td><b class=\"num\">1 point</b></td><td>أي من: <b class=\"num\">age ≥ 70</b>، <span class=\"tm\">obesity</span>، <span class=\"tm\">heart failure</span>، <span class=\"tm\">respiratory failure</span>، <span class=\"tm\">MI</span>، <span class=\"tm\">stroke</span>، <span class=\"tm\">acute infection</span>، <span class=\"tm\">hormonal treatment</span>.</td></tr></tbody></table></div>\n<p><span class=\"tm\">N.B.</span>: أغلب العيانين الحرجين، وخصوصًا في وحدات الجراحة، عندهم <b class=\"num\">immobility for 3 days</b> (3 نقط) و <span class=\"tm\">recent trauma or surgery</span> (نقطتين) وأي من بنود النقطة الواحدة، فبيجمعوا الـ 4 نقط بسهولة.</p>\n<h4 class=\"sh\">الوقاية الدوائية: إمتى تكون ممنوعة، وإمتى نستخدم الوسيلة الميكانيكية</h4>\n<p>ممنوعة في:</p>\n<ul><li><span class=\"tm\">Active bleeding</span>.</li><li>أول فترة بعد الجراحة مع خطر نزيف عالي (<span class=\"tm\">early postoperative period with high risk of bleeding</span>).</li><li><span class=\"tm\">Recent intracranial bleeding</span>.</li><li><span class=\"tm\">Coagulopathy</span> (<b class=\"num\">INR > 1.5</b> و<b class=\"num\">platelets < 50,000</b>).</li></ul>\n<p>الـ <span class=\"tm\">mechanical prophylaxis</span> (<span class=\"tm\">intermittent pneumatic compression</span>):</p>\n<ul><li>بتستخدم لما تكون الوقاية الدوائية ممنوعة.</li><li>مفيش فايدة موثقة من إضافة الوقاية الميكانيكية للعيان اللي بياخد الوقاية الدوائية أصلًا.</li></ul>\n<h4 class=\"sh\">أدوية وجرعات الوقاية من الـ DVT</h4>\n<div class=\"tw\"><table><thead><tr><th>الحالة</th><th>الجرعة</th></tr></thead><tbody><tr><td><span class=\"tm\">Average weight patient</span></td><td><b class=\"num\">enoxaparin 40 مجم/24 ساعة</b></td></tr><tr><td><span class=\"tm\">Obese patient</span></td><td><b class=\"num\">enoxaparin 40 مجم/12 ساعة</b></td></tr><tr><td><span class=\"tm\">Renal impairment</span> أو <span class=\"tm\">high risk of bleeding</span></td><td><b class=\"num\">unfractionated heparin 5000 unit/8 ساعات</b></td></tr><tr><td><span class=\"tm\">Heparin-induced thrombocytopenia</span></td><td><b class=\"num\">fondaparinux 2.5 مجم/24 ساعة</b></td></tr><tr><td><span class=\"tm\">Direct oral anticoagulants</span></td><td>تنفع للوقاية في العيان اللي <span class=\"tm\">مش حرج</span> (زي بعد تركيب مفصل): <b class=\"num\">Apixaban 2.5 مجم/12 ساعة</b> أو <b class=\"num\">Rivaroxaban 10 مجم/24 ساعة</b>. و <span class=\"tm\">avoid rivaroxaban</span> في الـ <span class=\"tm\">renal impairment</span>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">الـ therapeutic anticoagulation</h4>\n<p>دواعي مضادات التخثر العلاجية:</p>\n<ul><li><span class=\"tm\">Deep venous thrombosis</span>.</li><li><span class=\"tm\">Venous thromboembolism</span>.</li><li><span class=\"tm\">Atrial fibrillation</span> مع خطر عالي لجلطة مخية.</li><li><span class=\"tm\">Acute coronary syndromes</span>.</li><li><span class=\"tm\">Mechanical cardiac valves</span>.</li><li><span class=\"tm\">ECMO</span>.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>الجرعة</th></tr></thead><tbody><tr><td><span class=\"tm\">Enoxaparin</span></td><td>الوقاية من الجلطة في الـ <span class=\"tm\">atrial fibrillation</span>: <b class=\"num\">1 مجم/12 ساعة</b>.</td></tr><tr><td><span class=\"tm\">Fondaparinux</span></td><td><b class=\"num\">7.5 مجم/24 ساعة</b>، ولو <b class=\"num\">body weight > 100 kg</b> تبقى <b class=\"num\">10 مجم/24 ساعة</b>.</td></tr><tr><td><span class=\"tm\">Heparin</span></td><td><b class=\"num\">60-80 unit/kg</b> ثم <b class=\"num\">12-18 unit/kg/h</b>، والهدف <span class=\"tm\">PTT</span> من 1.5 لـ 2 مثل الـ <span class=\"tm\">control</span>.</td></tr><tr><td><span class=\"tm\">Warfarin</span></td><td><b class=\"num\">2-5 مجم/24 ساعة</b> ثم تعديل، والهدف <b class=\"num\">INR 2-3</b> (و<b class=\"num\">2.5-3.5</b> في الـ <span class=\"tm\">prosthetic valves</span>).</td></tr><tr><td><span class=\"tm\">Apixaban</span></td><td>للوقاية في الـ <span class=\"tm\">AF</span>: <b class=\"num\">5 مجم/12 ساعة</b>، أو <b class=\"num\">2.5 مجم/12 ساعة</b> لو <b class=\"num\">age > 80</b> أو <b class=\"num\">weight < 60 kg</b> أو <b class=\"num\">creatinine > 1.5 mg/dL</b>. ولعلاج الـ <span class=\"tm\">DVT وpulmonary embolism</span>: <b class=\"num\">10 مجم/12 ساعة</b> لمدة <b class=\"num\">7 أيام</b> وبعدها <b class=\"num\">5 مجم/12 ساعة</b>.</td></tr><tr><td><span class=\"tm\">Rivaroxaban</span></td><td>للوقاية في الـ <span class=\"tm\">AF</span>: <b class=\"num\">20 مجم/24 ساعة</b>، أو <b class=\"num\">15 مجم/24 ساعة</b> في الـ <span class=\"tm\">renal impairment</span>. ولعلاج الـ <span class=\"tm\">DVT وpulmonary embolism</span>: <b class=\"num\">15 مجم/12 ساعة</b> لمدة <b class=\"num\">7 أيام</b> وبعدها <b class=\"num\">20 مجم/24 ساعة</b>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">الـ Sedation في العيان الحرج: الأهداف وأدوات التقييم</h4>\n<ul><li>أهداف الـ <span class=\"tm\">sedation</span>: تخفيف <span class=\"tm\">pain and anxiety</span>، وتحسين <span class=\"tm\">patient-ventilator synchrony</span>، والسماح بالإجراءات التداخلية، ومنع إيذاء النفس ونزع الأجهزة.</li><li>أدوات التقييم: <span class=\"tm\">Richmond Agitation Sedation scale (RASS)</span>، و <span class=\"tm\">CAM-ICU</span> لتحري الـ <span class=\"tm\">delirium</span>.</li></ul>\n<h4 class=\"sh\">القواعد الذهبية في الـ sedation</h4>\n<ul><li><span class=\"tm\">Analgesia first then hypnosis</span>: التسكين الفعّال ممكن يلغي الحاجة للـ <span class=\"tm\">sedation</span> أو يقللها.</li><li>استهدف <span class=\"tm\">lightest effective sedation</span>، يعني <b class=\"num\">RASS −1 لـ 0</b>. أنت عايز عيان هادي ومتفاعل، مش بيتخانق مع الـ <span class=\"tm\">ventilator</span>، وبيستجيب للأوامر اللفظية (<b class=\"num\">RASS 0</b>) أو للمنبه غير المؤلم (<b class=\"num\">RASS −1</b>).</li><li><span class=\"tm\">Stop sedation daily</span> وأعد التقييم، لأن احتياج الـ <span class=\"tm\">sedation</span> بيقل مع الوقت.</li><li>حاول <span class=\"tm\">de-escalate</span> أدوية الـ <span class=\"tm\">sedation</span> في أقرب وقت.</li><li><span class=\"tm\">Avoid benzodiazepines</span>، وخصوصًا بالـ <span class=\"tm\">infusion</span>، لأن كام ساعة من <span class=\"tm\">benzodiazepine infusion</span> ممكن تحتاج أيام عشان الوعي يرجع.</li></ul>\n<h4 class=\"sh\">أدوية وبروتوكولات الـ sedation</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>المميزات والجرعة</th></tr></thead><tbody><tr><td><span class=\"tm\">Dexmedetomidine</span></td><td>الدواء الأكثر توصية، لما يكون متاح، في العيان اللي مش معرض لخطر <span class=\"tm\">hypotension</span> / <span class=\"tm\">bradycardia</span>. فعّال جدًا في منع وعلاج الـ <span class=\"tm\">delirium</span>، وبيسمح بـ <span class=\"tm\">cooperative sedation</span>، و <span class=\"tm\">minimal respiratory depression</span> فممكن يُستخدم أثناء الـ <span class=\"tm\">weaning</span>. الجرعة: <b class=\"num\">0.2 mcg/kg/h</b>، مع أو بدون <b class=\"num\">loading 0.5 mcg/kg</b> على 20 دقيقة.</td></tr><tr><td><span class=\"tm\">Fentanyl</span></td><td><span class=\"tm\">Rapid onset</span> / <span class=\"tm\">hemodynamic stability</span> أكتر من الـ <span class=\"tm\">dexmedetomidine</span>، لكن ممكن يتراكم مع الاستخدام المطوّل، مع <span class=\"tm\">habituation</span> / <span class=\"tm\">probable addiction</span>. الجرعة: <b class=\"num\">initial bolus 0.5-2 mcg/kg</b>، و<b class=\"num\">infusion 0.5-3 mcg/kg/h</b> مع التعديل حسب استجابة العيان.</td></tr><tr><td><span class=\"tm\">Propofol</span></td><td><span class=\"tm\">Rapid onset and offset</span>، وأهم عيوبه الـ <span class=\"tm\">hypotension</span> / <span class=\"tm\">hypertiglyceridemia</span>. الجرعة: <b class=\"num\">300-900 mcg/kg/h</b>.</td></tr><tr><td><span class=\"tm\">Ketamine</span></td><td>الاختيار في العيان الـ <span class=\"tm\">hemodynamically unstable</span>، ولازم يتجمع مع أدوية <span class=\"tm\">sedation</span> تانية ومش لوحده. الجرعة: <b class=\"num\">1-3 mg/kg/h</b>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">الـ neuromuscular blockers في العيان الحرج</h4>\n<p>دواعي استخدامها:</p>\n<ul><li><span class=\"tm\">Severe ARDS</span> (وأحيانًا الـ <span class=\"tm\">moderate</span>) لما يكون الـ <span class=\"tm\">patient-ventilator asynchrony</span> مساهم بشكل واضح في الـ <span class=\"tm\">hypoxemia</span> بعد فشل الـ <span class=\"tm\">deep sedation</span>.</li><li><span class=\"tm\">Refractory status epilepticus</span>.</li><li>أحيانًا في ارتفاع الـ <span class=\"tm\">intracranial tension</span>.</li></ul>\n<p>والبروتوكول المقترح في الـ ARDS:</p>\n<ul><li>ابدأ بـ <span class=\"tm\">light sedation</span>، ولو فشل عمّق الـ <span class=\"tm\">sedation</span>، ولو فشل استخدم <span class=\"tm\">intermittent neuromuscular blockers</span>، ولو فشل استخدم <span class=\"tm\">continuous neuromuscular blockers</span>، وحاول تعمل <span class=\"tm\">de-escalate</span> على فترات منتظمة، وخلي مدة الـ <span class=\"tm\">NM blockers</span> <b class=\"num\">48 ساعة</b> كحد أقصى.</li><li>الدواء الموصى به هو <span class=\"tm\">cisatracurium</span>: <b class=\"num\">bolus 0.2 mg/kg</b> ثم <b class=\"num\">infusion 1-3 mcg/kg/min</b>.</li></ul>",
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
                "why": "الفصل بيقول العيان high risk هو اللي عنده coagulopathy (INR > 1.5 أو platelets < 50,000) + أي من: mechanical ventilation with enteral feeding، أو shock، أو sepsis، أو AKI. والعيان ده عنده التلاتة: التهوية مع التغذية المعوية، والـ coagulopathy، والـ sepsis.",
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
                "why": "الفصل بيقول العيان الـ obese بياخد enoxaparin 40 مجم/12 ساعة، والعيان متوسط الوزن 40 مجم/24 ساعة.",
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
                "why": "الفصل بيقول استهدف lightest effective sedation، يعني RASS −1 لـ 0: عيان هادي ومتفاعل، بيستجيب للأوامر اللفظية (RASS 0) أو للمنبه غير المؤلم (RASS −1)، ومش بيتخانق مع الـ ventilator.",
                "others": [
                    "A — ده تخدير عميق مش هدف.",
                    "C — RASS +2 ده عيان متحفز مش هادي.",
                    "D — الفصل بيقول avoid benzodiazepines وخصوصًا بالـ infusion."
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
                "why": "الفصل بيقول الدواء الموصى به هو cisatracurium: bolus 0.2 mg/kg ثم infusion 1-3 mcg/kg/min، مع محاولة de-escalate على فترات منتظمة وحد أقصى 48 ساعة للـ NM blockers.",
                "others": [
                    "B — المعدل والهدف مختلفين عن الفصل.",
                    "C — الـ vecuronium مش مذكور، والمدة المطوّلة مخالفة لحد الـ 48 ساعة.",
                    "D — الفصل بيحدد دواعيها في الـ severe ARDS."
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
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">إيه هي الـ intensive care؟</h4>\n<ul><li>الـ <span class=\"tm\">intensive care</span> هي وحدة داخل المستشفى مصممة لتقديم رعاية متقدمة للمرضى اللي بيعانوا من حالات خطيرة للغاية، والمرضى دول محتاجين مراقبة دقيقة ومستدامة للأجهزة الحيوية، زي <span class=\"tm\">heart</span> / <span class=\"tm\">lungs</span> / <span class=\"tm\">brain</span>.</li><li>والـ <span class=\"tm\">critical care</span> هي المكان اللي بيتلقى فيه المرضى اللي بيعانوا من حالات صحية حرجة، وحالتهم خطيرة ومهددة للحياة، وبالتالي محتاجين دعم لأجهزة الجسم الأساسية.</li></ul>\n<h4 class=\"sh\">إزاي نشأت وحدات العناية المركزة</h4>\n<p>مجالات ممارسة الـ <span class=\"tm\">critical care</span> بدأت تتطور في أواخر statins late <b class=\"num\">1960s</b>، استجابة لحاجتين:</p>\n<ul><li>تطورات في <span class=\"tm\">medical science and technology</span>، يعني العلم والتكنولوجيا الطبية.</li><li>تغيّرات مرتبطة في <span class=\"tm\">community values and attitudes</span>، يعني قيم واتجاهات المجتمع.</li></ul>\n<h4 class=\"sh\">أنواع وحدات العناية المركزة</h4>\n<p>الرعاية المركزة مش نوع واحد، فيه وحدات متعددة، وكل واحدة بتتناسب مع احتياجات المرضى المختلفة:</p>\n<ul><li><span class=\"tm\">General ICU</span>: وحدة العناية العامة، وبيتم فيها استقبال المرضى اللي بيعانوا من حالات حرجة متنوعة، زي الـ <span class=\"tm\">poisoning</span> أو الإصابات الشديدة الناتجة عن الحوادث.</li><li><span class=\"tm\">Cardiac ICU</span>: وحدة العناية القلبية، ومخصصة للمرضى اللي بيعانوا من أمراض القلب الحرجة، زي الـ <span class=\"tm\">heart attacks</span> أو جراحات القلب.</li><li><span class=\"tm\">Surgical ICU</span>: وحدة العناية الجراحية، وبيتم فيها متابعة المرضى بعد العمليات الجراحية الكبرى عشان استقرار حالتهم الصحية بعد الجراحة.</li><li><span class=\"tm\">Neuro ICU</span>: وحدة العناية العصبية، وبتختص برعاية المرضى اللي بيعانوا من إصابات في الدماغ أو الجهاز العصبي، زي الـ <span class=\"tm\">strokes</span> أو إصابات الرأس.</li><li><span class=\"tm\">Pediatric ICU</span>: وحدة العناية للأطفال، وبتقدم رعاية للأطفال اللي بيعانوا من حالات حرجة محتاجة رعاية متخصصة.</li></ul>\n<h4 class=\"sh\">مين المريض اللي محتاج عناية مركزة؟</h4>\n<ul><li>المريض اللي حالته بتتطلب مراقبة دقيقة ودعمًا للأجهزة الحيوية.</li><li>والـ <span class=\"tm\">critical illness</span> يعني مرضى بيعانوا من فشل في الأجهزة الحيوية، زي الـ <span class=\"tm\">respiratory failure</span>، أو <span class=\"tm\">heart failure</span>، أو <span class=\"tm\">kidney failure</span>، والمرضى دول محتاجين دعم متواصل وإجراءات مستمرة للحفاظ على حياتهم.</li></ul>\n<h4 class=\"sh\">حالات تانية بتدخل العناية المركزة</h4>\n<ul><li><span class=\"tm\">Severe Trauma</span>: الإصابات الشديدة، زي حوادث الطرق، أو الإصابات الناتجة عن النزيف الحاد، أو الإصابات النافذة، أو إصابات الرأس. والعيانين دول ممكن يحتاجوا أجهزة دعم الحياة زي <span class=\"tm\">artificial respiration</span>.</li><li><span class=\"tm\">Post-Surgical Recovery</span>: التعافي بعد العمليات الجراحية الكبرى، زي جراحة القلب المفتوح أو زراعة الأعضاء، وبيحتاج مراقبة دقيقة بعد الجراحة لضمان استقرار حالة المريض.</li></ul>\n<h4 class=\"sh\">فريق العمل الطبي في وحدة العناية المركزة</h4>\n<p>الرعاية في وحدة العناية المركزة بتتطلب فريقًا متخصصًا من الأطباء والممرضين وغيرهم من المتخصصين:</p>\n<ul><li><span class=\"tm\">ICU Doctors</span>: أطباء مدربين بشكل خاص على التعامل مع الحالات الحرجة اللي بتتطلب تدخلًا فوريًا، وبيقوموا بمراقبة حالة المريض بشكل مستمر لضمان استقرار الوظائف الحيوية.</li><li><span class=\"tm\">ICU Nurses</span>: تمريض العناية المركزة، وهم في الخط الأمامي لرعاية المرضى، وبيقوموا بمراقبة الأجهزة الحيوية والتأكد من أن كل شيء بيعمل بشكل صحيح.</li><li><span class=\"tm\">Support Staff</span>: الفريق المساعد، وبيشمل <span class=\"tm\">respiratory therapists</span> / <span class=\"tm\">dietitians</span>، واللي بيقدموا الدعم في العناية بالتنفس وتغذية المريض.</li></ul>\n<h4 class=\"sh\">الأجهزة الأساسية في وحدة العناية المركزة</h4>\n<p>الوحدة مجهزة بأحدث التقنيات اللي بتساعد في الحفاظ على حياة المرضى:</p>\n<ul><li><span class=\"tm\">Ventilators</span>: أجهزة التنفس الصناعي، وبتُستخدم لمساعدة المرضى اللي مش قادرين يتنفسوا بشكل طبيعي، وبتتحكم في دخول الهواء وخروجه من الرئة.</li><li><span class=\"tm\">Monitors</span>: أجهزة المراقبة، وبتقوم بمراقبة الوظائف الحيوية زي ضربات القلب، وضغط الدم، ونسبة الأكسجين في الدم، وبتمكّن الفريق الطبي من معرفة حالة المريض في كل لحظة.</li><li><span class=\"tm\">Infusion Pumps</span>: مضخات السوائل، وبتقوم بإعطاء المريض الجرعات الدقيقة من الأدوية أو السوائل اللي بيتحاجها عبر الوريد.</li><li><span class=\"tm\">Suction machine</span>: جهاز شفط، وبيتستخدم لإزالة الإفرازات أو السوائل من مجرى التنفس لتجنب انسداده.</li><li><span class=\"tm\">Nebulizer</span>: جهاز البخار، وبيتستخدم عشان يوصل الدواء السائل للرئة عن طريق رذاذ لعلاج مشاكل الجهاز التنفسي.</li><li><span class=\"tm\">Arterial Blood Gases Device</span>: جهاز تحليل غازات الدم الشرياني، لتقييم مستويات الأكسجين وثاني أكسيد الكربون ووظائف الرئة وغيرها من الوظائف.</li></ul>\n<h4 class=\"sh\">العناية بالمريض في وحدة العناية المركزة</h4>\n<p>العناية بالمرضى في العناية المركزة مش مقتصرة على الأجهزة بس، بل بتشمل جوانب تانية:</p>\n<ul><li><span class=\"tm\">Physical Care</span>: العناية الجسدية، زي تحريك المريض بانتظام لتجنب تقرحات الفراش، <span class=\"tm\">bed sores</span>، وضمان حصوله على التغذية الكافية.</li><li><span class=\"tm\">Emotional and Family Support</span>: الدعم النفسي والعاطفي، ووجود العائلة حوالين المريض ممكن يكون ليه تأثير إيجابي على عملية التعافي.</li></ul>\n<h4 class=\"sh\">أولويات الدخول لوحدة العناية المركزة</h4>\n<p>تحديد أولوية دخول المريض للعناية المركزة بيعتمد على الحالة الصحية وخطورة الموقف، وفيه بعض الحالات اللي بتعطى أولوية أعلى من غيرها:</p>\n<ul><li><b class=\"num\">1. Patients in Immediate Life-Threatening Situations</b>: مرضى محتاجين رعاية فورية لأن حياتهم مهددة، زي مريض بيعاني من فشل تنفسي حاد أو سكتة قلبية.</li><li><b class=\"num\">2. Patients with Severe Trauma</b>: المرضى اللي اتعرضوا لإصابات شديدة، زي حالات النزيف الحاد أو إصابات الرأس الخطيرة، ومحتاجين تدخلًا سريعًا لدعم الوظائف الحيوية.</li><li><b class=\"num\">3. Post-Operative Patients</b>: المرضى بعد العمليات الجراحية الكبرى، زي جراحة القلب المفتوح أو زراعة الأعضاء، وبيحتاجوا مراقبة مكثفة بعد الجراحة.</li><li><b class=\"num\">4. Patients with Multiple Organ Failure</b>: مرضى بيعانوا من فشل في أكتر من جهاز حيوي، وحالتهم محتاجة دعم مستمر.</li><li><b class=\"num\">5. Patients at Risk of Rapid Deterioration</b>: مرضى حالتهم ممكن تتدهور بسرعة، واللي مش لازم يكونوا في حالة حرجة جدًا في اللحظة الحالية، لكن احتمالية تدهورهم عالية لو ما تمش وضعهم تحت المراقبة الدقيقة.</li></ul>\n<h4 class=\"sh\">تصميم وحدة العناية المركزة</h4>\n<p>تصميم الـ ICU ممكن يختلف من <span class=\"tm\">open plan</span> لـ <span class=\"tm\">cubicles and single rooms</span>، وتصميمات كتير جديدة فيها خليط من الاتنين. والجدول بيعرض مميزات وعيوب الوحدات ذات الغرف الفردية:</p>\n<div class=\"tw\"><table><thead><tr><th>المميزات</th><th>العيوب</th></tr></thead><tbody><tr><td>تقليل مستويات الضوضاء (<span class=\"tm\">reduced noise levels</span>).</td><td>نسبة الممرض للمريض <b class=\"num\">1:1</b>، ومحتاجين موظفين إضافيين للتغطية وقت الوجبات.</td></tr><tr><td>عزل المرضى المعديين أو ناقصي المناعة.</td><td>الممرضين بيحسّوا بالعزلة لما يفضلوا فترات طويلة مع مرضى فاقدين الوعي.</td></tr><tr><td>منع رؤية المريض الآخر المصاب بشكل مزعج.</td><td></td></tr><tr><td>خصوصية للمرضى في المرحلة النهائية من المرض، ولأطفالهم وعائلاتهم.</td><td></td></tr></tbody></table></div>\n<h4 class=\"sh\">جدول الأولويات: مين الأنسب للدخول؟</h4>\n<div class=\"tw\"><table><thead><tr><th>الأولوية</th><th>الوصف والأمثلة</th></tr></thead><tbody><tr><td><b class=\"num\">Priority 1</b></td><td><span class=\"tm\">Critically ill & unstable</span>: خلل في جهاز واحد مع احتمال تعافي جيد، ومحتاج <span class=\"tm\">ventilator support</span> أو <span class=\"tm\">invasive monitoring</span> أو <span class=\"tm\">vasoactive drugs</span>. أمثلة: تثبيت وتهوية بعد الجراحة، فشل تنفسي حاد قابل للعلاج زي الربو، الإصابات الشديدة.</td></tr><tr><td><b class=\"num\">Priority 2</b></td><td><span class=\"tm\">Intensive monitoring needed</span>: مرض مزمن أو أمراض مصاحبة ممكن تتدهور بسرعة، لكن مش حرج لحظة الدخول. أمثلة: حالات القلب أو الرئة أو الكلى المزمنة مع نوبات حادة أو بعد جراحة كبرى، وضعف عضلي عصبي متزايد.</td></tr><tr><td><b class=\"num\">Priority 3</b></td><td><span class=\"tm\">Critically ill, limited recovery</span>: مرض متقدم بيحد من التعافي، والرعاية المركزة ممكن تخفف الأعراض مع قيود على التدخل. أمثلة: سرطان منتشر مع عدوى، مرض قلبي أو رئوي في مراحله النهائية مع مضاعفات حادة.</td></tr><tr><td><b class=\"num\">Priority 4</b></td><td><span class=\"tm\">Generally unsuitable for ICU</span>: حالات غالبًا غير قابلة للرجوع، والدخول بيبقى في حالات خاصة بقرار مدير الوحدة. أمثلة: موت دماغي، فشل أعضاء نهائي من غير خيار زراعة، سرطان متقدم مش مستجيب للعلاج.</td></tr></tbody></table></div>",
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
            "why": "الفصل بيعرّف الـ intensive care كوحدة داخل المستشفى مصممة لتقديم رعاية متقدمة للمرضى اللي بيعانوا من حالات خطيرة للغاية، ومحتاجين مراقبة دقيقة ومستدامة للأجهزة الحيوية زي heart وlungs وbrain.",
            "others": [
                "B — الجراحة ليها وحدة خاصة، الـ Surgical ICU، ومش ده تعريف العناية المركزة.",
                "C — الفحوصات مش وظيفة الوحدة.",
                "D — العناية المركزة للحالات الحرجة والمهددة للحياة، مش للمستقرة."
            ]
        },
        {
            "q": "مجالات الـ critical care بدأت تتطور في أواخر statins استجابة لإيه؟",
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
            "why": "الفصل بيعرّف الـ critical illness كمرضى بيعانوا من فشل في الأجهزة الحيوية، زي respiratory failure أو heart failure أو kidney failure، ومحتاجين دعم متواصل وإجراءات مستمرة للحفاظ على حياتهم.",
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
            "why": "الفصل بيقول إن الـ ventilators، أجهزة التنفس الصناعي، بتستخدم لمساعدة المرضى اللي مش قادرين يتنفسوا بشكل طبيعي، وبتتحكم في دخول الهواء وخروجه من الرئة.",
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
      "audio": {
       "src": "audio/med-ch2.mp3",
       "dur": "4:52",
       "title": "Introduction to the respiratory system",
       "desc": "الفصل كامل بالصوت"
      },
      "html": "<h4 class=\"sh\">إيه هو الجهاز التنفسي؟</h4>\n<p>الجهاز التنفسي بيتكون من مجموعة من الأعضاء، ووظيفته الرئيسية هي إدخال الأكسجين وإخراج ثاني أكسيد الكربون، وبجانب إنه بيوفر الحماية من الجزيئات الضارة والجراثيم، ويساعد على الـ <span class=\"tm\">smelling</span> والـ <span class=\"tm\">speaking</span>.</p>\n<h4 class=\"sh\">وظائف الجهاز التنفسي</h4>\n<ul><li>الوظيفة الأساسية هي الـ <span class=\"tm\">gas exchange</span>، يعني تبادل الغازات، حيث بيسحب الأكسجين الضروري من الهواء ويخرجه عبر عملية الـ <span class=\"tm\">exhalation</span>.</li><li>وبيساعد كمان في: <span class=\"tm\">Warming and moisturizing air</span> لضمان توافقه مع حرارة ورطوبة الجسم، و <span class=\"tm\">Protecting your airways</span> من الجزيئات اللي قد تكون مؤذية أو ضارة، و <span class=\"tm\">allowing you to talk</span>، و <span class=\"tm\">helping you smell</span> عن طريق نقل جزيئات الهواء العطرية للخلايا العصبية.</li></ul>\n<h4 class=\"sh\">أجزاء الجهاز التنفسي</h4>\n<p>الجهاز التنفسي بيتقسم لجزئين: <span class=\"tm\">Upper Respiratory Tract</span> / <span class=\"tm\">Lower Respiratory Tract</span>.</p>\n<ul><li><span class=\"tm\">Upper Respiratory Tract</span>: بيتكون من الأنف، والـ <span class=\"tm\">sinuses</span>، والفم، والـ <span class=\"tm\">pharynx</span>، والـ <span class=\"tm\">larynx</span>.</li><li><span class=\"tm\">Lower Respiratory Tract</span>: بيشمل الـ <span class=\"tm\">trachea</span>، والـ <span class=\"tm\">diaphragm</span>، والـ <span class=\"tm\">lungs</span>، والـ <span class=\"tm\">bronchi</span>، والـ <span class=\"tm\">bronchioles</span>، والـ <span class=\"tm\">alveoli</span> اللي بيتم فيها تبادل الأكسجين وثاني أكسيد الكربون.</li></ul>\n<h4 class=\"sh\">الجهاز التنفسي والدورة الدموية</h4>\n<p>الجهاز التنفسي بيجيب الأكسجين للخلايا، والجهاز الدوري هو اللي بيوزع الدم الغني بالأكسجين على الخلايا عبر الـ <span class=\"tm\">trachea</span> والـ <span class=\"tm\">bronchial tubes</span> اللي بتتفرع للـ <span class=\"tm\">alveoli</span>، وهناك بيتم تبادل الغازات مع الدم.</p>\n<h4 class=\"sh\">الشهيق والزفير</h4>\n<p>أثناء الـ <span class=\"tm\">inhalation</span>، عضلة الـ <span class=\"tm\">diaphragm</span> بتتقلص وبتتسطح، والقفص الصدري بيتحرك لأعلى ولبره، وبالتالي بيتكوّن ضغط سالب ويدخل الهواء للرئتين. وأثناء الـ <span class=\"tm\">exhalation</span> بيحدث العكس.</p>\n<h4 class=\"sh\">إزاي الجهاز التنفسي بينضف الهواء؟</h4>\n<ul><li><span class=\"tm\">nose hairs</span>: شعيرات الأنف بتحجز الجزيئات الكبيرة.</li><li><span class=\"tm\">tiny hairs called cilia</span>: الشعيرات الدقيقة اللي بتحرك المخاط والجزيئات لأعلى.</li><li><span class=\"tm\">mucus</span>: المخاط اللي بيلتقط الجزيئات والجراثيم.</li></ul>\n<h4 class=\"sh\">تشريح الرئة</h4>\n<ul><li>الرئة اليمنى فيها <span class=\"tm\">upper lobe</span> / <span class=\"tm\">middle lobe</span> / <span class=\"tm\">lower lobe</span>، وبينهم <span class=\"tm\">oblique fissure</span>.</li><li>الرئة الشمال فيها <span class=\"tm\">upper lobe</span> / <span class=\"tm\">lower lobe</span>، وفيها <span class=\"tm\">cardiac notch</span>.</li><li>ومن المناطق المهمة: <span class=\"tm\">apex</span> / <span class=\"tm\">hilum</span>، و <span class=\"tm\">trachea</span> اللي بتتفرع لـ <span class=\"tm\">bronchus</span> ثم <span class=\"tm\">bronchioles</span> وتنتهي عند <span class=\"tm\">base of lung</span>.</li></ul>\n<h4 class=\"sh\">إزاي بيتخلص من ثاني أكسيد الكربون</h4>\n<p>ثاني أكسيد الكربون بيتجمع من الخلايا وينتقل بالدم للرئتين، وهناك بيخرج مع الزفير، وده اللي بيحافظ على توازن الغازات في الدم.</p>\n<h4 class=\"sh\">أمراض الجهاز التنفسي وأعراضه وتقييمه وعلاجه</h4>\n<ul><li>أمثلة الأمراض: <span class=\"tm\">idiopathic pulmonary fibrosis</span>، حيث نسيج الرئة بيتليّف ومش بيشتغل صح، و <span class=\"tm\">sarcoidosis</span>، حيث بتتكوّن تجمعات من الخلايا الالتهابية اسمها <span class=\"tm\">granulomas</span> في الرئتين والعقد اللمفاوية.</li><li>الأعراض: <span class=\"tm\">shortness of breath</span>، و <span class=\"tm\">runny or stuffy nose</span>، و <span class=\"tm\">cyanosis</span> يعني ازرقاق الجلد أو الشفايف أو الأظافر.</li><li>التقييم: <span class=\"tm\">pulse oximetry</span> لقياس مستوى الأكسجين في الدم، و <span class=\"tm\">pulmonary function tests</span>، و <span class=\"tm\">chest X-rays</span>، و <span class=\"tm\">arterial blood gas</span>.</li><li>العلاج: <span class=\"tm\">inhaled corticosteroids or bronchodilators</span> وخصوصًا للربو، و <span class=\"tm\">antiviral, antibiotic, or antifungal medications</span>، و <span class=\"tm\">antihistamines</span>، و <span class=\"tm\">leukotriene modifiers</span>، و <span class=\"tm\">pulmonary rehabilitation</span>، و <span class=\"tm\">surgery or lung transplant</span> في الحالات الشديدة.</li></ul>",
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
          "why": "الفصل بيقول الوظيفة الأساسية هي الـ gas exchange، حيث بيسحب الأكسجين الضروري من الهواء ويخرجه عبر عملية الـ exhalation، وبجانب ده وظائف تانية زي التدفئة والترطيب والحماية والتحدث والشم.",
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
          "why": "الفصل بيقول الـ Upper Respiratory Tract بيتكون من الأنف والـ sinuses والفم والـ pharynx والـ larynx، أما الـ Lower Respiratory Tract فبيشمل الـ trachea والـ diaphragm والـ lungs والـ bronchi والـ bronchioles والـ alveoli.",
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
          "why": "الفصل بيقول أثناء الـ inhalation عضلة الـ diaphragm بتتقلص وبتتسطح، والقفص الصدري بيتحرك لأعلى ولبره، وبالتالي بيتكوّن ضغط سالب ويدخل الهواء للرئتين.",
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
          "why": "الفصل بيذكر تلات آليات لتنضيف الهواء: nose hairs اللي بتحجز الجزيئات الكبيرة، وtiny hairs called cilia اللي بتحرك المخاط والجزيئات لأعلى، وmucus اللي بيلتقط الجزيئات والجراثيم.",
          "others": [
            "A — دي وظيفة nose hairs.",
            "C — مش وظيفتها.",
            "D — التوسيع مش وظيفة الـ cilia."
          ]
        },
        {
          "q": "عيان عنده ازرقاق في الشفايف والأظافر، إيه المصطلح اللي الفصل بيستخدمه؟",
          "opts": [
            "A. cyanosis.",
            "B. sarcoidosis.",
            "C. fibrosis.",
            "D. granuloma."
          ],
          "ans": "A",
          "why": "الفصل بيحط blue skin, lips, or nails (cyanosis) ضمن أعراض مشاكل الجهاز التنفسي.",
          "others": [
            "B — دي مرض مناعي التهابي.",
            "C — دي تليف.",
            "D — دي تجمعات خلايا التهابية."
          ]
        },
        {
          "q": "أنهي مجموعة من أدوات التقييم بيذكرها الفصل لمشاكل الجهاز التنفسي؟",
          "opts": [
            "A. pulse oximetry وpulmonary function tests وchest X-rays وarterial blood gas.",
            "B. EEG و lumbar puncture.",
            "C. bone marrow biopsy.",
            "D. endoscopy و colonoscopy."
          ],
          "ans": "A",
          "why": "الفصل بيقول التقييم بيستخدم pulse oximetry لقياس مستوى الأكسجين في الدم، وpulmonary function tests، وchest X-rays، وarterial blood gas.",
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
          "q": "mechanism الشهيق؟",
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
          "q": "أعراض مشاكل الجهاز التنفسي في الفصل؟",
          "a": "shortness of breath، وrunny or stuffy nose، وcyanosis اللي هو ازرقاق الجلد أو الشفايف أو الأظافر."
        },
        {
          "q": "خيارات علاج مشاكل الجهاز التنفسي؟",
          "a": "inhaled corticosteroids or bronchodilators، وantiviral أو antibiotic أو antifungal medications، وantihistamines، وleukotriene modifiers، وpulmonary rehabilitation، وsurgery or lung transplant في الحالات الشديدة."
        }
      ]
    },
{
      "id": "ch3",
      "n": 3,
      "en": "Asthma",
      "ar": "الربو",
      "audio": {
         "src": "audio/med-ch3.mp3",
         "dur": "6:43",
         "title": "Asthma",
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">تعريف الربو</h4>\n<p>الربو، الـ <span class=\"tm\">asthma</span>، هو اضطراب التهابي مزمن في الشعب الهوائية بيتميز بتقييد تدفق الهواء العكسي، الـ <span class=\"tm\">reversible airflow limitation</span>، وبيتظاهر بنوبات متكررة من الأعراض زي السعال والأزيز وضيق التنفس وضيق الصدر، وغالبا اللي بتحدث نتيجة محفزات مختلفة، ونسبته كبيرة في الأطفال.</p>\n<h4 class=\"sh\">الأعراض</h4>\n<ul><li><span class=\"tm\">Wheezing</span>: صوت صفير أثناء التنفس، ويكون ملحوظا بشكل خاص عند الزفير.</li><li><span class=\"tm\">Coughing</span>، وخصوصا بالليل أو في الصبح بدري.</li><li><span class=\"tm\">Shortness of breath or rapid breathing</span>: ضيق في التنفس أو تنفس سريع.</li><li><span class=\"tm\">Chest tightness or discomfort</span>: ضيق في الصدر أو عدم الراحة.</li></ul>\n<p>والأعراض بتزيد بسبب مسببات الحساسية أو المهيجات أو النشاط البدني أو التهابات الجهاز التنفسي، وبتزيد بعد منتصف الليل وفي الصبح بدري، وفي الحالات الشديدة بيقل أو يغيب صوت التنفس، مع تعرق شديد، وعدم القدرة على التنفس، واستخدام العضلات المساعدة في التنفس في الحالات الشديدة، خصوصا عضلات البطن، الـ <span class=\"tm\">accessory respiratory muscles</span>.</p>\n<h4 class=\"sh\">أنواع الربو</h4>\n<ul><li><span class=\"tm\">Allergic asthma</span>: بيتحفز بمسببات الحساسية زي حبوب اللقاح أو وبر الحيوانات.</li><li><span class=\"tm\">Non-allergic asthma</span>: بيتحفز بعوامل زي التهابات الجهاز التنفسي أو ممارسة الرياضة أو الهواء البارد أو التوتر.</li><li><span class=\"tm\">Occupational asthma</span>: بيحدث بسبب التعرض لعوامل محفزة في مكان العمل.</li><li><span class=\"tm\">Exercise-induced bronchoconstriction</span>: الأعراض بتتحفز بالنشاط البدني.</li></ul>\n<h4 class=\"sh\">الأسباب والمحفزات</h4>\n<p>الأسباب الدقيقة للربو بتشمل عوامل وراثية وبيئية، والمحفزات الشائعة تشمل:</p>\n<ul><li><span class=\"tm\">Allergens</span>: عثة الغبار والقطط والكلاب وغيرها.</li><li><span class=\"tm\">Irritants</span>: زي الدخان والتلوث.</li><li>التهابات الجهاز التنفسي، والمجهود البدني، والهواء البارد، وبعض الأدوية.</li></ul>\n<h4 class=\"sh\">الـ pathophysiology</h4>\n<p>الربو بيتأثر بعوامل وراثية وبيئية مع بعض، والتفاعل بينهم بيتحدد بالـ <span class=\"tm\">epigenetics</span>، والعوامل الوراثية بتشمل دراسات <span class=\"tm\">pharmacogenetic</span> / <span class=\"tm\">GWAS</span> والجينات المرشحة، والعوامل البيئية بتشمل مسببات الحساسية والتدخين والتعرض للحيوانات في الطفولة والعوامل النفسية والتعرض لأنواع معينة من البكتيريا والالتهابات.</p>\n<p>mechanism تضييق الشعب الهوائية، الـ <span class=\"tm\">airway narrowing</span>، بيشمل:</p>\n<ul><li><span class=\"tm\">Edema</span> مع زيادة إفراز المخاط وإطلاق الوسائط الالتهابية.</li><li>زيادة كتلة العضلات الملساء، <span class=\"tm\">increased smooth muscle mass</span>، عن طريق تضخم الخلايا الـ <span class=\"tm\">cellular hypertrophy</span> وزيادة عددها <span class=\"tm\">hyperplasia</span>، مع عوامل زي <span class=\"tm\">TGF-β</span> / <span class=\"tm\">VEGF</span> / <span class=\"tm\">CTGF</span> / <span class=\"tm\">IL-8</span> / <span class=\"tm\">TNF-α</span>.</li><li>والـ <span class=\"tm\">airway remodeling</span> بيشمل تلف الخلايا الطلائية، وترسيب بروتينات المصفوفة خارج الخلية <span class=\"tm\">ECM proteins</span>، وسماكة الطبقة الطلائية، وزيادة حجم وعدد الأوعية الدموية، وفرط الاستجابة، الـ <span class=\"tm\">hyperresponsiveness</span>.</li></ul>\n<h4 class=\"sh\">الفحوصات التشخيصية</h4>\n<ul><li><span class=\"tm\">Spirometry</span>: بيقيس وظيفة الرئة لتقييم تقييد تدفق الهواء.</li><li><span class=\"tm\">Peak flow measurement</span>: بيقيس معدلات التدفق الزفيري.</li><li><span class=\"tm\">Skin allergy testing</span>: بيحدد مسببات الحساسية المحددة.</li><li><span class=\"tm\">Chest X-ray or CT scan</span>: بيساعد في استبعاد أمراض تنفسية أخرى.</li><li><span class=\"tm\">Pulse oximeter</span>.</li></ul>\n<h4 class=\"sh\">العلاج الدوائي</h4>\n<p>الـ <span class=\"tm\">medical management</span> بيشمل موسعات الشعب الهوائية، corticosteroids المستنشق، ومعدلات الـ <span class=\"tm\">leukotriene</span>، والأدوية المناعية، وخطة عمل للربو، وتجنب مسببات الحساسية، والتطعيمات ضد الإنفلونزا والالتهاب الرئوي. والـ <span class=\"tm\">SABA</span>، يعني <span class=\"tm\">short acting beta agonist</span>، زي الـ <span class=\"tm\">Ventolin</span>، بيستخدم لتوسيع الشعب بسرعة في النوبة.</p>\n<h4 class=\"sh\">تصنيف شدة الربو والخطة العلاجية</h4>\n<div class=\"tw\"><table><thead><tr><th>الدرجة</th><th>المعايير والخطوة</th></tr></thead><tbody><tr><td><span class=\"tm\">Intermittent</span></td><td>أعراض أقل من أو تساوي مرتين في الأسبوع، ونهض بالليل أقل من أو تساوي مرتين في الشهر، واستخدام SABA أقل من أو يساوي مرتين في الأسبوع، ومفيش تعارض مع النشاط الطبيعي، ووظيفة الرئة طبيعية (FEV1 أو PEF أكبر من 80% من المتوقع وFEV1/FVC طبيعية)، والخطوة المقترحة: <span class=\"tm\">Step 1</span>.</td></tr><tr><td><span class=\"tm\">Mild persistent</span></td><td>أعراض أكتر من مرتين في الأسبوع لكن مش يوميا، ونهض بالليل 3-4 مرات في الشهر، واستخدام SABA أكتر من مرتين في الأسبوع لكن مش يوميا، وتعارض بسيط مع النشاط، ووظيفة الرئة (FEV1 أو PEF أكبر من 80% من المتوقع وFEV1/FVC طبيعية)، والخطوة: <span class=\"tm\">Step 2</span>.</td></tr><tr><td><span class=\"tm\">Moderate persistent</span></td><td>أعراض يومية، ونهض بالليل أكتر من مرة في الأسبوع لكن مش كل ليلة، واستخدام SABA يومي، وتعارض بسيط مع النشاط، ووظيفة الرئة (FEV1 أو PEF من 60 لـ 80% من المتوقع وFEV1/FVC أقل من الطبيعي بـ 5%)، والخطوة: <span class=\"tm\">Step 3</span>.</td></tr><tr><td><span class=\"tm\">Severe persistent</span></td><td>أعراض طول اليوم، ونهض بالليل 7 مرات في الأسبوع، واستخدام SABA عدة مرات في اليوم، وتعارض شديد مع النشاط، ووظيفة الرئة (FEV1 أو PEF أقل من 60% من المتوقع وFEV1/FVC أقل من الطبيعي بـ 5%)، والخطوة: <span class=\"tm\">Step 4-6</span>.</td></tr></tbody></table></div>\n<p>والأدوية المستخدمة في الربو بتتقسم لمجموعات: <span class=\"tm\">bronchodilators</span> وبيشمل <span class=\"tm\">β2 agonists</span> (SABA وLABA) و <span class=\"tm\">muscarinic antagonists</span>، و <span class=\"tm\">methylxanthines</span>، و <span class=\"tm\">anti-inflammatory agents</span> وبيشمل <span class=\"tm\">corticosteroids</span> (ICS أو oral) و <span class=\"tm\">leukotriene modifiers</span> (مثبطات الـ lipoxygenase ومحصرات المستقبلات) و <span class=\"tm\">mast cell degranulation inhibitors</span> / <span class=\"tm\">antibodies</span>، وكذلك <span class=\"tm\">oxygen</span> للحالات اللي فيها نقص أكسجين.</p>\n<h4 class=\"sh\">جدول GINA 2020 للعلاج اليومي في الربو المستمر</h4><div class=\"tw\"><table><thead><tr><th>الخطوة</th><th>العلاج المفضل</th><th>بدائل</th></tr></thead><tbody><tr><td><span class=\"tm\">Step 1</span> (أعراض أقل من مرتين في الشهر)</td><td><span class=\"tm\">ICS-formoterol</span> بجرعة منخفضة حسب الحاجة</td><td>—</td></tr><tr><td><span class=\"tm\">Step 2</span> (أعراض مرتين في الشهر أو أكثر، لكن مش يوميا)</td><td><span class=\"tm\">ICS</span> بجرعة منخفضة يوميا، أو <span class=\"tm\">ICS-formoterol</span> بجرعة منخفضة حسب الحاجة</td><td><span class=\"tm\">LTRA</span> يوميا، أو <span class=\"tm\">ICS</span> بجرعة منخفضة وقت استخدام الـ <span class=\"tm\">SABA</span></td></tr><tr><td><span class=\"tm\">Step 3</span> (أعراض معظم الأيام، أو نهض بالليل مرة في الأسبوع أو أكثر)</td><td><span class=\"tm\">ICS-LABA</span> بجرعة منخفضة</td><td><span class=\"tm\">ICS</span> بجرعة متوسطة، أو <span class=\"tm\">ICS</span> بجرعة منخفضة مع <span class=\"tm\">LTRA</span></td></tr><tr><td><span class=\"tm\">Step 4</span> (أعراض معظم الأيام، أو نهض بالليل مرة في الأسبوع أو أكثر مع وظيفة رئة منخفضة)</td><td><span class=\"tm\">ICS-LABA</span> بجرعة متوسطة</td><td><span class=\"tm\">ICS</span> بجرعة عالية مع <span class=\"tm\">tiotropium</span> أو إضافة <span class=\"tm\">LTRA</span></td></tr><tr><td><span class=\"tm\">Step 5</span> (نفس معايير الخطوة الرابعة مع استمرار الأعراض)</td><td><span class=\"tm\">ICS-LABA</span> بجرعة عالية</td><td>إحالة لتحديد النمط الظاهري، <span class=\"tm\">phenotyping</span>، مع علاج إضافي زي <span class=\"tm\">tiotropium</span> أو <span class=\"tm\">anti-IgE</span> أو <span class=\"tm\">anti-IL5/5R</span> أو <span class=\"tm\">anti-IL4R</span></td></tr></tbody></table></div><p>والـ <span class=\"tm\">ICS</span> هو corticosteroids المستنشق، والـ <span class=\"tm\">SABA</span> هو ناهض بيتا تو قصير المفعول، والـ <span class=\"tm\">LABA</span> ناهض بيتا تو طويل المفعول، والـ <span class=\"tm\">LTRA</span> هو مضاد مستقبلات الـ <span class=\"tm\">leukotriene</span>. وفي كل الخطوات الـ reliever المفضل هو الـ <span class=\"tm\">ICS-formoterol</span> بجرعة منخفضة حسب الحاجة.</p>",
      "questions": [
        {
          "q": "إيه اللي بيميز الربو كتعريف؟",
          "opts": [
            "A. اضطراب التهابي مزمن في الشعب الهوائية مع reversible airflow limitation.",
            "B. تليف دائم غير قابل للرجوع في نسيج الرئة.",
            "C. التهاب رئوي حاد بميكروب واحد.",
            "D. انسداد رئوي ثابت مش بيتحسن أبدا."
          ],
          "ans": "A",
          "why": "الفصل بيعرّف الربو كاضطراب التهابي مزمن في الشعب الهوائية بيتميز بتقييد تدفق الهواء العكسي، reversible airflow limitation، وبيتظاهر بنوبات متكررة من السعال والأزيز وضيق التنفس وضيق الصدر.",
          "others": [
            "B — ده التليف الرئوي.",
            "C — ده التهاب رئوي عدوى.",
            "D — الربو عكسي بطبيعته."
          ]
        },
        {
          "q": "أنهي نوع ربو بيتحفز بالتهابات الجهاز التنفسي والرياضة والهواء البارد والتوتر؟",
          "opts": [
            "A. Allergic asthma.",
            "B. Non-allergic asthma.",
            "C. Occupational asthma.",
            "D. Exercise-induced bronchoconstriction بس."
          ],
          "ans": "B",
          "why": "الفصل بيقول الـ non-allergic asthma بيتحفز بعوامل زي التهابات الجهاز التنفسي أو ممارسة الرياضة أو الهواء البارد أو التوتر، أما الـ allergic فبمسببات الحساسية زي حبوب اللقاح ووبر الحيوانات.",
          "others": [
            "A — ده بيتحفز بمسببات الحساسية.",
            "C — ده مرتبط بمكان العمل.",
            "D — ده نوع خاص بالنشاط البدني فقط."
          ]
        },
        {
          "q": "إيه mechanism اللي بيزود كتلة العضلات الملساء في الربو؟",
          "opts": [
            "A. cellular hypertrophy وhyperplasia مع عوامل زي TGF-β وVEGF.",
            "B. نقص عدد الخلايا العضلية.",
            "C. تكوّن حصوات في الشعب.",
            "D. انسداد بالمخاط بس."
          ],
          "ans": "A",
          "why": "الفصل بيقول زيادة كتلة العضلات الملساء بتحصل عن طريق cellular hypertrophy وhyperplasia، مع عوامل زي TGF-β وVEGF وCTGF وIL-8 وTNF-α، وده جزء من الـ airway remodeling.",
          "others": [
            "B — العكس.",
            "C — مش مذكور.",
            "D — المخاط جزء من الـ edema لكن مش تفسير زيادة الكتلة العضلية."
          ]
        },
        {
          "q": "عيان عنده أعراض يومية، ونهض بالليل أكتر من مرة في الأسبوع، وFEV1 حوالي 70% من المتوقع. إيه التصنيف والخطوة؟",
          "opts": [
            "A. Intermittent، Step 1.",
            "B. Mild persistent، Step 2.",
            "C. Moderate persistent، Step 3.",
            "D. Severe persistent، Step 4-6."
          ],
          "ans": "C",
          "why": "الفصل بيصنف الـ moderate persistent بأعراض يومية، ونهض بالليل أكتر من مرة في الأسبوع لكن مش كل ليلة، واستخدام SABA يومي، وتعارض بسيط مع النشاط، وFEV1 أو PEF من 60 لـ 80% من المتوقع، والخطوة المقترحة Step 3.",
          "others": [
            "A — الأعراض اليومية مش intermittent.",
            "B — الـ mild مش يومي.",
            "D — الـ severe أعراضه طول اليوم وFEV1 أقل من 60%."
          ]
        },
        {
          "q": "إيه الفرق بين الـ SABA والـ LABA زي ما الفصل بيعرضهم؟",
          "opts": [
            "A. الاتنين من β2 agonists، والـ SABA قصير المفعول ويستخدم لتوسيع سريع في النوبة زي Ventolin، والـ LABA طويل المفعول.",
            "B. الـ SABA للالتهاب والـ LABA للعدوى.",
            "C. الـ LABA بيستخدم في النوبة الحادة بدل الـ SABA.",
            "D. الاتنين مضادات هيستامين."
          ],
          "ans": "A",
          "why": "الفصل بيحط β2 agonists في مجموعتين SABA وLABA تحت الـ bronchodilators، والـ SABA هو short acting beta agonist زي Ventolin وبيستخدم لتوسيع الشعب بسرعة في النوبة.",
          "others": [
            "B — مش ده الفرق.",
            "C — العكس في الاستخدام الحاد.",
            "D — دول موسعات شعب مش مضادات هيستامين."
          ]
        },
        {
          "q": "أنهي فحص من دول بيستخدم لتحديد مسببات الحساسية المحددة؟",
          "opts": [
            "A. Spirometry.",
            "B. Skin allergy testing.",
            "C. Pulse oximeter.",
            "D. Chest X-ray."
          ],
          "ans": "B",
          "why": "الفصل بيقول الـ skin allergy testing بيحدد مسببات الحساسية المحددة، أما الـ spirometry فبيقيس وظيفة الرئة، والـ peak flow بيقيس معدلات التدفق الزفيري، والـ chest X-ray أو CT بيساعدوا في استبعاد أمراض تنفسية أخرى.",
          "others": [
            "A — لوظيفة الرئة.",
            "C — لقياس الأكسجين.",
            "D — لاستبعاد أمراض أخرى."
          ]
        }
      ],
      "cards": [
        {
          "q": "تعريف الربو؟",
          "a": "اضطراب التهابي مزمن في الشعب الهوائية بيتميز بـ reversible airflow limitation، وبيتظاهر بنوبات متكررة من السعال والأزيز وضيق التنفس وضيق الصدر نتيجة محفزات مختلفة."
        },
        {
          "q": "أعراض الربو الأساسية؟",
          "a": "Wheezing ملحوظ عند الزفير، وcoughing خصوصا بالليل والصبح بدري، وshortness of breath or rapid breathing، وchest tightness or discomfort."
        },
        {
          "q": "علامات الحالة الشديدة في الربو؟",
          "a": "غياب أو نقص صوت التنفس، وتعرق شديد، وعدم القدرة على التنفس، واستخدام accessory respiratory muscles خصوصا عضلات البطن."
        },
        {
          "q": "أنواع الربو الأربعة؟",
          "a": "Allergic (حبوب اللقاح ووبر الحيوانات)، وNon-allergic (التهابات تنفسية ورياضة وهواء بارد وتوتر)، وOccupational (عوامل مكان العمل)، وExercise-induced bronchoconstriction."
        },
        {
          "q": "المحفزات الشائعة للربو؟",
          "a": "Allergens زي عثة الغبار والقطط والكلاب، وIrritants زي الدخان والتلوث، والتهابات الجهاز التنفسي والمجهود البدني والهواء البارد وبعض الأدوية."
        },
        {
          "q": "مكونات تضييق الشعب الهوائية في الربو؟",
          "a": "Edema مع زيادة إفراز المخاط وإطلاق الوسائط الالتهابية، وزيادة كتلة العضلات الملساء بالـ hypertrophy وhyperplasia مع TGF-β وVEGF وCTGF وIL-8 وTNF-α."
        },
        {
          "q": "الـ airway remodeling بيشمل إيه؟",
          "a": "تلف الخلايا الطلائية، وترسيب ECM proteins، وسماكة الطبقة الطلائية، وزيادة حجم وعدد الأوعية، وhyperresponsiveness."
        },
        {
          "q": "الفحوصات التشخيصية في الربو؟",
          "a": "Spirometry، وPeak flow measurement، وSkin allergy testing، وChest X-ray or CT scan، وPulse oximeter."
        },
        {
          "q": "تصنيف شدة الربو والخطوة المقابلة؟",
          "a": "Intermittent Step 1، وMild persistent Step 2، وModerate persistent Step 3، وSevere persistent Steps 4-6، وكل درجة ليها معاييرها في الأعراض والنهض الليلي واستخدام SABA ووظيفة الرئة."
        },
        {
          "q": "مجموعات أدوية الربو؟",
          "a": "Bronchodilators (β2 agonists زي SABA وLABA، وmuscarinic antagonists)، وmethylxanthines، وanti-inflammatory agents (corticosteroids ICS أو oral، وleukotriene modifiers، وmast cell degranulation inhibitors، وantibodies)، وoxygen."
        }
      ]
    },
{
      "id": "ch4",
      "n": 4,
      "en": "Emphysema",
      "ar": "الانتفاخ الرئوي",
      "audio": {
         "src": "audio/med-ch4.mp3",
         "dur": "5:03",
         "title": "Emphysema",
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">تعريف</h4>\n<p>الانتفاخ الرئوي، الـ <span class=\"tm\">emphysema</span>، هو نوع من مرض الانسداد الرئوي المزمن، الـ <span class=\"tm\">chronic obstructive pulmonary disease (COPD)</span>، وبيتميز بتمدد وتدمير دائم للقصيبات الطرفية، الـ <span class=\"tm\">terminal bronchioles</span>، يعني الحويصلات الهوائية، الـ <span class=\"tm\">alveoli</span>، في الرئتين.</p>\n<h4 class=\"sh\">الأعراض والعلامات</h4>\n<ul><li><span class=\"tm\">Shortness of breath</span>: ضيق في التنفس، خصوصا مع النشاط البدني.</li><li><span class=\"tm\">Tachypnea</span>: زيادة معدل التنفس، و <span class=\"tm\">hypoxia</span> أو <span class=\"tm\">cyanosis</span> في المراحل المتأخرة من المرض.</li><li><span class=\"tm\">Chronic cough</span>، و <span class=\"tm\">Fatigue</span>، و <span class=\"tm\">Wheezing</span>.</li><li><span class=\"tm\">Barrel chest</span> في المراحل المتأخرة، نتيجة استخدام مستمر للعضلات التنفسية أثناء الزفير المطول.</li><li><span class=\"tm\">Lack of purulent sputum</span>: مفيش بلغم صديدي.</li><li>ضيق في الصدر أو عدم الراحة، والتهابات تنفسية متكررة.</li><li>مضاعفات على المدى الطويل، زي <span class=\"tm\">cor pulmonale</span> الناتج عن ارتفاع ضغط الدم الرئوي، والفشل التنفسي.</li></ul>\n<h4 class=\"sh\">الأنواع</h4>\n<ul><li><span class=\"tm\">Centrilobular emphysema</span>: النوع الأكثر شيوعا وبيترتبط بشكل رئيسي بتدخين السجائر.</li><li><span class=\"tm\">Panlobular emphysema</span>: بيظهر غالبا عند الأفراد اللي بيعانوا من نقص <span class=\"tm\">alpha-1 antitrypsin</span>.</li></ul>\n<h4 class=\"sh\">الأسباب</h4>\n<ul><li>فقدان مرونة الحويصلات الهوائية، الـ <span class=\"tm\">loss of alveolar elasticity</span>، ونقص المساحة الكلية لتبادل الغازات داخل الرئتين.</li><li><span class=\"tm\">Cigarette smoking</span>: أهم عامل خطر لتطوير الانتفاخ الرئوي.</li><li><span class=\"tm\">Alpha-1 antitrypsin deficiency</span>: حالة وراثية بتقلل حماية الرئة.</li><li>التعرض المهني للملوثات، <span class=\"tm\">occupational exposure to pollutants</span>: تعرض مطول للغبار والأبخرة والمواد الكيميائية.</li></ul>\n<h4 class=\"sh\">المضاعفات</h4>\n<ul><li><span class=\"tm\">Respiratory complications</span>: التهاب الشعب الهوائية المزمن، والفشل التنفسي، واسترواح الصدر، الـ <span class=\"tm\">pneumothorax</span>.</li><li><span class=\"tm\">Cardiovascular complications</span>: ارتفاع ضغط الدم الرئوي، والـ <span class=\"tm\">cor pulmonale</span> يعني فشل القلب الأيمن.</li><li><span class=\"tm\">Musculoskeletal</span>: ضعف العضلات وهشاشة العظام.</li><li><span class=\"tm\">Nutritional</span>: فقدان الوزن وسوء التغذية.</li><li><span class=\"tm\">Psychological</span>: الاكتئاب والقلق والعزلة الاجتماعية.</li></ul>\n<h4 class=\"sh\">الفحوصات التشخيصية</h4>\n<ul><li><span class=\"tm\">Pulmonary function tests</span>: بتقيس وظيفة الرئة وتبادل الغازات.</li><li><span class=\"tm\">Chest X-ray</span> / <span class=\"tm\">CT scan</span>: بيساعدوا في رؤية علامات زي فرط التضخم، الـ <span class=\"tm\">hyperinflation</span>.</li><li><span class=\"tm\">ABG</span>: غازات الدم الشرياني.</li></ul>\n<h4 class=\"sh\">التدبير الطبي</h4>\n<p>الشفاء من انتفاخ الرئة ومرض الانسداد الرئوي المزمن مش ممكن، لكن العلاجات بتساعد في تخفيف الأعراض وإبطاء تطور المرض، والاختيار بيتم حسب شدة الأعراض:</p>\n<ul><li><span class=\"tm\">Bronchodilators</span>: موسعات الشعب الهوائية، بتساعد في تخفيف السعال وضيق التنفس ومشاكل التنفس عن طريق إرخاء العضلات الملساء.</li><li><span class=\"tm\">Inhaled corticosteroids</span>: بتقلل الالتهاب وقد تساعد في تخفيف ضيق التنفس.</li><li><span class=\"tm\">Antibiotics</span>: في وجود عدوى بكتيرية، زي التهاب الشعب الهوائية أو الالتهاب الرئوي الحاد، وتكون المضادات الحيوية علاجا ملائما.</li><li><span class=\"tm\">Pulmonary rehabilitation</span>: برنامج تأهيل رئوي بيعلمك تمارين تنفس وأساليب تساعد في تقليل انقطاع النفس وتحسن اللياقة.</li><li><span class=\"tm\">Nutritional therapy</span>: نصيحة غذائية مناسبة، وفي المراحل المتقدمة بعض الناس محتاجين يكسبوا وزن.</li><li><span class=\"tm\">Supplemental oxygen</span>: لو فيه نقص أكسجين، وبعض الناس بيستخدموا الأكسجين 24 ساعة يوميا، وعادة بيتم إدخاله بواسطة أنبوبة دقيقة تدخل في فتحتي الأنف.</li><li><span class=\"tm\">Surgery</span>: في الحالات المتقدمة، بيتم إزالة جزء صغير من نسيج الرئة المتضرر عشان النسيج المتبقي يشتغل بشكل أفضل، وفي حالات أخطر بتتم زراعة الرئة.</li></ul>",
      "questions": [
        {
          "q": "إيه تعريف انتفاخ الرئة؟",
          "opts": [
            "A. تمدد وتدمير دائم للقصيبات الطرفية والحويصلات الهوائية، وهو نوع من COPD.",
            "B. التهاب حاد في الشعب الهوائية بيتحسن بالمضاد الحيوي.",
            "C. تجمع سوائل في الحويصلات.",
            "D. تضيق عكسي في الشعب بيستجيب للـ SABA."
          ],
          "ans": "A",
          "why": "الفصل بيعرّف الـ emphysema كنوع من chronic obstructive pulmonary disease بيتميز بتمدد وتدمير دائم للـ terminal bronchioles، يعني الـ alveoli، في الرئتين.",
          "others": [
            "B — ده التهاب شعبي حاد.",
            "C — ده وذمة رئوية.",
            "D — ده وصف الربو."
          ]
        },
        {
          "q": "إيه أكتر سبب شيوعا للـ centrilobular emphysema؟",
          "opts": [
            "A. نقص alpha-1 antitrypsin.",
            "B. تدخين السجائر.",
            "C. التعرض للغبار في العمل.",
            "D. العدوى الفيروسية في الطفولة."
          ],
          "ans": "B",
          "why": "الفصل بيقول الـ centrilobular emphysema هو الأكثر شيوعا وبيترتبط بشكل رئيسي بتدخين السجائر، أما الـ panlobular فبيظهر غالبا مع نقص alpha-1 antitrypsin.",
          "others": [
            "A — ده مرتبط بالـ panlobular.",
            "C — التعرض المهني عامل خطر لكن مش تفسير النوع المركزي.",
            "D — مش مذكور."
          ]
        },
        {
          "q": "إيه اللي بيفسر الـ barrel chest في المراحل المتأخرة؟",
          "opts": [
            "A. استخدام مستمر للعضلات التنفسية أثناء الزفير المطول.",
            "B. تجمع بلغم صديدي.",
            "C. استرواح الصدر.",
            "D. تضخم الكبد."
          ],
          "ans": "A",
          "why": "الفصل بيقول الـ barrel chest بيظهر في المرحلة المتأخرة نتيجة استخدام مستمر للعضلات التنفسية، prolonged expiration.",
          "others": [
            "B — الفصل بيقول مفيش بلغم صديدي.",
            "C — ده مضاعفة تنفسية مش تفسير الشكل.",
            "D — مش مذكور."
          ]
        },
        {
          "q": "عيان انتفاخ رئوي عنده تورم في القدمين وارتفاع ضغط الشريان الرئوي. إيه المضاعفة؟",
          "opts": [
            "A. Cor pulmonale (فشل القلب الأيمن).",
            "B. فشل القلب الأيسر.",
            "C. هشاشة العظام.",
            "D. استرواح الصدر."
          ],
          "ans": "A",
          "why": "الفصل بيحط الـ pulmonary hypertension والـ cor pulmonale، يعني فشل القلب الأيمن، تحت المضاعفات القلبية الوعائية، وبيذكر في الأعراض إن من المضاعفات طويلة المدى cor pulmonale والفشل التنفسي.",
          "others": [
            "B — المشكلة في الجانب الأيمن.",
            "C — مضاعفة عضلية هيكلية.",
            "D — مضاعفة تنفسية."
          ]
        },
        {
          "q": "أنهي فحص من دول بيبيّن علامات زي فرط التضخم؟",
          "opts": [
            "A. ABG.",
            "B. Chest X-ray وCT scan.",
            "C. Pulmonary function tests.",
            "D. Sputum culture."
          ],
          "ans": "B",
          "why": "الفصل بيقول الـ chest X-ray وCT scan بيساعدوا في تحديد علامات زي hyperinflation، والـ PFTs بتقيس وظيفة الرئة وتبادل الغازات، والـ ABG لغازات الدم الشرياني.",
          "others": [
            "A — غازات الدم.",
            "C — وظيفة الرئة.",
            "D — مش من الفحوصات المذكورة هنا."
          ]
        },
        {
          "q": "إيه دور موسعات الشعب الهوائية في انتفاخ الرئة؟",
          "opts": [
            "A. بتشفي المرض نهائيا.",
            "B. بتخفف السعال وضيق التنفس عن طريق إرخاء العضلات الملساء.",
            "C. بتزيل النسيج المتضرر.",
            "D. بتعالج cor pulmonale."
          ],
          "ans": "B",
          "why": "الفصل بيقول الشفاء مش ممكن لكن العلاجات بتخفف الأعراض وتبطئ التطور، والـ bronchodilators بتساعد في تخفيف السعال وضيق التنفس ومشاكل التنفس عن طريق إرخاء العضلات الملساء للشعب الهوائية المتضيقة.",
          "others": [
            "A — الشفاء غير ممكن.",
            "C — ده دور الجراحة.",
            "D — مش دورها المذكور."
          ]
        },
        {
          "q": "إمتى بيتم استخدام المضادات الحيوية في انتفاخ الرئة؟",
          "opts": [
            "A. روتينيا لكل المرضى.",
            "B. في وجود عدوى بكتيرية زي التهاب الشعب أو الالتهاب الرئوي الحاد.",
            "C. لعلاج هشاشة العظام.",
            "D. قبل الجراحة فقط."
          ],
          "ans": "B",
          "why": "الفصل بيقول الـ antibiotics بتستخدم في وجود عدوى بكتيرية، مثل التهاب الشعب الهوائية أو الالتهاب الرئوي الحاد، وتكون المضادات الحيوية علاجا ملائما.",
          "others": [
            "A — مش روتيني.",
            "C — مش علاقة.",
            "D — مش مذكور."
          ]
        }
      ],
      "cards": [
        {
          "q": "تعريف انتفاخ الرئة؟",
          "a": "نوع من chronic obstructive pulmonary disease (COPD) بيتميز بتمدد وتدمير دائم للـ terminal bronchioles، يعني الحويصلات الهوائية alveoli، في الرئتين."
        },
        {
          "q": "أعراض انتفاخ الرئة؟",
          "a": "Shortness of breath خصوصا مع النشاط البدني، وTachypnea، وhypoxia أو cyanosis في المراحل المتأخرة، وchronic cough وfatigue وwheezing، وbarrel chest في المراحل المتأخرة، ومفيش بلغم صديدي، وضيق صدر والتهابات تنفسية متكررة."
        },
        {
          "q": "الـ barrel chest بيحصل ليه؟",
          "a": "في المراحل المتأخرة من انتفاخ الرئة، نتيجة استخدام مستمر للعضلات التنفسية أثناء الزفير المطول."
        },
        {
          "q": "أنواع انتفاخ الرئة؟",
          "a": "Centrilobular، وبيترتبط بشكل رئيسي بتدخين السجائر، وPanlobular، وبيظهر غالبا عند الأفراد اللي عندهم نقص alpha-1 antitrypsin."
        },
        {
          "q": "أسباب انتفاخ الرئة؟",
          "a": "فقدان مرونة الحويصلات ونقص مساحة تبادل الغازات، وتدخين السجائر كأهم عامل خطر، ونقص alpha-1 antitrypsin، والتعرض المهني للغبار والأبخرة والمواد الكيميائية."
        },
        {
          "q": "مضاعفات انتفاخ الرئة؟",
          "a": "تنفسية: chronic bronchitis وفشل تنفسي وpneumothorax. قلبية وعائية: pulmonary hypertension وcor pulmonale يعني فشل القلب الأيمن. عضلية هيكلية: ضعف عضلات وهشاشة عظام. تغذوية: فقدان وزن وسوء تغذية. نفسية: اكتئاب وقلق وعزلة."
        },
        {
          "q": "الفحوصات التشخيصية في انتفاخ الرئة؟",
          "a": "Pulmonary function tests لوظيفة الرئة وتبادل الغازات، وChest X-ray وCT scan لعلامات زي hyperinflation، وABG لغازات الدم الشرياني."
        },
        {
          "q": "التدبير الطبي في انتفاخ الرئة؟",
          "a": "Bronchodilators، وinhaled corticosteroids، وantibiotics عند وجود عدوى بكتيرية، وpulmonary rehabilitation، وnutritional therapy، وsupplemental oxygen لو فيه نقص أكسجين، وجراحة أو زراعة رئة في الحالات المتقدمة."
        },
        {
          "q": "إزاي بيتم إعطاء الأكسجين في انتفاخ الرئة؟",
          "a": "بعض الناس بيستخدموه 24 ساعة يوميا، وعادة بيتم إدخاله بواسطة أنبوبة دقيقة تدخل في فتحتي الأنف، والهدف علاج نقص الأكسجين في الدم."
        },
        {
          "q": "الجراحة في انتفاخ الرئة بتعمل إيه؟",
          "a": "بتشيل جزء صغير من نسيج الرئة المتضرر عشان النسيج المتبقي يشتغل بشكل أفضل، وفي حالات أخطر بيتم اللجوء لزراعة الرئة."
        }
      ]
    },
{
      "id": "ch5",
      "n": 5,
      "en": "Pleural Effusion",
      "ar": "الانصباب الجنبي",
      "audio": {
         "src": "audio/med-ch5.mp3",
         "dur": "2:59",
         "title": "Pleural Effusion",
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">تعريف</h4>\n<p>الانصباب الجنبي، الـ <span class=\"tm\">pleural effusion</span>، هو تجمع غير طبيعي للسوائل في الحيز الجنبي حول الرئة.</p>\n<h4 class=\"sh\">الـ pathophysiology</h4>\n<p>السائل بيدخل عادة للحيز الجنبي من الشعيرات الدموية المحيطة وبيتم امتصاصه بواسطة الجهاز اللمفاوي، والحيز الجنبي بيحتوي عادة على 5 لـ 15 مل من السوائل تعمل كمطرب بين جدار الصدر والرئة. ولما الظروف المرضية تسبب زيادة إنتاج السوائل أو ضعف امتصاصها، السائل الزائد بيتراكم، وده ممكن يحصل نتيجة لزيادة ضغط الشعيرات الدموية الرئوية، أو زيادة نفاذية غشاء الجنبة، أو انسداد التدفق اللمفاوي.</p>\n<h4 class=\"sh\">الأنواع</h4>\n<ul><li><span class=\"tm\">Transudative effusions</span>: سوائل شفافة، وبتنتج عن زيادة الضغط الهيدروستاتيكي، زي قصور القلب، أو نقص الضغط الجرمي، زي نقص albumin في أمراض الكبد أو الكلى المزمنة.</li><li><span class=\"tm\">Exudative effusions</span>: بتحصل نتيجة زيادة نفاذية الشعيرات الدموية بسبب الالتهاب أو العدوى البكتيرية أو الأورام، والسوائل بتكون بروتينية أو خلوية، كريات دم بيضاء أو دم أو غيرها.</li></ul>\n<p>وللتفريق بين النوعين بيتم قياس الـ <span class=\"tm\">LDH</span> والبروتين في سائل الانصباب ومقارنته بالدم: لو الـ <span class=\"tm\">LDH</span> أقل من 200 وحدة دولية والنسبة أقل من 0.5 يبقى <span class=\"tm\">transudative</span>، ولو الـ <span class=\"tm\">LDH</span> أكبر من 200 وحدة دولية أو النسبة 0.5 أو أكتر يبقى <span class=\"tm\">exudative</span>.</p>\n<h4 class=\"sh\">الأسباب</h4>\n<ul><li><span class=\"tm\">Transudative</span>: الانصباب الجنبي غالبا ثانوي لأمراض أخرى زي المتلازمة الكلوية، والأورام، وقصور القلب الاحتقاني، وتليف الكبد، ونقص albumin.</li><li><span class=\"tm\">Exudative</span>: العدوى زي الالتهاب الرئوي، والسل، والسرطان، والانصمام الرئوي، الـ <span class=\"tm\">PE</span>.</li></ul>\n<h4 class=\"sh\">الأعراض السريرية</h4>\n<ul><li><span class=\"tm\">Cough</span>: سعال.</li><li><span class=\"tm\">Pleuritic chest pain</span>: ألم صدري جنبي.</li><li>نقص حركة الصدر على الجانب المصاب، الـ <span class=\"tm\">decreased movement</span>.</li><li>خشونة عند القرع، <span class=\"tm\">dullness to percussion</span>، ونقص أصوات التنفس فوق المنطقة المصابة، <span class=\"tm\">diminished breath sounds</span>.</li><li><span class=\"tm\">Fever</span>، وتعرق ليلي، وفقدان وزن.</li></ul>\n<h4 class=\"sh\">الفحوصات التشخيصية</h4>\n<ul><li><span class=\"tm\">Physical examination</span>: الفحص السريري.</li><li><span class=\"tm\">Chest X-ray</span> / <span class=\"tm\">CT scan</span>.</li><li><span class=\"tm\">Thoracentesis</span>: سحب عينة من السائل الجنبي.</li><li><span class=\"tm\">Pleural fluid analysis</span>: مزرعة وكيمياء وخلويات، <span class=\"tm\">culture</span> / <span class=\"tm\">chemistry</span> / <span class=\"tm\">cytology</span>.</li><li><span class=\"tm\">Pleural biopsy</span>: عينة من غشاء الجنبة.</li></ul>\n<h4 class=\"sh\">التدبير الطبي</h4>\n<ul><li>علاج السبب الأساسي لمنع التكرار.</li><li><span class=\"tm\">Thoracentesis</span>: سحب السائل وتحليل العينات.</li><li><span class=\"tm\">Chest tube and water-seal drainage</span>: أنبوبة صدرية وتصريف بمحكمة مائية، وده ممكن يكون ضروري للتصريف المستمر وتوسيع الرئة.</li><li><span class=\"tm\">Chemical pleurodesis</span>: إدخال مواد زي الـ <span class=\"tm\">talc</span> أو الـ <span class=\"tm\">tetracycline</span> للحيز الجنبي عشان تلصق الأغشية ببعضها وتزيل الحيز وتمنع تكرار التراكم.</li><li><span class=\"tm\">Surgical pleurectomy</span>: استئصال جراحي للجنبة.</li></ul>",
      "questions": [
        {
          "q": "إيه تعريف الانصباب الجنبي؟",
          "opts": [
            "A. تجمع غير طبيعي للسوائل في الحيز الجنبي حول الرئة.",
            "B. تجمع سوائل داخل الحويصلات الهوائية.",
            "C. تمدد وتدمير دائم للحويصلات.",
            "D. التهاب في الشعب الهوائية."
          ],
          "ans": "A",
          "why": "الفصل بيعرّف الـ pleural effusion كتجمع غير طبيعي للسوائل في الحيز الجنبي حول الرئة، وبيوضح إن السوائل بتتجمع غير طبيعي، وده الفرق عن الـ pulmonary edema اللي فيه السوائل داخل الرئة.",
          "others": [
            "B — ده الـ pulmonary edema.",
            "C — ده انتفاخ رئوي.",
            "D — ده التهاب شعبي."
          ]
        },
        {
          "q": "كام مل سائل طبيعي في الحيز الجنبي؟",
          "opts": [
            "A. 5 لـ 15 مل.",
            "B. 50 لـ 100 مل.",
            "C. 200 لـ 300 مل.",
            "D. مفيش سائل خالص."
          ],
          "ans": "A",
          "why": "الفصل بيقول الحيز الجنبي بيحتوي عادة على 5 لـ 15 مل من السوائل تعمل كمطرب بين جدار الصدر والرئة، والسائل ده بيدخل من الشعيرات المحيطة وبيتم امتصاصه بالجهاز اللمفاوي.",
          "others": [
            "B — أكبر من الطبيعي.",
            "C — كميات انصباب واضحة.",
            "D — فيه سائل طبيعي قليل كمطرب."
          ]
        },
        {
          "q": "عيان قصور قلب عنده انصباب جنبي. إيه نوع السائل وmechanism؟",
          "opts": [
            "A. Exudative بسبب زيادة النفاذية.",
            "B. Transudative بسبب زيادة الضغط الهيدروستاتيكي.",
            "C. Exudative بسبب ورم.",
            "D. Transudative بسبب العدوى."
          ],
          "ans": "B",
          "why": "الفصل بيقول الـ transudative effusions سوائل شفافة وبتنتج عن زيادة الضغط الهيدروستاتيكي، زي قصور القلب، أو نقص الضغط الجرمي زي نقص albumin في أمراض الكبد أو الكلى المزمنة.",
          "others": [
            "A — الـ exudative من الالتهاب والعدوى والأورام.",
            "C — ورم يدي exudative.",
            "D — العدوى بتدي exudative."
          ]
        },
        {
          "q": "إيه اللي بيفرّق بين الـ transudative والـ exudative في تحليل السائل؟",
          "opts": [
            "A. لون السائل بس.",
            "B. قياس LDH والبروتين في السائل ومقارنتهم بالدم.",
            "C. عدد كرات الدم الحمراء بس.",
            "D. درجة حرارة المريض."
          ],
          "ans": "B",
          "why": "الفصل بيقول بيتم التفريق بين النوعين بقياس نسبة الـ LDH والبروتين في سائل الانصباب وكذلك في الـ serum، ولو الـ LDH أقل من 200 وحدة دولية والنسبة أقل من 0.5 يبقى transudative، ولو أكتر من 200 أو النسبة 0.5 أو أكتر يبقى exudative.",
          "others": [
            "A — اللون مش المعيار.",
            "C — مش المعيار المذكور.",
            "D — مش معيار تفريق."
          ]
        },
        {
          "q": "عيان عنده انصباب جنبي، إيه اللي بتسمعه بالسماعة فوق المنطقة المصابة؟",
          "opts": [
            "A. أصوات تنفس طبيعية.",
            "B. نقص أصوات التنفس وخشونة عند القرع.",
            "C. أصوات تنفس عالية مع أزيز.",
            "D. خراخر رطبة."
          ],
          "ans": "B",
          "why": "الفصل بيقول في الأعراض السريرية نقص حركة الصدر على الجانب المصاب، وخشونة عند القرع، dullness to percussion، ونقص أصوات التنفس فوق المنطقة المصابة، diminished breath sounds.",
          "others": [
            "A — الأصوات بتقل مش بتفضل طبيعية.",
            "C — الأزيز مش العلامة هنا.",
            "D — مش مذكور."
          ]
        },
        {
          "q": "إيه فايدة الـ chemical pleurodesis؟",
          "opts": [
            "A. بتشيل السائل مرة واحدة بس.",
            "B. بتلصق أغشية الجنبة ببعضها لإزالة الحيز ومنع تكرار التراكم.",
            "C. بتعالج الالتهاب الرئوي.",
            "D. بتوسع الشعب الهوائية."
          ],
          "ans": "B",
          "why": "الفصل بيقول المواد زي الـ talc أو الـ tetracycline بتتحط في الحيز الجنبي عشان تلصق الأغشية ببعضها وتزيل الحيز وتمنع تكرار تراكم السوائل.",
          "others": [
            "A — دي وظيفة الـ thoracentesis.",
            "C — مش دورها.",
            "D — مش دورها."
          ]
        }
      ],
      "cards": [
        {
          "q": "تعريف الانصباب الجنبي؟",
          "a": "تجمع غير طبيعي للسوائل في الحيز الجنبي حول الرئة."
        },
        {
          "q": "الـ pathophysiology بتاعة الانصباب الجنبي؟",
          "a": "السائل بيدخل للحيز الجنبي من الشعيرات المحيطة وبيتم امتصاصه بالجهاز اللمفاوي، والكمية الطبيعية 5 لـ 15 مل كمطرب بين جدار الصدر والرئة، ولما الإنتاج يزيد أو الامتصاص يضعف بيتراكم السائل، وده ممكن يحصل بزيادة ضغط الشعيرات أو زيادة نفاذية الجنبة أو انسداد التدفق اللمفاوي."
        },
        {
          "q": "الانصباب الـ transudative بيتسبب بإيه؟",
          "a": "زيادة الضغط الهيدروستاتيكي زي قصور القلب، أو نقص الضغط الجرمي زي نقص albumin في أمراض الكبد أو الكلى المزمنة، والسائل بيكون شفاف."
        },
        {
          "q": "الانصباب الـ exudative بيتسبب بإيه؟",
          "a": "زيادة نفاذية الشعيرات الدموية بسبب الالتهاب أو العدوى البكتيرية أو الأورام، والسائل بيكون بروتيني أو خلوي، كريات دم بيضاء أو دم أو غيرها."
        },
        {
          "q": "معيار التفريق بين transudative وexudative؟",
          "a": "قياس LDH والبروتين في سائل الانصباب ومقارنتهم بالدم: LDH أقل من 200 وحدة دولية والنسبة أقل من 0.5 يبقى transudative، وLDH أكبر من 200 أو النسبة 0.5 أو أكتر يبقى exudative."
        },
        {
          "q": "أسباب الانصباب الـ transudative؟",
          "a": "المتلازمة الكلوية، والأورام، وقصور القلب الاحتقاني، وتليف الكبد، ونقص albumin، يعني عادة ثانوي لأمراض أخرى."
        },
        {
          "q": "أسباب الانصباب الـ exudative؟",
          "a": "العدوى زي الالتهاب الرئوي، والسل، والسرطان، والانصمام الرئوي."
        },
        {
          "q": "أعراض الانصباب الجنبي؟",
          "a": "Cough، وpleuritic chest pain، ونقص حركة الصدر على الجانب المصاب، وdullness to percussion ونقص أصوات التنفس فوق المنطقة المصابة، وfever وتعرق ليلي وفقدان وزن."
        },
        {
          "q": "الفحوصات التشخيصية في الانصباب الجنبي؟",
          "a": "Physical examination، وChest X-ray وCT scan، وThoracentesis، وPleural fluid analysis (culture وchemistry وcytology)، وPleural biopsy."
        },
        {
          "q": "التدبير الطبي في الانصباب الجنبي؟",
          "a": "علاج السبب الأساسي، وthoracentesis، وchest tube and water-seal drainage للتصريف المستمر وتوسيع الرئة، وchemical pleurodesis بالـ talc أو tetracycline، وsurgical pleurectomy."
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
        "ar": "فسيولوجيا insulin",
        "audio": {
         "src": "audio/dm-ch1.mp3",
         "dur": "7:32",
         "title": "Insulin physiology",
         "desc": "الفصل كامل بالصوت"
        },
        "html": "<h4 class=\"sh\">الـ insulin: الهرمون البنائي الأساسي (anabolic)</h4>\n<p>الـ <span class=\"tm\">insulin</span> هو الهرمون <span class=\"tm\">anabolic</span> الأساسي في الجسم، وبيتحكم في مسارات كتير:</p>\n<ul><li>بيزوّد: <span class=\"tm\">glycolysis</span>، و <span class=\"tm\">glycogen synthesis</span>، و <span class=\"tm\">protein synthesis</span>، و <span class=\"tm\">glucose uptake</span> في العضل والنسيج الدهني، و <span class=\"tm\">uptake of ions</span> وخصوصًا <span class=\"tm\">K+</span> و<b class=\"num\">PO4</b>.</li><li>وبيقلّل: <span class=\"tm\">lipolysis</span>، و <span class=\"tm\">ketogenesis</span>، و <span class=\"tm\">gluconeogenesis</span>، و <span class=\"tm\">proteolysis</span>، و <span class=\"tm\">glycogenolysis</span>.</li></ul>\n<p>والـ insulin هرمون <span class=\"tm\">peptide</span> بتنتجه الـ <span class=\"tm\">B-cells</span> في جزر البنكرياس، وهو <span class=\"tm\">polypeptide</span> من <b class=\"num\">51 amino acid</b>، مكوّن من <span class=\"tm\">A-chain</span> / <span class=\"tm\">B-chain</span> مرتبطين بـ <span class=\"tm\">disulfide bonds</span>.</p>\n<h4 class=\"sh\">الـ insulin composition والـ proinsulin</h4>\n<ul><li>الـ <span class=\"tm\">precursor</span> اسمه <span class=\"tm\">preproinsulin</span>، وبيتنتج في الـ <span class=\"tm\">rough endoplasmic reticulum</span> في خلايا بيتا البنكرياسية.</li><li>بيتقسّم بعد كده لـ <span class=\"tm\">proinsulin</span> وبيتنقل للـ <span class=\"tm\">Golgi apparatus</span>، وهناك بيتعبّى في <span class=\"tm\">secretory granules</span>.</li><li>وأثناء نضوج الحبيبات، الـ <span class=\"tm\">proinsulin</span> بيتقسّم لـ <b class=\"num\">3 peptide chains</b>: الـ <span class=\"tm\">insulin</span> (سلسلتين، A وB) والـ <span class=\"tm\">C-peptide</span>.</li></ul>\n<h4 class=\"sh\">الـ C-peptide</h4>\n<ul><li>تاريخيًا كان بيتحسب إنه من غير نشاط حيوي، لكن الدراسات بتقول إنه ممكن يحسّن تدفق الدم في الشعيرات في القدمين، ويقلل إفراز albumin في البول، ويحسّن وظيفة الأعصاب في مرضى <b class=\"num\">T1DM</b>.</li><li>الـ <span class=\"tm\">C-peptide</span> بيتكوّن من <b class=\"num\">31 amino acid</b>، وبيتفرز من خلايا بيتا وقت انفصال الـ insulin عن الـ proinsulin، وبيتخلص منه أساسًا عن طريق الكلى، و <span class=\"tm\">half-life</span> بتاعه أطول من الـ insulin بـ <b class=\"num\">3-4</b> أضعاف.</li><li>بيتربط بأغشية الخلايا وبيحفّز <span class=\"tm\">endothelial nitric oxide synthase (eNOS)</span> / <span class=\"tm\">Na+/K+-ATPase</span>.</li></ul>\n<p>فوائد الـ C-peptide:</p>\n<ul><li><span class=\"tm\">Kidney</span>: تأثير وقائي على وظائف الكلى.</li><li><span class=\"tm\">Nervous System</span>: تحسّن وظيفة الأعصاب الطرفية وتقليل التغيّرات التركيبية.</li><li><span class=\"tm\">Vascular Endothelium and Circulation</span>: تحسّن وظيفة البطانة الوعائية.</li><li><span class=\"tm\">Heart</span>: تحسّن تدفق الدم التاجي وقوة انقباض القلب، وتأثيرات <span class=\"tm\">anti-inflammatory</span> / <span class=\"tm\">cytoprotective</span> / <span class=\"tm\">anti-apoptotic</span>، وتحسّن الـ <span class=\"tm\">cardiac autonomic dysfunction</span>.</li></ul>\n<h4 class=\"sh\">إمتى يكون الـ insulin عالي وإمتى يكون منخفض؟</h4>\n<div class=\"tw\"><table><thead><tr><th>الزيادة</th><th>النقص</th></tr></thead><tbody><tr><td><span class=\"tm\">Elevated in</span></td><td><span class=\"tm\">Suppressed in</span></td></tr><tr><td><span class=\"tm\">Insulinoma</span> (ورم في البنكرياس)، و <span class=\"tm\">sulfonylurea intoxication</span>، و <span class=\"tm\">non-insulinoma pancreatogenous hypoglycemia syndrome (NIPHS)</span>، وحالات الـ <span class=\"tm\">insulin resistance</span> زي <span class=\"tm\">obesity</span> / <span class=\"tm\">Cushing</span> / <span class=\"tm\">polycystic ovary</span>، و <span class=\"tm\">chronic kidney disease</span>.</td><td><b class=\"num\">Type 1 diabetes mellitus</b>، و <span class=\"tm\">exogenous insulin injection</span>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">تخزين الـ insulin وانتشاره</h4>\n<ul><li>الـ <span class=\"tm\">insulin monomers</span> بتتجمّع في صورة <span class=\"tm\">hexamers</span> عشان تتخزن في حالة غير نشطة لحد ما تكون جاهزة للإفراز في الدم. وبعد الإفراز، الـ <span class=\"tm\">hexamer</span> بيتفكك لـ <span class=\"tm\">monomers</span> اللي بترتبط بالـ <span class=\"tm\">insulin receptor</span>.</li><li>الـ <span class=\"tm\">zinc</span> مهم لتخزين الـ insulin: أيونين زنك بينسّقوا <b class=\"num\">6 insulin monomers</b> ويكوّنوا الـ <span class=\"tm\">hexamer</span>، وصورة الـ hexamer أكتر استقرارًا وغير نشطة.</li><li>ولما الـ <span class=\"tm\">storage vesicle</span> تتحد مع غشاء الخلية وتفرّغ محتواها في السائل بين الخلوي، الـ <span class=\"tm\">hexamer</span> بيذوب لـ <span class=\"tm\">monomers</span> وهي الصورة النشطة حيويًا.</li></ul>\n<h4 class=\"sh\">مراحل إفراز الـ insulin</h4>\n<p>عندنا نوعين من الـ <span class=\"tm\">secretory granules</span>:</p>\n<ul><li><b class=\"num\">Readily releasable granules (5%)</b>: مسؤولة عن الإفراز السريع لكميات صغيرة من الـ insulin استجابةً للوجبات.</li><li>وباقي الحبيبات مسؤولة عن الإفراز المستمر، <b class=\"num\">sustained insulin release (95%)</b>.</li></ul>\n<p>وإفراز الـ insulin بيتقسم لمرحلتين:</p>\n<ul><li><span class=\"tm\">First / bolus phase</span>: الـ insulin بيتفرز بعد <b class=\"num\">2 minutes</b> من الوجبة وبيفضل لمدة <b class=\"num\">10 minutes</b>.</li><li><span class=\"tm\">Second phase / sustained</span>: إفراز مستمر طول ما الـ glucose عالي.</li></ul>\n<p>وآلية الإفراز خطوة بخطوة:</p>\n<ul><li><b class=\"num\">Step 1: Glucose Entry</b>: الجلوكوز بيدخل خلايا بيتا عن طريق <b class=\"num\">GLUT2 transporter</b>، وهو <span class=\"tm\">insulin independent receptor</span>.</li><li><b class=\"num\">Step 2: Glucose Metabolism</b>: الجلوكوز بيمر بـ <span class=\"tm\">glycolysis</span> وبعدها <span class=\"tm\">mitochondrial metabolism</span>.</li><li><b class=\"num\">Step 3: Increase in ATP Production</b>: عمليات الأيض بتزوّد نسبة <span class=\"tm\">ATP/ADP</span> جوه الخلية.</li><li><b class=\"num\">Step 4: Closure of KATP Channels</b>: زيادة نسبة الـ ATP/ADP بتقفل قنوات البوتاسيوم الحساسة للـ ATP، <span class=\"tm\">KATP channels</span>.</li><li><b class=\"num\">Step 5: Membrane Depolarization</b>: قفل قنوات البوتاسيوم بيسبب <span class=\"tm\">depolarization</span> لغشاء خلية بيتا.</li><li><b class=\"num\">Step 6: Opening of Calcium Channels</b>: الـ depolarization بيفتح قنوات الكالسيوم المعتمدة على الجهد، <span class=\"tm\">voltage-dependent calcium channels (VDCCs)</span>.</li><li><b class=\"num\">Step 7: Calcium Influx</b>: أيونات الكالسيوم بتدخل الخلية من القنوات دي.</li><li><b class=\"num\">Step 8: Insulin Exocytosis</b>: زيادة الكالسيوم جوه الخلية بتحفّز اندماج حبيبات الـ insulin مع غشاء الخلية، وده بيؤدي لإفراز الـ insulin.</li></ul>\n<h4 class=\"sh\">آلية عمل الـ insulin</h4>\n<ul><li>الـ insulin بيرتبط بالـ <span class=\"tm\">insulin receptor (IR)</span>، وهو بروتين <span class=\"tm\">heterotetrameric</span> مكوّن من <span class=\"tm\">two extracellular alpha units</span> / <span class=\"tm\">two transmembrane beta units</span>.</li><li>الارتباط بالـ <span class=\"tm\">alpha subunit</span> بيحفّز نشاط <span class=\"tm\">tyrosine kinase</span> الموجود في الـ <span class=\"tm\">beta subunit</span>.</li><li>المستقبل المرتبط بيقدر يعمل <span class=\"tm\">phosphorylation</span> لعدد كبير من المركبات داخل الخلية زي <span class=\"tm\">insulin receptor substrates (IRS)</span>.</li><li>والبروتينات المنشّطة دي بتؤدي لتنشيط جزيئات إشارة زي <b class=\"num\">PI3 kinase</b> و <span class=\"tm\">Akt</span>.</li><li>والـ <span class=\"tm\">Akt</span> مسؤول عن تسهيل انتقال <b class=\"num\">GLUT4</b> لغشاء الخلية وزيادة نشاط <span class=\"tm\">glycogen synthase</span>.</li></ul>\n<h4 class=\"sh\">تنظيم إفراز الـ insulin</h4>\n<p>1. <span class=\"tm\">Amino Acids</span>: أحماض أمينية زي <span class=\"tm\">Arginine</span>، وهو <span class=\"tm\">cationic amino acid</span> بيسبب <span class=\"tm\">membrane depolarization</span>، و <span class=\"tm\">Alanine</span> / <span class=\"tm\">Leucine</span> / <span class=\"tm\">Glutamine</span> عن طريق دورة الـ <span class=\"tm\">Krebs cycle</span> لتوليد الـ ATP، كلهم بيزوّدوا إفراز الـ insulin.</p>\n<p>2. <span class=\"tm\">GIT Hormones (Incretins)</span>: الـ <b class=\"num\">GLP-1</b> والـ <span class=\"tm\">GIP</span> هرمونات incretin بتتفرز من الجهاز الهضمي بعد الأكل، وبيحسّنوا إفراز الـ insulin المعتمد على الجلوكوز من خلايا بيتا. والـ <b class=\"num\">GLP-1</b> كمان بيثبّط إفراز الـ <span class=\"tm\">glucagon</span>، وبيبطّئ تفريغ المعدة، وبيزود الإحساس بالشبع. والاتنين بيتعطّلوا بسرعة بواسطة إنزيم <b class=\"num\">dipeptidyl peptidase-4 (DPP-4)</b>.</p>\n<p>3. <span class=\"tm\">Blood glucose</span>: الجلوكوز هو المحفّز الأساسي لإفراز الـ insulin، وزيادة سكر الدم بتزود إفرازه.</p>\n<h4 class=\"sh\">ناقلات الجلوكوز (Glucose transporters)</h4>\n<p>فيه <b class=\"num\">13</b> نوع منهم، لكن عندنا فهم كويس لـ <b class=\"num\">4</b> أنواع:</p>\n<ul><li><b class=\"num\">GLUT 1, 2, 3</b> غير معتمدين على الـ insulin، يعني مش محتاجين insulin للتنشيط، على عكس <b class=\"num\">GLUT 4</b> اللي معتمد على الـ insulin.</li><li><b class=\"num\">GLUT 1</b>: موجود خصوصًا في <span class=\"tm\">RBCs</span> / <span class=\"tm\">Blood Brain Barrier</span>. و<b class=\"num\">GLUT 3</b>: في <span class=\"tm\">Brain</span> / <span class=\"tm\">placenta</span>. والاتنين ليهم انجذاب قوي للجلوكوز عشان يضمنوا إن الأعضاء دي عندها جلوكوز كافي لوظيفتها.</li><li><b class=\"num\">GLUT 2</b>: في <span class=\"tm\">liver</span> / <span class=\"tm\">kidney</span> / <span class=\"tm\">gut</span> / <span class=\"tm\">pancreatic B cells</span>، وبيتنقل الجلوكوز بس لما سكر الدم يكون عالي، وهو <span class=\"tm\">bidirectional transporter</span> يعني بيقدر ياخد الجلوكوز ويطلقه عن طريق <span class=\"tm\">gluconeogenesis</span> / <span class=\"tm\">glycogenolysis</span> في نسيج الكبد.</li><li><b class=\"num\">GLUT 4</b>: <span class=\"tm\">insulin dependent transporter</span>، موجود في <span class=\"tm\">skeletal muscle</span> / <span class=\"tm\">adipose tissue</span>، وموجود جوه الخلية وبيتحرك ناحية غشاء الخلية لما الـ insulin يرتبط بمستقبله.</li></ul>",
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
      },
{
      "id": "ch2",
      "n": 2,
      "en": "Diabetes mellitus",
      "ar": "مرض السكري",
        "audio": {
         "src": "audio/dm-ch2.mp3",
         "dur": "7:47",
         "title": "Diabetes mellitus",
         "desc": "الفصل كامل بالصوت"
        },
      "html": "<h4 class=\"sh\">تعريف</h4>\n<p>الـ <span class=\"tm\">diabetes mellitus</span> هو مجموعة أمراض في تمثيل الكربوهيدرات بشكل غير طبيعي، وبتتميز بارتفاع سكر الدم، الـ <span class=\"tm\">hyperglycemia</span>، وبترتبط بخلل نسبي أو مطلق في إفراز الأنسولين، مع درجات مختلفة من مقاومة الأطراف لعمل الأنسولين، الـ <span class=\"tm\">peripheral resistance</span>.</p>\n<h4 class=\"sh\">التصنيف والأسباب: السكري الأولي</h4>\n<p>السكري الأولي، الـ <span class=\"tm\">primary DM</span>، بيتقسم لخمس مجموعات:</p>\n<ul><li><span class=\"tm\">Type 1A (Immune-mediated)</span>: تدمير مناعي ذاتي لخلايا بيتا في البنكرياس، وده بيؤدي لنقص مطلق في الأنسولين، وبيرتبط بقوة بـ <span class=\"tm\">HLA-DR3</span> / <span class=\"tm\">HLA-DR4</span>، وبوجود أجسام مضادة ذاتية زي <span class=\"tm\">GAD65</span> / <span class=\"tm\">IA-2</span> / <span class=\"tm\">ZnT8</span>، والمحفزات البيئية زي العدوى الفيروسية في الأفراد المهيئين وراثيا بتبدأ الاستجابة المناعية، وده بيؤدي لالتهاب جزر لانجرهانز المزمن، الـ <span class=\"tm\">insulitis</span>، وفقد خلايا بيتا.</li><li><span class=\"tm\">Type 1B (Idiopathic)</span>: شبيه بالـ 1A لكن مفيش أجسام مضادة ذاتية، ونقص الأنسولين ممكن يكون قابل للرجوع بشكل مؤقت، وهو أكتر شيوعا في مجموعات عرقية معينة زي الأفارقة والآسيويين.</li><li><span class=\"tm\">LADA (Latent Autoimmune Diabetes in Adults)</span>: سكري مناعي ذاتي بطيء التطور بيظهر في مرحلة البلوغ، وغالبا بيتشخص غلط على إنه <span class=\"tm\">Type 2 DM</span>، وبيعتبر نوع فرعي من النوع الأول، وبيتميز بوجود أجسام مضادة لجزر البنكرياس، وغالبا <span class=\"tm\">GAD65</span>، مع تراجع تدريجي في خلايا بيتا، والعيانين عادة مش بدينين وبيستجيبوا في الأول للأدوية الفموية لكن بعد كده بيحتاجوا أنسولين. ومعايير التشخيص حسب الـ <span class=\"tm\">IDS</span>: العمر 30 سنة أو أكتر عند البداية، ووجود جسم مضاد واحد على الأقل للبنكرياس زي <span class=\"tm\">GAD65</span> أو <span class=\"tm\">IA-2</span> أو <span class=\"tm\">ICA</span>، ومفيش احتياج للأنسولين خلال أول 6 شهور بعد التشخيص.</li><li><span class=\"tm\">Type 2 DM</span>: اضطراب تقدمي بيتميز بمقاومة الأنسولين في العضلات والدهون مع خلل تدريجي في خلايا بيتا، وبيترتبط بقوة بالسمنة وقلة الحركة والتاريخ العائلي، وارتفاع السكر بيتطور ببطء، والعيانين بيبدأوا بأدوية فموية أو تغيير نمط الحياة، وفي المراحل المتقدمة بيحتاجوا أنسولين.</li><li><span class=\"tm\">Monogenic diabetes</span>: سببه طفرة في جين واحد بيأثر على وظيفة خلايا بيتا أو إنتاج الأنسولين، وعلى عكس النوع الأول والتاني اللي بيتأثروا بعوامل متعددة وجينات متعددة والبيئة، السكري الأحادي بيُورَّث بنمط مندلي واضح وبيظهر غالبا في سن صغيرة. ومنه <span class=\"tm\">MODY (Maturity-Onset Diabetes of the Young)</span>، وهو سكري جسمي سائد بيتشخص عادة قبل 25 سنة، مع ارتفاع بسيط في السكر وإفراز أنسولين محفوظ، وسببه طفرات في جينات زي <span class=\"tm\">HNF1A</span> / <span class=\"tm\">HNF4A</span> / <span class=\"tm\">GCK</span>، والعيانين غالبا بيستجيبوا كويس للـ <span class=\"tm\">sulfonylureas</span> بدل الأنسولين. ومنه كذلك <span class=\"tm\">Neonatal Diabetes Mellitus (NDM)</span> اللي بيظهر خلال أول 6 شهور من العمر، بسبب طفرات في <span class=\"tm\">KCNJ11</span> أو <span class=\"tm\">ABCC3</span> أو <span class=\"tm\">INS</span>، وممكن يكون مؤقت أو دائم.</li></ul>\n<h4 class=\"sh\">السكري الثانوي</h4>\n<p>السكري الثانوي، الـ <span class=\"tm\">secondary DM</span>، معناه ارتفاع سكر الدم ناتج عن حالة طبية تانية معروفة أو دواء أو اضطراب غدد صماء، مش بسبب تدمير مناعي ذاتي أو مقاومة أنسولين في الأساس. وأسبابه بتشمل:</p>\n<ul><li><b>أمراض البنكرياس</b>، <span class=\"tm\">Pancreatogenic Diabetes / Type 3c</span>: التهاب البنكرياس المزمن، وهو الأكثر شيوعا، وسرطان البنكرياس، والتليف الكيسي، الـ <span class=\"tm\">cystic fibrosis</span>، وداء ترسب الأصبغة الدموية، الـ <span class=\"tm\">hemochromatosis</span>، واستئصال البنكرياس، والرض أو العدوى في البنكرياس.</li><li><b>اضطرابات الغدد الصماء</b> بسبب زيادة الهرمونات المضادة للتنظيم، زي متلازمة كوشينج، الـ <span class=\"tm\">Cushing's syndrome</span>، mechanisms: زيادة تكون الجلوكوز وتخزين الجليكوجين في الكبد، ونقص دخول الجلوكوز للعضلات والدهون، يعني مقاومة أنسولين، وزيادة تكسر البروتين والدهون، وده بيرفع الأحماض الدهنية الحرة ويأزم مقاومة الأنسولين. وعلاماتها: سنام الجاموس، ووجه القمر، وترقق الجلد، وضعف العضلات القريب، وخطوط بنفسجية، وسهولة الكدمات، وارتفاع ضغط الدم، وترقق الأطراف، وسمنة مركزية، وهشاشة عظام مع كسور مرضية، وبطء التئام الجروح.</li><li><b>ضخامة الأطراف</b>، الـ <span class=\"tm\">Acromegaly</span>: هرمون النمو بيقلل حساسية الأنسولين في العضلات والدهون، وبيزود تكسر الدهون والأحماض الدهنية الحرة، وده بيزود مقاومة الأنسولين، وبيزود تكون الجلوكوز في الكبد.</li><li><b>ورم القواتم</b>، الـ <span class=\"tm\">Pheochromocytoma</span>: زيادة catecholamines بتزود تكسر الجليكوجين وتكون الجلوكوز، وبتقلل إفراز الأنسولين عن طريق مستقبلات ألفا 2، وبتزود تكسر الدهون والأحماض الدهنية الحرة اللي بتزود مقاومة الأنسولين.</li><li><b>فرط نشاط الغدة الدرقية</b>، الـ <span class=\"tm\">Hyperthyroidism</span>: زيادة تكون الجلوكوز وتكسره في الكبد، وزيادة تكسر الأنسولين يعني قصر عمر النصف بتاعه، ونقص دخول الجلوكوز للأطراف يعني مقاومة أنسولين، والنتيجة زيادة تعويضية في الأنسولين بتؤدي في الآخر لاستنزاف خلايا بيتا وارتفاع السكر.</li><li><b>فرط الألدوستيرون الأولي</b>، متلازمة كون، الـ <span class=\"tm\">Primary hyperaldosteronism (Conn's syndrome)</span>: زيادة إنتاج الألدوستيرون بتؤدي لفقد البوتاسيوم، يعني نقص بوتاسيوم الدم، وده بيضعف إفراز الأنسولين من البنكرياس، وبالتالي ارتفاع السكر واحتمال حدوث سكري. وعلاماتها: ارتفاع ضغط الدم، والصداع، وضعف العضلات، والإجهاد، ونقص البوتاسيوم، والقلاء الأيضي، الـ <span class=\"tm\">metabolic alkalosis</span>.</li></ul>\n<h4 class=\"sh\">السكري الناتج عن الأدوية أو المواد الكيميائية</h4>\n<p>الأدوية والمواد اللي بترتبط بقوة بتسبب السكري أو تأثيرها أقوى:</p>\n<ul><li><span class=\"tm\">Clozapine</span> / <span class=\"tm\">Olanzapine</span> من مضادات الذهان من الجيل التاني.</li><li>corticosteroids الجهازي، الـ <span class=\"tm\">systemic glucocorticoids</span>، زي الـ <span class=\"tm\">Prednisone</span>.</li><li>مثبطات البروتياز، الـ <span class=\"tm\">Protease Inhibitors</span>، ومثبطات الناسخ العكسي النيوكليوزيدية، الـ <span class=\"tm\">NRTIs</span>.</li><li><span class=\"tm\">Diazoxide</span>، وهو موسع للأوعية، و <span class=\"tm\">Pentamidine</span>، وهو مضاد للعدوى.</li><li>الأدوية المثبطة للمناعة، الـ <span class=\"tm\">immunosuppressants</span>، زي <span class=\"tm\">Cyclosporine</span> / <span class=\"tm\">Sirolimus</span> / <span class=\"tm\">Tacrolimus</span>.</li></ul>\n<p>وعوامل تانية بترتبط بدرجة أقل: <span class=\"tm\">Quetiapine</span> / <span class=\"tm\">Risperidone</span> / <span class=\"tm\">Paliperidone</span> / <span class=\"tm\">Iloperidone</span> / <span class=\"tm\">Chlorpromazine</span> / <span class=\"tm\">Perphenazine</span>، و <span class=\"tm\">Gatifloxacin</span> من عيلة fluoroquinolone والـ <span class=\"tm\">Niacin</span> المخفض للدهون، ومدرات البول الثيازيدية، وحاصرات بيتا زي <span class=\"tm\">Atenolol</span> / <span class=\"tm\">Metoprolol</span> / <span class=\"tm\">Propranolol</span>، adrenaline noradrenaline كرافعات للضغط، وهرمونات النمو زي <span class=\"tm\">Somatropin</span> / <span class=\"tm\">Tesamorelin</span>، وناهضات الـ <span class=\"tm\">GnRH</span> المستخدمة في علاج الحرمان من الأندروجين، ومثبطات نقاط التفتيش المناعية زي <span class=\"tm\">Nivolumab</span> / <span class=\"tm\">Pembrolizumab</span>، والستاتينات اللي تأثيرها متعارض عليه ومخاطرها منخفضة.</p>\n<h4 class=\"sh\">متلازمات وراثية مرتبطة بالسكري</h4>\n<ul><li>متلازمة داون، ومتلازمة تيرنر، ومتلازمة كلاينفلتر.</li><li>متلازمة وولفرام، الـ <span class=\"tm\">Wolfram syndrome (DIDMOAD)</span>، وبتشمل السكري الكاذب، الـ <span class=\"tm\">diabetes insipidus</span>، والسكري، وضمور العصب البصري، والصمم.</li></ul>\n<h4 class=\"sh\">العدوى</h4>\n<ul><li>الحصبة الألمانية الخلقية، الـ <span class=\"tm\">congenital rubella</span>.</li><li>الفيروس المضخم للخلايا، الـ <span class=\"tm\">Cytomegalovirus (CMV)</span>.</li><li>التهاب البنكرياس المرتبط بالنكاف، الـ <span class=\"tm\">mumps-associated pancreatitis</span>.</li><li>فيروس كوكساكي بي، الـ <span class=\"tm\">Coxsackie B virus</span>.</li></ul>\n<h4 class=\"sh\">أسباب متفرقة</h4>\n<ul><li>سكري ما بعد زراعة الأعضاء، الـ <span class=\"tm\">Post-transplant diabetes mellitus (PTDM)</span>.</li><li>ارتفاع السكر الناتج عن الإجهاد، الـ <span class=\"tm\">stress-induced hyperglycemia</span>، في المرض الحاد أو الإنتان أو احتشاء عضلة القلب.</li></ul>",
      "questions": [
        {
          "q": "إيه اللي بيميز النوع 1A من السكري؟",
          "opts": [
            "A. تدمير مناعي ذاتي لخلايا بيتا مع نقص مطلق في الأنسولين.",
            "B. مقاومة أنسولين في العضلات والدهون.",
            "C. طفرة في جين واحد بنمط مندلي.",
            "D. نقص بوتاسيوم الدم."
          ],
          "ans": "A",
          "why": "الفصل بيقول الـ Type 1A بيتسم بتدمير مناعي ذاتي لخلايا بيتا في البنكرياس بيؤدي لنقص مطلق في الأنسولين، وبيرتبط بـ HLA-DR3 وHLA-DR4 وبأجسام مضادة زي GAD65 وIA-2 وZnT8.",
          "others": [
            "B — ده النوع التاني.",
            "C — ده السكري الأحادي.",
            "D — ده في متلازمة كون."
          ]
        },
        {
          "q": "عيان 35 سنة، نحيف، محتاج أنسولين بعد 8 شهور من التشخيص، وعنده جسم مضاد GAD65. إيه الأقرب؟",
          "opts": [
            "A. Type 2 DM.",
            "B. LADA.",
            "C. MODY.",
            "D. سكري ثانوي بسبب corticosteroids."
          ],
          "ans": "B",
          "why": "الفصل بيوصف الـ LADA كسكري مناعي ذاتي بطيء التطور في البلوغ، غالبا بيتشخص غلط كالنوع التاني، مع أجسام مضادة لجزر البنكرياس، غالبا GAD65، وتراجع تدريجي في خلايا بيتا، والعيانين عادة مش بدينين وبيستجيبوا في الأول للفموي وبعدين يحتاجوا أنسولين، ومعايير الـ IDS تشمل العمر 30 أو أكتر، وجسم مضاد واحد على الأقل، ومفيش أنسولين في أول 6 شهور.",
          "others": [
            "A — الأجسام المضادة والنحافة يبعدوا عنه.",
            "C — MODY مندلي وبيستجيب للسلفونيل يوريا.",
            "D — corticosteroids بيدي سكري ثانوي بدون أجسام مضادة."
          ]
        },
        {
          "q": "إيه الفرق الجوهري بين MODY والسكري من النوع الأول والتاني؟",
          "opts": [
            "A. MODY سببه طفرة في جين واحد وبيُورَّث بنمط مندلي.",
            "B. MODY بيحتاج أنسولين من أول يوم.",
            "C. MODY بيصيب كبار السن فقط.",
            "D. MODY سببه أجسام مضادة."
          ],
          "ans": "A",
          "why": "الفصل بيقول السكري الأحادي، ومنه MODY، سببه طفرة في جين واحد، وبيُورَّث بنمط مندلي واضح، وبيظهر غالبا في سن صغيرة، وعلى عكس النوع الأول والتاني اللي بيتأثروا بجينات متعددة والبيئة.",
          "others": [
            "B — غالبا بيستجيب للسلفونيل يوريا.",
            "C — بيتشخص عادة قبل 25 سنة.",
            "D — الأجسام المضادة في النوع الأول وLADA."
          ]
        },
        {
          "q": "عيان عنده سنام الجاموس ووجه القمر وخطوط بنفسجية وارتفاع سكر. إيه السبب؟",
          "opts": [
            "A. زيادة cortisol متلازمة كوشينج.",
            "B. زيادة catecholamines.",
            "C. نقص الألدوستيرون.",
            "D. فرط نشاط الغدة الدرقية."
          ],
          "ans": "A",
          "why": "الفصل بيحط متلازمة كوشينج تحت اضطرابات الغدد الصماء المسببة للسكري الثانوي، mechanisms زيادة تكون الجلوكوز وتخزين الجليكوجين في الكبد، ونقص دخول الجلوكوز للعضلات والدهون، وزيادة تكسر البروتين والدهون، وعلاماتها سنام الجاموس ووجه القمر وترقق الجلد وضعف العضلات القريب والخطوط البنفسجية وسهولة الكدمات وارتفاع الضغط والسمنة المركزية وهشاشة العظام وبطء التئام الجروح.",
          "others": [
            "B — ده ورم القواتم.",
            "C — نقص الألدوستيرون مش من الأسباب المذكورة.",
            "D — فرط الدرقية ليه mechanism مختلف."
          ]
        },
        {
          "q": "إزاي فرط نشاط الغدة الدرقية بيسبب ارتفاع السكر؟",
          "opts": [
            "A. بيزود تكسر الأنسولين ويقلل دخول الجلوكوز للأطراف ويزود إنتاج الجلوكوز الكبدي.",
            "B. بيدمر خلايا بيتا بأجسام مضادة.",
            "C. بيقلل إفراز الألدوستيرون.",
            "D. بيزود تخزين الجليكوجين بس."
          ],
          "ans": "A",
          "why": "الفصل بيعدد تلات mechanisms: زيادة تكون الجلوكوز وتكسره في الكبد يعني زيادة إنتاج الجلوكوز، وزيادة تكسر الأنسولين يعني قصر عمر النصف، ونقص دخول الجلوكوز للأطراف يعني مقاومة أنسولين، والنتيجة زيادة تعويضية في الأنسولين بتؤدي لاستنزاف خلايا بيتا وارتفاع السكر.",
          "others": [
            "B — ده النوع الأول.",
            "C — الألدوستيرون في متلازمة كون.",
            "D — التخزين جزء من mechanism كوشينج مش الدرقية."
          ]
        },
        {
          "q": "أنهي مجموعة أدوية من دول بترتبط بقوة بتسبب السكري؟",
          "opts": [
            "A. corticosteroids الجهازي ومضادات الذهان زي أولانزابين.",
            "B. paracetamol والمضادات الحيوية العامة.",
            "C. مضادات الهيستامين.",
            "D. الفيتامينات."
          ],
          "ans": "A",
          "why": "الفصل بيحط في قائمة الأدوية اللي تأثيرها أقوى: كلوزابين وأولانزابين من مضادات الذهان من الجيل التاني، corticosteroids الجهازي زي prednisone ومثبطات البروتياز، والـ NRTIs، وديازوكسيد، وبنتاميدين، ومثبطات المناعة زي ciclosporin وسيروليموس وتاكروليموس.",
          "others": [
            "B — مش في القائمة.",
            "C — مش في القائمة.",
            "D — مش في القائمة."
          ]
        },
        {
          "q": "إيه mechanism السكري في متلازمة كون؟",
          "opts": [
            "A. زيادة الألدوستيرون بتؤدي لفقد البوتاسيوم، وده بيضعف إفراز الأنسولين.",
            "B. تدمير مناعي لخلايا بيتا.",
            "C. زيادة هرمون النمو.",
            "D. طفرة في جين HNF1A."
          ],
          "ans": "A",
          "why": "الفصل بيقول زيادة إنتاج الألدوستيرون بتؤدي لفقد البوتاسيوم، يعني نقص بوتاسيوم الدم، وده بيضعف إفراز الأنسولين من البنكرياس، وبالتالي ارتفاع السكر واحتمال سكري، مع علامات ارتفاع ضغط الدم والصداع وضعف العضلات والإجهاد والقلاء الأيضي.",
          "others": [
            "B — ده النوع الأول.",
            "C — ده ضخامة الأطراف.",
            "D — ده MODY."
          ]
        },
        {
          "q": "أنهي عدوى من دول مذكورة كسبب للسكري؟",
          "opts": [
            "A. فيروس كوكساكي بي والحصبة الألمانية الخلقية.",
            "B. فيروس الإنفلونزا فقط.",
            "C. عدوى الجلد البكتيرية.",
            "D. السل الرئوي."
          ],
          "ans": "A",
          "why": "الفصل بيحط تحت العدوى: الحصبة الألمانية الخلقية، والفيروس المضخم للخلايا، والتهاب البنكرياس المرتبط بالنكاف، وفيروس كوكساكي بي.",
          "others": [
            "B — مش مذكور.",
            "C — مش مذكور.",
            "D — مش مذكور."
          ]
        }
      ],
      "cards": [
        {
          "q": "تعريف السكري؟",
          "a": "مجموعة أمراض في تمثيل الكربوهيدرات غير طبيعي، بتتميز بارتفاع سكر الدم، وبترتبط بخلل نسبي أو مطلق في إفراز الأنسولين مع درجات مختلفة من مقاومة الأطراف لعمل الأنسولين."
        },
        {
          "q": "السكري الأولي بيتقسم لكام مجموعة؟",
          "a": "Type 1A، وType 1B، وLADA، وType 2 DM، والسكري الأحادي Monogenic."
        },
        {
          "q": "النوع 1A بيرتبط بإيه؟",
          "a": "تدمير مناعي ذاتي لخلايا بيتا، ونقص مطلق في الأنسولين، وHLA-DR3 وHLA-DR4، وأجسام مضادة GAD65 وIA-2 وZnT8، ومحفزات بيئية زي العدوى الفيروسية بتؤدي لالتهاب جزر مزمن وفقد خلايا بيتا."
        },
        {
          "q": "النوع 1B بيفرق عن 1A في إيه؟",
          "a": "مفيش أجسام مضادة ذاتية، ونقص الأنسولين ممكن يكون قابل للرجوع مؤقتا، وهو أكتر شيوعا في مجموعات عرقية معينة زي الأفارقة والآسيويين."
        },
        {
          "q": "معايير تشخيص LADA؟",
          "a": "العمر 30 سنة أو أكتر عند البداية، ووجود جسم مضاد واحد على الأقل للبنكرياس زي GAD65 أو IA-2 أو ICA، ومفيش احتياج للأنسولين خلال أول 6 شهور بعد التشخيص."
        },
        {
          "q": "MODY إيه هو؟",
          "a": "سكري أحادي المنشأ جسمي سائد، بيتشخص عادة قبل 25 سنة، مع ارتفاع بسيط في السكر وإفراز أنسولين محفوظ، وطفرات في HNF1A وHNF4A وGCK، وبيستجيب غالبا للسلفونيل يوريا بدل الأنسولين."
        },
        {
          "q": "السكري الوليدي NDM؟",
          "a": "سكري بيظهر خلال أول 6 شهور من العمر بسبب طفرات في KCNJ11 أو ABCC3 أو INS، وممكن يكون مؤقت أو دائم."
        },
        {
          "q": "أسباب السكري الثانوي؟",
          "a": "أمراض البنكرياس زي التهاب البنكرياس المزمن وسرطان البنكرياس والتليف الكيسي والاستئصال، واضطرابات الغدد الصماء زي كوشينج وضخامة الأطراف وورم القواتم وفرط الدرقية ومتلازمة كون، وأدوية، ومتلازمات وراثية، وعدوى، وحالات متفرقة زي ما بعد الزراعة والإجهاد."
        },
        {
          "q": "أدوية بتسبب سكري؟",
          "a": "كلوزابين وأولانزابين، corticosteroids الجهازي زي prednisone ومثبطات البروتياز، والـ NRTIs، وديازوكسيد، وبنتاميدين، ومثبطات المناعة زي ciclosporin وسيروليموس وتاكروليموس."
        },
        {
          "q": "متلازمات وراثية مرتبطة بالسكري؟",
          "a": "متلازمة داون وتيرنر وكلاينفلتر، ومتلازمة وولفرام DIDMOAD اللي بتشمل السكري الكاذب والسكري وضمور العصب البصري والصمم."
        }
      ]
    },
{
      "id": "ch3",
      "n": 3,
      "en": "Type 1 DM",
      "ar": "سكري النوع الأول",
        "audio": {
         "src": "audio/dm-ch3.mp3",
         "dur": "11:59",
         "title": "Type 1 DM",
         "desc": "الفصل كامل بالصوت"
        },
      "html": "<h4 class=\"sh\">الـ pathophysiology وعوامل الخطر</h4>\n<p>سكري النوع الأول مرض مناعي ذاتي، وبيتميز بتدمير مناعي لخلايا بيتا في البنكرياس، وده بيؤدي لنقص مطلق في الأنسولين وارتفاع مزمن في سكر الدم. والمرض بينتج عن تفاعل بين القابلية الوراثية والمحفزات البيئية واضطراب تنظيم المناعة.</p>\n<p>والمحفزات البيئية بتشمل عوامل حول الولادة، زي تقدم عمر الأم، وزيادة وزن الولادة، وتسمم الحمل، والضيق التنفسي عند الوليد، واليرقان الوليدي الناتج عن عدم توافق الـ <span class=\"tm\">ABO</span>، وعوامل بيئية زي العدوى الفيروسية والتطعيم في الطفولة وحليب البقر والتعرض المبكر للحبوب والنترات والنتريت. والقابلية الوراثية بتشمل مواقع على الكروموسوم 6 ومواقع غير تابعة للـ <span class=\"tm\">HLA</span> على الكروموسوم 16. والمسار بعد كده: إطلاق المستضدات الذاتية لخلايا بيتا وعرضها على الخلايا المقدمة للمستضد، الـ <span class=\"tm\">APC</span>، وبعدها خلايا تي المساعدة وخلايا بي والأجسام المناعية وخلايا تي السامة، وده بينتهي بتلف خلايا بيتا.</p>\n<h4 class=\"sh\">القابلية الوراثية ودور الـ HLA</h4>\n<p>أقوى ارتباط وراثي في سكري النوع الأول موجود في منطقة الـ <span class=\"tm\">Human Leukocyte Antigen (HLA)</span> على الكروموسوم 6، والجينات دي بتنظم طريقة عرض الجهاز المناعي للمستضدات لخلايا تي.</p>\n<div class=\"tw\"><table><thead><tr><th>أليل الـ HLA</th><th>التأثير</th></tr></thead><tbody><tr><td><span class=\"tm\">HLA-DR3-DQ2</span> / <span class=\"tm\">HLA-DR4-DQ8</span></td><td>خطورة عالية لسكري النوع الأول</td></tr><tr><td><span class=\"tm\">HLA-DQ6</span></td><td>وقائي ضد سكري النوع الأول</td></tr></tbody></table></div>\n<p>ونقطة مهمة: جينات الـ <span class=\"tm\">HLA</span> لوحدها مش سبب المرض، لكنها بتجهز الجهاز المناعي ليكون أكتر احتمالا لمهاجمة خلايا بيتا لما يتعرض لمحفزات معينة.</p>\n<h4 class=\"sh\">العوامل البيئية والقابلة للتعديل</h4>\n<ul><li>الوراثة، وخصوصا منطقة <span class=\"tm\">HLA class II</span> زي <span class=\"tm\">HLA-DR3</span> / <span class=\"tm\">HLA-DR4</span>، ليها دور كبير في تحديد خطر سكري النوع الأول، لكن الوراثة لوحدها مش بتفسر المرض، والزيادة السريعة في حدوثه في العقود الأخيرة في دول كتير بترجح مساهمة قوية للعوامل البيئية.</li><li>العوامل الخارجية دي ممكن تنشط الجهاز المناعي في الأفراد المهيئين وراثيا، وده بيؤدي لتكوين أجسام مضادة ذاتية للجزر وبعدها تدمير خلايا بيتا.</li></ul>\n<p>وعوامل حول الولادة والحياة المبكرة: الأطفال اللي بيتولدوا لآباء عندهم سكري نوع أول عندهم خطورة أعلى شوية من الأطفال اللي بيتولدوا لأمهات مصابات، والسبب غير معروف، وربما متعلق بالتحمل المناعي للأم. والاختلاف الجغرافي كمان بيلفت للنفوذ البيئي: الأطفال في منطقة كاريليا الروسية عندهم حدوث أقل بكتير من الأطفال في فنلندا المجاورة رغم تشابه الخلفية الوراثية، وده أدى لفرضية النظافة، الـ <span class=\"tm\">Hygiene Hypothesis</span>، اللي بتقول إن قلة التعرض المبكر للميكروبات ممكن تزود أمراض المناعة الذاتية، مع إن نمط الحياة والعوامل الاجتماعية والاقتصادية واختلافات الميكروبيوم كمان بتلعب دور.</p>\n<h4 class=\"sh\">العدوى الفيروسية والتطعيم والتغذية</h4>\n<ul><li>العدوى الفيروسية ممكن تشتغل كمحفز لتنشيط المناعة والمناعة الذاتية، ودراسات كتير بتربط الفيروسات المعوية، وخصوصا كوكساكي بي، بتحول المصل لأجسام مضادة للجزر وبالتقدم لسكري سريري، والبحث الحالي في الدول الاسكندنافية بطور تطعيم ضد كوكساكي بي كاستراتيجية وقائية.</li><li>كوفيد-19: بعض الدراسات ذكرت زيادة في سكري النوع الأول الجديد أثناء الجائحة، ودراسات تانية ملقيتش أي ارتباط.</li><li>التطعيم في الطفولة: مفيش دليل بيدعم إن التطعيمات بتزود خطر سكري النوع الأول.</li><li>العوامل الغذائية: البحث اتعمل في تغذية الرضع في وقت مبكر، لكن مفيش استراتيجية غذائية وقائية ثابتة.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>العامل</th><th>الدليل الحالي</th></tr></thead><tbody><tr><td>حليب البقر</td><td>التعرض المبكر أو العالي مش بيزود خطر سكري النوع الأول.</td></tr><tr><td>فيتامين د</td><td>الدراسات متعارضة، والمكملات مش بتحافظ على وظيفة خلايا بيتا في السكري الجديد.</td></tr><tr><td>توقيت الأطعمة الصلبة والجلوتين والحبوب</td><td>مفيش تأثير ثابت على تكوين الأجسام المضادة الذاتية أو السكري.</td></tr></tbody></table></div>\n<p>ولذلك إرشادات تغذية الرضع الروتينية لسه من غير تغيير للأطفال المعرضين للخطر.</p>\n<h4 class=\"sh\">مثبطات نقاط التفتيش المناعية</h4>\n<p>علاجات السرطان زي الـ <span class=\"tm\">anti-CTLA-4</span> والـ <span class=\"tm\">anti-PD-1/PD-L1</span> ممكن تسبب أحداث جانبية مناعية، الـ <span class=\"tm\">immune-related adverse events (irAEs)</span>، ومنها سكري نوع أول مناعي ذاتي، وغالبا بيظهر على شكل <span class=\"tm\">DKA</span>، والتهاب مناعي للغدة الدرقية، والتهاب للغدة الكظرية. وده مثال سريري واضح على إن اضطراب تنظيم المناعة ممكن يحفز مناعة ذاتية ضد خلايا بيتا بشكل مباشر.</p>\n<h4 class=\"sh\">الارتباط بأمراض مناعة ذاتية تانية</h4>\n<div class=\"tw\"><table><thead><tr><th>الحالة</th><th>ملاحظات</th></tr></thead><tbody><tr><td>مرض الغدة الدرقية المناعي الذاتي</td><td>أجسام مضادة للغدة الدرقية في أكتر من 25%، والحدوث مدى الحياة 10-25%، وأعلى في الإناث.</td></tr><tr><td>الداء البطني (حساسية القمح)</td><td>أجسام مضادة للترانسجلوتاميناز في حوالي 10%، وحوالي نصهم هيكون عندهم داء بطني مؤكد بالخزعة، مع قابلية وراثية مشتركة زي <span class=\"tm\">CTLA4</span> / <span class=\"tm\">PTPN2</span>.</td></tr></tbody></table></div>\n<p>والفحص الروتيني للحالتين موصى به.</p>\n<h4 class=\"sh\">المناعة الذاتية والأجسام المضادة للجزر</h4>\n<ul><li>بعد فقدان التحمل، الجهاز المناعي بيكوّن أجسام مضادة ذاتية بتستهدف بروتينات خلايا بيتا.</li><li>وجود جسمين مضادين أو أكتر إيجابيين بيتنبأ بقوة بالتقدم لسكري سريري.</li><li>الأجسام المضادة علامات على المناعة الذاتية، مش السبب الرئيسي لتدمير الخلايا.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>الجسم المضاد</th><th>المستضد المستهدف</th><th>ملاحظات</th></tr></thead><tbody><tr><td><span class=\"tm\">IAA</span></td><td>الأنسولين</td><td>بيظهر مبكرا، وخصوصا في الأطفال الصغار.</td></tr><tr><td><span class=\"tm\">GAD65</span></td><td>إنزيم نازع كربوكسيل حمض الجلوتاميك</td><td>شائع في المراهقين والبالغين.</td></tr><tr><td><span class=\"tm\">IA-2</span></td><td>بروتين مرتبط بفوسفاتاز التيروزين</td><td>بيتنبأ بتقدم أسرع.</td></tr><tr><td><span class=\"tm\">ZnT8</span></td><td>ناقل الزنك 8</td><td>بيساعد في تحديد الحالات اللي تطلع سلبية للأجسام المضادة.</td></tr></tbody></table></div>\n<h4 class=\"sh\">تدمير خلايا بيتا بوساطة المناعة</h4>\n<p>التدمير الفعلي بيتم أساسا بواسطة خلايا تي:</p>\n<ul><li><span class=\"tm\">CD8+ cytotoxic T cells</span> بتقتل خلايا بيتا مباشرة.</li><li><span class=\"tm\">CD4+ helper T cells</span> بتضخم تنشيط المناعة.</li><li>خلايا بي بتعرض المستضدات وبتقوي المناعة الذاتية.</li><li>البلاعم والسيتوكينات بتزود الالتهاب في الجزر.</li></ul>\n<p>والارتشاح الالتهابي ده اسمه <span class=\"tm\">insulitis</span>، والنتيجة فقد تقدمي لخلايا بيتا، ونقص إفراز الأنسولين، وارتفاع سكر الدم.</p>\n<h4 class=\"sh\">مراحل تقدم المرض</h4>\n<div class=\"tw\"><table><thead><tr><th>المرحلة</th><th>الأجسام المضادة</th><th>مستوى الجلوكوز</th><th>الأعراض</th></tr></thead><tbody><tr><td><b>Stage 1</b></td><td>إيجابية</td><td>طبيعي</td><td>مفيش</td></tr><tr><td><b>Stage 2</b></td><td>إيجابية</td><td>مضطرب</td><td>مفيش</td></tr><tr><td><b>Stage 3</b></td><td>إيجابية</td><td>عالي، يعني سكري</td><td>الأعراض موجودة</td></tr></tbody></table></div>\n<p>وده بيفسر ليه العملية المناعية بتبدأ سنين قبل التشخيص، وليه فحص الأقارب ممكن يحدد المرض قبل الأعراض.</p>\n<h4 class=\"sh\">الصورة السريرية</h4>\n<p>سكري النوع الأول ممكن يظهر بأنماط سريرية مختلفة، من بداية كلاسيكية بأعراض واضحة ل discovery صامت أو عرضي، والتعرف السريع على الأنماط دي مهم لمنع التدهور الأيضي وتسهيل العلاج المبكر.</p>\n<div class=\"tw\"><table><thead><tr><th>نمط البداية</th><th>الملامح</th></tr></thead><tbody><tr><td><b>Classic New-Onset T1DM</b></td><td>كثرة التبول والعطش وفقدان الوزن مع ارتفاع السكر ووجود كيتونات في الدم أو البول.</td></tr><tr><td><b>Diabetic Ketoacidosis (DKA)</b></td><td>ارتفاع سكر مع حماض وكيتوزيس، وغالبا أول ظهور في الأطفال الأصغر.</td></tr><tr><td><b>Silent (Asymptomatic) Discovery</b></td><td>اكتشاف عرضي لارتفاع السكر في أطفال بدون أعراض، وغالبا بسبب فحص العائلة.</td></tr></tbody></table></div>\n<h4 class=\"sh\">١. البداية الكلاسيكية: ارتفاع السكر بدون حماض</h4>\n<p>ده أكتر نمط شيوعا في الأطفال، والبداية عادة تحت حادة، والعيانين بيبانوا متعبين شوية بشكاوى غامضة زي الإجهاد أو فقدان الوزن.</p>\n<ul><li><b>كثرة التبول، الـ <span class=\"tm\">polyuria</span></b>: بتحصل لما سكر الدم يتعدى 180 ملجم/دل، يعني 10 ملليمول/لتر، ويتجاوز عتبة الجلوكوز الكلوية، وبيؤدي لظهور جلوكوز في البول، الـ <span class=\"tm\">glycosuria</span>، وإدرار أسموزي، ونقص حجم الدم. وممكن تظهر على شكل تبول ليلي أو تبول لا إرادي في الأطفال اللي اتعلموا الحمام، وفي الرضع على شكل حفاضات مبللة كتير أو ثقيلة.</li><li><b>كثرة العطش، الـ <span class=\"tm\">polydipsia</span></b>: ثانوية لزيادة أسموزية الدم بسبب ارتفاع السكر ونقص حجم الدم، mechanism العطش بيعوض الجفاف، مع إن علامات زي جفاف الغشاء المخاطي ممكن تكون خفية.</li><li><b>فقدان الوزن</b>: ناتج عن فقد السوائل والحالة التقويضية، ونقص الأنسولين بيقلل استخدام الجلوكوز ويزود تكسر الدهون والعضلات، وفي الأول الشهية بتزيد لكن الكيتوزيس والغثيان بعدها بيكبتوا الجوع.</li></ul>\n<p>وفي معظم الحالات الأعراض بتتطور خلال أسبوع أو أسبوعين، ومتوسط المدة قبل التشخيص حوالي 10 أيام، وكثرة التبول والعطش موجودة في أكتر من 90% من الحالات، وفقدان الوزن في حوالي 50%.</p>\n<p>ومن العلامات المبكرة التانية: عدوى فطرية في المنطقة المحيطة بالشرج، وخصوصا في الأطفال الصغار والبنات، واضطرابات بصرية بسبب تغيرات أسموزية في العدسة والسائل الزجاجي، والمياه البيضاء، الـ <span class=\"tm\">cataracts</span>، وهي نادرة لكن ممكنة في ارتفاع السكر المطول، وأكتر شيوعا في الإناث الأكبر سنا واللي عندهم <span class=\"tm\">HbA1c</span> أعلى.</p>\n<h4 class=\"sh\">٢. الحماض الكيتوني السكري (DKA)</h4>\n<p>الـ <span class=\"tm\">DKA</span> حالة طارئة استقلابية شديدة، وبتتميز بارتفاع سكر الدم والكيتوزيس والحماض الاستقلابي. mechanism: نقص مطلق أو نسبي في الأنسولين، وزيادة الهرمونات المضادة للتنظيم زي الجلوكاجون cortisol وهرمون النمو adrenaline وده بيزود إنتاج الجلوكوز في الكبد وتكسير الدهون، فتتكون الأجسام الكيتونية، مع زيادة اللاكتات، وده بيؤدي للحماض، ونقص دخول الجلوكوز للعضلات والدهون مع زيادة التكسر، والجفاف ونقص حجم الدم من فقد السوائل والشوارد في البول.</p>\n<ul><li><b>الوبائيات</b>: بيحصل في حوالي 30% من الأطفال المشخصين حديثا بسكري النوع الأول، وأكتر شيوعا في الأطفال أقل من 6 سنين، وفي الخلفيات الاجتماعية والاقتصادية المنخفضة، وفي الأطفال أقل من 3 سنين أكتر من نصهم بيجوا بالـ DKA عند البداية.</li><li><b>الصورة السريرية</b>: نفس الأعراض الأساسية مع رائحة فاكهية في النفس من الأسيتون، ونعاس أو خمول أو تشوش، وقيء وألم في البطن ممكن يحاكي التهاب المعدة والأمعاء. والـ DKA ممكن يتشخص غلط كمرض قيء حاد لأن كثرة التبول ممكن تخفي علامات الجفاف المعتادة.</li><li><b>خطوط الإدارة</b>: دخول المستشفى، وإعادة الترطيب وتصحيح الشوارد، وعلاج بالأنسولين، ويفضل بالتسريب الوريدي.</li></ul>\n<h4 class=\"sh\">٣. الصورة الصامتة أو بدون أعراض</h4>\n<ul><li>بتحصل قبل ظهور الأعراض في الأطفال اللي تحت المتابعة بسبب تاريخ عائلي.</li><li>بيتم تشخيصها بقياس الجلوكوز الروتيني أو فحص الأجسام المضادة.</li><li>بتتصنف كمرحلة أولى أو تانية حسب معايير الـ <span class=\"tm\">ISPAD</span>.</li><li>وبيتأكد التشخيص باستخدام عتبات الجلوكوز المعتادة.</li></ul>\n<h4 class=\"sh\">٤. فئات خاصة</h4>\n<ul><li><b>الرضع</b>: ارتفاع السكر في الرضاعة ممكن يدل على سكري وليدي، وهو وراثي أكتر منه مناعي ذاتي، وسببه طفرات بتأثر على تطور البنكرياس أو وظيفة خلايا بيتا.</li><li><b>الأطفال الصغار أقل من 6 سنين</b>: أكتر عرضة للجفاف والـ DKA بسبب قدرة محدودة على التعبير عن العطش، وتأخر التعرف على كثرة التبول والعطش وخصوصا مع الحفاضات، وفوات التشخيص بسبب أعراض غير نوعية زي الإجهاد وألم البطن. والعدوى الفطرية المتكررة أو المستمرة، وخصوصا في منطقة الحفاض، علامة تشخيصية مهمة. والحالة دي بتحتاج درجة عالية من الشك، فلازم تقيس سكر الدم وسكر البول في أي طفل عنده جفاف أو مرض غير مفسر.</li></ul>\n<h4 class=\"sh\">ملخص النقاط الأساسية</h4>\n<div class=\"tw\"><table><thead><tr><th>الملامح</th><th>البداية الكلاسيكية</th><th>الـ DKA</th><th>الصامت أو العرضي</th></tr></thead><tbody><tr><td><b>الأعراض</b></td><td>كثرة تبول وعطش وفقدان وزن</td><td>كثرة تبول مع قيء وخمول ورائحة فاكهية</td><td>مفيش</td></tr><tr><td><b>الجلوكوز</b></td><td>أكبر من 180 ملجم/دل</td><td>أكبر من 250 ملجم/دل</td><td>مرتفع</td></tr><tr><td><b>الكيتونات</b></td><td>موجبة أو متغيرة</td><td>موجبة بقوة</td><td>غالبا غايبة</td></tr><tr><td><b>الحماض</b></td><td>مفيش</td><td>موجود</td><td>مفيش</td></tr><tr><td><b>الخطورة</b></td><td>تشخيص خارجي</td><td>طارئة</td><td>اكتشاف روتيني</td></tr></tbody></table></div>",
      "questions": [
        {
          "q": "إيه أقوى ارتباط وراثي في سكري النوع الأول؟",
          "opts": [
            "A. منطقة HLA على الكروموسوم 6.",
            "B. جين HNF1A.",
            "C. الكروموسوم 21.",
            "D. جين KCNJ11."
          ],
          "ans": "A",
          "why": "الفصل بيقول أقوى ارتباط وراثي في سكري النوع الأول موجود في منطقة الـ HLA على الكروموسوم 6، والجينات دي بتنظم عرض المستضدات لخلايا تي، وأليل HLA-DR3 وHLA-DR4 بيرفعوا الخطورة، أما HLA-DQ6 فبيدي حماية.",
          "others": [
            "B — ده في MODY.",
            "C — ده في متلازمة داون.",
            "D — ده في السكري الوليدي."
          ]
        },
        {
          "q": "عند سكر دم 200 ملجم/دل، ليه بيحصل كثرة تبول؟",
          "opts": [
            "A. لأن السكر بيتعدى عتبة الكلوية فيظهر في البول ويعمل إدرار أسموزي.",
            "B. لأن الأنسولين بيزود إفراز الماء.",
            "C. بسبب زيادة إفراز الألدوستيرون.",
            "D. بسبب الالتهاب المثاني."
          ],
          "ans": "A",
          "why": "الفصل بيقول كثرة التبول بتحصل لما سكر الدم يتعدى 180 ملجم/دل، يعني 10 ملليمول/لتر، ويتجاوز عتبة الجلوكوز الكلوية، وبيؤدي لظهور الجلوكوز في البول وإدرار أسموزي ونقص حجم الدم.",
          "others": [
            "B — نقص الأنسولين هو السبب.",
            "C — مش ده mechanism.",
            "D — مش مذكور."
          ]
        },
        {
          "q": "إيه معنى وجود جسمين مضادين أو أكتر للجزر؟",
          "opts": [
            "A. بيتنبأ بقوة بالتقدم لسكري سريري.",
            "B. معناه إن الطفل عنده سكري ثانوي.",
            "C. معناه إن الأنسولين لسه كافي.",
            "D. معناه إن HLA-DQ6 موجود."
          ],
          "ans": "A",
          "why": "الفصل بيقول إن وجود جسمين مضادين أو أكتر إيجابيين بيتنبأ بقوة بالتقدم لسكري سريري، والأجسام المضادة علامات على المناعة الذاتية مش السبب الرئيسي لتدمير الخلايا.",
          "others": [
            "B — مش علاقة بالسكري الثانوي.",
            "C — مش استنتاج من الأجسام المضادة.",
            "D — DQ6 وقائي."
          ]
        },
        {
          "q": "مين بيدمر خلايا بيتا فعليا؟",
          "opts": [
            "A. خلايا تي السامة CD8+ مباشرة، وخلايا تي المساعدة CD4+ بتضخم التنشيط.",
            "B. الأجسام المضادة لوحدها.",
            "C. خلايا بيتا نفسها.",
            "D. الخلايا الدهنية."
          ],
          "ans": "A",
          "why": "الفصل بيقول التدمير الفعلي بيتم أساسا بواسطة خلايا تي: خلايا CD8+ السامة بتقتل خلايا بيتا مباشرة، وخلايا CD4+ المساعدة بتضخم تنشيط المناعة، وخلايا بي بتعرض المستضدات وتقوي المناعة الذاتية، والبلاعم والسيتوكينات بتزود الالتهاب في الجزر، والارتشاح ده اسمه insulitis.",
          "others": [
            "B — الأجسام المضادة علامات مش السبب الرئيسي.",
            "C — هي الهدف مش الفاعل.",
            "D — مش مذكورة."
          ]
        },
        {
          "q": "في المرحلة التانية من تقدم المرض، إيه اللي متوقع؟",
          "opts": [
            "A. أجسام مضادة إيجابية وخلل في الجلوكوز بدون أعراض.",
            "B. جلوكوز عالي وأعراض واضحة.",
            "C. مفيش أجسام مضادة وجلوكوز طبيعي.",
            "D. حماض كيتوني."
          ],
          "ans": "A",
          "why": "جدول المراحل في الفصل: المرحلة الأولى أجسام مضادة إيجابية وجلوكوز طبيعي وبدون أعراض، والتانية أجسام مضادة إيجابية وجلوكوز مضطرب وبدون أعراض، والتالتة أجسام مضادة إيجابية وجلوكوز عالي يعني سكري مع أعراض.",
          "others": [
            "B — دي المرحلة التالتة.",
            "C — مش مرحلة من الجدول.",
            "D — الحماض علامة سريرية مش مرحلة في الجدول."
          ]
        },
        {
          "q": "عيان DKA، إيه ملامح الصورة السريرية المميزة؟",
          "opts": [
            "A. رائحة فاكهية في النفس وقيء وألم بطن وخمول.",
            "B. أعراض بولية بس.",
            "C. ارتفاع ضغط الدم والصداع.",
            "D. طفح جلدي."
          ],
          "ans": "A",
          "why": "الفصل بيقول الصورة السريرية للـ DKA هي الأعراض الأساسية مع رائحة فاكهية في النفس من الأسيتون، ونعاس أو خمول أو تشوش، وقيء وألم في البطن ممكن يحاكي التهاب المعدة والأمعاء، وممكن يتشخص غلط كمرض قيء حاد لأن كثرة التبول ممكن تخفي الجفاف.",
          "others": [
            "B — دي البداية الكلاسيكية.",
            "C — دي متلازمة كون.",
            "D — مش مذكور."
          ]
        },
        {
          "q": "طفل 5 سنين عنده عدوى فطرية متكررة في منطقة الحفاض وإجهاد. إيه اللي لازم تعمله؟",
          "opts": [
            "A. تقيس سكر الدم وسكر البول.",
            "B. تصرفه مضاد فطري وتخلص.",
            "C. تستنى الأعراض الكلاسيكية.",
            "D. تعمل أشعة مقطعية للمخ."
          ],
          "ans": "A",
          "why": "الفصل بيقول في فئة الأطفال أقل من 6 سنين إن العدوى الفطرية المتكررة أو المستمرة وخصوصا في منطقة الحفاض علامة تشخيصية مهمة، والحالة بتحتاج درجة عالية من الشك، فلازم قياس سكر الدم وسكر البول في أي طفل عنده جفاف أو مرض غير مفسر.",
          "others": [
            "B — مش كفاية.",
            "C — ده تأخير خطر.",
            "D — مش مذكور."
          ]
        },
        {
          "q": "إيه الفرق في الكيتونات بين البداية الكلاسيكية والـ DKA؟",
          "opts": [
            "A. في الكلاسيكية موجبة أو متغيرة، وفي الـ DKA موجبة بقوة.",
            "B. الاتنين سالبين.",
            "C. الكلاسيكية موجبة بقوة والـ DKA سالبة.",
            "D. مفيش كيتونات في أي حالة."
          ],
          "ans": "A",
          "why": "جدول ملخص النقاط في الفصل: الكيتونات في البداية الكلاسيكية موجبة أو متغيرة، وفي الـ DKA موجبة بقوة، وفي الحالة الصامتة غالبا غايبة، والحماض مفيش في الكلاسيكية وموجود في الـ DKA.",
          "others": [
            "B — غلط.",
            "C — العكس.",
            "D — غلط."
          ]
        }
      ],
      "cards": [
        {
          "q": "سكري النوع الأول بيتنتج عن إيه؟",
          "a": "تفاعل بين القابلية الوراثية والمحفزات البيئية واضطراب تنظيم المناعة، وبيؤدي لتدمير مناعي لخلايا بيتا ونقص مطلق في الأنسولين."
        },
        {
          "q": "جينات الـ HLA في سكري النوع الأول؟",
          "a": "أقوى ارتباط وراثي في منطقة HLA على الكروموسوم 6، وأليل HLA-DR3-DQ2 وHLA-DR4-DQ8 خطورة عالية، وHLA-DQ6 وقائي، والجينات لوحدها مش سبب المرض لكنها بتجهز الجهاز المناعي لمهاجمة خلايا بيتا عند التعرض لمحفزات."
        },
        {
          "q": "فرضية النظافة؟",
          "a": "قلة التعرض المبكر للميكروبات ممكن تزود أمراض المناعة الذاتية، واتفرضت من إن الأطفال في كاريليا الروسية عندهم حدوث أقل بكتير من فنلندا المجاورة رغم تشابه الخلفية الوراثية، مع دور لنمط الحياة والعوامل الاجتماعية والميكروبيوم."
        },
        {
          "q": "الفيروسات والتطعيم والتغذية في سكري النوع الأول؟",
          "a": "الفيروسات المعوية وخصوصا كوكساكي بي مرتبطة بتحول المصل لأجسام مضادة للجزر والتقدم لسكري، وفيه بحث على تطعيم ضد كوكساكي بي، وكوفيد-19 الدراسات متعارضة، ومفيش دليل إن التطعيمات بتزود الخطر، ومفيش استراتيجية غذائية وقائية ثابتة، وحليب البقر مش بيزود الخطر."
        },
        {
          "q": "مثبطات نقاط التفتيش المناعية وأثرها؟",
          "a": "anti-CTLA-4 وanti-PD-1/PD-L1 ممكن تسبب أحداث جانبية مناعية، منها سكري نوع أول مناعي ذاتي غالبا بيظهر كـ DKA، والتهاب الغدة الدرقية، والتهاب الغدة الكظرية."
        },
        {
          "q": "الأجسام المضادة للجزر ومعانيها؟",
          "a": "IAA للأنسولين وبيظهر مبكرا في الأطفال الصغار، وGAD65 شائع في المراهقين والبالغين، وIA-2 بيتنبأ بتقدم أسرع، وZnT8 بيساعد في الحالات السلبية للأجسام المضادة، ووجود جسمين أو أكتر بيتنبأ بقوة بالتقدم لسكري سريري."
        },
        {
          "q": "مراحل تقدم المرض؟",
          "a": "المرحلة الأولى أجسام مضادة إيجابية وجلوكوز طبيعي وبدون أعراض، والتانية أجسام مضادة إيجابية وجلوكوز مضطرب وبدون أعراض، والتالتة جلوكوز عالي يعني سكري مع أعراض، والعملية المناعية بتبدأ سنين قبل التشخيص."
        },
        {
          "q": "أنماط البداية السريرية الثلاثة؟",
          "a": "البداية الكلاسيكية بارتفاع سكر بدون حماض، والحماض الكيتوني DKA، والاكتشاف الصامت أو العرضي."
        },
        {
          "q": "أعراض البداية الكلاسيكية وتوقيتها؟",
          "a": "كثرة التبول لما السكر يتعدى 180 ملجم/دل، وكثرة العطش بسبب زيادة الأسموزية، وفقدان الوزن بسبب فقد السوائل والتقويض، والأعراض بتتطور خلال أسبوع لأسبوعين، ومتوسط 10 أيام قبل التشخيص، وكثرة التبول والعطش في أكتر من 90% وفقدان الوزن في حوالي 50%."
        },
        {
          "q": "إدارة الـ DKA باختصار؟",
          "a": "دخول المستشفى، وإعادة الترطيب وتصحيح الشوارد، وعلاج بالأنسولين ويفضل بالتسريب الوريدي، مع العلم إن الـ DKA بيحصل في حوالي 30% من الأطفال المشخصين حديثا وأكتر في أقل من 6 سنين وأقل من 3 سنين."
        }
      ]
    }
   ]
  },
{
     "id": "abx",
     "en": "Antibiotics",
     "ar": "المضادات الحيوية",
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
    "en": "Decision",
    "ar": "القرار",
    "html": "<h4 class=\"sh\">ليه القرار صعب؟</h4>\n<p>البداية المبكرة والمناسبة للمضاد الحيوي في عيانين الـ <span class=\"tm\">sepsis</span> مرتبطة بانخفاض الوفيات. وفي المقابل، إعطاء المضادات الحيوية من غير داعي في عيانين مفيش عندهم عدوى له مضاعفات خطيرة على المدى القصير والطويل. وإرشادات الـ <span class=\"tm\">Surviving Sepsis Campaign</span> بتقدم مسار واضح لبدء المضاد الحيوي، وبيعتمد على عاملين أساسيين: شدة فشل الأعضاء، واحتمال وجود عدوى كسبب لفشل الأعضاء.</p>\n<h4 class=\"sh\">خطوة ١: هل فيه صدمة دورية؟</h4>\n<ul><li>لو الإجابة أيوه: المضاد الحيوي يبدأ فورا خلال ساعة من التعرف على الحالة.</li><li>ولو الإجابة لأ: الطبيب ينتقل للخطوة التانية.</li></ul>\n<h4 class=\"sh\">خطوة ٢: هل الـ sepsis مؤكد أو محتمل أو ممكن؟</h4>\n<ul><li>لو الـ <span class=\"tm\">sepsis</span> مؤكد أو محتمل: المضاد الحيوي يبدأ فورا خلال ساعة.</li><li>ولو الـ <span class=\"tm\">sepsis</span> ممكن، يعني مش مؤكد ولا محتمل: ممكن تنتظر وتعمل تقييم سريع للأسباب المعدية مقابل غير المعدية للمرض الحاد، والمضاد الحيوي يتعطى خلال ٣ ساعات لو استمر القلق من وجود عدوى.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>توقيت بدء المضاد الحيوي</th><th>فيه صدمة</th><th>مفيش صدمة</th></tr></thead><tbody><tr><td><b>الـ <span class=\"tm\">sepsis</span> مؤكد أو محتمل</b></td><td>إعطاء المضادات الحيوية فورا، ويفضل خلال <b class=\"num\">١</b> ساعة من التعرف</td><td>إعطاء المضادات الحيوية فورا، ويفضل خلال <b class=\"num\">١</b> ساعة من التعرف</td></tr><tr><td><b>الـ <span class=\"tm\">sepsis</span> ممكن</b></td><td>إعطاء المضادات الحيوية فورا، ويفضل خلال <b class=\"num\">١</b> ساعة من التعرف</td><td>تقييم سريع للأسباب المعدية مقابل غير المعدية، وإعطاء المضادات الحيوية خلال <b class=\"num\">٣</b> ساعات لو استمر القلق من العدوى</td></tr></tbody></table></div>\n<h4 class=\"sh\">ليه القرار لازم يكون دقيق؟</h4>\n<p>الإرشادات عملت المسار الدقيق ده لتجنب مشاكل كتير ممكن تنتج عن الوصف العشوائي للمضادات الحيوية.</p>\n<h4 class=\"sh\">أضرار المضادات الحيوية</h4>\n<ul><li><b>سمية الدواء</b>: وخصوصا سمية الكلى، وسمية الكبد، وتثبيط نخاع العظم.</li><li><b>ضعف المناعة الطبيعية</b> بسبب خلل في وظيفة الميتوكوندريا، وده بيفاقم شلل المناعة الناتج عن الـ <span class=\"tm\">sepsis</span>. ومن الآثار الناتجة عن خلل الميتوكوندريا تثبيط نشاط البلعمة في البلاعم، وتقييد نشاط الـ <span class=\"tm\">Complex II</span>.</li><li><b>تفاعلات مناعية غير متوقعة</b>، وبتتراوح من طفح دوائي حمامي بسيط لحد تفاعلات جلدية شديدة زي متلازمة ستيفنز جونسون.</li><li><b>تطور وانتقاء مسببات مرضية متعددة المقاومة</b>، الـ <span class=\"tm\">MDR</span>. والعلاج بالمضادات الحيوية بقى معروف كمحرك لعدوى الـ <span class=\"tm\">MDR</span>، وخصوصا الناتجة عن مسببات سالبة الجرام.</li><li><b>اضطراب الميكروبيوم</b>، الـ <span class=\"tm\">dysbiosis</span>، وهو عدم توازن بين البكتيريا المستوطنة والممرضة. والـ <span class=\"tm\">dysbiosis</span> بيزود خطر المرض الموضعي والجهازي، وخصوصا العدوى المكتسبة في المستشفيات، وبيساهم في تكوين جينات الـ <span class=\"tm\">MDR</span>، وبيزود خطر <span class=\"tm\">invasive candidiasis</span> والإسهال المرتبط بـ <span class=\"tm\">Clostridioides difficile</span>.</li></ul>\n<h4 class=\"sh\">عوامل خطر أضرار المضادات الحيوية</h4>\n<ul><li><b>الإعطاء المبكر للمضادات الحيوية واسعة المدى</b> في عيانين بعدوى غير معقدة أو اللي مفيش عندهم عدوى بكتيرية أصلا.</li><li><b>الإطالة المفرطة للعلاج</b>، وفيه نداءات للتخلي عن مفهوم \"المدة الثابتة للمضاد الحيوي\" والاتجاه لنهج فردي لمدة العلاج.</li><li><b>استخدام تركيبات من المضادات الحيوية</b> من غير دواعي حقيقية، زي توسيع التغطية في العدوى الشديدة أو الحصول على تأثير تآزري.</li></ul>",
    "questions": [
      {
        "q": "عيان عنده sepsis مؤكد ومفيش عنده صدمة دورية. إمتى تبدأ المضاد الحيوي؟",
        "opts": [
          "A. فورا، ويفضل خلال ساعة من التعرف.",
          "B. خلال ٣ ساعات.",
          "C. بعد نتيجة المزرعة.",
          "D. بعد ٦ ساعات."
        ],
        "ans": "A",
        "why": "الفصل بيقول لو الـ sepsis مؤكد أو محتمل، والمريض مفيش عنده صدمة، المضاد الحيوي يبدأ فورا ويفضل خلال ساعة من التعرف، والجدول بيأكد نفس التوقيت للحالتين، فيه صدمة ومفيش صدمة.",
        "others": [
          "B — دي للحالة اللي الـ sepsis فيها ممكن بس.",
          "C — الانتظار للمزرعة مش المسار الموصوف.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إمتى تكون الـ ٣ ساعات هي التوقيت المناسب؟",
        "opts": [
          "A. لما الـ sepsis يكون ممكن، بعد تقييم سريع للأسباب، لو استمر القلق من العدوى.",
          "B. لما يكون فيه صدمة دورية.",
          "C. لما الـ sepsis مؤكد.",
          "D. في كل الحالات."
        ],
        "ans": "A",
        "why": "الفصل بيقول لو الـ sepsis ممكن، يعني مش مؤكد ولا محتمل، ممكن تنتظر وتعمل تقييم سريع للأسباب المعدية مقابل غير المعدية، والمضاد الحيوي يتعطى خلال ٣ ساعات لو استمر القلق من وجود عدوى.",
        "others": [
          "B — مع الصدمة التوقيت ساعة.",
          "C — المؤكد ساعة.",
          "D — غلط."
        ]
      },
      {
        "q": "إيه العاملان الأساسيان اللي بيبني عليهم قرار بدء المضاد الحيوي حسب إرشادات الـ Surviving Sepsis؟",
        "opts": [
          "A. شدة فشل الأعضاء، واحتمال وجود عدوى كسبب لفشل الأعضاء.",
          "B. العمر ووظائف الكلى.",
          "C. نتيجة الأشعة وعدد كرات الدم البيضاء.",
          "D. درجة الحرارة وضغط الدم."
        ],
        "ans": "A",
        "why": "الفصل بيقول الإرشادات بتقدم مسار واضح لبدء المضاد الحيوي، وبيعتمد على عاملين أساسيين: شدة فشل الأعضاء، واحتمال وجود عدوى كسبب لفشل الأعضاء.",
        "others": [
          "B — مهمين سريريا بس مش العاملين المذكورين.",
          "C — مش مذكورين.",
          "D — مش مذكورين."
        ]
      },
      {
        "q": "إزاي المضاد الحيوي بيضعف المناعة الطبيعية؟",
        "opts": [
          "A. عن طريق خلل في الميتوكوندريا بيفاقم شلل المناعة الناتج عن الـ sepsis.",
          "B. عن طريق قتل كرات الدم البيضاء مباشرة.",
          "C. عن طريق تثبيط الأجسام المضادة.",
          "D. عن طريق تقليل إنتاج cortisol."
        ],
        "ans": "A",
        "why": "الفصل بيقول إن ضعف المناعة الطبيعية بيحصل بسبب خلل في وظيفة الميتوكوندريا، وده بيفاقم شلل المناعة الناتج عن الـ sepsis، ومن الآثار الناتجة تثبيط نشاط البلعمة في البلاعم وتقييد نشاط الـ Complex II.",
        "others": [
          "B — مش مذكور.",
          "C — مش مذكور.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه المقصود بالـ dysbiosis؟",
        "opts": [
          "A. عدم توازن بين البكتيريا المستوطنة والممرضة.",
          "B. عدوى بكتيرية في الدم.",
          "C. مقاومة المضادات الحيوية.",
          "D. نقص المناعة المكتسب."
        ],
        "ans": "A",
        "why": "الفصل بيقول إن الـ dysbiosis هو عدم توازن بين البكتيريا المستوطنة والممرضة، وبيزود خطر المرض الموضعي والجهازي وخصوصا العدوى المكتسبة في المستشفيات، وبيساهم في تكوين جينات الـ MDR، وبيزود خطر invasive candidiasis والإسهال المرتبط بـ Clostridioides difficile.",
        "others": [
          "B — دي تجرثم الدم.",
          "C — دي الـ MDR.",
          "D — مش ده التعريف."
        ]
      },
      {
        "q": "أي مجموعة من الأضرار دي مذكورة في الفصل كأضرار للمضادات الحيوية؟",
        "opts": [
          "A. سمية كلوية وكبدية وتثبيط نخاع العظم.",
          "B. ارتفاع ضغط الدم والسكر.",
          "C. هشاشة العظام والأنيميا فقط.",
          "D. اعتلال الشبكية."
        ],
        "ans": "A",
        "why": "الفصل بيقول سمية الدواء وخصوصا سمية الكلى وسمية الكبد وتثبيط نخاع العظم، ومعاها ضعف المناعة الطبيعية، والتفاعلات المناعية، ومقاومة الأدوية المتعددة، واضطراب الميكروبيوم.",
        "others": [
          "B — مش مذكورة.",
          "C — مش مذكورة كده.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه من العوامل دي بيعتبر عامل خطر لأضرار المضادات الحيوية؟",
        "opts": [
          "A. استخدام تركيبات من المضادات الحيوية من غير دواعي حقيقية.",
          "B. استخدام جرعة مناسبة للمدة المناسبة.",
          "C. استخدام مضاد حيوي ضيق المدى في عدوى مؤكدة.",
          "D. الزرع المبكر."
        ],
        "ans": "A",
        "why": "الفصل بيعدد عوامل الخطر: الإعطاء المبكر للمضادات واسعة المدى في عدوى غير معقدة أو من غير عدوى بكتيرية، والإطالة المفرطة للعلاج، واستخدام التركيبات من غير دواعي حقيقية زي توسيع التغطية في العدوى الشديدة أو التأثير التآزري.",
        "others": [
          "B — دي ممارسة سليمة.",
          "C — مش عامل خطر.",
          "D — ممارسة سليمة."
        ]
      },
      {
        "q": "في عيان مصاب بصدمة دورية وسبق له لقيط الأمعاء، إيه أول قرار في مسار المضاد الحيوي؟",
        "opts": [
          "A. هل فيه صدمة دورية، ولو أيوه يبدأ فورا خلال ساعة.",
          "B. هل الـ sepsis ممكن.",
          "C. انتظار المزرعة.",
          "D. تقييم الأسباب غير المعدية أولا."
        ],
        "ans": "A",
        "why": "الخطوة الأولى في المسار هي السؤال: هل فيه صدمة دورية؟ ولو الإجابة أيوه، المضاد الحيوي يبدأ فورا خلال ساعة من التعرف على الحالة، ولو لأ ينتقل الطبيب للخطوة التانية.",
        "others": [
          "B — دي الخطوة التانية.",
          "C — مش الخطوة الأولى.",
          "D — دي في حالة الـ sepsis الممكن."
        ]
      }
    ],
    "cards": [
      {
        "q": "ليه القرار الدقيق في المضاد الحيوي مهم؟",
        "a": "لأن البدء المبكر والمناسب في الـ sepsis بيقلل الوفيات، ولأن إعطاء المضادات من غير داعي في غير المصابين بعدوى له مضاعفات خطيرة قصيرة وطويلة المدى."
      },
      {
        "q": "خطوتين قرار بدء المضاد الحيوي؟",
        "a": "الخطوة الأولى: هل فيه صدمة دورية؟ لو أيوه يبدأ فورا خلال ساعة. الخطوة التانية: هل الـ sepsis مؤكد أو محتمل أو ممكن؟ المؤكد والمحتمل يبدأ خلال ساعة، والممكن ينتظر تقييم سريع ويبدأ خلال ٣ ساعات لو استمر القلق من العدوى."
      },
      {
        "q": "جدول التوقيت باختصار؟",
        "a": "مع الصدمة: المضادات فورا ويفضل خلال ساعة في الحالتين مؤكد أو محتمل وممكن. من غير صدمة: ساعة لو مؤكد أو محتمل، وتقييم سريع ثم ٣ ساعات لو ممكن والقلق من العدوى مستمر."
      },
      {
        "q": "سمية المضادات الحيوية؟",
        "a": "سمية كلوية وسمية كبدية وتثبيط نخاع العظم."
      },
      {
        "q": "إزاي المضاد الحيوي بيضعف المناعة الطبيعية؟",
        "a": "بخلل في الميتوكوندريا بيفاقم شلل المناعة الناتج عن الـ sepsis، ومن آثاره تثبيط نشاط البلعمة في البلاعم وتقييد نشاط Complex II."
      },
      {
        "q": "التفاعلات المناعية غير المتوقعة؟",
        "a": "بتتراوح من طفح دوائي حمامي بسيط لحد تفاعلات جلدية شديدة زي متلازمة ستيفنز جونسون."
      },
      {
        "q": "دور المضادات الحيوية في المقاومة؟",
        "a": "العلاج بالمضادات بقى معروف كمحرك لعدوى المسببات متعددة المقاومة MDR، وخصوصا سالبة الجرام."
      },
      {
        "q": "الـ dysbiosis وأثره؟",
        "a": "عدم توازن بين البكتيريا المستوطنة والممرضة، بيزود خطر المرض الموضعي والجهازي وخصوصا عدوى المستشفيات، وبيساهم في جينات الـ MDR، وبيزود خطر داء المبيعات الغازي والإسهال المرتبط بـ Clostridioides difficile."
      },
      {
        "q": "عوامل خطر أضرار المضادات؟",
        "a": "الإعطاء المبكر لواسعة المدى في عدوى غير معقدة أو من غير عدوى بكتيرية، والإطالة المفرطة للعلاج، والتركيبات من غير دواعي حقيقية."
      },
      {
        "q": "إيه البديل المقترح لمفهوم المدة الثابتة للمضاد الحيوي؟",
        "a": "نهج فردي لمدة العلاج، بدل المدة الثابتة للجميع."
      }
    ],
    "audio": {
      "src": "audio/abx-ch1.mp3",
      "dur": "3:50",
      "title": "1. Decision",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch2",
    "n": 2,
    "en": "Drug selection for empirical treatment",
    "ar": "اختيار الدواء للعلاج التجريبي",
    "html": "<h4 class=\"sh\">قواعد اختيار المضاد الحيوي</h4>\n<p>اختيار المضاد الحيوي عامل أساسي في نجاح العلاج، واستراتيجية أي عدوى بتبني على أربع أسئلة: هل الدواء بينفذ للنسيج المستهدف بشكل كافي؟ وهل بيغطي المسبب المرضي؟ وهل نستخدم دواء واحد ولا أكتر؟ وهل لازم نغطي أنواع خاصة زي الـ <span class=\"tm\">MRSA</span> والـ <span class=\"tm\">MDR</span> والفطريات؟</p>\n<h4 class=\"sh\">أولا: نفاذية الدواء لمكان العدوى</h4>\n<p>نفاذية الدواء وفعاليته في مكان العدوى بتعتمد على خصائص النسيج وخصائص الدواء.</p>\n<p><b>خصائص النسيج</b>: العوامل النسيجية اللي بتحدد النفاذية هي وجود أغشية متخصصة ودرجة التوعية الدموية. فالأنسجة اللي فيها حواجز مهمة أمام نفاذ الدواء هي الـ <span class=\"tm\">CNS</span> والرئتين، والأنسجة اللي بيتم الوصول لها بسهولة هي مجرى الدم والجهاز البولي. ولذلك في عدوى الـ <span class=\"tm\">CNS</span> والرئتين لازم ننتبه لنوع المضاد الحيوي، والجرعة تكون كافية لتحقيق تركيز مناسب في مكان العدوى.</p>\n<p><b>خصائص الدواء</b>: تلات عوامل بتأثر على النفاذية للأنسجة: الوزن الجزيئي، وكل ما كان أقل كل ما زادت النفاذية، والارتباط بالبروتين، وكل ما كان أقل كل ما زادت النفاذية، والذوبان في الدهون.</p>\n<h4 class=\"sh\">الدهني مقابل المائي: التوزيع والنفاذية والإخراج</h4>\n<div class=\"tw\"><table><thead><tr><th>المقارنة</th><th>المضادات الذهنية (<span class=\"tm\">Lipid-soluble</span>)</th><th>المضادات المائية (<span class=\"tm\">Water-soluble</span>)</th></tr></thead><tbody><tr><td>حجم التوزيع</td><td>كبير</td><td>صغير</td></tr><tr><td>النفاذية للأنسجة</td><td>جيدة</td><td>ضعيفة</td></tr><tr><td>مستوى الدم</td><td>منخفض</td><td>عالي</td></tr><tr><td>الفعالية</td><td>عدوى الأنسجة الرخوة</td><td>عدوى مجرى الدم</td></tr><tr><td>الإخراج</td><td>عن طريق الكبد والصفراء</td><td>عن طريق الكلى والبول</td></tr><tr><td>تعديل الجرعة</td><td>في ضعف الكبد</td><td>في ضعف الكلى</td></tr><tr><td>مثال على الاستخدام</td><td>التهاب القنوات المرارية</td><td>عدوى الجهاز البولي</td></tr></tbody></table></div>\n<p>وبالتالي المضادات الدهنية بتتعاطى بجرعات أقل في ضعف الكبد مش الكلى، والمائية بالعكس.</p>\n<h4 class=\"sh\">فئات المضادات حسب الذوبان</h4>\n<div class=\"tw\"><table><thead><tr><th>الفئة</th><th>الأمثلة</th></tr></thead><tbody><tr><td>مائية</td><td>الـ <span class=\"tm\">beta-lactams</span>، والـ <span class=\"tm\">aminoglycosides</span>، والـ <span class=\"tm\">glycopeptides</span>، والـ <span class=\"tm\">linezolid</span>، والـ <span class=\"tm\">colistin</span></td></tr><tr><td>دهنية</td><td>الـ <span class=\"tm\">fluoroquinolones</span>، والـ <span class=\"tm\">macrolides</span>، والـ <span class=\"tm\">lincosamides</span>، والـ <span class=\"tm\">tigecycline</span></td></tr></tbody></table></div>\n<ul><li><b><span class=\"tm\">quinolones</span></b> دهنية، فبتوصل لتركيز عالي في كل الأنسجة.</li><li><b><span class=\"tm\">aminoglycosides</span></b> مائية، فنفاذيتها ضعيفة للأماكن الشائعة للعدوى زي الرئتين.</li><li><b>الـ beta-lactam</b> مائية، لكن نافذتها العلاجية مواتية وبتسمح بجرعات عالية، وده بيدي نفاذية نسيجية جيدة وخصوصا في العيانين اللي عندهم تغير في حجم التوزيع زي الـ <span class=\"tm\">sepsis</span>.</li></ul>\n<p><b>ملاحظة مهمة</b>: وجود الالتهاب بيزود توزيع الدواء في الأنسجة لأن حواجز الأنسجة والدم بتصبح أكثر نفاذية، زي زيادة نفاذ الـ beta-lactam للسائل النخاعي في التهاب السحايا.</p>\n<h4 class=\"sh\">القرار حسب النفاذية، ونفاذية الرئة</h4>\n<ul><li>لو الدواء نفاذيته جيدة للنسيج المستهدف: نستخدم الجرعة والطريق المعتادين.</li><li>ولو نفاذيته ضعيفة: نستخدم دواء تاني، أو جرعات أعلى، أو طرق بديلة زي الطريق المستنشق للأدوية ضعيفة النفاذ للبطانة الظهارية للرئة، والطريق داخل القراب لعدوى الـ <span class=\"tm\">CNS</span>.</li></ul>\n<p>ونفاذية الرئة بتتقاس عند الـ <span class=\"tm\">epithelial lining fluid</span>، وهو أقرب مكان قابل للقياس بتتراكم فيه البكتيريا. وللوصول له لازم الدواء يعبر حاجز الحويصلات والشعيرات. والأدوية الدهنية زي <span class=\"tm\">macrolides / quinolones</span> بتعبر الحاجز كويس وبتوصل لتركيز جيد في السائل الظهاري، بنسبة أكبر من أو تساوي واحد بالنسبة للدم، أما المائية زي الـ beta-lactam فتركيزها غالبا غير كافي، ولازم جرعات عالية لتحقيق تأثير علاجي.</p>\n<h4 class=\"sh\">ثانيا: هل الدواء بيغطي المسبب؟</h4>\n<p>الإجابة على السؤال ده محتاجة فهم تلات حاجات: فئات المسببات، وفئات المضادات الحيوية، وطيف الدواء.</p>\n<p><b>فئات المسببات</b>: أشهر فئات البكتيريا هي موجبة الجرام، وسالبة الجرام، وغير النمطية، واللاهوائية. وداخل كل فئة بتترتب الكائنات حسب مقاومتها للمضادات.</p>\n<div class=\"tw\"><table><thead><tr><th>التدرج</th><th>موجبة الجرام</th><th>سالبة الجرام</th></tr></thead><tbody><tr><td>أقل مقاومة</td><td>الـ <span class=\"tm\">enterococci</span>، والـ <span class=\"tm\">streptococci</span>، والـ <span class=\"tm\">MSSA</span></td><td>الـ <span class=\"tm\">SPICE</span>، يعني <span class=\"tm\">Serratia</span> و <span class=\"tm\">Providencia</span> والـ <span class=\"tm\">Proteus</span> و <span class=\"tm\">Citrobacter</span> و <span class=\"tm\">Enterobacter</span></td></tr><tr><td>أكثر مقاومة</td><td>الـ <span class=\"tm\">MRSA</span></td><td>الـ <span class=\"tm\">PSAR</span> والـ <span class=\"tm\">ESBL</span></td></tr><tr><td>مقاومة شديدة</td><td>الـ <span class=\"tm\">VRE</span>، يعني <span class=\"tm\">vancomycin-resistant Enterococcus</span></td><td>الـ <span class=\"tm\">CRE</span> والـ <span class=\"tm\">MDR Acinetobacter</span></td></tr></tbody></table></div>\n<h4 class=\"sh\">فئات المضادات الحيوية وآلية العمل</h4>\n<div class=\"tw\"><table><thead><tr><th>الفئة</th><th>النوع</th><th>الأمثلة</th></tr></thead><tbody><tr><td>مثبطات تخليق جدار الخلية</td><td>قاتل للبكتيريا (<span class=\"tm\">bactericidal</span>)</td><td>الـ beta-lactam، <span class=\"tm\">glycopeptide</span> والـ <span class=\"tm\">fosfomycin</span>، والـ <span class=\"tm\">daptomycin</span></td></tr><tr><td>محدثات تلف غشاء الخلية</td><td>قاتل للبكتيريا</td><td>المطهرات، والـ <span class=\"tm\">polymyxins</span>، والـ <span class=\"tm\">colistin</span></td></tr><tr><td>مثبطات تخليق الـ <span class=\"tm\">DNA</span></td><td>قاتل للبكتيريا</td><td><span class=\"tm\">quinolones</span></td></tr><tr><td>مثبطات تخليق الـ <span class=\"tm\">RNA</span></td><td>قاتل للبكتيريا</td><td>الـ <span class=\"tm\">rifampicin</span></td></tr><tr><td>مثبطات استقلاب الفولات</td><td>موقف للنمو (<span class=\"tm\">bacteriostatic</span>)</td><td>sulfonamides</td></tr><tr><td>مثبطات تخليق البروتين</td><td>موقف للنمو، ما عدا <span class=\"tm\">aminoglycosides</span></td><td><span class=\"tm\">aminoglycosides / macrolides</span>، والـ <span class=\"tm\">linezolid</span>، و <span class=\"tm\">tetracyclines</span> وamphenicols</td></tr></tbody></table></div>\n<p>والقاعدة: المضادات اللي بتثبط تخليق جدار الخلية أو بتلحق تلف بالجدار أو بتثبط الـ <span class=\"tm\">DNA</span> أو الـ <span class=\"tm\">RNA</span> قاتلة للبكتيريا، واللي بتثبط استقلاب الفولات أو تخليق البروتين موقفة للنمو، ما عدا <span class=\"tm\">aminoglycosides</span>.</p>\n<h4 class=\"sh\">ليه لازم تعرف آلية العمل؟</h4>\n<ul><li><b>تعرف القاتل من الموقف للنمو</b>: تلف الغشاء أو تثبيط الجدار أو الـ <span class=\"tm\">DNA</span> أو الـ <span class=\"tm\">RNA</span> قاتل، وتثبيط البروتين أو الفولات موقف للنمو ما عدا <span class=\"tm\">aminoglycosides</span>.</li><li><b>نقاط مهمة في الطيف</b>: مثبطات جدار الخلية زي الـ beta-lactam عادة غير فعالة ضد البكتيريا غير النمطية لأنها ملهاش جدار خلية.</li><li><b>قواعد التركيب</b>: مش مستحب نجمع دوائين بنفس آلية العمل، زي اتنين beta-lactam، لكن مستحب نجمع دوائين بخطوات متتالية في استقلاب الخلية، زي <span class=\"tm\">sulfamethoxazole</span> و <span class=\"tm\">trimethoprim</span>.</li><li><b>اختيار الدواء في فئات خاصة</b>: الأدوية الموقفة للنمو بتشتغل بإيقاف نمو البكتيريا لحد ما المناعة الطبيعية تقتلها، فمش مفضلة في ضعف المناعة زي نقص العدلات ومتلقي الزرع، لأن دفاعات الجسم ممكن متكونش كافية.</li><li><b>السرعة وتأثير ما بعد المضاد</b>: الأدوية اللي بتثبط الحمض النووي أو تخليق البروتين بتميل لقتل أو تثبيط البكتيريا بشكل أسرع، وعندها تأثير ما بعد المضاد الحيوي، يعني القدرة على تثبيط النمو حتى بعد ما التركيز يقل عن الحد الأدنى المثبط، أما مثبطات جدار الخلية فمحتاجة وقت أطول بتركيز في الدم أعلى من الحد الأدنى المثبط.</li></ul>\n<h4 class=\"sh\">طيف المضادات الحيوية</h4>\n<p>لو تخيلنا المضاد الحيوي كدرع بيحمي العيان من المسببات، فلازم نعرف مدى الحماية، وكل درع فيه ثقوب أو فجوات مش مغطاة. وفهم الفجوات دي بيساعد الطبيب يختار الدواء المناسب للمسبب، ويقرر إزاي يصعّد ويوسع التغطية لو العيان مش بيتحسن.</p>\n<div class=\"tw\"><table><thead><tr><th>الموقف</th><th>التغطية المقترحة</th></tr></thead><tbody><tr><td><b>عدوى مجتمعية، الرئة</b></td><td><span class=\"tm\">cephalosporin</span> من الجيل التالت + <span class=\"tm\">macrolide</span> أو <span class=\"tm\">doxycycline</span> أو <span class=\"tm\">quinolone</span> لتغطية غير النمطية والتأثير التآزري ضد <span class=\"tm\">Streptococcus</span></td></tr><tr><td><b>عدوى رئوية مكتسبة في المستشفى</b></td><td><span class=\"tm\">vancomycin</span> أو <span class=\"tm\">teicoplanin</span> للـ <span class=\"tm\">MRSA</span> + <span class=\"tm\">carbapenem</span> للـ <span class=\"tm\">PSAR</span> والـ <span class=\"tm\">ESBL</span> + <span class=\"tm\">quinolone</span> لتغطية مزدوجة ضد <span class=\"tm\">Pseudomonas</span> ولتغطية غير النمطية</td></tr><tr><td><b>عدوى بطنية مجتمعية</b></td><td><span class=\"tm\">cephalosporin</span> من الجيل التالت + <span class=\"tm\">clindamycin</span> أو <span class=\"tm\">metronidazole</span> للاهوائيات</td></tr><tr><td><b>عدوى بطنية مكتسبة في المستشفى أو معقدة</b></td><td>نفس تركيبة المستشفى: <span class=\"tm\">vancomycin</span> أو <span class=\"tm\">teicoplanin</span> + <span class=\"tm\">carbapenem</span> + <span class=\"tm\">quinolone</span></td></tr><tr><td><b>عدوى معقدة باحتمال <span class=\"tm\">MDR</span> و <span class=\"tm\">VRE</span></b></td><td>نفس التركيبة مع <span class=\"tm\">linezolid</span> بدل <span class=\"tm\">vancomycin</span> لتغطية الـ <span class=\"tm\">VRE</span>، <span class=\"tm\">colistin</span> أو <span class=\"tm\">tigecycline</span> لتغطية الـ <span class=\"tm\">CRE</span> والـ <span class=\"tm\">MDR Acinetobacter</span></td></tr></tbody></table></div>\n<p>وفي العدوى البطنية المجتمعية، ممكن نستبدل <span class=\"tm\">cephalosporin</span> الجيل التالت بمضاد beta-lactam أقوى، زي الجيل الرابع أو <span class=\"tm\">piperacillin-tazobactam</span> أو <span class=\"tm\">carbapenem</span> وخصوصا لو المقاومة للجيل التالت منتشرة.</p>\n<h4 class=\"sh\">تالتا: دواء واحد ولا أكتر؟ قواعد التركيب</h4>\n<ul><li>الأفضل نجمع دوائين قاتلين للبكتيريا، ومش نجمع قاتل مع موقف للنمو إلا لو مفيش بديل، لأن الموقف للنمو بيثبط نمو الخلية ووظائفها، وده ممكن يضعف تأثير الدواء القاتل.</li><li>تركيب الـ beta-lactam مع <span class=\"tm\">aminoglycoside</span> تآزري.</li><li>تركيب دوائين بيأثروا على خطوتين متتاليتين في استقلاب البكتيريا تآزري وفعال، زي <span class=\"tm\">sulfamethoxazole</span> مع <span class=\"tm\">trimethoprim</span>.</li><li>تركيب الـ beta-lactam مع beta-lactamase inhibitor فعال وبيزود نشاط الدواء ضد الكائنات الأكثر شراسة، زي <span class=\"tm\">amoxicillin-clavulanate</span> و <span class=\"tm\">ampicillin-sulbactam</span> و <span class=\"tm\">cefoperazone-sulbactam</span> و <span class=\"tm\">piperacillin-tazobactam</span> و <span class=\"tm\">ceftazidime-avibactam</span>.</li><li>تركيب الـ beta-lactam مع <span class=\"tm\">macrolide</span> فعال وموصى به في الالتهاب الرئوي المجتمعي، رغم إنه تركيب قاتل مع موقف للنمو.</li><li>إضافة <span class=\"tm\">clindamycin</span> في العدوى المسببة للنخر ضرورية وبتقلل الوفيات.</li></ul>\n<h4 class=\"sh\">رابعا: تغطية المسببات متعددة المقاومة</h4>\n<p><b>عوامل خطر الـ <span class=\"tm\">MDR</span> والـ <span class=\"tm\">MRSA</span></b>: تاريخ سابق لعدوى <span class=\"tm\">MDR</span> أو <span class=\"tm\">MRSA</span>، أو استيطان بالميكروب، أو مضادات حيوية وريدية حديثة، أو دخول مستشفى حديث، أو شدة المرض، أو تاريخ عدوى جلدية متكررة أو عدوى جرح مزمنة وده خاص بالـ <span class=\"tm\">MRSA</span>، أو وجود أجهزة غازية، أو غسيل كلوي، أو نظافة ضعيفة في المستشفى.</p>\n<p><b>عوامل خطر العدوى الفطرية (<span class=\"tm\">Candida</span>)</b>: استيطان <span class=\"tm\">Candida</span> في أكتر من موقع، وعلامات بديلة زي اختبار <span class=\"tm\">Beta-D-Glucan</span>، وتاريخ من كبت المناعة أو إصابة كلوية حادة وغسيل كلوي أو جراحة سابقة أو تعاطي المخدرات بالحقن، وعوامل عامة زي شدة المرض العالية بمقياس <span class=\"tm\">APACHE</span> والإقامة الطويلة في العناية، وعوامل مرتبطة بالمرض الحالي زي جراحة الجهاز الهضمي الطارئة أو انثقاب الأمعاء أو تسريب المفاغرة أو الإصابة الحرارية الشديدة، وعوامل مرتبطة بالتدخلات زي المضادات واسعة المدى والتغذية الوريدية الكاملة والقسطرة الوريدية المركزية.</p>",
    "questions": [
      {
        "q": "عيان عنده التهاب سحايا، ليه الـ beta-lactam بيوصل للسائل النخاعي بتركيز أعلى من المعتاد؟",
        "opts": [
          "A. لأن الالتهاب بيزود نفاذية حواجز الأنسجة والدم.",
          "B. لأن الـ beta-lactam دهني.",
          "C. لأن الجرعة أقل.",
          "D. لأن الكلى بتخرجه أسرع."
        ],
        "ans": "A",
        "why": "الفصل بيقول وجود الالتهاب بيزود توزيع الدواء في الأنسجة لأن حواجز الأنسجة والدم بتصبح أكثر نفاذية، وضرب المثال بزيادة نفاذ الـ beta-lactam للسائل النخاعي في التهاب السحايا.",
        "others": [
          "B — الـ beta-lactam مائي.",
          "C — بالعكس محتاج جرعات عالية.",
          "D — مش ده السبب."
        ]
      },
      {
        "q": "دواء دهني بيتعاطى في عيان عنده ضعف كبد. إيه اللي متوقع؟",
        "opts": [
          "A. محتاج تعديل جرعة، لأن الإخراج كبدي.",
          "B. مش محتاج أي تعديل.",
          "C. محتاج تعديل لأن إخراجه كلوي.",
          "D. ممنوع تماما."
        ],
        "ans": "A",
        "why": "الفصل بيقول الأدوية الدهنية بتتأيض وتتفرز عن طريق الكبد مش الكلى، وبالتالي محتاجة تعديل في ضعف الكبد مش ضعف الكلى.",
        "others": [
          "B — غلط.",
          "C — ده حال الأدوية المائية.",
          "D — التعديل مش المنع."
        ]
      },
      {
        "q": "إيه أقرب مكان قابل للقياس بيتجمع فيه البكتيريا في الرئة؟",
        "opts": [
          "A. الـ epithelial lining fluid.",
          "B. البلغم.",
          "C. الدم.",
          "D. السائل الجنبي."
        ],
        "ans": "A",
        "why": "الفصل بيقول أهم مكان لتأثير المضاد في الرئة هو السائل المبطن للظهارة، وهو أقرب مكان قابل للقياس بتتراكم فيه البكتيريا، والأدوية الدهنية بتعبر حاجز الحويصلات والشعيرات وتوصل له بتركيز جيد.",
        "others": [
          "B — مش المذكور.",
          "C — مش مكان التراكم.",
          "D — مش المذكور."
        ]
      },
      {
        "q": "إيه تغطية الالتهاب الرئوي المكتسب في المستشفى المقترحة؟",
        "opts": [
          "A. vancomycin أو teicoplanin + carbapenem + quinolone.",
          "B. macrolide لوحده.",
          "C. cephalosporin جيل تالت + clindamycin.",
          "D. colistin لوحده."
        ],
        "ans": "A",
        "why": "الفصل بيقول التغطية بتتوسع لتشمل الـ MRSA Pseudomonas، والتركيبة المقترحة vancomycin أو teicoplanin للموجب بما فيه MRSA، مع carbapenem للسالب بما فيه PSAR وESBL، مع quinolone لتغطية مزدوجة ضد Pseudomonas ولتغطية غير النمطية.",
        "others": [
          "B — مش كفاية.",
          "C — دي للعدوى البطنية المجتمعية.",
          "D — دي للحالات المعقدة."
        ]
      },
      {
        "q": "ليه مش بنجمع دواء قاتل للبكتيريا مع دواء موقف للنمو إلا لو مفيش بديل؟",
        "opts": [
          "A. لأن الموقف للنمو بيثبط نمو الخلية ووظائفها وده بيضعف تأثير القاتل.",
          "B. لأن الاتنين بيعملوا نفس الحاجة.",
          "C. لأن الموقف للنمو أغلى.",
          "D. لأن القاتل بيقلل امتصاص التاني."
        ],
        "ans": "A",
        "why": "الفصل بيقول الأفضل نجمع دوائين قاتلين، ومش نجمع قاتل مع موقف للنمو إلا لو مفيش بديل، لأن الموقف للنمو بيثبط نمو الخلية ووظائفها وده ممكن يضعف تأثير الدواء القاتل.",
        "others": [
          "B — مش السبب.",
          "C — مش مذكور.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه الفرق العملي بين الأدوية اللي بتثبط الحمض النووي أو البروتين ومثبطات جدار الخلية؟",
        "opts": [
          "A. الأولى أسرع وعندها تأثير ما بعد المضاد، والتانية محتاجة وقت أطول بتركيز أعلى من الحد الأدنى المثبط.",
          "B. الاتنين بنفس السرعة.",
          "C. التانية أسرع.",
          "D. الأولى مش بتأثر على البكتيريا."
        ],
        "ans": "A",
        "why": "الفصل بيقول الأدوية اللي بتثبط الحمض النووي أو تخليق البروتين بتميل لقتل أو تثبيط البكتيريا بشكل أسرع وعندها تأثير ما بعد المضاد الحيوي، أما مثبطات جدار الخلية فمحتاجة وقت أطول بتركيز في الدم أعلى من الحد الأدنى المثبط.",
        "others": [
          "B — غلط.",
          "C — العكس.",
          "D — غلط."
        ]
      },
      {
        "q": "عيان في العناية بعد جراحة هضمية طارئة، إيه اللي يرجح عدوى فطرية؟",
        "opts": [
          "A. جراحة الجهاز الهضمي الطارئة والمضادات واسعة المدى والتغذية الوريدية الكاملة والقسطرة المركزية.",
          "B. استخدام quinolones لوحدها.",
          "C. ارتفاع ضغط الدم.",
          "D. وجود قسطرة بولية."
        ],
        "ans": "A",
        "why": "الفصل بيعدد عوامل خطر عدوى Candida: الاستيطان في أكتر من موقع، وعلامات بديلة زي اختبار Beta-D-Glucan، وتاريخ من كبت المناعة أو غسيل كلوي، وشدة المرض بمقياس APACHE والإقامة الطويلة، وعوامل مرتبطة بالمرض الحالي زي جراحة الجهاز الهضمي الطارئة أو انثقاب الأمعاء أو تسريب المفاغرة أو الإصابة الحرارية، وعوامل مرتبطة بالتدخلات زي المضادات واسعة المدى والتغذية الوريدية الكاملة والقسطرة الوريدية المركزية.",
        "others": [
          "B — مش من العوامل المذكورة.",
          "C — مش مذكور.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه اللي بيميز تغطية الحالة المعقدة باحتمال MDR وVRE؟",
        "opts": [
          "A. linezolid بدل vancomycin لتغطية VRE، colistin أو tigecycline لتغطية CRE وMDR Acinetobacter.",
          "B. macrolide إضافي.",
          "C. إيقاف carbapenem.",
          "D. quinolone لوحده."
        ],
        "ans": "A",
        "why": "الفصل بيقول الخطوة الأخيرة هي توسيع التغطية وسد كل الفجوات، بتركيبة العدوى المعقدة والمكتسبة في المستشفى مع إضافة linezolid بدل vancomycin لتغطية VRE، colistin أو tigecycline لتغطية CRE وMDR Acinetobacter.",
        "others": [
          "B — مش من التركيبة.",
          "C — carbapenem أساسي.",
          "D — مش كفاية."
        ]
      }
    ],
    "cards": [
      {
        "q": "الأسئلة الأربعة لاختيار المضاد الحيوي؟",
        "a": "هل بينفذ للنسيج المستهدف؟ هل بيغطي المسبب؟ دواء واحد أم أكثر؟ وهل نغطي أنواعا خاصة مثل MRSA وMDR والفطريات؟"
      },
      {
        "q": "خصائص الأنسجة اللي بتحدد النفاذية؟",
        "a": "وجود أغشية متخصصة ودرجة التوعية الدموية، والأنسجة ذات الحواجز المهمة هي CNS والرئتان، وسهلة الوصول هي الدم والجهاز البولي."
      },
      {
        "q": "خصائص الدواء الثلاثة للنفاذية؟",
        "a": "الوزن الجزيئي، وكل ما قل زادت النفاذية، والارتباط بالبروتين، وكل ما قل زادت النفاذية، والذوبان في الدهون."
      },
      {
        "q": "الدهني مقابل المائي باختصار؟",
        "a": "الدهني: حجم توزيع كبير، نفاذية جيدة، دم منخفض، فعال في الأنسجة الرخوة، إخراج كبدي وتعديل في ضعف الكبد. المائي: حجم توزيع صغير، نفاذية ضعيفة، دم عالي، فعال في مجرى الدم، إخراج كلوي وتعديل في ضعف الكلى."
      },
      {
        "q": "فئات المضادات حسب الذوبان؟",
        "a": "مائية: beta-lactam aminoglycosides glycopeptides linezolid colistin. دهنية: fluoroquinolones macrolides ولينكوزاميدات tigecycline."
      },
      {
        "q": "القرار لما النفاذية ضعيفة؟",
        "a": "دواء تاني، أو جرعة أعلى، أو طريق بديل زي المستنشق للرئة وداخل القراب للـ CNS."
      },
      {
        "q": "تدرج المقاومة في سالبة الجرام؟",
        "a": "SPICE أقل مقاومة، ثم PSAR وESBL، ثم CRE وMDR Acinetobacter."
      },
      {
        "q": "قاتل مقابل موقف للنمو؟",
        "a": "تلف الغشاء وتثبيط الجدار والحمض النووي والـ RNA قاتلة، وتثبيط الفولات والبروتين موقفة للنمو ما عدا aminoglycosides."
      },
      {
        "q": "قواعد التركيب المهمة؟",
        "a": "قاتل مع قاتل، وbeta-lactam مع aminoglycoside تآزري، ودوائين على خطوتين متتاليتين، وbeta-lactam مع beta-lactamase inhibitor، وbeta-lactam مع macrolide في الالتهاب الرئوي المجتمعي، وclindamycin في العدوى المسببة للنخر."
      },
      {
        "q": "عوامل خطر MDR وMRSA؟",
        "a": "تاريخ عدوى أو استيطان سابق، مضادات وريدية حديثة، دخول مستشفى حديث، شدة المرض، عدوى جلدية متكررة أو جرح مزمن، أجهزة غازية، غسيل كلوي، نظافة ضعيفة في المستشفى."
      }
    ],
    "audio": {
      "src": "audio/abx-ch2.mp3",
      "dur": "11:34",
      "title": "2. Drug selection for empirical treatment",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch3",
    "n": 3,
    "en": "Dose optimization",
    "ar": "تحسين الجرعة",
    "html": "<h4 class=\"sh\">فهم جرعة المضاد الحيوي</h4>\n<p>فهم جرعة المضادات الحيوية بيشمل أربع نقاط: الجرعة الواحدة مقابل الجرعات اليومية المتكررة، والحقنة السريعة مقابل التسريب الممتد، وجرعة التحميل، والتعديلات في المرضى المصابين بأمراض حرجة.</p>\n<p>وفهم الصيدلة الديناميكية للمضادات الحيوية محتاج شوية مصطلحات وتعريفات أساسية.</p>\n<ul><li><b>الحد الأدنى المثبط للتركيز (<span class=\"tm\">MIC</span>)</b>: أقل تركيز من المضاد الحيوي بيتم عنده تثبيط نمو البكتيريا تماما.</li><li><b>أقصى تركيز في البلازما (<span class=\"tm\">Cmax</span>)</b>.</li><li><b>المساحة تحت منحنى التركيز (<span class=\"tm\">AUC</span>)</b>.</li><li><b>نسبة الوقت فوق الحد الأدنى المثبط (<span class=\"tm\">fT&gt;MIC</span>)</b>: نسبة الوقت اللي يكون فيه تركيز البلازما أعلى من الحد الأدنى المثبط.</li></ul>\n<h4 class=\"sh\">تصنيف المضادات حسب الصيدلة الديناميكية</h4>\n<div class=\"tw\"><table><thead><tr><th>النوع</th><th>المعيار</th><th>المضادات</th><th>طريقة الإعطاء</th></tr></thead><tbody><tr><td><b>معتمد على الوقت</b></td><td>نسبة الوقت اللي يظل فيه التركيز الحر أعلى من الحد الأدنى المثبط</td><td>الـ beta-lactam، <span class=\"tm\">macrolides</span>، <span class=\"tm\">clindamycin</span></td><td>جرعات يومية متكررة، ويفضل التسريب المستمر</td></tr><tr><td><b>معتمد على التركيز</b></td><td>نسبة أقصى تركيز إلى الحد الأدنى المثبط</td><td><span class=\"tm\">aminoglycosides / fluoroquinolones</span></td><td>جرعات أقل تكرارا، مرة واحدة يوميا، وبجرعات عالية</td></tr><tr><td><b>معتمد على الوقت والتركيز معا</b></td><td>نسبة المساحة تحت المنحنى إلى الحد الأدنى المثبط من صفر إلى 24 ساعة</td><td><span class=\"tm\">fluoroquinolones / glycopeptides / tigecycline / colistin / azithromycin</span></td><td>وصف لإجمالي التعرض للمضاد الحيوي</td></tr></tbody></table></div>\n<p>فالمضادات المعتمدة على الوقت تأثيرها القاتل بيعتمد على الوقت اللي يظل فيه التركيز الحر في مكان الهدف أعلى من الحد الأدنى المثبط، ولذلك بتتعاطى بجرعات يومية متكررة ويفضل على شكل تسريب مستمر. والمضادات المعتمدة على التركيز نشاطها مرتبط بنسبة أقصى تركيز إلى الحد الأدنى المثبط، وبتتعاطى عادة بجرعات أقل تكرارا، مرة واحدة يوميا، وبجرعات عالية. والنوع المختلط بيجمع بين الاعتماد على الوقت والتركيز، ومعياره نسبة المساحة تحت المنحنى إلى الحد الأدنى المثبط، وبيعبر عن إجمالي التعرض للمضاد الحيوي.</p>\n<h4 class=\"sh\">ليه بعض المضادات ليها جرعة تحميل؟</h4>\n<p>بعض الأدوية، وخصوصا الدهنية، بتنتشر في الأنسجة، وده بيقلل تركيزها في مجرى الدم. ولذلك بنعطي جرعة أولى أعلى لتعويض الدواء اللي انتشر، وللوصول لتركيز الدم المطلوب.</p>\n<p>وجرعة التحميل بتعتمد على عاملين: حجم التوزيع، وكل ما زاد حجم التوزيع زادت جرعة التحميل المطلوبة، وتركيز الدم المطلوب، وكل ما زاد التركيز المطلوب زادت جرعة التحميل.</p>\n<p><b>جرعة التحميل = حجم التوزيع × تركيز الدم المطلوب</b></p>\n<h4 class=\"sh\">أثر المرض الحاد على جرعة المضادات</h4>\n<p>المرض الحاد بيأثر على جرعة المضادات الحيوية من خلال تأثيره على توزيع الدواء وتخليصه. وفي حالة التعفن بيحصل تغيرات متضادة:</p>\n<div class=\"tw\"><table><thead><tr><th>التغير في التعفن</th><th>النتيجة</th></tr></thead><tbody><tr><td>شعيرات دموية مسربة، وزيادة السوائل، وتغير الارتباط بالبروتين</td><td>زيادة التوزيع، وبالتالي نقص الجرعة الفعالة (<span class=\"tm\">underdosing</span>)</td></tr><tr><td>زيادة النتاج القلبي، ونقص <span class=\"tm\">albumin</span></td><td>زيادة التخليص، وبالتالي نقص الجرعة الفعالة</td></tr><tr><td>اختلال وظائف الأعضاء النهائية، الكبد والكلى</td><td>نقص التخليص، وبالتالي زيادة الجرعة الفعالة (<span class=\"tm\">overdosing</span>)</td></tr></tbody></table></div>\n<p>وزيادة حجم التوزيع بتنتج عنها مستويات مضاد حيوي منخفضة في الدم مقارنة بالأصحاء، والحل هو زيادة جرعة التحميل.</p>\n<p>والخلاصة إن الجرعة مش رقم ثابت، لكنها نتيجة معادلة بين حجم التوزيع وتركيز الدم المطلوب من ناحية، وبين التخليص اللي بيتغير في المرض الحاد من ناحية تانية، وده اللي بيحدد هل العيان محتاج جرعة أعلى ولا أقل.</p>",
    "questions": [
      {
        "q": "إيه تعريف الحد الأدنى المثبط للتركيز؟",
        "opts": [
          "A. أقل تركيز من المضاد الحيوي بيتم عنده تثبيط نمو البكتيريا تماما.",
          "B. أقصى تركيز في البلازما.",
          "C. المساحة تحت منحنى التركيز.",
          "D. نسبة الوقت اللي يكون فيه التركيز أعلى من الحد الأدنى."
        ],
        "ans": "A",
        "why": "الفصل بيعرف الحد الأدنى المثبط بأنه أقل تركيز من المضاد الحيوي بيتم عنده تثبيط نمو البكتيريا تماما، وبيعرف أقصى تركيز في البلازما والمساحة تحت المنحنى على أنهم مصطلحات تانية منفصلة.",
        "others": [
          "B — ده تعريف أقصى تركيز في البلازما.",
          "C — ده تعريف المساحة تحت المنحنى.",
          "D — ده تعريف نسبة الوقت فوق الحد الأدنى المثبط."
        ]
      },
      {
        "q": "مضاد معتمد على الوقت، إيه أفضل طريقة لإعطائه؟",
        "opts": [
          "A. جرعات يومية متكررة، ويفضل التسريب المستمر.",
          "B. جرعة واحدة عالية يوميا.",
          "C. جرعة واحدة كل أسبوع.",
          "D. جرعة واحدة قبل النوم."
        ],
        "ans": "A",
        "why": "الفصل بيقول المضادات المعتمدة على الوقت تأثيرها بيعتمد على مدة بقاء التركيز الحر فوق الحد الأدنى المثبط، ولازم تتادي بجرعات يومية متكررة، ويفضل على شكل تسريب مستمر.",
        "others": [
          "B — ده نمط المضادات المعتمدة على التركيز.",
          "C — مش مذكور.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه معيار المضادات المعتمدة على التركيز؟",
        "opts": [
          "A. نسبة أقصى تركيز إلى الحد الأدنى المثبط.",
          "B. نسبة الوقت فوق الحد الأدنى المثبط.",
          "C. المساحة تحت المنحنى من صفر إلى 24 ساعة مقسومة على الحد الأدنى المثبط.",
          "D. عدد الجرعات في اليوم."
        ],
        "ans": "A",
        "why": "الفصل بيقول نشاط المضادات المعتمدة على التركيز مرتبط بنسبة أقصى تركيز إلى الحد الأدنى المثبط، وبتتعاطى عادة بجرعات أقل تكرارا وبجرعات عالية.",
        "others": [
          "B — ده معيار المعتمد على الوقت.",
          "C — ده معيار النوع المختلط.",
          "D — مش معيار."
        ]
      },
      {
        "q": "إيه الأمثلة على المضادات المختلطة الاعتماد على الوقت والتركيز؟",
        "opts": [
          "A. fluoroquinolones glycopeptides tigecycline colistin azithromycin.",
          "B. الـ beta-lactam macrolides clindamycin.",
          "C. aminoglycosides بس.",
          "D. السلفا بس."
        ],
        "ans": "A",
        "why": "الفصل بيحط fluoroquinolones glycopeptides tigecycline colistin azithromycin في خانة المختلط، ومعياره نسبة المساحة تحت المنحنى إلى الحد الأدنى المثبط من صفر إلى 24 ساعة.",
        "others": [
          "B — دي معتمدة على الوقت.",
          "C — دي معتمدة على التركيز.",
          "D — مش مذكورة."
        ]
      },
      {
        "q": "ليه دواء دهني محتاج جرعة تحميل أعلى؟",
        "opts": [
          "A. لأنه بينتشر في الأنسجة فبيقل تركيزه في الدم.",
          "B. لأنه بيتكسر في المعدة.",
          "C. لأنه مش بيتربط بالبروتين.",
          "D. لأن إخراجه كبدي."
        ],
        "ans": "A",
        "why": "الفصل بيقول بعض الأدوية، وخصوصا الدهنية، بتنتشر في الأنسجة وده بيقلل تركيزها في مجرى الدم، فبنعطي جرعة أولى أعلى لتعويض الدواء اللي انتشر وللوصول لتركيز الدم المطلوب.",
        "others": [
          "B — مش مذكور.",
          "C — الارتباط بالبروتين مش سبب جرعة التحميل هنا.",
          "D — الإخراج الكبدي مش سبب جرعة التحميل."
        ]
      },
      {
        "q": "إيه معادلة جرعة التحميل؟",
        "opts": [
          "A. حجم التوزيع × تركيز الدم المطلوب.",
          "B. التخليص × الوقت.",
          "C. الجرعة اليومية ÷ عدد الجرعات.",
          "D. أقصى تركيز ÷ الحد الأدنى المثبط."
        ],
        "ans": "A",
        "why": "الفصل بيقول جرعة التحميل = حجم التوزيع × تركيز الدم المطلوب، وكل ما زاد حجم التوزيع أو التركيز المطلوب زادت جرعة التحميل.",
        "others": [
          "B — مش المعادلة المذكورة.",
          "C — مش المعادلة المذكورة.",
          "D — ده معيار صيدلاني مش جرعة."
        ]
      },
      {
        "q": "في التعفن، إيه اللي بيسبب نقص الجرعة الفعالة؟",
        "opts": [
          "A. زيادة التوزيع بسبب تسريب الشعيرات وزيادة السوائل، وزيادة التخليص بسبب زيادة النتاج القلبي ونقص albumin.",
          "B. نقص التوزيع ونقص التخليص.",
          "C. اختلال وظائف الكبد والكلى.",
          "D. زيادة الارتباط بالبروتين بس."
        ],
        "ans": "A",
        "why": "الفصل بيربط تسريب الشعيرات وزيادة السوائل وتغير الارتباط بالبروتين بزيادة التوزيع، وزيادة النتاج القلبي ونقص albumin بزيادة التخليص، والاتنين بيؤدوا لنقص الجرعة الفعالة.",
        "others": [
          "B — العكس.",
          "C — ده بيؤدي لزيادة الجرعة الفعالة.",
          "D — التغير في الارتباط بالبروتين واحد من عوامل زيادة التوزيع مش السبب الوحيد."
        ]
      },
      {
        "q": "إيه اللي بيحصل في اختلال وظائف الأعضاء النهائية؟",
        "opts": [
          "A. نقص التخليص وزيادة الجرعة الفعالة.",
          "B. زيادة التخليص ونقص الجرعة الفعالة.",
          "C. مفيش تغير.",
          "D. زيادة التوزيع بس."
        ],
        "ans": "A",
        "why": "الفصل بيقول اختلال وظائف الأعضاء النهائية، الكبد والكلى، بيؤدي لنقص التخليص، وبالتالي زيادة الجرعة الفعالة، عكس مسار زيادة التوزيع وزيادة التخليص اللي بيؤدوا لنقص الجرعة الفعالة.",
        "others": [
          "B — ده مسار زيادة النتاج القلبي ونقص albumin.",
          "C — فيه تغير واضح.",
          "D — ده مسار تاني."
        ]
      }
    ],
    "cards": [
      {
        "q": "النقاط الأربعة لفهم الجرعة؟",
        "a": "الجرعة الواحدة مقابل الجرعات اليومية المتكررة، والحقنة السريعة مقابل التسريب الممتد، وجرعة التحميل، والتعديلات في المرضى الحرجة."
      },
      {
        "q": "تعريف الحد الأدنى المثبط؟",
        "a": "أقل تركيز من المضاد الحيوي بيتم عنده تثبيط نمو البكتيريا تماما."
      },
      {
        "q": "أقصى تركيز والمساحة تحت المنحنى؟",
        "a": "أقصى تركيز هو أعلى تركيز في البلازما، والمساحة تحت المنحنى هي المساحة تحت منحنى التركيز."
      },
      {
        "q": "نسبة الوقت فوق الحد الأدنى المثبط؟",
        "a": "نسبة الوقت اللي يكون فيه تركيز البلازما أعلى من الحد الأدنى المثبط."
      },
      {
        "q": "المضادات المعتمدة على الوقت؟",
        "a": "الـ beta-lactam macrolides clindamycin جرعات يومية متكررة ويفضل التسريب المستمر."
      },
      {
        "q": "المضادات المعتمدة على التركيز؟",
        "a": "aminoglycosides / fluoroquinolones جرعات أقل تكرارا مرة واحدة يوميا وبجرعات عالية."
      },
      {
        "q": "المضادات المختلطة؟",
        "a": "fluoroquinolones glycopeptides tigecycline colistin azithromycin ومعيارها المساحة تحت المنحنى إلى الحد الأدنى المثبط من صفر إلى 24 ساعة."
      },
      {
        "q": "ليه جرعة تحميل للأدوية الدهنية؟",
        "a": "لأنها بتنتشر في الأنسجة فبيقل تركيزها في الدم، والجرعة الأعلى بتعوض الدواء المنتشر وتوصل لتركيز الدم المطلوب."
      },
      {
        "q": "معادلة جرعة التحميل؟",
        "a": "حجم التوزيع × تركيز الدم المطلوب."
      },
      {
        "q": "أثر التعفن على الجرعة؟",
        "a": "تسريب الشعيرات وزيادة السوائل وتغير الارتباط بالبروتين بيزودوا التوزيع، وزيادة النتاج القلبي ونقص albumin بيزودوا التخليص، والاتنين بيؤدوا لنقص الجرعة الفعالة، أما اختلال الكبد والكلى فبيقلل التخليص وبيؤدي لزيادة الجرعة الفعالة."
      }
    ],
    "audio": {
      "src": "audio/abx-ch3.mp3",
      "dur": "4:01",
      "title": "3. Dose optimization",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch4",
    "n": 4,
    "en": "Duration and de-escalation",
    "ar": "المدة وتخفيف العلاج",
    "html": "<h4 class=\"sh\">مدة ثابتة ولا إعادة تقييم؟</h4>\n<p>إيه النظام المفضل في العلاج بالمضادات الحيوية: مدة ثابتة، ولا إعادة تقييم مستمرة لاحتمال تخفيف العلاج؟ حسب إرشادات حملة Surviving Sepsis Campaign المنعقدة في 2021، الأفضل إجراء تقييم يومي لاحتمال تخفيف المضادات الحيوية بدل استخدام مدة ثابتة.</p>\n<h4 class=\"sh\">المؤشرات الحيوية: تبدأ العلاج ولا توقفه؟</h4>\n<p>هل نستخدم المؤشرات الحيوية، وبروتين سي التفاعلي والبروكالسيتونين، في بدء العلاج وإيقافه؟ حسب إرشادات 2021، مش موصى باستخدام المؤشرات الحيوية لوحدها لبدء المضادات الحيوية من غير احتمال سريري واضح للعدوى، لأن المؤشرات الحيوية حساسة لكنها غير نوعية، وبالتالي بتدي نتائج إيجابية كاذبة. لكن الإرشادات بتقترح استخدام البروكالسيتونين مع الحكم السريري لإيقاف المضادات الحيوية.</p>\n<h4 class=\"sh\">خطوات دمج المؤشرات الحيوية مع الحكم السريري</h4>\n<ul><li><b>الخطوة الأولى</b>: نتأكد إن العيان مش مصاب بكبت المناعة، ومفيش عنده داعي لعلاج مضادات حيوية طويل المدى، زي التهاب العظم والنقي والتهاب شغاف القلب المعدي.</li><li><b>الخطوة الثانية</b>: نبدأ المضادات الحيوية تجريبيا، ونبعت المزارع، ونبعت المؤشرات الحيوية.</li><li><b>الخطوة التالتة</b>: نعيد التقييم بعد 3 لـ 5 أيام من العلاج الكامل، ونقيّم نقطتين: القضاء على البؤرة، والتحسن السريري، وتحسن مقياس فشل الأعضاء بنقطتين.</li><li><b>الخطوة الرابعة</b>: لو فيه تحسن سريري وقضاء على البؤرة، نوقف المضادات الحيوية بعد 7 أيام من العلاج الكامل، أو أبكر، 5 أيام، لو نقص البروكالسيتونين بنسبة 90% أو نقص بروتين سي التفاعلي بنسبة 50%.</li><li><b>الخطوة الخامسة</b>: لو مفيش تحسن، ندوّر على التلات دال: تصحيح التشخيص، وتصحيح الدواء والمقاومة، وتصريف البؤرة بشكل صحيح.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>المرحلة</th><th>التفصيل</th></tr></thead><tbody><tr><td><b>1</b></td><td>عيان مش مصاب بكبت مناعة، ومفيش داعي لعلاج طويل المدى زي التهاب شغاف القلب المعدي أو التهاب العظم والنقي</td></tr><tr><td><b>2</b></td><td>مضادات حيوية تجريبية، ومزارع، ومؤشرات حيوية</td></tr><tr><td><b>3</b></td><td>إعادة تقييم بعد 3 إلى 5 أيام من العلاج الكامل</td></tr><tr><td><b>4</b></td><td>لو فيه تحسن سريري وقضاء على البؤرة: نوقف بعد 5 أيام مع نقص البروكالسيتونين أكتر من 90% أو نقص بروتين سي التفاعلي أكتر من 50%، أو بعد 7 أيام من العلاج الكامل</td></tr><tr><td><b>5</b></td><td>لو مفيش تحسن: التلات دال، التشخيص والدواء والتصريف</td></tr></tbody></table></div>\n<h4 class=\"sh\">الفرق بين بروتين سي التفاعلي والبروكالسيتونين</h4>\n<div class=\"tw\"><table><thead><tr><th>المقارنة</th><th>بروتين سي التفاعلي</th><th>البروكالسيتونين</th></tr></thead><tbody><tr><td><b>المصدر</b></td><td>الكبد</td><td>كل الخلايا تقريبا، والبلاعم</td></tr><tr><td><b>القيمة الطبيعية</b></td><td>أقل من 1 مجم/دل، وأقل من 10 مجم/لتر، وأقل من 3 مجم/لتر في الحساسية العالية</td><td>أقل من 1 نانوجرام/مل</td></tr><tr><td><b>وقت الارتفاع</b></td><td>4 إلى 6 ساعات</td><td>3 إلى 4 ساعات</td></tr><tr><td><b>وقت الوصول للذروة</b></td><td>36 إلى 50 ساعة</td><td>24 ساعة</td></tr><tr><td><b><span class=\"tm\">corticosteroids</span></b></td><td>مفيش تأثير</td><td>نتائج سلبية كاذبة</td></tr><tr><td><b>كبت المناعة</b></td><td>مفيش تأثير</td><td>نتائج سلبية كاذبة</td></tr><tr><td><b>نقص العدلات</b></td><td>مفيش تأثير</td><td>نتائج سلبية كاذبة</td></tr><tr><td><b>الفشل الكلوي</b></td><td>مفيش تأثير</td><td>ارتفاع شديد</td></tr><tr><td><b>الغسيل الكلوي</b></td><td>مفيش تأثير</td><td>انخفاض شديد</td></tr><tr><td><b>الفشل الكبدي المزمن</b></td><td>انخفاض بنسبة 70% من الطبيعي</td><td>مفيش تأثير</td></tr><tr><td><b>الفشل الكبدي الحاد</b></td><td>مفيش زيادة</td><td>مفيش تأثير</td></tr><tr><td><b>العدوى الثانية</b></td><td>انخفاض بنسبة 70% من الحلقة الأولى</td><td>انخفاض شديد، 10% من الحلقة الأولى</td></tr><tr><td><b>العدوى البكتيرية مقابل الفيروسية</b></td><td>تمييز ضعيف</td><td>تمييز ضعيف</td></tr></tbody></table></div>\n<h4 class=\"sh\">نصائح مهمة عن المؤشرات الحيوية</h4>\n<ul><li>المؤشرات الحيوية أدوات بتساعد الطبيب ياخد القرار، ومش أمراض بتفرض وصف المضادات الحيوية من غير دلالة سريرية واضحة.</li><li>مش لازم نكمل المضاد الحيوي لحد ما المؤشرات ترجع طبيعية. المطلوب انخفاض بروتين سي التفاعلي بنسبة 50% أو البروكالسيتونين بنسبة 90%، بشرط إن البؤرة تكون اتشالت، والعيان بيتحسن سريريا، ومفيش عنده ميكروبات متعددة المقاومة.</li><li>كان فيه اعتقاد واسع إن البروكالسيتونين بيفرق بين العدوى البكتيرية والفيروسية، واستخدم بشكل موسع في جائحة كورونا قبل بدء التوسيليزوماب، للتأكد من وجود عدوى بكتيرية ثانوية أو استبعادها. وبحسب الأدلة، مفيش فرق بين بروتين سي التفاعلي والبروكالسيتونين في التمييز بين العدوى البكتيرية والفيروسية.</li></ul>\n<h4 class=\"sh\">لو المدة ثابتة، أقصر ولا أطول؟</h4>\n<p>حسب إرشادات حملة Surviving Sepsis Campaign 2021، المدة الأقصر، من 5 لـ 7 أيام، موصى بها أكتر من المدة الأطول، أكتر من 7 أيام، لمعظم العدوى، بشرط إن مصدر العدوى يكون اتشال والعيان بيتحسن سريريا.</p>",
    "questions": [
      {
        "q": "إيه النظام المفضل في العلاج بالمضادات الحيوية حسب إرشادات 2021؟",
        "opts": [
          "A. تقييم يومي لاحتمال تخفيف العلاج بدل مدة ثابتة.",
          "B. مدة ثابتة دايمة.",
          "C. مدة ثابتة 14 يوم لكل العدوى.",
          "D. إيقاف العلاج بعد 3 أيام دايمة."
        ],
        "ans": "A",
        "why": "الفصل بيقول حسب إرشادات حملة Surviving Sepsis Campaign 2021 الأفضل إجراء تقييم يومي لاحتمال تخفيف المضادات الحيوية بدل استخدام مدة ثابتة.",
        "others": [
          "B — عكس الموصى به.",
          "C — مش مذكور.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "ليه مش موصى باستخدام المؤشرات الحيوية لوحدها لبدء المضادات الحيوية؟",
        "opts": [
          "A. لأنها حساسة لكن غير نوعية فبتدي نتائج إيجابية كاذبة.",
          "B. لأنها غالية.",
          "C. لأنها مش بتزيد في العدوى.",
          "D. لأنها بتقلل المناعة."
        ],
        "ans": "A",
        "why": "الفصل بيقول الإرشادات بتوصي ضد استخدام المؤشرات الحيوية لوحدها لبدء المضادات الحيوية من غير احتمال سريري واضح للعدوى، لأنها حساسة لكن غير نوعية، وبالتالي ليها نتائج إيجابية كاذبة.",
        "others": [
          "B — مش السبب المذكور.",
          "C — غلط.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إمتى نعيد تقييم العيان في مسار المؤشرات الحيوية؟",
        "opts": [
          "A. بعد 3 إلى 5 أيام من العلاج الكامل.",
          "B. بعد 24 ساعة.",
          "C. بعد 10 أيام.",
          "D. بعد أسبوعين."
        ],
        "ans": "A",
        "why": "الخطوة التالتة في الفصل هي إعادة التقييم بعد 3 إلى 5 أيام من العلاج الكامل، وتقييم القضاء على البؤرة والتحسن السريري وتحسن مقياس فشل الأعضاء بنقطتين.",
        "others": [
          "B — بدري.",
          "C — متأخر.",
          "D — متأخر."
        ]
      },
      {
        "q": "لو فيه تحسن سريري وقضاء على البؤرة، إمتى نوقف العلاج أبكر؟",
        "opts": [
          "A. بعد 5 أيام لو نقص البروكالسيتونين 90% أو بروتين سي التفاعلي 50%.",
          "B. بعد يومين في كل الحالات.",
          "C. بعد 14 يوم.",
          "D. مش بنوقف غير بعد 10 أيام."
        ],
        "ans": "A",
        "why": "الفصل بيقول لو فيه تحسن سريري وقضاء على البؤرة نوقف بعد 7 أيام من العلاج الكامل، أو أبكر، 5 أيام، لو نقص البروكالسيتونين بنسبة 90% أو نقص بروتين سي التفاعلي بنسبة 50%.",
        "others": [
          "B — مش مذكور.",
          "C — أطول من اللازم.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه التلات دال اللي بندور عليها لو مفيش تحسن؟",
        "opts": [
          "A. تصحيح التشخيص، وتصحيح الدواء والمقاومة، وتصريف البؤرة.",
          "B. الجرعة والمدة والتوقيت.",
          "C. الكلى والكبد والقلب.",
          "D. المزرعة والأشعة والتحاليل."
        ],
        "ans": "A",
        "why": "الخطوة الخامسة في الفصل هي البحث عن التلات دال: تصحيح التشخيص، وتصحيح الدواء مع المقاومة، وتصريف البؤرة بشكل صحيح.",
        "others": [
          "B — مش المذكور.",
          "C — مش المذكور.",
          "D — مش المذكور."
        ]
      },
      {
        "q": "إيه الفرق في وقت الوصول للذروة بين بروتين سي التفاعلي والبروكالسيتونين؟",
        "opts": [
          "A. بروتين سي التفاعلي من 36 لـ 50 ساعة، والبروكالسيتونين 24 ساعة.",
          "B. الاتنين 6 ساعات.",
          "C. بروتين سي التفاعلي 24 ساعة والبروكالسيتونين 48 ساعة.",
          "D. مفيش فرق."
        ],
        "ans": "A",
        "why": "جدول المقارنة في الفصل بيقول وقت الوصول للذروة لبروتين سي التفاعلي من 36 إلى 50 ساعة، وللبروكالسيتونين 24 ساعة، ووقت الارتفاع 4 إلى 6 ساعات مقابل 3 إلى 4 ساعات.",
        "others": [
          "B — غلط.",
          "C — معكوس.",
          "D — فيه فرق واضح."
        ]
      },
      {
        "q": "إيه تأثير الفشل الكلوي والغسيل الكلوي على البروكالسيتونين؟",
        "opts": [
          "A. الفشل الكلوي بيرفعه بشدة، والغسيل بينزله بشدة.",
          "B. مفيش تأثير خالص.",
          "C. الفشل الكلوي بينزله والغسيل بيرفعه.",
          "D. بيرفع بروتين سي التفاعلي بس."
        ],
        "ans": "A",
        "why": "جدول المقارنة بيقول الفشل الكلوي بيرفع البروكالسيتونين بشدة، والغسيل الكلوي بينزله بشدة، بينما بروتين سي التفاعلي مفيش عليه تأثير في الحالتين.",
        "others": [
          "B — غلط.",
          "C — معكوس.",
          "D — بروتين سي التفاعلي مفيش عليه تأثير."
        ]
      },
      {
        "q": "إيه المدة الموصى بها لمعظم العدوى لو المدة ثابتة؟",
        "opts": [
          "A. من 5 لـ 7 أيام، بشرط إزالة مصدر العدوى والتحسن السريري.",
          "B. أكتر من 7 أيام.",
          "C. من 10 لـ 14 يوم.",
          "D. 21 يوم."
        ],
        "ans": "A",
        "why": "الفصل بيقول إرشادات 2021 بتوصي بالمدة الأقصر، من 5 إلى 7 أيام، أكتر من المدة الأطول، أكتر من 7 أيام، لمعظم العدوى، بشرط إن مصدر العدوى يكون اتشال والعيان بيتحسن سريريا.",
        "others": [
          "B — دي المدة الأطول غير المفضلة.",
          "C — أطول.",
          "D — أطول."
        ]
      }
    ],
    "cards": [
      {
        "q": "إيه النظام المفضل، مدة ثابتة أم تقييم يومي؟",
        "a": "تقييم يومي لاحتمال تخفيف المضادات الحيوية، حسب إرشادات حملة Surviving Sepsis Campaign 2021."
      },
      {
        "q": "المؤشرات الحيوية لوحدها لبدء العلاج؟",
        "a": "مش موصى بها من غير احتمال سريري واضح للعدوى، لأنها حساسة لكن غير نوعية فبتدي نتائج إيجابية كاذبة."
      },
      {
        "q": "دور البروكالسيتونين في الإيقاف؟",
        "a": "الإرشادات بتقترح استخدامه مع الحكم السريري لإيقاف المضادات الحيوية."
      },
      {
        "q": "الخطوة الأولى في مسار المؤشرات؟",
        "a": "التأكد إن العيان مش مصاب بكبت مناعة، ومفيش داعي لعلاج طويل المدى زي التهاب شغاف القلب المعدي أو التهاب العظم والنقي."
      },
      {
        "q": "الخطوة التانية والتالتة؟",
        "a": "التانية: مضادات تجريبية ومزارع ومؤشرات حيوية. التالتة: إعادة تقييم بعد 3 إلى 5 أيام من العلاج الكامل، بالقضاء على البؤرة والتحسن السريري وتحسن مقياس فشل الأعضاء بنقطتين."
      },
      {
        "q": "إمتى نوقف العلاج؟",
        "a": "بعد 7 أيام من العلاج الكامل، أو 5 أيام لو نقص البروكالسيتونين 90% أو بروتين سي التفاعلي 50%، مع تحسن سريري وقضاء على البؤرة."
      },
      {
        "q": "التلات دال؟",
        "a": "تصحيح التشخيص، وتصحيح الدواء والمقاومة، وتصريف البؤرة، وبنلجأ لها لو مفيش تحسن."
      },
      {
        "q": "وقت الارتفاع والذروة للمؤشرين؟",
        "a": "بروتين سي التفاعلي بيرتفع في 4 إلى 6 ساعات وبيوصل للذروة في 36 إلى 50 ساعة، والبروكالسيتونين في 3 إلى 4 ساعات وبيوصل للذروة في 24 ساعة."
      },
      {
        "q": "مؤثرات على البروكالسيتونين؟",
        "a": "corticosteroids وكبت المناعة ونقص العدلات بتدي نتائج سلبية كاذبة، والفشل الكلوي بيرفعه بشدة، والغسيل الكلوي بينزله بشدة، وفي العدوى الثانية بينخفض لـ 10% من الحلقة الأولى."
      },
      {
        "q": "هل البروكالسيتونين بيفرق بين البكتيريا والفيروس؟",
        "a": "لأ، مفيش فرق بينه وبين بروتين سي التفاعلي، والاتنين تمييزهم ضعيف."
      }
    ],
    "audio": {
      "src": "audio/abx-ch4.mp3",
      "dur": "4:46",
      "title": "4. Duration and de-escalation",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch5",
    "n": 5,
    "en": "Guidelines",
    "ar": "الإرشادات",
    "html": "<h4 class=\"sh\">الشيك ليست: سبعة أسئلة قبل قرار المضاد التجريبي</h4>\n<p>قبل ما تقرر المضاد الحيوي التجريبي في أي موقف، لازم تجاوب على سبعة أسئلة بالترتيب:</p>\n<ul><li>إيه المسببات الشائعة في المكان ده؟</li><li>إيه المضاد الحيوي الأساسي الموصى به حسب المسببات الشائعة؟</li><li>هل تغطية الـ <span class=\"tm\">MRSA</span> مطلوبة؟</li><li>هل تغطية <span class=\"tm\">Pseudomonas</span> المقلية مطلوبة؟</li><li>هل تغطية سالب الجرام متعدد المقاومة مطلوبة؟</li><li>هل تغطية الفطريات مطلوبة؟</li><li>هل العيان معرض لسمية دواء معينة؟</li></ul>\n<h4 class=\"sh\">المضاد التجريبي في المواقف الشائعة</h4>\n<div class=\"tw\"><table><thead><tr><th>الموقف</th><th>المسببات</th><th>المضاد الأساسي</th><th><span class=\"tm\">MRSA</span></th><th><span class=\"tm\">PSAR</span></th><th><span class=\"tm\">MDR</span> سالب</th><th>الفطريات</th></tr></thead><tbody><tr><td><b>قدم سكري شديد</b></td><td>ميكروبات متعددة</td><td>الـ beta-lactam واسع المدى</td><td>ضروري</td><td>ضروري</td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td></tr><tr><td><b>التهاب نسيج خلوي شديد</b></td><td>موجب الجرام عادة، <span class=\"tm\">Staphylococcus</span> و <span class=\"tm\">Streptococcus</span>، ونادرا <span class=\"tm\">Pseudomonas</span></td><td><span class=\"tm\">vancomycin</span> أو <span class=\"tm\">linezolid</span></td><td>ضروري</td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td></tr><tr><td><b>التهاب رئوي مجتمعي شديد</b></td><td>موجب الجرام مع غير النمطية</td><td>الـ beta-lactam مع <span class=\"tm\">macrolide</span> أو <span class=\"tm\">doxycycline</span> أو <span class=\"tm\">quinolone</span></td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td></tr><tr><td><b>التهاب رئوي مكتسب في المستشفى</b></td><td>موجب الجرام، والمقاوم <span class=\"tm\">methicillin</span>، <span class=\"tm\">Pseudomonas</span></td><td>الـ beta-lactam ممتد مع <span class=\"tm\">quinolone</span></td><td>مطلوب</td><td>مطلوب، بمادة تانية ضد سالب الجرام</td><td>ممكن يكون مطلوب</td><td>غالبا مش محتاج</td></tr><tr><td><b>تعفن بطني مجتمعي</b></td><td>موجب الجرام و <span class=\"tm\">Enterococcus</span>، وسالب الجرام، واللاهوائيات</td><td>الـ beta-lactam واسع المدى مع <span class=\"tm\">metronidazole</span></td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td><td>غالبا مش محتاج</td><td>ممكن يكون مطلوب</td></tr><tr><td><b>تعفن بطني مستشفوي معقد</b></td><td>سالب الجرام عادة، وممكن موجب، وأحيانا <span class=\"tm\">Pseudomonas</span></td><td>الـ beta-lactam واسع المدى مع <span class=\"tm\">metronidazole</span></td><td>ضروري</td><td>ضروري، بمادة تانية ضد سالب الجرام</td><td>ممكن يكون مطلوب</td><td>ضروري</td></tr></tbody></table></div>\n<h4 class=\"sh\">إرشادات علاج سالب الجرام متعدد المقاومة، 2022</h4>\n<ul><li><b><span class=\"tm\">Acinetobacter baumannii</span></b>: التركيب المبني على <span class=\"tm\">carbapenem</span> مش موصى به إلا لو الحد الأدنى المثبط <span class=\"tm\">meropenem</span> أقل من أو يساوي 8 مجم/لتر. ونستخدم اتنين أو أكتر من: تركيبات <span class=\"tm\">sulbactam</span> وpolymyxins، <span class=\"tm\">aminoglycoside / tigecycline</span> حسب الحساسية.</li><li><b><span class=\"tm\">Pseudomonas aeruginosa</span></b>: الاختيار الأول هو <span class=\"tm\">ceftolozane</span> مع <span class=\"tm\">tazobactam</span> أو اتنين أو أكتر من polymyxins <span class=\"tm\">aminoglycoside</span> و <span class=\"tm\">fosfomycin</span>.</li><li><b><span class=\"tm\">Enterobacteriaceae</span></b>: التركيب المبني على <span class=\"tm\">carbapenem</span> مش موصى به إلا لو الحد الأدنى المثبط <span class=\"tm\">meropenem</span> أقل من أو يساوي 8 مجم/لتر. والاختيار الأول هو <span class=\"tm\">ceftazidime</span> مع avibactam <span class=\"tm\">aztreonam</span> أو اتنين أو أكتر من polymyxins <span class=\"tm\">aminoglycoside</span> و <span class=\"tm\">fosfomycin / tigecycline</span>.</li></ul>\n<h4 class=\"sh\">إدارة سالب الجرام المقاوم carbapenem</h4>\n<div class=\"tw\"><table><thead><tr><th><span class=\"tm\">Acinetobacter baumannii</span></th><th><span class=\"tm\">Enterobacteriaceae</span></th><th><span class=\"tm\">Pseudomonas aeruginosa</span></th></tr></thead><tbody><tr><td>مفيش اختيار أول محدد، والتركيب حسب الحساسية</td><td><span class=\"tm\">ceftazidime</span> مع avibactam <span class=\"tm\">aztreonam</span></td><td><span class=\"tm\">ceftolozane</span> مع <span class=\"tm\">tazobactam</span></td></tr><tr><td>أو نركب اتنين أو أكتر من: polymyxin، <span class=\"tm\">aminoglycoside / tigecycline</span> تركيبات <span class=\"tm\">sulbactam</span></td><td>أو نركب اتنين أو أكتر من: polymyxin، <span class=\"tm\">aminoglycoside / tigecycline / fosfomycin</span></td><td>أو نركب اتنين أو أكتر من: polymyxin، <span class=\"tm\">aminoglycoside / fosfomycin</span></td></tr></tbody></table></div>\n<p>والخلاصة إن الإرشادات مش قائمة أدوية تحفظ، لكنها إجابات مرتبة على سبعة أسئلة، وكل موقف ليه تغطية مختلفة حسب المسببات المتوقعة فيه، والتوسيع بيبقى بناء على وجود خطر حقيقي للمقاومة أو للفطريات، مش بشكل روتيني.</p>",
    "questions": [
      {
        "q": "إيه أول سؤال في الشيك ليست قبل قرار المضاد التجريبي؟",
        "opts": [
          "A. إيه المسببات الشائعة في المكان ده؟",
          "B. هل العيان عنده حساسية؟",
          "C. إيه سعر الدواء؟",
          "D. هل العيان محتاج عملية؟"
        ],
        "ans": "A",
        "why": "الفصل بيرتب سبعة أسئلة، وأولها المسببات الشائعة في المكان، وبعدها المضاد الأساسي الموصى به حسب المسببات، وبعدين تغطية المقاوم methicillin Pseudomonas وسالب الجرام متعدد المقاومة والفطريات، وأخيرا سمية الدواء.",
        "others": [
          "B — مش أول سؤال في القائمة.",
          "C — مش من الأسئلة.",
          "D — مش من الأسئلة."
        ]
      },
      {
        "q": "في القدم السكري الشديد، إيه التغطية المطلوبة؟",
        "opts": [
          "A. المقاوم methicillin Pseudomonas ضروريين، والمتعدد المقاومة والفطريات غالبا مش محتاجين.",
          "B. الفطريات ضرورية.",
          "C. مفيش تغطية Pseudomonas.",
          "D. macrolide لوحده."
        ],
        "ans": "A",
        "why": "الفصل بيقول في القدم السكري الشديد المسببات متعددة، والمضاد الأساسي beta-lactam واسع المدى، وتغطية المقاوم methicillin ضرورية، وتغطية Pseudomonas ضرورية، وتغطية سالب الجرام متعدد المقاومة والفطريات غالبا مش محتاجة.",
        "others": [
          "B — غالبا مش محتاجة.",
          "C — Pseudomonas ضرورية.",
          "D — مش كفاية."
        ]
      },
      {
        "q": "إيه المضاد الأساسي في التهاب النسيج الخلوي الشديد؟",
        "opts": [
          "A. vancomycin أو linezolid.",
          "B. carbapenem.",
          "C. metronidazole.",
          "D. colistin."
        ],
        "ans": "A",
        "why": "الفصل بيقول المسببات في التهاب النسيج الخلوي الشديد موجبة الجرام عادة، Staphylococcus و Streptococcus، ونادرا Pseudomonas، والمضاد الأساسي vancomycin أو linezolid وتغطية المقاوم methicillin ضرورية.",
        "others": [
          "B — مش الأساسي هنا.",
          "C — للاهوائيات.",
          "D — للحالات المعقدة."
        ]
      },
      {
        "q": "إيه اللي بيفرق بين الالتهاب الرئوي المجتمعي الشديد والمكتسب في المستشفى في التغطية؟",
        "opts": [
          "A. المجتمعي غالبا مش محتاج تغطية للمقاوم methicillin ولا Pseudomonas، والمستشفوي الاتنين مطلوبين.",
          "B. الاتنين زي بعض.",
          "C. المستشفوي مش محتاج Pseudomonas.",
          "D. المجتمعي محتاج colistin."
        ],
        "ans": "A",
        "why": "الفصل بيقول في الالتهاب الرئوي المجتمعي الشديد تغطية المقاوم methicillin Pseudomonas وسالب الجرام متعدد المقاومة غالبا مش محتاجة، وفي المكتسب في المستشفى تغطية المقاوم methicillin مطلوبة، Pseudomonas مطلوبة بمادة تانية ضد سالب الجرام، والمتعدد المقاومة ممكن يكون مطلوب.",
        "others": [
          "B — فيه فرق واضح.",
          "C — Pseudomonas مطلوبة فيه.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "في التعفن البطني المستشفوي المعقد، إيه التغطية المطلوبة؟",
        "opts": [
          "A. المقاوم methicillin Pseudomonas والفطريات ضروريين.",
          "B. مفيش تغطية للمقاوم methicillin.",
          "C. الفطريات غالبا مش محتاجة.",
          "D. quinolone لوحده."
        ],
        "ans": "A",
        "why": "الفصل بيقول في التعفن البطني المستشفوي المعقد المضاد الأساسي beta-lactam واسع المدى مع metronidazole وتغطية المقاوم methicillin ضرورية، Pseudomonas ضرورية بمادة تانية، والفطريات ضرورية.",
        "others": [
          "B — ضرورية.",
          "C — ضرورية هنا.",
          "D — مش كفاية."
        ]
      },
      {
        "q": "إمتى يكون التركيب المبني على carbapenem موصى به في سالب الجرام متعدد المقاومة؟",
        "opts": [
          "A. لو الحد الأدنى المثبط meropenem أقل من أو يساوي 8 مجم/لتر.",
          "B. في كل الحالات.",
          "C. لو المزرعة سلبية.",
          "D. لو العيان عنده فشل كلوي."
        ],
        "ans": "A",
        "why": "الفصل بيقول التركيب المبني على carbapenem مش موصى به إلا لو الحد الأدنى المثبط meropenem أقل من أو يساوي 8 مجم/لتر، وده مذكور في Acinetobacter وفي Enterobacteriaceae.",
        "others": [
          "B — غلط.",
          "C — مش الشرط.",
          "D — مش الشرط."
        ]
      },
      {
        "q": "إيه الاختيار الأول في Pseudomonas المقاومة؟",
        "opts": [
          "A. ceftolozane مع tazobactam.",
          "B. vancomycin.",
          "C. metronidazole.",
          "D. tigecycline لوحده."
        ],
        "ans": "A",
        "why": "الفصل بيقول في Pseudomonas الاختيار الأول هو ceftolozane مع tazobactam أو اتنين أو أكتر من polymyxins / aminoglycoside وfosfomycin.",
        "others": [
          "B — للموجب.",
          "C — للاهوائيات.",
          "D — tigecycline من البدائل المشتركة مش الاختيار الأول."
        ]
      },
      {
        "q": "إيه الاختيار الأول في Enterobacteriaceae المقاومة carbapenem؟",
        "opts": [
          "A. ceftazidime مع avibactam أو aztreonam.",
          "B. ampicillin لوحده.",
          "C. macrolide.",
          "D. vancomycin."
        ],
        "ans": "A",
        "why": "الفصل بيقول في Enterobacteriaceae الاختيار الأول هو ceftazidime مع avibactam أو aztreonam أو اتنين أو أكتر من polymyxins / aminoglycoside وfosfomycin / tigecycline.",
        "others": [
          "B — مش كفاية.",
          "C — مش للجرام السالب.",
          "D — للموجب."
        ]
      }
    ],
    "cards": [
      {
        "q": "الشيك ليست: أول سؤالين؟",
        "a": "المسببات الشائعة في المكان، والمضاد الأساسي الموصى به حسب هذه المسببات."
      },
      {
        "q": "الشيك ليست: الأسئلة الخمسة الباقية؟",
        "a": "تغطية المقاوم methicillin، Pseudomonas، وسالب الجرام متعدد المقاومة، والفطريات، وسمية دواء معينة."
      },
      {
        "q": "القدم السكري الشديد؟",
        "a": "مسببات متعددة، beta-lactam واسع المدى، وتغطية المقاوم methicillin Pseudomonas ضروريتان، والمتعدد المقاومة والفطريات غالبا مش محتاجين."
      },
      {
        "q": "التهاب النسيج الخلوي الشديد؟",
        "a": "موجب الجرام عادة، Staphylococcus و Streptococcus، vancomycin أو linezolid وتغطية المقاوم methicillin ضرورية."
      },
      {
        "q": "الالتهاب الرئوي المجتمعي الشديد؟",
        "a": "موجب الجرام مع غير النمطية، وbeta-lactam مع macrolide أو doxycycline أو quinolone وباقي التغطيات غالبا مش محتاجة."
      },
      {
        "q": "الالتهاب الرئوي المكتسب في المستشفى؟",
        "a": "beta-lactam ممتد مع quinolone وتغطية المقاوم methicillin Pseudomonas مطلوبة، والمتعدد المقاومة ممكن يكون مطلوب."
      },
      {
        "q": "التعفن البطني المجتمعي؟",
        "a": "موجب الجرام وEnterococcus وسالب الجرام واللاهوائيات، وbeta-lactam واسع المدى مع metronidazole والفطريات ممكن تكون مطلوبة."
      },
      {
        "q": "التعفن البطني المستشفوي المعقد؟",
        "a": "beta-lactam واسع المدى مع metronidazole وتغطية المقاوم methicillin Pseudomonas والفطريات ضرورية."
      },
      {
        "q": "قاعدة carbapenem في سالب الجرام متعدد المقاومة؟",
        "a": "التركيب المبني على carbapenem مش موصى به إلا لو الحد الأدنى المثبط meropenem أقل من أو يساوي 8 مجم/لتر."
      },
      {
        "q": "الاختيار الأول Pseudomonas وEnterobacteriaceae؟",
        "a": "Pseudomonas: ceftolozane مع tazobactam. Enterobacteriaceae: ceftazidime مع avibactam أو aztreonam."
      }
    ],
    "audio": {
      "src": "audio/abx-ch5.mp3",
      "dur": "4:02",
      "title": "5. Guidelines",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch6",
    "n": 6,
    "en": "What should the physician know about antifungal drugs?",
    "ar": "مضادات الفطريات",
    "html": "<h4 class=\"sh\">ليه الفطريات مشكلة في العناية؟</h4>\n<p>العدوى الفطرية حالات خطيرة في المرضى المصابين بأمراض حرجة، والوفيات فيها من 20 لـ 40% في <span class=\"tm\">candidiasis</span>، وأكتر من 50% في <span class=\"tm\">Aspergillus</span>.</p>\n<p>والعدوى الفطرية في مرضى العناية الجراحية بتتقسم لمجموعتين: مرضى عملوا جراحة معقدة وأصابهم عدوى فطرية، ومرضى عندهم عدوى فطرية أولية ممكن تحتاج تدخل جراحي كجزء من إدارتها، زي <span class=\"tm\">Aspergillus</span> الرئوي الغازي.</p>\n<h4 class=\"sh\">عائلات مضادات الفطريات</h4>\n<ul><li><b><span class=\"tm\">polyenes</span></b>: <span class=\"tm\">amphotericin B</span>.</li><li><b><span class=\"tm\">azoles</span></b>: <span class=\"tm\">fluconazole / voriconazole</span>.</li><li><b><span class=\"tm\">echinocandins</span></b>: <span class=\"tm\">caspofungin</span>، <span class=\"tm\">micafungin</span>، <span class=\"tm\">anidulafungin</span>.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>المقارنة</th><th><span class=\"tm\">polyenes</span></th><th><span class=\"tm\">azoles</span></th><th><span class=\"tm\">echinocandins</span></th></tr></thead><tbody><tr><td><b>الفعل</b></td><td>تكوين ثقوب في غشاء الخلية، قاتل للفطر</td><td>تثبيط تخليق ergosterol فيتوقف النمو، موقف للنمو</td><td>تثبيط تخليق beta-glucan فيتوقف تخليق جدار الخلية، قاتل للفطر</td></tr><tr><td><b>الأدوية</b></td><td><span class=\"tm\">amphotericin B</span></td><td><span class=\"tm\">fluconazole / voriconazole</span></td><td><span class=\"tm\">caspofungin / micafungin / anidulafungin</span></td></tr><tr><td><b>المزايا</b></td><td>قوي جدا، وقتل سريع، وتأثير ما بعد المضاد الفطري</td><td>شكل فموي، وتوزيع واسع يشمل الجهاز العصبي المركزي، وتركيز عالي في البول</td><td>أعراض جانبية أقل، وتفاعلات دوائية قليلة</td></tr><tr><td><b>العيوب</b></td><td>سمية كلوية عالية</td><td><span class=\"tm\">voriconazole</span> سام للكبد ومش مفيد في عدوى البول، <span class=\"tm\">fluconazole</span> محتاج تعديل جرعة كلوي، والاتنين فيهم مقاومة وتفاعلات دوائية</td><td>مفيش نفاذ للجهاز العصبي المركزي ولا للعين ولا للبول، وغالي</td></tr><tr><td><b>الاستخدامات</b></td><td>خط أول في داء الأنسجة العميقة زي Histoplasma و Blastomyces و mucormycosis، وخط تاني في <span class=\"tm\">Aspergillus</span> وcoccidioidomycosis</td><td><span class=\"tm\">fluconazole</span> للوقاية وعلاج <span class=\"tm\">Candida</span> الفموية والجهازية، <span class=\"tm\">voriconazole</span> <span class=\"tm\">Candida</span> المريئية وخط أول في <span class=\"tm\">Aspergillus</span></td><td>خط أول في <span class=\"tm\">Candida</span> الغازية والبطنية، وللوقاية</td></tr></tbody></table></div>\n<p>وملاحظة مهمة: <span class=\"tm\">voriconazole</span> قاتل للفطر ضد <span class=\"tm\">Aspergillus</span>.</p>\n<h4 class=\"sh\">طيف مضادات الفطريات</h4>\n<div class=\"tw\"><table><thead><tr><th>الفطر</th><th><span class=\"tm\">amphotericin B</span></th><th><span class=\"tm\">fluconazole</span></th><th><span class=\"tm\">voriconazole</span></th><th><span class=\"tm\">echinocandins</span></th></tr></thead><tbody><tr><td><b><span class=\"tm\">Candida albicans</span> و Candida parapsilosis و Candida tropicalis</b></td><td>قوي</td><td>قوي</td><td>قوي</td><td>قوي</td></tr><tr><td><b><span class=\"tm\">Candida</span> جلابرا</b></td><td>قوي</td><td>متوسط</td><td>قوي</td><td>متوسط</td></tr><tr><td><b><span class=\"tm\">Candida krusei</span></b></td><td>قوي</td><td>ضعيف</td><td>قوي</td><td>قوي</td></tr><tr><td><b><span class=\"tm\">Candida lusitaniae</span></b></td><td>ضعيف</td><td>قوي</td><td>قوي</td><td>قوي</td></tr><tr><td><b><span class=\"tm\">Aspergillus fumigatus</span> و Aspergillus niger</b></td><td>قوي</td><td>ضعيف</td><td>قوي</td><td>متوسط</td></tr><tr><td><b><span class=\"tm\">Aspergillus flavus</span></b></td><td>متوسط</td><td>ضعيف</td><td>قوي</td><td>متوسط</td></tr><tr><td><b><span class=\"tm\">Aspergillus terreus</span></b></td><td>ضعيف</td><td>ضعيف</td><td>قوي</td><td>متوسط</td></tr><tr><td><b>Cryptococcus و Blastomyces و Coccidioides</b></td><td>قوي</td><td>قوي</td><td>قوي</td><td>ضعيف</td></tr><tr><td><b>Histoplasma capsulatum</b></td><td>قوي</td><td>متوسط</td><td>قوي</td><td>ضعيف</td></tr><tr><td><b>Mucor</b></td><td>قوي</td><td>ضعيف</td><td>ضعيف</td><td>ضعيف</td></tr></tbody></table></div>\n<h4 class=\"sh\">الحرائك الدوائية لمضادات الفطريات</h4>\n<p><span class=\"tm\">amphotericin B</span> <span class=\"tm\">echinocandins</span> توافرها الفموي ضعيف، فمفيش لها شكل فموي، وارتباطها البروتيني عالي، فمفيش لها نفاذ للسائل النخاعي ولا للزجاجية. ورغم ضعف نفاذ <span class=\"tm\">amphotericin</span> للجهاز العصبي المركزي، فهو مفيد في التهاب السحايا بCryptococcus.</p>\n<div class=\"tw\"><table><thead><tr><th>المقارنة</th><th><span class=\"tm\">amphotericin B</span></th><th><span class=\"tm\">fluconazole</span></th><th><span class=\"tm\">voriconazole</span></th><th><span class=\"tm\">echinocandins</span></th></tr></thead><tbody><tr><td><b>التوافر الفموي</b></td><td>أقل من 5%، مفيش شكل فموي</td><td>أكتر من 90%</td><td>أكتر من 90%</td><td>أقل من 5%، مفيش شكل فموي</td></tr><tr><td><b>الارتباط بالبروتين</b></td><td>أكتر من 95%</td><td>12%</td><td>58%</td><td>أكتر من 95%</td></tr><tr><td><b>النفاذ للسائل النخاعي</b></td><td>أقل من 5%</td><td>أكتر من 60%</td><td>أكتر من 60%</td><td>أقل من 5%</td></tr><tr><td><b>النفاذ للزجاجية</b></td><td>من صفر لـ 38%</td><td>أكتر من 60%</td><td>أكتر من 60%</td><td>صفر</td></tr><tr><td><b>الأيض</b></td><td>غالبا مش بيتأيض، وأيض كبدي بسيط</td><td>كبدي بسيط</td><td>كبدي</td><td>كبدي، ما عدا <span class=\"tm\">anidulafungin</span></td></tr><tr><td><b>الإخراج</b></td><td>البراز</td><td>البول</td><td>البول</td><td>البول، ما عدا <span class=\"tm\">anidulafungin</span> في البراز</td></tr></tbody></table></div>\n<h4 class=\"sh\">إرشادات invasive candidiasis في غير نقص العدلات</h4>\n<ul><li><b>الاختيار الأول</b>: <span class=\"tm\">echinocandin</span>، <span class=\"tm\">fluconazole</span> بديل مناسب في المرضى غير الحرجة اللي مش محتمل تكون عندهم <span class=\"tm\">Candida</span> مقاومة <span class=\"tm\">fluconazole</span>.</li><li><b>اختبار الحساسية</b>: ضروري <span class=\"tm\">azoles</span> في كل المرضى، وضروري <span class=\"tm\">echinocandin</span> في <span class=\"tm\">Candida</span> جلابرا <span class=\"tm\">Candida</span> بارابسيلوسيس.</li><li><b>التحويل من <span class=\"tm\">echinocandin</span></b>: <span class=\"tm\">fluconazole</span> بعد 5 لـ 7 أيام في المرضى المستقرين اللي العزلات عندهم حساسة <span class=\"tm\">fluconazole / voriconazole</span> أو <span class=\"tm\">fluconazole</span> عالي الجرعة في <span class=\"tm\">Candida</span> جلابرا الحساسة لأي منهم.</li><li><b><span class=\"tm\">amphotericin B</span></b>: لو العزلة مقاومة لكل الأدوية التانية أو مفيش دواء تاني متاح، والتحويل <span class=\"tm\">fluconazole</span> بعد 5 لـ 7 أيام لو العزلة حساسة.</li></ul>\n<h4 class=\"sh\">خطوط إدارة أخرى والمتابعة</h4>\n<ul><li>إزالة القسطرة الوريدية المركزية لو مشتبه إنها مصدر العدوى.</li><li>فحص العيون إلزامي لكل المرضى خلال أسبوع من التشخيص.</li><li>مزارع دم يوم بعد يوم لحد ما تختفي <span class=\"tm\">Candida</span> من الدم.</li><li>مدة العلاج 14 يوم بعد التخلص الموثق من <span class=\"tm\">Candida</span> في الدم واختفاء الأعراض.</li></ul>\n<h4 class=\"sh\">العلاج التجريبي والوقاية</h4>\n<ul><li>العلاج الفطري التجريبي بيتنظر فيه في المرضى الحرجة اللي عندهم عوامل خطر ل<span class=\"tm\">invasive candidiasis</span> ومفيش سبب تاني معروف للحمى، ويتبني على تقييم عوامل الخطر والعلامات البديلة أو بيانات المزرعة من مواقع غير معقمة.</li><li>ويبدأ في أسرع وقت في المرضى اللي عندهم عوامل الخطر دي وعندهم علامات صدمة تعفنية.</li><li>ويتنظر إيقافه في المرضى اللي مفيش استجابة سريرية للعلاج التجريبي بعد 4 لـ 5 أيام ومفيش دليل لاحق على <span class=\"tm\">invasive candidiasis</span> أو عندهم اختبار تشخيصي سلبي.</li><li>الوقاية: <span class=\"tm\">fluconazole</span> أو <span class=\"tm\">echinocandin</span> في المرضى عاليي الخطورة ل<span class=\"tm\">invasive candidiasis</span>، والاستحمام اليومي بchlorhexidine لمرضى العناية ممكن يقلل خطر عدوى الدم بما فيها <span class=\"tm\">Candida</span>.</li></ul>\n<h4 class=\"sh\">candidiasis في البطن والجهاز التنفسي والبول</h4>\n<ul><li><b>البطني</b>: العلاج الفطري التجريبي بيتنظر فيه في المرضى اللي عندهم دليل سريري على عدوى داخل البطن مع عوامل خطر <span class=\"tm\">Candida</span>، زي جراحة بطنية حديثة أو تسريب مفاغرة أو التهاب بنكرياس منخر. واختيار المضاد زي <span class=\"tm\">candidiasis</span> في غير نقص العدلات، ومدة العلاج بتتحدد بمدى كفاية السيطرة على المصدر.</li><li><b>الجهاز التنفسي</b>: عزل <span class=\"tm\">Candida</span> من الإفرازات التنفسية عادة بيعني استيطان ونادرا بيحتاج علاج.</li><li><b>البولي بدون أعراض</b>: نشيل العوامل المهيئة زي القسطرة، ومفيش مضادات فطرية إلا في المرضى عاليي الخطورة زي نقص العدلات والأطفال حديثي الولادة منخفضي الوزن جدا، وفيهم بيتعامل كداء <span class=\"tm\">Candida</span> غازي، أو المرضى اللي هيعملوا إجراءات مسالك بولية، وفيهم <span class=\"tm\">fluconazole</span> فموي كام يوم قبل وبعد الجراحة.</li><li><b>البولي بأعراض</b>: نشيل العوامل المهيئة زي القسطرة والانسداد والحصاوي، <span class=\"tm\">fluconazole</span> الفموي 14 يوم للأنواع الحساسة، <span class=\"tm\">amphotericin B</span> الفموي أو flucytosine من 7 لـ 10 أيام مع غسيل <span class=\"tm\">amphotericin B</span> في حالة التهاب المثانة للأنواع المقاومة <span class=\"tm\">fluconazole</span>.</li></ul>",
    "questions": [
      {
        "q": "إيه نسبة الوفيات في candidiasis Aspergillus عند مرضى العناية؟",
        "opts": [
          "A. من 20 لـ 40% في candidiasis وأكتر من 50% في Aspergillus.",
          "B. أقل من 5% في الاتنين.",
          "C. 10% في الاتنين.",
          "D. أكتر من 90% في الاتنين."
        ],
        "ans": "A",
        "why": "الفصل بيقول العدوى الفطرية حالات خطيرة في المرضى الحرجة، والوفيات من 20 لـ 40% في candidiasis وأكتر من 50% في Aspergillus.",
        "others": [
          "B — أقل بكتير.",
          "C — غلط.",
          "D — أعلى من الواقع المذكور."
        ]
      },
      {
        "q": "إيه آلية عمل echinocandins؟",
        "opts": [
          "A. تثبيط تخليق beta-glucan فيتوقف تخليق جدار الخلية، وهي قاتلة للفطر.",
          "B. تكوين ثقوب في غشاء الخلية.",
          "C. تثبيط تخليق ergosterol.",
          "D. تثبيط تخليق البروتين."
        ],
        "ans": "A",
        "why": "جدول العائلات بيقول echinocandins بتثبط تخليق beta-glucan فيتوقف تخليق جدار الخلية، وهي قاتلة للفطر، أما polyenes فبتكوّن ثقوب في الغشاء azoles بتثبط ergosterol وتوقف النمو.",
        "others": [
          "B — ده فعل polyenes.",
          "C — ده فعل azoles.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه عيوب echinocandins؟",
        "opts": [
          "A. مفيش نفاذ للجهاز العصبي المركزي ولا للعين ولا للبول، وغالية.",
          "B. سمية كلوية عالية.",
          "C. سامة للكبد.",
          "D. بتعمل تفاعلات دوائية كتير."
        ],
        "ans": "A",
        "why": "الجدول بيقول عيوب echinocandins إن مفيش نفاذ للجهاز العصبي المركزي ولا للعين ولا للبول، وإنها غالية، ومزاياها أعراض جانبية أقل وتفاعلات دوائية قليلة.",
        "others": [
          "B — دي سمية amphotericin B.",
          "C — دي سمية voriconazole.",
          "D — بالعكس، تفاعلاتها قليلة."
        ]
      },
      {
        "q": "مين أول اختيار في invasive candidiasis في غير نقص العدلات؟",
        "opts": [
          "A. echinocandin، fluconazole بديل مناسب في غير الحرجة.",
          "B. amphotericin B أول اختيار.",
          "C. voriconazole أول اختيار.",
          "D. مفيش علاج."
        ],
        "ans": "A",
        "why": "الفصل بيقول الاختيار الأول echinocandin، fluconazole بديل مناسب في المرضى غير الحرجة اللي مش محتمل تكون عندهم Candida مقاومة fluconazole amphotericin B بيتستخدم لو العزلة مقاومة لكل الأدوية التانية.",
        "others": [
          "B — بيتستخدم في المقاومة.",
          "C — voriconazole خط أول في Aspergillus.",
          "D — غلط."
        ]
      },
      {
        "q": "إمتى نعمل اختبار حساسية echinocandin؟",
        "opts": [
          "A. في Candida glabrata Candida بارابسيلوسيس.",
          "B. في كل المرضى.",
          "C. مش بنعمله خالص.",
          "D. في Candida ألبيكانس بس."
        ],
        "ans": "A",
        "why": "الفصل بيقول اختبار الحساسية azoles ضروري في كل المرضى، واختبار echinocandin ضروري في Candida glabrata Candida بارابسيلوسيس.",
        "others": [
          "B — ده azoles.",
          "C — مطلوب في حالات محددة.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه مدة العلاج في invasive candidiasis؟",
        "opts": [
          "A. 14 يوم بعد التخلص الموثق واختفاء الأعراض.",
          "B. 3 أيام.",
          "C. 6 أسابيع.",
          "D. لحد ما الحرارة تنزل بس."
        ],
        "ans": "A",
        "why": "الفصل بيقول مدة العلاج 14 يوم بعد التخلص الموثق من Candida في الدم واختفاء أعراض candidiasis.",
        "others": [
          "B — قصيرة جدا.",
          "C — أطول من المذكور.",
          "D — مش المذكور."
        ]
      },
      {
        "q": "إيه التعامل مع Candida المعزولة من الإفرازات التنفسية؟",
        "opts": [
          "A. عادة استيطان ونادرا بيحتاج علاج.",
          "B. علاج فطري فوري في كل الحالات.",
          "C. استئصال رئة.",
          "D. إيقاف التغذية."
        ],
        "ans": "A",
        "why": "الفصل بيقول عزل Candida من الإفرازات التنفسية عادة بيعني استيطان ونادرا بيحتاج علاج.",
        "others": [
          "B — مش في كل الحالات.",
          "C — مش مذكور.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "في Candida البولية بدون أعراض، إمتى نستخدم مضادات فطرية؟",
        "opts": [
          "A. في عاليي الخطورة زي نقص العدلات والأطفال حديثي الولادة منخفضي الوزن جدا، والمرضى اللي هيعملوا إجراءات مسالك بولية.",
          "B. في كل المرضى.",
          "C. ممنوعة تماما.",
          "D. في الحالات المصحوبة بحصاوي بس."
        ],
        "ans": "A",
        "why": "الفصل بيقول في Candida البولية بدون أعراض نشيل العوامل المهيئة زي القسطرة، ومفيش مضادات فطرية إلا في المرضى عاليي الخطورة زي نقص العدلات والأطفال حديثي الولادة منخفضي الوزن جدا، أو المرضى اللي هيعملوا إجراءات مسالك بولية.",
        "others": [
          "B — غلط.",
          "C — فيه استثناءات.",
          "D — مش الشرط المذكور."
        ]
      }
    ],
    "cards": [
      {
        "q": "وفيات العدوى الفطرية؟",
        "a": "من 20 لـ 40% في candidiasis، وأكتر من 50% في Aspergillus."
      },
      {
        "q": "عائلات مضادات الفطريات؟",
        "a": "polyenes: amphotericin B. azoles: fluconazole / voriconazole. echinocandins: caspofungin micafungin anidulafungin."
      },
      {
        "q": "فعل كل عائلة؟",
        "a": "polyenes بتكوّن ثقوب في الغشاء وقتل، azoles بتثبط ergosterol وتوقف النمو، echinocandins بتثبط beta-glucan في جدار الخلية وقتل."
      },
      {
        "q": "مزايا وعيوب amphotericin B؟",
        "a": "مزاياه قوي جدا وقتل سريع وتأثير ما بعد المضاد الفطري، وعيوبه سمية كلوية عالية."
      },
      {
        "q": "مزايا وعيوب echinocandins؟",
        "a": "أعراض جانبية أقل وتفاعلات دوائية قليلة، لكن مفيش نفاذ للجهاز العصبي المركزي ولا للعين ولا للبول، وغالية."
      },
      {
        "q": "ملاحظة voriconazole المهمة؟",
        "a": "قاتل للفطر ضد Aspergillus، لكنه سام للكبد ومش مفيد في عدوى البول."
      },
      {
        "q": "amphotericin B والنفاذ للجهاز العصبي المركزي؟",
        "a": "نفاذه ضعيف، لكنه مفيد في التهاب السحايا بCryptococcus."
      },
      {
        "q": "خطوط المتابعة في invasive candidiasis؟",
        "a": "إزالة القسطرة المشتبه كمصدر، وفحص عيون خلال أسبوع، ومزارع دم يوم بعد يوم، ومدة علاج 14 يوم بعد التخلص الموثق واختفاء الأعراض."
      },
      {
        "q": "التحويل من echinocandin؟",
        "a": "fluconazole بعد 5 لـ 7 أيام في المستقرين بحساسية fluconazole / voriconazole أو fluconazole عالي الجرعة في Candida glabrata."
      },
      {
        "q": "Candida البولية بأعراض؟",
        "a": "نشيل العوامل المهيئة، fluconazole الفموي 14 يوم للحساسة، amphotericin B الفموي أو flucytosine 7 لـ 10 أيام مع غسيل amphotericin B في التهاب المثانة للمقاومة."
      }
    ],
    "audio": {
      "src": "audio/abx-ch6.mp3",
      "dur": "4:54",
      "title": "6. What should the physician know about antifungal drugs?",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch7",
    "n": 7,
    "en": "Summary for uses and toxicity",
    "ar": "خلاصة الاستخدامات والسمية",
    "html": "<h4 class=\"sh\">استخدامات المضادات الحيوية حسب موقع العدوى</h4>\n<p>الجدول بيجمع كل مضادات البكتيريا اللي في الفصل في مكان واحد، وبيوضح لكل دواء المواقع اللي ينفع فيها.</p>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>الدم</th><th>الالتهاب الرئوي</th><th>المسالك البولية</th><th>الجهاز العصبي المركزي</th><th>البطن</th><th>الجلد والأنسجة الرخوة</th><th>العظم</th></tr></thead><tbody><tr><td><span class=\"tm\">Penicillin G</span></td><td></td><td></td><td></td><td>&#10003; &Theta;</td><td></td><td>&#10003; &#8226;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Amoxicillin</span></td><td></td><td></td><td>&#10003;</td><td>&#10003; &Theta;</td><td></td><td>&#10003; &#8226;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Amox/clavulanate</span></td><td></td><td></td><td>&#10003;</td><td>&#10003; &Theta;</td><td></td><td>&#10003; &#8226;</td><td></td></tr><tr><td><span class=\"tm\">Amp/sulbactam</span></td><td></td><td></td><td></td><td>&#10003; &Theta;</td><td></td><td>&#10003; &#8226;</td><td></td></tr><tr><td><span class=\"tm\">Piperacillin-tazobactam</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003; &Theta;</td><td>&#10003;</td><td>&#10003; &#8226;</td><td></td></tr><tr><td><span class=\"tm\">Ceftriaxone</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Cefotaxime</span></td><td></td><td></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Ceftazidime</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003; &#8226;</td></tr><tr><td><span class=\"tm\">Cefepime</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Ceftazidime-avibactam</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td></td><td>&#10003;</td><td>&#10003;</td><td></td></tr><tr><td><span class=\"tm\">Imipenem</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td></td><td>&#10003;</td><td>&#10003; &#8226;</td><td></td></tr><tr><td><span class=\"tm\">Meropenem</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003; &Theta;</td><td>&#10003;</td><td>&#10003; &#8226;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Ertapenem</span></td><td>&#10003;</td><td></td><td></td><td></td><td>&#10003;</td><td>&#10003; &#8226;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Metronidazole</span></td><td></td><td>&#10003;</td><td></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Clindamycin</span></td><td></td><td></td><td></td><td></td><td></td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Ciprofloxacin</span></td><td></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td></td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Levofloxacin</span></td><td></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td></td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Moxifloxacin</span></td><td></td><td>&#10003;</td><td></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Azithromycin</span></td><td></td><td>&#10003;</td><td></td><td>&#10003; &Theta;</td><td></td><td>&#10003;</td><td></td></tr><tr><td><span class=\"tm\">Clarithromycin</span></td><td></td><td>&#10003;</td><td></td><td>&#10003; &Theta;</td><td></td><td>&#10003;</td><td></td></tr><tr><td><span class=\"tm\">Doxycycline</span></td><td></td><td>&#10003;</td><td></td><td>&#10003; &Theta;</td><td></td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Tigecycline</span></td><td>&#10003; &#8224; &#8225;</td><td>&#10003; &#8225;</td><td></td><td>&#10003; &Theta;</td><td>&#10003;</td><td>&#10003;</td><td></td></tr><tr><td><span class=\"tm\">Vancomycin</span></td><td>&#10003;</td><td>&#10003;</td><td></td><td>&#10003; &#8226;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Teicoplanin</span></td><td></td><td>&#10003;</td><td></td><td></td><td></td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Aztreonam</span></td><td>&#10003;</td><td>&#10003;</td><td>&#10003;</td><td>&#10003; &Theta;</td><td></td><td>&#10003;</td><td></td></tr><tr><td><span class=\"tm\">Linezolid</span></td><td>&#10003;</td><td>&#10003;</td><td></td><td>&#10003;</td><td></td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Daptomycin</span></td><td>&#10003;</td><td></td><td></td><td>&#10003; &Theta;</td><td></td><td>&#10003;</td><td>&#10003;</td></tr><tr><td><span class=\"tm\">Fosfomycin</span></td><td>&#10003; &#8224;</td><td>&#10003; &#8224;</td><td>&#10003; &#8224;</td><td></td><td></td><td></td><td></td></tr><tr><td><span class=\"tm\">Amikacin</span></td><td>&#10003; &#8224;</td><td>&#10003; &#8224;</td><td>&#10003; &#8224;</td><td>&#10003; &#8226;</td><td></td><td>&#10003; &#8226;</td><td>&#10003; &#8226;</td></tr><tr><td><span class=\"tm\">Colistin</span></td><td>&#10003; &#8224;</td><td>&#10003; &#8224;</td><td>&#10003; &#8224;</td><td>&#10003; &#8226;</td><td></td><td>&#10003;</td><td></td></tr></tbody></table></div>\n<ul><li>المناطق الملوّنة معناها إن الدواء ينفع في نوع العدوى المقابل.</li><li><b>*</b>: تأثير متغيّر.</li><li><b>&Theta;</b>: تأثير ضعيف، لكنه بيزيد كتير مع التهاب السحايا.</li><li><b>&#8224;</b>: يُستخدم في التوليفات.</li><li><b>&#8225;</b>: يُستخدم لكن بجرعات عالية.</li></ul>\n<h4 class=\"sh\">أهم الأعراض الجانبية للمضادات الحيوية</h4>\n<p>الجدول بيقابل كل مضاد بأربع سميات أساسية، وأي خانة فيها مربع أحمر معناها إن السمية دي موجودة للدواء.</p>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>سمية كلوية</th><th>سمية كبدية</th><th>تثبيط نخاع العظم</th><th>سمية عصبية مركزية</th><th>أخرى</th></tr></thead><tbody><tr><td><span class=\"tm\">Penicillin G</span></td><td></td><td></td><td></td><td></td><td>تأق</td></tr><tr><td><span class=\"tm\">Amoxicillin</span></td><td></td><td></td><td></td><td></td><td>تأق، إسهال</td></tr><tr><td><span class=\"tm\">Amox/clavulanate</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td></td><td>تأق، إسهال</td></tr><tr><td><span class=\"tm\">Amp/sulbactam</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td></td><td>التهاب وريد، التهاب وريد خثاري، ألم في موضع الحقن</td></tr><tr><td><span class=\"tm\">Piperacillin-tazobactam</span></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td>محتوى صوديوم عالي</td></tr><tr><td><span class=\"tm\">Ceftriaxone</span></td><td></td><td></td><td></td><td></td><td>يرقان نووي، فقر دم انحلالي</td></tr><tr><td><span class=\"tm\">Cefotaxime</span></td><td></td><td></td><td></td><td></td><td>اضطراب نظم القلب لو أُعطي كبلعة سريعة (أقل من دقيقة) عبر وريد مركزي</td></tr><tr><td><span class=\"tm\">Ceftazidime</span></td><td></td><td></td><td></td><td></td><td>فقر دم انحلالي، ارتفاع <span class=\"tm\">INR</span></td></tr><tr><td><span class=\"tm\">Cefepime</span></td><td></td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td>اختبار كومبس المباشر إيجابي، ارتفاع <span class=\"tm\">INR</span></td></tr><tr><td><span class=\"tm\">Ceftazidime-avibactam</span></td><td></td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td>اختبار كومبس المباشر إيجابي</td></tr><tr><td><span class=\"tm\">Imipenem</span></td><td></td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td></tr><tr><td><span class=\"tm\">Meropenem</span></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td><span class=\"tm\">Ertapenem</span></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td><span class=\"tm\">Metronidazole</span></td><td></td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td></tr><tr><td><span class=\"tm\">Clindamycin</span></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td><span class=\"tm\">Ciprofloxacin</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td>إطالة <span class=\"tm\">QT</span>، اعتلال عصبي محيطي، اعتلال الأوتار، تمدد الأبهر، اضطراب سكر الدم، حساسية ضوئية، تفاقم الوهن العضلي الوبيل، اعتلال مفاصل</td></tr><tr><td><span class=\"tm\">Levofloxacin</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td>إطالة <span class=\"tm\">QT</span>، اعتلال عصبي محيطي، اعتلال الأوتار، تمدد الأبهر، اضطراب سكر الدم، حساسية ضوئية</td></tr><tr><td><span class=\"tm\">Moxifloxacin</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td>إطالة <span class=\"tm\">QT</span>، اعتلال عصبي محيطي، اعتلال الأوتار، تمدد الأبهر، اضطراب سكر الدم، حساسية ضوئية</td></tr><tr><td><span class=\"tm\">Azithromycin</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td></td><td>إطالة <span class=\"tm\">QT</span>، سمية أذنية</td></tr><tr><td><span class=\"tm\">Clarithromycin</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td></td><td>إطالة <span class=\"tm\">QT</span></td></tr><tr><td><span class=\"tm\">Doxycycline</span></td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td>إصابة مريئية، حساسية ضوئية، فرط تصبغ الجلد، تصبغ الأسنان، ارتفاع ضغط داخل القحف</td></tr><tr><td><span class=\"tm\">Tigecycline</span></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td></td><td>اعتلال تخثر الدم، التهاب بنكرياس، تأثيرات مضادة للبناء، حساسية ضوئية</td></tr><tr><td><span class=\"tm\">Vancomycin</span></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td>تفاعل مرتبط بالتسريب، سمية أذنية</td></tr><tr><td><span class=\"tm\">Teicoplanin</span></td><td></td><td></td><td></td><td></td><td>طفح، حمامى، حكة، ألم في موضع الحقن</td></tr><tr><td><span class=\"tm\">Linezolid</span></td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td>حماض لاكتيكي، الإسهال المرتبط بـ <span class=\"tm\">Clostridioides difficile</span>، متلازمة السيروتونين، اعتلال عصبي بصري ومحيطي</td></tr><tr><td><span class=\"tm\">Daptomycin</span></td><td></td><td></td><td></td><td></td><td>اعتلال عضلي وانحلال ربيدي، التهاب رئة حمضي، اعتلال عصبي محيطي</td></tr><tr><td><span class=\"tm\">Fosfomycin</span></td><td></td><td></td><td></td><td></td><td>اضطرابات الكهارل</td></tr><tr><td><span class=\"tm\">Amikacin</span></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td>سمية أذنية، احتمال حصار عصبي عضلي</td></tr><tr><td><span class=\"tm\">Colistin</span></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td><td></td><td style=\"background:#7a2323;color:#fff;text-align:center\">&#9679;</td><td></td></tr></tbody></table></div>\n<p>المربع الأحمر معناه وجود سمية للدواء.</p>",
    "questions": [
      {
        "q": "إيه معنى الرمز &Theta; في جدول الاستخدامات؟",
        "opts": [
          "A. تأثير ضعيف، لكنه بيزيد كتير مع التهاب السحايا.",
          "B. يُستخدم في التوليفات.",
          "C. يُستخدم بجرعات عالية.",
          "D. تأثير متغيّر."
        ],
        "ans": "A",
        "why": "دليل الجدول بيقول Θ: تأثير ضعيف، لكنه بيزيد كتير مع التهاب السحايا، و† للتوليفات، و‡ للجرعات العالية، و* للتأثير المتغيّر.",
        "others": [
          "B — ده رمز †.",
          "C — ده رمز ‡.",
          "D — ده رمز *."
        ]
      },
      {
        "q": "أي مضادات البكتيريا في الجدول تنفع في المواقع السبعة كلها؟",
        "opts": [
          "A. ceftriaxone / cefepime ceftazidime.",
          "B. metronidazole clindamycin.",
          "C. fosfomycin colistin.",
          "D. ampicillin/sulbactam amoxicillin."
        ],
        "ans": "A",
        "why": "في الجدول، صفوف ceftriaxone / cefepime ceftazidime ملوّنة في المواقع السبعة كلها، أما metronidazole clindamycin وfosfomycin colistin ففيهم خانات فاضية.",
        "others": [
          "B — metronidazole مالوش في الدم والمسالك، clindamycin مالوش في الدم والرئة والمسالك والبطن.",
          "C — fosfomycin مالوش في الجهاز العصبي ولا البطن ولا الجلد ولا العظم.",
          "D — ampicillin/sulbactam مالوش في الدم والرئة والمسالك ولا العظم."
        ]
      },
      {
        "q": "إيه الرمز اللي بيحمل معناه إن الدواء يُستخدم في التوليفات؟",
        "opts": [
          "A. †",
          "B. ‡",
          "C. Θ",
          "D. *"
        ],
        "ans": "A",
        "why": "الدليل بيقول † يُستخدم في التوليفات، زي fosfomycin / amikacin / colistin في الدم والرئة والمسالك.",
        "others": [
          "B — ده للجرعات العالية.",
          "C — ده للتأثير الضعيف اللي بيزيد مع التهاب السحايا.",
          "D — ده للتأثير المتغيّر."
        ]
      },
      {
        "q": "إيه الرمزين اللي في خانة tigecycline في الدم؟",
        "opts": [
          "A. † و ‡ مع بعض.",
          "B. Θ و *",
          "C. † بس.",
          "D. مفيش رموز."
        ],
        "ans": "A",
        "why": "خانة tigecycline في الدم فيها † و‡ مع بعض، وفي الالتهاب الرئوي ‡ بس، وفي الجهاز العصبي المركزي Θ.",
        "others": [
          "B — مش الرمزين المذكورين.",
          "C — ناقص.",
          "D — فيه رموز."
        ]
      },
      {
        "q": "أي مضاد في الجدول عنده سمية كبدية مسجلة بمربع أحمر؟",
        "opts": [
          "A. amoxicillin/clavulanic fluoroquinolones azithromycin / tigecycline.",
          "B. vancomycin / linezolid.",
          "C. amikacin / colistin.",
          "D. ceftriaxone / cefepime."
        ],
        "ans": "A",
        "why": "المربع الأحمر في عمود السمية الكبدية موجود عند amoxicillin/clavulanic ampicillin/sulbactam ciprofloxacin levofloxacin moxifloxacin azithromycin clarithromycin tigecycline.",
        "others": [
          "B — دول فيهم تثبيط نخاع العظم.",
          "C — دول سمية كلوية.",
          "D — دول من غير مربع أحمر في الكبد."
        ]
      },
      {
        "q": "أي مضاد عنده تثبيط نخاع العظم مسجل؟",
        "opts": [
          "A. piperacillin-tazobactam doxycycline vancomycin / linezolid.",
          "B. ceftriaxone cefotaxime.",
          "C. fosfomycin teicoplanin.",
          "D. metronidazole clindamycin."
        ],
        "ans": "A",
        "why": "عمود تثبيط نخاع العظم فيه مربع أحمر عند piperacillin-tazobactam doxycycline vancomycin / linezolid.",
        "others": [
          "B — مالهمش مربع أحمر في النخاع.",
          "C — مالهمش مربع أحمر في النخاع.",
          "D — مالهمش مربع أحمر في النخاع."
        ]
      },
      {
        "q": "إيه السمية المسجلة linezolid؟",
        "opts": [
          "A. تثبيط نخاع العظم، وفي عمود أخرى حماض لاكتيكي والإسهال المرتبط بـ Clostridioides difficile ومتلازمة السيروتونين واعتلال عصبي بصري ومحيطي.",
          "B. سمية كلوية بس.",
          "C. سمية كبدية بس.",
          "D. مفيش له سميات."
        ],
        "ans": "A",
        "why": "linezolid عنده مربع أحمر في عمود تثبيط نخاع العظم، وفي عمود أخرى حماض لاكتيكي والإسهال المرتبط بـ Clostridioides difficile ومتلازمة السيروتونين واعتلال عصبي بصري ومحيطي.",
        "others": [
          "B — مالوش مربع أحمر في الكلى.",
          "C — مالوش مربع أحمر في الكبد.",
          "D — عنده سميات مسجلة."
        ]
      },
      {
        "q": "إيه السمية المسجلة للdaptomycin؟",
        "opts": [
          "A. مفيش مربع أحمر في الأعمدة الأربعة، والأعراض في عمود أخرى: اعتلال عضلي وانحلال ربيدي والتهاب رئة حمضي واعتلال عصبي محيطي.",
          "B. سمية كلوية شديدة.",
          "C. تثبيط نخاع العظم.",
          "D. سمية عصبية مركزية."
        ],
        "ans": "A",
        "why": "صف daptomycin مفيش فيه مربع أحمر في الأعمدة الأربعة، وأعراضه الجانبية مكتوبة في عمود أخرى: اعتلال عضلي وانحلال ربيدي، والتهاب رئة حمضي، واعتلال عصبي محيطي.",
        "others": [
          "B — مفيش مربع أحمر في الكلى.",
          "C — مفيش مربع أحمر في النخاع.",
          "D — مفيش مربع أحمر في الجهاز العصبي المركزي."
        ]
      }
    ],
    "cards": [
      {
        "q": "دليل جدول الاستخدامات؟",
        "a": "المناطق الملوّنة معناها إن الدواء ينفع في نوع العدوى المقابل. * تأثير متغيّر. Θ تأثير ضعيف بيزيد كتير مع التهاب السحايا. † يُستخدم في التوليفات. ‡ يُستخدم لكن بجرعات عالية."
      },
      {
        "q": "مضادات تنفع في المواقع السبعة كلها؟",
        "a": "ceftriaxone / cefepime ceftazidime."
      },
      {
        "q": "مضادات بتنفع في الدم والرئة والمسالك كتوليفات؟",
        "a": "fosfomycin / amikacin / colistin وكلهم عليهم † في التلات خانات."
      },
      {
        "q": "tigecycline في الجدول؟",
        "a": "† و‡ في الدم، ‡ في الالتهاب الرئوي، Θ في الجهاز العصبي المركزي، وينفع في البطن والجلد، مالوش في المسالك ولا العظم."
      },
      {
        "q": "piperacillin-tazobactam: استخدامات وسمية؟",
        "a": "ينفع في الدم والرئة والمسالك والبطن والجلد، وΘ في الجهاز العصبي المركزي، ومالوش في العظم. سميته: كلوية ونخاع عظم وعصبية مركزية، ومحتوى صوديوم عالي."
      },
      {
        "q": "fluoroquinolones: سمية؟",
        "a": "ciprofloxacin levofloxacin moxifloxacin: كبدية وعصبية مركزية، والأعراض: إطالة QT واعتلال عصبي محيطي واعتلال أوتار وتمدد الأبهر واضطراب سكر الدم وحساسية ضوئية."
      },
      {
        "q": "مضادات بتثبط نخاع العظم؟",
        "a": "piperacillin-tazobactam doxycycline vancomycin / linezolid."
      },
      {
        "q": "مضادات بسمية كلوية في الجدول؟",
        "a": "piperacillin-tazobactam vancomycin amikacin / colistin."
      },
      {
        "q": "amikacin / colistin؟",
        "a": "الاتنين سمية كلوية وعصبية مركزية، وسمية أذنية، وحصار عصبي عضلي في عمود أخرى. amikacin كمان بيتستخدم في التوليفات في الدم والرئة والمسالك."
      },
      {
        "q": "daptomycin / linezolid؟",
        "a": "daptomycin: مفيش مربع أحمر، وأعراضه اعتلال عضلي وانحلال ربيدي والتهاب رئة حمضي واعتلال عصبي محيطي. linezolid: تثبيط نخاع العظم، وحماض لاكتيكي والإسهال المرتبط بـ Clostridioides difficile ومتلازمة السيروتونين واعتلال عصبي بصري ومحيطي."
      }
    ],
    "audio": {
      "src": "audio/abx-ch7.mp3",
      "dur": "3:10",
      "title": "7. Summary for uses and toxicity",
      "desc": "الفصل كامل بالصوت"
    }
  }
]
   },
{
     "id": "icuology",
     "en": "ICUOLOGY",
     "ar": "أيكيولوجي",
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
         "en": "Admission Sheet",
         "ar": "صفحة الدخول",
         "html": "<h4 class=\"sh\">ليه صفحة الدخول (Admission sheet) مهمة؟</h4>\n<p>الـ <span class=\"tm\">Admission sheet</span> من الحاجات المهمة جدا، وخلاله بتكون جمّعت كل بيانات عن المريض اللي معاك، وده هيفيدك في التسليم والتسلم، وكمان بيرتب دماغك وانت شغال مع المريض.</p>\n<p>بس لما المريض يدخل الرعاية، قبل ما نبدأ في الـ <span class=\"tm\">Admission sheet</span>، لازم نعمله <span class=\"tm\">stabilization</span>، وده اللي هنتعامل بيه مع أي مريض بمجرد دخوله الرعاية، وبيتم عن طريق الـ <span class=\"tm\">ABC approach</span>.</p>\n<h4 class=\"sh\">1. التثبيت (Stabilization)</h4>\n<p>التثبيت بيتم بالترتيب من <span class=\"tm\">A</span> لـ <span class=\"tm\">E</span>.</p>\n<ul><li><b><span class=\"tm\">A</span> - <span class=\"tm\">Airway</span></b>: لو المريض جاي لك وهو مركّب <span class=\"tm\">endotracheal tube</span>، أول حاجة نتأكد إنه في مكانه، وإن المريض جوه الرعاية فيه <span class=\"tm\">ETT</span> أو <span class=\"tm\">CVP</span> (سنت) أو <span class=\"tm\">urinary catheter</span> (قسطرة بولية) أو <span class=\"tm\">NG</span> (أنبوبة معوية)، ولازم نتأكد إنهم في أماكنهم وشغالين كويس. ولو المريض مش مركّب تيوب، نشوف هل فيه <span class=\"tm\">indication</span> للتركيب ولا لأ.</li><li><b><span class=\"tm\">B</span> - <span class=\"tm\">Breathing</span></b>: معدل التنفس، والسمع على الناحيتين ومقارنتهم ببعض، وغازات الدم <span class=\"tm\">ABG</span>، ونسبة تشبع الأكسجين <span class=\"tm\">O2 saturation</span> كام وعلى إيه.</li><li><b><span class=\"tm\">C</span> - <span class=\"tm\">Circulation</span></b>: الضغط و <span class=\"tm\">MAP</span>، والـ <span class=\"tm\">MAP</span> بتتحسب <span class=\"tm\">diastolic</span> + ثلث (<span class=\"tm\">systolic</span> - <span class=\"tm\">diastolic</span>)، وبنحافظ عليها 65 أو أكتر. وكمان معدل النبض، وزمن امتلاء الشعيرات <span class=\"tm\">capillary refill time</span> وطبيعته أقل من 3 ثواني، والـ <span class=\"tm\">IV access</span> أو الـ <span class=\"tm\">CVP</span> أيهما أسرع.</li><li><b><span class=\"tm\">D</span> - <span class=\"tm\">Disability</span></b> (في مريض الإصابات): تقييم مستوى الوعي، وفحص حدقة العين.</li><li><b><span class=\"tm\">E</span> - <span class=\"tm\">Exposure</span></b> (في مريض الإصابات): تعريض المريض بالكامل، وتأمين حرارة الجسم الطبيعية <span class=\"tm\">normothermia</span>.</li></ul>\n<h4 class=\"sh\">2. صفحة الدخول (Admission sheet): أربع أعمدة</h4>\n<p>الـ <span class=\"tm\">Admission sheet</span> واقف على أربع حاجات:</p>\n<ul><li><b><span class=\"tm\">History</span></b>: شخصي، ومرضي، وجراحي.</li><li><b><span class=\"tm\">Examination</span></b>: عام، ومنظومي، و <span class=\"tm\">+/- trauma survey</span>.</li><li><b><span class=\"tm\">Investigation</span></b>: تحاليل، وأشعة.</li><li><b><span class=\"tm\">Treatment</span></b>: رعاية عامة، ورعاية محددة، والمشاكل المزمنة.</li></ul>\n<h4 class=\"sh\">التاريخ (History)</h4>\n<ul><li><b>شخصي</b>: الاسم ثلاثي، والسن، والنوع، والعادات الخاصة زي التدخين.</li><li><b>مرضي</b>: أي مرض عند المريض بيتعالج منه بيتكتب بالتفصيل، زي الـ <span class=\"tm\">DM</span> والـ <span class=\"tm\">HTN</span> والـ <span class=\"tm\">IHD</span> (<span class=\"tm\">ischemic heart disease</span>) وأمراض الغدة الدرقية. وبتسأل عن المرض ده من إمتى، وبيراجعه بأدوية إيه، وحصل معاه مضاعفات ولا لأ.</li><li><b>جراحي</b>: وخصوصا لو كان سبب الحجز في العناية <span class=\"tm\">post-operative</span>.</li></ul>\n<h4 class=\"sh\">الفحص العام (Examination)</h4>\n<p>وكل دا بيتقاس للمريض:</p>\n<div class=\"tw\"><table><thead><tr><th>القياس</th><th>القيمة</th></tr></thead><tbody><tr><td><b><span class=\"tm\">BP + MAP</span></b></td><td>ضغط الدم الانقباضي من 90 لـ 140 مم زئبق، والانبساطي من 60 لـ 90، والـ <span class=\"tm\">MAP</span> 65 أو أكتر</td></tr><tr><td><b><span class=\"tm\">HR</span></b></td><td>من 60 لـ 100 نبضة في الدقيقة</td></tr><tr><td><b><span class=\"tm\">RR</span></b></td><td>من 12 لـ 18 نفس في الدقيقة</td></tr><tr><td><b><span class=\"tm\">Temp</span></b></td><td>من 36.5 لـ 37.5 درجة مئوية</td></tr><tr><td><b><span class=\"tm\">SO2</span></b></td><td>94% أو أكتر، ولو مريض <span class=\"tm\">COPD</span> من النوع اللي بيحتفظ بـ <span class=\"tm\">CO2</span> فمن 88 لـ 92%</td></tr><tr><td><b><span class=\"tm\">RBG</span></b></td><td>من 140 لـ 180 مجم/دل</td></tr><tr><td><b><span class=\"tm\">Input</span></b></td><td>أي حاجة داخلة للمريض</td></tr><tr><td><b><span class=\"tm\">Output</span></b></td><td>البول من 0.5 لـ 1 مل/كجم/ساعة، وبيتقيّم كل 6 ساعات</td></tr><tr><td><b><span class=\"tm\">Balance</span></b></td><td>الفرق بين الـ <span class=\"tm\">input</span> والـ <span class=\"tm\">output</span>، ولو المريض عايز، يبقى الـ <span class=\"tm\">output</span> أكتر من الـ <span class=\"tm\">input</span> والعكس</td></tr><tr><td><b><span class=\"tm\">CVP</span></b></td><td>من 3 لـ 8 سم ماء، يعني حوالي 2 لـ 6 مم زئبق</td></tr><tr><td><b><span class=\"tm\">ABG</span></b></td><td>غازات دم مُرضية</td></tr></tbody></table></div>\n<h4 class=\"sh\">الفحص المنظومي (Examination)</h4>\n<p>هنا بناخد كل جهاز ونكمّل باقي الفحص، وكل حاجة من الـ <span class=\"tm\">vital</span> هنلاقيها في الموضوع بتاعها وهنفهم إزاي نتعامل معاها بشكل صحيح.</p>\n<ul><li><b><span class=\"tm\">CNS</span></b>: الحدقة 3R يعني مدورة ومنتظمة ومتفاعلة، مع التساوي بين الاتنين. وعلامات التمركز الجانبي زي شلل طرف واحد أو شلل نصفي، وقريب أو بعيد. ومقياس جلاسكو للغاية، مع التشخيص التفريقي لاضطراب مستوى الوعي.</li><li><b><span class=\"tm\">CVS</span></b>: بالسمع، أصوات القلب الأول والتاني، والأصوات الإضافية واللغط.</li><li><b><span class=\"tm\">Chest</span></b>: بالسمع، دخول هواء متساوي في الناحيتين، ونقص دخول الهواء، وخراخر قاعدية خشنة أو ناعمة، وأزيز.</li><li><b><span class=\"tm\">Abdomen</span></b>: بالنظر، ندبة أو جرح أو درنقة أو فتق أو أوردة متسعة أو سرة. وبالجس، رخاوة أو تيبس أو ألم عند الضغط أو كتلة.</li><li><b><span class=\"tm\">Back</span></b> والطرف السفلي: قرح الفراش مكانها ودرجتها، وتابع جدول تقييم المريض بنفسك، ومتتساش المرتبة الهوائية، ولما المريض يبقى مستقر لازم ينزل من السرير ويقعد على الكرسي يوميا، ولو على <span class=\"tm\">inotropes</span> أو <span class=\"tm\">morbid obese</span> تظبط حركات السرير نفسه وتخليه زي الكرسي. ولو المريض داخل وعنده قرح فراش، لازم يتكتب في التذكرة إنها موجودة.</li><li><b>الوذمة</b>: بتعمل حفرة عند الضغط ولا لأ، في ناحية واحدة ولا في الاتنين، وممتدة لحد فين.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>مقياس جلاسكو للغاية</th><th>العلامة</th><th>الدرجة</th></tr></thead><tbody><tr><td><b>فتح العين</b></td><td>تلقائي</td><td>4</td></tr><tr><td></td><td>استجابة للصوت</td><td>3</td></tr><tr><td></td><td>استجابة للألم</td><td>2</td></tr><tr><td></td><td>مفيش</td><td>1</td></tr><tr><td><b>الاستجابة اللفظية</b></td><td>واعي للزمان والمكان والأشخاص</td><td>5</td></tr><tr><td></td><td>مرتبك وجمل</td><td>4</td></tr><tr><td></td><td>كلمات</td><td>3</td></tr><tr><td></td><td>أصوات</td><td>2</td></tr><tr><td></td><td>مفيش</td><td>1</td></tr><tr><td><b>الاستجابة الحركية</b></td><td>ينفذ الأوامر</td><td>6</td></tr><tr><td></td><td>يحرك يده لمكان الألم</td><td>5</td></tr><tr><td></td><td>يثني طرفه بعيدا عن الألم</td><td>4</td></tr><tr><td></td><td>ثني غير طبيعي</td><td>3</td></tr><tr><td></td><td>بسط</td><td>2</td></tr><tr><td></td><td>مفيش</td><td>1</td></tr></tbody></table></div>\n<p>التقييم: من 3 لـ 8 شديد، ومن 9 لـ 12 متوسط، ومن 13 لـ 15 بسيط.</p>\n<div class=\"tw\"><table><thead><tr><th>التشخيص التفريقي لاضطراب مستوى الوعي - داخل القحف</th><th>خارج القحف (من <span class=\"tm\">A</span> لـ <span class=\"tm\">H</span>)</th></tr></thead><tbody><tr><td><b><span class=\"tm\">Trauma</span></b>: نزيف أو كسر أو رضة<br><b><span class=\"tm\">Infection</span></b>: خراج بالمخ أو التهاب سحايا أو التهاب دماغ<br><b><span class=\"tm\">Tumor</span></b>: ورم بالمخ<br><b>أخرى</b>: جلطة أو اعتلال دماغي بارتفاع الضغط أو صرع وما بعد النوبة</td><td><b>1. <span class=\"tm\">A</span></b> - حماض أو قلوية شديدة (نقص أكسجين أو فرط ثاني أكسيد الكربون)<br><b>2. <span class=\"tm\">B</span></b> - <span class=\"tm\">Blood infection</span>: تعفن دم<br><b>3. <span class=\"tm\">C</span></b> - <span class=\"tm\">Cold</span>: انخفاض حرارة الجسم<br><b>4. <span class=\"tm\">D</span></b> - <span class=\"tm\">Drugs</span>: مخدرات<br><b>5. <span class=\"tm\">E</span></b> - غدد صماء وكهارل وفشل أعضاء نهائي (اعتلال دماغي كبدي)<br><b>6. <span class=\"tm\">F</span></b> - حمى<br><b>7. <span class=\"tm\">G</span></b> - <span class=\"tm\">Glucose</span>: نقص أو زيادة سكر الدم<br><b>8. <span class=\"tm\">H</span></b> - هستيري</td></tr></tbody></table></div>\n<div class=\"tw\"><table><thead><tr><th>درجة قرح الفراش</th><th>الوصف</th></tr></thead><tbody><tr><td><b>الدرجة الأولى</b></td><td>تغير لون الجلد (أحمر أو أزرق أو بنفسجي أو أسود)</td></tr><tr><td><b>الدرجة الثانية</b></td><td>فقد جزئي للجلد أو تلف في الطبقات السطحية</td></tr><tr><td><b>الدرجة الثالثة</b></td><td>تنخّر أو تلف في بقعة الجلد، ومحدود في طبقات الجلد</td></tr><tr><td><b>الدرجة الرابعة</b></td><td>تنخّر أو تلف في بقعة الجلد والأنسجة اللي تحتها زي الوتر أو المفصل أو العظم</td></tr></tbody></table></div>\n<h4 class=\"sh\">مسح الإصابات (Trauma survey)</h4>\n<p>ده في حالات الـ <span class=\"tm\">trauma</span> بس.</p>\n<ul><li>في حالات الـ <span class=\"tm\">trauma</span> بتتطلب عروضات، وكل تخصص بييجي يبص على المريض ويطلب الأشعة أو التحاليل، أو يرد بخلاصة المريض على التذكرة، وده المفروض يتم لحظة دخول الحالة الطوارئ.</li><li>وانت بتستلم الحالة في الرعاية، لازم تشوف كل العروضات اللي اتعملت ورد الدكاترة عليها، والعروضات اللي بتتطلب بتكون على حسب نوع الـ <span class=\"tm\">trauma</span>: <span class=\"tm\">general surgery</span> (جراحة عامة)، <span class=\"tm\">plastic</span> (تجميل)، <span class=\"tm\">neurosurgery</span> (مخ وأعصاب)، <span class=\"tm\">orthopedic</span> (عظام)، <span class=\"tm\">cardiothoracic</span> (قلب وصدر)، <span class=\"tm\">vascular</span> (أوعية دموية)، <span class=\"tm\">urology</span> (مسالك)، <span class=\"tm\">ENT</span> (أنف وأذن)، <span class=\"tm\">ophthalmology</span> (رمد).</li></ul>\n<h4 class=\"sh\">3. الفحوصات (Investigation)</h4>\n<p><b>التحاليل</b>: أي <span class=\"tm\">admission</span> جديد بنطلبله <span class=\"tm\">full labs</span>، ومطلوب مننا نشوف الـ <span class=\"tm\">abnormal</span> ونعالجه ونصلحه، ونعيد التحاليل تاني ونتابعها لحد ما تبقى طبيعية.</p>\n<ul><li><b><span class=\"tm\">VBG</span></b>: لو فيه نقص أكسجين، وبنعمل <span class=\"tm\">ABG</span>.</li><li><b><span class=\"tm\">CBC</span></b>: صورة دم كاملة.</li><li><b><span class=\"tm\">Sepsis marker</span></b>: <span class=\"tm\">CRP</span> و <span class=\"tm\">Procalcitonin (PCT)</span> و <span class=\"tm\">ESR</span> وتحليل بول.</li><li><b>وظائف كلى</b>: <span class=\"tm\">urea</span> و <span class=\"tm\">creat</span>.</li><li><b>وظائف كبد</b>: <span class=\"tm\">SGOT</span> و <span class=\"tm\">SGPT</span> و <span class=\"tm\">Bilirubin</span> (كلي ومباشر) و <span class=\"tm\">albumin</span>.</li><li><b>كهارل</b>: <span class=\"tm\">Na</span> و <span class=\"tm\">K</span> و <span class=\"tm\">Ca</span> (كلي ومتأين) و <span class=\"tm\">Mg</span> و <span class=\"tm\">PO4</span> و <span class=\"tm\">Cl</span>.</li><li><b>صورة تجلط</b>: <span class=\"tm\">PT</span> و <span class=\"tm\">PTT</span> و <span class=\"tm\">INR</span>.</li></ul>\n<p>وفي بعض التحاليل ممكن نزودها على حسب كل مريض، زي: <span class=\"tm\">Thyroid profile</span> في اضطراب نظم القلب، و <span class=\"tm\">Cardiac enzymes</span> في ألم الصدر، والـ <span class=\"tm\">D-dimer</span> لو مشتبه جلطة رئوية، و <span class=\"tm\">Lipid profile</span> في مرض الشريان التاجي.</p>\n<p><b>الأشعة</b>:</p>\n<ul><li><span class=\"tm\">ECG</span> (رسم قلب)، و <span class=\"tm\">CXR</span> (أشعة عادية على الصدر)، و <span class=\"tm\">ECHO</span> (موجات صوتية للقلب)، و <span class=\"tm\">U/S</span> (سونار).</li><li><span class=\"tm\">CT chest</span> (أشعة مقطعية على الصدر) بنافذة المنصف ونافذة الرئة.</li><li><span class=\"tm\">CT brain</span> (أشعة مقطعية على المخ) بنافذة المخ ونافذة العظم.</li><li><span class=\"tm\">MRI</span> (رنين مغناطيسي).</li></ul>\n<h4 class=\"sh\">4. العلاج (Treatment)</h4>\n<p>قبل ما نبدأ العلاج لازم أكون وصلت لحاجتين: الـ <span class=\"tm\">acute problems</span>، ودي الحاجات اللي المريض اتحجز بيها في الرعاية ومطلوب مني أعالجها وأتعامل معاها بصورة صحيحة، وممكن تكون أكتر من حاجة واحدة. والـ <span class=\"tm\">chronic problems</span>، ودي اللي بنعرفها من الـ <span class=\"tm\">history</span> ونحطش العلاج بتاعها معانا.</p>\n<p>بعدها نبدأ نكتب العلاجات للمريض، وهم أربعة:</p>\n<ul><li><b><span class=\"tm\">ABC</span></b>: أول حاجة، تثبيت المريض زي ما قلنا في الأول.</li><li><b><span class=\"tm\">General care</span></b>: الرعاية العامة في الجدول اللي تحت.</li><li><b><span class=\"tm\">Specific care</span></b>: وده علاج الـ <span class=\"tm\">acute problems</span> اللي المريض اتحجز بيها عندنا في الرعاية.</li><li><b>علاج المشاكل المزمنة</b> لو مش متعارض مع الحالة، زي السكر والضغط، مع قياس سكر عشوائي كل 6 ساعات وإعطاء <span class=\"tm\">insulin</span> حسب الجدول.</li></ul>\n<div class=\"tw\"><table><thead><tr><th><span class=\"tm\">FAST</span></th><th><span class=\"tm\">HUG</span></th><th><span class=\"tm\">BID</span></th></tr></thead><tbody><tr><td>تغذية وسوائل</td><td>رفع الرأس</td><td>العناية بالأمعاء</td></tr><tr><td>تسكين الألم</td><td>الوقاية من القرحة</td><td>القسطرة الباقية</td></tr><tr><td>تهدئة</td><td>ضبط سكر الدم</td><td>تقليل المضادات الحيوية</td></tr><tr><td>الوقاية من الجلطات</td><td></td><td></td></tr></tbody></table></div>\n<p><b>ملخص الرعاية العامة: أربع مضادات + سوائل وتغذية</b></p>\n<ul><li><b>مضاد حيوي</b>: على حسب الحرارة و <span class=\"tm\">TLC</span> والـ <span class=\"tm\">CRP</span>.</li><li><b>مضاد تجلط</b>: وقائي أو علاجي.</li><li><b>مضاد حموضة</b>: مثبط مضخة البروتون، زي فيال <span class=\"tm\">Controloc 10</span> سم في محلول ملح ويتدي ببطء على 24 ساعة.</li><li><b>خافض حرارة ومسكن</b>: فيال <span class=\"tm\">Perfalgan</span> كل 6 ساعات أو عند اللزوم.</li></ul>\n<p>وخلي بالك من الـ <span class=\"tm\">contraindication</span>، مثلا لو مريض محجوز عندك بسبب <span class=\"tm\">shock</span> وهو أصلا مريض ضغط مرتفع، فمش هينفع دواء الضغط وهو على <span class=\"tm\">vasopressors</span>.</p>",
         "questions": [
           {
             "q": "إيه أول حاجة تتعمل مع المريض بمجرد دخوله الرعاية؟",
             "opts": [
               "A. التثبيت بمنهج A-B-C.",
               "B. كتابة الـ admission sheet كاملة.",
               "C. طلب أشعة مقطعية على المخ.",
               "D. بدء المضاد الحيوي."
             ],
             "ans": "A",
             "why": "الفصل بيقول قبل ما نبدأ في الـ admission sheet لازم نعمل stabilization، وده بيتم عن طريق الـ ABC approach.",
             "others": [
               "B — بعد التثبيت.",
               "C — جزء من الفحوصات وبيجي بعد التثبيت.",
               "D — جزء من العلاج وبيجي بعد التثبيت."
             ]
           },
           {
             "q": "إزاي بتتحسب الـ MAP؟",
             "opts": [
               "A. الانبساطي + ثلث (الانقباضي - الانبساطي)، وبنحافظ عليها 65 أو أكتر.",
               "B. الانقباضي + الانبساطي.",
               "C. الانقباضي ناقص الانبساطي.",
               "D. الانبساطي × 2."
             ],
             "ans": "A",
             "why": "الصفحة بتقول MAP = diastolic + ثلث (systolic - diastolic) وبنحافظ عليها 65 أو أكتر.",
             "others": [
               "B — مش الصيغة المذكورة.",
               "C — ده ضغط النبض.",
               "D — مش الصيغة المذكورة."
             ]
           },
           {
             "q": "إيه الأربع أعمدة اللي واقف عليها الـ admission sheet؟",
             "opts": [
               "A. History و Examination و Investigation و Treatment.",
               "B. Airway و Breathing و Circulation و Disability.",
               "C. Personal و Medical و Surgical و Trauma.",
               "D. Labs و Imaging و ECG و CXR."
             ],
             "ans": "A",
             "why": "الفصل بيقسم الـ admission sheet لأربعة: التاريخ، والفحص، والفحوصات، والعلاج.",
             "others": [
               "B — دي خطوات التثبيت.",
               "C — دي أجزاء التاريخ.",
               "D — دي أجزاء الفحوصات."
             ]
           },
           {
             "q": "إيه حدود المعدل الطبيعي للبول في الساعة؟",
             "opts": [
               "A. من 0.5 لـ 1 مل/كجم/ساعة، وبيتقيّم كل 6 ساعات.",
               "B. من 2 لـ 3 مل/كجم/ساعة.",
               "C. أقل من 0.1 مل/كجم/ساعة.",
               "D. 5 مل/كجم/ساعة."
             ],
             "ans": "A",
             "why": "جدول القياسات بيقول الـ output البول من 0.5 لـ 1 مل/كجم/ساعة وبيتقيّم كل 6 ساعات.",
             "others": [
               "B — أعلى من الطبيعي.",
               "C — أقل بكتير.",
               "D — أعلى بكتير."
             ]
           },
           {
             "q": "إيه أقسام مقياس جلاسكو للغاية ودرجاتها العليا؟",
             "opts": [
               "A. فتح العين 4، والاستجابة اللفظية 5، والاستجابة الحركية 6.",
               "B. فتح العين 6، واللفظية 5، والحركية 4.",
               "C. كلهم 5.",
               "D. فتح العين 3، واللفظية 3، والحركية 3."
             ],
             "ans": "A",
             "why": "الجدول بيقول فتح العين أعلى درجة 4، والاستجابة اللفظية 5، والاستجابة الحركية 6، والمجموع من 3 لـ 15.",
             "others": [
               "B — الترتيب مقلوب.",
               "C — الدرجات مختلفة.",
               "D — دي أقل درجة في كل بند."
             ]
           },
           {
             "q": "إيه تصنيف شدة الـ GCS؟",
             "opts": [
               "A. من 3 لـ 8 شديد، ومن 9 لـ 12 متوسط، ومن 13 لـ 15 بسيط.",
               "B. من 3 لـ 6 شديد بس.",
               "C. من 8 لـ 15 شديد.",
               "D. مفيش تصنيف."
             ],
             "ans": "A",
             "why": "الصفحة بتقول severe من 3 لـ 8، وmoderate من 9 لـ 12، وmild من 13 لـ 15.",
             "others": [
               "B — الحد مختلف.",
               "C — غلط.",
               "D — فيه تصنيف."
             ]
           },
           {
             "q": "إيه مكونات الرعاية العامة باختصار FAST و HUG و BID؟",
             "opts": [
               "A. FAST: تغذية وسوائل وتسكين وتهدئة ووقاية من الجلطات. HUG: رفع الرأس ووقاية من القرحة وضبط السكر. BID: عناية بالأمعاء وقسطرة باقية وتقليل المضادات.",
               "B. FAST: أشعة وسونار وتخطيط وتحاليل.",
               "C. HUG: مضاد حيوي ومضاد تجلط.",
               "D. BID: مرتين يوميا بس ومفيش محتوى تاني."
             ],
             "ans": "A",
             "why": "جدول الرعاية العامة بيقسمها كده: FAST للتغذية والسوائل والتسكين والتهدئة والوقاية من الجلطات، HUG لرفع الرأس والوقاية من القرحة وضبط سكر الدم، BID للعناية بالأمعاء والقسطرة الباقية وتقليل المضادات الحيوية.",
             "others": [
               "B — دي فحوصات مش رعاية عامة.",
               "C — دول من ملخص الأربع مضادات.",
               "D — BID عندها محتوى في الجدول."
             ]
           },
           {
             "q": "مريض محجوز بسبب shock وهو أصلا مريض ضغط مرتفع، تعمل إيه في علاج الضغط؟",
             "opts": [
               "A. تخلي بالك من التعارض، فمش هينفع دواء الضغط وهو على vasopressors.",
               "B. تديله دواء الضغط بأقصى جرعة.",
               "C. توقف الـ vasopressors عشان تديله دواء الضغط.",
               "D. مفيش تعارض أصلا."
             ],
             "ans": "A",
             "why": "تنبيه الفصل بيقول خلي بالك لو العلاج ليه contraindication، والمثال بالحرف: مريض ضغط مرتفع محجوز بسبب shock وهو على vasopressors فمش هينفع دواء الضغط.",
             "others": [
               "B — خطر في حالة الصدمة.",
               "C — بيوقف دعم الضغط اللي محتاجه.",
               "D — فيه تعارض واضح."
             ]
           }
         ],
         "cards": [
           {
             "q": "أول حاجة عند دخول المريض الرعاية؟",
             "a": "التثبيت بمنهج ABC، وقبل كتابة الـ admission sheet."
           },
           {
             "q": "خطوات التثبيت الخمسة؟",
             "a": "A المجرى الهوائي، B التنفس، C الدورة، D الوعي والحدقة في مريض الإصابات، E التعريض وتأمين الحرارة."
           },
           {
             "q": "أربع أعمدة الـ admission sheet؟",
             "a": "History و Examination و Investigation و Treatment."
           },
           {
             "q": "أقسام التاريخ المرضي؟",
             "a": "شخصي (اسم ثلاثي وسن ونوع وعادات)، ومرضي (من إمتى وبيراجعه بإيه ومضاعفات)، وجراحي وخصوصا لو post-operative."
           },
           {
             "q": "القياسات الطبيعية الأساسية؟",
             "a": "الضغط 90-140 على 60-90 وMAP 65 أو أكتر، النبض 60-100، التنفس 12-18، الحرارة 36.5-37.5، التشبع 94% أو أكتر، السكر 140-180، البول 0.5-1 مل/كجم/ساعة."
           },
           {
             "q": "مقياس جلاسكو: أعلى درجة في كل بند؟",
             "a": "فتح العين 4، اللفظية 5، الحركية 6، والمجموع من 3 لـ 15: شديد 3-8، متوسط 9-12، بسيط 13-15."
           },
           {
             "q": "التشخيص التفريقي لاضطراب الوعي خارج القحف؟",
             "a": "من A لـ H: حماض وقلوية، تعفن دم، انخفاض حرارة، مخدرات، غدد وكهارل وفشل أعضاء، حمى، سكر الدم، هستيري."
           },
           {
             "q": "درجات قرح الفراش؟",
             "a": "الأولى تغير لون الجلد، الثانية فقد جزئي في الطبقات السطحية، الثالثة تنخّر محدود في طبقات الجلد، الرابعة تنخّر يوصل للوتر أو المفصل أو العظم."
           },
           {
             "q": "التحاليل الأساسية في أي admission جديد؟",
             "a": "CBC، وعلامات التعفن CRP وPCT وESR وتحليل بول، ووظائف كلى وكبد، وكهارل، وصورة تجلط، وVBG لو فيه نقص أكسجين."
           },
           {
             "q": "الرعاية العامة باختصار؟",
             "a": "FAST: تغذية وسوائل، تسكين، تهدئة، وقاية من الجلطات. HUG: رفع الرأس، وقاية من القرحة، ضبط السكر. BID: عناية بالأمعاء، القسطرة الباقية، تقليل المضادات. والأربع مضادات: مضاد حيوي، مضاد تجلط، مثبط مضخة البروتون، وخافض حرارة ومسكن."
           }
         ]
       },
{
       "id": "ch2",
       "n": 2,
       "en": "Shock Management",
       "ar": "إدارة الصدمة",
       "html": "<h4 class=\"sh\">1. تعريف الصدمة (Definition)</h4>\n<p>الصدمة <span class=\"tm\">shock</span> متلازمة حادة مهددة للحياة وناتجة عن فشل دوري عام، <span class=\"tm\">acute life threatening generalized syndrome of acute circulatory failure</span>.</p>\n<p>والمعادلة اللي لازم تفضل في دماغك: الصدمة = هبوط في الضغط + نقص في التروية، <span class=\"tm\">hypotension</span> + <span class=\"tm\">hypoperfusion</span>، ومش هبوط في الضغط بس.</p>\n<p><b>أولا الهبوط في الضغط</b> <span class=\"tm\">hypotension</span>:</p>\n<ul><li>الضغط الانقباضي أقل من 90 مم زئبق، <span class=\"tm\">SBP < 90 mmHg</span>.</li><li>متوسط الضغط أقل من 65 مم زئبق، <span class=\"tm\">MAP < 65 mmHg</span>.</li><li>مؤشر الصدمة <span class=\"tm\">shock index</span> = النبض ÷ الضغط الانقباضي، <span class=\"tm\">HR / SBP</span>، والكتاب كاتب جنبه طبيعي أكبر من 0.8.</li></ul>\n<p><b>وتانيا نقص التروية</b> <span class=\"tm\">hypoperfusion</span>، وده بيتقاس بست حاجات:</p>\n<ul><li>زمن امتلاء الشعيرات <span class=\"tm\">capillary refill time</span>، <span class=\"tm\">CRT</span>، وطبيعته أقل من 3 ثواني.</li><li>درجة التبقّع <span class=\"tm\">mottling score</span>، البقع البنفسجية من الرضفة <span class=\"tm\">patella</span> لحد الأطراف.</li><li>اللاكتات <span class=\"tm\">lactate</span> 2 ملليمول/لتر أو أكتر، واللاكتات العالي مش محدد، لأنه بيزيد في حالات تانية.</li><li>اضطراب مستوى الوعي <span class=\"tm\">DCL</span>، يعني <span class=\"tm\">GCS</span> أقل من 15، مع التشخيص التفريقي لاضطراب الوعي.</li><li>قلة البول <span class=\"tm\">oliguria</span>، أقل من 0.5 مل/كجم/ساعة.</li><li>فرق ثاني أكسيد الكربون <span class=\"tm\">CO2 gap</span> = ثاني أكسيد الكربون في الوريد ناقص ثاني أكسيد الكربون في الشريان، <span class=\"tm\">venous CO2 - arterial CO2</span>، وطبيعته أقل من 6 مم زئبق، وهو أكثر تحديدا للـ <span class=\"tm\">COP</span>. وده بيتحسب عن طريق سحب عينة غازات دم من الوريد وآخر من الشريان.</li></ul>\n<h4 class=\"sh\">2. أنواع الصدمة (Types of shock)</h4>\n<p>الصدمة التوزيعية <span class=\"tm\">distributive shock</span> هي أشد أنواع الصدمة، وسببها توسع الأوعية <span class=\"tm\">vasodilation</span>، ولها تلات أنواع:</p>\n<div class=\"tw\"><table><thead><tr><th>النوع</th><th>التفاصيل</th></tr></thead><tbody><tr><td><b><span class=\"tm\">Septic shock</span></b></td><td>أشهر سبب للصدمة، 62%. و <span class=\"tm\">sepsis</span> هي استجابة غير منظمة في الجسم بسبب عدوى وتؤدي لخلل وظيفي مهدد للحياة في الأعضاء. و <span class=\"tm\">septic shock</span> هي هبوط مستمر في الضغط ونقص تروية محتاج <span class=\"tm\">vasopressors</span> للحفاظ على <span class=\"tm\">MAP</span> أكبر من 65 مم زئبق.</td></tr><tr><td><b><span class=\"tm\">Neurogenic shock</span></b></td><td>اختلال التوازن بين السمبثاوي والباراسمبثاوي، <span class=\"tm\">imbalance between sympathetic & parasympathetic</span>، ويحدث في إصابة المخ الرضية <span class=\"tm\">TBI</span> وإصابة النخاع الشوكي <span class=\"tm\">spinal cord injury</span>.</td></tr><tr><td><b><span class=\"tm\">Anaphylactic shock</span></b></td><td>حساسية <span class=\"tm\">allergy</span>، والأسباب أدوية أو طعام أو لدغة حشرة.</td></tr></tbody></table></div>\n<p>وشعار <span class=\"tm\">SEPSIS</span> بيجمع علامات الإنذار: رجفة أو حمى أو برد شديد، ألم شديد أو عدم ارتياح عام، جلد شاحب أو متغير اللون، نعاس وصعوبة في الاستيقاظ أو تشوش، إحساس المريض إنه هيموت، وضيق في النفس.</p>\n<ul><li><b><span class=\"tm\">Cardiogenic shock</span></b>: مؤشر القلب <span class=\"tm\">cardiac index</span> أقل من 2.2 لتر/دقيقة/م²، ومؤشر القلب = <span class=\"tm\">COP</span> × <span class=\"tm\">MAP</span> ÷ 451. وأسبابه تلاتة: فشل المضخة <span class=\"tm\">pump failure</span> زي اعتلال عضلة القلب وفشل القلب وجلطة واسعة تصيب البطين الأيسر. واضطراب نظم شديد يؤثر على <span class=\"tm\">COP</span>، سريع زي <span class=\"tm\">rapid AF</span> والـ <span class=\"tm\">SVT</span>، أو بطيء زي <span class=\"tm\">CHB</span> والـ <span class=\"tm\">Mobitz type II HB</span>. وأسباب ميكانيكية زي <span class=\"tm\">severe MR</span>، وتمزق الجدار الحر <span class=\"tm\">free wall rupture</span>، وتمزق الحاجز البطيني <span class=\"tm\">ventricular septal rupture</span>.</li><li><b><span class=\"tm\">Hypovolemic shock</span></b>: 16%، وفيه دليل على فقد سوائل، نزيف أو فقد سوائل الجسم بسبب إسهال أو قيء أو حرق.</li><li><b><span class=\"tm\">Obstructive shock</span></b>: 2%، انسداد في وعاء دموي كبير أو في القلب، زي جلطة رئوية <span class=\"tm\">PE</span>، واسترواح صدري ضاغط <span class=\"tm\">tension pneumothorax</span>، ودك القلب <span class=\"tm\">cardiac tamponade</span>.</li></ul>\n<p>وخلي بالك: ممكن يكون فيه أكتر من نوع صدمة في نفس المريض.</p>\n<h4 class=\"sh\">3. تشخيص الصدمة (Diagnosis of shock)</h4>\n<p><b>المنهج الأساسي</b> <span class=\"tm\">basic approach</span>، والبداية في كل الأنواع هي هبوط الضغط مع نقص التروية، وبعدها بيتفرق النوع بالجدول:</p>\n<div class=\"tw\"><table><thead><tr><th>المقارنة</th><th>توزيعية <span class=\"tm\">septic</span></th><th><span class=\"tm\">Cardiogenic</span></th><th><span class=\"tm\">Obstructive</span></th><th><span class=\"tm\">Hypovolemic</span></th></tr></thead><tbody><tr><td><b><span class=\"tm\">CVP</span></b></td><td>منخفض أو طبيعي</td><td>عالي</td><td>عالي</td><td>منخفض</td></tr><tr><td><b>السمع</b> <span class=\"tm\">auscultation</span></td><td>جاف إلا لو فيه عدوى صدرية</td><td>رئة مبللة بخراخر <span class=\"tm\">crepitation</span></td><td>رئة جافة</td><td>رئة جافة</td></tr><tr><td><b>الطرف السفلي</b> <span class=\"tm\">LL</span></td><td>طبيعي</td><td>وذمة <span class=\"tm\">edema</span></td><td>طبيعي</td><td>طبيعي</td></tr><tr><td><b>الفحص والفحوصات</b></td><td>علامات عدوى: حمى و <span class=\"tm\">TLC</span> و <span class=\"tm\">CRP</span> و <span class=\"tm\">PCT</span></td><td>تاريخ قلبي وفشل قلب و <span class=\"tm\">ECG</span> و <span class=\"tm\">troponin</span></td><td><span class=\"tm\">Wells score</span> و <span class=\"tm\">Revised Geneva score</span> ودوبلر أوردة الطرف السفلي و <span class=\"tm\">D-dimer</span></td><td>دليل على فقد سوائل</td></tr></tbody></table></div>\n<p><b>المنهج المتقدم</b> <span class=\"tm\">advanced approach</span>، والموجات الصوتية <span class=\"tm\">ECHO</span> هي اللي بتحسم: نشوف الأول دك القلب <span class=\"tm\">tamponade</span>، لو موجود فالصدمة انسدادية. لو مش موجود، نشوف إجهاد البطين الأيمن <span class=\"tm\">RV strain</span>، لو موجود فانسدادية بسبب جلطة رئوية <span class=\"tm\">PE</span>، لو مش موجود، نشوف الصمامات <span class=\"tm\">valvular</span>، لو فيها مشكلة فالصدمة قلبية. ولو سليمة، نشوف كفاءة القذف <span class=\"tm\">EF</span>، ولو أقل من 40% فالصدمة قلبية. ولو مش كده، ندي سوائل ونقيّم الوريد الأجوف <span class=\"tm\">IVC</span> وندور على مصدر تعفن: لو الوريد متغير <span class=\"tm\">variable</span> فالصدمة توزيعية، ولو منكمش <span class=\"tm\">collapsed</span> فنقص حجم.</p>\n<p>والرئة المبللة مع <span class=\"tm\">VTI</span> أقل من 15 معناها صدمة قلبية، والرئة الجافة مع <span class=\"tm\">VTI</span> 18 أو أكتر معناها اعتلال عضلة قلب في الصدمة التوزيعية. وفي الصدمة القلبية الـ <span class=\"tm\">COP</span> منخفض، و <span class=\"tm\">COP</span> = النبض × حجم الضربة <span class=\"tm\">HR × SV</span>، وحجم الضربة = تلاتة أرباع مساحة الأورطي × <span class=\"tm\">VTI</span>.</p>\n<h4 class=\"sh\">4. تقييم السوائل أثناء الإنعاش (Fluid assessment)</h4>\n<p>وده لازم يتعمل لأي مريض صدمة أو فشل كلوي حاد <span class=\"tm\">AKI</span> أو حرق <span class=\"tm\">burn</span>.</p>\n<p><b>أهداف الإنعاش بالسوائل</b> <span class=\"tm\">goals of fluid resuscitation</span>: زيادة النتاج القلبي <span class=\"tm\">COP</span> وتوصيل الأكسجين <span class=\"tm\">O2 delivery</span>. لكن لو السوائل زادت من غير دليل على فقد سوائل، زي حالة النزيف، ممكن يحصل حمل زائد بالسوائل <span class=\"tm\">volume overload</span> وت congested.</p>\n<p>وعلامات الحمل الزائد <span class=\"tm\">congestion</span>: نقص أكسجين، وضيق نفس عند الاستلقاء <span class=\"tm\">orthopnea</span>، وخراخر قاعدية <span class=\"tm\">basal crepitation</span>، ووذمة رئوية <span class=\"tm\">pulmonary edema</span>. فلازم تخلي بالك وانت بتدي المريض سوائل، ولازم تكون عارف امتى توقف.</p>\n<p><b>استجابة السوائل</b> <span class=\"tm\">fluid responsiveness</span> مش معناها إن المريض محتاج سوائل، لكن معناها إن حجم الضربة <span class=\"tm\">stroke volume</span> بيزيد أكتر من 10% بعد جرعة السوائل <span class=\"tm\">bolus fluid</span>.</p>\n<p>وتقييم السوائل تلات طرق:</p>\n<div class=\"tw\"><table><thead><tr><th>الطريقة</th><th>القياس والقرار</th></tr></thead><tbody><tr><td><b>ثابت</b> <span class=\"tm\">Static = CVP</span></td><td>ندي جرعة 500 مل، وتقلل لـ 250 مل في مريض فشل القلب أو نقص الأكسجين أو انقطاع البول. لو الضغط الوريدي المركزي زاد 4 لـ 7 سم ماء يعني 3 لـ 5 مم زئبق بعد الجرعة، نوقف السوائل. ولو وصل 15 مم زئبق، نوقف. ولو المريض محمّل وعليه علامات احتقان، نوقف.</td></tr><tr><td><b>ديناميكي</b> <span class=\"tm\">Dynamic (ECHO IVC)</span></td><td>وده الأدق. لو الوريد الأجوف أقل من 1.5 سم يعني منكمش، ندي سوائل. ولو من 1.5 لـ 2.5 سم يعني طبيعي. ولو أكتر من 2.5 سم يعني متوسع، نوقف.</td></tr><tr><td><b>إكلينيكي</b> <span class=\"tm\">Clinically</span></td><td>علامات الجفاف: عطش وجفاف اللسان ومطاطية الجلد. وعلامات الحمل الزائد: نقص أكسجين وضيق نفس عند الاستلقاء وخراخر قاعدية ووذمة رئوية.</td></tr></tbody></table></div>\n<p>وفيه مؤشرات ديناميكية تانية: <span class=\"tm\">SVV</span> ومحتاج مونيتور نتاج قلبي، و <span class=\"tm\">PPV</span> ومحتاج خط شرياني، و <span class=\"tm\">PVI</span> ومحتاج مقياس تأكسج نبضي خاص، و <span class=\"tm\">cardiometry</span>.</p>\n<h4 class=\"sh\">5. العلاج (Treatment)</h4>\n<p><b>أولا التثبيت</b> <span class=\"tm\">ABC</span>: المجرى الهوائي، هل المريض مركّب أنبوبة ولا لأ. والتنفس، معدل التنفس والتشبع وغازات الدم. والدورة، الإنعاش بالسوائل.</p>\n<p>والهدف متوسط ضغط 65 مم زئبق أو أكتر، <span class=\"tm\">target MAP >= 65 mmHg</span>، وهنوصل للرقم ده إزاي على حسب نوع الصدمة:</p>\n<div class=\"tw\"><table><thead><tr><th>النوع</th><th>العلاج</th></tr></thead><tbody><tr><td><b>توزيعية</b> <span class=\"tm\">Distributive</span></td><td>سوائل و <span class=\"tm\">vasopressor</span>.</td></tr><tr><td><b>نقص حجم</b> <span class=\"tm\">Hypovolemic</span></td><td>دم وسوائل و <span class=\"tm\">vasopressor</span>.</td></tr><tr><td><b>قلبية</b> <span class=\"tm\">Cardiogenic</span></td><td>سحب سوائل و <span class=\"tm\">vasopressor</span> مع أو بدون <span class=\"tm\">inotropes</span>.</td></tr><tr><td><b>انسدادية</b> <span class=\"tm\">Obstructive</span></td><td>سحب سوائل و <span class=\"tm\">vasopressor</span> مع أو بدون <span class=\"tm\">inotropes</span>.</td></tr></tbody></table></div>\n<p><b>وتانيا تقييم تروية الأنسجة</b> <span class=\"tm\">assess tissue perfusion</span> بالـ <span class=\"tm\">CRT</span> واللاكتات كل ساعتين. لو التروية كافية، نبدأ نفصل أدوية الضغط <span class=\"tm\">weaning of vasopressor</span>، والنورأدرينالين <span class=\"tm\">noradrenaline</span> بيتنزل 1 أو 0.5 مل كل ساعة. ولو التروية غير كافية، ندي سوائل، ودم، و <span class=\"tm\">inotropes</span> لو الصدمة قلبية.</p>\n<p><b>وتالتا علاج السبب</b> <span class=\"tm\">treatment of the cause</span>:</p>\n<div class=\"tw\"><table><thead><tr><th>السبب</th><th>العلاج</th></tr></thead><tbody><tr><td><b><span class=\"tm\">Sepsis</span></b></td><td>تحكم في المصدر <span class=\"tm\">source control</span> ومضاد حيوي.</td></tr><tr><td><b>نزيف</b> <span class=\"tm\">Hemorrhage</span></td><td>إيقاف النزيف <span class=\"tm\">control bleeding</span>.</td></tr><tr><td><b>صدمة قلبية</b></td><td>جلطة قلبية فإعادة توعية <span class=\"tm\">revascularization</span>، وانسداد أذيني بطيني كامل فمنظم ضربات <span class=\"tm\">pacemaker</span>.</td></tr><tr><td><b>جلطة رئوية</b> <span class=\"tm\">PE</span></td><td>محللات <span class=\"tm\">thrombolysis</span> أو استخراج الجلطة <span class=\"tm\">embolectomy</span>.</td></tr><tr><td><b>دك القلب</b> <span class=\"tm\">Tamponade</span></td><td>بزل التامور <span class=\"tm\">pericardiocentesis</span>.</td></tr><tr><td><b>استرواح صدري ضاغط</b></td><td>إبرة ثم أنبوبة صدرية <span class=\"tm\">needle tube thoracotomy, chest tube</span>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">علاج الصدمة التوزيعية التعفنية (Septic shock)</h4>\n<p><span class=\"tm\">Sepsis</span> = مقياس فشل الأعضاء <span class=\"tm\">SOFA score</span> 2 أو أكتر، واحسبه على الموبايل، وبيعتمد على نسبة الضغط الجزئي للأكسجين للـ <span class=\"tm\">P/F ratio</span>، والصفائح <span class=\"tm\">PLT</span>، والصفراء <span class=\"tm\">Bilirubin</span>، ومتوسط الضغط <span class=\"tm\">MAP</span>، ومقياس جلاسكو <span class=\"tm\">GCS</span>، والكرياتينين <span class=\"tm\">creat</span>.</p>\n<p>و <span class=\"tm\">Septic shock</span> = <span class=\"tm\">sepsis</span> + هبوط مستمر في الضغط محتاج <span class=\"tm\">vasopressors</span> للحفاظ على <span class=\"tm\">MAP</span> 65 أو أكتر. والعلاج النوعي للصدمة التعفنية تلات خطوات أساسية زائد إضافات.</p>\n<p><b>1. المضادات الحيوية</b> <span class=\"tm\">Antibiotics</span>: اسحب مزارع وأبدأ المضاد الحيوي على حسب موقع العدوى على طول، والمزارع من البول والبلغم والدم <span class=\"tm\">urine, sputum, blood</span>. وابدأ المضاد الحيوي خلال ساعة، <span class=\"tm\">start antibiotic within 1 hr</span>.</p>\n<ul><li>غطّي الـ <span class=\"tm\">MRSA</span> لو المريض على غسيل كلوي، أو خد مضاد حيوي في آخر 40 يوم، أو إقامة طويلة في المستشفى.</li><li>ابدأ مضادين، واحد منهم يغطي سالب الجرام <span class=\"tm\">gram -ve</span>، وده في الصدمة التعفنية ومريض نقص المناعة والمقاومة المتعددة.</li><li>ابدأ مضاد فطري لو فيه خطر عالي من عدوى فطرية.</li></ul>\n<p><b>2. السوائل</b> <span class=\"tm\">Fluids</span>: على الأقل 30 مل/كجم محلول بلوري في الوريد، <span class=\"tm\">IV crystalloid</span>، زي <span class=\"tm\">Ringer lactate</span> أو <span class=\"tm\">acetate</span>، خلال أول 3 ساعات. وهتديها جرعات 500 سم كل 15 لـ 30 دقيقة، وبعد كل مرة تعمل تقييم التروية وتقييم السوائل، وتخلي بالك من علامات الحمل الزائد.</p>\n<p>والحمل الزائد بيأذي كل عضو: المخ بوذمة دماغية وضعف إدراك وهذيان، والقلب بوذمة عضلة القلب واضطراب التوصيل وضعف الانقباض وخلل الانبساط، والرئة بوذمة رئوية وضعف تبادل الغازات ونقص المطاوعة وزيادة مجهود التنفس، والكبد بركود كبدي وضعف التصنيع والركود الصفراوي، والأمعاء بوذمة معوية وسوء امتصاص وشلل معوي، والكلى بارتفاع الضغط الوريدي الكلوي ووذمة خلالية كلوية ونقص الترشيح واليوريميا واحتباس الملح والماء، والأنسجة بوذمة وضعف التصريف اللمفاوي واضطراب الدوران الدقيق وضعف التئام الجرح وعدوى الجرح وقرح الفراش.</p>\n<p><b>3. أدوية الضغط</b> <span class=\"tm\">Vasopressors</span>: هبدأ امتى؟ بعد أول جرعة سوائل هحسب متوسط الضغط وأشوف الضغط الانبساطي <span class=\"tm\">diastolic blood pressure</span>.</p>\n<ul><li>هنبدأ نورأدرينالين <span class=\"tm\">noradrenaline</span> بمعدل 0.1 ميكروجرام/كجم/دقيقة، يعني حوالي 6 مل/ساعة في مريض وزنه 80 كجم.</li><li>لو الضغط الانبساطي أقل من 50 مم زئبق أو متوسط الضغط أقل من 65، الأفضل أبدأ على طول بالنورأدرينالين قبل ما أشوف استجابة السوائل.</li><li>لو متوسط الضغط لسه أقل من 65، أزود فازوبريسين <span class=\"tm\">vasopressin (glypressin)</span> 0.1 لـ 0.3 مجم/ساعة.</li><li>ولو لسه أقل من 65، أزود أدرينالين <span class=\"tm\">adrenaline</span>.</li><li>ومع كل الخطوات السابقة هنضيف هيدروكورتيزون <span class=\"tm\">hydrocortisone</span> فيال 50 مجم كل 6 ساعات.</li><li>وخلي بالك لو المريض مركّب أنبوبة ونائم على بروبوفول <span class=\"tm\">propofol</span>، وهو بيوقّع الضغط، فالأفضل تغيّره لميدازولام <span class=\"tm\">midazolam</span>.</li></ul>\n<p><b>4. إضافات</b> <span class=\"tm\">Additional</span>: نقل دم ومشتقاته على حسب صورة الدم <span class=\"tm\">CBC</span>، وضبط السكر مع سكر عشوائي أقل من 180، والتغذية، والبيكربونات حسب الفشل الكلوي أو غازات الدم، والوقاية من الجلطات الوريدية <span class=\"tm\">VTE</span> بمضاد تجلط وقائي.</p>\n<h4 class=\"sh\">علاج الصدمة القلبية (Cardiogenic shock)</h4>\n<p>الهدف متوسط ضغط 65 أو أكتر. ولو المريض محمّل <span class=\"tm\">wet</span>، يعني عنده احتقان: نورأدرينالين، ولازيكس في الوريد <span class=\"tm\">Lasix IV</span>، وضغط إيجابي مستمر <span class=\"tm\">CPAP</span>، وتنفس صناعي <span class=\"tm\">MV</span>. ولو المريض مش محمّل <span class=\"tm\">dry</span>، يعني مش محتقن: نورأدرينالين، واختبار سوائل 250 مل، وتقييم.</p>\n<p>ولو المريض على النورأدرينالين وماوصلش للهدف، نضيف دوبوتامين <span class=\"tm\">dobutamine</span>. وخلي بالك: تجنّب الدوبامين <span class=\"tm\">dopamine</span> لأنه بيعمل اضطراب نظم، واستخدم <span class=\"tm\">VA ECMO</span> لو الضغط مستمر في الهبوط رغم <span class=\"tm\">inotropes</span>. ولو فيه جلطة قلبية، إعادة توعية بـ <span class=\"tm\">PCI</span> أولي أو <span class=\"tm\">CABG</span> أو محللات. ولو مفيش جلطة، قيّم أسباب تانية.</p>\n<h4 class=\"sh\">علاج الصدمة التحسسية (Anaphylactic shock)</h4>\n<ul><li>أدرينالين عضلي <span class=\"tm\">intramuscular adrenaline</span>، 0.5 مل في العضل بعمق لتجنب خراج عضلي.</li><li>سوائل من 500 لـ 1000 سم.</li><li>لو مفيش استجابة، تسريب أدرينالين <span class=\"tm\">adrenaline infusion</span>.</li><li>ولو مقاوم، أضف دواء ضغط تاني.</li></ul>\n<h4 class=\"sh\">أدوية الضغط والمقويات (Vasopressors & inotropes)</h4>\n<p>أدوية الضغط <span class=\"tm\">vasopressors</span> هي اللي بترفع متوسط الضغط: نورأدرينالين وأدرينالين وفازوبريسين. والمقويات <span class=\"tm\">inotropes</span> هي اللي بترفع النتاج القلبي وقوة الانقباض، وأشهرها دوبوتامين.</p>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>التركيز</th><th>الجرعة</th></tr></thead><tbody><tr><td><span class=\"tm\">Noradrenaline</span></td><td>4 مجم/4 مل أو 8 مجم/4 مل</td><td>0.02 لـ 3 ميكروجرام/كجم/دقيقة</td></tr><tr><td><span class=\"tm\">Adrenaline</span></td><td>1 مجم/1 مل</td><td>0.01 لـ 0.1 ميكروجرام/كجم/دقيقة</td></tr><tr><td><span class=\"tm\">Dobutamine</span></td><td>250 مجم/5 مل</td><td>2.5 لـ 20 ميكروجرام/كجم/دقيقة</td></tr></tbody></table></div>\n<p>والفهم بيبدأ من المستقبلات: كل دواء بيأثر على ألفا 1 وألفا 2 وبيتا 1 وبيتا 2، وعلى المستقبلات الأربعة بيتحدد أثره على الضغط والقلب.</p>\n<p>وأي دواء فيهم هتحطه على 50 سم جلوكوز 5%، ومعدل الإعطاء بيتحسب بالمعادلة: المعدل بالساعة = الجرعة (ميكروجرام/كجم/دقيقة) × الوزن × حجم التخفيف (50 مل) × 60، مقسوم على تركيز الدواء (ميكروجرام/مل).</p>\n<p><b>مثال</b>: مريض وزنه 80 كجم وعايزين نورأدرينالين 0.1 ميكروجرام/كجم/دقيقة. الأمبول 4 مجم/4 مل، وحطيناه في 50 مل، فالتركيز 4000 ميكروجرام. المعدل = 0.1 × 80 × 50 × 60 ÷ 4000 = 6 مل/ساعة.</p>\n<p>وهتكتب في العلاجات كده: جرعة واحدة، أمبول نورأدرينالين 4 مجم + 50 سم جلوكوز 5% بمعدل 6 سم/ساعة. وجرعتين، 2 أمبول نورأدرينالين 4 مجم + 50 سم جلوكوز 5% بمعدل 3 سم/ساعة. وعشان نحول من ميكروجرام لمليجرام نضرب في 1000.</p>",
       "questions": [
         {
           "q": "إيه تعريف الصدمة في الفصل؟",
           "opts": [
             "A. هبوط الضغط + نقص التروية، مش هبوط الضغط بس.",
             "B. هبوط الضغط بس.",
             "C. نقص التروية بس.",
             "D. ارتفاع الضغط مع نقص التروية."
           ],
           "ans": "A",
           "why": "الصفحة بتقول الصدمة = hypotension + hypoperfusion و«not hypotension only»، وتعريفها متلازمة حادة مهددة للحياة من فشل دوري عام.",
           "others": [
             "B — الكتاب بينفي إنها هبوط ضغط بس.",
             "C — لازم معاها هبوط الضغط.",
             "D — عكس التعريف."
           ]
         },
         {
           "q": "إزاي بتتحسب نسبة الصدمة shock index؟",
           "opts": [
             "A. النبض ÷ الضغط الانقباضي.",
             "B. الضغط الانقباضي ÷ النبض.",
             "C. متوسط الضغط ÷ النبض.",
             "D. النبض × الضغط الانقباضي."
           ],
           "ans": "A",
           "why": "الكتاب كاتب shock index = HR / SBP، وجنبه طبيعي أكبر من 0.8.",
           "others": [
             "B — مقلوبة.",
             "C — مش الصيغة.",
             "D — مش الصيغة."
           ]
         },
         {
           "q": "أشهر أنواع الصدمة وأشدها؟",
           "opts": [
             "A. التوزيعية distributive، والسبب توسع الأوعية، والتعفنية هي الأشهر بـ 62%.",
             "B. القلبية cardiogenic بـ 62%.",
             "C. الانسدادية obstructive بـ 62%.",
             "D. نقص الحجم hypovolemic بـ 62%."
           ],
           "ans": "A",
           "why": "الفصل بيقول الصدمة التوزيعية أشد أنواع الصدمة وسببها vasodilation، والتعفنية septic هي الأشهر بنسبة 62%.",
           "others": [
             "B — نسبتها مش 62%.",
             "C — نسبتها 2%.",
             "D — نسبتها 16%."
           ]
         },
         {
           "q": "إيه تعريف الصدمة التعفنية septic shock؟",
           "opts": [
             "A. sepsis + هبوط مستمر في الضغط محتاج vasopressors للحفاظ على MAP 65 أو أكتر.",
             "B. sepsis + حمى.",
             "C. هبوط ضغط من غير عدوى.",
             "D. ارتفاع حرارة مع كرات دم بيضاء طبيعية."
           ],
           "ans": "A",
           "why": "الصفحة بتعرّفها كده بالحرف: sepsis + persistent hypotension needing vasopressors to maintain MAP > 65 mmHg.",
           "others": [
             "B — الحمى علامة مش تعريف.",
             "C — لازم وجود sepsis.",
             "D — مش التعريف."
           ]
         },
         {
           "q": "إيه معنى fluid responsiveness؟",
           "opts": [
             "A. حجم الضربة SV بيزيد أكتر من 10% بعد جرعة السوائل، وده مش معناه إن المريض محتاج سوائل.",
             "B. الضغط بيرتفع بعد السوائل.",
             "C. المريض محتاج سوائل على طول.",
             "D. الـ CVP بيزيد."
           ],
           "ans": "A",
           "why": "الفصل بيقول إنها مش معناها إن المريض محتاج fluid، لكن معناها إن stroke volume بيزيد أكتر من 10% بعد bolus fluid.",
           "others": [
             "B — مش المقياس المذكور.",
             "C — الكتاب بينفي ده صريح.",
             "D — ده تقييم ثابت مش استجابة."
           ]
         },
         {
           "q": "إيه أدق طريقة لتقييم السوائل في الفصل؟",
           "opts": [
             "A. الديناميكي بموجات القلب على الوريد الأجوف: أقل من 1.5 سم منكمش ندي سوائل، وأكتر من 2.5 سم متوسع نوقف.",
             "B. الضغط الوريدي المركزي لوحده.",
             "C. علامات الجفاف الإكلينيكية بس.",
             "D. وزن المريض."
           ],
           "ans": "A",
           "why": "الجدول بيوصف Dynamic (ECHO IVC) بأنه MOST ACCURATE، وبيحدد 1.5 سم و2.5 سم كحدود القرار.",
           "others": [
             "B — ده تقييم ثابت.",
             "C — ده التقييم الإكلينيكي، مش الأدق.",
             "D — مش مذكور."
           ]
         },
         {
           "q": "مريض صدمة تعفنية: إيه أول حاجة في المضادات الحيوية؟",
           "opts": [
             "A. اسحب مزارع من البول والبلغم والدم وابدأ المضاد الحيوي خلال ساعة، ومضادين واحد منهم يغطي سالب الجرام.",
             "B. ابدأ المضاد الحيوي بعد ما نتيجة المزرعة تطلع.",
             "C. مضاد واحد بس على طول.",
             "D. استنى 6 ساعات."
           ],
           "ans": "A",
           "why": "الصفحة بتقول اسحب مزارع وأبدأ المضاد على حسب موقع العدوى على طول، والمزارع urine, sputum, blood، والبدء خلال ساعة، وابدأ 2 AB واحد منهم يغطي gram -ve.",
           "others": [
             "B — الانتظار خطر.",
             "C — الكتاب بيطلب مضادين في الصدمة التعفنية.",
             "D — عكس التوقيت المطلوب."
           ]
         },
         {
           "q": "لو المريض على نورأدرينالين وماوصلش للهدف في الصدمة القلبية، تعمل إيه؟",
           "opts": [
             "A. تضيف دوبوتامين، وتتجنب الدوبامين لأنه arrhythmogenic.",
             "B. تزود النورأدرينالين بس.",
             "C. تديله دوبامين.",
             "D. توقف كل الأدوية."
           ],
           "ans": "A",
           "why": "الفقرة بتقول لو المريض على noradrenaline وماوصلش للهدف add dobutamine، والملاحظة بتقول AVOID USING DOPAMIN as it arrhythmogenic.",
           "others": [
             "B — الكتاب بيطلب إضافة dobutamine.",
             "C — الكتاب بينهى عنه.",
             "D — خطر على المريض."
           ]
         }
       ],
       "cards": [
         {
           "q": "تعريف الصدمة؟",
           "a": "متلازمة حادة مهددة للحياة من فشل دوري عام، وبتساوي hypotension + hypoperfusion، مش هبوط ضغط بس."
         },
         {
           "q": "حدود الهبوط في الضغط؟",
           "a": "SBP أقل من 90 مم زئبق، أو MAP أقل من 65 مم زئبق، وشوك إندكس = HR/SBP والكتاب كاتب طبيعي أكبر من 0.8."
         },
         {
           "q": "علامات نقص التروية الستة؟",
           "a": "CRT أقل من 3 ثواني، mottling score، lactate 2 أو أكتر، DCL بـ GCS أقل من 15، قلة بول أقل من 0.5 مل/كجم/ساعة، وCO2 gap أقل من 6 مم زئبق."
         },
         {
           "q": "أنواع الصدمة التوزيعية؟",
           "a": "septic 62%، وneurogenic من اختلال السمبثاوي والباراسمبثاوي في TBI وإصابة النخاع، وanaphylactic من أدوية وطعام ولدغة حشرة."
         },
         {
           "q": "أنواع الصدمة الأربعة ونسبها؟",
           "a": "توزيعية 62%، ونقص حجم 16%، وانسدادية 2%، والقلبية بمؤشر قلب أقل من 2.2 لتر/دقيقة/م²، وممكن أكتر من نوع في نفس المريض."
         },
         {
           "q": "إيه اللي بيفرق الصدمة القلبية في الفحص؟",
           "a": "CVP عالي، رئة مبللة بخراخر، وذمة في الطرف السفلي، وتاريخ قلبي مع ECG وtroponin."
         },
         {
           "q": "أهداف الإنعاش بالسوائل وعلامات الحمل الزائد؟",
           "a": "الهدف زيادة COP وتوصيل الأكسجين، وعلامات الحمل الزائد hypoxia وorthopnea وbasal crepitation وpulmonary edema."
         },
         {
           "q": "جرعة السوائل في الصدمة التعفنية؟",
           "a": "30 مل/كجم محلول بلوري خلال أول 3 ساعات، جرعات 500 سم كل 15-30 دقيقة، مع تقييم التروية والسوائل بعد كل مرة."
         },
         {
           "q": "ترتيب أدوية الضغط في الصدمة التعفنية؟",
           "a": "noradrenaline 0.1 ميكروجم/كجم/دقيقة، بعدها vasopressin 0.1-0.3 مجم/ساعة، بعدها adrenaline، ومعاهم hydrocortisone 50 مجم كل 6 ساعات."
         },
         {
           "q": "معادلة معدل إعطاء الدواء؟",
           "a": "المعدل (مل/ساعة) = الجرعة × الوزن × 50 × 60 ÷ التركيز. مثال: 0.1 ميكروجم/كجم/دقيقة لمريض 80 كجم بتركيز 4000 ميكروجم = 6 مل/ساعة."
         }
       ]
     }
    ]
   },
{
     "id": "hyr",
     "en": "ICU High-Yield Review",
     "ar": "مراجعة العناية المركزة",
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
    "en": "Approach to the critically ill patient",
    "ar": "التعامل مع العيان الحرج",
    "html": "<h4 class=\"sh\">الخطوات الأربعة عند العيان الحرج</h4>\n<ul><li><b>أولا الأمان</b>: قيّم وأمّن الـ <span class=\"tm\">ABCDE</span>، يعني المجرى الهوائي والتنفس والدورة والوعي والتعريض، واطلب المساعدة مبكرا.</li><li><b>وتانيا الإنعاش</b>: أكسجين لتشبع <span class=\"tm\">SpO2</span> من 92 لـ 96%، ومن 88 لـ 92% لو المريض بيحتفظ بثاني أكسيد الكربون. وخطين وريدين كبيرين، ومونيتور، وسوائل أو <span class=\"tm\">vasopressor</span> للوصول لمتوسط ضغط 65 مم زئبق أو أكتر.</li><li><b>وتالتا التاريخ والفحص والفحوصات عند السرير</b>: غازات الدم <span class=\"tm\">ABG</span>، والسكر، ورسم القلب <span class=\"tm\">ECG</span>، والسونار عند السرير <span class=\"tm\">POCUS</span>، واللاكتات <span class=\"tm\">lactate</span>.</li><li><b>ورابعا</b>: عالج السبب، زي التحكم في المصدر أو <span class=\"tm\">PCI</span> أو الترياق، وبعدها دعم الأعضاء، وبعدها الوقاية ب checklist اليومي.</li></ul>\n<h4 class=\"sh\">قائمة الـ FAST HUGS BID اليومية</h4>\n<p>دي قائمة المرور اليومي في العناية: التغذية <span class=\"tm\">Feeding</span>، وتسكين الألم <span class=\"tm\">Analgesia</span>، والتهدئة <span class=\"tm\">Sedation</span>، والوقاية من الجلطات <span class=\"tm\">Thromboprophylaxis</span>، ورفع رأس السرير 30 لـ 45 درجة <span class=\"tm\">Head of bed</span>، والوقاية من قرحة المعدة <span class=\"tm\">stress ulcer prophylaxis</span>، وضبط السكر من 140 لـ 180 مجم/دل، واختبار التنفس التلقائي <span class=\"tm\">spontaneous breathing trial</span>، والعناية بالأمعاء <span class=\"tm\">bowel care</span>، ومراجعة الحاجة للقساطر والخطوط وإزالتها <span class=\"tm\">indwelling catheter removal</span>، وتقليل المضادات الحيوية <span class=\"tm\">de-escalation</span>.</p>\n<h4 class=\"sh\">إزاي تعرض الحالة في المرور</h4>\n<ul><li>ابدأ بسطر واحد: السن، والخلفية المهمة، وسبب الدخول للعناية، ويوم الإقامة.</li><li>وبعدها جهاز جهاز: المخ، والتنفس، والدورة، والكلى والسوائل، والجهاز الهضمي والتغذية، والدم، والعدوى والخطوط، والجلد. وكل جهاز بقيمة رقمية، زي «متوسط الضغط 70 على نورأدرينالين 0.12» و«نسبة الضغط الجزئي للأكسجين للـ <span class=\"tm\">P/F</span> 140 على <span class=\"tm\">PEEP</span> 10».</li><li>واذكر الإرشاد اللي بتبني عليه كل قرار، زي «<span class=\"tm\">SSC 2026</span>: محلول بلوري متوازن»، وقول إيه اللي مش هتعمله وليه.</li><li>واختم بخطة اليوم، وأهداف الرعاية <span class=\"tm\">goals of care</span>، واللي اتكلمت فيه مع الأسرة.</li></ul>\n<h4 class=\"sh\">الفحوصات اليومية والأهداف</h4>\n<div class=\"tw\"><table><thead><tr><th>البند</th><th>الهدف</th></tr></thead><tbody><tr><td><b>الدورة</b> <span class=\"tm\">Circulation</span></td><td>متوسط ضغط 65 أو أكتر، واللاكتات بتنزل، وزمن امتلاء الشعيرات أقل من 3 ثواني، والبول 0.5 مل/كجم/ساعة أو أكتر</td></tr><tr><td><b>الأكسجة</b> <span class=\"tm\">Oxygenation</span></td><td>تشبع من 92 لـ 96%، ومن 88 لـ 92% لو بيحتفظ بثاني أكسيد الكربون، ومن 88 لـ 95% في الـ <span class=\"tm\">ARDS</span></td></tr><tr><td><b>السكر</b> <span class=\"tm\">Glucose</span></td><td>من 140 لـ 180 مجم/دل، يعني 7.8 لـ 10 ملليمول/لتر</td></tr><tr><td><b>الكهارل</b> <span class=\"tm\">Electrolytes</span></td><td>البوتاسيوم من 4 لـ 5 والماغنيسيوم 1 ملليمول/لتر أو أكتر في مرضى القلب، والفوسفات طبيعي قبل الفصل من التنفس الصناعي</td></tr><tr><td><b>التهدئة</b> <span class=\"tm\">Sedation</span></td><td>مقياس <span class=\"tm\">RASS</span> من سالب 2 لصفر إلا لو فيه داعي لتهدئة عميقة، وتقييم <span class=\"tm\">CAM-ICU</span> كل شيفت</td></tr><tr><td><b>الخطوط والأنابيب</b> <span class=\"tm\">Lines/tubes</span></td><td>مراجعة الحاجة يوميا للخط المركزي والخط الشرياني والقسطرة البولية، وضغط الكاف للأنبوبة الحنجرية أو القصبة من 20 لـ 30 سم ماء</td></tr></tbody></table></div>",
    "questions": [
      {
        "q": "إيه هدف تشبع الأكسجين في العيان الحرج؟",
        "opts": [
          "A. من 92 لـ 96%، ومن 88 لـ 92% لو بيحتفظ بثاني أكسيد الكربون.",
          "B. 100% لكل المرضى.",
          "C. 85% أو أكتر.",
          "D. من 80 لـ 85% في كل الحالات."
        ],
        "ans": "A",
        "why": "الخطوة التانية في الفصل بتقول الأكسجين لهدف SpO2 من 92 لـ 96%، ومن 88 لـ 92% لو المريض CO2 retainer.",
        "others": [
          "B — مش مطلوب تشبع كامل.",
          "C — أقل من الهدف.",
          "D — أقل بكتير من الهدف."
        ]
      },
      {
        "q": "إيه متوسط الضغط المستهدف في الإنعاش الأولي؟",
        "opts": [
          "A. 65 مم زئبق أو أكتر.",
          "B. 50 مم زئبق.",
          "C. 90 مم زئبق لكل المرضى.",
          "D. 120 مم زئبق."
        ],
        "ans": "A",
        "why": "الفصل بيقول سوائل أو vasopressor للوصول لـ MAP 65 أو أكتر.",
        "others": [
          "B — أقل من الهدف.",
          "C — أعلى من اللازم كهدف أولي.",
          "D — غير مذكور كهدف."
        ]
      },
      {
        "q": "إيه مكونات FAST HUGS BID؟",
        "opts": [
          "A. تغذية وتسكين وتهدئة ووقاية من الجلطات، ورفع الرأس ووقاية من القرحة وضبط السكر، وتجربة تنفس تلقائي وعناية بالأمعاء وإزالة القساطر وتقليل المضادات.",
          "B. أشعة وسونار وتخطيط وتحاليل.",
          "C. أربع مضادات حيوية.",
          "D. خمس خطوات للتنفس الصناعي."
        ],
        "ans": "A",
        "why": "القائمة في الفصل بتجمع بنود المرور اليومي بالترتيب ده.",
        "others": [
          "B — دي فحوصات.",
          "C — دي مضادات.",
          "D — مش محتوى القائمة."
        ]
      },
      {
        "q": "إزاي تعرض الحالة في المرور؟",
        "opts": [
          "A. سطر واحد، وبعدها جهاز جهاز بقيم رقمية، مع الإرشاد وراء كل قرار، وخطة اليوم وأهداف الرعاية.",
          "B. تحكي كل التحاليل من الأول للآخر.",
          "C. تقول التشخيص بس.",
          "D. تستنى نتائج المزرعة قبل ما تتكلم."
        ],
        "ans": "A",
        "why": "الفصل بيعرض الهيكل ده بالحرف: one-line summary، ثم النظام الجهازي بالأرقام، ثم اسم الإرشاد، ثم الخطة وأهداف الرعاية.",
        "others": [
          "B — مش الهيكل المطلوب.",
          "C — ناقص.",
          "D — مش عملي في المرور."
        ]
      },
      {
        "q": "إيه هدف السكر في العناية؟",
        "opts": [
          "A. من 140 لـ 180 مجم/دل.",
          "B. أقل من 100 مجم/دل.",
          "C. من 200 لـ 250 مجم/دل.",
          "D. من 80 لـ 110 مجم/دل."
        ],
        "ans": "A",
        "why": "الفحوصات اليومية بتحدد الهدف 140-180 مجم/دل، يعني 7.8 لـ 10 ملليمول/لتر.",
        "others": [
          "B — أقل من الهدف المذكور.",
          "C — أعلى بكتير.",
          "D — مش الهدف المذكور."
        ]
      },
      {
        "q": "إيه هدف التهدئة؟",
        "opts": [
          "A. مقياس RASS من سالب 2 لصفر إلا لو فيه داعي لتهدئة عميقة، وتقييم CAM-ICU كل شيفت.",
          "B. تهدئة عميقة لكل المرضى.",
          "C. RASS من 2 لـ 4.",
          "D. مفيش حاجة اسمها هدف للتهدئة."
        ],
        "ans": "A",
        "why": "جدول الفحوصات اليومية بيقول RASS من −2 لـ 0 وتقييم CAM-ICU كل شيفت.",
        "others": [
          "B — مش مطلوب روتينيا.",
          "C — ده تهدئة زيادة.",
          "D — فيه هدف واضح."
        ]
      },
      {
        "q": "إيه ضغط الكاف المسموح للأنبوبة الحنجرية أو القصبة؟",
        "opts": [
          "A. من 20 لـ 30 سم ماء.",
          "B. من 5 لـ 10 سم ماء.",
          "C. من 50 لـ 60 سم ماء.",
          "D. مفيش حد معين."
        ],
        "ans": "A",
        "why": "بند الخطوط والأنابيب بيقول الكاف من 20 لـ 30 سم ماء.",
        "others": [
          "B — أقل من اللازم.",
          "C — عالي ويأذي الغشاء المخاطي.",
          "D — فيه حد محدد."
        ]
      },
      {
        "q": "إيه ترتيب الخطوات الأربعة عند العيان الحرج؟",
        "opts": [
          "A. الأمان و ABCDE، ثم الإنعاش، ثم التاريخ والفحص والفحوصات عند السرير، ثم علاج السبب ودعم الأعضاء والوقاية.",
          "B. علاج السبب أولا ثم الإنعاش.",
          "C. الفحوصات أولا ثم الأمان.",
          "D. الوقاية أولا."
        ],
        "ans": "A",
        "why": "الفصل بيرتبها كده: safety first، ثم resuscitate، ثم focused history and bedside tests، ثم treat the cause ثم organ support ثم prevention.",
        "others": [
          "B — الترتيب مقلوب.",
          "C — الأمان أولا.",
          "D — الوقاية آخر خطوة."
        ]
      }
    ],
    "cards": [
      {
        "q": "الخطوات الأربعة عند دخول العيان الحرج؟",
        "a": "الأمان وتأمين ABCDE، ثم الإنعاش بالأكسجين والسوائل أو vasopressor، ثم التاريخ والفحص وفحوصات السرير، ثم علاج السبب ودعم الأعضاء والوقاية."
      },
      {
        "q": "هدف التشبع بالأكسجين؟",
        "a": "SpO2 من 92 لـ 96%، ومن 88 لـ 92% لو CO2 retainer، ومن 88 لـ 95% في ARDS."
      },
      {
        "q": "هدف متوسط الضغط في الإنعاش؟",
        "a": "MAP 65 مم زئبق أو أكتر."
      },
      {
        "q": "فحوصات السرير الأولى؟",
        "a": "ABG والسكر وECG والسونار عند السرير POCUS واللاكتات."
      },
      {
        "q": "بنود FAST HUGS BID؟",
        "a": "تغذية، تسكين، تهدئة، وقاية من الجلطات، رفع الرأس 30-45 درجة، وقاية من قرحة المعدة، ضبط السكر، تجربة تنفس تلقائي، عناية بالأمعاء، إزالة القساطر، تقليل المضادات."
      },
      {
        "q": "إزاي تعرض الحالة في المرور؟",
        "a": "سطر واحد للتعريف، ثم جهاز جهاز بقيم رقمية، مع الإرشاد وراء كل قرار، ثم خطة اليوم وأهداف الرعاية وما اتكلمت فيه مع الأسرة."
      },
      {
        "q": "هدف الدورة اليومي؟",
        "a": "MAP 65 أو أكتر، واللاكتات بتنزل، وCRT أقل من 3 ثواني، والبول 0.5 مل/كجم/ساعة أو أكتر."
      },
      {
        "q": "هدف السكر والكهارل؟",
        "a": "السكر 140-180 مجم/دل، والبوتاسيوم 4-5 والماغنيسيوم 1 أو أكتر في مرضى القلب، والفوسفات طبيعي قبل الفصل."
      },
      {
        "q": "هدف التهدئة وتقييم الهذيان؟",
        "a": "RASS من −2 لـ 0 إلا لو فيه داعي لتهدئة عميقة، وCAM-ICU كل شيفت."
      },
      {
        "q": "مراجعة الخطوط والأنابيب؟",
        "a": "مراجعة الحاجة يوميا للخط المركزي والشرياني والقسطرة البولية، وضغط كاف الأنبوبة 20-30 سم ماء."
      }
    ],
    "audio": {
      "src": "audio/hyr-ch1.mp3",
      "dur": "3:29",
      "title": "1. Approach to the critically ill patient",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch2",
    "n": 2,
    "en": "Shock & vasoactive drugs",
    "ar": "الصدمة وأدوية الضغط",
    "html": "<h4 class=\"sh\">أنواع الصدمة في لمحة</h4>\n<div class=\"tw\"><table><thead><tr><th>النوع</th><th>النتاج القلبي <span class=\"tm\">CO</span></th><th>مقاومة الأوعية <span class=\"tm\">SVR</span></th><th>الامتلاء <span class=\"tm\">CVP</span></th><th>المثال وأول خطوة</th></tr></thead><tbody><tr><td><b>توزيعية</b> <span class=\"tm\">Distributive</span></td><td>عالي أو طبيعي</td><td>منخفض جدا</td><td>منخفض أو طبيعي</td><td>تعفن أو تحسس، فسوائل ونورأدرينالين. وفي التحسس أدرينالين عضلي 0.5 مجم</td></tr><tr><td><b>قلبية</b> <span class=\"tm\">Cardiogenic</span></td><td>منخفض جدا</td><td>عالي</td><td>عالي</td><td>جلطة أو التهاب عضلة قلب، فنورأدرينالين ودوبوتامين وإعادة توعية</td></tr><tr><td><b>نقص حجم</b> <span class=\"tm\">Hypovolaemic</span></td><td>منخفض</td><td>عالي</td><td>منخفض جدا</td><td>نزيف، فوقف النزيف ودم بنسبة 1:1:1، وهبوط ضغط مسموح في الإصابات</td></tr><tr><td><b>انسدادية</b> <span class=\"tm\">Obstructive</span></td><td>منخفض جدا</td><td>عالي</td><td>عالي مع بطين أيمن متوسع</td><td>جلطة رئوية أو دك قلب أو استرواح ضاغط، فإزالة الانسداد</td></tr></tbody></table></div>\n<p>وعلامات نقص التروية: لاكتات أكتر من 2 ملليمول/لتر، وزمن امتلاء الشعيرات أكتر من 3 ثواني، والتبقع <span class=\"tm\">mottling</span>، والبول أقل من 0.5 مل/كجم/ساعة، وتغير مستوى الوعي.</p>\n<h4 class=\"sh\">جدول أدوية الضغط والمقويات للبالغين</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>المستقبلات</th><th>الجرعة المعتادة</th><th>أهم النقاط</th></tr></thead><tbody><tr><td><span class=\"tm\">Noradrenaline</span> (نورأدرينالين)</td><td>ألفا 1 قوي، وبيتا 1 ضعيف</td><td>0.05 لـ 0.5 ميكروجرام/كجم/دقيقة، والبداية 0.05 لـ 0.1، وأكتر من 0.5 جرعة عالية</td><td>خط أول في الصدمة التعفنية ومعظم الصدمات، وممكن يبدأ من خط طرفي كويس لحد ما الخط المركزي يتركب، والتسريب خارج الوعاء بيتعالج بفنتولامين</td></tr><tr><td><span class=\"tm\">Adrenaline</span> (أدرينالين)</td><td>بيتا 1 وبيتا 2 وألفا 1</td><td>0.05 لـ 0.5 ميكروجرام/كجم/دقيقة، وفي التوقف القلبي 1 مجم وريديا كل 3 لـ 5 دقائق، وفي التحسس 0.5 مجم عضلي</td><td>عامل تاني أو تالت في الصدمة التعفنية، وبيرفع اللاكتات عن طريق بيتا 2، وبيعمل تسارع قلب وارتفاع سكر، وكويس في التحسس وبعد جراحة القلب</td></tr><tr><td><span class=\"tm\">Vasopressin</span> (فازوبريسين)</td><td>مستقبل V1</td><td>0.03 وحدة/دقيقة ثابتة، والحد الأقصى 0.04</td><td>بيتضاف لما النورأدرينالين يوصل 0.25 لـ 0.5 ميكروجرام/كجم/دقيقة، وبيوفر الكاتيكولامين، وبيعمل نقص تروية للأصابع، ومش بيتعاير</td></tr><tr><td><span class=\"tm\">Dobutamine</span> (دوبوتامين)</td><td>بيتا 1 قوي وبيتا 2 ضعيف</td><td>2.5 لـ 20 ميكروجرام/كجم/دقيقة</td><td>مقوي للنتاج القلبي المنخفض مع متوسط ضغط كافي، وبيوسع الأوعية فيعمل هبوط ضغط واضطراب نظم</td></tr><tr><td><span class=\"tm\">Milrinone</span> (ميلرينون)</td><td>مثبط فوسفودايستراز 3</td><td>0.125 لـ 0.75 ميكروجرام/كجم/دقيقة، وعادة من غير جرعة أولى</td><td>موسع ومقوي، ومفيد مع حاصرات بيتا وفشل البطين الأيمن وارتفاع ضغط الشريان الرئوي، وتقل الجرعة في الفشل الكلوي</td></tr><tr><td><span class=\"tm\">Levosimendan</span> (ليفوسيمندان)</td><td>حساس للكالسيوم وفاتح لقنوات البوتاسيوم</td><td>0.05 لـ 0.2 ميكروجرام/كجم/دقيقة لمدة 24 ساعة، والجرعة الأولى اختيارية وبتتخطى غالبا</td><td>تأثيره بيفضل حوالي 7 أيام بسبب المستقلب النشط، وبيعمل هبوط ضغط، ومتتلخبطش بينه وبين الـ Levo اللي هي النورأدرينالين</td></tr><tr><td><span class=\"tm\">Dopamine</span> (دوبامين)</td><td>مستقبلات الدوبامين ثم بيتا 1 ثم ألفا 1 حسب الجرعة</td><td>2 لـ 20 ميكروجرام/كجم/دقيقة</td><td>مش موصى به في الصدمة التعفنية لأنه بيعمل اضطراب نظم أكتر، وجرعة الدوبامين الكلوية خرافة</td></tr><tr><td><span class=\"tm\">Phenylephrine</span> (فنيل إيفرين)</td><td>ألفا 1 صافي</td><td>جرعة 50 لـ 200 ميكروجرام، أو تسريب 0.5 لـ 5 ميكروجرام/كجم/دقيقة</td><td>بيعمل بطء قلب انعكاسي، ومفيد في تسارع القلب مع توسع الأوعية، وفي هبوط الضغط بعد التحريض</td></tr><tr><td><span class=\"tm\">Angiotensin II</span> (أنجيوتنسين 2)</td><td>مستقبل AT1</td><td>20 نانوجرام/كجم/دقيقة مع المعايرة</td><td>للصدمة الوعائية المقاومة، وليه خطر تجلط، ومش متاح على نطاق واسع</td></tr><tr><td><span class=\"tm\">Methylene blue</span> (أزرق الميثيلين)</td><td>حجب أكسيد النيتريك وجوانيلات سيكلاز</td><td>1 لـ 2 مجم/كجم على 15 لـ 20 دقيقة</td><td>إنقاذ في الشلل الوعائي المقاوم، وممنوع مع مثبطات السيروتونين ونقص إنزيم G6PD</td></tr></tbody></table></div>\n<h4 class=\"sh\">حساب التسريب</h4>\n<p>المعادلة: مل/ساعة = الجرعة (ميكروجرام/كجم/دقيقة) × الوزن (كجم) × 60 ÷ التركيز (ميكروجرام/مل).</p>\n<ul><li>نورأدرينالين 8 مجم في 50 مل = 160 ميكروجرام/مل، و4 مجم في 50 مل = 80 ميكروجرام/مل. مثال: مريض 70 كجم على 0.1 ميكروجرام/كجم/دقيقة = 0.1 × 70 × 60 ÷ 160 = 2.6 مل/ساعة.</li><li>دوبوتامين 250 مجم في 50 مل = 5000 ميكروجرام/مل، و5 ميكروجرام/كجم/دقيقة لمريض 70 كجم = 5 × 70 × 60 ÷ 5000 = 4.2 مل/ساعة.</li><li>فازوبريسين 20 وحدة في 50 مل = 0.4 وحدة/مل، و0.03 وحدة/دقيقة = 1.8 وحدة/ساعة = 4.5 مل/ساعة.</li></ul>\n<h4 class=\"sh\">نقاط مهمة</h4>\n<ul><li><b>الصدمة القلبية</b> حسب <span class=\"tm\">ESC</span>: نورأدرينالين أولا لو فيه هبوط ضغط، وبعدها دوبوتامين، ومراحل <span class=\"tm\">SCAI</span> من A لـ E بتوصف الشدة. ومضخة التدفق الدقيق حسّنت البقاء في صدمة الـ <span class=\"tm\">STEMI</span> حسب تجربة <span class=\"tm\">DanGer Shock 2024</span>، والبالون داخل الأورطي <span class=\"tm\">IABP</span> الروتيني مش موصى به.</li><li><b>استجابة السوائل</b>: رفع الرجلين <span class=\"tm\">PLR</span> بيزود حجم الضربة أو <span class=\"tm\">VTI</span> 10% أو أكتر. وتغير ضغط النبض <span class=\"tm\">PPV</span> أكتر من 12 لـ 13% صالح بس لو نظم جيبي وتنفس صناعي تحت السيطرة وحجم مدي 8 مل/كجم أو أكتر.</li><li><b>قائمة الصدمة المقاومة</b>: كورتيزون هيدروكورتيزون 200 مجم/يوم، وتصحيح الحماض والكالسيوم المتأين، واستبعاد أزمة الغدة الكظرية والدك والاسترواح الضاغط وارتفاع ضغط البطن والنزيف المستمر.</li></ul>\n<h4 class=\"sh\">مراقبة الدورة واستجابة السوائل</h4>\n<div class=\"tw\"><table><thead><tr><th>الأداة</th><th>اللي بتقوله</th></tr></thead><tbody><tr><td><b>الضغط الوريدي المركزي</b> <span class=\"tm\">CVP</span></td><td>مؤشر ضعيف للاستجابة للسوائل، ومفيد كاتجاه و كحد أمان، لأن الضغط العالي معناه ركود وريدي واحتقان في الكلى والكبد</td></tr><tr><td><b>تشبع الأكسجين الوريدي المركزي</b> <span class=\"tm\">ScvO2</span></td><td>طبيعي 70% أو أكتر. المنخفض معناه توصيل أكسجين قليل، والعالي جدا فوق 80% مع لاكتات عالي معناه استخلاص ضعيف للأكسجين</td></tr><tr><td><b>فرق ثاني أكسيد الكربون</b> <span class=\"tm\">CO2 gap</span></td><td>أكتر من 6 مم زئبق معناه نتاج قلبي منخفض حتى لو التشبع طبيعي</td></tr><tr><td><b>اللاكتات</b> <span class=\"tm\">Lactate</span></td><td>أكتر من 2 ملليمول/لتر معناه نقص تروية أو سبب تاني زي الأدرينالين وفشل الكبد والميتفورمين والتشنجات، وبيتعاد كل 2 لـ 4 ساعات وهو عالي</td></tr><tr><td><b>رفع الرجلين</b> <span class=\"tm\">PLR</span></td><td>السرير من نصف جالس لرفع الرجلين 45 درجة لمدة دقيقة، يعني حوالي 300 مل نقل ذاتي. زيادة النتاج أو الـ <span class=\"tm\">VTI</span> 10% أو أكتر معناها مستجيب للسوائل، وبتشتغل مع التنفس التلقائي واضطراب النظم</td></tr><tr><td><b>تغير ضغط النبض وحجم الضربة</b> <span class=\"tm\">PPV / SVV</span></td><td>أكتر من 12 لـ 13% معناها مستجيب، بشرط تنفس صناعي تحت السيطرة وحجم مدي 8 مل/كجم أو أكتر ونظم جيبي وصدر مقفول ومن غير فشل بطين أيمن. واختبار حجم المدى من 6 لـ 8 مل/كجم لمدة دقيقة بيفيد في الأحجام الصغيرة</td></tr><tr><td><b>الموجات الصوتية</b> <span class=\"tm\">Echo / POCUS</span></td><td>وظيفة البطين الأيسر، وتوسع البطين الأيمن في الجلطة الرئوية والـ <span class=\"tm\">ARDS</span>، والدك، والوريد الأجوف وبيحسم الأطراف بس، لأن أقل من 1 سم ومنكمش معناه مستجيب و أكتر من 2.5 سم وثابت معناه مش مستجيب، والـ <span class=\"tm\">LVOT VTI</span> وطبيعته 18 لـ 22 سم</td></tr><tr><td><b>بي كو والقسطرة الرئوية</b> <span class=\"tm\">PiCCO / PAC</span></td><td>التمييع الحراري عبر الرئة لمؤشر القلب وحجم الدم الانتهائي واللاكتات، وماء الرئة الأكبر من 10 مل/كجم معناه وذمة رئوية، والقسطرة الرئوية للصدمة المعقدة وفشل البطين الأيمن وجراحة القلب</td></tr></tbody></table></div>\n<h4 class=\"sh\">توصيل الأكسجين</h4>\n<p>توصيل الأكسجين <span class=\"tm\">DO2</span> = النتاج القلبي × محتوى الأكسجين الشرياني × 10، ومحتوى الأكسجين = (1.34 × الهيموجلوبين × التشبع) + (0.003 × الضغط الجزئي للأكسجين). والطبيعي حوالي 1000 مل/دقيقة، والاستهلاك حوالي 250 مل/دقيقة، يعني استخلاص 25%. والهيموجلوبين والتشبع أهم بكتير من الضغط الجزئي. ومتوسط الضغط = النتاج القلبي × مقاومة الأوعية، والنتاج القلبي = النبض × حجم الضربة.</p>",
    "questions": [
      {
        "q": "إيه شكل الدورة في الصدمة التوزيعية؟",
        "opts": [
          "A. نتاج قلبي عالي أو طبيعي، ومقاومة أوعية منخفضة جدا، وامتلاء منخفض أو طبيعي.",
          "B. نتاج قلبي منخفض ومقاومة عالية.",
          "C. نتاج منخفض جدا ومقاومة عالية مع بطين أيمن متوسع.",
          "D. نتاج عالي ومقاومة عالية."
        ],
        "ans": "A",
        "why": "جدول أنواع الصدمة بيقول التوزيعية: CO عالي أو طبيعي، وSVR منخفضة جدا، والامتلاء منخفض أو طبيعي، وأول خطوة سوائل ونورأدرينالين.",
        "others": [
          "B — ده نمط نقص الحجم.",
          "C — ده النمط الانسدادي.",
          "D — مش نمط مذكور."
        ]
      },
      {
        "q": "إيه أول دواء في الصدمة التعفنية؟",
        "opts": [
          "A. نورأدرينالين.",
          "B. دوبامين.",
          "C. فينيل إيفرين.",
          "D. أزرق الميثيلين."
        ],
        "ans": "A",
        "why": "الجدول بيقول النورأدرينالين خط أول في الصدمة التعفنية ومعظم الصدمات.",
        "others": [
          "B — مش موصى به في الصدمة التعفنية.",
          "C — للهبوط بعد التحريض وتسارع القلب.",
          "D — إنقاذ في الشلل الوعائي المقاوم."
        ]
      },
      {
        "q": "إمتى نضيف الفازوبريسين؟",
        "opts": [
          "A. لما النورأدرينالين يوصل 0.25 لـ 0.5 ميكروجرام/كجم/دقيقة، بجرعة 0.03 وحدة/دقيقة ثابتة.",
          "B. كأول دواء قبل النورأدرينالين.",
          "C. بجرعة بتتعاير كل دقيقة.",
          "D. في الصدمة القلبية بس."
        ],
        "ans": "A",
        "why": "الجدول بيقول بيتضاف لما النورأدرينالين يوصل 0.25 لـ 0.5، والجرعة 0.03 وحدة/دقيقة ثابتة والحد الأقصى 0.04، ومش بيتعاير.",
        "others": [
          "B — مش خط أول.",
          "C — الجرعة ثابتة مش معايرة.",
          "D — بيستخدم في الصدمة التعفنية."
        ]
      },
      {
        "q": "مريض 70 كجم على نورأدرينالين 0.1 ميكروجرام/كجم/دقيقة، والدواء 8 مجم في 50 مل. إيه معدل التسريب؟",
        "opts": [
          "A. 2.6 مل/ساعة.",
          "B. 6 مل/ساعة.",
          "C. 1.2 مل/ساعة.",
          "D. 10 مل/ساعة."
        ],
        "ans": "A",
        "why": "التركيز 160 ميكروجرام/مل، والمعدل = 0.1 × 70 × 60 ÷ 160 = 2.6 مل/ساعة.",
        "others": [
          "B — ده مثال 80 كجم بتركيز 80 ميكروجرام/مل.",
          "C — حساب غلط.",
          "D — حساب غلط."
        ]
      },
      {
        "q": "إيه شرط صلاحية PPV كدليل على استجابة السوائل؟",
        "opts": [
          "A. تنفس صناعي تحت السيطرة، وحجم مدي 8 مل/كجم أو أكتر، ونظم جيبي، وصدر مقفول، ومفيش فشل بطين أيمن.",
          "B. تنفس تلقائي مع اضطراب نظم.",
          "C. حجم مدي 4 مل/كجم.",
          "D. أي مريض في العناية."
        ],
        "ans": "A",
        "why": "الفصل بيحدد الشروط دي بالحرف قبل الاعتماد على PPV أو SVV.",
        "others": [
          "B — الشروط بتتناقض مع كده.",
          "C — الحجم الصغير بيحتاج اختبار حجم المدى.",
          "D — مش صالح لكل مريض."
        ]
      },
      {
        "q": "إيه دلالة فرق ثاني أكسيد الكربون أكتر من 6 مم زئبق؟",
        "opts": [
          "A. نتاج قلبي منخفض حتى لو التشبع الوريدي المركزي طبيعي.",
          "B. ارتفاع نتاج قلبي.",
          "C. عدوى فطرية.",
          "D. فشل كلوي."
        ],
        "ans": "A",
        "why": "جدول المراقبة بيقول CO2 gap أكتر من 6 معناه نتاج قلبي منخفض حتى مع ScvO2 طبيعي.",
        "others": [
          "B — العكس.",
          "C — مالوش علاقة.",
          "D — مالوش علاقة."
        ]
      },
      {
        "q": "إيه قائمة الصدمة المقاومة؟",
        "opts": [
          "A. كورتيزون هيدروكورتيزون 200 مجم/يوم، وتصحيح الحماض والكالسيوم المتأين، واستبعاد أزمة الغدة الكظرية والدك والاسترواح الضاغط وضغط البطن والنزيف.",
          "B. زيادة السوائل بلا حد.",
          "C. إيقاف كل أدوية الضغط.",
          "D. نقل دم لكل مريض."
        ],
        "ans": "A",
        "why": "الفقرة بتسمي القائمة دي بالحرف تحت عنوان قائمة الصدمة المقاومة.",
        "others": [
          "B — مش ضمن القائمة.",
          "C — خطر.",
          "D — مش ضمن القائمة."
        ]
      },
      {
        "q": "إيه أول خطوة في التحسس حسب جدول أنواع الصدمة؟",
        "opts": [
          "A. أدرينالين عضلي 0.5 مجم مع سوائل ونورأدرينالين.",
          "B. دوبوتامين.",
          "C. مدرات بول.",
          "D. بالون داخل الأورطي."
        ],
        "ans": "A",
        "why": "الجدول بيقول في التحسس: أدرينالين عضلي 0.5 مجم، مع السوائل والنورأدرينالين.",
        "others": [
          "B — للصدمة القلبية.",
          "C — مش علاج صدمة.",
          "D — للصدمة القلبية في سياق محدد."
        ]
      }
    ],
    "cards": [
      {
        "q": "أنواع الصدمة الأربعة بأنماطها؟",
        "a": "توزيعية: CO عالي أو طبيعي وSVR منخفضة. قلبية: CO منخفض وSVR عالية وامتلاء عالي. نقص حجم: CO منخفض وامتلاء منخفض جدا. انسدادية: CO منخفض جدا وامتلاء عالي مع بطين أيمن متوسع."
      },
      {
        "q": "علامات نقص التروية؟",
        "a": "لاكتات أكتر من 2، CRT أكتر من 3 ثواني، تبقع، بول أقل من 0.5 مل/كجم/ساعة، وتغير مستوى الوعي."
      },
      {
        "q": "أدوية الضغط الأساسية وجرعاتها؟",
        "a": "نورأدرينالين 0.05-0.5 ميكروجرام/كجم/دقيقة، أدرينالين 0.05-0.5، فازوبريسين 0.03 وحدة/دقيقة ثابتة، دوبوتامين 2.5-20، ميلرينون 0.125-0.75."
      },
      {
        "q": "معادلة حساب التسريب؟",
        "a": "مل/ساعة = الجرعة × الوزن × 60 ÷ التركيز. مثال: 0.1 × 70 × 60 ÷ 160 = 2.6 مل/ساعة."
      },
      {
        "q": "إمتى نضيف فازوبريسين؟",
        "a": "لما النورأدرينالين يوصل 0.25-0.5 ميكروجرام/كجم/دقيقة، بجرعة 0.03 وحدة/دقيقة ثابتة والحد الأقصى 0.04."
      },
      {
        "q": "إمتى PPV صالح؟",
        "a": "تنفس صناعي تحت السيطرة، حجم مدي 8 مل/كجم أو أكتر، نظم جيبي، صدر مقفول، ومفيش فشل بطين أيمن. والقيمة أكتر من 12-13% معناها مستجيب."
      },
      {
        "q": "إيه PLR وإزاي بنفسرها؟",
        "a": "رفع الرجلين من نصف جالس لـ 45 درجة لمدة دقيقة، وزيادة النتاج أو VTI 10% أو أكتر معناها مستجيب للسوائل."
      },
      {
        "q": "دلالات ScvO2؟",
        "a": "طبيعي 70% أو أكتر، والمنخفض معناه توصيل أكسجين قليل، والعالي جدا فوق 80% مع لاكتات عالي معناه استخلاص ضعيف."
      },
      {
        "q": "قائمة الصدمة المقاومة؟",
        "a": "هيدروكورتيزون 200 مجم/يوم، تصحيح الحماض والكالسيوم المتأين، واستبعاد أزمة كظرية ودك واسترواح ضاغط وضغط بطن ونزيف مستمر."
      },
      {
        "q": "معادلة توصيل الأكسجين؟",
        "a": "DO2 = CO × CaO2 × 10، وCaO2 = (1.34 × Hb × SaO2) + (0.003 × PaO2). الطبيعي 1000 مل/دقيقة والاستهلاك 250."
      }
    ],
    "audio": {
      "src": "audio/hyr-ch2.mp3",
      "dur": "8:01",
      "title": "2. Shock & vasoactive drugs",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch3",
    "n": 3,
    "en": "Sepsis & septic shock",
    "ar": "التعفن والصدمة التعفنية",
    "html": "<h4 class=\"sh\">التعريفات</h4>\n<ul><li><b>الـ <span class=\"tm\">sepsis</span></b> = عدوى + خلل وظيفي في الأعضاء، ومقياسه ارتفاع الـ <span class=\"tm\">SOFA</span> نقطتين أو أكتر.</li><li><b>الـ <span class=\"tm\">septic shock</span></b> = الحاجة لـ <span class=\"tm\">vasopressor</span> للحفاظ على متوسط ضغط 65 أو أكتر، مع لاكتات أكتر من 2 ملليمول/لتر رغم السوائل الكافية، والوفيات فيها أكتر من 40%.</li></ul>\n<p>والفحص المبكر حسب <span class=\"tm\">SSC 2026</span>: المستشفيات لازم يكون عندها برنامج للتعفن مع فحص <span class=\"tm\">screening</span>، ويستخدم الـ <span class=\"tm\">NEWS/NEWS2</span> أو الـ <span class=\"tm\">MEWS</span> أو الـ <span class=\"tm\">SIRS</span>، ومش الـ <span class=\"tm\">qSOFA</span> لوحده.</p>\n<h4 class=\"sh\">الساعة الأولى</h4>\n<div class=\"tw\"><table><thead><tr><th>الخطوة</th><th>توصية <span class=\"tm\">SSC 2026</span></th></tr></thead><tbody><tr><td><b>اللاكتات</b> <span class=\"tm\">Lactate</span></td><td>تقيسه، وتعیده لو أكتر من 2. وتستخدم اللاكتات وزمن امتلاء الشعيرات لتوجيه الإنعاش</td></tr><tr><td><b>المزارع</b> <span class=\"tm\">Cultures</span></td><td>مزرعتين دم قبل المضاد الحيوي، لو مفيش تأخير</td></tr><tr><td><b>المضادات الحيوية</b></td><td>في الصدمة أو التعفن المحتمل: خلال ساعة. وفي التعفن الممكن من غير صدمة: تقييم سريع ومحدود بوقت، والمضاد خلال 3 ساعات لو العدوى لسه محتملة</td></tr><tr><td><b>السوائل</b> <span class=\"tm\">Fluids</span></td><td>30 مل/كجم محلول بلوري في أول 3 ساعات لنقص التروية أو الصدمة، والوزن المعدل أو المثالي لو مؤشر كتلة الجسم أكتر من 30. والمحلول البلوري المتوازن زي <span class=\"tm\">Ringer's lactate</span> و <span class=\"tm\">Plasma-Lyte</span> أفضل من محلول 0.9% ملح، والدرجة ارتقت. وتستخدم المقاييس الديناميكية زي رفع الرجلين وحجم الضربة لتوجيه المزيد من السوائل</td></tr><tr><td><b>الألبومين</b> <span class=\"tm\">Albumin</span> (جديد)</td><td>البلوري لوحده أفضل من البلوري مع الألبومين، وده بيستبدل توصية 2021. والألبومين لسه منطقي في التليف الكبدي، وممنوع في إصابة المخ الرضية</td></tr><tr><td><b>أدوية الضغط</b> <span class=\"tm\">Vasopressor</span></td><td>نورأدرينالين أولا، وتوصية قوية مقارنة بالدوبامين والأدرينالين. ويضاف فازوبريسين لما النورأدرينالين يزيد، وعادة 0.25 لـ 0.5 ميكروجرام/كجم/دقيقة. ويضاف أدرينالين لو لسه غير كافي. ولو فيه خلل في وظيفة القلب يضاف دوبوتامين أو يتحول للأدرينالين</td></tr><tr><td><b>هدف متوسط الضغط</b> (جديد)</td><td>65 مم زئبق مبدئيا وبيتعامل كمدى ±5، وللعمر 65 سنة أو أكتر: 60 لـ 65</td></tr><tr><td><b>الخط الشرياني</b> (جديد)</td><td>قياس الضغط بالطريقة الغازية أو غير الغازية مقبول، والخط الشرياني لو الجرعات بتزيد أو جرعات عالية أو أكتر من دواء ضغط أو غازات دم متكررة أو كاف غير موثوق</td></tr><tr><td><b>الكورتيزون</b> <span class=\"tm\">Steroids</span></td><td>هيدروكورتيزون 200 مجم/يوم، يعني 50 مجم كل 6 ساعات، لو فيه حاجة مستمرة لدواء ضغط، وكلاسيكيا نورأدرينالين 0.25 أو أكتر لمدة 4 ساعات أو أكتر. والدرجة نزلت في 2026</td></tr></tbody></table></div>\n<h4 class=\"sh\">قواعد المضادات الحيوية</h4>\n<ul><li>مفيش تغطية روتينية للاهوائيات إلا لو فيه عوامل خطر: عدوى داخل البطن، أو نساء وتوليد، أو عدوى نسيج رخو منخرة، أو الرقبة والرأس، أو خراج بالمخ أو دبيلة.</li><li>مفيش مضاد فطري تجريبي روتيني إلا لو فيه عوامل خطر محددة.</li><li>تغطية الـ <span class=\"tm\">MRSA</span> بس لو الخطر عالي، وتغطية مزدوجة لسالب الجرام بس لو خطر المقاومة المتعددة عالي.</li><li>تسريب الـ <span class=\"tm\">beta-lactam</span> الممتد أو المستمر بعد جرعة تحميل بقى توصية قوية.</li><li>تقليل المضادات الحيوية <span class=\"tm\">de-escalation</span> بعد ما المزارع تطلع بقى توصية قوية، ويستخدم البروكالسيتونين مع الصورة السريرية للإيقاف.</li><li>المضادات الحيوية قبل المستشفى بس لو الصدمة التعفنية محتملة ووقت النقل أكتر من 60 دقيقة، والتطهير الهضمي الانتقائي <span class=\"tm\">SDD</span> بس في وحدات المقاومة فيها قليلة.</li></ul>\n<h4 class=\"sh\">بعد الإنعاش</h4>\n<ul><li>سحب السوائل النشط بالمدرات أو الاستبدال الكلوي بعد الاستقرار (جديد).</li><li>البيكربونات بس لو درجة الحموضة 7.2 أو أقل مع فشل كلوي حاد من الدرجة التانية أو التالتة.</li><li>نقل الدم لو الهيموجلوبين أقل من 7 جم/دل.</li><li>من غير فيتامين سي، والوقاية من الجلطات الوريدية بالهيبارين منخفض الوزن الجزيئي.</li><li>إنسولين لو السكر 180 مجم/دل أو أكتر، والهدف من 144 لـ 180.</li><li>الوقاية من قرحة المعدة لو فيه خطر نزيف.</li></ul>\n<p>وافتكر حزمة الساعة الأولى: «<span class=\"tm\">LBAFV</span>» يعني لاكتات، ومزارع دم، ومضادات حيوية، وسوائل 30 مل/كجم، ودواء ضغط لمتوسط 65.</p>",
    "questions": [
      {
        "q": "إيه تعريف الـ sepsis حسب Sepsis-3؟",
        "opts": [
          "A. عدوى مع خلل وظيفي في الأعضاء، وارتفاع SOFA نقطتين أو أكتر.",
          "B. عدوى مع حمى وكرات دم بيضاء عالية.",
          "C. هبوط ضغط بس.",
          "D. عدوى مع مزرعة موجبة."
        ],
        "ans": "A",
        "why": "الفصل بيعرف sepsis كعدوى + organ dysfunction، ومقياسها ارتفاع SOFA نقطتين أو أكتر.",
        "others": [
          "B — علامات مش تعريف.",
          "C — ده septic shock مش sepsis.",
          "D — المزرعة مش شرط للتعريف."
        ]
      },
      {
        "q": "إيه تعريف الـ septic shock؟",
        "opts": [
          "A. الحاجة لـ vasopressor لمتوسط ضغط 65 أو أكتر مع لاكتات أكتر من 2 رغم السوائل الكافية، والوفيات أكتر من 40%.",
          "B. لاكتات أكتر من 2 بس.",
          "C. حمى مع هبوط ضغط.",
          "D. حاجة للسوائل بس."
        ],
        "ans": "A",
        "why": "الصفحة بتعرّفها بالحرف كده، وبتضيف إن الوفيات فيها أكتر من 40%.",
        "others": [
          "B — ناقص.",
          "C — ناقص.",
          "D — ناقص."
        ]
      },
      {
        "q": "إمتى نبدأ المضاد الحيوي في التعفن الممكن من غير صدمة؟",
        "opts": [
          "A. تقييم سريع ومحدود بوقت، والمضاد خلال 3 ساعات لو العدوى لسه محتملة.",
          "B. خلال ساعة في كل الحالات.",
          "C. بعد 24 ساعة.",
          "D. بعد نتيجة المزرعة."
        ],
        "ans": "A",
        "why": "جدول الساعة الأولى بيفرق بين الصدمة أو التعفن المحتمل، ساعة، والتعفن الممكن من غير صدمة، تقييم سريع ومضاد خلال 3 ساعات لو استمر القلق.",
        "others": [
          "B — دي حالة الصدمة أو الاحتمال العالي.",
          "C — متأخر جدا.",
          "D — مينفعش تنتظر."
        ]
      },
      {
        "q": "إيه كمية السوائل الأولى في التعفن؟",
        "opts": [
          "A. 30 مل/كجم محلول بلوري في أول 3 ساعات، بالوزن المعدل لو مؤشر كتلة الجسم أكتر من 30.",
          "B. 10 مل/كجم.",
          "C. 100 مل/كجم.",
          "D. سوائل حسب الوزن من غير حد أقصى."
        ],
        "ans": "A",
        "why": "التوصية بتقول 30 mL/kg crystalloid في أول 3 ساعات، وبالوزن المعدل أو المثالي لو BMI أكتر من 30.",
        "others": [
          "B — أقل من الموصى.",
          "C — أعلى بكتير.",
          "D — فيه حد ومبدأ واضح."
        ]
      },
      {
        "q": "إيه نوع المحلول المفضل؟",
        "opts": [
          "A. البلوري المتوازن زي Ringer's lactate وPlasma-Lyte أفضل من 0.9% ملح.",
          "B. 0.9% ملح هو الأفضل.",
          "C. النشا.",
          "D. الألبومين لكل المرضى."
        ],
        "ans": "A",
        "why": "الفصل بيقول balanced crystalloid preferred over 0.9% saline، والدرجة ارتقت.",
        "others": [
          "B — العكس.",
          "C — مش مذكور كخيار أول.",
          "D — الفصل بيقول بلوري لوحده أفضل من بلوري مع ألبومين."
        ]
      },
      {
        "q": "إمتى نضيف الفازوبريسين؟",
        "opts": [
          "A. لما النورأدرينالين يزيد، وعادة 0.25 لـ 0.5 ميكروجرام/كجم/دقيقة.",
          "B. كأول دواء.",
          "C. بعد الأدرينالين.",
          "D. في كل مريض تعفن."
        ],
        "ans": "A",
        "why": "جدول الساعة الأولى بيقول يضاف vasopressin لما النورأدرينالين يزيد، وعادة عند 0.25 لـ 0.5.",
        "others": [
          "B — النورأدرينالين أولا.",
          "C — الأدرينالين بعد الفازوبريسين.",
          "D — مش روتيني."
        ]
      },
      {
        "q": "إيه هدف متوسط الضغط الجديد في SSC 2026؟",
        "opts": [
          "A. 65 مبدئيا كمدى ±5، وللعمر 65 أو أكتر 60 لـ 65.",
          "B. 80 لكل المرضى.",
          "C. 55 لكل المرضى.",
          "D. 65 ثابت لكل الأعمار."
        ],
        "ans": "A",
        "why": "الفصل بيقول الهدف المبدئي 65 وبيتعامل كمدى ±5، وكبار السن 60 لـ 65.",
        "others": [
          "B — أعلى من الموصى.",
          "C — أقل.",
          "D — في تفريق حسب العمر."
        ]
      },
      {
        "q": "إيه موقف المضاد الفطري التجريبي؟",
        "opts": [
          "A. مفيش مضاد فطري تجريبي روتيني إلا لو فيه عوامل خطر محددة.",
          "B. لكل مريض تعفن.",
          "C. ممنوع تماما.",
          "D. بعد أسبوع."
        ],
        "ans": "A",
        "why": "قواعد المضادات بتقول no routine empiric antifungal unless specific risk factors.",
        "others": [
          "B — مش روتيني.",
          "C — مسموح مع عوامل الخطر.",
          "D — التوقيت مش كده."
        ]
      }
    ],
    "cards": [
      {
        "q": "تعريف sepsis؟",
        "a": "عدوى + خلل وظيفي في الأعضاء، وارتفاع SOFA نقطتين أو أكتر."
      },
      {
        "q": "تعريف septic shock؟",
        "a": "حاجة لـ vasopressor لمتوسط ضغط 65 أو أكتر مع لاكتات أكتر من 2 رغم السوائل الكافية، والوفيات أكتر من 40%."
      },
      {
        "q": "أدوات الفحص المبكر؟",
        "a": "NEWS/NEWS2 أو MEWS أو SIRS، ومش qSOFA لوحده، مع برنامج فحص في المستشفى."
      },
      {
        "q": "توقيت المضاد الحيوي؟",
        "a": "ساعة في الصدمة أو التعفن المحتمل، و3 ساعات في التعفن الممكن من غير صدمة بعد تقييم سريع."
      },
      {
        "q": "السوائل الأولى؟",
        "a": "30 مل/كجم بلوري في أول 3 ساعات، وبالوزن المعدل لو BMI أكتر من 30، والمتوازن أفضل من 0.9% ملح."
      },
      {
        "q": "ترتيب أدوية الضغط؟",
        "a": "نورأدرينالين أولا، ثم فازوبريسين عند 0.25-0.5 من النورأدرينالين، ثم أدرينالين، ودوبوتامين لو فيه خلل في وظيفة القلب."
      },
      {
        "q": "هدف متوسط الضغط في SSC 2026؟",
        "a": "65 كمدى ±5، وكبار السن 65 سنة أو أكتر 60-65."
      },
      {
        "q": "الكورتيزون في الصدمة التعفنية؟",
        "a": "هيدروكورتيزون 200 مجم/يوم (50 كل 6 ساعات) لو حاجة مستمرة لدواء ضغط، وكلاسيكيا نورأدرينالين 0.25 أو أكتر لمدة 4 ساعات."
      },
      {
        "q": "قواعد المضادات في SSC 2026؟",
        "a": "مفيش تغطية روتينية للاهوائيات أو الفطريات، وMRSA وتغطية مزدوجة لسالب الجرام بس عند خطر عالي، وتسريب beta-lactam ممتد، وتقليل بعد المزارع."
      },
      {
        "q": "بعد الإنعاش؟",
        "a": "سحب سوائل نشط بعد الاستقرار، بيكربونات لو pH 7.2 أو أقل مع AKI 2-3، نقل دم لو Hb أقل من 7، إنسولين لو السكر 180 أو أكتر بهدف 144-180، ووقاية من الجلطات."
      }
    ],
    "audio": {
      "src": "audio/hyr-ch3.mp3",
      "dur": "3:59",
      "title": "3. Sepsis & septic shock",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch4",
    "n": 4,
    "en": "Cardiology & arrhythmias",
    "ar": "القلب واضطرابات النظم",
    "html": "<h4 class=\"sh\">4.1 التوقف القلبي (AHA 2025)</h4>\n<div class=\"tw\"><table><thead><tr><th>البند</th><th>اللي بتعمله</th></tr></thead><tbody><tr><td><b>الإنعاش</b> <span class=\"tm\">CPR</span></td><td>سرعة 100 لـ 120 في الدقيقة، وعمق 5 لـ 6 سم، وارتجاع كامل للصدر، ونسبة 30:2 لحد ما يتركب مجرى هوائي متقدم، وبعدها نفس كل 6 ثواني. وتغيير اللي بيعمل الضغطات كل دقيقتين. وثاني أكسيد الكربون في الزفير <span class=\"tm\">ETCO2</span> أقل من 10 مم زئبق معناه ضغطات ضعيفة</td></tr><tr><td><b>المنفذ</b> (2025)</td><td>وريدي أولا، وداخل العظم <span class=\"tm\">IO</span> لو الوريدي فشل أو مش ممكن</td></tr><tr><td><b>الرجفان البطيني والتسارع بلا نبض</b></td><td>صدمة كهربائية ثنائية الطور 120 لـ 200 جول حسب الجهاز، وبعدها ضغطات دقيقتين. وأدرينالين 1 مجم بعد فشل الصدمات الأولى، وكلاسيكيا بعد الصدمة التانية، وبعدها كل 3 لـ 5 دقائق. وأميودارون 300 مجم ثم 150، أو ليدوكايين 1 لـ 1.5 مجم/كجم ثم 0.5 لـ 0.75</td></tr><tr><td><b>اللانظمية وعدم وجود نبض كهربائي</b></td><td>أدرينالين 1 مجم في أسرع وقت، وبعدها كل 3 لـ 5 دقائق، وندور على الـ 4 H والـ 4 T</td></tr><tr><td><b>غير مفيد</b></td><td>فازوبريسين بدل الأدرينالين، والصدمة المزدوجة المتتابعة أو تغيير الاتجاه بشكل روتيني، والضغطات الميكانيكية الروتينية، والإنعاش برفع الرأس</td></tr></tbody></table></div>\n<p><b>الـ 4 H والـ 4 T</b>: نقص الأكسجين، ونقص الحجم، وارتفاع أو انخفاض البوتاسيوم مع الحماض الأيضي، وانخفاض الحرارة. والـ 4 T: استرواح صدري ضاغط، ودك القلب، والسموم، والتجلط التاجي أو الرئوي.</p>\n<p><b>رعاية ما بعد عودة الدورة (AHA 2025)</b>: متوسط ضغط 65 أو أكتر والأهداف الأعلى مش أفضل، وتشبع 90 لـ 98%، وثاني أكسيد كربون 35 لـ 45، والسكر 70 لـ 180، وضبط الحرارة 36 ساعة أو أكتر في غيبوبة بمدى 32 لـ 37.5 درجة ومنع الحمى، وقسطرة عاجلة لو فيه <span class=\"tm\">STEMI</span>، وأشعة مقطعية من الرأس للحوض والسونار منطقيين، والتنبؤ بعد 72 ساعة على الأقل من عودة الدورة أو ضبط الحرارة، وبصورة متعددة الوسائل.</p>\n<h4 class=\"sh\">4.2 تسارع القلب مع نبض: السؤال الحاكم</h4>\n<p>لو غير مستقر، يعني هبوط ضغط أو صدمة أو تغير وعي أو ألم صدري إقفاري أو فشل قلب حاد، فصدمة كهربائية متزامنة <span class=\"tm\">synchronised DC cardioversion</span> تحت تهدئة. ولو النظم ضيق ومنتظم ممكن أدينوزين وانت بتجهز. ولو مستقر: عرض الـ <span class=\"tm\">QRS</span> ضيق أقل من 120 مللي ثانية ولا عريض، ومنتظم ولا غير منتظم.</p>\n<div class=\"tw\"><table><thead><tr><th>النظم</th><th>الطاقة المتزامنة</th></tr></thead><tbody><tr><td><span class=\"tm\">AF</span></td><td>200 جول أو أكتر مبدئيا حسب AHA 2025، وتزيد بعد الفشل. وحسب ESC أقصى طاقة هي الأفضل</td></tr><tr><td>رفرفة أذينية أو <span class=\"tm\">SVT</span></td><td>200 جول منطقية حسب AHA 2025، والرفرفة والـ SVT غالبا بتتحول بـ 50 لـ 100 جول</td></tr><tr><td><span class=\"tm\">Monomorphic VT</span></td><td>100 جول ثم تزيد حسب إعداد الجهاز</td></tr><tr><td><span class=\"tm\">Polymorphic VT</span> أو غير مستقر ومش ممكن التزامن</td><td>صدمة غير متزامنة بنفس جرعة إزالة الرجفان</td></tr></tbody></table></div>\n<p>وحسب AHA 2025: لو مش عارف الطاقة الموصى بها للجهاز، استخدم أقصى إعداد.</p>\n<h4 class=\"sh\">4.3 قراءة أي شريط في خمس أسئلة</h4>\n<ul><li>المعدل: 300 ÷ عدد المربعات الكبيرة بين موجتين R، أو عدد الـ QRS في 10 ثواني × 6.</li><li>منتظم ولا غير منتظم؟</li><li>الـ QRS ضيق أقل من 120 مللي ثانية، يعني 3 مربعات صغيرة، ولا عريض؟</li><li>موجات P: موجودة ولا لأ، وكام واحدة لكل QRS، ومرتبطة بيه ولا لأ؟</li><li>الفترات: الـ PR من 120 لـ 200 مللي ثانية، والـ QTc أقل من 450 في الرجال وأقل من 460 في النساء، وأكتر من 500 خطر.</li></ul>\n<p>ومعايير <span class=\"tm\">Brugada</span> للتفريق في التسارع العريض: انفصال أذيني بطيني، وموجات التقاط أو دمج، وتوافق في خيوب الصدر، وQRS عريض جدا أكتر من 160 مللي ثانية، ومحور شمال غربي.</p>\n<h4 class=\"sh\">4.4 التسارع فوق البطيني (ESC 2019 و AHA 2025)</h4>\n<ul><li>مناورات مبهمية: مناورة فالسالفا المعدلة، بالنفخ في سرنجة 10 مل في وضع نصف جالس 15 ثانية، وبعدها استلقاء ورفع الرجلين 45 درجة 15 ثانية، ونجاحها حوالي 43% حسب تجربة <span class=\"tm\">REVERT</span>. وضغط الشريان السباتي بس لو مفيش لغط ولا تاريخ جلطة.</li><li>أدينوزين 6 مجم دفع وريدي سريع مع 20 مل محلول في وريد كبير بالمرفق، وبعدها 12 مجم، وESC بتسمح بـ 18 مجم. ونبه المريض من ضيق الصدر والاحمرار والتوقف القصير.</li><li>فيراباميل 5 لـ 10 مجم وريديا على دقيقتين، أو 0.075 لـ 0.15 مجم/كجم، أو ديلتيازيم 0.25 مجم/كجم على دقيقتين، بس لو مفيش فشل قلب مع نقص كفاءة القذف ولا هبوط ضغط. أو حاصر بيتا زي إسمولول 0.5 مجم/كجم ثم 50 لـ 300 ميكروجرام/كجم/دقيقة، أو ميتوبرولول 2.5 لـ 5 مجم وريديا كل 5 دقائق بحد أقصى 15 مجم.</li><li>لو فشل أو غير مستقر: صدمة كهربائية متزامنة. وعلى المدى الطويل القسطرة العلاجية أول اختيار في التكرار.</li></ul>\n<p><b>نقاط خطر الأدينوزين</b>: ننزل لـ 3 مجم مع الخط المركزي أو زرع القلب أو الدايبيريدامول أو الكاربامازيبين، ونرفع الجرعة مع الثيوفيلين والكافيين. ونحترس في الربو الشديد، وممكن يفتح رجفان أذيني، وفي متلازمة <span class=\"tm\">WPW</span> ممكن يتحول لرجفان مسبق الاستثارة سريع. وممنوع تماما حاصرات العقدة الأذينية البطينية، يعني أدينوزين وفيراباميل وديلتيازيم وحاصر بيتا وديجوكسين وأميودارون وريدي، في الرجفان المسبق الاستثارة، لأنه ممكن يعمل رجفان بطيني. والصدمة الكهربائية لو غير مستقر، أو بروكاييناميد أو أيبيوتيلايد لو مستقر.</p>\n<h4 class=\"sh\">4.5 الرجفان الأذيني (ESC 2024)</h4>\n<p>إطار الـ <span class=\"tm\">AF-CARE</span>: تدبير الأمراض المصاحبة وعوامل الخطر، وتجنب الجلطة والانصمام، وتقليل الأعراض بالتحكم في المعدل والنظم، والتقييم والمراجعة الديناميكية.</p>\n<div class=\"tw\"><table><thead><tr><th>السؤال</th><th>الإجابة في العناية</th></tr></thead><tbody><tr><td>غير مستقر؟</td><td>صدمة كهربائية متزامنة 200 جول أو أكتر، وحسب AHA 2025. وفي المرضى الحرجة أميودارون وريدي هو الدواء المعتاد لو الصدمة فشلت أو مش مناسبة</td></tr><tr><td>الرجفان الجديد: صلح المحرضات أولا</td><td>بوتاسيوم 4.0 أو أكتر، وماغنيسيوم 1.0 ملليمول/لتر أو أكتر يعني 2.4 مجم/دل، وعلاج التعفن ونقص الأكسجين والألم ونقص الحجم أو الحمل الزائد، ووقف الأدرينالين والدوبامين بالتدريج، ومراجعة الخطوط في الأذين الأيمن</td></tr><tr><td>أدوية التحكم في المعدل</td><td>كفاءة قذف أكتر من 40%: حاصر بيتا أو ديلتيازيم أو فيراباميل أو ديجوكسين. وكفاءة 40% أو أقل: حاصر بيتا و/أو ديجوكسين مع تجنب ديلتيازيم وفيراباميل. والهش ديناميكيا: أميودارون أو لانديولول أو إسمولول قصير المفعول. والهدف معدل أقل من 110</td></tr><tr><td>الجرعات</td><td>أميودارون 300 مجم وريديا على 30 لـ 60 دقيقة، يعني 5 لـ 7 مجم/كجم، وبعدها 900 لـ 1200 مجم/24 ساعة وخط مركزي لو ممكن. وديجوكسين 0.25 لـ 0.5 مجم وريديا ويتكرر 0.25 كل 4 لـ 6 ساعات بحد أقصى 1.5 مجم/24 ساعة وأقل في الفشل الكلوي. وديلتيازيم 0.25 مجم/كجم على دقيقتين ثم 5 لـ 15 مجم/ساعة. وإسمولول 0.5 مجم/كجم ثم 50 لـ 300 ميكروجرام/كجم/دقيقة. وميتوبرولول 2.5 لـ 5 مجم بحد أقصى 15</td></tr><tr><td>التحكم في النظم لو مستقر</td><td>فليكاينيد 2 مجم/كجم وريديا على 10 دقائق بس لو مفيش مرض قلبي بنيوي أو إقفاري، وأميودارون في المرض البنيوي وفشل القلب، وفيرناكالانت. وحسب ESC 2024: الصدمة الاختيارية محتاجة مضاد تجلط 3 أسابيع أو أكثر أو سونار عبر المريء لو مدة الرجفان 24 ساعة أو أكتر، وكانت 48، ويستمر مضاد التجلط 4 أسابيع أو أكتر بعدها</td></tr><tr><td>خطر الجلطة 2024</td><td>مقياس <span class=\"tm\">CHA2DS2-VA</span> من غير جنس: فشل قلب 1، وضغط 1، والسن 75 أو أكتر 2، والسكر 1، والجلطة أو النوبة الإقفارية العابرة 2، والمرض الوعائي 1، والسن 65 لـ 74 1. ومضاد التجلط الفموي موصى به لو 2 أو أكتر ويُفكر فيه لو 1. والـ <span class=\"tm\">DOAC</span> أفضل من الوارفارين إلا في الصمام الميكانيكي أو ضيق المترالي المتوسط لالشديد</td></tr></tbody></table></div>\n<h4 class=\"sh\">4.6 التسارع العريض والرجفان البطيني (ESC 2022 و AHA 2025)</h4>\n<ul><li>اعتبر أي تسارع عريض منتظم رجفان بطيني لحد ما يثبت العكس، لأن الأغلب رجفان بطيني وخصوصا بعد الجلطة.</li><li>غير مستقر: صدمة كهربائية متزامنة، ومن غير نبض: إزالة رجفان.</li><li>الرجفان البطيني الأحادي المستقر: الصدمة الكهربائية خط أول لو التهدئة آمنة. والأدوية: بروكاييناميد 20 لـ 50 مجم/دقيقة لحد ما النظم يوقف أو يحصل هبوط ضغط أو يتسع الـ QRS أكتر من 50% أو نوصل 17 مجم/كجم، وبعدها صيانة 1 لـ 4 مجم/دقيقة، ويتجنب في الـ QT الطويل وفشل القلب. أو أميودارون 150 مجم على 10 دقائق ويتكرر لو لازم، ثم 1 مجم/دقيقة 6 ساعات، ثم 0.5 مجم/دقيقة 18 ساعة. والأميودارون أفضل مع المرض البنيوي وفشل القلب.</li><li>الأدينوزين بس لو منتظم وأحادي، وده للتشخيص.</li></ul>\n<p><b>العاصفة الكهربائية</b>، يعني 3 نوبات رجفان بطيني أو رجفان في 24 ساعة: تهدئة وتنبيب، وحاصر بيتا زي البروبرانولول أو الإسمولول، وأميودارون، وتصحيح البوتاسيوم والماغنيسيوم، وإعادة توعية، والقسطرة العلاجية ممكنة.</p>\n<p><b>التورساد دي بوانت</b>، الرجفان متعدد الأشكال مع QT طويل: كبريتات الماغنيسيوم 2 جم وريديا على دقيقة أو دقيقتين وتتكرر ثم تسريب، حتى لو الماغنيسيوم طبيعي. ووقف الأدوية اللي بتطول الـ QT زي الهالوبيريدول والماكروليدات والكينولونات والأوندانسيترون والأميودارون. والبوتاسيوم لـ 4.5 لـ 5. وزيادة معدل القلب بالإيزوبرينالين أو التنظيم المتجاوز 90 لـ 110 في الدقيقة. وإزالة الرجفان لو مفيش نبض. والـ QTc أكتر من 500 مللي ثانية خطر عالي.</p>\n<h4 class=\"sh\">4.7 البطء القلبي (AHA 2025)</h4>\n<ul><li>أتروبين 1 مجم وريديا كل 3 لـ 5 دقائق بحد أقصى 3 مجم، وبيبقى بلا فايدة في زرع القلب، وأقل فايدة في <span class=\"tm\">Mobitz II</span> والانسداد الأذيني البطيني الكامل.</li><li>وبعدها أدرينالين 2 لـ 10 ميكروجرام/دقيقة أو دوبامين 5 لـ 20 ميكروجرام/كجم/دقيقة، أو تنظيم عبر الجلد.</li><li>والتنظيم عبر الوريد منطقي في البطء المستقر غير المستقر المستمر، وده جديد في 2025.</li><li>الأسباب: نقص التروية في الجلطة السفلية، وفرط البوتاسيوم، وتسمم حاصر بيتا أو حاصرات الكالسيوم بعلاج بالجلوكاجون أو إنسولين بجرعة عالية، والديجوكسين بجسم مضاد، وانخفاض الحرارة، وارتفاع ضغط المخ.</li></ul>\n<h4 class=\"sh\">4.8 المتلازمة التاجية الحادة (ESC 2023)</h4>\n<div class=\"tw\"><table><thead><tr><th>البند</th><th>النقطة المهمة</th></tr></thead><tbody><tr><td>التشخيص</td><td>رسم قلب في 10 دقائق، وتروبونين عالي الحساسية بخوارزمية صفر وساعة، أو صفر وساعتين كبديل. والتعريف العالمي الخامس للجلطة صدر في 2026</td></tr><tr><td>إعادة التروية في STEMI</td><td>قسطرة تاجية أولية لو ممكنة في 120 دقيقة أو أقل من التشخيص، وإلا محللات في 10 دقائق من التشخيص زي تينيكتيبلاز حسب الوزن ونصف الجرعة لو السن 75 أو أكتر، وبعدها تصوير الأوعية في 2 لـ 24 ساعة</td></tr><tr><td>توقيت NSTE-ACS</td><td>غزو فوري أقل من ساعتين لو خطر عالي جدا: صدمة أو عدم استقرار ديناميكي أو اضطراب نظم مهدد للحياة أو ألم مقاوم أو مضاعفة ميكانيكية أو فشل قلب حاد أو تغيرات ST ديناميكية متكررة. ومبكر أقل من 24 ساعة لو خطر عالي: NSTEMI مؤكد أو تغيرات ديناميكية أو ارتفاع ST عابر أو GRACE أكتر من 140</td></tr><tr><td>مضادات التجلط والصفيحات</td><td>أسبرين تحميل 150 لـ 300 مجم فموي أو 75 لـ 250 وريدي، ثم 75 لـ 100 يوميا. وP2Y12: براسوجريل 60 مجم لو قسطرة، أو تيكاجريلور 180 مجم، أو كلوبيدوجريل 600 مجم لو مش ممكن أو مع المحللات. وهيبارين غير مجزأ 70 لـ 100 وحدة/كجم وريديا وقت القسطرة، والإينوكسابارين بديل. والافتراضي مضاد صفيحات مزدوج 12 شهر</td></tr><tr><td>داعم</td><td>أكسجين بس لو التشبع أقل من 90%. وحاصر بيتا وريدي بس لو مفيش فشل قلب ولا هبوط ضغط. وستاتين عالي الشدة مبكرا</td></tr><tr><td>الصدمة في المتلازمة التاجية</td><td>قسطرة على الضحية بس حسب تجربة CULPRIT-SHOCK، ومن غير بالون داخل أورطي روتيني، ومضخة التدفق الدقيق في حالات مختارة من صدمة STEMI حسب DanGer Shock 2024</td></tr></tbody></table></div>\n<h4 class=\"sh\">4.9 فشل القلب الحاد والوذمة الرئوية</h4>\n<ul><li>قعد المريض، وأكسجين، وضغط إيجابي مستمر أو تنفس غير باضع مبكرا لو فيه ضيق تنفس.</li><li>فوروسيميد وريدي: لو مش على مدرات 20 لـ 40 مجم، ولو على مدرات فموية 1 لـ 2.5 مرة الجرعة اليومية وريديا. وراقب صوديوم البول أكتر من 50 لـ 70 ملليمول/لتر عند ساعتين أو البول أكتر من 100 لـ 150 مل/ساعة عند 6 ساعات، وضاعف لو الاستجابة ضعيفة، وأضف أسيتازولاميد أو ثيازيد.</li><li>النترات، نيتروغليسرين 10 لـ 200 ميكروجرام.</li></ul>\n<h4 class=\"sh\">4.10 الجلطة الرئوية (AHA/ACC 2026)</h4>\n<div class=\"tw\"><table><thead><tr><th>الفئة</th><th>العلاج</th></tr></thead><tbody><tr><td><b>A</b> تحت إكلينيكية وعرضية بالصدفة</td><td>مضاد تجلط فموي مباشر، ومن غير حاجة لدخول المستشفى. والعلاج في العيادة معقول في حالات مختارة من A و B بخطر 90 يوم منخفض وأهداف متوافقة ومتابعة موثوقة</td></tr><tr><td><b>B</b> عرضية بدرجة خطر منخفضة</td><td>مضاد تجلط، والهيبارين منخفض الوزن الجزيئي. والعلاج في العيادة معقول مقابل الدخول في حالات مختارة</td></tr><tr><td><b>C</b> عرضية بدرجة مرتفعة</td><td>دخول المستشفى ومضاد تجلط. والمحللات الجهازية مش بتستخدم في A1 لـ C2 لأنه ضرر، فتجربة PEITHO لقت انهيارات أقل بس نزيف كبير وداخل الجمجمة أكتر. وفي C3 المحلل بدرجة ضعيفة والفايدة غير مؤكدة. والقسطرة أو الاستخراج الميكانيكي بدرجة ضعيفة في C2 و C3. والجراحة مش موصى بها</td></tr><tr><td><b>D</b> فشل قلبي رئوي وشيك</td><td>دخول، وعناية مركزة أو متوسطة لو على محلل جهازي أو قسطرة. وفي D1 و D2 مع نقص الحجم ممكن نفكر في سوائل بدرجة ضعيفة. وفي D2 لـ E2 أدوية ضغط و/أو مقويات</td></tr><tr><td><b>E</b> فشل قلبي رئوي</td><td>في E1 و E2 مع خطر نزيف مقبول: محلل جهازي مع مضاد تجلط بدرجة قوية على مضاد التجلط لوحده. والقسطرة أو الاستخراج أو الجراحة معقولة في E1. والإي سي إم أو في E2 لو الموارد متاحة. والجراحة مش مفيدة في E2 من غير دعم ميكانيكي</td></tr></tbody></table></div>\n<ul><li>ألتيبلاز 100 مجم على ساعتين هو المعيار، والجرعة الأقل ممكن تُفكر لتقليل النزيف.</li><li>مضاد التجلط الأولي بالحقن في C1 لـ E1: الهيبارين منخفض الوزن الجزيئي أفضل من غير المجزأ.</li><li>سوائل بجرعات صغيرة 500 مل أو أقل بس لو الحجم الأولي منخفض، والأحجام الأكبر بتزود الحمل على البطين الأيمن.</li><li>التهدئة العميقة والتنفس الصناعي ضرر إلا لو فيه داعي واضح، ولازم يكون فيه أدوية ضغط ومقويات أو إي سي إم أو جاهزة عند التحريض.</li></ul>\n<h4 class=\"sh\">نقاط القلب السريعة</h4>\n<ul><li>ترتيب رسم القلب في فرط البوتاسيوم: موجة T مدببة، ثم PR طويل و P مسطحة، ثم QRS عريض، ثم موجة جيبية، ثم رجفان أو توقف.</li><li>تسمم الديجوكسين: غثيان وتغيرات بصرية صفراء وأي اضطراب نظم، والكلاسيكي تسارع أذيني مع انسداد ورجفان بطيني ثنائي الاتجاه، وبيزيد مع نقص البوتاسيوم والماغنيسيوم والفشل الكلوي والأميودارون والفيراباميل. والعلاج جسم مضاد نوعي.</li><li>الأميودارون: هبوط ضغط وريدي من البوليسوربات، وبطء قلب، وزيادة QT، والتهاب وريد فلو التركيز أكتر من 2 مجم/مل، وتسمم غدة درقية ورئة وكبد على المدى الطويل، وبيزود مستوى الديجوكسين والوارفارين.</li></ul>",
    "questions": [
      {
        "q": "إيه نسبة الضغطات والتنفس في الإنعاش قبل المجرى الهوائي المتقدم؟",
        "opts": [
          "A. 30:2، وبعد المجرى المتقدم نفس كل 6 ثواني.",
          "B. 15:2.",
          "C. 10:1.",
          "D. نفس مستمر."
        ],
        "ans": "A",
        "why": "الجدول بيقول 30:2 لحد المجرى الهوائي المتقدم، وبعدها نفس كل 6 ثواني، وتغيير اللي بيعمل الضغطات كل دقيقتين.",
        "others": [
          "B — مش النسبة المذكورة.",
          "C — مش النسبة.",
          "D — مش دقيق قبل المجرى المتقدم."
        ]
      },
      {
        "q": "إمتى تدي أدرينالين في الرجفان البطيني؟",
        "opts": [
          "A. 1 مجم بعد فشل الصدمات الأولى، وكلاسيكيا بعد الصدمة التانية، ثم كل 3-5 دقائق.",
          "B. قبل أول صدمة.",
          "C. بعد 20 دقيقة.",
          "D. ممنوع في الرجفان."
        ],
        "ans": "A",
        "why": "الجدول بيقول أدرينالين 1 مجم بعد فشل الصدمات الأولى، وكلاسيكيا بعد الصدمة التانية، ثم كل 3 لـ 5 دقائق.",
        "others": [
          "B — بعد الصدمات الأولى.",
          "C — متأخر.",
          "D — مستخدم."
        ]
      },
      {
        "q": "إيه طاقة الصدمة المتزامنة في الرجفان الأذيني حسب AHA 2025؟",
        "opts": [
          "A. 200 جول أو أكتر مبدئيا.",
          "B. 50 جول.",
          "C. 20 جول.",
          "D. 360 جول فقط."
        ],
        "ans": "A",
        "why": "جدول الطاقة بيقول AF: 200 جول أو أكتر مبدئيا، وتزيد بعد الفشل، ولو مش عارف إعداد الجهاز استخدم الأقصى.",
        "others": [
          "B — أقل من الموصى.",
          "C — أقل.",
          "D — مش الحد المذكور."
        ]
      },
      {
        "q": "إيه ترتيب SVT المستقر المنتظم الضيق؟",
        "opts": [
          "A. مناورات مبهمية، ثم أدينوزين، ثم فيراباميل أو ديلتيازيم أو حاصر بيتا، ثم صدمة متزامنة.",
          "B. صدمة كهربائية أولا.",
          "C. أميودارون أولا.",
          "D. ديجوكسين أولا."
        ],
        "ans": "A",
        "why": "الفصل بيرتب السلم كده: vagal manoeuvres، ثم adenosine، ثم verapamil/diltiazem أو beta-blocker، ثم synchronised cardioversion، والقسطرة على المدى الطويل.",
        "others": [
          "B — لو غير مستقر.",
          "C — مش خط أول هنا.",
          "D — للتحكم في المعدل في الرجفان."
        ]
      },
      {
        "q": "إيه الممنوع في الرجفان المسبق الاستثارة؟",
        "opts": [
          "A. حاصرات العقدة الأذينية البطينية، لأنها ممكن تعمل رجفان بطيني.",
          "B. الصدمة الكهربائية.",
          "C. بروكاييناميد.",
          "D. مضاد التجلط."
        ],
        "ans": "A",
        "why": "الفصل بيقول ممنوع تماما أدينوزين وفيراباميل وديلتيازيم وحاصر بيتا وديجوكسين وأميودارون وريدي، وممكن تعمل VF، فالصدمة لو غير مستقر أو بروكاييناميد أو أيبيوتيلايد لو مستقر.",
        "others": [
          "B — دي العلاج لو غير مستقر.",
          "C — مسموح لو مستقر.",
          "D — مش موضوع النظم."
        ]
      },
      {
        "q": "إيه علاج التورساد دي بوانت؟",
        "opts": [
          "A. ماغنيسيوم 2 جم وريديا حتى لو طبيعي، ووقف الأدوية اللي بتطول QT، وبوتاسيوم 4.5-5، وزيادة المعدل.",
          "B. فيراباميل.",
          "C. حاصر بيتا لوحده.",
          "D. أدينوزين."
        ],
        "ans": "A",
        "why": "الفقرة بتجمع دي كلها: magnesium 2 g، ووقف QT-prolonging drugs، والبوتاسيوم 4.5-5، وزيادة المعدل بالإيزوبرينالين أو التنظيم المتجاوز، وإزالة الرجفان لو مفيش نبض.",
        "others": [
          "B — مش علاجها.",
          "C — جزء من علاج العاصفة مش التورساد لوحده.",
          "D — مش علاجها."
        ]
      },
      {
        "q": "إيه هدف إعادة التروية في STEMI؟",
        "opts": [
          "A. قسطرة أولية لو ممكنة في 120 دقيقة أو أقل من التشخيص، وإلا محللات في 10 دقائق.",
          "B. محللات في كل الحالات.",
          "C. قسطرة بعد 24 ساعة.",
          "D. أدوية فقط."
        ],
        "ans": "A",
        "why": "الفصل بيقول primary PCI لو ممكنة في 120 دقيقة أو أقل، وإلا fibrinolysis في 10 دقائق من التشخيص، ثم تصوير الأوعية في 2-24 ساعة.",
        "others": [
          "B — القسطرة أولى لو متاحة.",
          "C — متأخر.",
          "D — مش كافي."
        ]
      },
      {
        "q": "إيه التعامل مع الجلطة الرئوية في الفئة E؟",
        "opts": [
          "A. محلل جهازي مع مضاد تجلط بدرجة قوية في E1-E2 مع خطر نزيف مقبول، وإي سي إم أو في E2 لو الموارد متاحة.",
          "B. مضاد تجلط لوحده في كل الحالات.",
          "C. جراحة في كل الحالات.",
          "D. مفيش علاج."
        ],
        "ans": "A",
        "why": "الجدول بيقول في E1-2 مع خطر نزيف مقبول: systemic thrombolysis + anticoagulation بدرجة 2a على مضاد التجلط لوحده، والـ VA-ECMO بدرجة 2a في E2 لو الموارد متاحة.",
        "others": [
          "B — أقل من الموصى في E.",
          "C — الجراحة مش موصى بها في E2 من غير دعم.",
          "D — فيه علاج."
        ]
      }
    ],
    "cards": [
      {
        "q": "ضغطات الإنعاش؟",
        "a": "100-120 في الدقيقة، عمق 5-6 سم، ارتجاع كامل، 30:2 قبل المجرى المتقدم ثم نفس كل 6 ثواني، وتغيير كل دقيقتين، وETCO2 أقل من 10 معناه ضغطات ضعيفة."
      },
      {
        "q": "الـ 4 H والـ 4 T؟",
        "a": "H: نقص أكسجين، نقص حجم، فرط أو نقص بوتاسيوم مع حماض، انخفاض حرارة. T: استرواح ضاغط، دك قلب، سموم، تجلط تاجي أو رئوي."
      },
      {
        "q": "رعاية ما بعد عودة الدورة؟",
        "a": "MAP 65 أو أكتر، SpO2 90-98%، PaCO2 35-45، سكر 70-180، ضبط حرارة 32-37.5 لـ 36 ساعة ومنع الحمى، قسطرة عاجلة لو STEMI، والتنبؤ بعد 72 ساعة."
      },
      {
        "q": "قراءة أي شريط في خمس أسئلة؟",
        "a": "المعدل، منتظم ولا لأ، QRS ضيق أو عريض، موجات P وعلاقتها بالـ QRS، والفترات PR وQTc."
      },
      {
        "q": "سلم SVT المستقر؟",
        "a": "مناورات مبهمية (فالسالفا المعدلة)، أدينوزين 6 ثم 12، فيراباميل أو ديلتيازيم أو حاصر بيتا، ثم صدمة متزامنة، والقسطرة على المدى الطويل."
      },
      {
        "q": "نقاط خطر الأدينوزين؟",
        "a": "ننزل لـ 3 مجم مع الخط المركزي أو زرع القلب أو الدايبيريدامول، ونحترس في الربو، وممنوع في الرجفان المسبق الاستثارة مع باقي حاصرات العقدة."
      },
      {
        "q": "AF-CARE؟",
        "a": "Comorbidity، Avoid stroke، Reduce symptoms، Evaluation. والهدف معدل أقل من 110، والصدمة 200 جول أو أكتر لو غير مستقر."
      },
      {
        "q": "CHA2DS2-VA؟",
        "a": "فشل قلب 1، ضغط 1، سن 75 أو أكتر 2، سكر 1، جلطة أو TIA 2، مرض وعائي 1، سن 65-74 1. مضاد التجلط لو 2 أو أكتر."
      },
      {
        "q": "علاج التورساد دي بوانت؟",
        "a": "ماغنيسيوم 2 جم وريديا حتى لو طبيعي، وقف أدوية QT، بوتاسيوم 4.5-5، زيادة المعدل 90-110، وإزالة الرجفان لو مفيش نبض."
      },
      {
        "q": "الجلطة الرئوية: قاعدة السوائل والتهدئة؟",
        "a": "سوائل صغيرة 500 مل أو أقل بس لو الحجم الأولي منخفض، والتهدئة العميقة والتنفس الصناعي ضرر إلا لو فيه داعي واضح، ولازم دعم جاهز عند التحريض."
      }
    ],
    "audio": {
      "src": "audio/hyr-ch4.mp3",
      "dur": "16:42",
      "title": "4. Cardiology & arrhythmias",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch5",
    "n": 5,
    "en": "Intubation (RSI) & the difficult airway",
    "ar": "التنبيب والمجرى الهوائي الصعب",
    "html": "<p>التنبيب في العناية عالي الخطورة: نقص أكسجين وهبوط ضغط وتوقف قلبي. والقاعدة: عالج وأنعش قبل ما تنبب، <span class=\"tm\">resuscitate before you intubate</span>، والقاتلات الثلاثة هي هبوط الضغط ونقص الأكسجين والحماض.</p>\n<h4 class=\"sh\">قائمة ما قبل التحريض</h4>\n<ul><li>أدوار الفريق، وخطة من A لـ D تتقال بصوت عالي، وفحص الأدوات: الشفط، والبوجي، ومنظار الفيديو <span class=\"tm\">VL</span>، والمجرى فوق اللساني <span class=\"tm\">SGA</span>، وطقم فتح الرقبة الأمامي.</li><li>أكسجة مسبقة 3 لـ 5 دقائق ورفع الرأس 20 لـ 30 درجة: تنفس غير باضع مفضل لو فيه نقص أكسجين حسب تجربة <span class=\"tm\">PREOXI</span>، أو أكسجين أنفي عالي التدفق <span class=\"tm\">HFNO</span>، وأكسجين أنفي مستمر خلال انقطاع النفس.</li><li>تهوية بالقناع والكيس بين التحريض وتنظير الحنجرة بتقلل نقص الأكسجين حسب تجربة <span class=\"tm\">PREVENT</span>.</li><li>اضبط الضغط: سوائل لو فيه استجابة، ودواء ضغط شغال أو جاهز، زي جرعة فنيل إيفرين 100 ميكروجرام أو أدرينالين 10 لـ 20 ميكروجرام. والجرعة السوائل الروتينية لوحدها مش بتمنع الهبوط حسب تجربة <span class=\"tm\">PREPARE II</span>.</li><li>كابنوجرافيا الموجة دايما: مفيش موجة يعني مكان غلط، إلا في التوقف القلبي.</li><li>التقييم: مقياس <span class=\"tm\">MACOCHA</span> للتنبيب الصعب في العناية، وقاعدة <span class=\"tm\">LEMON</span>.</li></ul>\n<h4 class=\"sh\">أدوية التحريض السريع</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>الجرعة</th><th>ملاحظات</th></tr></thead><tbody><tr><td><span class=\"tm\">Ketamine</span></td><td>1 لـ 2 مجم/كجم، و0.5 لـ 1 في الصدمة</td><td>بيحافظ على الضغط أكتر، وموسع للشعب، ومقبول في ارتفاع ضغط المخ، ومش ممنوع زي زمان. وتجربة <span class=\"tm\">RSI 2025</span> ملقيتش فرق في البقاء مقابل الإيتوميديت</td></tr><tr><td><span class=\"tm\">Etomidate</span></td><td>0.2 لـ 0.3 مجم/كجم</td><td>مستقر ديناميكيا، وبيثبط الكظر بجرعة واحدة، والموضوع محل جدل</td></tr><tr><td><span class=\"tm\">Propofol</span></td><td>1 لـ 2.5 مجم/كجم، و0.5 أو أقل لو غير مستقر</td><td>هبوط ضغط، فممنوع الجرعة الكاملة في الصدمة</td></tr><tr><td><span class=\"tm\">Midazolam</span></td><td>0.05 لـ 0.1 مجم/كجم</td><td>بداية بطيئة وهبوط ضغط، ومش مثالي للتحريض السريع</td></tr><tr><td><span class=\"tm\">Fentanyl</span></td><td>1 لـ 3 ميكروجرام/كجم</td><td>بيقلل استجابة الضغط، ومفيد في ارتفاع ضغط المخ وتسليخ الأورطي، ويتشال في الصدمة</td></tr><tr><td><span class=\"tm\">Rocuronium</span></td><td>1.2 مجم/كجم في العناية</td><td>البداية حوالي 60 ثانية، وعكسه سوجاماديكس 16 مجم/كجم للعكس الفوري، و2 لـ 4 مجم/كجم للعكس المعتاد</td></tr><tr><td><span class=\"tm\">Suxamethonium</span></td><td>1 لـ 1.5 مجم/كجم</td><td>الأسرع والأقصر. يتجنب في فرط البوتاسيوم، والحرق أو السحق أكتر من 24 لـ 48 ساعة، وعدم الحركة المطول، وأمراض العضلات والأعصاب، وتاريخ فرط الحرارة الخبيث</td></tr></tbody></table></div>\n<h4 class=\"sh\">توقع المجرى الهوائي الصعب</h4>\n<ul><li><b>مقياس مالامباتي</b> من 1 لـ 4، والفم مفتوح واللسان بره وانت قاعد، والدرجة 3 و4 بتتوقع الصعوبة.</li><li><b>درجات كورماك وليهان</b> في تنظير الحنجرة: الأولى المزمار كامل، والثانية أ جزء من المزمار، والثانية ب الحلقومتان بس، والثالثة لسان المزمار بس، والرابعة مفيش لسان مزمار، والثالثة والرابعة صعبة.</li><li><b>قاعدة <span class=\"tm\">LEMON</span></b>: نظرة خارجية، وتقييم 3-3-2 يعني فتح الفم 3 أصابع واللامي-الذقن 3 وقاع الفم 2، ومالامباتي، والانسداد أو السمنة، وحركة الرقبة.</li><li><b>مقياس <span class=\"tm\">MACOCHA</span></b> للعناية، و3 أو أكتر يعني صعب: مالامباتي 3 لـ 4 بخمس نقاط، وانقطاع النفس النومي بنقطتين، ومحدودية الفقرة العنقية بنقطة، وفتح الفم أقل من 3 سنتيمتر بنقطة، والغيبوبة بنقطة، ونقص أكسجين شديد أقل من 80% بنقطة، وكون اللي بينبب مش تخدير بنقطة.</li><li><b>المجرى الصعب فسيولوجيا</b>: نقص أكسجين، وهبوط ضغط، وحماض أيضي شديد مع الحفاظ على تهوية دقيقة عالية بعد التنبيب، وفشل البطين الأيمن. وكل دي معناها أنعش قبل ما تنبب.</li></ul>\n<h4 class=\"sh\">خطة DAS 2025 للمجرى الصعب غير المتوقع</h4>\n<ul><li><b>الخطة A</b>: تنبيب القصبة، ومنظار الفيديو خط أول لو متاح، والبوجي أو الدليل، والمناورة الخارجية على الحنجرة، وتحديد عدد المحاولات، والقاعدة الكلاسيكية 3 محاولات زائد واحدة من الأكثر خبرة، مع الأكسجة المستمرة.</li><li><b>الخطة B</b>: المجرى فوق اللساني من الجيل التاني زي الآي جل، وأكسج، وبعدها قرار: تصحي أو تنبب من خلاله بالمنظار الليفي أو تكمّل.</li><li><b>الخطة C</b>: تهوية بالقناع بيدين مع الأدوات المساعدة وشلل كامل.</li><li><b>الخطة D</b>: فشل الخطة C يعني مش قادر تنبب ومش قادر تأكسج، ففتح الرقبة الأمامي الطارئ بدون تأخير: مشرط ثم بوجي ثم أنبوبة عبر الغشاء الحلقي الدرقي، ونصل رقم 10 وبوجي وأنبوبة 6.0 بالكاف، مع شلل كامل.</li></ul>\n<h4 class=\"sh\">بعد التنبيب</h4>\n<ul><li>التأكيد: كابنوجرافيا وارتفاع الصدر في الناحيتين وأشعة صدر، ورأس الأنبوبة من 3 لـ 5 سنتيمتر فوق تشعب القصبة، وحوالي 21 سنتيمتر عند الأسنان للنساء و23 للرجال.</li><li>هبوط الضغط بعد التنبيب: الضغط الإيجابي بيقلل الرجوع الوريدي، مع الأدوية وفقدان الدافع السمبثاوي، فسوائل ودواء ضغط وفحص الضغط الانتهائي التلقائي والاسترواح الصدري.</li><li>ابدأ التهدئة والتسكين مبكرا، لأن المريض المشلول من غير تهدئة معناه وعي بالأحداث.</li><li>الدليل: منظار الفيديو حسّن نجاح المحاولة الأولى مقابل المنظار المباشر في العناية والطوارئ حسب تجربة <span class=\"tm\">DEVICE 2023</span>.</li></ul>",
    "questions": [
      {
        "q": "إيه القاعدة قبل تنبيب مريض العناية؟",
        "opts": [
          "A. أنعش قبل ما تنبب، والقاتلات الثلاثة هبوط الضغط ونقص الأكسجين والحماض.",
          "B. نبب بسرعة وبعدها أنعش.",
          "C. ابدأ بالتنبيب في كل الحالات فورا.",
          "D. استنى 30 دقيقة."
        ],
        "ans": "A",
        "why": "الفصل بيفتح بقاعدة resuscitate before you intubate، والقاتلات الثلاثة hypotension وoxygenation وpH.",
        "others": [
          "B — الترتيب مقلوب.",
          "C — مش دايما.",
          "D — مش مذكور."
        ]
      },
      {
        "q": "إيه جرعة الروركيورونيوم في التنبيب السريع بالعناية؟",
        "opts": [
          "A. 1.2 مجم/كجم، والبداية حوالي 60 ثانية.",
          "B. 0.1 مجم/كجم.",
          "C. 0.6 مجم/كجم.",
          "D. 3 مجم/كجم."
        ],
        "ans": "A",
        "why": "الجدول بيقول rocuronium 1.2 mg/kg في العناية، والبداية حوالي 60 ثانية، وعكسه sugammadex 16 mg/kg للعكس الفوري.",
        "others": [
          "B — أقل من اللازم.",
          "C — أقل من جرعة التنبيب السريع.",
          "D — أعلى من المذكور."
        ]
      },
      {
        "q": "إمتى نتجنب السوكسينيل كولين؟",
        "opts": [
          "A. فرط البوتاسيوم، والحرق أو السحق أكتر من 24-48 ساعة، وعدم الحركة المطول، وأمراض العضلات والأعصاب، وتاريخ فرط الحرارة الخبيث.",
          "B. في كل المرضى.",
          "C. في ارتفاع ضغط المخ.",
          "D. في الصدمة بس."
        ],
        "ans": "A",
        "why": "الجدول بيعدد دي كلها كحالات يتجنب فيها suxamethonium.",
        "others": [
          "B — مش ممنوع لكل المرضى.",
          "C — مش من قائمة التجنب.",
          "D — الكيتامين هو اللي بيتظبط في الصدمة."
        ]
      },
      {
        "q": "إيه مكونات مقياس MACOCHA؟",
        "opts": [
          "A. مالامباتي 3-4 بخمس نقاط، وانقطاع النفس النومي بنقطتين، ومحدودية الفقرة العنقية، وفتح الفم أقل من 3 سم، والغيبوبة، ونقص أكسجين أقل من 80%، ومش تخدير، كل واحدة بنقطة.",
          "B. الوزن والطول والعمر.",
          "C. الضغط والنبض والحرارة.",
          "D. عدد محاولات التنبيب."
        ],
        "ans": "A",
        "why": "الفصل بيعدد مكونات MACOCHA ونقاطها، و3 أو أكتر يعني صعب.",
        "others": [
          "B — مش المكونات.",
          "C — مش المكونات.",
          "D — مش المقياس."
        ]
      },
      {
        "q": "إيه خطة DAS لو فشلت الخطة C؟",
        "opts": [
          "A. فتح الرقبة الأمامي الطارئ بدون تأخير: مشرط ثم بوجي ثم أنبوبة 6.0 عبر الغشاء الحلقي الدرقي مع شلل كامل.",
          "B. محاولة تنبيب رابعة.",
          "C. استنى 10 دقائق.",
          "D. قناع أكسجين."
        ],
        "ans": "A",
        "why": "الفصل بيقول فشل C يعني CICO، والخطة D هي eFONA بدون تأخير: scalpel–bougie–tube، نصل 10 وبوجي وأنبوبة 6.0 بالكاف.",
        "others": [
          "B — ممنوع التكرار العشوائي.",
          "C — ممنوع التأخير.",
          "D — مش كافي في CICO."
        ]
      },
      {
        "q": "إزاي تتأكد من مكان الأنبوبة؟",
        "opts": [
          "A. كابنوجرافيا وارتفاع الصدر في الناحيتين وأشعة صدر، والرأس 3-5 سم فوق تشعب القصبة.",
          "B. بالسمع بس.",
          "C. بالضغط على الصدر.",
          "D. بالأشعة بعد 24 ساعة."
        ],
        "ans": "A",
        "why": "الفقرة بتقول التأكيد كابنوجرافيا وارتفاع صدر ثنائي وأشعة صدر، ورأس الأنبوبة 3-5 سم فوق الكارينا، وحوالي 21 سم عند الأسنان للنساء و23 للرجال.",
        "others": [
          "B — ناقص.",
          "C — مش طريقة تأكيد.",
          "D — متأخر."
        ]
      },
      {
        "q": "إيه سبب هبوط الضغط بعد التنبيب؟",
        "opts": [
          "A. الضغط الإيجابي بيقلل الرجوع الوريدي، مع الأدوية وفقدان الدافع السمبثاوي.",
          "B. زيادة المقاومة الطرفية.",
          "C. ارتفاع النتاج القلبي.",
          "D. نقص الأكسجين بس."
        ],
        "ans": "A",
        "why": "الفصل بيشرح إن positive pressure بيقلل venous return مع الأدوية وفقدان sympathetic drive، والحل سوائل ودواء ضغط وفحص auto-PEEP والاسترواح.",
        "others": [
          "B — العكس.",
          "C — الهبوط مش من زيادة النتاج.",
          "D — سبب واحد مش كل الصورة."
        ]
      },
      {
        "q": "إيه أفضلية منظار الفيديو؟",
        "opts": [
          "A. حسّن نجاح المحاولة الأولى مقابل المنظار المباشر في العناية والطوارئ حسب تجربة DEVICE 2023.",
          "B. مفيش فرق.",
          "C. أسوأ من المباشر.",
          "D. للاستخدام في التخدير بس."
        ],
        "ans": "A",
        "why": "الفقرة بتستشهد بتجربة DEVICE 2023 على تحسن النجاح من المحاولة الأولى في ICU وED.",
        "others": [
          "B — فيه فرق.",
          "C — العكس.",
          "D — بيستخدم في العناية والطوارئ."
        ]
      }
    ],
    "cards": [
      {
        "q": "قاعدة التنبيب في العناية؟",
        "a": "أنعش قبل ما تنبب، والقاتلات الثلاثة: هبوط الضغط، نقص الأكسجين، الحماض."
      },
      {
        "q": "أدوية التحريض وجرعاتها؟",
        "a": "كيتامين 1-2 مجم/كجم (0.5-1 في الصدمة)، إيتوميديت 0.2-0.3، بروبوفول 1-2.5 (0.5 أو أقل لو غير مستقر)، ميدازولام 0.05-0.1، فنتانيل 1-3 ميكروجرام/كجم، روركيورونيوم 1.2، سوكسينيل كولين 1-1.5."
      },
      {
        "q": "إمتى نتجنب السوكسينيل كولين؟",
        "a": "فرط البوتاسيوم، حرق أو سحق أكتر من 24-48 ساعة، عدم حركة مطول، أمراض عضلية وعصبية، وتاريخ فرط حرارة خبيث."
      },
      {
        "q": "درجات كورماك وليهان؟",
        "a": "I المزمار كامل، IIa جزء منه، IIb الحلقومتان بس، III لسان المزمار بس، IV مفيش لسان مزمار، والثالثة والرابعة صعبة."
      },
      {
        "q": "LEMON؟",
        "a": "Look externally، Evaluate 3-3-2، Mallampati، Obstruction/Obesity، Neck mobility."
      },
      {
        "q": "MACOCHA؟",
        "a": "مالامباتي 3-4 (5)، OSA (2)، فقرة عنقية محدودة (1)، فتح فم أقل من 3 سم (1)، غيبوبة (1)، SpO2 أقل من 80% (1)، مش تخدير (1). و3 أو أكتر صعب."
      },
      {
        "q": "خطة DAS من A لـ D؟",
        "a": "A تنبيب بالمنظار المرئي والبوجي، B مجرى فوق لساني من الجيل التاني، C تهوية بالقناع بيدين، D فتح رقبة أمامي طارئ."
      },
      {
        "q": "تفاصيل الخطة D؟",
        "a": "مشرط رقم 10 ثم بوجي ثم أنبوبة 6.0 بالكاف عبر الغشاء الحلقي الدرقي، مع شلل كامل وبدون تأخير."
      },
      {
        "q": "تأكيد مكان الأنبوبة؟",
        "a": "كابنوجرافيا، وارتفاع صدر ثنائي، وأشعة صدر، والرأس 3-5 سم فوق الكارينا، وحوالي 21 سم عند الأسنان للنساء و23 للرجال."
      },
      {
        "q": "هبوط الضغط بعد التنبيب؟",
        "a": "ضغط إيجابي يقلل الرجوع الوريدي، مع الأدوية وفقدان الدافع السمبثاوي، والحل سوائل ودواء ضغط وفحص auto-PEEP والاسترواح."
      }
    ],
    "audio": {
      "src": "audio/hyr-ch5.mp3",
      "dur": "5:40",
      "title": "5. Intubation (RSI) & the difficult airway",
      "desc": "الفصل كامل بالصوت"
    }
  },
  {
    "id": "ch6",
    "n": 6,
    "en": "Ventilator modes, settings, alarms, ARDS, weaning",
    "ar": "مودات التنفس الصناعي وضبطها والـ ARDS والفصل",
    "html": "<h4 class=\"sh\">6.1 الأكسجين والترطيب عالي التدفق والتنفس غير الباضع</h4>\n<div class=\"tw\"><table><thead><tr><th>الجهاز</th><th>التدفق</th><th>التشبع أو الملاحظات</th></tr></thead><tbody><tr><td><b>كانيولا أنفية</b></td><td>1 لـ 6 لتر/دقيقة</td><td>حوالي 24 لـ 44%، وزيادة 4% لكل لتر، ومتغير</td></tr><tr><td><b>قناع بسيط</b></td><td>5 لـ 10 لتر/دقيقة</td><td>35 لـ 55%، وخليه 5 لتر أو أكتر لتجنب استنشاق ثاني أكسيد الكربون</td></tr><tr><td><b>قناع فينتوري</b></td><td>حسب اللون</td><td>تشبع ثابت، وأفضل خيار في <span class=\"tm\">COPD</span> بهدف 88 لـ 92%. والألوان: أزرق 24% عند 2 لـ 4 لتر، وأبيض 28% عند 4 لـ 6، وأصفر 35% عند 8 لـ 10، وأحمر 40% عند 10 لـ 12، وأخضر 60% عند 12 لـ 15</td></tr><tr><td><b>قناع غير معيد للتنفس</b></td><td>10 لـ 15 لتر/دقيقة والكيس ممتلئ</td><td>حوالي 60 لـ 90%، وجسر قصير المدى</td></tr><tr><td><b>أكسجين أنفي عالي التدفق</b> <span class=\"tm\">HFNO</span></td><td>30 لـ 60 لتر/دقيقة</td><td>تشبع من 21 لـ 100% بدقة، وضغط إيجابي صغير حوالي 1 سم ماء لكل 10 لتر، وبيغسل الفضاء الميت، ومريح. ومؤشر <span class=\"tm\">ROX</span> أقل من 3.85 عند 12 ساعة معناه فشل محتمل</td></tr><tr><td><b>تنفس غير باضع</b> <span class=\"tm\">NIV</span></td><td>ضغط شهيق 10 لـ 20 وزفير 5 لـ 10 سم ماء</td><td>في <span class=\"tm\">COPD</span> بدرجة حموضة أقل من 7.35 وثاني أكسيد كربون أكتر من 45، وفي الوذمة الرئوية القلبية، ونقص المناعة، وبعد الفصل في عالي الخطورة. وأعد غازات الدم بعد ساعة أو ساعتين، ومقياس <span class=\"tm\">HACOR</span> أكتر من 5 عند ساعة معناه فشل محتمل. وممنوع في التوقف القلبي، وعدم القدرة على حماية المجرى، والقيء، والاسترواح غير المعالج، وإصابة الوجه، وعدم التعاون</td></tr></tbody></table></div>\n<h4 class=\"sh\">6.2 تلات كلمات بتفسر كل المودات</h4>\n<ul><li><b>التحكم</b> <span class=\"tm\">Control</span>: إيه اللي الجهاز بيثبته، الحجم <span class=\"tm\">VC</span> ولا الضغط <span class=\"tm\">PC</span>، والتاني بيتغير مع الرئة.</li><li><b>التحريض</b> <span class=\"tm\">Trigger</span>: إيه اللي بيبدأ النفس، الوقت يعني الجهاز، ولا مجهود المريض عن طريق التدفق أو الضغط.</li><li><b>الإنهاء</b> <span class=\"tm\">Cycle</span>: إيه اللي بينهي الشهيق، الحجم المسلم، ولا الوقت المحدد، ولا التدفق لما ينزل لنسبة من القمة زي <span class=\"tm\">PSV</span> وعادة 25%.</li></ul>\n<h4 class=\"sh\">6.3 المودات الشائعة</h4>\n<div class=\"tw\"><table><thead><tr><th>المود</th><th>إزاي بيشتغل</th><th>الاستخدام والحذر</th></tr></thead><tbody><tr><td><span class=\"tm\">VC-AC</span></td><td>بتحدد الحجم والمعدل والتدفق والضغط الإيجابي والأكسجين، وكل نفس بياخد الحجم كامل</td><td>بيضمن الحجم والتهوية الدقيقة، فمفيد في الـ <span class=\"tm\">ARDS</span>. وخلي بالك من ضغط الذروة وضغط الهضبة، والمريض اللي بيتحرض بسرعة بيعمل تراكم ضغط وقلوية</td></tr><tr><td><span class=\"tm\">PC-AC</span></td><td>بتحدد ضغط الشهيق فوق الضغط الإيجابي ووقت الشهيق والمعدل، والحجم بيتغير مع المطاوعة والمقاومة</td><td>بيحدد الضغط، وتدفق متباطئ، ومريح. وخلي بالك من الحجم والتهوية الدقيقة لأنها بتنزل لو المطاوعة قلت أو الأنبوبة انسدت</td></tr><tr><td><span class=\"tm\">PRVC / VC+</span></td><td>نفس بالضغط، والجهاز بيعدل الضغط نفس بنفس للوصول للحجم المستهدف</td><td>أحسن ما في الاثنين، ولو المريض شد بشدة الجهاز بيقلل الدعم</td></tr><tr><td><span class=\"tm\">SIMV</span></td><td>أنفاس إلزامية محددة، وأي نفس زيادة تلقائي مع دعم ضغط</td><td>مود فصل قديم، وأبطأ من الـ <span class=\"tm\">PSV</span> أو التي بيس، ومتجنب حاليا</td></tr><tr><td><span class=\"tm\">PSV</span></td><td>المريض بيبدأ كل نفس والجهاز بيضيف ضغط محدد، والإنهاء بالتدفق، ومن غير معدل احتياطي</td><td>للفصل والراحة، ومحتاج دافع تنفس سليم، وعادة 5 لـ 15 سم ماء</td></tr><tr><td><span class=\"tm\">CPAP</span></td><td>ضغط إيجابي بس، والمريض بيعمل كل الشغل</td><td>اختبار التنفس التلقائي، والتنفس غير الباضع في الوذمة الرئوية وانقطاع النفس النومي</td></tr><tr><td><span class=\"tm\">APRV</span></td><td>ضغط عالي طويل وتحريرات قصيرة مع تنفس تلقائي مسموح</td><td>إنقاذ للأكسجة، وخطر حجم مدي عالي ورضح حجمي، وبيعتمد على الخبرة</td></tr><tr><td><span class=\"tm\">NAVA / PAV+</span></td><td>دعم متناسب مع نشاط الحجاب الحاجز أو مجهود المريض</td><td>تزامن أفضل، ومودات تخصصية</td></tr></tbody></table></div>\n<h4 class=\"sh\">6.4 إعدادات البداية، واقية للرئة للجميع</h4>\n<ul><li>حجم مدي 6 مل/كجم من الوزن المتوقع، والمدى من 4 لـ 8. والوزن المتوقع للرجل = 50 + 0.91 × (الطول بالسنتيمتر − 152.4)، وللست = 45.5 + 0.91 × (الطول − 152.4).</li><li>معدل من 14 لـ 20، ولحد 35 في الـ <span class=\"tm\">ARDS</span>، للحفاظ على درجة حموضة 7.25 لـ 7.30، وفرط ثاني أكسيد الكربون المسموح مقبول إلا في ارتفاع ضغط المخ.</li><li>ضغط إيجابي 5 لـ 8 للبداية، وأعلى في الـ <span class=\"tm\">ARDS</span> حسب جدول الضغط والأكسجين.</li><li>الأكسجين لتشبع 92 لـ 96%، وفي الـ <span class=\"tm\">ARDS</span> من 88 لـ 95% وضغط جزئي 55 لـ 80.</li><li>ضغط الهضبة 30 أو أقل، وضغط الدفع، يعني الهضبة ناقص الضغط الإيجابي، 15 أو أقل.</li><li>نسبة الشهيق للزفير 1:2، ومن 1:3 لـ 1:4 في الربو والـ <span class=\"tm\">COPD</span>.</li></ul>\n<p><b>فيزياء الضغط</b>: المطاوعة الساكنة = الحجم المدى ÷ (ضغط الهضبة − الضغط الإيجابي)، وطبيعتها 50 لـ 100 مل/سم ماء، وفي الـ <span class=\"tm\">ARDS</span> غالبا أقل من 40. وضغط الذروة ناقص الهضبة هو جزء المقاومة، وطبيعته أقل من 5 لـ 10. وضغط ذروة عالي مع هضبة طبيعية معناه مشكلة في المجرى أو الأنبوبة: إفرازات أو انثناء أو عض الأنبوبة أو تشنج شعبي. وضغط ذروة عالي وهضبة عالية معناه مشكلة في الرئة أو الصدر: استرواح أو <span class=\"tm\">ARDS</span> أو وذمة أو انخماص أو تنبيب القصبة الرئيسية أو انتفاخ بطن أو تراكم ضغط. والتراكم الانتهائي بيتقاس بحبس الزفير، ولو التدفق مش راجع لصفر فنقلل المعدل والحجم ونزود وقت الزفير ونستخدم موسع شعب.</p>\n<h4 class=\"sh\">6.5 الهبوط المفاجئ والضغط العالي: DOPES</h4>\n<p>إزاحة الأنبوبة أو دخولها القصبة الرئيسية، أو انسداد بإفرازات أو انثناء أو عض، أو استرواح صدري، أو عطل في الجهاز، أو تراكم أنفاس وضغط انتهائي. وأول حركة: افصل الجهاز وهوّي بالكيس بأكسجين 100%، ومرر أنبوبة شفط، وافحص موجة ثاني أكسيد الكربون، واستخدم السونار لحركة الرئة.</p>\n<h4 class=\"sh\">6.6 عدم التزامن وعلاجه</h4>\n<div class=\"tw\"><table><thead><tr><th>النوع</th><th>الإصلاح</th></tr></thead><tbody><tr><td><b>تحريض غير فعال</b></td><td>غالبا تراكم ضغط أو دعم زيادة: قلل الدعم والحجم، وزود حساسية التحريض، وأضف ضغط إيجابي خارجي حوالي 80% من التراكم في الـ <span class=\"tm\">COPD</span>، وخفف التهدئة</td></tr><tr><td><b>تحريض مزدوج</b></td><td>زمن المريض العصبي أطول من وقت الشهيق: زود وقت الشهيق أو الحجم لو آمن، وحول للـ <span class=\"tm\">PSV</span> أو الضغط، وعالج الألم والحماض، وتهدئة أعمق مع شل عضلي في الـ <span class=\"tm\">ARDS</span> الشديد</td></tr><tr><td><b>جوع التدفق</b></td><td>زود تدفق الشهيق لـ 60 لـ 80 لتر/دقيقة، أو حول لمود بالضغط</td></tr><tr><td><b>إنهاء مبكر أو متأخر</b></td><td>عدل معيار الإنهاء: في <span class=\"tm\">COPD</span> نسبة أعلى 40 لـ 50% لينهي الشهيق أبكر، وفي الأمراض المقيدة نسبة أقل</td></tr><tr><td><b>تحريض تلقائي</b></td><td>تسريب أو ماء في الأنابيب أو نبضات القلب: صلح التسريب وقلل الحساسية</td></tr></tbody></table></div>\n<h4 class=\"sh\">6.7 الـ ARDS</h4>\n<p>تعريف برلين: خلال أسبوع، وتظليل ثنائي الجانب، ومش مفسر بالكامل بفشل القلب أو الحمل الزائد، مع ضغط إيجابي 5 أو أكتر، ونسبة الضغط الجزئي للأكسجين للأكسجين المستنشق من 200 لـ 300 بسيط، ومن 100 لـ 200 متوسط، و100 أو أقل شديد. والتعريف العالمي الجديد 2024 بيسمح كمان بالأكسجين الأنفي عالي التدفق 30 لتر/دقيقة أو أكتر، ونسبة التشبع للأكسجين المستنشق 315 أو أقل لما التشبع 97% أو أقل، والسونار للتصوير في الأماكن محدودة الموارد.</p>\n<div class=\"tw\"><table><thead><tr><th>التدخل</th><th>موقف الإرشادات (ESICM 2023 و ATS 2024)</th></tr></thead><tbody><tr><td><b>حجم مدي 6 مل/كجم وهضبة 30 أو أقل</b></td><td>موصى به بقوة</td></tr><tr><td><b>وضعية الانبطاح</b></td><td>في الـ <span class=\"tm\">ARDS</span> المتوسط لالشديد بنسبة أقل من 150: 12 لـ 16 ساعة يوميا ويبدأ مبكرا حسب تجربة <span class=\"tm\">PROSEVA</span> 16 ساعة، وتوصية قوية</td></tr><tr><td><b>ضغط إيجابي أعلى</b></td><td>مقترح في المتوسط لالشديد حسب ATS 2024 ويُخصص لكل مريض، ومن غير توصية مع أو ضد حسب ESICM</td></tr><tr><td><b>مناورات التجنيد</b></td><td>ضد التجنيد المطول بالضغط العالي، لأن تجربة <span class=\"tm\">ART</span> أظهرت ضرر</td></tr><tr><td><b>الشل العصبي العضلي</b></td><td>ESICM 2023: مش روتيني مستمر. وATS 2024: يقترحه في الـ <span class=\"tm\">ARDS</span> الشديد المبكر، ويستخدم لو فيه عدم تزامن شديد أو انبطاح مع نسبة أقل من 150</td></tr><tr><td><b>الكورتيزون</b></td><td>ATS 2024 بيقترح الكورتيزون في الـ <span class=\"tm\">ARDS</span> بشكل مشروط، زي ديكساميثازون 20 مجم 5 أيام ثم 10 مجم 5 أيام حسب تجربة <span class=\"tm\">DEXA-ARDS</span>، وفي <span class=\"tm\">ARDS</span> كوفيد 19 ديكساميثازون 6 مجم 10 أيام</td></tr><tr><td><b>إي سي إم أو الوريدي</b></td><td>في الـ <span class=\"tm\">ARDS</span> الشديد المقاوم، بمعايير <span class=\"tm\">EOLIA</span> زي نسبة أقل من 50 لـ 3 ساعات أو أقل من 80 لـ 6 ساعات أو حموضة أقل من 7.25 مع ثاني أكسيد كربون 60 أو أكتر 6 ساعات، وفي مركز خبير</td></tr><tr><td><b>التردد العالي</b></td><td>مش موصى به حسب تجربتي <span class=\"tm\">OSCAR</span> و <span class=\"tm\">OSCILLATE</span></td></tr><tr><td><b>السوائل</b></td><td>استراتيجية محافظة بعد حل الصدمة حسب تجربة <span class=\"tm\">FACTT</span></td></tr></tbody></table></div>\n<p>وفي فشل التنفس الناقص الأكسجين من غير <span class=\"tm\">ARDS</span>: الأكسجين الأنفي عالي التدفق من 40 لـ 60 لتر/دقيقة مقترح على الأكسجين التقليدي حسب ESICM 2023 وERS 2022، والتنفس غير الباضع خط أول في تفاقم <span class=\"tm\">COPD</span> بدرجة حموضة أقل من 7.35 وثاني أكسيد كربون أكتر من 45، وفي الوذمة الرئوية القلبية. وراقب الفشل بمقياس <span class=\"tm\">HACOR</span> ومؤشر <span class=\"tm\">ROX</span>، ومتأخرش التنبيب.</p>\n<h4 class=\"sh\">6.8 تهوية الربو والـ COPD</h4>\n<ul><li><b>الربو الشديد حسب GINA 2025</b>: قبل التنبيب، أكسجين 93 لـ 95%، وسالبوتامول بالبخار أو مستمر، وإبراتروبيوم، وكورتيزون جهازي زي بريدنيزولون 40 لـ 50 مجم أو هيدروكورتيزون 100 مجم كل 6 ساعات، وكبريتات الماغنيسيوم 2 جم وريديا على 20 دقيقة، وأدرينالين أو كيتامين وريدي بالتفكير، والأكسجين عالي التدفق أو التنفس غير الباضع بس في أيد خبيرة. والصدر الصامت والإجهاد وارتفاع ثاني أكسيد الكربون والتشوش معناها تنبيب، بتحريض بالكيتامين وأنبوبة كبيرة 8 أو أكتر.</li><li><b>إعدادات الانسداد</b>: معدل منخفض 10 لـ 12، وحجم مدي 6 لـ 8 مل/كجم، ووقت شهيق قصير، وتدفق عالي، ونسبة شهيق لزفير 1:3 أو 1:4 لوقت زفير طويل. واقبل فرط ثاني أكسيد الكربون بدرجة حموضة أكتر من 7.15 لـ 7.2، وحافظ على هضبة أقل من 30، وقيس التراكم بحبس الزفير. وهبوط الضغط المفاجئ بعد التنبيب معناه انتفاخ ديناميكي أو استرواح: افصل الدائرة 10 لـ 30 ثانية واضغط على الصدر، وبعدها قلل المعدل.</li><li><b>الـ <span class=\"tm\">COPD</span> حسب GOLD 2026</b>: تنفس غير باضع أولا لو درجة الحموضة أقل من 7.35 وثاني أكسيد كربون أكتر من 45، والأكسجين بهدف 88 لـ 92%، وبريدنيزولون 40 مجم 5 أيام، ومضادات حيوية لو البلغم صديدي أو المريض على التنفس الصناعي، وGOLD 2026 بيضيف شكلا عن دواعي الأكسجين عالي التدفق الأنفي.</li></ul>\n<h4 class=\"sh\">6.9 الفصل من التنفس الصناعي ونزع الأنبوبة</h4>\n<ul><li><b>جاهز لاختبار التنفس التلقائي</b>: السبب بيتحسن، والأكسجين 0.4 لـ 0.5 أو أقل، والضغط الإيجابي 5 لـ 8 أو أقل، ونسبة الضغط الجزئي للأكسجين للأكسجين المستنشق أكتر من 150 لـ 200، ومستقر ديناميكيا بدواء ضغط قليل أو من غيره، وصاحي بمقياس <span class=\"tm\">RASS</span> من سالب 1 لصفر، وقادر على الكحة، ومن غير حمى عالية. واعمل اختبار يقظة واختبار تنفس تلقائي مع بعض يوميا.</li><li><b>الاختبار والنزع</b>: من 30 لـ 120 دقيقة على دعم ضغط 5 لـ 8 مع ضغط إيجابي 5 أو أقل، وده المفضل حسب ERS/ATS، أو التي بيس. والفشل: معدل تنفس أكتر من 35، أو تشبع أقل من 90%، أو نبض أكتر من 140 أو زيادة 20%، أو ضغط انقباضي أكتر من 180 أو أقل من 90، أو هياج أو تعرق أو استخدام عضلات مساعدة. ومؤشر التنفس السريع الضحل، يعني المعدل ÷ الحجم المدى باللتر، أقل من 105 بيتوقع النجاح.</li><li><b>خطر الصفير بعد النزع</b>: تنبيب طويل، أو ست، أو أنبوبة كبيرة، أو إصابة. اعمل اختبار تسريب الكاف، ولو فشل فكورتيزون 4 ساعات أو أكتر قبل النزع زي ميثيل بريدنيزولون 20 لـ 40 مجم.</li><li><b>بعد النزع</b>: عالي الخطورة، تنفس غير باضع وقائي أو بالتبادل مع الأكسجين عالي التدفق. وقليل الخطورة، أكسجين عالي التدفق أو تقليدي. والتنفس غير الباضع الإنقاذي في الفشل المتأخر بعد النزع ممكن يأخر إعادة التنبيب ويزود الوفيات، إلا في الـ <span class=\"tm\">COPD</span>.</li><li><b>فشل الفصل</b>: فكر في القلب والرئة والمخ والعضلات والأيض، يعني حمل سوائل أو نقص تروية، وإفرازات، وهذيان، وضعف مكتسب في العناية، ونقص الفوسفات والبوتاسيوم والماغنيسيوم، وقصور الغدة الدرقية، وسوء التغذية.</li></ul>",
    "questions": [
      {
        "q": "إيه أفضل جهاز أكسجين في مريض COPD بهدف 88-92%؟",
        "opts": [
          "A. قناع فينتوري لأن التشبع ثابت.",
          "B. كانيولا أنفية.",
          "C. قناع غير معيد للتنفس.",
          "D. أكسجين عالي التدفق."
        ],
        "ans": "A",
        "why": "الجدول بيقول Venturi mask تشبع ثابت وأفضل خيار في COPD بهدف 88-92%، لأن الكانيولا متغيرة.",
        "others": [
          "B — التشبع متغير فيها.",
          "C — للجسر قصير المدى.",
          "D — مش الخيار المذكور لهذا الهدف."
        ]
      },
      {
        "q": "إيه معنى كلمة Cycle في المودات؟",
        "opts": [
          "A. إيه اللي بينهي الشهيق: الحجم المسلم أو الوقت أو نزول التدفق لنسبة من القمة.",
          "B. إيه اللي بيبدأ النفس.",
          "C. إيه اللي الجهاز بيثبته.",
          "D. معدل الأنفاس."
        ],
        "ans": "A",
        "why": "الفصل بيشرح Trigger للبداية، وControl لما الجهاز يثبته، وCycle لإنهاء الشهيق.",
        "others": [
          "B — ده Trigger.",
          "C — ده Control.",
          "D — ده المعدل."
        ]
      },
      {
        "q": "إيه الحجم المدى الأولي الواقي للرئة؟",
        "opts": [
          "A. 6 مل/كجم من الوزن المتوقع، والمدى 4-8، مع هضبة 30 أو أقل.",
          "B. 12 مل/كجم.",
          "C. 10 مل/كجم لكل المرضى.",
          "D. حسب الحجم الفعلي بس."
        ],
        "ans": "A",
        "why": "الإعدادات بتقول VT 6 mL/kg PBW والمدى 4-8، وPplat 30 أو أقل، وdriving pressure 15 أو أقل.",
        "others": [
          "B — أعلى من الواقي.",
          "C — أعلى من الواقي.",
          "D — الوزن المتوقع هو المعتمد."
        ]
      },
      {
        "q": "إيه معنى DOPES؟",
        "opts": [
          "A. إزاحة الأنبوبة، انسداد، استرواح، عطل جهاز، تراكم أنفاس.",
          "B. خمسة أدوية للتنبيب.",
          "C. خمسة مودات تهوية.",
          "D. خمسة أسباب لارتفاع الحرارة."
        ],
        "ans": "A",
        "why": "الفصل بيشرح DOPES للهبوط المفاجئ والضغط العالي: Displacement وObstruction وPneumothorax وEquipment failure وStacked breaths.",
        "others": [
          "B — مش أدوية.",
          "C — مش مودات.",
          "D — مش عن الحرارة."
        ]
      },
      {
        "q": "إيه ضغط الدفع المستهدف؟",
        "opts": [
          "A. 15 سم ماء أو أقل.",
          "B. 30 سم ماء.",
          "C. 5 سم ماء بالظبط.",
          "D. مفيش هدف."
        ],
        "ans": "A",
        "why": "الإعدادات بتقول driving pressure (Pplat − PEEP) 15 أو أقل، والهضبة 30 أو أقل.",
        "others": [
          "B — ده حد الهضبة.",
          "C — أقل من اللازم كهدف.",
          "D — فيه هدف محدد."
        ]
      },
      {
        "q": "إمتى نستخدم وضعية الانبطاح في ARDS؟",
        "opts": [
          "A. في المتوسط لالشديد بنسبة أقل من 150، 12-16 ساعة يوميا ويبدأ مبكرا.",
          "B. في كل الحالات البسيطة.",
          "C. لمدة ساعة يوميا.",
          "D. بعد أسبوع من التنبيب."
        ],
        "ans": "A",
        "why": "الجدول بيقول في ARDS المتوسط لالشديد بنسبة P/F أقل من 150، 12-16 ساعة يوميا، ويبدأ مبكرا حسب PROSEVA، وتوصية قوية.",
        "others": [
          "B — مش في البسيط.",
          "C — أقل من المدة المطلوبة.",
          "D — لازم يبدأ مبكرا."
        ]
      },
      {
        "q": "إيه شرط اختبار التنفس التلقائي؟",
        "opts": [
          "A. الأكسجين 0.4-0.5 أو أقل، وضغط إيجابي 5-8 أو أقل، ونسبة P/F أكتر من 150-200، ومستقر ديناميكيا وصاحي وقادر على الكحة.",
          "B. أي مريض على التنفس الصناعي.",
          "C. بعد 24 ساعة من التنبيب لكل المرضى.",
          "D. لو الضغط الإيجابي 15."
        ],
        "ans": "A",
        "why": "الفصل بيعدد الشروط دي للجاهزية للاختبار، ويضيف اختبار يقظة وتنفس تلقائي مع بعض يوميا.",
        "others": [
          "B — لازم شروط.",
          "C — التوقيت مش بال24 ساعة.",
          "D — الضغط المطلوب أقل."
        ]
      },
      {
        "q": "إيه مؤشر التنفس السريع الضحل المتوقع للنجاح؟",
        "opts": [
          "A. أقل من 105.",
          "B. أكتر من 200.",
          "C. من 150 لـ 180.",
          "D. مفيش مؤشر."
        ],
        "ans": "A",
        "why": "الفقرة بتقول RSBI = المعدل ÷ الحجم المدى باللتر، وأقل من 105 بيتوقع النجاح.",
        "others": [
          "B — عالي.",
          "C — عالي.",
          "D — فيه مؤشر."
        ]
      }
    ],
    "cards": [
      {
        "q": "أجهزة الأكسجين ونسبها؟",
        "a": "كانيولا 1-6 لتر و24-44%، قناع بسيط 5-10 لتر و35-55%، فينتوري تشبع ثابت بالألوان، غير معيد للتنفس 10-15 لتر و60-90%، وأكسجين عالي التدفق 30-60 لتر و21-100%."
      },
      {
        "q": "ROX index؟",
        "a": "(SpO2/FiO2) ÷ RR، وأقل من 3.85 عند 12 ساعة معناه فشل محتمل للأكسجين عالي التدفق."
      },
      {
        "q": "تلات كلمات المودات؟",
        "a": "Control: الحجم أو الضغط. Trigger: الوقت أو مجهود المريض. Cycle: الحجم أو الوقت أو نزول التدفق."
      },
      {
        "q": "إعدادات البداية؟",
        "a": "VT 6 مل/كجم PBW (4-8)، معدل 14-20، PEEP 5-8، FiO2 لتشبع 92-96%، Pplat 30 أو أقل، driving pressure 15 أو أقل، I:E 1:2."
      },
      {
        "q": "الوزن المتوقع؟",
        "a": "رجل: 50 + 0.91 × (الطول − 152.4). ست: 45.5 + 0.91 × (الطول − 152.4)."
      },
      {
        "q": "فرق ضغط الذروة والهضبة؟",
        "a": "Ppeak − Pplat جزء المقاومة (طبيعي أقل من 5-10). ذروة عالية وهضبة طبيعية: مشكلة أنبوبة أو شعب. ذروة وهضبة عاليتين: مشكلة رئة أو صدر."
      },
      {
        "q": "DOPES؟",
        "a": "Displacement، Obstruction، Pneumothorax، Equipment failure، Stacked breaths. أول حركة: افصل وهوّي بالكيس 100% وشفط وافحص ETCO2 والسونار."
      },
      {
        "q": "تعريف ARDS وشدته؟",
        "a": "خلال أسبوع، تظليل ثنائي، مش مفسر بالقلب، مع PEEP 5 أو أكتر. بسيط P/F 200-300، متوسط 100-200، شديد 100 أو أقل."
      },
      {
        "q": "موقف الإرشادات من الشل والكورتيزون في ARDS؟",
        "a": "الشل مش روتيني حسب ESICM 2023 ويُقترح في الشديد المبكر حسب ATS 2024. والكورتيزون مقترح مشروطا حسب ATS 2024، وديكساميثازون في كوفيد 6 مجم 10 أيام."
      },
      {
        "q": "إعدادات تهوية الانسداد؟",
        "a": "معدل 10-12، VT 6-8، وقت شهيق قصير، I:E 1:3 أو 1:4، فرط CO2 مسموح بـ pH أكتر من 7.15-7.2، Pplat أقل من 30، وقياس auto-PEEP."
      }
    ]
  },
  {
    "id": "ch7",
    "n": 7,
    "en": "Chest imaging & lung ultrasound",
    "ar": "أشعة الصدر والسونار الرئوي",
    "html": "<h4 class=\"sh\">7.1 قراءة أشعة الصدر في العناية</h4>\n<p>الترتيب: الأنابيب والخطوط أولا، وبعدها الرئة، وبعدها الحروف من A لـ E.</p>\n<ul><li><b>الأنابيب والخطوط</b>: رأس الأنبوبة الحنجرية من 3 لـ 5 سنتيمتر فوق تشعب القصبة، يعني الفقرة الصدرية التانية لالرابعة. ورأس الخط المركزي عند الوصل الأجوف الأذيني، يعني الجزء السفلي من الوريد الأجوف العلوي وحوالي مستوى تشعب القصبة. والأنبوبة المعوية تحت الحجاب وعلى شمال خط الوسط جوه المعدة. ومكان الأنبوبة الصدرية. وأسلاك التنظيم.</li><li><b>المجرى الهوائي</b> <span class=\"tm\">Airway</span>: هل القصبة في الوسط؟</li><li><b>التنفس والرئة</b> <span class=\"tm\">Breathing</span>: تكدس أو وذمة أو انخماص أو استرواح صدري.</li><li><b>الدورة وحجم القلب</b> <span class=\"tm\">Circulation</span>: والأشعة الأمامية بتكبّر حجم القلب.</li><li><b>الحجاب</b> <span class=\"tm\">Diaphragm</span>: هواء حر أو ارتفاع أو زوايا ضلعية حجابية.</li><li><b>الباقي</b> <span class=\"tm\">Everything else</span>: العظام والانتفاخ الرئوي الجراحي.</li></ul>\n<h4 class=\"sh\">الأنابيب: إزاي تقرا مكانها</h4>\n<ul><li>قسطرة الوداجي الأيمن: رأسها في الوريد الأجوف العلوي.</li><li>قسطرة الوداجي الأيسر: مسارها أطول وبتمرق خط الوسط، فراجع مكانها بدقة.</li><li>الخط المركزي الغلط: بيلف في الرقبة أو في الوريد المقابل، فترجعه أو تغير مكانه.</li><li>الاسترواح الصدري على الأشعة في المريض المستلقي: علامة الجيب العميق وقاعدة رئة شديدة الإضاءة، لأن الهواء بيطلع لأعلى.</li><li>والاسترواح الظاهر: حافة جنبية واضحة ومفيش علامات رئة بعدها.</li><li>والأشعة المقطعية بتكتشف استرواح صغير أمامي مش باين على الأشعة العادية.</li></ul>\n<h4 class=\"sh\">النتائج وترجمتها لحركة في العناية</h4>\n<div class=\"tw\"><table><thead><tr><th>النتيجة</th><th>الدليل على الأشعة أو المقطعية</th><th>الحركة في العناية</th></tr></thead><tbody><tr><td><b>استرواح صدري ضاغط</b></td><td>تشخيص إكلينيكي: هبوط ضغط وارتفاع ضغوط الجهاز وانحراف القصبة وغياب أصوات التنفس. ومتستناش الأشعة</td><td>إبرة تفريغ في المسافة الرابعة أو الخامسة بين الضلوع على الخط الإبطي المتوسط، أو التانية على خط منتصف الترقوة، وبعدها أنبوبة صدرية</td></tr><tr><td><b>انصباب جنبي</b></td><td>زاوية ضلعية حجابية مطموسة، ومنسك، وفي المريض المستلقي ضباب منتشر. والمقطعية بتفرق الانخماص عن الانصباب في نافذة المنصف، ومعايير <span class=\"tm\">Light's criteria</span> للرشحي</td><td>بزل أو تصريف بالسونار لو كبير أو ملتهب أو بيعمل ضيق تنفس</td></tr><tr><td><b>انخماص فصي</b></td><td>فقدان حجم: انزياح الشق أو القصبة أو المنصف ناحية الإصابة، وعلامة الشراع للفص السفلي الأيسر ورا القلب</td><td>علاج طبيعي وشفط وتنظير شعبي لسدادة البلغم</td></tr><tr><td><b>وذمة قلبية</b></td><td>تضخم القلب، وتحويل الدم للفصوص العلوية، وخطوط <span class=\"tm\">Kerley B</span>، ووذمة جناحية الخفاش، وانصباب</td><td>مدر وبنتريت وضغط إيجابي</td></tr><tr><td><b><span class=\"tm\">ARDS</span></b></td><td>تظليل ثنائي غير متجانس، وحجم قلب طبيعي، وخطوط هوائية داخل الشعب، ومن غير انصباب مبكرا. والمقطعية: تكدس في المناطق التابعة وتعتيم زجاجي</td><td>تهوية واقية للرئة ووضعية الانبطاح</td></tr><tr><td><b>انتفاخ منصفي أو رئوي جراحي</b></td><td>خطوط هواء تحدد المنصف، وهواء في الأنسجة الرخوة</td><td>ندور على رضح ضغطي أو تمزق مريء أو قصبة</td></tr><tr><td><b>هواء حر تحت الحجاب</b></td><td>هلال هواء تحت الحجاب في الأشعة المنتصبة، أو علامة <span class=\"tm\">Rigler</span> في المستلقي</td><td>انثقاب فمضاد حيوي وجراحة، ومتتلخبطش بينه وبين فقاعة المعدة</td></tr></tbody></table></div>\n<h4 class=\"sh\">7.2 السونار الرئوي وبروتوكول BLUE</h4>\n<div class=\"tw\"><table><thead><tr><th>العلامة</th><th>معناها</th></tr></thead><tbody><tr><td><b>انزلاق الرئة</b> <span class=\"tm\">Lung sliding</span></td><td>موجود يعني مفيش استرواح في النقطة دي. وغايبه يعني اشتباه استرواح، وممكن كمان تنبيب القصبة الرئيسية أو التلصيق</td></tr><tr><td><b>نقطة الرئة</b> <span class=\"tm\">Lung point</span></td><td>المكان اللي الانزلاق بيقابل فيه اللانزلاق، وده محدد بنسبة 100% للاسترواح. وعلى مود M: شاطئ البحر في الطبيعي، والباركود في الاسترواح</td></tr><tr><td><b>خطوط A</b></td><td>تكرارات أفقية للجنبة، يعني هواء، وطبيعي أو استرواح أو ربو أو <span class=\"tm\">COPD</span> أو جلطة رئوية لو فيه جلطة أوردة</td></tr><tr><td><b>خطوط B</b></td><td>خطوط رأسية ليزر من الجنبة لحافة الشاشة، و3 أو أكتر في الحقل يعني متلازمة خلالية. ومنتشر ثنائي يعني وذمة، ومتقطع مع جنبة غير منتظمة يعني <span class=\"tm\">ARDS</span> أو التهاب رئوي</td></tr><tr><td><b>التكدس</b> <span class=\"tm\">Consolidation</span></td><td>رئة شبه النسيج، وعلامة التمزق، وخطوط هوائية ديناميكية داخل الشعب، وده التهاب رئوي</td></tr><tr><td><b>الانصباب</b></td><td>مسافة عديمة الصدى فوق الحجاب، وعلامة العمود الفقري، وعلامة المربع، والحواجز معناها معقد</td></tr></tbody></table></div>\n<p>ومناطق الفحص في كل ناحية: 1 أعلى أمامي، و2 أسفل أمامي، و3 جانبي، و4 خلفي جانبي، ونقطة <span class=\"tm\">PLAPS</span> عند الزاوية الضلعية الحجابية.</p>\n<p><b>أنماط BLUE في الضيق التنفسي الحاد</b>: نمط A مع جلطة أوردة يعني جلطة رئوية. ونمط A مع غياب انزلاق ونقطة رئة يعني استرواح صدري. ونمط A من غير جلطة أوردة مع نقطة <span class=\"tm\">PLAPS</span> يعني التهاب رئوي. ونمط A من غير أي حاجة تانية يعني <span class=\"tm\">COPD</span> أو ربو. ونمط B، يعني خطوط B ثنائية أمامية، يعني وذمة رئوية. ونمط A أو B أو C، يعني تكدس أمامي، يعني التهاب رئوي.</p>",
    "questions": [
      {
        "q": "إيه أول حاجة تبص عليها في أشعة الصدر بالعناية؟",
        "opts": [
          "A. الأنابيب والخطوط.",
          "B. القلب.",
          "C. العظام.",
          "D. الحجاب."
        ],
        "ans": "A",
        "why": "الفصل بيقول الترتيب: الأنابيب والخطوط أولا، ثم الرئة، ثم الحروف من A لـ E.",
        "others": [
          "B — بيجي في C.",
          "C — في Everything else.",
          "D — في D."
        ]
      },
      {
        "q": "إيه المكان الصح لرأس الأنبوبة الحنجرية؟",
        "opts": [
          "A. 3-5 سم فوق تشعب القصبة، يعني الفقرة الصدرية T2-T4.",
          "B. عند تشعب القصبة بالظبط.",
          "C. في الحنجرة.",
          "D. 10 سم فوق التشعب."
        ],
        "ans": "A",
        "why": "الفقرة بتقول ETT tip 3-5 cm above carina (T2-T4).",
        "others": [
          "B — ده عميق جدا.",
          "C — عالي جدا.",
          "D — أعلى من اللازم."
        ]
      },
      {
        "q": "إزاي تشخص الاسترواح الضاغط؟",
        "opts": [
          "A. إكلينيكيا: هبوط ضغط وارتفاع ضغوط الجهاز وانحراف قصبة وغياب أصوات تنفس، ومتستناش الأشعة.",
          "B. بالأشعة بس.",
          "C. بالسونار بس.",
          "D. بالتحاليل."
        ],
        "ans": "A",
        "why": "الجدول بيقول tension PTX تشخيص إكلينيكي وDon't wait for X-ray، وبعدها إبرة تفريغ ثم أنبوبة صدرية.",
        "others": [
          "B — الانتظار خطر.",
          "C — مش الأداة المذكورة هنا.",
          "D — مش تشخيص."
        ]
      },
      {
        "q": "إيه علامة الانخماص الفصي؟",
        "opts": [
          "A. فقدان حجم مع انزياح الشق أو القصبة أو المنصف ناحية الإصابة، وعلامة الشراع للفص السفلي الأيسر.",
          "B. هلال هواء تحت الحجاب.",
          "C. خطوط B.",
          "D. خطوط Kerley."
        ],
        "ans": "A",
        "why": "الجدول بيوصف lobar collapse بفقدان الحجم والانزياح ناحية الإصابة، وLLL sail sign ورا القلب.",
        "others": [
          "B — ده هواء حر.",
          "C — علامة سونار.",
          "D — علامة وذمة."
        ]
      },
      {
        "q": "إيه دلالة غياب انزلاق الرئة؟",
        "opts": [
          "A. اشتباه استرواح صدري، وممكن كمان تنبيب القصبة الرئيسية أو التلصيق.",
          "B. وذمة رئوية.",
          "C. التهاب رئوي.",
          "D. طبيعي."
        ],
        "ans": "A",
        "why": "جدول السونار بيقول غياب الانزلاق يعني اشتباه PTX، وأيضا تنبيب القصبة الرئيسية والتلصيق.",
        "others": [
          "B — علامتها خطوط B.",
          "C — علامته التكدس.",
          "D — الطبيعي فيه انزلاق."
        ]
      },
      {
        "q": "إيه معنى 3 خطوط B أو أكتر في الحقل؟",
        "opts": [
          "A. متلازمة خلالية، ومنتشرة ثنائية يعني وذمة رئوية.",
          "B. استرواح صدري.",
          "C. انصباب.",
          "D. طبيعي."
        ],
        "ans": "A",
        "why": "الجدول بيقول ≥3 خطوط B في الحقل = interstitial syndrome، والمنتشر الثنائي = oedema، والمتقطع مع جنبة غير منتظمة = ARDS أو pneumonia.",
        "others": [
          "B — علامته غياب الانزلاق ونقطة الرئة.",
          "C — علامته مسافة عديمة الصدى.",
          "D — الطبيعي خطوط A."
        ]
      },
      {
        "q": "إيه نمط BLUE في الجلطة الرئوية؟",
        "opts": [
          "A. نمط A مع جلطة أوردة في الطرف السفلي.",
          "B. نمط B ثنائي.",
          "C. نمط C.",
          "D. نمط A مع نقطة PLAPS."
        ],
        "ans": "A",
        "why": "الأنماط بتقول A-profile + DVT = PE.",
        "others": [
          "B — وذمة رئوية.",
          "C — التهاب رئوي.",
          "D — التهاب رئوي."
        ]
      },
      {
        "q": "إيه إجراء الاسترواح الضاغط؟",
        "opts": [
          "A. إبرة تفريغ في المسافة الرابعة أو الخامسة بين الضلوع على الخط الإبطي المتوسط أو التانية على خط منتصف الترقوة، ثم أنبوبة صدرية.",
          "B. أشعة مقطعية أولا.",
          "C. مضاد حيوي.",
          "D. بزل جنبي."
        ],
        "ans": "A",
        "why": "الجدول بيقول needle decompression 4th-5th ICS mid-axillary أو 2nd ICS MCL، وبعدها chest drain.",
        "others": [
          "B — تأخير خطر.",
          "C — مش العلاج.",
          "D — مش الإجراء."
        ]
      }
    ],
    "cards": [
      {
        "q": "ترتيب قراءة أشعة الصدر؟",
        "a": "الأنابيب والخطوط، ثم الرئة، ثم ABCDE: المجرى والتنفس والدورة والحجاب والباقي."
      },
      {
        "q": "أماكن الأنابيب؟",
        "a": "ETT 3-5 سم فوق الكارينا (T2-T4)، CVC عند الوصل الأجوف الأذيني، NG تحت الحجاب وعلى شمال خط الوسط، والأنبوبة الصدرية وأسلاك التنظيم."
      },
      {
        "q": "علامات الاسترواح على الأشعة؟",
        "a": "في المستلقي: جيب عميق وقاعدة شديدة الإضاءة. وفي الظاهر: حافة جنبية واضحة بدون علامات رئة. والمقطعية بتكشف الصغير الأمامي."
      },
      {
        "q": "الاسترواح الضاغط؟",
        "a": "تشخيص إكلينيكي، ومتستناش الأشعة: إبرة تفريغ 4-5 ICS إبطي متوسط أو 2 ICS منتصف الترقوة، ثم أنبوبة صدرية."
      },
      {
        "q": "علامات الوذمة الرئوية على الأشعة؟",
        "a": "تضخم القلب، تحويل للفصوص العلوية، خطوط Kerley B، وذمة جناحية الخفاش، وانصباب."
      },
      {
        "q": "علامات ARDS على الأشعة؟",
        "a": "تظليل ثنائي غير متجانس، حجم قلب طبيعي، خطوط هوائية، ومن غير انصباب مبكرا؛ والمقطعية تكدس تابع وتعتيم زجاجي."
      },
      {
        "q": "علامات السونار الأساسية؟",
        "a": "انزلاق الرئة، نقطة الرئة، خطوط A، خطوط B، التكدس، والانصباب."
      },
      {
        "q": "نقطة الرئة؟",
        "a": "مكان التقاء الانزلاق باللانزلاق، محدد 100% للاسترواح. وعلى M-mode: شاطئ البحر طبيعي والباركود استرواح."
      },
      {
        "q": "خطوط A وخطوط B؟",
        "a": "A أفقية متكررة تعني هواء (طبيعي أو PTX أو COPD). B رأسية ليزر، و3 أو أكتر متلازمة خلالية، ومنتشرة ثنائية وذمة."
      },
      {
        "q": "أنماط BLUE؟",
        "a": "A+DVT جلطة رئوية، A+لا انزلاق+نقطة رئة استرواح، A+PLAPS التهاب رئوي، A لوحده COPD/ربو، B وذمة رئوية، A/B أو C التهاب رئوي."
      }
    ]
  },
  {
    "id": "ch8",
    "n": 8,
    "en": "Tracheostomy",
    "ar": "فتح القصبة",
    "html": "<h4 class=\"sh\">الدواعي</h4>\n<ul><li>تهوية مطولة أو فصل بطيء.</li><li>عدم القدرة على حماية المجرى الهوائي، زي انخفاض مقياس جلاسكو أو شلل بصلي، أو عدم القدرة على تنظيف الإفرازات.</li><li>انسداد المجرى الهوائي العلوي: ورم أو إصابة أو وذمة وعائية أو ضيق.</li><li>الراحة، وتهدئة أقل، والعناية بالفم، والكلام، والحركة.</li></ul>\n<h4 class=\"sh\">التوقيت والتقنية</h4>\n<ul><li><b>التوقيت</b>: مبكر أقل من 4 أيام مقابل متأخر 10 أيام أو أكتر، ومفيش فرق في الوفيات حسب تجربة <span class=\"tm\">TracMan 2013</span>. ومعظم وحدات العناية بتعملها حوالي اليوم 7 لـ 14 لو التهوية المطولة متوقعة. والمبكر ممكن يفيد في إصابة المخ الرضية الشديدة أو الجلطة أو إصابة النخاع العالي، لأنه تهدئة أقل وفصل أسرع.</li><li><b>التقنية percutaneous</b> <span class=\"tm\">PDT</span>: توسيع من خلال الجلد عند السرير، زي سياجليا بالموسع الواحد أو ملقط جريجز، بين الغضروف الحلقي التاني والتالت أو التالت والرابع، بتوجيه منظار شعبي و/أو سونار.</li><li><b>الجراحية</b>: في التشريح الصعب زي الرقبة القصيرة السمينة أو الدراق أو عدم استقرار الفقرة العنقية أو احتياج عالي للأكسجين والضغط الإيجابي أو اعتلال التجلط.</li><li><b>ممنوعات نسبية للـ <span class=\"tm\">PDT</span></b>: أكسجين أكتر من 0.6 أو ضغط إيجابي أكتر من 10، ومعدل تطبيع دولي أكتر من 1.5، وصفائح أقل من 50، وموقع ملتهب، ومعالم غير واضحة، وأطفال.</li></ul>\n<h4 class=\"sh\">المضاعفات</h4>\n<div class=\"tw\"><table><thead><tr><th>الوقت</th><th>المضاعفات</th></tr></thead><tbody><tr><td><b>فورية</b></td><td>نزيف، ونقص أكسجين، ومسار غلط بجانب القصبة، واسترواح صدري أو منصفي، وإصابة الجدار الخلفي للقصبة، وفقدان المجرى الهوائي</td></tr><tr><td><b>مبكرة أقل من 7 أيام</b></td><td>إزاحة الأنبوبة وهي الأخطر لأن المسار لسه مش ناضج، وانسداد بالإفرازات أو الدم، وانتفاخ رئوي جراحي، وعدوى الفتحة</td></tr><tr><td><b>متأخرة</b></td><td>ضيق القصبة، وتنسج حبيبي، وناسور بين القصبة والشريان العضدي الرأسي مع نزيف إنذاري من أسبوع لـ 3 أسابيع وبعدها نضغط الكاف أو بضغط صباع من الفتحة ونطلب الجراحين، وناسور بين القصبة والمريء، وتلين القصبة</td></tr></tbody></table></div>\n<h4 class=\"sh\">الطارئ: أنبوبة مسدودة أو مزاحة حسب خوارزمية NTSP</h4>\n<ul><li>اطلب مساعدة خبير المجرى الهوائي، وابص واتسمع وحس عند الفم وعند الفتحة، وكابنوجرافيا.</li><li>أكسجين 100% للوجه وللفتحة مع بعض.</li><li>اشيل صمام الكلام أو الغطاء والأنبوبة الداخلية، وجرب تمرر أنبوبة شفط.</li><li>لو مش قادر تمرر الشفط، فرغ الكاف. ولو لسه مش بيتحسن، اشيل أنبوبة القصبة.</li><li>بيتنفس؟ كمل أكسجين. مش بيتنفس؟ ضغطات لو مفيش نبض، والأكسجة الأساسية الطارئة بالكيس والقناع من فوق مع تغطية الفتحة، أو قناع أطفال أو مجرى فوق لساني على الفتحة.</li><li>والحل التاني: تنبيب فموي بأنبوبة غير مقصوصة وتتقدم بعد الفتحة، أو إعادة إدخال في الفتحة بالبوجي أو المنظار الليفي. والأنبوبة الجديدة أقل من 7 أيام ممنوع إدخالها بشكل أعمى، فتنبب فموي. ومريض استئصال الحنجرة بيتأكسج من الرقبة بس.</li></ul>\n<h4 class=\"sh\">العناية اليومية</h4>\n<ul><li>ضغط الكاف من 20 لـ 30 سنتيمتر ماء، ويتفحص كل 8 ساعات، لأن أكتر من 30 معناه نقص تروية للغشاء المخاطي، وأقل من 20 معناه شفط دقيق وعدوى تنفسية.</li><li>ترطيب وشفط وتنظيف الأنبوبة الداخلية، وأنابيب احتياطية بنفس المقاس وواحد أصغر، والموسع والمنظار عند السرير.</li><li>صمام الكلام بس والكاف مفروغ تماما.</li></ul>\n<h4 class=\"sh\">الفك</h4>\n<ul><li>صاحي وكحته فعالة والإفرازات تحت السيطرة، والبلع متقيّم، ومش محتاج تهوية.</li><li>يتحمل تفريغ الكاف، فالتصغير لأنبوبة بدون كاف، ثم تجربة الغطاء 24 لـ 48 ساعة، ثم الإزالة، وتغطية لاصقة، ومراقبة 24 ساعة.</li><li>تغيير الأنبوبة عادة بعد 7 لـ 10 أيام لأن المسار بيبقى ناضج.</li></ul>",
    "questions": [
      {
        "q": "إيه دواعي فتح القصبة؟",
        "opts": [
          "A. تهوية مطولة أو فصل بطيء، وعدم القدرة على حماية المجرى أو تنظيف الإفرازات، وانسداد المجرى العلوي، والراحة وتقليل التهدئة.",
          "B. كل مريض في العناية.",
          "C. التهاب رئوي فقط.",
          "D. ارتفاع الحرارة."
        ],
        "ans": "A",
        "why": "الفصل بيعدد الدواعي دي كلها.",
        "others": [
          "B — مش روتيني.",
          "C — مش داعي.",
          "D — مش داعي."
        ]
      },
      {
        "q": "إيه موقف التوقيت المبكر مقابل المتأخر؟",
        "opts": [
          "A. مفيش فرق في الوفيات حسب TracMan 2013، ومعظم الوحدات بتعملها اليوم 7-14، والمبكر ممكن يفيد في إصابة المخ والنخاع.",
          "B. المبكر أفضل في كل الحالات.",
          "C. المتأخر أفضل دائما.",
          "D. بعد شهر."
        ],
        "ans": "A",
        "why": "الفقرة بتقول early vs late: no mortality benefit (TracMan 2013)، وعادة اليوم 7-14، والمبكر قد يفيد في TBI/stroke/إصابة نخاع عالي.",
        "others": [
          "B — مش في كل الحالات.",
          "C — مش دقيق.",
          "D — متأخر جدا."
        ]
      },
      {
        "q": "إيه الممنوعات النسبية للفتح percutaneous؟",
        "opts": [
          "A. أكسجين أكتر من 0.6 أو ضغط إيجابي أكتر من 10، INR أكتر من 1.5، صفائح أقل من 50، موقع ملتهب، معالم غير واضحة، وأطفال.",
          "B. أي مريض على تنفس صناعي.",
          "C. مريض فوق 60 سنة.",
          "D. مريض على مضاد حيوي."
        ],
        "ans": "A",
        "why": "الفصل بيعدد دي كـ relative contraindications for PDT.",
        "others": [
          "B — مش ممنوع.",
          "C — العمر مش من القائمة.",
          "D — مش من القائمة."
        ]
      },
      {
        "q": "إيه أخطر مضاعفة مبكرة؟",
        "opts": [
          "A. إزاحة الأنبوبة لأن المسار لسه مش ناضج.",
          "B. ضيق القصبة.",
          "C. النزيف المتأخر.",
          "D. عدوى الفتحة."
        ],
        "ans": "A",
        "why": "الجدول بيقول displacement (most dangerous — tract not mature).",
        "others": [
          "B — متأخرة.",
          "C — متأخرة.",
          "D — موجودة بس مش الأخطر."
        ]
      },
      {
        "q": "إيه أول خطوات خوارزمية NTSP لأنبوبة مسدودة؟",
        "opts": [
          "A. اطلب المساعدة، وابص واتسمع عند الفم والفتحة مع كابنوجرافيا، وأكسجين 100% للوجه والفتحة، واشيل الصمام والغطاء والأنبوبة الداخلية وجرب الشفط.",
          "B. اسحب الأنبوبة فورا.",
          "C. أعمل أشعة مقطعية.",
          "D. أدي مضاد حيوي."
        ],
        "ans": "A",
        "why": "الخطوات 1-3 في الخوارزمية بالترتيب ده، وبعدها تفريغ الكاف ثم إزالة الأنبوبة لو مفيش تحسن.",
        "others": [
          "B — مش الخطوة الأولى.",
          "C — تأخير.",
          "D — مش علاج انسداد."
        ]
      },
      {
        "q": "إيه ضغط الكاف المناسب؟",
        "opts": [
          "A. 20-30 سم ماء ويتفحص كل 8 ساعات.",
          "B. 10 سم ماء.",
          "C. 50 سم ماء.",
          "D. مفيش حد معين."
        ],
        "ans": "A",
        "why": "العناية اليومية بتقول 20-30 cmH2O كل 8 ساعات، وأكتر من 30 نقص تروية، وأقل من 20 شفط دقيق.",
        "others": [
          "B — أقل من اللازم.",
          "C — عالي ويأذي الغشاء.",
          "D — فيه حد."
        ]
      },
      {
        "q": "إمتى تستخدم صمام الكلام؟",
        "opts": [
          "A. بس والكاف مفروغ تماما.",
          "B. والكاف منفوخ.",
          "C. في مريض غيبوبة.",
          "D. قبل الفك."
        ],
        "ans": "A",
        "why": "العناية اليومية بتقول speaking valve only with the cuff fully deflated.",
        "others": [
          "B — خطر.",
          "C — غير مناسب.",
          "D — مش قبل الفك."
        ]
      },
      {
        "q": "إيه خطوات الفك؟",
        "opts": [
          "A. صاحي وكحة فعالة وبلع متقيّم ومش محتاج تهوية، ثم تفريغ الكاف، ثم تصغير أو بدون كاف، ثم تجربة غطاء 24-48 ساعة، ثم الإزالة والتغطية والمراقبة 24 ساعة.",
          "B. اسحب الأنبوبة فورا عند التحسن.",
          "C. بعد أسبوعين بالظبط.",
          "D. من غير تقييم بلع."
        ],
        "ans": "A",
        "why": "قسم الفك بيعدد الشروط والخطوات بالترتيب ده، وتغيير الأنبوبة عادة بعد 7-10 أيام.",
        "others": [
          "B — فيه خطوات تدريجية.",
          "C — مش بالتوقيت ده.",
          "D — تقييم البلع شرط."
        ]
      }
    ],
    "cards": [
      {
        "q": "دواعي القصبة؟",
        "a": "تهوية مطولة أو فصل بطيء، عدم حماية المجرى أو تنظيف الإفرازات، انسداد المجرى العلوي، والراحة وتقليل التهدئة."
      },
      {
        "q": "التوقيت؟",
        "a": "مفيش فرق في الوفيات بين المبكر والمتأخر (TracMan 2013)، وعادة اليوم 7-14، والمبكر قد يفيد في TBI أو الجلطة أو إصابة نخاع عالي."
      },
      {
        "q": "تقنيات الفتح؟",
        "a": "PDT عند السرير بين الغضروف الحلقي 1-2 أو 2-3 بتوجيه منظار شعبي أو سونار، والجراحية في التشريح الصعب."
      },
      {
        "q": "ممنوعات PDT النسبية؟",
        "a": "FiO2 أكتر من 0.6 أو PEEP أكتر من 10، INR أكتر من 1.5، صفائح أقل من 50، موقع ملتهب، معالم غير واضحة، أطفال."
      },
      {
        "q": "مضاعفات فورية؟",
        "a": "نزيف، نقص أكسجين، مسار بجانب القصبة، استرواح صدري أو منصفي، إصابة الجدار الخلفي، فقدان المجرى."
      },
      {
        "q": "مضاعفات متأخرة؟",
        "a": "ضيق القصبة، تنسج حبيبي، ناسور قصبة-شريان عضدي رأسي بنزيف إنذاري، ناسور قصبة-مريء، تلين القصبة."
      },
      {
        "q": "خطوات NTSP؟",
        "a": "مساعدة وكابنوجرافيا، أكسجين 100% للوجه والفتحة، إزالة الصمام والغطاء والأنبوبة الداخلية والشفط، تفريغ الكاف، إزالة الأنبوبة، ثم أكسجة أساسية بالكيس أو قناع على الفتحة، وحل ثانوي تنبيب فموي أو إعادة إدخال."
      },
      {
        "q": "أنبوبة أقل من 7 أيام؟",
        "a": "ممنوع إعادة إدخالها بشكل أعمى، فتنبب فموي. ومريض استئصال الحنجرة يتأكسج من الرقبة بس."
      },
      {
        "q": "العناية اليومية؟",
        "a": "كاف 20-30 سم ماء كل 8 ساعات، ترطيب وشفط وتنظيف الأنبوبة الداخلية، أنابيب احتياطية وموسع عند السرير، وصمام كلام بس مع كاف مفروغ."
      },
      {
        "q": "خطوات الفك؟",
        "a": "صاحي وكحة فعالة وبلع متقيّم، تفريغ كاف، تصغير أو بدون كاف، غطاء 24-48 ساعة، إزالة وتغطية ومراقبة 24 ساعة، وتغيير الأنبوبة بعد 7-10 أيام."
      }
    ]
  },
  {
    "id": "ch9",
    "n": 9,
    "en": "Sedation, analgesia & delirium",
    "ar": "التهدئة والتسكين والهذيان",
    "html": "<p>الـ <span class=\"tm\">PADIS</span> يعني الألم، والهياج والتهدئة، والهذيان، وعدم الحركة، والنوم. والمبدأ: تسكين أولا، يعني <span class=\"tm\">analgosedation</span>، وبعدها تهدئة خفيفة بمقياس <span class=\"tm\">RASS</span> من سالب 2 لصفر، إلا لو فيه داعي لتهدئة عميقة زي <span class=\"tm\">ARDS</span> الشديد مع شل عضلي أو ارتفاع ضغط المخ أو حالة صرعية أو رجفة ضبط الحرارة.</p>\n<h4 class=\"sh\">9.1 المقاييس</h4>\n<div class=\"tw\"><table><thead><tr><th>المقياس</th><th>الاستخدام</th></tr></thead><tbody><tr><td><b><span class=\"tm\">CPOT / BPS</span></b></td><td>الألم لما المريض مش قادر يتكلم: مقياس الألم في العناية من 0 لـ 8 و2 أو أكتر يعني ألم، ومقياس السلوك من 3 لـ 12 و5 أو أكتر يعني ألم. ومقياس التقييم الرقمي من 0 لـ 10 لو بيتكلم و3 أو أكتر بيتعالج</td></tr><tr><td><b><span class=\"tm\">RASS</span></b></td><td>مقياس ريتشموند للهياج والتهدئة: من زائد 4 عدواني، لصفر صاحي وهادي، لسالب 5 غير مستجيب. والهدف من سالب 2 لصفر</td></tr><tr><td><b><span class=\"tm\">CAM-ICU / ICDSC</span></b></td><td>طريقة تقييم التشوش: تغير حاد أو تذبذب، مع عدم انتباه، مع تغير الوعي أو تفكير غير منظم، يبقى هذيان. وقائمة فحص الهذيان في العناية 4 أو أكتر يعني هذيان</td></tr></tbody></table></div>\n<h4 class=\"sh\">9.2 الأدوية</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>جرعة التسريب</th><th>لازم تعرف</th></tr></thead><tbody><tr><td><span class=\"tm\">Fentanyl</span></td><td>25 لـ 100 ميكروجرام/ساعة، يعني 0.7 لـ 10 ميكروجرام/كجم/ساعة، وجرعة 25 لـ 100 ميكروجرام</td><td>أفضل أفيونات الاختيار، وبيتراكم في الدهون مع التسريب الطويل، وبيعمل تيبس جدار الصدر مع الجرعات الكبيرة</td></tr><tr><td><span class=\"tm\">Morphine</span></td><td>2 لـ 10 مجم/ساعة</td><td>بيعمل هيستامين وهبوط ضغط، ومستقلبه النشط بيتراكم في الفشل الكلوي</td></tr><tr><td><span class=\"tm\">Remifentanil</span></td><td>0.05 لـ 0.2 ميكروجرام/كجم/دقيقة</td><td>بيتكسر بالاستيراز ومن غير تراكم، وبيعمل فرط ألم بعد الإيقاف</td></tr><tr><td><span class=\"tm\">Propofol</span></td><td>5 لـ 50 ميكروجرام/كجم/دقيقة، يعني 0.3 لـ 3 مجم/كجم/ساعة</td><td>هبوط ضغط، وزيادة الدهون الثلاثية وتفحص بعد 48 ساعة، والتهاب بنكرياس. ومتلازمة تسريب البروبوفول مع أكتر من 4 مجم/كجم/ساعة لمدة أكتر من 48 ساعة: حماض أيضي وانحلال عضلي وفرط بوتاسيوم وفشل كلوي واضطراب نظم وتخطيط شبيه بمتلازمة بروجادا</td></tr><tr><td><span class=\"tm\">Dexmedetomidine</span></td><td>0.2 لـ 1.4 ميكروجرام/كجم/ساعة، ومن غير جرعة أولى في العناية</td><td>محفز ألفا 2، وتهدئة بيصحى منها المريض، ومن غير تثبيط تنفسي، وبيعمل بطء قلب وهبوط ضغط، وممكن يستخدم مع التنفس غير الباضع وفي الهذيان الهياجي اللي بيمنع النزع</td></tr><tr><td><span class=\"tm\">Midazolam</span></td><td>0.02 لـ 0.1 مجم/كجم/ساعة</td><td>يتجنب كروتيني لأنه بيزود الهذيان ويطول التهوية. ويستخدم في التشنجات وسحب الكحول والرعاية التلطيفية</td></tr><tr><td><span class=\"tm\">Ketamine</span></td><td>0.1 لـ 0.5 مجم/كجم/ساعة، والجرعة المسكنة 0.1 لـ 0.3</td><td>مساعد بيوفر الأفيونات، وموسع للشعب، وبيعمل تفاعلات إفاقة</td></tr></tbody></table></div>\n<h4 class=\"sh\">تحديث PADIS 2025</h4>\n<ul><li>الديكسميديتوميدين مقترح على البروبوفول للتهدئة الخفيفة في المرضى على التنفس الصناعي، لما خطر بطء القلب قليل والتهدئة العميقة مش محتاجة.</li><li>الميلاتونين مقترح لتحسين النوم وتقليل الهذيان، والتعبئة المبكرة والمتكررة والأطول مقترحة.</li><li>مفيش توصية مع أو ضد مضادات الذهان زي الهالوبيريدول والأنواع التانية للهذيان، لأنها مش بتحسن النتائج حسب تجربتي <span class=\"tm\">AID-ICU</span> و <span class=\"tm\">MIND-USA</span>. وتستخدم قصير المدى بس للهياج المزعج أو الهلاوس.</li><li>القلق: يقيّم بأداة صحيحة، وتدابير غير دوائية زي الموسيقى والواقع الافتراضي، والأدلة مش كافية للبنزوديازيبينات.</li></ul>\n<p><b>حزمة ABCDEF</b>: قيّم الألم وامنعه وعالجه، واختبار يقظة واختبار تنفس تلقائي مع بعض، واختيار التسكين والتهدئة، والهذيان تقييم ومنع وعلاج، والتعبئة المبكرة والتمرين، ومشاركة الأسرة. وأسباب الهذيان في كلمة: أدوية، وكهارل، ونقص أدوية يعني سحب، وعدوى، ونقص مدخلات حسية، وداخل القحف، واحتباس بول أو إمساك، والقلب والرئة يعني نقص أكسجين.</p>",
    "questions": [
      {
        "q": "إيه مبدأ التهدئة في PADIS؟",
        "opts": [
          "A. تسكين أولا ثم تهدئة خفيفة RASS من -2 لصفر إلا لو فيه داعي لتهدئة عميقة.",
          "B. تهدئة عميقة لكل المرضى.",
          "C. من غير تسكين.",
          "D. RASS من +2 لـ +4."
        ],
        "ans": "A",
        "why": "الفصل بيفتح بمبدأ analgosedation ثم light sedation بـ RASS −2 لـ 0، والدواعي للعميقة: ARDS مع شل، ارتفاع ضغط المخ، حالة صرعية، رجفة ضبط الحرارة.",
        "others": [
          "B — العكس.",
          "C — خطأ.",
          "D — ده هياج."
        ]
      },
      {
        "q": "إيه هدف RASS؟",
        "opts": [
          "A. من -2 لصفر.",
          "B. من -5 لـ -4.",
          "C. من +2 لـ +4.",
          "D. صفر بالظبط دايما."
        ],
        "ans": "A",
        "why": "جدول المقاييس بيقول الهدف −2 لـ 0، أي تهدئة خفيفة.",
        "others": [
          "B — تهدئة عميقة.",
          "C — هياج.",
          "D — مش دقيق لكل الحالات."
        ]
      },
      {
        "q": "إيه أخطر مشكلة في البروبوفول مع التسريب الطويل؟",
        "opts": [
          "A. متلازمة تسريب البروبوفول مع أكتر من 4 مجم/كجم/ساعة لمدة أكتر من 48 ساعة: حماض أيضي وانحلال عضلي وفرط بوتاسيوم وفشل كلوي واضطراب نظم.",
          "B. ارتفاع السكر.",
          "C. جفاف الجلد.",
          "D. زيادة الوزن."
        ],
        "ans": "A",
        "why": "الجدول بيوصف PRIS بالتفصيل ده مع الحدود 4 مجم/كجم/ساعة و48 ساعة.",
        "others": [
          "B — مش المذكور.",
          "C — مش المذكور.",
          "D — مش المذكور."
        ]
      },
      {
        "q": "إيه ميزة الديكسميديتوميدين؟",
        "opts": [
          "A. تهدئة بيصحى منها المريض ومن غير تثبيط تنفسي، مع بطء قلب وهبوط ضغط.",
          "B. بيزود التهوية.",
          "C. من غير آثار جانبية.",
          "D. بيطول التهوية."
        ],
        "ans": "A",
        "why": "الجدول بيقول α2-agonist، arousable sedation، no respiratory depression، مع bradycardia وhypotension.",
        "others": [
          "B — مش ميزته.",
          "C — فيه آثار.",
          "D — العكس."
        ]
      },
      {
        "q": "إيه موقف PADIS 2025 من مضادات الذهان؟",
        "opts": [
          "A. مفيش توصية مع أو ضد، لأنها مش بتحسن النتائج حسب AID-ICU وMIND-USA، وتستخدم قصير المدى للهياج المزعج.",
          "B. موصى بها روتينيا.",
          "C. ممنوعة تماما.",
          "D. للوقاية في كل مريض."
        ],
        "ans": "A",
        "why": "التحديث بيقول no recommendation for or against، والاستخدام قصير المدى بس للهياج المزعج أو الهلاوس.",
        "others": [
          "B — مش روتيني.",
          "C — مسموحة قصير المدى.",
          "D — مش للوقاية."
        ]
      },
      {
        "q": "إيه مكونات حزمة ABCDEF؟",
        "opts": [
          "A. تقييم الألم ومنعه وعلاجه، اختبار يقظة وتنفس تلقائي، اختيار التسكين والتهدئة، الهذيان، التعبئة المبكرة، ومشاركة الأسرة.",
          "B. ستة أدوية للتهدئة.",
          "C. ستة مودات تهوية.",
          "D. ست خطوات للتنبيب."
        ],
        "ans": "A",
        "why": "الفصل بيعدد مكونات الحزمة الستة دي بالترتيب.",
        "others": [
          "B — مش أدوية.",
          "C — مش مودات.",
          "D — مش تنبيب."
        ]
      },
      {
        "q": "إيه مقياس الألم المناسب للمريض اللي مش بيتكلم؟",
        "opts": [
          "A. CPOT أو BPS.",
          "B. مقياس التقييم الرقمي.",
          "C. RASS.",
          "D. CAM-ICU."
        ],
        "ans": "A",
        "why": "الجدول بيقول CPOT 0-8 و>2 ألم، وBPS 3-12 و>5 ألم، ومقياس الترقيم لو بيتكلم.",
        "others": [
          "B — للمريض اللي بيتكلم.",
          "C — للتهدئة.",
          "D — للهذيان."
        ]
      },
      {
        "q": "إيه أسباب الهذيان في كلمة DELIRIUM؟",
        "opts": [
          "A. أدوية، كهارل، سحب أدوية، عدوى، نقص مدخلات حسية، داخل القحف، احتباس بول أو إمساك، والقلب والرئة.",
          "B. أسباب وراثية بس.",
          "C. أسباب جراحية بس.",
          "D. مفيش أسباب معروفة."
        ],
        "ans": "A",
        "why": "الفصل بيشرح الحروف كده: Drugs، Electrolytes، Lack of drugs، Infection، Reduced sensory input، Intracranial، Urinary retention/constipation، Myocardial/pulmonary.",
        "others": [
          "B — مش بس.",
          "C — مش بس.",
          "D — فيه أسباب واضحة."
        ]
      }
    ],
    "cards": [
      {
        "q": "PADIS؟",
        "a": "Pain، Agitation/sedation، Delirium، Immobility، Sleep. والمبدأ analgosedation ثم تهدئة خفيفة RASS −2 إلى 0."
      },
      {
        "q": "دواعي التهدئة العميقة؟",
        "a": "ARDS شديد مع شل عضلي، ارتفاع ضغط المخ، حالة صرعية، ورجفة ضبط الحرارة."
      },
      {
        "q": "مقاييس الألم؟",
        "a": "CPOT 0-8 و>2 ألم، BPS 3-12 و>5 ألم، وNRS 0-10 لو بيتكلم و>3 يعالج."
      },
      {
        "q": "RASS؟",
        "a": "+4 عدواني، 0 صاحي هادي، −5 غير مستجيب. الهدف −2 إلى 0."
      },
      {
        "q": "CAM-ICU؟",
        "a": "تغير حاد أو تذبذب + عدم انتباه + تغير وعي أو تفكير غير منظم = هذيان. وICDSC ≥4 هذيان."
      },
      {
        "q": "أفيونات التسريب؟",
        "a": "فنتانيل 25-100 ميكروجرام/ساعة، مورفين 2-10 مجم/ساعة، ريميفنتانيل 0.05-0.2 ميكروجرام/كجم/دقيقة."
      },
      {
        "q": "البروبوفول ومتلازمته؟",
        "a": "5-50 ميكروجرام/كجم/دقيقة. وPRIS مع >4 مجم/كجم/ساعة >48 ساعة: حماض أيضي، انحلال عضلي، فرط بوتاسيوم، AKI، اضطراب نظم."
      },
      {
        "q": "الديكسميديتوميدين؟",
        "a": "0.2-1.4 ميكروجرام/كجم/ساعة بدون تحميل، تهدئة بيصحى منها المريض ومن غير تثبيط تنفسي، مع بطء قلب وهبوط ضغط."
      },
      {
        "q": "تحديث PADIS 2025؟",
        "a": "ديكسميديتوميدين على البروبوفول للتهدئة الخفيفة، ميلاتونين للنوم، تعبئة مبكرة، ومفيش توصية لمضادات الذهان."
      },
      {
        "q": "ABCDEF؟",
        "a": "Assess pain، SAT+SBT، Choice of sedation، Delirium، Early mobility، Family engagement."
      }
    ]
  },
  {
    "id": "ch10",
    "n": 10,
    "en": "ABG in 6 steps",
    "ar": "غازات الدم في ست خطوات",
    "html": "<p>الطبيعي: <span class=\"tm\">pH</span> من 7.35 لـ 7.45، و <span class=\"tm\">PaCO2</span> من 35 لـ 45 ملليمتر زئبق، و <span class=\"tm\">HCO3</span> من 22 لـ 26 ملليمول/لتر، و <span class=\"tm\">PaO2</span> من 80 لـ 100 ملليمتر زئبق على الهواء، و <span class=\"tm\">BE</span> من سالب 2 لزائد 2، ولاكتات أقل من 2.</p>\n<h4 class=\"sh\">الخطوات الستة</h4>\n<div class=\"tw\"><table><thead><tr><th>الخطوة</th><th>إزاي</th></tr></thead><tbody><tr><td><b>1. الأكسجة</b></td><td><span class=\"tm\">P/F ratio</span>، و <span class=\"tm\">A–a gradient</span> = <span class=\"tm\">PAO2</span> − الضغط الشرياني، و <span class=\"tm\">PAO2</span> = <span class=\"tm\">FiO2</span> × (760 − 47) − <span class=\"tm\">PaCO2</span> ÷ 0.8، وطبيعته حوالي العمر ÷ 4 + 4. والفرق العالي يعني خلل نسبة التهوية للتروية أو تحويلة أو خلل انتشار، والطبيعي يعني نقص تهوية أو أكسجين مستنشق قليل</td></tr><tr><td><b>2. <span class=\"tm\">pH</span></b></td><td>حماض أقل من 7.35 أو قلوية أكتر من 7.45</td></tr><tr><td><b>3. الاضطراب الأساسي</b></td><td>مين فيهم اللي بيفسر <span class=\"tm\">pH</span>، <span class=\"tm\">PaCO2</span> ولا <span class=\"tm\">HCO3</span></td></tr><tr><td><b>4. التعويض</b></td><td>بالمعادلات اللي تحت، ولو مش متوقع يبقى فيه اضطراب تاني</td></tr><tr><td><b>5. <span class=\"tm\">anion gap</span></b></td><td><span class=\"tm\">anion gap</span> = الصوديوم − (الكلوريد + <span class=\"tm\">HCO3</span>)، وطبيعتها من 8 لـ 12، ومع البوتاسيوم من 12 لـ 16. وتُصحح للألبومين بزيادة 2.5 لكل 1 جرام/دل ألبومين أقل من 4</td></tr><tr><td><b>6. <span class=\"tm\">delta ratio</span></b></td><td>(<span class=\"tm\">anion gap</span> − 12) ÷ (24 − <span class=\"tm\">HCO3</span>): أقل من 0.4 حماض نقي <span class=\"tm\">normal-AG acidosis</span>، ومن 0.4 لـ 0.8 مختلط عالي وطبيعي، ومن 1 لـ 2 حماض نقي عالي الفجوة، وأكتر من 2 <span class=\"tm\">high-AG acidosis</span> مع <span class=\"tm\">metabolic alkalosis</span> أو <span class=\"tm\">chronic respiratory acidosis</span></td></tr></tbody></table></div>\n<h4 class=\"sh\">معادلات التعويض</h4>\n<div class=\"tw\"><table><thead><tr><th>الاضطراب الأساسي</th><th>التعويض المتوقع</th></tr></thead><tbody><tr><td><b><span class=\"tm\">metabolic acidosis</span></b></td><td><span class=\"tm\">Winter formula</span>: <span class=\"tm\">PaCO2</span> = 1.5 × <span class=\"tm\">HCO3</span> + 8 ± 2. وفحص سريع: <span class=\"tm\">PaCO2</span> يساوي آخر رقمين من <span class=\"tm\">pH</span></td></tr><tr><td><b><span class=\"tm\">metabolic alkalosis</span></b></td><td><span class=\"tm\">PaCO2</span> = 0.7 × <span class=\"tm\">HCO3</span> + 21 ± 2، ونادرا أكتر من 55</td></tr><tr><td><b><span class=\"tm\">respiratory acidosis</span></b></td><td>حاد: <span class=\"tm\">HCO3</span> تزيد 1 لكل 10 من <span class=\"tm\">PaCO2</span>. ومزمن: تزيد 3.5 لـ 4 لكل 10</td></tr><tr><td><b><span class=\"tm\">respiratory alkalosis</span></b></td><td>حاد: <span class=\"tm\">HCO3</span> تنقص 2 لكل 10. ومزمن: تنقص 4 لـ 5 لكل 10</td></tr></tbody></table></div>\n<h4 class=\"sh\">ال<span class=\"tm\">high-AG acidosis</span> و <span class=\"tm\">normal-AG acidosis</span></h4>\n<p><b>عالي الفجوة في كلمة GOLDMARK</b>: جليكولات، وأوكسوبرولين من الباراسيتامول، ولاكتات L، ولاكتات D، وميثانول، وأسبرين، وفشل كلوي، وحماض كيتوني. و <span class=\"tm\">osmolar gap</span> = الأوسمولية المقاسة − (2 × الصوديوم + <span class=\"tm\">glucose</span> ÷ 18 + <span class=\"tm\">urea</span> ÷ 6 أو نيتروجين <span class=\"tm\">urea</span> ÷ 2.8)، وأكتر من 10 يعني <span class=\"tm\">toxic alcohol</span>.</p>\n<p><b><span class=\"tm\">normal-AG acidosis</span> وعالي الكلوريد</b>: فقد من الجهاز الهضمي زي الإسهال والناسور والمفاغرة اللفائفية، ومحلول ملح 0.9% بكميات كبيرة، و <span class=\"tm\">RTA</span>، و <span class=\"tm\">acetazolamide</span>، وتحويل البول. و <span class=\"tm\">urine AG</span> = صوديوم البول + بوتاسيوم البول − كلوريد البول: سالبة يعني فقد هضمي، وموجبة يعني كلوي. و <span class=\"tm\">metabolic alkalosis</span>: كلوريد البول أقل من 20 في القيء والشفط الأنفي المعدي والمدرات بعدها، يعني تستجيب للملح، وأكتر من 20 في زيادة القشرانيات المعدنية والمدر المستمر ونقص البوتاسيوم الشديد.</p>\n<h4 class=\"sh\">مثال محلول</h4>\n<p><span class=\"tm\">pH</span> 7.22، و <span class=\"tm\">PaCO2</span> 25، و <span class=\"tm\">HCO3</span> 10، وصوديوم 140، وكلوريد 100، وألبومين 2 جرام/دل. <span class=\"tm\">anion gap</span> = 140 − 110 = 30، والمصححة = 30 + 5 = 35، يعني <span class=\"tm\">high-AG acidosis</span>. ووينتر: 1.5 × 10 + 8 = 23 ± 2، ف<span class=\"tm\">PaCO2</span> 25 مناسب. و <span class=\"tm\">delta ratio</span> = (35 − 12) ÷ (24 − 10) = 1.6، يعني حماض نقي عالي الفجوة، زي <span class=\"tm\">lactic acidosis</span> أو <span class=\"tm\">DKA</span>.</p>",
    "questions": [
      {
        "q": "إزاي بتتحسب فجوة الأنيونات؟",
        "opts": [
          "A. الصوديوم − (الكلوريد + البيكربونات)، والطبيعي 8-12.",
          "B. الصوديوم + الكلوريد.",
          "C. البيكربونات − الكلوريد.",
          "D. الصوديوم × البيكربونات."
        ],
        "ans": "A",
        "why": "الخطوة الخامسة بتقول AG = Na − (Cl + HCO3)، والطبيعي 8-12، ومع البوتاسيوم 12-16.",
        "others": [
          "B — مش الصيغة.",
          "C — مش الصيغة.",
          "D — مش الصيغة."
        ]
      },
      {
        "q": "إيه معادلة وينتر؟",
        "opts": [
          "A. ثاني أكسيد الكربون = 1.5 × البيكربونات + 8 ± 2.",
          "B. ثاني أكسيد الكربون = 0.7 × البيكربونات + 21.",
          "C. البيكربونات = 1.5 × ثاني أكسيد الكربون.",
          "D. مفيش معادلة."
        ],
        "ans": "A",
        "why": "جدول التعويض بيقول Metabolic acidosis: Winter's PaCO2 = 1.5 × HCO3 + 8 ± 2، والفحص السريع آخر رقمين من pH.",
        "others": [
          "B — دي معادلة القلوية الأيضية.",
          "C — مقلوبة.",
          "D — فيه معادلة."
        ]
      },
      {
        "q": "إيه تفسير نسبة دلتا 1.6؟",
        "opts": [
          "A. حماض نقي عالي الفجوة.",
          "B. حماض مختلط.",
          "C. حماض نقي طبيعي الفجوة.",
          "D. قلوية أيضية."
        ],
        "ans": "A",
        "why": "الخطوة السادسة: 1-2 يعني pure high-AG acidosis، والمثال المحلول بيطلع 1.6 ويقول حماض نقي عالي الفجوة.",
        "others": [
          "B — المدى 0.4-0.8.",
          "C — أقل من 0.4.",
          "D — أكتر من 2."
        ]
      },
      {
        "q": "إيه تصحيح فجوة الأنيونات للألبومين؟",
        "opts": [
          "A. نضيف 2.5 لكل 1 جرام/دل ألبومين أقل من 4.",
          "B. نطرح 5.",
          "C. مفيش تصحيح.",
          "D. نضرب في 2."
        ],
        "ans": "A",
        "why": "الخطوة الخامسة بتقول add 2.5 for every 1 g/dL albumin below 4.",
        "others": [
          "B — مش الصيغة.",
          "C — فيه تصحيح.",
          "D — مش الصيغة."
        ]
      },
      {
        "q": "إيه معنى فجوة أوسمولية أكتر من 10؟",
        "opts": [
          "A. كحول سام.",
          "B. فشل كلوي.",
          "C. حماض كيتوني.",
          "D. قلوية أيضية."
        ],
        "ans": "A",
        "why": "الفقرة بتقول osmolar gap >10 suggests toxic alcohol.",
        "others": [
          "B — مش ده المعنى.",
          "C — ده من GOLDMARK.",
          "D — مش علاقة."
        ]
      },
      {
        "q": "إيه مكونات GOLDMARK؟",
        "opts": [
          "A. جليكولات، أوكسوبرولين، لاكتات L وD، ميثانول، أسبرين، فشل كلوي، حماض كيتوني.",
          "B. خمسة أدوية للضغط.",
          "C. خمسة أسباب للقلوية.",
          "D. خمسة أجهزة تنفس."
        ],
        "ans": "A",
        "why": "الفصل بيفك الحروف كده: Glycols، Oxoproline، L-lactate، D-lactate، Methanol، Aspirin، Renal failure، Ketoacidosis.",
        "others": [
          "B — مش أدوية ضغط.",
          "C — مش قلوية.",
          "D — مش أجهزة."
        ]
      },
      {
        "q": "إيه دلالة فجوة بول سالبة؟",
        "opts": [
          "A. فقد هضمي.",
          "B. فقد كلوي.",
          "C. قلوية أيضية.",
          "D. طبيعي دايما."
        ],
        "ans": "A",
        "why": "الفقرة بتقول urine AG = UNa + UK − UCl: negative = GI loss، وpositive = renal (RTA).",
        "others": [
          "B — دي الموجبة.",
          "C — مش ده المعنى.",
          "D — مش دايما."
        ]
      },
      {
        "q": "إزاي بتحسب ضغط الأكسجين الألفيولي؟",
        "opts": [
          "A. الأكسجين المستنشق × (760 − 47) − ثاني أكسيد الكربون ÷ 0.8.",
          "B. الأكسجين المستنشق × 100.",
          "C. ثاني أكسيد الكربون × 0.8.",
          "D. الضغط الجوي + 47."
        ],
        "ans": "A",
        "why": "الخطوة الأولى بتقول PAO2 = FiO2 × (760 − 47) − PaCO2/0.8، والفرق الطبيعي حوالي العمر/4 + 4.",
        "others": [
          "B — مش الصيغة.",
          "C — مش الصيغة.",
          "D — مش الصيغة."
        ]
      }
    ],
    "cards": [
      {
        "q": "القيم الطبيعية لغازات الدم؟",
        "a": "pH 7.35-7.45، PaCO2 35-45، HCO3 22-26، PaO2 80-100 على الهواء، BE −2 إلى +2، لاكتات أقل من 2."
      },
      {
        "q": "الخطوات الستة؟",
        "a": "الأكسجة، درجة الحموضة، الاضطراب الأساسي، التعويض، فجوة الأنيونات، نسبة الدلتا."
      },
      {
        "q": "فجوة الأنيونات؟",
        "a": "Na − (Cl + HCO3)، الطبيعي 8-12 (12-16 مع البوتاسيوم)، وتُصحح بزيادة 2.5 لكل 1 جم/دل ألبومين أقل من 4."
      },
      {
        "q": "معادلة وينتر؟",
        "a": "PaCO2 = 1.5 × HCO3 + 8 ± 2، والفحص السريع PaCO2 يساوي آخر رقمين من pH."
      },
      {
        "q": "تعويض القلوية الأيضية؟",
        "a": "PaCO2 = 0.7 × HCO3 + 21 ± 2، ونادرا أكتر من 55."
      },
      {
        "q": "تعويض الاضطرابات التنفسية؟",
        "a": "حماض تنفسي: حاد HCO3 +1 لكل 10، ومزمن +3.5-4. قلوية تنفسية: حاد −2 لكل 10، ومزمن −4-5."
      },
      {
        "q": "نسبة الدلتا؟",
        "a": "(AG − 12) ÷ (24 − HCO3): أقل من 0.4 نقي طبيعي، 0.4-0.8 مختلط، 1-2 نقي عالي، أكتر من 2 عالي مع قلوية."
      },
      {
        "q": "GOLDMARK؟",
        "a": "Glycols، Oxoproline، L-lactate، D-lactate، Methanol، Aspirin، Renal failure، Ketoacidosis."
      },
      {
        "q": "فجوة الأوسمولية؟",
        "a": "المقاسة − (2Na + glucose/18 + urea/6)، وأكتر من 10 يعني كحول سام."
      },
      {
        "q": "فجوة البول؟",
        "a": "UNa + UK − UCl: سالبة فقد هضمي، موجبة فقد كلوي. والقلوية: كلوريد بول أقل من 20 تستجيب للملح، وأكتر من 20 زيادة قشرانيات أو مدر مستمر."
      }
    ]
  },
  {
    "id": "ch11",
    "n": 11,
    "en": "Electrolytes",
    "ar": "الكهارل",
    "html": "<h4 class=\"sh\">11.1 تعويض البوتاسيوم في نقص البوتاسيوم</h4>\n<div class=\"tw\"><table><thead><tr><th>الحالة</th><th>اللي بتديه</th></tr></thead><tbody><tr><td><b>خفيف 3.0 لـ 3.4 من غير تغير في <span class=\"tm\">ECG</span> وقادر يبلع</b></td><td>فموي <span class=\"tm\">KCl</span> 40 لـ 80 ملليمول/يوم بجرعات مقسمة، والفموي أأمن</td></tr><tr><td><b>أقل من 3.0 أو تغيرات في <span class=\"tm\">ECG</span> أو اضطراب نظم أو مش قادر ياخد فموي</b></td><td>وريدي <span class=\"tm\">KCl</span>. طرفي: أقصى 10 <span class=\"tm\">mmol/h</span> وتركيز 40 <span class=\"tm\">mmol/L</span> أو أقل. و <span class=\"tm\">central line</span> ومونيتور قلبي: لحد 20 <span class=\"tm\">mmol/h</span>، وأقصى 40 <span class=\"tm\">mmol/h</span> بس في اضطراب نظم مهدد للحياة أو التوقف القلبي. ويعاد البوتاسيوم كل 1 لـ 4 ساعات</td></tr><tr><td><b>الهدف</b></td><td>3.5 أو أكتر، ومن 4.0 لـ 5.0 في مرضى القلب والرجفان الأذيني وبعد جراحة القلب</td></tr></tbody></table></div>\n<ul><li>أمبول <span class=\"tm\">KCl 15</span>% حجم 10 مل = 1.5 جرام = 20 ملليمول بوتاسيوم، و1 جرام <span class=\"tm\">KCl</span> = 13.4 ملليمول. وممنوع تديه أمبول غير مخفف كجرعة دفع.</li><li>حوالي 10 ملليمول بترفع البوتاسيوم في الدم بحوالي 0.1 <span class=\"tm\">mmol/L</span>، والنقص الكلي حوالي 200 لـ 400 ملليمول لما البوتاسيوم ينزل من 4 لـ 3.</li><li>مثال: 40 ملليمول، يعني أمبولين، في لتر 0.9% <span class=\"tm\">saline</span> على 4 ساعات طرفيا، يعني 10 <span class=\"tm\">mmol/h</span>.</li><li>صحح الماغنيسيوم أولا، لأن نقص البوتاسيوم مش هيتصلح والماغنيسيوم قليل بسبب فقد البوتاسيوم الكلوي.</li></ul>\n<h4 class=\"sh\">11.2 فرط البوتاسيوم حسب <span class=\"tm\">UKKA 2026</span></h4>\n<p>خفيف من 5.5 لـ 5.9، ومتوسط من 6.0 لـ 6.4، وشديد 6.5 أو أكتر. و <span class=\"tm\">ECG</span> عاجل لو البوتاسيوم 6.0 أو أكتر، ومونيتور مستمر لو 6.5 أو أكتر. واستبعد العينة المحللة بالدم، بس متأخرش العلاج لو فيه تغيرات في الرسم.</p>\n<div class=\"tw\"><table><thead><tr><th>الخطوة</th><th>العلاج</th></tr></thead><tbody><tr><td><b>1. حماية القلب</b></td><td><span class=\"tm\">calcium gluconate 10</span>% بجرعة 30 مل وريديا على 10 دقائق، يعني 3 أمبولات، أو <span class=\"tm\">calcium chloride 10</span>% بجرعة 10 مل على 5 دقائق وهو المفضل في التوقف القلبي وما حوله. ويتكرر لو الرسم ما اتحسنش. والدليل نزل لدرجة اقتراح في 2026 بعد مراجعة <span class=\"tm\">ILCOR 2025</span>، بس لسه بيتعطى</td></tr><tr><td><b>2. نقل البوتاسيوم داخل الخلايا</b></td><td><span class=\"tm\">insulin 10</span> وحدات في 25 جرام <span class=\"tm\">glucose</span> وريديا على 15 دقيقة، يعني 50 مل من 50% أو 100 مل من 25% أو 125 مل من 20%. ولو ال<span class=\"tm\">glucose</span> قبل العلاج أقل من 7 <span class=\"tm\">mmol/L</span> يعني 126 <span class=\"tm\">mg/dL</span>: نضيف <span class=\"tm\">glucose 10</span>% بمعدل 50 <span class=\"tm\">mL/h</span> لمدة 5 ساعات. ونتابع ال<span class=\"tm\">glucose</span> عند صفر و30 و60 و90 و120 و180 و240 و300 و360 دقيقة، لأن خطر نقص السكر مستمر 6 ساعات. والتأثير يبدأ بعد 15 دقيقة ويفضل 4 لـ 6 ساعات وينزل البوتاسيوم حوالي 0.6 لـ 1.0</td></tr><tr><td><b>مساعد</b></td><td><span class=\"tm\">salbutamol 10</span> لـ 20 مجم بالبخار في الشديد ومش لوحده. و <span class=\"tm\">bicarbonate</span> مش روتينية، بس لو فيه حماض أيضي</td></tr><tr><td><b>3. إزالة البوتاسيوم</b></td><td><span class=\"tm\">SZC 10</span> جرام تلات مرات يوميا لحد 72 ساعة في الشديد ويُفكر فيه في المتوسط، أو <span class=\"tm\">patiromer 8.4</span> جرام. وراتنج الكالسيوم مبقى مستخدم. و <span class=\"tm\">loop diuretic</span> لو الحجم يسمح. وغسيل لو مقاوم أو <span class=\"tm\">AKI</span> أو نهائي</td></tr><tr><td><b>المراقبة</b></td><td>البوتاسيوم عند 1 و2 و4 و6 و24 ساعة، وندور على السبب: <span class=\"tm\">AKI</span>، وأدوية زي <span class=\"tm\">ACEi/ARB</span> و <span class=\"tm\">spironolactone</span> و <span class=\"tm\">trimethoprim</span> و <span class=\"tm\">heparin</span> و <span class=\"tm\">suxamethonium</span>، و <span class=\"tm\">rhabdomyolysis</span>، و <span class=\"tm\">tumour lysis</span>، وحماض، و <span class=\"tm\">adrenal insufficiency</span></td></tr></tbody></table></div>\n<h4 class=\"sh\">11.3 نقص الصوديوم</h4>\n<ul><li><b>أعراض شديدة</b> زي القيء والتشنج و <span class=\"tm\">GCS</span> 8 أو أقل وضيق قلب تنفسي: 3% <span class=\"tm\">saline</span> بجرعة 150 مل وريديا على 20 دقيقة، ونقيس الصوديوم، ويتكرر لحد 2 أو 3 مرات لحد ما الصوديوم يزيد 5 <span class=\"tm\">mmol/L</span> أو الأعراض تتحسن.</li><li><b>الحدود</b>: الزيادة 10 <span class=\"tm\">mmol/L</span> أو أقل في أول 24 ساعة، و8 أو أقل في كل 24 ساعة بعدها. وخطر <span class=\"tm\">ODS</span> عالي في الإدمان الكحولي وسوء التغذية ونقص البوتاسيوم ومرض الكبد والصوديوم 105 أو أقل، فالزيادة 8 <span class=\"tm\">mmol/L/24</span> ساعة أو أقل.</li><li><b>لو زاد أكتر من اللازم</b>: 10 <span class=\"tm\">mL/kg glucose 5</span>% على ساعة ± <span class=\"tm\">desmopressin 2</span> ميكروجرام وريديا، وقياس الصوديوم كل ساعة.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>الفحص بالترتيب</th><th>إيه اللي بيقوله</th></tr></thead><tbody><tr><td><b><span class=\"tm\">serum osmolality</span></b></td><td>أقل من 275 يعني نقص صوديوم حقيقي. وطبيعية أو عالية يعني فرط سكر الدم، والصوديوم بينزل 1.6 لـ 2.4 لكل 100 <span class=\"tm\">mg/dL glucose</span>، أو مانيتول أو نقص صوديوم كاذب</td></tr><tr><td><b><span class=\"tm\">urine osmolality</span></b></td><td>أقل من 100 يعني زيادة ماء، زي العطش النفسي أو شرب البيرة أو قلة المذاب</td></tr><tr><td><b>صوديوم البول</b></td><td>أقل من 30 يعني نقص الحجم الفعال زي الفقد الهضمي وفشل القلب والتليف. وأكتر من 30 يعني إفراز غير مناسب للهرمون المضاد للإدرار أو مدرات أو <span class=\"tm\">adrenal insufficiency</span> أو قصور غدة درقية أو فقد ملح دماغي</td></tr></tbody></table></div>\n<p><b>معادلة أدرجو-مادياس</b>: التغير في الصوديوم لكل لتر = (صوديوم المحلول − صوديوم الدم) ÷ (<span class=\"tm\">TBW</span> + 1). و <span class=\"tm\">TBW</span> = الوزن × 0.6 في الرجال، و0.5 في الستات وكبار السن من الرجال، و0.45 في كبار السن من الستات. وصوديوم المحلول: 3% = 513، و0.9% = 154، ورينجر لاكتات = 130، و <span class=\"tm\">glucose 5</span>% = صفر. ومثال: رجل 70 كيلوجرام وصوديوم 115، فلتر محلول 3% = (513 − 115) ÷ (42 + 1) = زائد 9.3 <span class=\"tm\">mmol/L</span>.</p>\n<h4 class=\"sh\">11.4 فرط الصوديوم</h4>\n<ul><li>نقص الماء الحر = <span class=\"tm\">TBW</span> × (الصوديوم ÷ 140 − 1). ومثال: رجل 70 كيلوجرام وصوديوم 160، يعني 42 × (160 ÷ 140 − 1) = 6 لتر.</li><li>ندي ماء عن طريق الفم أو <span class=\"tm\">glucose 5</span>% أو 0.45% <span class=\"tm\">saline</span>. ولو فيه نقص حجم نصلح الحجم بمحلول متساوي الأول. والمزمن أكتر من 48 ساعة ينزل بحوالي 10 لـ 12 <span class=\"tm\">mmol/L/24</span> ساعة. وفي <span class=\"tm\">diabetes insipidus</span> المركزي <span class=\"tm\">desmopressin</span>.</li></ul>\n<h4 class=\"sh\">11.5 الكالسيوم والماغنيسيوم والفوسفات</h4>\n<div class=\"tw\"><table><thead><tr><th>الاضطراب</th><th>العلاج</th></tr></thead><tbody><tr><td><b>نقص الكالسيوم</b></td><td>استخدم الكالسيوم المتأين، وطبيعته 1.1 لـ 1.3 <span class=\"tm\">mmol/L</span>، أو الكالسيوم المصحح = الكالسيوم الكلي بال<span class=\"tm\">mg/dL</span> + 0.8 × (4 − الألبومين بالجرام/دل). ولو فيه أعراض أو الكالسيوم المتأين أقل من 0.9: <span class=\"tm\">calcium gluconate 10</span>% بجرعة 10 لـ 20 مل على 10 دقائق ثم تسريب. وصحح الماغنيسيوم أولا. وفي نقل الدم الكبير بسبب السترات نخلي المتأين أكتر من 1.1</td></tr><tr><td><b>فرط الكالسيوم</b></td><td>0.9% <span class=\"tm\">saline</span> بجرعة 200 لـ 300 <span class=\"tm\">mL/h</span> والبول 100 لـ 150 <span class=\"tm\">mL/h</span>، ثم <span class=\"tm\">zoledronic acid 4</span> مجم وريديا مع تعديل في الفشل الكلوي أو <span class=\"tm\">denosumab</span> في الفشل الكلوي، و <span class=\"tm\">calcitonin 4</span> وحدة دولية/كجم كل 12 ساعة لتأثير سريع 48 ساعة، وكورتيزون في الأمراض الحبيبية والليمفوما، وغسيل لو شديد مع فشل كلوي. والفوروسيميد بس بعد تعويض الحجم</td></tr><tr><td><b>نقص الماغنيسيوم أقل من 0.7</b></td><td><span class=\"tm\">MgSO4 2</span> جرام وريديا على 15 لـ 60 دقيقة، وفي <span class=\"tm\">torsades</span> و <span class=\"tm\">eclampsia 2</span> جرام على دقيقة أو دقيقتين أو 4 جرام تحميل، وبعدها لحد 4 لـ 8 جرام/24 ساعة. و1 جرام كبريتات ماغنيسيوم = 4 ملليمول ماغنيسيوم. وتقل الجرعة في الفشل الكلوي</td></tr><tr><td><b>فرط الماغنيسيوم</b></td><td>وقف الماغنيسيوم، و <span class=\"tm\">calcium gluconate</span> لو فيه تسمم بفقد المنعكسات وبطء قلب وهبوط ضغط، وإدرار أو غسيل</td></tr><tr><td><b>نقص الفوسفات</b></td><td>المتوسط من 0.3 لـ 0.6 <span class=\"tm\">mmol/L</span> يعني 1 لـ 2 <span class=\"tm\">mg/dL</span>: 0.16 لـ 0.32 ملليمول/كجم وريديا على 4 لـ 6 ساعات. والشديد أقل من 0.3 يعني أقل من 1 <span class=\"tm\">mg/dL</span>: 0.32 لـ 0.64 ملليمول/كجم بحد أقصى حوالي 50 ملليمول على 6 لـ 12 ساعة. وبيعمل ضعف وفشل فصل وانحلال دم ونقص النتاج القلبي</td></tr></tbody></table></div>\n<p><b>متلازمة إعادة التغذية حسب <span class=\"tm\">ASPEN 2020</span></b>: نقص الفوسفات والبوتاسيوم والماغنيسيوم بعد استئناف التغذية في ناقصي التغذية والصائمين. <span class=\"tm\">thiamine 100</span> مجم قبل التغذية ويوميا لمدة 5 لـ 7 أيام، والبداية بـ 10 لـ 20 <span class=\"tm\">kcal/kg/day</span> يعني 100 لـ 150 جرام <span class=\"tm\">glucose</span>، والتقدم على 3 لـ 5 أيام، وفحص الفوسفات والبوتاسيوم والماغنيسيوم كل 12 ساعة لمدة 3 أيام.</p>",
    "questions": [
      {
        "q": "إيه أسرع وأأمن طريق لتعويض نقص بوتاسيوم خفيف مع إمكانية البلع؟",
        "opts": [
          "A. كلوريد بوتاسيوم فموي 40-80 ملليمول/يوم بجرعات مقسمة.",
          "B. أمبول وريدي غير مخفف.",
          "C. 40 ملليمول/ساعة طرفيا.",
          "D. مفيش تعويض."
        ],
        "ans": "A",
        "why": "الجدول بيقول في الخفيف بدون تغيرات رسم ومع القدرة على البلع: oral KCl 40-80 mmol/day، والفموي أأمن.",
        "others": [
          "B — ممنوع تماما.",
          "C — أعلى من الحد الطرفي.",
          "D — لازم تعويض."
        ]
      },
      {
        "q": "إيه أقصى معدل طرفي لكلوريد البوتاسيوم؟",
        "opts": [
          "A. 10 ملليمول/ساعة وتركيز 40 ملليمول/لتر أو أقل.",
          "B. 40 ملليمول/ساعة.",
          "C. 20 ملليمول/ساعة طرفيا.",
          "D. مفيش حد."
        ],
        "ans": "A",
        "why": "الجدول بيقول طرفي: أقصى 10 mmol/h وتركيز ≤40 mmol/L، والمركزي لحد 20 و40 في اضطراب النظم المهدد.",
        "others": [
          "B — ده حد قصوى للمركزي في حالات خاصة.",
          "C — 20 للمركزي.",
          "D — فيه حد."
        ]
      },
      {
        "q": "إيه أول خطوة في فرط البوتاسيوم مع تغيرات رسم؟",
        "opts": [
          "A. حماية القلب بجلوكونات الكالسيوم 10% 30 مل على 10 دقائق.",
          "B. إنسولين وجلوكوز.",
          "C. سيلكات الزركونيوم.",
          "D. غسيل فوري."
        ],
        "ans": "A",
        "why": "خطوات UKKA 2026: حماية القلب أولا، ثم نقل البوتاسيوم داخل الخلايا بالإنسولين والجلوكوز، ثم الإزالة.",
        "others": [
          "B — الخطوة التانية.",
          "C — الخطوة التالتة.",
          "D — لو مقاوم أو فشل كلوي."
        ]
      },
      {
        "q": "إيه جرعة الإنسولين والجلوكوز في فرط البوتاسيوم؟",
        "opts": [
          "A. 10 وحدات إنسولين في 25 جرام جلوكوز وريديا على 15 دقيقة.",
          "B. 50 وحدة إنسولين.",
          "C. 10 وحدات من غير جلوكوز في كل الحالات.",
          "D. 2 وحدات فقط."
        ],
        "ans": "A",
        "why": "الجدول بيقول insulin 10 units in 25 g glucose IV over 15 min، ومتابعة الجلوكوز 9 مرات لحد 6 ساعات، ولو الجلوكوز قبل العلاج أقل من 7 نضيف جلوكوز 10% 50 مل/ساعة.",
        "others": [
          "B — جرعة عالية.",
          "C — خطر نقص سكر.",
          "D — غير فعالة."
        ]
      },
      {
        "q": "إيه حدود تصحيح الصوديوم في أول 24 ساعة؟",
        "opts": [
          "A. 10 ملليمول/لتر أو أقل، و8 في كل 24 ساعة بعدها، و8 في المرضى عاليي الخطر.",
          "B. 20 ملليمول/لتر.",
          "C. مفيش حد.",
          "D. 30 ملليمول/لتر."
        ],
        "ans": "A",
        "why": "الفقرة بتقول ≤10 في أول 24 ساعة و≤8 بعدها، و≤8 في عالي الخطر لمتلازمة إزالة الميالين.",
        "others": [
          "B — أعلى من الآمن.",
          "C — فيه حد.",
          "D — خطير."
        ]
      },
      {
        "q": "إيه علاج نقص الصوديوم الشديد الأعراض؟",
        "opts": [
          "A. 150 مل محلول ملح 3% وريديا على 20 دقيقة، ويتكرر لحد 2-3 مرات لحد زيادة 5 ملليمول/لتر أو تحسن الأعراض.",
          "B. لتر محلول ملح 0.9% بسرعة.",
          "C. ماء فموي.",
          "D. مدرات."
        ],
        "ans": "A",
        "why": "الفصل بيقول severe symptoms → 150 mL 3% NaCl over 20 min، وتكرار حتى زيادة 5 أو تحسن الأعراض.",
        "others": [
          "B — مش الموصى.",
          "C — يزود النقص.",
          "D — مش العلاج هنا."
        ]
      },
      {
        "q": "إزاي بتحسب نقص الماء الحر في فرط الصوديوم؟",
        "opts": [
          "A. ماء الجسم الكلي × (الصوديوم ÷ 140 − 1).",
          "B. الوزن × 0.6.",
          "C. الصوديوم × 140.",
          "D. مفيش معادلة."
        ],
        "ans": "A",
        "why": "الفقرة بتقول Free water deficit = TBW × (Na/140 − 1)، والمثال 70 كجم وصوديوم 160 = 6 لتر.",
        "others": [
          "B — ده TBW لوحده.",
          "C — مش الصيغة.",
          "D — فيه معادلة."
        ]
      },
      {
        "q": "إيه تصحيح الكالسيوم للألبومين؟",
        "opts": [
          "A. الكالسيوم الكلي + 0.8 × (4 − الألبومين).",
          "B. الكالسيوم الكلي × 2.",
          "C. مفيش تصحيح.",
          "D. الكالسيوم − الألبومين."
        ],
        "ans": "A",
        "why": "الجدول بيقول corrected Ca = total Ca + 0.8 × (4 − albumin g/dL)، والأفضل الكالسيوم المتأين.",
        "others": [
          "B — مش الصيغة.",
          "C — فيه تصحيح.",
          "D — مش الصيغة."
        ]
      }
    ],
    "cards": [
      {
        "q": "تعويض البوتاسيوم؟",
        "a": "خفيف: فموي 40-80 ملليمول/يوم. أقل من 3 أو تغيرات رسم: وريدي طرفي أقصى 10 ملليمول/ساعة، ومركزي لحد 20 (40 في اضطراب مهدد). الهدف 3.5، و4-5 في مرضى القلب."
      },
      {
        "q": "أرقام البوتاسيوم؟",
        "a": "أمبول 15% 10 مل = 1.5 جم = 20 ملليمول. 1 جم = 13.4 ملليمول. 10 ملليمول ترفع 0.1. النقص الكلي 200-400 ملليمول. وصحح الماغنيسيوم أولا."
      },
      {
        "q": "تصنيف فرط البوتاسيوم؟",
        "a": "خفيف 5.5-5.9، متوسط 6.0-6.4، شديد 6.5 أو أكتر. رسم عاجل لو 6.0، ومونيتور مستمر لو 6.5."
      },
      {
        "q": "خطوات UKKA 2026؟",
        "a": "حماية القلب بكالسيوم، ثم نقل داخلي بإنسولين 10 وحدات في 25 جم جلوكوز، ثم إزالة بسيلكات الزركونيوم أو باتيرومر أو مدر أو غسيل، مع مراقبة البوتاسيوم 1-2-4-6-24 ساعة."
      },
      {
        "q": "أسباب فرط البوتاسيوم؟",
        "a": "AKI، ACEi/ARB، سبيرونولاكتون، تريميثوبريم، هيبارين، سوكسينيل كولين، انحلال عضلي، تحلل الورم، حماض، قصور كظري."
      },
      {
        "q": "حدود تصحيح الصوديوم؟",
        "a": "≤10 ملليمول/لتر أول 24 ساعة، و≤8 بعدها، و≤8 في عالي الخطر لمتلازمة إزالة الميالين."
      },
      {
        "q": "خطوات تقييم نقص الصوديوم؟",
        "a": "أوسمولية الدم، ثم أوسمولية البول، ثم صوديوم البول: أقل من 30 نقص حجم فعال، وأكتر من 30 SIADH أو مدرات أو قصور كظري."
      },
      {
        "q": "معادلة أدرجو-مادياس؟",
        "a": "ΔNa لكل لتر = (صوديوم المحلول − صوديوم الدم) ÷ (TBW + 1). TBW = الوزن × 0.6 رجل، 0.5 ست، 0.45 كبار السن."
      },
      {
        "q": "نقص الماغنيسيوم؟",
        "a": "كبريتات الماغنيسيوم 2 جم وريديا على 15-60 دقيقة، وفي التورساد وتسمم الحمل 2 جم على 1-2 دقيقة أو 4 جم تحميل، ثم 4-8 جم/24 ساعة. و1 جم = 4 ملليمول."
      },
      {
        "q": "متلازمة إعادة التغذية؟",
        "a": "ثيامين 100 مجم قبل التغذية و5-7 أيام، بداية 10-20 سعرة/كجم/يوم، تقدم على 3-5 أيام، وفحص PO4/K/Mg كل 12 ساعة لـ 3 أيام."
      }
    ]
  },
  {
    "id": "ch12",
    "n": 12,
    "en": "Nephrology: AKI & RRT",
    "ar": "الكلى والفشل الكلوي الحاد والاستبدال الكلوي",
    "html": "<h4 class=\"sh\">12.1 تصنيف <span class=\"tm\">KDIGO</span> للفشل الكلوي الحاد</h4>\n<div class=\"tw\"><table><thead><tr><th>الدرجة</th><th>الكرياتينين</th><th>البول</th></tr></thead><tbody><tr><td><b>1</b></td><td>1.5 لـ 1.9 مرة الأساس، خلال 7 أيام، أو زيادة 0.3 مجم/دل يعني 26.5 ميكرومول/لتر أو أكتر خلال 48 ساعة</td><td>أقل من 0.5 مل/كجم/ساعة لمدة 6 لـ 12 ساعة</td></tr><tr><td><b>2</b></td><td>2.0 لـ 2.9 مرة الأساس</td><td>أقل من 0.5 مل/كجم/ساعة لمدة 12 ساعة أو أكتر</td></tr><tr><td><b>3</b></td><td>3.0 مرة الأساس، أو 4.0 مجم/دل أو أكتر يعني 354 ميكرومول/لتر أو أكتر، أو بدء الاستبدال الكلوي</td><td>أقل من 0.3 مل/كجم/ساعة لمدة 24 ساعة أو أكتر، أو انقطاع بول 12 ساعة أو أكتر</td></tr></tbody></table></div>\n<p>ومرض الكلى الحاد يعني خلل وظيفي مستمر من 7 لـ 90 يوم. وإرشادات <span class=\"tm\">KDIGO 2026</span> كانت في مراجعة عامة لحد مايو 2026، ولحد ما تثبت معايير 2012 هي المعيار.</p>\n<h4 class=\"sh\">الوقاية والرعاية الأساسية</h4>\n<ul><li>أعد متوسط الضغط (<span class=\"tm\">MAP</span>) لـ 65 أو أكتر، والهدف الأعلى حوالي 80 لـ 85 ممكن يفيد في مرضى الضغط المزمن حسب تحليل مجموعة تجربة <span class=\"tm\">SEPSISPAM</span>.</li><li>محاليل بلورية متوازنة (<span class=\"tm\">balanced crystalloids</span>) حسب تجربة <span class=\"tm\">SMART</span>، وتجنب النشا هيدروكسي إيثيل (<span class=\"tm\">hydroxyethyl starch</span>)، وتجنب الحمل الزائد.</li><li>وقف أو عدل الأدوية السامة للكلى: مضادات الالتهاب غير الستيرويدية (<span class=\"tm\">NSAIDs</span>)، والأمينوجليكوزيدات (<span class=\"tm\">aminoglycosides</span>)، ومستوى الفانكومايسين (<span class=\"tm\">vancomycin</span>)، والصبغة (<span class=\"tm\">contrast</span>) لو ممكن، ومثبطات الإنزيم المحول ومضادات مستقبل الأنجيوتنسين (<span class=\"tm\">ACEi/ARB</span>) في المرحلة الحادة.</li><li>الصبغة: سوائل متساوية الأوسمولية في عالي الخطر، والـ <span class=\"tm\">NAC</span> والبيكربونات (<span class=\"tm\">bicarbonate</span>) مش مفيدين.</li><li>المدرات (<span class=\"tm\">diuretics</span>) مش بتعالج الفشل الكلوي الحاد (<span class=\"tm\">AKI</span>)، بس للحمل الزائد. واختبار ضغط الفوروسيميد (<span class=\"tm\">furosemide</span>) 1 لـ 1.5 مجم/كجم: بول أقل من 200 مل في ساعتين بيتوقع التقدم للدرجة التالتة.</li></ul>\n<h4 class=\"sh\">دواعي الاستبدال الكلوي (<span class=\"tm\">RRT</span>) الطارئة AEIOU</h4>\n<ul><li><b>الحماض</b> المقاوم، بدرجة حموضة أقل من 7.15 لـ 7.2.</li><li><b>الكهارل</b>: بوتاسيوم أكتر من 6 لـ 6.5 مقاوم أو بيزيد.</li><li><b>التسمم</b>: في كلمة <span class=\"tm\">SLIME</span> يعني ساليسيلات وليثيوم وإيزوبروبانول وكحولات سامة زي الميثانول والإيثيلين جليكول وميتفورمين، وكمان فالبروات والثيوفيلين.</li><li><b>الحمل الزائد</b> المقاوم للمدرات، زي الوذمة الرئوية (<span class=\"tm\">pulmonary oedema</span>).</li><li><b>اليوريميا</b>: التهاب تامور (<span class=\"tm\">pericarditis</span>) أو اعتلال دماغي (<span class=\"tm\">encephalopathy</span>) أو نزيف، واليوريا أكتر من 200 مجم/دل يعني نيتروجين يوريا الدم أكتر من 100.</li></ul>\n<h4 class=\"sh\">التوقيت والجرعة، دليل التجارب</h4>\n<p>مفيش فايدة من البداية المبكرة المسرعة من غير داعي عاجل حسب تجربتي <span class=\"tm\">STARRT-AKI 2020</span> و <span class=\"tm\">AKIKI</span>، والانتظار الزيادة بيضر حسب <span class=\"tm\">AKIKI 2</span>، فالمراقبة الحذرة بمراجعة يومية. والاستبدال المستمر (<span class=\"tm\">CRRT</span>) بجرعة سائل مصفى 20 لـ 25 مل/كجم/ساعة، وتوصف 25 لـ 30 بسبب وقت التوقف، حسب تجربتي <span class=\"tm\">RENAL</span> و <span class=\"tm\">ATN</span>. والمستمر أفضل في عدم الاستقرار الديناميكي وإصابة المخ وفشل الكبد مع ارتفاع ضغط المخ (<span class=\"tm\">raised ICP</span>)، والغسيل المتقطع (<span class=\"tm\">intermittent HD</span>) بنفس جودة البقاء في المرضى المستقرين.</p>\n<h4 class=\"sh\">نقاط الاستبدال المستمر</h4>\n<div class=\"tw\"><table><thead><tr><th>البند</th><th>النقطة</th></tr></thead><tbody><tr><td><b>مضاد التجلط</b></td><td>السترات الموضعية خط أول حسب <span class=\"tm\">KDIGO</span>. الأهداف: الكالسيوم المتأين بعد الفلتر 0.25 لـ 0.35 ملليمول/لتر، والجهازي 1.0 لـ 1.2. وتراكم السترات: نسبة الكالسيوم الكلي للمتأين أكتر من 2.5، وفجوة أنيونات متزايدة، وكالسيوم متأين نازل، في فشل الكبد والصدمة الشديدة. والهيبارين لو السترات مش ممكنة</td></tr><tr><td><b>المنفذ</b></td><td>الوداجي الأيمن أولا، ثم الفخذي، وتتجنب تحت الترقوة لأنه بيعمل ضيق</td></tr><tr><td><b>الأدوية</b></td><td>جرعات تحميل كاملة ومش تنقص بسبب الفشل الكلوي، وإعادة جرعات المضادات الحيوية حسب تخليص الاستبدال المستمر، لأن نقص الجرعة شائع، ومراقبة المستويات لو متاحة</td></tr><tr><td><b>انحلال العضلات</b></td><td>إنزيم الكرياتين كيناز أكتر من 5000 وحدة/لتر يعني سوائل متساوية الأوسمولية بكرم لهدف بول حوالي 200 لـ 300 مل/ساعة، والبيكربونات والمانيتول مش روتينيين، وراقب البوتاسيوم والكالسيوم ومتلازمة الحيز</td></tr></tbody></table></div>\n<h4 class=\"sh\">12.2 السوائل: إيه اللي جوه الكيس</h4>\n<div class=\"tw\"><table><thead><tr><th>المحلول</th><th>الصوديوم</th><th>الكلوريد</th><th>البوتاسيوم</th><th>المادة المنظمة</th><th>الاستخدام والحذر</th></tr></thead><tbody><tr><td><b>البلازما الطبيعية</b></td><td>140</td><td>100</td><td>4.5</td><td>بيكربونات 24</td><td>المرجع</td></tr><tr><td><b>ملح 0.9%</b></td><td>154</td><td>154</td><td>صفر</td><td>لا يوجد</td><td>حماض فرط كلوريد، وفشل كلوي مع الكميات الكبيرة، والمفضل في إصابة المخ وقلوية نقص الكلور</td></tr><tr><td><b>رينجر لاكتات</b></td><td>130</td><td>109</td><td>4</td><td>لاكتات 28</td><td>متوازن، وناقص الأوسمولية قليلا فممنوع في ارتفاع ضغط المخ، وآمن في فرط البوتاسيوم</td></tr><tr><td><b>بلازما-لايت 148</b></td><td>140</td><td>98</td><td>5</td><td>أسيتات 27 وجلوكونات 23</td><td>متوازن ومتساوي الأوسمولية</td></tr><tr><td><b>جلوكوز 5%</b></td><td>صفر</td><td>صفر</td><td>صفر</td><td>لا يوجد</td><td>ماء حر: في فرط الصوديوم، ويتجنب في إصابة المخ، وخطر نقص صوديوم</td></tr><tr><td><b>ملح 3%</b></td><td>513</td><td>513</td><td>صفر</td><td>لا يوجد</td><td>نقص صوديوم شديد الأعراض، وارتفاع ضغط المخ</td></tr><tr><td><b>ألبومين 4 لـ 5% أو 20%</b></td><td>حوالي 140</td><td>لا يوجد</td><td>لا يوجد</td><td>لا يوجد</td><td>في التليف الكبدي والالتهاب البريتوني التلقائي والبزل ومتلازمة الكبد الكلوي، ومش روتيني في التعفن حسب <span class=\"tm\">SSC 2026</span>، ويتجنب في إصابة المخ الرضية حسب <span class=\"tm\">SAFE-TBI</span></td></tr></tbody></table></div>\n<p><b>مراحل السوائل الأربعة ROSE</b>: الإنقاذ بجرعات في دقائق، ثم التحسين على التروية في ساعات، ثم التثبيت بالصيانة بس في أيام، ثم الإخلاء يعني إزالة الإنعاش بالمدرات (<span class=\"tm\">diuretics</span>) أو الاستبدال الكلوي (<span class=\"tm\">RRT</span>)، و <span class=\"tm\">SSC 2026</span> بقى بيقترح السحب النشط للسوائل (<span class=\"tm\">active fluid removal</span>). والصيانة: حوالي 25 لـ 30 مل/كجم/يوم ماء، وصوديوم 1 ملليمول/كجم، وبوتاسيوم 1 ملليمول/كجم، وجلوكوز 50 لـ 100 جرام/يوم. واحسب الزحف السائلي (<span class=\"tm\">fluid creep</span>) من مخففات الأدوية والغسيل، وغالبا أكتر من لتر في اليوم. وتتجنب النشا هيدروكسي إيثيل (<span class=\"tm\">hydroxyethyl starch</span>) لأنه بيزود الفشل الكلوي والوفاة.</p>",
    "questions": [
      {
        "q": "إيه معايير الدرجة 3 من KDIGO؟",
        "opts": [
          "A. 3 أضعاف الأساس أو 4.0 مجم/دل أو أكتر أو بدء الاستبدال الكلوي، أو بول أقل من 0.3 مل/كجم/ساعة 24 ساعة أو انقطاع بول 12 ساعة.",
          "B. زيادة 0.3 مجم/دل في 48 ساعة.",
          "C. 1.5 ضعف الأساس.",
          "D. 2 ضعف الأساس."
        ],
        "ans": "A",
        "why": "جدول KDIGO بيحدد الدرجة 3 بالمعايير دي، والدرجة 1 زيادة 0.3 في 48 ساعة، والدرجة 2 ضعفين لـ 2.9.",
        "others": [
          "B — دي الدرجة 1.",
          "C — دي الدرجة 1.",
          "D — دي الدرجة 2."
        ]
      },
      {
        "q": "إيه دواعي الاستبدال الكلوي الطارئة؟",
        "opts": [
          "A. AEIOU: حماض مقاوم، كهارل مقاومة، تسمم، حمل زائد مقاوم، ويوريميا.",
          "B. كل مريض فشل كلوي.",
          "C. زيادة الكرياتينين فقط.",
          "D. قلة البول فقط."
        ],
        "ans": "A",
        "why": "الفصل بيجمعها في AEIOU: Acidosis، Electrolytes، Intoxication، Overload، Uraemia.",
        "others": [
          "B — مش كل مريض.",
          "C — مش داعي لوحده.",
          "D — مش داعي لوحده."
        ]
      },
      {
        "q": "إيه موقف بدء الاستبدال المبكر؟",
        "opts": [
          "A. مفيش فايدة من البداية المسرعة من غير داعي عاجل حسب STARRT-AKI وAKIKI، والانتظار الزيادة بيضر حسب AKIKI 2، فالمراقبة الحذرة.",
          "B. لازم يبدأ فورا لكل مريض.",
          "C. يتأجل أسبوع.",
          "D. مفيش دليل."
        ],
        "ans": "A",
        "why": "الفقرة بتجمع الدليل ده: لا فائدة من accelerated early start، والتأخير الزائد ضرر، فwatchful waiting بمراجعة يومية.",
        "others": [
          "B — مش مدعوم.",
          "C — خطر.",
          "D — فيه دليل واضح."
        ]
      },
      {
        "q": "إيه هدف الكالسيوم المتأين بعد الفلتر في السترات الموضعية؟",
        "opts": [
          "A. 0.25-0.35 ملليمول/لتر، والجهازي 1.0-1.2.",
          "B. 1.0-1.2 بعد الفلتر.",
          "C. 0.1 ملليمول/لتر.",
          "D. مفيش هدف."
        ],
        "ans": "A",
        "why": "الجدول بيقول post-filter iCa 0.25-0.35 mmol/L، وsystemic iCa 1.0-1.2.",
        "others": [
          "B — دي القيمة الجهازية.",
          "C — أقل بكتير.",
          "D — فيه هدف."
        ]
      },
      {
        "q": "إيه علامة تراكم السترات؟",
        "opts": [
          "A. نسبة الكالسيوم الكلي للمتأين أكتر من 2.5، وفجوة أنيونات متزايدة، وكالسيوم متأين نازل.",
          "B. ارتفاع البوتاسيوم.",
          "C. نقص الصوديوم.",
          "D. ارتفاع الماغنيسيوم."
        ],
        "ans": "A",
        "why": "الجدول بيقول citrate accumulation: total/ionised Ca ratio >2.5، ↑ anion gap، falling iCa، في فشل الكبد والصدمة الشديدة.",
        "others": [
          "B — مش العلامة المذكورة.",
          "C — مش العلامة.",
          "D — مش العلامة."
        ]
      },
      {
        "q": "إيه المنفذ المفضل للاستبدال الكلوي؟",
        "opts": [
          "A. الوداجي الأيمن أولا ثم الفخذي، وتتجنب تحت الترقوة.",
          "B. تحت الترقوة أولا.",
          "C. الطرف العلوي فقط.",
          "D. مفيش تفضيل."
        ],
        "ans": "A",
        "why": "الجدول بيقول right internal jugular first، ثم femoral، وتتجنب subclavian بسبب الضيق.",
        "others": [
          "B — تتجنب.",
          "C — مش الخيار المذكور.",
          "D — فيه تفضيل واضح."
        ]
      },
      {
        "q": "إيه علامة انحلال العضلات اللي تستدعي سوائل بكرم؟",
        "opts": [
          "A. إنزيم الكرياتين كيناز أكتر من 5000 وحدة/لتر، مع سوائل لهدف بول 200-300 مل/ساعة.",
          "B. الميوجلوبين طبيعي.",
          "C. البوتاسيوم طبيعي.",
          "D. مفيش علامة."
        ],
        "ans": "A",
        "why": "الجدول بيقول CK >5000 U/L → early generous isotonic fluid to urine ~200-300 mL/h، ومش روتيني بيكربونات أو مانيتول.",
        "others": [
          "B — مش المذكور.",
          "C — مش المذكور.",
          "D — فيه علامة."
        ]
      },
      {
        "q": "إيه مكونات الصيانة اليومية؟",
        "opts": [
          "A. 25-30 مل/كجم/يوم ماء، وصوديوم 1 ملليمول/كجم، وبوتاسيوم 1 ملليمول/كجم، وجلوكوز 50-100 جرام.",
          "B. 100 مل/كجم/يوم.",
          "C. ماء بس.",
          "D. ملح بس."
        ],
        "ans": "A",
        "why": "الفقرة بتحدد الصيانة كده، وتضيف حساب fluid creep من مخففات الأدوية والغسيل.",
        "others": [
          "B — أعلى بكتير.",
          "C — ناقص.",
          "D — ناقص."
        ]
      }
    ],
    "cards": [
      {
        "q": "KDIGO للفشل الكلوي الحاد؟",
        "a": "1: 1.5-1.9× الأساس أو +0.3 في 48 ساعة، بول أقل من 0.5 لـ 6-12 ساعة. 2: 2-2.9×، بول أقل من 0.5 لـ 12 ساعة. 3: 3× أو 4 مجم/دل أو RRT، بول أقل من 0.3 لـ 24 ساعة أو انقطاع 12 ساعة."
      },
      {
        "q": "الوقاية في الفشل الكلوي الحاد؟",
        "a": "MAP 65 أو أكتر (80-85 قد يفيد في ضغط مزمن)، بلوري متوازن، تجنب النشا والحمل الزائد، ووقف nephrotoxins، والمدرات للحمل الزائد بس."
      },
      {
        "q": "AEIOU؟",
        "a": "Acidosis مقاوم، Electrolytes (K أكتر من 6-6.5)، Intoxication (SLIME)، Overload مقاوم، Uraemia (يوريا أكتر من 200)."
      },
      {
        "q": "SLIME؟",
        "a": "Salicylates، Lithium، Isopropanol، Methanol، Ethylene glycol، وميتفورمين، وكمان فالبروات والثيوفيلين."
      },
      {
        "q": "توقيت وجرعة RRT؟",
        "a": "مفيش فايدة من البداية المسرعة (STARRT-AKI, AKIKI)، والتأخير الزائد ضرر (AKIKI 2). CRRT بجرعة سائل مصفى 20-25 مل/كجم/ساعة (توصف 25-30)."
      },
      {
        "q": "CRRT: مضاد التجلط؟",
        "a": "سترات موضعية أولا، iCa بعد الفلتر 0.25-0.35 والجهازي 1.0-1.2. التراكم: نسبة الكالسيوم الكلي/المتأين أكتر من 2.5 وفجوة أنيونات متزايدة."
      },
      {
        "q": "الأدوية في CRRT؟",
        "a": "جرعات تحميل كاملة، وإعادة جرعات المضادات حسب التخليص، لأن نقص الجرعة شائع، مع مراقبة المستويات."
      },
      {
        "q": "تركيب المحاليل؟",
        "a": "ملح 0.9%: Na 154/Cl 154. رينجر لاكتات: 130/109/K 4/لاكتات 28. بلازما-لايت: 140/98/K 5. جلوكوز 5%: ماء حر. ملح 3%: 513."
      },
      {
        "q": "مراحل ROSE؟",
        "a": "Rescue، Optimisation، Stabilisation، Evacuation (سحب سوائل نشط)."
      },
      {
        "q": "الصيانة اليومية؟",
        "a": "25-30 مل/كجم/يوم ماء، صوديوم 1 ملليمول/كجم، بوتاسيوم 1 ملليمول/كجم، جلوكوز 50-100 جم، مع حساب fluid creep وتجنب النشا."
      }
    ]
  },
  {
    "id": "ch13",
    "n": 13,
    "en": "Hepatology in ICU",
    "ar": "الكبد في العناية المركزة",
    "html": "<p><i><span class=\"tm\">Baveno VII 2022</span> · <span class=\"tm\">Baveno VIII 2026</span> · <span class=\"tm\">EASL</span> تليف كبدي متكافئ 2018 · <span class=\"tm\">EASL ACLF 2023</span> · <span class=\"tm\">EASL HE 2022</span></i></p>\n<h4 class=\"sh\">13.1 نزيف دوالي المريء الحاد</h4>\n<div class=\"tw\"><table><thead><tr><th>الخطوة</th><th>إيه اللي تعمله</th></tr></thead><tbody><tr><td><b>الإنعاش</b></td><td>حماية مجرى الهواء، وتنبيب لو نزيف ضخم أو اعتلال دماغي كبدي. نقل دم مقيّد: <span class=\"tm\">Hb</span> 7 يعني الهدف 7 لـ 8 جم/دل، لأن النقل الزائد بيرفع ضغط الباب. ممنوع <span class=\"tm\">FFP</span> لتصحيح <span class=\"tm\">INR</span>، لأن <span class=\"tm\">INR</span> مش بيعكس خطر النزيف في التليف الكبدي. ومفيش <span class=\"tm\">rFVIIa</span> أو <span class=\"tm\">TXA</span> روتيني: تجربة <span class=\"tm\">HALT-IT</span> مفيش فايدة وزودت <span class=\"tm\">VTE</span>.</td></tr><tr><td><b>دواء وعائي</b> يبدأ قبل المنظار، 2 لـ 5 أيام</td><td>تيرليبريسين 2 مجم وريد كل 4 ساعات لمدة 24 لـ 48 ساعة، ثم 1 مجم كل 4 ساعات. أو أوكتريوتيد 50 ميكروجرام بلعة ثم 50 ميكروجرام/ساعة. أو سوماتوستاتين 250 ميكروجرام بلعة ثم 250 لـ 500 ميكروجرام/ساعة.</td></tr><tr><td><b>مضاد حيوي وقائي</b></td><td>سيفترياكسون 1 جم كل 24 ساعة لحد 7 أيام: بيقلل العدوى والنزيف المتكرر والوفاة.</td></tr><tr><td><b>المنظار</b></td><td>خلال 12 ساعة، وأسرع لو غير مستقر. إريثروميسين 250 مجم وريد قبل 30 لـ 120 دقيقة لتفريغ المعدة. <span class=\"tm\">EVL</span> رباط دوالي للمريء، وغراء سيانوأكريليت للمعدة في <span class=\"tm\">GOV2</span> و <span class=\"tm\">IGV1</span>.</td></tr><tr><td><b><span class=\"tm\">TIPS</span> استباقي</b></td><td>خلال 72 ساعة، والأفضل أقل من 24 ساعة، في <span class=\"tm\">Child C 10-13</span> أو <span class=\"tm\">Child B 8-9</span> مع نزيف نشط في المنظار، أو <span class=\"tm\">HVPG</span> أكتر من 20 مم زئبق.</td></tr><tr><td><b>الإنقاذ</b></td><td>نزيف غير مسيطر يعني بالون تامبونيد <span class=\"tm\">Sengstaken-Blakemore</span> بحد أقصى 24 ساعة، أو دعامة مريء ذاتية التوسع كجسر لـ <span class=\"tm\">TIPS</span> إنقاذي.</td></tr><tr><td><b>كمان</b></td><td>لاكتولوز وريفاكسيمين لمنع اعتلال الدماغ الكبدي. وإعادة <span class=\"tm\">NSBB</span> يعني كارفيديلول أو بروبرانولول مع <span class=\"tm\">EVL</span> للوقاية الثانوية.</td></tr></tbody></table></div>\n<p>و <span class=\"tm\">Baveno VIII</span> المنشور في <span class=\"tm\">J Hepatol</span> أغسطس 2026 بيطور تقسيم الخطر، بوزن أكبر لصلابة الكبد والاختبارات غير الجائحة، وكارفيديلول للوقاية. والأرقام اللي فوق تابعة لـ <span class=\"tm\">Baveno VII</span>، فراجع أي تفصيلة في <span class=\"tm\">Baveno VIII</span>.</p>\n<h4 class=\"sh\">13.2 اعتلال الدماغ الكبدي <span class=\"tm\">HE</span> حسب <span class=\"tm\">EASL 2022</span></h4>\n<ul><li>تصنيف <span class=\"tm\">West Haven</span>: الدرجة I تشوش خفيف لحد IV غيبوبة. والدرجة III وIV تعني حماية مجرى الهواء، وتنبيب لو <span class=\"tm\">GCS</span> أقل من أو يساوي 8.</li><li>دوّر على المحفز: عدوى أو <span class=\"tm\">SBP</span>، نزيف هضمي، إمساك، نقص بوتاسيوم أو قلاء، جفاف، مهدئات، <span class=\"tm\">TIPS</span>، نقص سكر الدم.</li><li>الأمونيا تساعد في استبعاد الاعتلال لو طبيعية، بس مش بتوجه التصنيف.</li><li>لاكتولوز 25 لـ 30 مل كل 1 لـ 2 ساعة لحد 2 براز لين، ثم عاير على 2 لـ 3 براز لين في اليوم. وحقنة شرجية لو مش قادر ياخد فموي.</li><li>ريفاكسيمين 550 مجم مرتين يوميا بعد النكسة، يعني وقاية ثانوية.</li><li>ممنوع تقييد البروتين: 1.2 لـ 1.5 جم/كجم/يوم بروتين، و35 كيلو كالوري/كجم، ووجبة خفيفة متأخرة ليلا.</li></ul>\n<h4 class=\"sh\">13.3 <span class=\"tm\">SBP</span> و <span class=\"tm\">HRS-AKI</span> و <span class=\"tm\">ACLF</span></h4>\n<div class=\"tw\"><table><thead><tr><th>المشكلة</th><th>النقاط الأساسية</th></tr></thead><tbody><tr><td><b><span class=\"tm\">SBP</span></b> التهاب بريتوني تلقائي</td><td>بزل تشخيصي لكل مريض تليف كبدي يدخل بتجمع سوائل. <span class=\"tm\">PMN</span> في السائل البريتوني 250 خلية/مم3 أو أكتر. مجتمعي: سيفوتاكسيم أو سيفترياكسون. مكتسب من المستشفى أو تعفني: بيبراسيلين-تازوباكتام أو ميروبينيم، مع أو بدون تغطية <span class=\"tm\">MDR</span>. ألبومين 1.5 جم/كجم يوم 1 و1 جم/كجم يوم 3، لأنه بيمنع <span class=\"tm\">HRS</span> وبيقلل الوفاة. وبزل كبير أكتر من 5 لتر يعني ألبومين 8 جم لكل لتر مسحوب.</td></tr><tr><td><b><span class=\"tm\">HRS-AKI</span></b> متلازمة الكبد الكلوي</td><td>تليف كبدي مع تجمع سوائل و <span class=\"tm\">AKI</span> حسب معايير <span class=\"tm\">ICA</span>، بدون صدمة، بدون أدوية سامة للكلى، بدون مرض كلوي بنيوي، وبدون استجابة لـ 2 يوم إيقاف مدرات مع ألبومين 1 جم/كجم/يوم بحد أقصى 100 جم. العلاج: تيرليبريسين 1 مجم كل 4 لـ 6 ساعات، أو مستمر 2 مجم/يوم لحد 12 مجم/يوم، مع ألبومين 20 لـ 40 جم/يوم. ونورأدرينالين 0.5 لـ 3 مجم/ساعة في العناية لو التيرليبريسين مش ممكن. راقب الفشل التنفسي والحمل الزائد مع التيرليبريسين، ويتجنب لو <span class=\"tm\">SpO2</span> أقل من 90% أو <span class=\"tm\">ACLF-3</span>. والحل النهائي زرع كبد.</td></tr><tr><td><b><span class=\"tm\">ACLF</span></b> فشل كبدي حاد على مزمن</td><td>تصنيف <span class=\"tm\">EASL-CLIF</span> بفشل الأعضاء: كبد، كلى، مخ، تجلط، دورة دموية، رئتين. <span class=\"tm\">ACLF-1</span>: فشل كلوي واحد، أو فشل عضو واحد غير الكلى مع كرياتينين 1.5 لـ 1.9 أو اعتلال دماغي درجة I لـ II. و <span class=\"tm\">ACLF-2</span>: فشلين. و <span class=\"tm\">ACLF-3</span>: 3 أو أكتر، ووفاة 28 يوم أكتر من 70%. دعم عناية كاملة، وعالج المحفز، وتقييم زرع مبكر. وأعد التقييم يوم 3 لـ 7: 4 فشل أعضاء أو أكتر، أو <span class=\"tm\">CLIF-C ACLF</span> أكتر من 70 بعد 3 لـ 7 أيام، يعني عدم جدوى بدون زرع.</td></tr></tbody></table></div>\n<h4 class=\"sh\">13.4 فشل الكبد الحاد <span class=\"tm\">ALF</span></h4>\n<ul><li>اعتلال تجلط ب<span class=\"tm\">INR</span> 1.5 أو أكتر، مع اعتلال دماغي، وبدون تليف كبدي سابق، ومدة المرض أقل من 26 أسبوع.</li><li><span class=\"tm\">NAC</span> للباراسيتامول، بنظام 21 ساعة أو <span class=\"tm\">SNAP 12</span> ساعة، وبيفيد كمان في <span class=\"tm\">ALF</span> غير الباراسيتامول في الدرجات المبكرة.</li><li>خطر ارتفاع ضغط المخ لو الأمونيا أكتر من 150 لـ 200 ميكرومول/لتر، أو اعتلال دماغي درجة III لـ IV: رأس 30 درجة، وصوديوم 145 لـ 155 بملح مركز، و <span class=\"tm\">PaCO2</span> 35 لـ 40، وتجنب الحمى. و <span class=\"tm\">CRRT</span> مبكر لخفض الأمونيا.</li></ul>\n<h4 class=\"sh\">معايير <span class=\"tm\">King's College</span> للترشيح للزرع</h4>\n<div class=\"tw\"><table><thead><tr><th>السبب</th><th>المعايير</th></tr></thead><tbody><tr><td><b>باراسيتامول</b></td><td>حموضة شريانية <span class=\"tm\">pH</span> أقل من 7.30 بعد السوائل، أو الثلاثة كلهم: <span class=\"tm\">INR</span> أكتر من 6.5، وكرياتينين أكتر من 3.4 مجم/دل يعني 300 ميكرومول/لتر، واعتلال دماغي درجة III لـ IV. واللاكتات أكتر من 3.5 عند 4 ساعات أو أكتر من 3.0 بعد السوائل بتضيف.</td></tr><tr><td><b>غير باراسيتامول</b></td><td><span class=\"tm\">INR</span> أكتر من 6.5، أو أي 3 من: عمر أقل من 10 أو أكتر من 40، سبب غير A وغير B أو دواء أو ويلسون، يرقان لـ اعتلال دماغي أكتر من 7 أيام، <span class=\"tm\">INR</span> أكتر من 3.5، بيليروبين أكتر من 17.5 مجم/دل يعني 300 ميكرومول/لتر.</td></tr></tbody></table></div>\n<h4 class=\"sh\">13.5 نزيف هضمي علوي غير دوالي حسب <span class=\"tm\">ACG 2021</span> و <span class=\"tm\">ESGE 2021</span></h4>\n<ul><li>إنعاش، ونقل مقيّد: <span class=\"tm\">Hb</span> أقل من 7 والهدف 7 لـ 9. وأقل من 8 والهدف 10 أو أكتر لو مرض قلبي وعائي.</li><li>درجة الخطر <span class=\"tm\">Glasgow-Blatchford</span>: من 0 لـ 1 خطر منخفض جدا ويصلح خارجي. والمنظار خلال 24 ساعة، والعاجل أقل من 12 ساعة مش بيحسن البقاء إلا لو غير مستقر.</li><li><span class=\"tm\">PPI</span> وريد قبل المنظار مقبول، وإريثروميسين 250 مجم قبل المنظار.</li><li>علامات خطر عالية يعني نزيف نشط أو وعاء مرئي أو جلطة ملتصقة: علاج بالمنظار، ثم <span class=\"tm\">PPI</span> بجرعة عالية، 80 مجم بلعة و8 مجم/ساعة، أو 40 مجم مرتين يوميا متقطع، لمدة 72 ساعة.</li><li>نزيف متكرر يعني منظار تاني، والفشل يعني تصوير تداخلي أو جراحة.</li><li><span class=\"tm\">TXA</span> مش موصى به حسب <span class=\"tm\">HALT-IT</span>. وأعد مضادات التجلط مبكرا، حوالي 7 أيام، لو الدواعي قوية.</li></ul>\n<h4 class=\"sh\">13.6 التهاب البنكرياس الحاد حسب <span class=\"tm\">ACG 2024</span></h4>\n<div class=\"tw\"><table><thead><tr><th>البند</th><th>النقطة</th></tr></thead><tbody><tr><td><b>التشخيص</b></td><td>2 من 3: ألم مميز، وليباز أو أميلاز أكتر من 3 أضعاف الحد الأعلى، وتصوير. والـ <span class=\"tm\">CT</span> بس لو التشخيص غير واضح أو بعد 72 لـ 96 ساعة للمضاعفات.</td></tr><tr><td><b>الشدة</b> تصنيف <span class=\"tm\">Atlanta</span> المعدل</td><td>خفيف: بدون فشل أعضاء. متوسط الشدة: فشل عضو عابر أقل من 48 ساعة أو مضاعفات موضعية. شديد: فشل عضو مستمر أكتر من 48 ساعة، و <span class=\"tm\">Marshall</span> المعدل 2 أو أكتر.</td></tr><tr><td><b>السوائل</b></td><td>معتدلة وموجهة بهدف، رينجر لاكتات: مثلا 1.5 مل/كجم/ساعة، وبلعة 10 مل/كجم بس لو نقص حجم. والسوائل العدوانية زودت الحمل الزائد بدون فايدة حسب تجربة <span class=\"tm\">WATERFALL</span>. وأعد التقييم عند 12 و24 و48 و72 ساعة.</td></tr><tr><td><b>التغذية</b></td><td>تغذية فموية مبكرة خلال 24 لـ 48 ساعة في الخفيف. ومعوي، أنفي معدي أو أنفي صائمي، قبل الوريدي في الشديد.</td></tr><tr><td><b>المضادات الحيوية</b></td><td>مفيش مضاد وقائي في التنكرز. يتعطى بس للتنكرز المصاب المؤكد أو المشتبه، يعني غاز على الـ <span class=\"tm\">CT</span> أو تعفن: كاربابينيم أو كينولون مع ميترونيدازول.</td></tr><tr><td><b>حصوات المرارة</b></td><td><span class=\"tm\">ERCP</span> خلال 24 ساعة فقط لو التهاب قنوات صفراوية. واستئصال المرارة في نفس الدخول في التهاب البنكرياس الحصوي الخفيف.</td></tr><tr><td><b>التنكرز المصاب</b></td><td>خطوة بخطوة: تأجيل التدخل 4 أسابيع أو أكتر لحد ما يتغلف، وتصريف بالمنظار أو جلدي قبل إزالة النخر.</td></tr></tbody></table></div>\n<h4 class=\"sh\">متلازمة الحيز البطني حسب <span class=\"tm\">WSACS 2013</span></h4>\n<p>ارتفاع ضغط داخل البطن <span class=\"tm\">IAH</span> يعني ضغط 12 مم زئبق أو أكتر، بقياس ضغط المثانة، 25 مل ملح، في نهاية الشهيق، والمريض مستلقي، والصفر عند خط منتصف الإبط. ومتلازمة الحيز البطني <span class=\"tm\">ACS</span> يعني ضغط أكتر من 20 مع فشل عضو جديد. والعلاج: تفريغ أنفي معدي وشرجي، وتهدئة مع أو بدون حاصرات عصبية عضلية، وتجنب ميزان سوائل موجب، وتصريف السوائل، وفتح بطن مضغوط لو مقاوم. وضغط التروية البطني <span class=\"tm\">APP</span> يعني <span class=\"tm\">MAP</span> ناقص <span class=\"tm\">IAP</span>، والهدف 60 أو أكتر.</p>",
    "questions": [
      {
        "q": "إيه هدف نقل الدم في نزيف الدوالي الحاد، وليه؟",
        "opts": [
          "A. Hb 7 والهدف 7-8 جم/دل، لأن النقل الزائد بيرفع ضغط الباب.",
          "B. الهدف 10 جم/دل.",
          "C. نقل دم كامل.",
          "D. مفيش نقل."
        ],
        "ans": "A",
        "why": "الجدول بيقول restrictive transfusion: Hb 7 → target 7-8 g/dL، وover-transfusion raises portal pressure.",
        "others": [
          "B — ده نقل زائد.",
          "C — مش مطلوب.",
          "D — النقل مطلوب بس مقيّد."
        ]
      },
      {
        "q": "هل تصحح INR بـ FFP في التليف الكبدي قبل المنظار؟",
        "opts": [
          "A. لا، INR مش بيعكس خطر النزيف في التليف الكبدي.",
          "B. أيوه، لازم INR طبيعي.",
          "C. أيوه مع rFVIIa.",
          "D. TXA بدل FFP."
        ],
        "ans": "A",
        "why": "النص صريح: Don't use FFP to correct INR (INR doesn't reflect bleeding risk in cirrhosis)، ومفيش rFVIIa أو TXA روتيني حسب HALT-IT.",
        "others": [
          "B — مش صح.",
          "C — مش روتيني.",
          "D — HALT-IT: مفيش فايدة وزود VTE."
        ]
      },
      {
        "q": "إيه توقيت TIPS الاستباقي ومين يستحقه؟",
        "opts": [
          "A. خلال 72 ساعة والأفضل أقل من 24، في Child C 10-13 أو Child B 8-9 مع نزيف نشط، أو HVPG أكتر من 20.",
          "B. بعد أسبوع لكل المرضى.",
          "C. في Child A بس.",
          "D. مفيش TIPS."
        ],
        "ans": "A",
        "why": "الجدول بيحدد within 72 h (ideally <24 h) في Child C 10-13 أو Child B 8-9 مع نزيف نشط أو HVPG >20.",
        "others": [
          "B — متأخر.",
          "C — مش المجموعة.",
          "D — موجود كخيار استباقي وإنقاذي."
        ]
      },
      {
        "q": "جرعة الألبومين في SBP؟",
        "opts": [
          "A. 1.5 جم/كجم يوم 1 و1 جم/كجم يوم 3، وبيمنع HRS ويقلل الوفاة.",
          "B. 1 جم/كجم يوم 1 بس.",
          "C. 20 جم مرة واحدة.",
          "D. مفيش ألبومين."
        ],
        "ans": "A",
        "why": "الجدول: Albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 (prevents HRS, ↓ mortality).",
        "others": [
          "B — ناقص.",
          "C — مش الجرعة.",
          "D — الألبومين أساسي."
        ]
      },
      {
        "q": "إيه معايير King's College للباراسيتامول؟",
        "opts": [
          "A. pH شرياني أقل من 7.30 بعد السوائل، أو INR أكتر من 6.5 وكرياتينين أكتر من 3.4 واعتلال دماغي III-IV.",
          "B. INR أكتر من 1.5 بس.",
          "C. بيليروبين أكتر من 3.",
          "D. الأمونيا أكتر من 100."
        ],
        "ans": "A",
        "why": "الجدول: arterial pH <7.30 (after fluids) أو الثلاثة كلهم: INR >6.5 + creatinine >3.4 + grade III-IV HE.",
        "others": [
          "B — ده تعريف ALF نفسه.",
          "C — مش معيار.",
          "D — الأمونيا بتوجه خطر ضغط المخ."
        ]
      }
    ],
    "cards": [
      {
        "q": "تيرليبريسين في نزيف الدوالي؟",
        "a": "2 مجم وريد كل 4 ساعات 24-48 ساعة، ثم 1 مجم كل 4 ساعات. أو أوكتريوتيد 50 ميكروجرام بلعة ثم 50 ميكروجرام/ساعة."
      },
      {
        "q": "مضاد حيوي وقائي في نزيف الدوالي؟",
        "a": "سيفترياكسون 1 جم/24 ساعة لحد 7 أيام، بيقلل العدوى والنزيف المتكرر والوفاة."
      },
      {
        "q": "المنظار في نزيف الدوالي؟",
        "a": "خلال 12 ساعة، وأسرع لو غير مستقر. إريثروميسين 250 مجم وريد قبل 30-120 دقيقة. EVL للمريء وغراء للمعدة."
      },
      {
        "q": "علاج HE؟",
        "a": "لاكتولوز 25-30 مل كل 1-2 ساعة لحد 2 براز لين ثم 2-3/يوم. ريفاكسيمين 550 مجم مرتين يوميا بعد النكسة. ممنوع تقييد البروتين: 1.2-1.5 جم/كجم/يوم."
      },
      {
        "q": "تشخيص SBP؟",
        "a": "بزل تشخيصي لكل مريض تليف كبدي بتجمع سوائل. PMN 250 خلية/مم3 أو أكتر."
      },
      {
        "q": "HRS-AKI: العلاج؟",
        "a": "تيرليبريسين 1 مجم كل 4-6 ساعات أو 2 مجم/يوم مستمر لحد 12، مع ألبومين 20-40 جم/يوم. نورأدرينالين 0.5-3 مجم/ساعة بديل في العناية."
      },
      {
        "q": "ACLF-3؟",
        "a": "3 فشل أعضاء أو أكتر، ووفاة 28 يوم أكتر من 70%. 4 فشل أو CLIF-C ACLF أكتر من 70 بعد 3-7 أيام يعني عدم جدوى بدون زرع."
      },
      {
        "q": "ALF: تعريف؟",
        "a": "INR 1.5 أو أكتر مع اعتلال دماغي، بدون تليف كبدي سابق، ومدة المرض أقل من 26 أسبوع."
      },
      {
        "q": "UGIB غير دوالي: PPI بعد المنظار؟",
        "a": "علامات خطر عالية: 80 مجم بلعة و8 مجم/ساعة، أو 40 مجم مرتين يوميا، لمدة 72 ساعة. وTXA مش موصى به."
      },
      {
        "q": "التهاب بنكرياس حاد: السوائل والتغذية؟",
        "a": "رينجر لاكتات معتدل وموجه بهدف، مثلا 1.5 مل/كجم/ساعة، وبلعة 10 مل/كجم بس لو نقص حجم. تغذية فموية مبكرة 24-48 ساعة، ومعوي قبل الوريدي في الشديد."
      }
    ]
  },
  {
    "id": "ch14",
    "n": 14,
    "en": "Infectious diseases in ICU",
    "ar": "الأمراض المعدية في العناية المركزة",
    "html": "<p><i><span class=\"tm\">IDSA/ATS HAP-VAP 2016</span> · <span class=\"tm\">ERS/ESICM/ESCMID/ALAT 2017</span> و <span class=\"tm\">severe CAP 2023</span> · <span class=\"tm\">IDSA candidiasis 2016</span> · <span class=\"tm\">IDSA/SHEA C. difficile 2021</span> · <span class=\"tm\">SCCM corticosteroids 2024</span></i></p>\n<h4 class=\"sh\">14.1 الالتهاب الرئوي</h4>\n<div class=\"tw\"><table><thead><tr><th>النوع</th><th>العلاج التجريبي والنقاط المهمة</th></tr></thead><tbody><tr><td><b><span class=\"tm\">Severe CAP</span></b> التهاب رئوي مجتمعي شديد</td><td>بيتا-لاكتام، سيفترياكسون 2 جم/يوم أو أموكسيسيلين-كلافولانيت، مع ماكروليد، أزيثرومايسين 500 مجم/يوم. أو بيتا-لاكتام مع فلوروكينولون تنفسي. وتضيف تغطية <span class=\"tm\">MRSA</span> أو <span class=\"tm\">Pseudomonas</span> بس لو فيه عوامل خطر. وهيدروكورتيزون 200 مجم/يوم، 4 لـ 8 أيام ثم تقليل تدريجي، موصى به في <span class=\"tm\">severe CAP</span> حسب إرشادات <span class=\"tm\">SCCM 2024</span> بعد تجربة <span class=\"tm\">CAPE COD</span>، و <span class=\"tm\">ERS/ESICM 2023</span> بتقوله لو فيه صدمة. ومش في التهاب رئوي بالإنفلونزا. والمدة عادة 5 لـ 7 أيام.</td></tr><tr><td><b><span class=\"tm\">HAP/VAP</span></b> التهاب رئوي مكتسب من المستشفى أو المنفسة</td><td>الـ <span class=\"tm\">VAP</span> يعني التهاب رئوي بعد 48 ساعة من التنبيب. التجريبي: بيتا-لاكتام مضاد للـ <span class=\"tm\">Pseudomonas</span>، يعني بيبراسيلين-تازوباكتام أو سيفيبيم أو ميروبينيم. وتضيف تغطية <span class=\"tm\">MRSA</span>، فانكومايسين أو لينيزوليد، لو فيه مضادات حيوية وريدية في آخر 90 يوم، أو نسبة <span class=\"tm\">MRSA</span> في الوحدة أكتر من 10 لـ 20%. واتنين مضاد للـ <span class=\"tm\">Pseudomonas</span> بس في الصدمة التعفنية أو خطر <span class=\"tm\">MDR</span> عالي أو مقاومة الوحدة أكتر من 10%. وخذ مزرعة من إفرازات الجهاز التنفسي السفلي، والغير باضع مقبول. والمدة 7 أيام.</td></tr><tr><td><b>منع <span class=\"tm\">VAP</span></b></td><td>رأس السرير 30 لـ 45 درجة، و <span class=\"tm\">SAT/SBT</span> يومي، وأنابيب شفط تحت المزمار، وضغط الكاف 20 لـ 30 سم ماء، وعناية فموية بدون كلورهيكسيدين روتيني، وتجنب النقل وتغيير الدوائر من غير داعي، وتنبيب فك مبكر.</td></tr></tbody></table></div>\n<h4 class=\"sh\">14.2 العدوى في الدم والخطوط</h4>\n<ul><li><b><span class=\"tm\">CRBSI</span></b> عدوى الدم المرتبطة بالقسطرة: مزارع متزاوجة من الخط ومن الطرف. وفرق وقت الإيجابية اتنين ساعة أو أكتر بيرجح الخط. وتشيل القسطرة في <span class=\"tm\">S. aureus</span> و <span class=\"tm\">Pseudomonas</span> و <span class=\"tm\">Candida</span> والميكوباكتيريا وعدوى النفق أو الجيب والصدمة التعفنية أو البكتيريميا المستمرة أكتر من 72 ساعة.</li><li><b><span class=\"tm\">S. aureus</span></b> في الدم: استشارة أمراض معدية دايما، ومزارع متكررة كل 24 لـ 48 ساعة، وإيكو، و <span class=\"tm\">TOE</span> لو خطر عالي، وضبط المصدر. و <span class=\"tm\">MSSA</span>: سيفازولين أو بنسلين مضاد للستافيلو، وهو أحسن من الفانكومايسين. و <span class=\"tm\">MRSA</span>: فانكومايسين أو دابتوميسين. والغير معقد 14 يوم أو أكتر من أول مزرعة سلبية، والمعقد 4 لـ 6 أسابيع.</li><li>البكتيريميا سالبة الجرام: 7 أيام زي 14 يوم في المرضى المستقرين مع ضبط المصدر حسب تجربة <span class=\"tm\">BALANCE</span> في <span class=\"tm\">NEJM 2025</span>.</li></ul>\n<h4 class=\"sh\">14.3 الفطريات و <span class=\"tm\">C. difficile</span> والجهاز العصبي</h4>\n<div class=\"tw\"><table><thead><tr><th>العدوى</th><th>العلاج</th></tr></thead><tbody><tr><td><b><span class=\"tm\">Candidaemia</span></b></td><td>إكينوكاندين أولا: كاسبوفونجين 70 مجم ثم 50 مجم/يوم، أو ميكافونجين 100 مجم/يوم، أو أنيدولافونجين 200 ثم 100 مجم/يوم، وريزافونجين أسبوعي أحدث. والتقليل لـ فلوكونازول، تحميل 800 مجم ثم 400 مجم/يوم، لما يستقر والحساسية تسمح. وتشيل الـ <span class=\"tm\">CVC</span>، وفحص عين، وإيكو لو مستمرة. والعلاج 14 يوم بعد أول مزرعة دم سلبية. والكانديدا في البلغم يعني تعمر ومش بتتعالج. و <span class=\"tm\">C. auris</span> إكينوكاندين مع عزل صارم.</td></tr><tr><td><b><span class=\"tm\">C. difficile</span></b> حسب <span class=\"tm\">IDSA/SHEA 2021</span></td><td>النوبة الأولى: فيداكسوميسين 200 مجم مرتين يوميا لمدة 10 أيام وهو المفضل، أو فانكومايسين فموي 125 مجم أربع مرات يوميا لمدة 10 أيام. وميترونيدازول بس لو التانيين مش متاحين وفي غير الشديد. والشديد الخاطف، يعني صدمة أو شلل معوي أو تمدد القولون، فانكومايسين 500 مجم أربع مرات فموي أو أنبوب معدي، مع فانكومايسين شرجي لو شلل معوي، وميترونيدازول وريد 500 مجم كل 8 ساعات، ومراجعة جراحية. ووقف المضادات والـ <span class=\"tm\">PPI</span> الغير لازمة، واحتياطات تلامس، ومية وصابون لأن الجراثيم بتقاوم الجل الكحولي.</td></tr><tr><td><b>التهاب سحائي بكتيري</b> حسب <span class=\"tm\">ESCMID 2016</span></td><td>مضادات حيوية خلال ساعة، ومتستناش الـ <span class=\"tm\">CT</span> أو البزل القطني لو ده هيأخر. سيفترياكسون 2 جم كل 12 ساعة مع فانكومايسين لمقاومة المكور الرئوي، مع أمبيسيلين أو أموكسيسيلين 2 جم كل 4 ساعات لو العمر أكتر من 50 أو نقص مناعة أو حمل أو إدمان كحول، لتغطية <span class=\"tm\">Listeria</span>. وديكساميثازون 10 مجم، يعني 0.15 مجم/كجم، كل 6 ساعات لمدة 4 أيام، والجرعة الأولى مع المضاد الحيوي أو قبله بشوية. وفي التهاب الدماغ تضيف أسيكلوفير 10 مجم/كجم كل 8 ساعات.</td></tr><tr><td><b>عدوى داخل البطن</b></td><td>ضبط المصدر هو الأساس. وبعد ضبط المصدر الكافي، حوالي 4 أيام مضادات حيوية كفاية حسب تجربة <span class=\"tm\">STOP-IT</span>.</td></tr></tbody></table></div>",
    "questions": [
      {
        "q": "إيه العلاج التجريبي في الالتهاب الرئوي المجتمعي الشديد؟",
        "opts": [
          "A. بيتا-لاكتام مع ماكروليد، أو بيتا-لاكتام مع فلوروكينولون تنفسي، وتضيف تغطية MRSA/Pseudomonas بس لو فيه عوامل خطر.",
          "B. فانكومايسين لكل مريض.",
          "C. كاربابينيم لكل مريض.",
          "D. ماكروليد لوحده."
        ],
        "ans": "A",
        "why": "الجدول بيقول β-lactam (ceftriaxone 2 g/day or amox-clav) + macrolide، أو β-lactam + respiratory fluoroquinolone، والتغطية الإضافية بس مع عوامل الخطر.",
        "others": [
          "B — مش روتيني.",
          "C — مش روتيني.",
          "D — ناقص."
        ]
      },
      {
        "q": "إمتى تعطي هيدروكورتيزون في الالتهاب الرئوي الشديد؟",
        "opts": [
          "A. 200 مجم/يوم لمدة 4-8 أيام ثم تقليل، حسب SCCM 2024 بعد CAPE COD، ومش في الإنفلونزا.",
          "B. لكل التهاب رئوي.",
          "C. 1 جم يوميا.",
          "D. ممنوع تماما."
        ],
        "ans": "A",
        "why": "الجدول: hydrocortisone 200 mg/day (4-8 days, then taper) suggested in severe CAP (SCCM 2024 after CAPE COD; ERS/ESICM 2023: when shock)، not in influenza.",
        "others": [
          "B — مش لكل الحالات.",
          "C — جرعة غلط.",
          "D — موصى به في الشديد."
        ]
      },
      {
        "q": "إمتى تضيف تغطية MRSA في HAP/VAP؟",
        "opts": [
          "A. لو فيه مضادات وريدية في آخر 90 يوم، أو نسبة MRSA في الوحدة أكتر من 10-20%.",
          "B. لكل مريض.",
          "C. لو الحرارة عالية.",
          "D. ممنوع."
        ],
        "ans": "A",
        "why": "النص: Add MRSA cover (vancomycin/linezolid) if prior IV antibiotics within 90 days or unit MRSA >10-20%.",
        "others": [
          "B — مش روتيني.",
          "C — مش معيار.",
          "D — مطلوب في مجموعات الخطر."
        ]
      },
      {
        "q": "إمتى تشيل القسطرة في عدوى الدم المرتبطة بالخط؟",
        "opts": [
          "A. S. aureus أو Pseudomonas أو Candida أو الميكوباكتيريا أو عدوى نفق/جيب أو صدمة تعفنية أو بكتيريميا مستمرة أكتر من 72 ساعة.",
          "B. دايما.",
          "C. عمرها أكتر من أسبوع.",
          "D. مفيش شيل."
        ],
        "ans": "A",
        "why": "القائمة في الفصل: Remove the catheter for S. aureus, Pseudomonas, Candida, mycobacteria, tunnel/pocket infection, septic shock or persistent bacteraemia >72 h.",
        "others": [
          "B — مش دايما.",
          "C — مدة القسطرة لوحدها مش معيار.",
          "D — الشيل ضروري في الحالات دي."
        ]
      },
      {
        "q": "علاج النوبة الأولى من C. difficile؟",
        "opts": [
          "A. فيداكسوميسين 200 مجم مرتين يوميا 10 أيام، أو فانكومايسين فموي 125 مجم أربع مرات 10 أيام، وميترونيدازول بس لو التانيين مش متاحين.",
          "B. ميترونيدازول أولا.",
          "C. فانكومايسين وريد.",
          "D. مفيش علاج."
        ],
        "ans": "A",
        "why": "IDSA/SHEA 2021: fidaxomicin preferred، أو oral vancomycin، وmetronidazole only if others unavailable (non-severe).",
        "others": [
          "B — مش أول اختيار.",
          "C — الوريدي مش فعال للعدوى المعوية.",
          "D — لازم علاج."
        ]
      }
    ],
    "cards": [
      {
        "q": "Severe CAP: العلاج؟",
        "a": "سيفترياكسون 2 جم/يوم أو أموكسيسيلين-كلافولانيت + أزيثرومايسين 500 مجم/يوم، أو β-lactam + فلوروكينولون تنفسي. المدة 5-7 أيام."
      },
      {
        "q": "VAP: تعريف؟",
        "a": "التهاب رئوي بعد 48 ساعة من التنبيب."
      },
      {
        "q": "HAP/VAP: التجريبي؟",
        "a": "β-lactam مضاد للـ Pseudomonas: بيبراسيلين-تازوباكتام أو سيفيبيم أو ميروبينيم. المدة 7 أيام."
      },
      {
        "q": "منع VAP؟",
        "a": "رأس 30-45°، SAT/SBT يومي، شفط تحت المزمار، كاف 20-30 سم ماء، عناية فموية بدون كلورهيكسادين روتيني، تنبيب فك مبكر."
      },
      {
        "q": "CRBSI: متى تشيل الخط؟",
        "a": "S. aureus، Pseudomonas، Candida، ميكوباكتيريا، عدوى نفق/جيب، صدمة تعفنية، أو بكتيريميا مستمرة أكتر من 72 ساعة."
      },
      {
        "q": "S. aureus bacteraemia: المدة؟",
        "a": "غير معقد: 14 يوم أو أكتر من أول مزرعة سلبية. معقد: 4-6 أسابيع. مع إيكو واستشارة ID."
      },
      {
        "q": "Candidaemia: أول علاج؟",
        "a": "إكينوكاندين (كاسبوفونجين 70 ثم 50 مجم/يوم). تقليل لـ فلوكونازول لما يستقر. 14 يوم بعد أول مزرعة سلبية. وشيل الـ CVC."
      },
      {
        "q": "C. difficile الخاطف؟",
        "a": "فانكومايسين 500 مجم أربع مرات فموي/أنبوب + شرجي لو شلل معوي + ميترونيدازول وريد 500 مجم كل 8 ساعات، ومراجعة جراحية."
      },
      {
        "q": "التهاب سحائي بكتيري: التوقيت والديكساميثازون؟",
        "a": "مضادات حيوية خلال ساعة. ديكساميثازون 10 مجم كل 6 ساعات 4 أيام، أول جرعة مع أو قبل المضاد."
      },
      {
        "q": "عدوى داخل البطن بعد ضبط المصدر؟",
        "a": "حوالي 4 أيام مضادات حيوية كفاية حسب STOP-IT."
      }
    ]
  },
  {
    "id": "ch15",
    "n": 15,
    "en": "Antibiotics: doses, PK/PD, resistant organisms",
    "ar": "المضادات الحيوية: الجرعات وPK/PD والميكروبات المقاومة",
    "html": "<p><i><span class=\"tm\">IDSA AMR guidance 2024</span> · <span class=\"tm\">ASHP/IDSA vancomycin 2020</span> · <span class=\"tm\">International polymyxin</span> <span class=\"tm\">consensus 2019</span></i></p>\n<h4 class=\"sh\">15.1 الـ <span class=\"tm\">PK/PD</span> في جدول واحد</h4>\n<div class=\"tw\"><table><thead><tr><th>نمط القتل</th><th>الأدوية</th><th>إزاي تجرع</th></tr></thead><tbody><tr><td><b>معتمد على الوقت</b> <span class=\"tm\">fT > MIC</span> يعني الحد الأدنى المثبط</td><td>بيتا-لاكتام: بنسلينات وسيفالوسبورينات وكاربابينيمات</td><td>جرعة تحميل، ثم تسريب ممتد 3 لـ 4 ساعات أو مستمر، وده توصية قوية في <span class=\"tm\">SSC 2026</span>.</td></tr><tr><td><b>معتمد على التركيز</b> <span class=\"tm\">Cmax/MIC</span></td><td>أمينوجليكوزيدات ودابتوميسين</td><td>جرعة كبيرة مرة واحدة يوميا، قمة عالية وقاع منخفض.</td></tr><tr><td><b><span class=\"tm\">AUC/MIC</span></b> المساحة تحت المنحنى</td><td>فانكومايسين وفلوروكينولونات ولينيزوليد وبوليميكسينات</td><td>الفانكومايسين: <span class=\"tm\">AUC</span> 400 لـ 600 مجم·ساعة/لتر، مش قاع 15 لـ 20.</td></tr></tbody></table></div>\n<p>والتعفن بيرفع حجم التوزيع، فالأدوية المحبة للماء محتاجة جرعات تحميل أكبر. و <span class=\"tm\">ARC</span> يعني تخليص كلوي متزايد بتصفية الكرياتينين أكتر من 130، وده بيسبب نقص الجرعة. وجرعات التحميل مبتنقصش أبدا بسبب الفشل الكلوي.</p>\n<h4 class=\"sh\">15.2 جرعات الكبار المعتادة في العناية، بوظيفة كلوية طبيعية</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>الجرعة</th><th>ملاحظات</th></tr></thead><tbody><tr><td><b>ميروبينيم</b></td><td>1 جم كل 8 ساعات، و2 جم كل 8 ساعات في <span class=\"tm\">CNS</span> أو <span class=\"tm\">MDR</span>، تسريب 3 ساعات</td><td>دواء الـ <span class=\"tm\">ESBL</span> المفضل في العدوى الخطيرة.</td></tr><tr><td><b>إيميبينيم-سيلاستاتين</b></td><td>500 مجم كل 6 ساعات، و1 جم كل 6 لـ 8 ساعات في الشديد</td><td>خطر تشنجات.</td></tr><tr><td><b>بيبراسيلين-تازوباكتام</b></td><td>4.5 جم كل 6 ساعات، أو 4.5 جم كل 8 ساعات على 4 ساعات</td><td>مش لـ بكتيريميا <span class=\"tm\">ESBL</span> حسب <span class=\"tm\">MERINO</span>، ومع الفانكومايسين بيزود <span class=\"tm\">AKI</span>.</td></tr><tr><td><b>سيفيبيم</b></td><td>2 جم كل 8 ساعات</td><td>سمية عصبية، اعتلال دماغي و <span class=\"tm\">NCSE</span>، في الفشل الكلوي.</td></tr><tr><td><b>سيفتازيديم</b></td><td>2 جم كل 8 ساعات</td><td>للـ <span class=\"tm\">Pseudomonas</span>، وتغطيته للجرام موجب ضعيفة.</td></tr><tr><td><b>سيفترياكسون</b></td><td>1 لـ 2 جم كل 24 ساعة، و2 جم كل 12 ساعة في السحائي</td><td>مفيش تغطية <span class=\"tm\">Pseudomonas</span>، ورواسب صفراوية.</td></tr><tr><td><b>سيفتازيديم-أفيباكتام</b></td><td>2.5 جم كل 8 ساعات على ساعتين</td><td>لـ <span class=\"tm\">KPC</span> و <span class=\"tm\">OXA-48</span> من <span class=\"tm\">CRE</span>، ولـ <span class=\"tm\">DTR Pseudomonas</span>، مع أزتريونام في <span class=\"tm\">MBL</span> زي <span class=\"tm\">NDM</span>.</td></tr><tr><td><b>سيفتولوزان-تازوباكتام</b></td><td>1.5 جم كل 8 ساعات، و3 جم كل 8 ساعات في <span class=\"tm\">HAP/VAP</span></td><td>لـ <span class=\"tm\">DTR Pseudomonas</span>.</td></tr><tr><td><b>ميروبينيم-فابورباكتام / إيميبينيم-ريليبكتام</b></td><td>4 جم كل 8 ساعات على 3 ساعات / 1.25 جم كل 6 ساعات</td><td>لـ <span class=\"tm\">KPC CRE</span>، وريليبكتام كمان لـ <span class=\"tm\">DTR Pseudomonas</span>.</td></tr><tr><td><b>سيفيديروكول</b></td><td>2 جم كل 8 ساعات على 3 ساعات</td><td>لـ <span class=\"tm\">MBL CRE</span>، ولـ <span class=\"tm\">CRAB</span> في تركيبة، ولـ <span class=\"tm\">Stenotrophomonas</span>.</td></tr><tr><td><b>فانكومايسين</b></td><td>تحميل 20 لـ 35 مجم/كجم بحد أقصى 3 جم، ثم 15 لـ 20 مجم/كجم كل 8 لـ 12 ساعة، موجه بالـ <span class=\"tm\">AUC</span></td><td>تفاعل الرجل الأحمر مع السرعة، وسام للكلى.</td></tr><tr><td><b>لينيزوليد</b></td><td>600 مجم كل 12 ساعة وريد أو فموي</td><td>نقص صفائح بعد 10 لـ 14 يوم، ومتلازمة سيروتونين، وحماض لاكتيك.</td></tr><tr><td><b>تيوكوبلانين</b></td><td>تحميل 6 لـ 12 مجم/كجم كل 12 ساعة لـ 3 لـ 5 جرعات، ثم كل 24 ساعة</td><td>أقل سمية كلوية من الفانكومايسين.</td></tr><tr><td><b>كوليستيميثات</b> كوليستين</td><td>تحميل 9 مليون وحدة دولية، ثم 4.5 مليون كل 12 ساعة</td><td>سمية كلوية وعصبية، وعاير الصيانة في الفشل الكلوي، مش التحميل. وبوليميكسين ب: تحميل 2 لـ 2.5 مجم/كجم ثم 1.25 لـ 1.5 مجم/كجم كل 12 ساعة، ومش بيتعاير كلويا، ومش للالتهاب البولي.</td></tr><tr><td><b>أميكاسين / جنتاميسين</b></td><td>15 لـ 25 مجم/كجم / 5 لـ 7 مجم/كجم كل 24 ساعة</td><td>سمية سمعية وكلوية، والجرعة موجهة بالمستوى.</td></tr><tr><td><b>ليفوفلوكساسين / سيبروفلوكساسين</b></td><td>750 مجم كل 24 ساعة / 400 مجم كل 8 لـ 12 ساعة</td><td><span class=\"tm\">QT</span>، وأوتار، و <span class=\"tm\">C. diff</span>، وتمدد الأورطي.</td></tr><tr><td><b>تيجيسيكلين</b></td><td>تحميل 100 مجم ثم 50 مجم كل 12 ساعة، والجرعة العالية 200 ثم 100</td><td>مش لـ بكتيريميا أو التهاب بولي، لأن مستواه في الدم منخفض، وفيه إشارة زيادة وفاة.</td></tr><tr><td><b>ميترونيدازول</b></td><td>500 مجم كل 8 ساعات</td><td>لاهوائيات، واعتلال عصبي، وتفاعل شبيه بالديسولفيرام.</td></tr><tr><td><b>أمبيسيلين-سالبكتام</b></td><td>سالبكتام 9 جم/يوم بالجرعة العالية لـ <span class=\"tm\">CRAB</span></td><td>يتعطى في تركيبة.</td></tr><tr><td><b>سالبكتام-ديرلوبكتام</b></td><td>1 جم/1 جم كل 6 ساعات مع إيميبينيم أو ميروبينيم</td><td>المفضل لـ <span class=\"tm\">CRAB</span> حسب <span class=\"tm\">IDSA 2024</span>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">15.3 الجرام سالب المقاوم، إرشادات <span class=\"tm\">IDSA 2024</span></h4>\n<div class=\"tw\"><table><thead><tr><th>الميكروب</th><th>العلاج المفضل في العدوى الخطيرة خارج البول</th></tr></thead><tbody><tr><td><b><span class=\"tm\">ESBL</span></b> من <span class=\"tm\">Enterobacterales</span></td><td>ميروبينيم أو إيميبينيم أو إرتابينيم. والبيبراسيلين-تازوباكتام مش موصى به حتى لو حساس.</td></tr><tr><td><b><span class=\"tm\">AmpC</span></b> زي <span class=\"tm\">Enterobacter</span> و <span class=\"tm\">K. aerogenes</span> و <span class=\"tm\">C. freundii</span></td><td>سيفيبيم لو <span class=\"tm\">MIC</span> 2 أو أقل، وكاربابينيم لو <span class=\"tm\">MIC</span> 4 أو أكتر أو فيه <span class=\"tm\">ESBL</span> كمان. وتتجنب سيفترياكسون في العدوى الغازية.</td></tr><tr><td><b><span class=\"tm\">CRE</span> <span class=\"tm\">KPC</span></b></td><td>ميروبينيم-فابورباكتام أو سيفتازيديم-أفيباكتام أو إيميبينيم-ريليبكتام.</td></tr><tr><td><b><span class=\"tm\">CRE</span> <span class=\"tm\">OXA-48</span></b></td><td>سيفتازيديم-أفيباكتام، وسيفيديروكول بديل.</td></tr><tr><td><b><span class=\"tm\">CRE</span> <span class=\"tm\">MBL</span> زي <span class=\"tm\">NDM</span></b></td><td>سيفتازيديم-أفيباكتام مع أزتريونام ويتعطوا مع بعض، أو سيفيديروكول. وأزتريونام-أفيباكتام منتج واحد أحدث لو متاح.</td></tr><tr><td><b><span class=\"tm\">DTR Pseudomonas</span></b></td><td>سيفتولوزان-تازوباكتام أو سيفتازيديم-أفيباكتام أو إيميبينيم-ريليبكتام، وسيفيديروكول. والبوليميكسينات بس لو مفيش أي حاجة تانية.</td></tr><tr><td><b><span class=\"tm\">CRAB</span></b></td><td>سالبكتام-ديرلوبكتام مع كاربابينيم، والبديل أمبيسيلين-سالبكتام بجرعة عالية مع عامل تاني: بوليميكسين ب أو مينوسيكلين أو تيجيسيكلين أو سيفيديروكول. وتركيبة دايما.</td></tr><tr><td><b><span class=\"tm\">Stenotrophomonas</span> <span class=\"tm\">maltophilia</span></b></td><td>اتنين من: <span class=\"tm\">TMP-SMX</span> يعني تريميثوبريم-سلفاميثوكسازول، ومينوسيكلين، وليفوفلوكساسين، وسيفيديروكول. أو سيفتازيديم-أفيباكتام مع أزتريونام.</td></tr></tbody></table></div>\n<h4 class=\"sh\">نصايح ترشيد المضادات</h4>\n<ul><li>الكورسات القصيرة بتنفع: الالتهاب الرئوي المجتمعي 5 أيام، و <span class=\"tm\">VAP</span> 7 أيام، وبكتيريميا سالب الجرام غير المعقدة 7 أيام، وعدوى البطن 4 أيام بعد ضبط المصدر، والالتهاب الكلوي الحويضي 7 أيام.</li><li>البروكالسيتونين بيساعدك توقف، بنزول 80% أو أكتر من القمة أو أقل من 0.5 نانوجرام/مل، ومش بيساعدك تقرر تبدأ في الصدمة.</li><li>حساسية البنسلين: تاريخ خطر منخفض يعني السيفالوسبورينات بسلاسل جانبية مختلفة آمنة، والتفاعل المتصالب مع الكاربابينيم أقل من 1%.</li></ul>\n<h4 class=\"sh\">15.4 جرعات سريعة لمضادات الفطريات والفيروسات</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>الجرعة</th><th>ملاحظات</th></tr></thead><tbody><tr><td><b>فلوكونازول</b></td><td>تحميل 800 مجم يعني 12 مجم/كجم، ثم 400 مجم يعني 6 مجم/كجم يوميا</td><td>مش لـ <span class=\"tm\">C. krusei</span> و <span class=\"tm\">C. glabrata</span> لأنهم غالبا مقاومين. <span class=\"tm\">QT</span>، ونصّف الجرعة بعد التحميل لو التصفية الكرياتينين أقل من 50.</td></tr><tr><td><b>كاسبوفونجين / ميكافونجين / أنيدولافونجين</b></td><td>70 ثم 50 مجم/يوم · 100 مجم/يوم · 200 ثم 100 مجم/يوم</td><td>الإكينوكاندينات خط أول للكانديدا في الدم، ومفيش تعاير كلوي.</td></tr><tr><td><b>فوريكونازول</b></td><td>6 مجم/كجم كل 12 ساعة مرتين، ثم 4 مجم/كجم كل 12 ساعة</td><td>للأسبرجيلس، ومراقبة المستوى والقاع 1 لـ 5.5، ومذيب الوريد بيتراكم لو التصفية الكرياتينين أقل من 50، وتأثيرات بصرية وكبدية وتداخلات.</td></tr><tr><td><b>أمفوتيريسين ب الليبوزومي</b></td><td>3 لـ 5 مجم/كجم/يوم، و5 لـ 10 في الميوكر</td><td>سمية كلوية ونقص بوتاسيوم وماغنيسيوم، فترطيب مسبق وتعويض كهارل.</td></tr><tr><td><b>أسيكلوفير</b></td><td>10 مجم/كجم كل 8 ساعات وريد بوزن الجسم المثالي</td><td>لالتهاب الدماغ بالهربس أو الحماق، واعتلال كلوي بلوري، فترطيب، وتعاير في الفشل الكلوي.</td></tr><tr><td><b>أوسيلتاميفير</b></td><td>75 مجم مرتين يوميا لمدة 5 أيام، وأطول لو على المنفسة</td><td>يبدأ في الإنفلونزا الشديدة حتى لو بعد 48 ساعة من البداية، ويتقلل في الفشل الكلوي.</td></tr><tr><td><b>الـ ganciclovir</b></td><td>5 مجم/كجم كل 12 ساعة وريد</td><td>لـ <span class=\"tm\">CMV</span>، وكبت نقي العظم، وتعاير كلوي.</td></tr></tbody></table></div>",
    "questions": [
      {
        "q": "إزاي تجرع البيتا-لاكتام حسب PK/PD؟",
        "opts": [
          "A. جرعة تحميل ثم تسريب ممتد 3-4 ساعات أو مستمر، لأن القتل معتمد على الوقت fT>MIC.",
          "B. جرعة واحدة كبيرة.",
          "C. مرة كل 48 ساعة.",
          "D. حسب الوزن بس."
        ],
        "ans": "A",
        "why": "الجدول: time-dependent fT>MIC يعني loading dose ثم extended أو continuous infusion، وتوصية قوية في SSC 2026.",
        "others": [
          "B — ده نمط الأمينوجليكوزيدات.",
          "C — مش صح.",
          "D — مش الأساس."
        ]
      },
      {
        "q": "إيه هدف AUC للفانكومايسين؟",
        "opts": [
          "A. 400-600 مجم·ساعة/لتر، مش قاع 15-20.",
          "B. قاع 5-10.",
          "C. قاع 30.",
          "D. مفيش هدف."
        ],
        "ans": "A",
        "why": "الجدول: Vancomycin: AUC 400-600 mg·h/L (not trough 15-20).",
        "others": [
          "B — قديم ومنخفض.",
          "C — سام.",
          "D — فيه هدف واضح."
        ]
      },
      {
        "q": "إيه دواء ESBL المفضل، وإيه اللي يتجنب؟",
        "opts": [
          "A. ميروبينيم أو إيميبينيم أو إرتابينيم، والبيبراسيلين-تازوباكتام مش موصى به حتى لو حساس.",
          "B. بيبراسيلين-تازوباكتام أولا.",
          "C. سيفترياكسون.",
          "D. فانكومايسين."
        ],
        "ans": "A",
        "why": "IDSA 2024: carbapenem preferred، Pip-tazo not recommended even if susceptible (MERINO).",
        "others": [
          "B — ممنوع في البكتيريميا.",
          "C — مش فعال.",
          "D — للجرام موجب."
        ]
      },
      {
        "q": "إيه علاج CRE من نوع MBL زي NDM؟",
        "opts": [
          "A. سيفتازيديم-أفيباكتام مع أزتريونام مع بعض، أو سيفيديروكول.",
          "B. ميروبينيم.",
          "C. سيفترياكسون.",
          "D. فانكومايسين."
        ],
        "ans": "A",
        "why": "الجدول: MBL CRE → ceftazidime-avibactam + aztreonam (give together)، أو cefiderocol.",
        "others": [
          "B — مقاوم.",
          "C — مش فعال.",
          "D — مش للجرام سالب."
        ]
      },
      {
        "q": "إيه علاج CRAB المفضل حسب IDSA 2024؟",
        "opts": [
          "A. سالبكتام-ديرلوبكتام مع كاربابينيم، والبديل أمبيسيلين-سالبكتام عالي الجرعة مع عامل تاني.",
          "B. ميروبينيم لوحده.",
          "C. فانكومايسين.",
          "D. أزيثرومايسين."
        ],
        "ans": "A",
        "why": "الجدول: Sulbactam-durlobactam + carbapenem preferred for CRAB (IDSA 2024)، والبديل high-dose ampicillin-sulbactam + second agent، وتركيبة دايما.",
        "others": [
          "B — مقاوم.",
          "C — مش للجرام سالب.",
          "D — مش للـ CRAB."
        ]
      }
    ],
    "cards": [
      {
        "q": "PK/PD: البيتا-لاكتام؟",
        "a": "Time-dependent fT>MIC: تحميل ثم تسريب ممتد 3-4 ساعات أو مستمر."
      },
      {
        "q": "PK/PD: الأمينوجليكوزيدات والدابتوميسين؟",
        "a": "Concentration-dependent Cmax/MIC: جرعة كبيرة مرة واحدة يوميا."
      },
      {
        "q": "الفانكومايسين: الهدف؟",
        "a": "AUC 400-600 مجم·ساعة/لتر، مش قاع 15-20. تحميل 20-35 مجم/كجم بحد أقصى 3 جم."
      },
      {
        "q": "ARC؟",
        "a": "تخليص كلوي متزايد بتصفية الكرياتينين أكتر من 130، بيسبب نقص جرعة. وجرعات التحميل مبتنقصش في الفشل الكلوي."
      },
      {
        "q": "ESBL: العلاج؟",
        "a": "كاربابينيم (ميروبينيم/إيميبينيم/إرتابينيم). البيبراسيلين-تازوباكتام مش موصى به حتى لو حساس."
      },
      {
        "q": "DTR Pseudomonas؟",
        "a": "سيفتولوزان-تازوباكتام أو سيفتازيديم-أفيباكتام أو إيميبينيم-ريليبكتام، وسيفيديروكول. البوليميكسينات بس لو مفيش بديل."
      },
      {
        "q": "CRAB؟",
        "a": "سالبكتام-ديرلوبكتام مع كاربابينيم، أو أمبيسيلين-سالبكتام عالي الجرعة مع عامل تاني. تركيبة دايما."
      },
      {
        "q": "كورسات قصيرة؟",
        "a": "CAP 5 أيام، VAP 7، بكتيريميا سالب جرام غير معقدة 7، عدوى بطن 4 بعد ضبط المصدر، التهاب كلوي حويضي 7."
      }
    ]
  },
  {
    "id": "ch16",
    "n": 16,
    "en": "Neuro ICU",
    "ar": "العصبية في العناية المركزة",
    "html": "<p><i><span class=\"tm\">AHA/ASA stroke 2026</span> · <span class=\"tm\">BTF 2016</span> و <span class=\"tm\">SIBICC 2019</span> · <span class=\"tm\">NCS / AES</span> للحالة الصرعية · <span class=\"tm\">AHA/ASA SAH 2023</span> · إجماع موت الدماغ 2023</i></p>\n<h4 class=\"sh\">16.1 الحالة الصرعية <span class=\"tm\">SE</span></h4>\n<p>الحالة الصرعية يعني تشنج 5 دقائق أو أكتر، أو تشنجات متكررة بدون رجوع للوعي بينها. والعلاج بالساعة، والتجربة <span class=\"tm\">ESETT</span> للخط التاني.</p>\n<div class=\"tw\"><table><thead><tr><th>الوقت</th><th>العلاج للكبار</th></tr></thead><tbody><tr><td><b>0 لـ 5 دقائق</b></td><td>مجرى الهواء والتنفس والدورة، وأكسجين، وجلوكوز. ولو الجلوكوز أقل من 60 مجم/دل: ثيامين 100 لـ 200 مجم وريد ثم دكستروز. ومجرى وريدي ومراقبة.</td></tr><tr><td><b>5 لـ 20 دقيقة</b> بنزوديازيبين</td><td>لورازيبام 0.1 مجم/كجم وريد بحد أقصى 4 مجم للجرعة وتتكرر مرة. أو ميدازولام 10 مجم عضل لو الوزن أكتر من 40 كجم، والعضل زي الوريد حسب تجربة <span class=\"tm\">RAMPART</span>. أو ديازيبام 0.15 لـ 0.2 مجم/كجم وريد بحد أقصى 10 مجم. وأشهر خطأ هو نقص جرعة البنزوديازيبين.</td></tr><tr><td><b>20 لـ 40 دقيقة</b> الخط التاني، والفعالية متساوية حوالي 50%</td><td>ليفيتيراسيتام 60 مجم/كجم بحد أقصى 4500 مجم على 10 لـ 15 دقيقة. أو فوسفينيتوين 20 مجم مكافئ فينيتوين/كجم بحد أقصى 1500. أو فينيتوين 20 مجم/كجم بمعدل 50 مجم/دقيقة أو أقل، وفيه هبوط ضغط واضطراب نظم فتراقب. أو فالبروات 40 مجم/كجم بحد أقصى 3000، وتتجنب في مرض الكبد والحمل وأمراض الميتوكوندريا.</td></tr><tr><td><b>أكتر من 40 دقيقة</b> مقاوم</td><td>تنبيب مع تسريب مخدر و <span class=\"tm\">EEG</span> مستمر: ميدازولام 0.2 مجم/كجم ثم 0.05 لـ 2 مجم/كجم/ساعة. أو بروبوفول 1 لـ 2 مجم/كجم ثم 20 لـ 200 ميكروجرام/كجم/دقيقة، مع متلازمة التسريب <span class=\"tm\">PRIS</span>. أو كيتامين 1 لـ 3 مجم/كجم ثم 1 لـ 10 مجم/كجم/ساعة، وده <span class=\"tm\">NMDA</span> وبينفع في الحالة المتأخرة. أو ثيوبنتال/بنتوباربيتال. والهدف كبت التشنج أو كبت الدفعات لمدة 24 لـ 48 ساعة، ثم تقليل تدريجي.</td></tr></tbody></table></div>\n<h4 class=\"sh\">ابحث عن السبب</h4>\n<p>نقص سكر، ونقص صوديوم، ونقص كالسيوم أو ماغنيسيوم، وانسحاب أو سمية دواء مثل مضادات الاكتئاب ثلاثية الحلقات، والأيزونيازيد يعني بيريدوكسين. وعدوى الجهاز العصبي يعني بزل قطني وأسيكلوفير. وجلطة أو نزيف. وتسمم حمل يعني سلفات الماغنيسيوم. والتهاب دماغ مناعي ذاتي. والحالة الصرعية غير التشنجية شائعة في غيبوبة العناية، فاطلب <span class=\"tm\">EEG</span>.</p>\n<h4 class=\"sh\">16.2 ارتفاع ضغط المخ وإصابة المخ الرضية <span class=\"tm\">TBI</span></h4>\n<div class=\"tw\"><table><thead><tr><th>الأهداف حسب <span class=\"tm\">BTF 2016</span> و <span class=\"tm\">SIBICC 2019</span></th><th>علاج ضغط المخ على مراحل</th></tr></thead><tbody><tr><td><b>الأهداف</b><br>عالج ضغط المخ لو أكتر من 22 مم زئبق.<br>ضغط تروية المخ <span class=\"tm\">CPP</span> يعني <span class=\"tm\">MAP</span> ناقص ضغط المخ، والهدف 60 لـ 70.<br>ضغط انقباضي 100 أو أكتر للعمر 50 لـ 69، و110 أو أكتر للعمر 15 لـ 49 وفوق 70.<br><span class=\"tm\">PaO2</span> 80 لـ 120، و <span class=\"tm\">PaCO2</span> 35 لـ 40.<br>صوديوم 135 لـ 145، وأعلى لو فيه علاج أسموزي.<br>جلوكوز 140 لـ 180.<br>حرارة طبيعية، وهيموجلوبين أكتر من 7.<br>مونيتور ضغط المخ: <span class=\"tm\">GCS</span> 3 لـ 8 مع <span class=\"tm\">CT</span> غير طبيعي، أو <span class=\"tm\">CT</span> طبيعي مع اتنين من: عمر أكتر من 40، أو وضعية غير طبيعية، أو ضغط انقباضي أقل من 90.</td><td><b>المرحلة 0 و1</b>: رأس مرفوع 30 درجة، ورقبة مستقيمة بدون ربطات ضيقة، ومسكن ومهدئ، وحرارة طبيعية، وتجنب هبوط الضغط ونقص الأكسجين، وتصريف السائل الدماغي بدرناج، وعلاج أسموزي: مانيتول 0.25 لـ 1 جم/كجم أو ملح مركز، 3% 250 مل أو 23.4% 30 مل عبر قسطرة مركزية.<br><b>المرحلة 2</b>: نقص ثاني أكسيد الكربون البسيط، <span class=\"tm\">PaCO2</span> 32 لـ 35، لفترة قصيرة، مع حاصرات عصبية عضلية، وتحدي <span class=\"tm\">MAP</span>.<br><b>المرحلة 3</b>: غيبوبة باربيتيورات، وفتح قحف مضغوط، وتجربة <span class=\"tm\">RESCUEicp</span> قلت الوفاة بس زودت الإعاقة الشديدة، وانخفاض حرارة بسيط.</td></tr></tbody></table></div>\n<p><b>مش موصى به في <span class=\"tm\">TBI</span>:</b> الكورتيزون حسب <span class=\"tm\">CRASH</span> لأنه بيضر، والفرط التهوية المطول أقل من 30، والانخفاض الحراري الوقائي. والوقاية من التشنجات بالليفيتيراسيتام أو الفينيتوين لمدة 7 أيام بتقلل التشنجات المبكرة بس. و <span class=\"tm\">TXA</span> خلال 3 ساعات في <span class=\"tm\">TBI</span> الخفيف لـ المتوسط حسب <span class=\"tm\">CRASH-3</span>.</p>\n<h4 class=\"sh\">ثلاثية كوشينج يعني فتق وشيك</h4>\n<p>ارتفاع ضغط مع اتساع ضغط النبض، وبطء نبض، وتنفس غير منتظم، مع حدقة متسعة. تحرك فورا: علاج فرط أسموزي، وفرط تهوية قصير، و <span class=\"tm\">CT</span> عاجل واستشارة جراحة أعصاب.</p>\n<h4 class=\"sh\">16.3 صور الـ <span class=\"tm\">CT</span> على المخ</h4>\n<div class=\"tw\"><table><thead><tr><th>الصورة</th><th>الوصف</th></tr></thead><tbody><tr><td><b>ورم دموي فوق الجافية</b></td><td>عدسي الشكل، ومش بيعدي الدروز، وفيه فترة صفاء، وشريان السحايا الأوسط.</td></tr><tr><td><b>ورم دموي تحت الجافية الحاد</b></td><td>هلالي، وبيعدي الدروز، وأوردة الجسر، وكبار السن ومستخدمي مضادات التجلط.</td></tr><tr><td><b>ورم دموي تحت الجافية المزمن</b></td><td>هلالي منخفض الكثافة، يعني أسابيع.</td></tr><tr><td><b>نزيف داخل المخ</b></td><td>كتلة عالية الكثافة مع وذمة، وارتفاع ضغط في العقد القاعدية، أو نشواني في الفص.</td></tr><tr><td><b>وذمة دماغية منتشرة</b></td><td>فقدان الصهاريج القاعدية، وبطينات ضيقة، ومسارات متساوية ممحاة.</td></tr><tr><td><b>جلطة إقفارية</b></td><td>منخفض الكثافة في إقليم شرياني محدد، والـ <span class=\"tm\">CT</span> المبكر ممكن يكون طبيعي.</td></tr><tr><td><b>كدمات</b></td><td>كثافات عالية في الفص الجبهي أو الصدغي، بآلية الصدمة والارتجاع، وممكن تتفتح خلال 24 لـ 72 ساعة.</td></tr></tbody></table></div>\n<h4 class=\"sh\">16.4 الجلطة الإقفارية الحادة حسب <span class=\"tm\">AHA/ASA 2026</span></h4>\n<div class=\"tw\"><table><thead><tr><th>الخطوة</th><th>النقطة الأساسية</th></tr></thead><tbody><tr><td><b>إذابة الجلطة الوريدية</b></td><td>عجز معطل خلال 4.5 ساعة: تينيكتيبلاز 0.25 مجم/كجم بلعة واحدة بحد أقصى 25 مجم، أو ألتيبلاز 0.9 مجم/كجم بحد أقصى 90 مجم، 10% بلعة والباقي على 60 دقيقة. ومن 4.5 لـ 9 ساعات أو جلطة الاستيقاظ: بالاختيار بالتصوير، <span class=\"tm\">DWI-FLAIR</span> أو عدم تطابق التروية. والجلطة البسيطة غير المعطلة: مضاد صفائح مزدوج بدل الإذابة.</td></tr><tr><td><b>ضغط الدم</b></td><td>قبل الإذابة أقل من 185/110، ولمدة 24 ساعة بعدها أقل من 180/105. وبدون إذابة: عالج بس لو أكتر من 220/120. والخفض المكثف لأقل من 140 بعد استخراج الجلطة مش موصى به لأنه بيضر.</td></tr><tr><td><b>استخراج الجلطة <span class=\"tm\">EVT</span></b></td><td>انسداد وعاء كبير خلال 6 ساعات، ومن 6 لـ 24 ساعة لو فيه عدم تطابق بالتصوير، وحاليا جلطات النواة الكبيرة المختارة. وانسداد الشريان القاعدي خلال 24 ساعة مع <span class=\"tm\">NIHSS</span> 10 أو أكتر، وده توصية قوية.</td></tr><tr><td><b>عام</b></td><td>جلوكوز 140 لـ 180، والضيق 80 لـ 130 مش موصى به. وحرارة طبيعية، وتقييم بلع، ووقاية من <span class=\"tm\">VTE</span> بضغط هوائي متقطع. واحتشاء الشريان المخي الأوسط الخبيث تحت 60 سنة: فتح قحف مضغوط خلال 48 ساعة.</td></tr></tbody></table></div>\n<h4 class=\"sh\">16.5 النزيف الدماغي والنزيف تحت العنكبوتية</h4>\n<div class=\"tw\"><table><thead><tr><th>نزيف داخل المخ <span class=\"tm\">ICH</span></th><th>نزيف تحت العنكبوتية <span class=\"tm\">SAH</span> أم الدمي حسب <span class=\"tm\">AHA/ASA 2023</span></th></tr></thead><tbody><tr><td>ضغط انقباضي 150 لـ 220 يعني خفض لحوالي 140 مم زئبق، ومش أقل من 110، خلال ساعة وبسلاسة.</td><td>تأمين أم الدم مبكرا، والملف الملفوف أفضل لو مناسب، خلال 24 ساعة.</td></tr><tr><td>اعكس مضادات التجلط بسرعة: وارفارين يعني <span class=\"tm\">PCC</span> رباعي العامل مع فيتامين ك 10 مجم وريد. ودابيغاتران يعني إيداروسيزوماب 5 جم. ومثبطات العامل Xa يعني أنديكسانيت ألفا أو <span class=\"tm\">PCC</span> 50 وحدة/كجم.</td><td>نيموديبين 60 مجم فموي كل 4 ساعات لمدة 21 يوم، وبيقلل النتيجة السيئة، ونصّف الجرعة و30 مجم كل ساعتين لو فيه هبوط ضغط.</td></tr><tr><td>مفيش نقل صفائح في نزيف مضاد الصفائح إلا للجراحة حسب <span class=\"tm\">PATCH</span>.</td><td>قبل تأمين أم الدم: ضغط انقباضي أقل من 160. وبعدها: حجم سائل طبيعي، ومفيش ثلاثي-H وقائي.</td></tr><tr><td>الجراحة: ورم دموي مخيخي أكتر من 3 سم، أو ضغط على جذع الدماغ، أو استسقاء.</td><td>نقص التروية المتأخر من يوم 3 لـ 14: دوبلر عبر القحف ومراقبة سريرية، وارتفاع ضغط مستحث، وعلاج تداخلي. وراقب نقص صوديوم، لأن ضياع الملح الدماغي بيتعالج بسوائل وفلودروكورتيزون، مش بتقييد السوائل، واستسقاء يعني درناج.</td></tr></tbody></table></div>\n<h4 class=\"sh\">موت الدماغ، الوفاة بمعايير عصبية حسب <span class=\"tm\">AAN/AAP/CNS/SCCM 2023</span></h4>\n<p><b>المتطلبات:</b> سبب غير رجعي معروف، وحرارة طبيعية 36 درجة أو أكتر، وضغط انقباضي 100 أو أكتر و <span class=\"tm\">MAP</span> 60 أو أكتر، وبدون أدوية أو اضطراب استقلابي أو شلل يعوق الفحص. <b>الفحص:</b> غيبوبة بدون استجابة للألم، وغياب منعكسات جذع الدماغ، يعني الحدقات والقرنية والعيني الرأسي والعيني الدهليزي والبلع والسعال، ثم اختبار انقطاع النفس: <span class=\"tm\">PaCO2</span> يوصل 60 مم زئبق أو أكتر وأكتر من الأساس بعشرين بدون تنفس. والاختبار المساعد زي دراسة التدفق بس لو الفحص أو اختبار انقطاع النفس مش ممكن يكتمل. وللكبار فحص واحد كفاية، وللأطفال اتنين.</p>",
    "questions": [
      {
        "q": "إيه جرعة اللورازيبام في الحالة الصرعية؟",
        "opts": [
          "A. 0.1 مجم/كجم وريد بحد أقصى 4 مجم للجرعة، وتتكرر مرة، ونقص الجرعة أشهر خطأ.",
          "B. 4 مجم لكل مريض مرة واحدة.",
          "C. 10 مجم عضل.",
          "D. مفيش بنزوديازيبين."
        ],
        "ans": "A",
        "why": "الجدول: Lorazepam 0.1 mg/kg IV (max 4 mg/dose, repeat once)، وunder-dosing benzodiazepines is the commonest error.",
        "others": [
          "B — الجرعة بالوزن.",
          "C — ده الميدازولام العضل.",
          "D — البنزوديازيبين خط أول."
        ]
      },
      {
        "q": "إيه هدف ضغط المخ وضغط التروية في TBI؟",
        "opts": [
          "A. عالج ضغط المخ لو أكتر من 22، وضغط التروية 60-70.",
          "B. ضغط المخ أقل من 10.",
          "C. ضغط التروية 100.",
          "D. مفيش أهداف."
        ],
        "ans": "A",
        "why": "BTF 2016 + SIBICC 2019: Treat ICP >22 mmHg، CPP 60-70 mmHg.",
        "others": [
          "B — رقم غير واقعي.",
          "C — أعلى من الهدف.",
          "D — الأهداف محددة."
        ]
      },
      {
        "q": "إيه اللي مش موصى به في TBI؟",
        "opts": [
          "A. الكورتيزون (CRASH ضرر)، والفرط التهوية المطول أقل من 30، والانخفاض الحراري الوقائي.",
          "B. رفع الرأس 30 درجة.",
          "C. تصريف السائل الدماغي.",
          "D. العلاج الأسموزي."
        ],
        "ans": "A",
        "why": "النص: Not recommended in TBI: steroids (CRASH — harm)، prolonged hyperventilation <30، prophylactic hypothermia.",
        "others": [
          "B — موصى به.",
          "C — من المرحلة 0-1.",
          "D — من المرحلة 0-1."
        ]
      },
      {
        "q": "إمتى تعمل استخراج جلطة في انسداد الشريان القاعدي؟",
        "opts": [
          "A. خلال 24 ساعة مع NIHSS 10 أو أكتر، توصية قوية.",
          "B. خلال 6 ساعات بس.",
          "C. ممنوع.",
          "D. بعد أسبوع."
        ],
        "ans": "A",
        "why": "الجدول: basilar occlusion within 24 h with NIHSS >=10 (strong).",
        "others": [
          "B — ده للشريان الكبير عموما.",
          "C — موصى به.",
          "D — متأخر."
        ]
      },
      {
        "q": "نيموديبين في SAH؟",
        "opts": [
          "A. 60 مجم فموي كل 4 ساعات لمدة 21 يوم، ونصّف الجرعة لو هبوط ضغط.",
          "B. 30 مجم مرة واحدة.",
          "C. لمدة 3 أيام.",
          "D. وريد بجرعة عالية."
        ],
        "ans": "A",
        "why": "الجدول: Nimodipine 60 mg orally every 4 h for 21 days، halve dose and give 30 mg q2h if hypotension.",
        "others": [
          "B — جرعة ناقصة.",
          "C — المدة 21 يوم.",
          "D — فموي."
        ]
      }
    ],
    "cards": [
      {
        "q": "الحالة الصرعية: التعريف؟",
        "a": "تشنج 5 دقائق أو أكتر، أو تشنجات متكررة بدون رجوع للوعي بينها."
      },
      {
        "q": "بنزوديازيبين: الجرعات؟",
        "a": "لورازيبام 0.1 مجم/كجم وريد (أقصى 4 مجم، تتكرر مرة)، أو ميدازولام 10 مجم عضل لو أكتر من 40 كجم، أو ديازيبام 0.15-0.2 مجم/كجم وريد (أقصى 10 مجم)."
      },
      {
        "q": "الخط التاني في الحالة الصرعية؟",
        "a": "ليفيتيراسيتام 60 مجم/كجم (أقصى 4500)، أو فوسفينيتوين 20 مجم PE/كجم (أقصى 1500)، أو فالبروات 40 مجم/كجم (أقصى 3000)."
      },
      {
        "q": "الحالة الصرعية المقاومة؟",
        "a": "تنبيب وتسريب مخدر مع EEG مستمر: ميدازولام أو بروبوفول أو كيتامين أو ثيوبنتال، وهدف كبت 24-48 ساعة."
      },
      {
        "q": "أهداف TBI؟",
        "a": "ضغط المخ أقل من 22، CPP 60-70، ضغط انقباضي 100-110 حسب العمر، PaCO2 35-40، صوديوم 135-145، جلوكوز 140-180."
      },
      {
        "q": "مراحل علاج ضغط المخ؟",
        "a": "0-1: رأس 30°، تهدئة، حرارة طبيعية، درناج، علاج أسموزي. 2: PaCO2 32-35 قصير + NMB. 3: باربيتيورات وفتح قحف."
      },
      {
        "q": "ثلاثية كوشينج؟",
        "a": "ارتفاع ضغط مع اتساع ضغط النبض، وبطء نبض، وتنفس غير منتظم، مع حدقة متسعة: فتق وشيك."
      },
      {
        "q": "ورم دموي فوق الجافية مقابل تحت الجافية؟",
        "a": "فوق الجافية: عدسي، مش بيعدي الدروز، فترة صفاء، شريان السحايا الأوسط. تحت الجافية: هلالي، بيعدي الدروز، أوردة الجسر."
      },
      {
        "q": "إذابة الجلطة: الأدوية والجرعات؟",
        "a": "تينيكتيبلاز 0.25 مجم/كجم بلعة (أقصى 25 مجم) أو ألتيبلاز 0.9 مجم/كجم (أقصى 90 مجم، 10% بلعة)."
      },
      {
        "q": "ICH: خفض الضغط وعكس مضادات التجلط؟",
        "a": "انقباضي 150-220 يعني خفض لحوالي 140 (مش أقل من 110) خلال ساعة. وارفارين: PCC رباعي + فيتامين ك 10 مجم. دابيغاتران: إيداروسيزوماب 5 جم. Xa: أنديكسانيت أو PCC 50 وحدة/كجم."
      }
    ]
  },
  {
    "id": "ch17",
    "n": 17,
    "en": "Toxicology & anaphylaxis",
    "ar": "السموم والحساسية المفرطة",
    "html": "<p><i><span class=\"tm\">EXTRIP</span> · <span class=\"tm\">Resuscitation Council UK</span> <span class=\"tm\">anaphylaxis 2021</span> · <span class=\"tm\">WAO 2020</span></i></p>\n<h4 class=\"sh\">المدخل العام للتسمم</h4>\n<ul><li>مجرى الهواء والتنفس والدورة والجلوكوز. و <span class=\"tm\">ECG</span> للـ <span class=\"tm\">QRS</span> والـ <span class=\"tm\">QTc</span>. وغازات الدم مع فجوة أنيونات وفجوة أسمولية.</li><li>مستوى الباراسيتامول والساليديلات في كل جرعة زائدة متعمدة، وحدد الـ <span class=\"tm\">toxidrome</span>.</li><li>إزالة التلوث: فحم نشط 50 جم خلال ساعة واحدة بس، ومجرى هواء محمي، لجرعة سامة من دواء بيتربط بالفحم. ومش للكحولات والمعادن والليثيوم والحديد والمواد الكاوية والهيدروكربونات.</li><li>الترياق، ثم زيادة الإخراج: قلوية البول للساليديلات، وغسيل كلوي بمعايير <span class=\"tm\">EXTRIP</span>.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>الـ <span class=\"tm\">Toxidrome</span></th><th>الملامح</th><th>أمثلة</th></tr></thead><tbody><tr><td><b>كوليني</b></td><td><span class=\"tm\">DUMBELS/SLUDGE</span>: إسهال، وتبول، وتضيق حدقة، وبطء نبض، وإفرازات شعبية وتشنج شعبي، وقيء، ودموع، وسيلان لعاب، مع ارتعاش عضلي وضعف</td><td>مبيدات الفوسفات العضوي والكارباميت وأسلحة الأعصاب</td></tr><tr><td><b>مضاد كوليني</b></td><td>حار وناشف وأحمر وأعمى بتوسع حدقة، وهذيان، واحتباس بول، وتسرع نبض</td><td>مضادات الاكتئاب ثلاثية الحلقات، ومضادات الهيستامين، والأتروبين، والداتورة</td></tr><tr><td><b>محاكي ودّي</b></td><td>ارتفاع ضغط وتسرع نبض وارتفاع حرارة وتوسع حدقة وتعرق وهيجان</td><td>الأمفيتامين والكوكايين والترامادول في مصر، مع تشنجات</td></tr><tr><td><b>أفيوني</b></td><td>غيبوبة، ونقص معدل التنفس، وحدقات نقطية</td><td>الهيروين والمورفين والترامادول والميثادون</td></tr><tr><td><b>متلازمة السيروتونين</b></td><td>ارتجاج عضلي مستحث أو عيني، وفرط منعكسات، وارتفاع حرارة، وهيجان، وإسهال</td><td><span class=\"tm\">SSRIs</span> مع ترامادول أو لينيزوليد أو أزرق الميثيلين، والعلاج سايبروهيبتادين وتبريد وبنزوديازيبين</td></tr></tbody></table></div>\n<h4 class=\"sh\">17.1 السموم والترياقات</h4>\n<div class=\"tw\"><table><thead><tr><th>السم</th><th>التعامل</th></tr></thead><tbody><tr><td><b>الفوسفات العضوي</b> شائع جدا في مصر</td><td>إزالة التلوث، واخلع الهدوم واغسل الجلد، وحماية الفريق. أتروبين 2 مجم وريد، وضاعف الجرعة كل 5 دقائق لحد ما يتم الأتربة: صدر نضيف بالسمع، ونبض أكتر من 80، وضغط انقباضي أكتر من 80، وإبط ناشف، وحدقات مش نقطية. ثم تسريب 10 لـ 20% من إجمالي جرعة التحميل في الساعة. والأوكسيمات، براليدوكسيم 30 مجم/كجم ثم 8 مجم/كجم/ساعة، دليلها ضعيف وتعطى مبكرا لو متاحة. وبنزوديازيبين للتشنجات. وتتجنب سكساميثونيوم لأنه بيعمل بلوك مطول. وراقب المتلازمة الوسطية من 24 لـ 96 ساعة: ضعف قريب وعضلات الرقبة وفشل تنفسي.</td></tr><tr><td><b>الباراسيتامول</b></td><td>خط العلاج على المنحنى، في المملكة المتحدة 100 مجم/لتر عند 4 ساعات، وفي أمريكا 150. و <span class=\"tm\">NAC</span> نظام 21 ساعة: 150 مجم/كجم على ساعة، ثم 50 مجم/كجم على 4 ساعات، ثم 100 مجم/كجم على 16 ساعة. أو <span class=\"tm\">SNAP</span> نظام 12 ساعة: 100 مجم/كجم على ساعتين ثم 200 مجم/كجم على 10 ساعات، وتفاعلاته أقل. والجرعات المتقطعة أو الوقت غير معروف أو أكتر من 150 مجم/كجم: عالج بغض النظر عن المستوى. ومعايير <span class=\"tm\">King</span> للزرع في فصل الكبد.</td></tr><tr><td><b>الساليديلات</b></td><td>قلاء تنفسي مختلط مع حماض وفجوة أنيونات عالية. بيكربونات وريد لـ درجة حموضة بول 7.5 لـ 8.5، مع تعويض البوتاسيوم. وغسيل دموي لو المستوى أكتر من 90 لـ 100 مجم/دل، أو تغير الوعي، أو درجة حموضة 7.2 أو أقل، أو فشل كلوي، أو وذمة رئوية. وتتجنب التنبيب لو ممكن، وحافظ على فرط التهوية، ولو لازم طابق التهوية الدقيقة.</td></tr><tr><td><b>مضادات الاكتئاب ثلاثية الحلقات</b></td><td><span class=\"tm\">QRS</span> أكتر من 100 مللي ثانية، أو موجة <span class=\"tm\">R</span> في <span class=\"tm\">aVR</span> أكتر من 3 مم، أو تشنجات، أو هبوط ضغط: بيكربونات صوديوم 8.4% واحد لـ 2 ملليمول/كجم بلعات، والهدف درجة حموضة 7.45 لـ 7.55، مع حمل صوديوم. وبنزوديازيبين للتشنجات، ونورأدرينالين لهبوط الضغط، ومستحلب دهني لو مقاوم. وممنوع فيزوستيجمين أو فلومازينيل.</td></tr><tr><td><b>حاصرات بيتا وحاصرات قنوات الكالسيوم</b></td><td>سوائل، وكالسيوم، كلوريد 10% عشرة لـ عشرين مل أو غلوكونات تلاتين لـ ستين مل، وأتروبين، وإنسولين بجرعة عالية، واحد وحدة/كجم بلعة ثم 1 لـ 10 وحدة/كجم/ساعة مع دكستروز، وحافظ على بوتاسيوم أكتر من 3. ونورأدرينالين أو أدرينالين، وجلوكاجون 5 لـ 10 مجم وريد لحاصرات بيتا، ومستحلب دهني 20% واحد فاصلة خمسة مل/كجم، وتنظيم نبض، و <span class=\"tm\">VA-ECMO</span>.</td></tr><tr><td><b>الديجوكسين</b></td><td><span class=\"tm\">Fab</span> النوعي: عدد الفيالات حوالي مستوى المصل بالنانوجرام/مل × الوزن بالكيلو ÷ 100. وعشرة فيالات تجريبية في الحاد، أو 2 لـ 3 في المزمن، لو مهدد للحياة. وفرط البوتاسيوم في التسمم الحاد يعني إنذار سيء، ويعالج بالـ <span class=\"tm\">Fab</span>، والكالسيوم مش خطير زي ما كان بيتقال، بس مش أول حاجة.</td></tr><tr><td><b>الميثانول والإيثيلين جليكول</b></td><td>فجوة أنيونات عالية مع فجوة أسمولية عالية. فوميبيزول 15 مجم/كجم ثم 10 مجم/كجم كل 12 ساعة، أو إيثانول لـ 100 لـ 150 مجم/دل. وغسيل كلوي حسب <span class=\"tm\">EXTRIP</span> للحماض الشديد بدرجة حموضة 7.15 أو أقل، أو أعراض بصرية في الميثانول، أو غيبوبة وتشنجات، أو فشل كلوي في الإيثيلين جليكول، أو مستويات عالية جدا. وحمض الفولينيك 50 مجم كل 6 ساعات للميثانول، وثيامين مع بيريدوكسين للإيثيلين جليكول.</td></tr><tr><td><b>أول أكسيد الكربون</b></td><td><span class=\"tm\">SpO2</span> بيطلع طبيعي كذبا، فقس <span class=\"tm\">COHb</span> بالقياس التعاوني. وأكسجين 100%، ونصف العمر بينزل من 300 لـ حوالي 75 دقيقة. وأكسجين عالي الضغط لو تغير الوعي أو عجز عصبي أو <span class=\"tm\">COHb</span> أكتر من 25% أو حمل أكتر من 15% أو نقص تروية قلبية. وفكر في السيانات في استنشاق الدخان، وهيدروكسوكوبالامين 5 جم.</td></tr><tr><td><b>الأفيونات</b></td><td>نالوكسون 0.04 لـ 0.4 مجم وريد معاير للتنفس، و2 مجم لو انقطاع نفس أو توقف. وتسريب بثلثي جرعة العكس في الساعة، لأن نصف عمره حوالي ساعة.</td></tr><tr><td><b>فوسفيد الألومنيوم أو الزنك</b> قرص القمح، شائع في مصر</td><td>مفيش ترياق. والفوسفين بيعمل صدمة مقاومة والتهاب عضلة قلب وحماض شديد واضطراب نظم، والوفاة غالبا أكتر من 50%. دعم: عناية مبكرة، ورافعات ضغط ومقويات قلب، وتصحيح الحماض والبوتاسيوم والماغنيسيوم، وعلاج اضطراب النظم، و <span class=\"tm\">VA-ECMO</span> للصدمة القلبية المقاومة. وتتجنب غسيل المعدة بالماء لأنه بيطلق فوسفين أكتر، والغسيل بالزيت المستخدم محليا دليله ضعيف. وحماية الفريق.</td></tr><tr><td><b>الليثيوم</b></td><td>رعشة وترنح وتشوش وتشنجات، والتسمم المزمن أسوأ عند مستويات أقل. وقف الليثيوم، وسوائل متساوية الأوسمولية، وتتجنب مضادات الالتهاب غير الستيرويدية ومثبطات الإنزيم المحول والمدرات. وغسيل كلوي لو المستوى أكتر من 4.0 ملليمول/لتر مع فشل كلوي، أو علامات عصبية حسب <span class=\"tm\">EXTRIP</span>.</td></tr><tr><td><b>الميتفورمين</b> حماض لاكتيك مرتبط بالميتفورمين</td><td>حماض لاكتيك شديد، غالبا درجة حموضة أقل من 7.1، مع فشل كلوي. وغسيل كلوي لو اللاكتات أكتر من 20 ملليمول/لتر، أو درجة حموضة 7.0 أو أقل، أو صدمة، أو فشل الرعاية القياسية.</td></tr><tr><td><b>لدغة العقرب</b> في مصر</td><td>عاصفة ودية ذاتية، ووذمة رئوية، والتهاب عضلة قلب: دعم، وترياق حيث يلزم، وبرازوسين لارتفاع الضغط والزيادة الأدرينالية، وتنفس غير باضع أو تهوية للوذمة، وبنزوديازيبين.</td></tr></tbody></table></div>\n<h4 class=\"sh\">17.2 الحساسية المفرطة حسب <span class=\"tm\">Resuscitation Council UK</span> <span class=\"tm\">2021</span> و <span class=\"tm\">WAO 2020</span></h4>\n<p><b>1.</b> أدرينالين عضل 0.5 مجم، يعني نصف مل من 1 مجم/مل، في الوجه الأمامي الجانبي من الفخذ، وللطفل 0.01 مجم/كجم. وتتكرر كل 5 دقائق لو مفيش تحسن. وشيل السبب، ونيّم المريض مستلقي مع رفع الرجلين، وأكسجين، وبلعة سوائل وريد 500 لـ 1000 مل.</p>\n<p><b>2.</b> مفيش تحسن بعد جرعتين عضل يعني حساسية مفرطة مقاومة: تسريب أدرينالين وريد، مثلا 1 مجم في 100 مل، ابدأ 0.5 لـ 1 مل/كجم/ساعة يعني 0.05 لـ 0.1 ميكروجرام/كجم/دقيقة، وعاير، مع استمرار السوائل. وأضف رافع ضغط تاني، نورأدرينالين أو فازوبريسين، وجلوكاجون 1 لـ 2 مجم لو على حاصر بيتا. والبلعة الوريدية من الأدرينالين، 20 لـ 50 ميكروجرام، بس بإيد خبيرة.</p>\n<p>وحسب <span class=\"tm\">RC UK 2021</span>: الكورتيزون مش روتيني بقى، ويتفكر في التفاعلات المقاومة أو الربو. ومضادات الهيستامين لأعراض الجلد بس بعد الاستقرار. وخذ تربتاز الخلايا البدينة عند ساعة لـ ساعتين. وراقب 6 لـ 12 ساعة، لأن التفاعلات ثنائية الطور بتحصل.</p>",
    "questions": [
      {
        "q": "إمتى ينفع الفحم النشط؟",
        "opts": [
          "A. خلال ساعة واحدة بس، بمجرى هواء محمي، لجرعة سامة من دواء بيتربط بالفحم، ومش للكحولات والمعادن والليثيوم والحديد والكاويات والهيدروكربونات.",
          "B. في كل تسمم.",
          "C. بعد 6 ساعات.",
          "D. للحديد."
        ],
        "ans": "A",
        "why": "الفقرة: activated charcoal 50 g only within 1 h, airway protected، for a toxic dose of a charcoal-binding drug (not for alcohols, metals, lithium, iron, corrosives, hydrocarbons).",
        "others": [
          "B — مش في كل التسممات.",
          "C — بعد ساعة مفيش فايدة.",
          "D — الحديد مش بيتربط بالفحم."
        ]
      },
      {
        "q": "تسمم الفوسفات العضوي: إمتى تعتبر المريض أتربة؟",
        "opts": [
          "A. صدر نضيف، ونبض أكتر من 80، وضغط انقباضي أكتر من 80، وإبط ناشف، وحدقات مش نقطية.",
          "B. بعد جرعة أتروبين واحدة.",
          "C. لما الحدقات تتوسع بس.",
          "D. مفيش معيار."
        ],
        "ans": "A",
        "why": "النص: until atropinised: clear chest on auscultation, HR >80, SBP >80, dry axillae, pupils no longer pinpoint.",
        "others": [
          "B — الجرعة بتتضاعف كل 5 دقائق.",
          "C — مش لوحدها.",
          "D — فيه معايير واضحة."
        ]
      },
      {
        "q": "مضاد الترياق في تسمم ثلاثية الحلقات مع QRS أكتر من 100؟",
        "opts": [
          "A. بيكربونات صوديوم 8.4% واحد لـ 2 ملليمول/كجم، والهدف pH 7.45-7.55، مع حمل صوديوم.",
          "B. فيزوستيجمين.",
          "C. فلومازينيل.",
          "D. كالسيوم."
        ],
        "ans": "A",
        "why": "الجدول: 8.4% sodium bicarbonate 1-2 mmol/kg boluses، target pH 7.45-7.55، وNo physostigmine/flumazenil.",
        "others": [
          "B — ممنوع.",
          "C — ممنوع.",
          "D — مش الترياق."
        ]
      },
      {
        "q": "عدد فيالات Fab في تسمم الديجوكسين؟",
        "opts": [
          "A. المستوى بالنانوجرام/مل × الوزن بالكيلو ÷ 100، و10 فيالات تجريبية في الحاد.",
          "B. فيال واحد دايما.",
          "C. 20 فيال دايما.",
          "D. مفيش معادلة."
        ],
        "ans": "A",
        "why": "الجدول: number of vials ≈ serum level (ng/mL) × weight (kg) ÷ 100، empiric 10 vials (acute) or 2-3 (chronic).",
        "others": [
          "B — ناقص.",
          "C — مش المعادلة.",
          "D — فيه معادلة."
        ]
      },
      {
        "q": "جرعة الأدرينالين في الحساسية المفرطة؟",
        "opts": [
          "A. 0.5 مجم عضل في الفخذ الأمامي الجانبي، وتتكرر كل 5 دقائق لو مفيش تحسن، وللطفل 0.01 مجم/كجم.",
          "B. 0.5 مجم وريد بسرعة.",
          "C. 1 مجم عضل مرة واحدة.",
          "D. استنشاق."
        ],
        "ans": "A",
        "why": "الخطوة 1: Adrenaline IM 0.5 mg into anterolateral thigh، repeat every 5 min، child 0.01 mg/kg. والبلعة الوريدية 20-50 ميكروجرام بإيد خبيرة بس.",
        "others": [
          "B — خطر إلا بإيد خبيرة وبجرعة أصغر.",
          "C — الجرعة غلط.",
          "D — مش الطريق."
        ]
      }
    ],
    "cards": [
      {
        "q": "فجوتان في التسمم؟",
        "a": "فجوة أنيونات وفجوة أسمولية في غازات الدم، مع مستوى باراسيتامول وساليديلات في كل جرعة متعمدة."
      },
      {
        "q": "كوليني مقابل مضاد كوليني؟",
        "a": "كوليني: إسهال وتبول وتضيق حدقة وبطء نبض وإفرازات (DUMBELS). مضاد كوليني: حار وناشف وأحمر وأعمى وهذيان واحتباس بول."
      },
      {
        "q": "الفوسفات العضوي: الأتروبين؟",
        "a": "2 مجم وريد، وضاعف كل 5 دقائق لحد الأتربة (صدر نضيف، نبض >80، ضغط >80، إبط ناشف، حدقات مش نقطية)، ثم تسريب 10-20% من جرعة التحميل/ساعة."
      },
      {
        "q": "الباراسيتامول: نظام NAC؟",
        "a": "21 ساعة: 150 مجم/كجم على ساعة، ثم 50 على 4 ساعات، ثم 100 على 16 ساعة. أو SNAP 12 ساعة: 100 على ساعتين ثم 200 على 10 ساعات."
      },
      {
        "q": "الساليديلات؟",
        "a": "قلاء تنفسي مع حماض عالي الفجوة. بيكربونات لـ pH بول 7.5-8.5 مع بوتاسيوم. غسيل دموي لو المستوى 90-100 مجم/دل أو pH 7.2 أو أقل أو فشل كلوي."
      },
      {
        "q": "حاصرات بيتا وCCB: العلاج؟",
        "a": "سوائل وكالسيوم وأتروبين، إنسولين عالي الجرعة 1 وحدة/كجم ثم 1-10 وحدة/كجم/ساعة مع دكستروز، وجلوكاجون 5-10 مجم، ومستحلب دهني، وVA-ECMO."
      },
      {
        "q": "أول أكسيد الكربون؟",
        "a": "SpO2 طبيعي كذبا، فقس COHb. أكسجين 100%، وأكسجين عالي الضغط لو تغير وعي أو COHb >25% أو حمل >15% أو نقص تروية قلبية."
      },
      {
        "q": "الليثيوم؟",
        "a": "وقف الليثيوم، سوائل متساوية الأوسمولية، تجنب NSAIDs وACEi والمدرات. غسيل كلوي لو المستوى >4.0 مع فشل كلوي أو علامات عصبية."
      },
      {
        "q": "فوسفيد الألومنيوم؟",
        "a": "مفيش ترياق، صدمة قلبية وحماض شديد، وفاة غالبا >50%. دعم وVA-ECMO، وتتجنب غسيل المعدة بالماء."
      },
      {
        "q": "الحساسية المفرطة: بعد جرعتين عضل بدون تحسن؟",
        "a": "تسريب أدرينالين وريد 0.05-0.1 ميكروجرام/كجم/دقيقة مع سوائل، ورافع ضغط تاني، وجلوكاجون لو على حاصر بيتا. الكورتيزون مش روتيني، وتربتاز عند 1-2 ساعة، ومراقبة 6-12 ساعة."
      }
    ]
  },
  {
    "id": "ch18",
    "n": 18,
    "en": "Haematology & coagulation in ICU",
    "ar": "أمراض الدم والتجلط في العناية المركزة",
    "html": "<p><i><span class=\"tm\">ESC/ESO/ISTH</span> لإرشادات العكس · <span class=\"tm\">ASH HIT 2018</span> · <span class=\"tm\">ISTH DIC</span> · <span class=\"tm\">CRASH-2</span></i></p>\n<h4 class=\"sh\">18.1 عكس مضادات التجلط</h4>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>العكس</th><th>ملاحظات</th></tr></thead><tbody><tr><td><b>هيبارين غير مجزأ</b> <span class=\"tm\">UFH</span></td><td>بروتامين 1 مجم لكل 100 وحدة من الهيبارين اللي اتاخد في آخر 2 لـ 3 ساعات، بحد أقصى 50 مجم، وريد ببطء، وفيه هبوط ضغط وتأق</td><td>نصف العمر 60 لـ 90 دقيقة، وتابع <span class=\"tm\">aPTT</span> أو <span class=\"tm\">anti-Xa</span></td></tr><tr><td><b>هيبارين منخفض الوزن الجزيئي</b> إينوكسابارين</td><td>بروتامين 1 مجم لكل 1 مجم إينوكسابارين خلال 8 ساعات، و0.5 مجم/مجم لو من 8 لـ 12 ساعة، والعكس حوالي 60% بس</td><td>بيتراكم لو تصفية الكرياتينين أقل من 30</td></tr><tr><td><b>وارفارين</b></td><td><span class=\"tm\">PCC</span> رباعي العامل 25 لـ 50 وحدة/كجم حسب <span class=\"tm\">INR</span>، مع فيتامين ك 10 مجم وريد. و <span class=\"tm\">FFP</span> 15 مل/كجم بس لو الـ <span class=\"tm\">PCC</span> مش متاح</td><td>تحقق من <span class=\"tm\">INR</span> بعد 30 دقيقة من الـ <span class=\"tm\">PCC</span></td></tr><tr><td><b>دابيغاتران</b></td><td>إيداروسيزوماب 5 جم وريد، والغسيل الكلوي بيشيل دابيغاتران</td><td>زمن الثرومبين الطبيعي بينفي المستويات المعتبرة</td></tr><tr><td><b>أبيكسابان وريفاروكسابان وإيدوكسابان</b></td><td>أنديكسانيت ألفا بالجرعة حسب الدواء والتوقيت، أو <span class=\"tm\">4F-PCC</span> 50 وحدة/كجم</td><td>مستوى <span class=\"tm\">anti-Xa</span> معاير للدواء</td></tr><tr><td><b>مضادات الصفائح</b></td><td>نقل صفائح بس لنزيف مهدد للحياة أو جراحة، ومش روتيني في النزيف داخل المخ حسب <span class=\"tm\">PATCH</span>. وديسموبريسين 0.3 ميكروجرام/كجم ممكن يفيد</td><td>تأثير الأسبرين بيستمر 7 لـ 10 أيام</td></tr><tr><td><b>مذيبات الجلطة</b></td><td>كريوبريسيبيتات للفيبرينوجين 10 وحدات، و <span class=\"tm\">TXA</span> 1 جم</td><td>الهدف فيبرينوجين أكتر من 1.5 جم/لتر</td></tr></tbody></table></div>\n<h4 class=\"sh\">18.2 النزيف الشديد</h4>\n<ul><li>فعّل بروتوكول نقل الدم الشديد: كرات دم حمراء و <span class=\"tm\">FFP</span> وصفائح بنسبة 1:1:1 حسب <span class=\"tm\">PROPPR</span> لحد ما التحاليل أو اختبارات التخثر اللزجة توجه. و <span class=\"tm\">TXA</span> 1 جم على 10 دقائق و1 جم على 8 ساعات خلال 3 ساعات من الإصابة حسب <span class=\"tm\">CRASH-2</span>، ومن نزيف ما بعد الولادة حسب <span class=\"tm\">WOMAN</span>، ومش في النزيف الهضمي حسب <span class=\"tm\">HALT-IT</span>.</li><li>حافظ على: فيبرينوجين أكتر من 1.5 لـ 2 جم/لتر بالكريوبريسيبيتات أو مركز الفيبرينوجين، وصفائح أكتر من 50، وأكتر من 100 في إصابة المخ، وكالسيوم متأين أكتر من 1.1، وحرارة أكتر من 36، ودرجة حموضة أكتر من 7.2.</li><li>اختبارات التخثر اللزجة: <span class=\"tm\">TEG</span> أو <span class=\"tm\">ROTEM</span>. وطول <span class=\"tm\">R</span> أو <span class=\"tm\">CT</span> يعني عوامل تجلط، فـ <span class=\"tm\">FFP</span> أو <span class=\"tm\">PCC</span>. و <span class=\"tm\">K</span> أو زاوية ألفا أو <span class=\"tm\">A10</span> منخفضة يعني فيبرينوجين، فكريو أو فيبرينوجين. و <span class=\"tm\">MA</span> أو <span class=\"tm\">MCF</span> منخفضة يعني صفائح مع أو بدون فيبرينوجين. و <span class=\"tm\">LY30</span> أو <span class=\"tm\">ML</span> عالية يعني تحلل الفيبرين، فـ <span class=\"tm\">TXA</span>.</li><li>الثلاثي القاتل: انخفاض حرارة، وحماض، واعتلال تخثر، وكمان نقص كالسيوم الدم، يعني أربعة.</li></ul>\n<h4 class=\"sh\">18.3 <span class=\"tm\">HIT</span> و <span class=\"tm\">DIC</span> و <span class=\"tm\">TTP</span></h4>\n<div class=\"tw\"><table><thead><tr><th>الحالة</th><th>النقاط الأساسية</th></tr></thead><tbody><tr><td><b><span class=\"tm\">HIT</span></b> نقص الصفائح المستحث بالهيبارين</td><td>نقص الصفائح أكتر من 50% في يوم 5 لـ 10 من الهيبارين، وأبكر لو فيه تعرض قريب، مع تجلط. ودرجة <span class=\"tm\">4Ts</span>، يعني نقص الصفائح والتوقيت والتجلط وسبب تاني، و3 أو أقل احتمال منخفض. ولو متوسط أو عالي: وقف كل هيبارين، حتى الغسيل والخطوط المغطاة، وابعت <span class=\"tm\">anti-PF4</span> مع أو بدون اختبار وظيفي، وابدأ مضاد تجلط غير هيباريني: أرجاتروبان 0.5 لـ 2 ميكروجرام/كجم/دقيقة و <span class=\"tm\">aPTT</span> 1.5 لـ 3 أضعاف، ويتقلل في فشل الكبد، أو بيفاليرودين أو فونداپارينوكس أو <span class=\"tm\">DOAC</span>. ومفيش نقل صفائح، ومفيش وارفارين لحد ما الصفائح ترجع.</td></tr><tr><td><b><span class=\"tm\">DIC</span></b> تجلط منتشر داخل الأوعية</td><td>درجة <span class=\"tm\">ISTH</span> بتشمل الصفائح و <span class=\"tm\">D-dimer</span> أو مؤشرات الفيبرين وطول <span class=\"tm\">PT</span> والفيبرينوجين، و5 أو أكتر يعني <span class=\"tm\">DIC</span> صريح. وعالج السبب، وعوض بس لو فيه نزيف أو إجراء: صفائح أقل من 50، وفيبرينوجين أقل من 1.5، و <span class=\"tm\">FFP</span> لو <span class=\"tm\">PT</span> أكتر من 1.5 ضعف. و <span class=\"tm\">DIC</span> التجلطي في التعفن يعني هيبارين وقائي.</td></tr><tr><td><b><span class=\"tm\">TTP</span></b> فرفرية نقص الصفائح الخثارية</td><td>انحلال دم دقيق الأوعية، يعني شستوسايت وارتفاع <span class=\"tm\">LDH</span>، مع نقص صفائح، ومع أو بدون أعراض عصبية أو كلوية. ودرجة <span class=\"tm\">PLASMIC</span> 6 أو أكتر يعني خطر عالي. وتبديل بلازما عاجل مع كورتيزون وكابلاكيزوماب، وريتوكسيماب. وتتجنب نقل الصفائح إلا لنزيف مهدد للحياة. و <span class=\"tm\">ADAMTS13</span> أقل من 10% بيأكد.</td></tr></tbody></table></div>\n<h4 class=\"sh\">تسريب الهيبارين بالوزن، للجلطات الوريدية ومتلازمة الشريان التاجي</h4>\n<p>الجلطات الوريدية: بلعة 80 وحدة/كجم، ثم 18 وحدة/كجم/ساعة، وعاير على <span class=\"tm\">aPTT</span> 1.5 لـ 2.5 ضعف الضابط، أو <span class=\"tm\">anti-Xa</span> 0.3 لـ 0.7 وحدة/مل، ويتقاس بعد 6 ساعات من كل تغيير. ومتلازمة الشريان التاجي: 60 وحدة/كجم بحد أقصى 4000، ثم 12 وحدة/كجم/ساعة بحد أقصى 1000 وحدة/ساعة. وإينوكسابارين العلاجي 1 مجم/كجم كل 12 ساعة، وكل 24 ساعة لو تصفية الكرياتينين أقل من 30، والوقائي 40 مجم يوميا.</p>",
    "questions": [
      {
        "q": "عكس الوارفارين؟",
        "opts": [
          "A. PCC رباعي العامل 25-50 وحدة/كجم حسب INR مع فيتامين ك 10 مجم وريد، وFFP 15 مل/كجم بس لو PCC مش متاح.",
          "B. FFP فقط.",
          "C. بروتامين.",
          "D. إيداروسيزوماب."
        ],
        "ans": "A",
        "why": "الجدول: 4-factor PCC 25-50 U/kg + vitamin K 10 mg IV؛ FFP 15 mL/kg only if PCC not available.",
        "others": [
          "B — بديل فقط.",
          "C — للهيبارين.",
          "D — للدابيغاتران."
        ]
      },
      {
        "q": "جرعة بروتامين لهيبارين غير مجزأ؟",
        "opts": [
          "A. 1 مجم لكل 100 وحدة من الهيبارين في آخر 2-3 ساعات، بحد أقصى 50 مجم، وريد ببطء.",
          "B. 1 مجم لكل 10 وحدات.",
          "C. 50 مجم دايما.",
          "D. مفيش عكس."
        ],
        "ans": "A",
        "why": "الجدول: Protamine 1 mg per 100 U of heparin given in the last 2-3 h (max 50 mg, slow IV).",
        "others": [
          "B — عشرة أضعاف.",
          "C — الجرعة حسب الهيبارين.",
          "D — فيه عكس."
        ]
      },
      {
        "q": "TEG: R أو CT طويلة تعني إيه؟",
        "opts": [
          "A. نقص عوامل التجلط، يعني FFP أو PCC.",
          "B. نقص صفائح.",
          "C. تحلل فيبرين.",
          "D. نقص فيبرينوجين."
        ],
        "ans": "A",
        "why": "النص: R / CT long → clotting factors → FFP/PCC؛ وMA/MCF منخفضة → صفائح؛ وLY30 عالية → تحلل → TXA.",
        "others": [
          "B — دي MA/MCF.",
          "C — دي LY30/ML.",
          "D — دي K أو زاوية ألفا."
        ]
      },
      {
        "q": "HIT: إمتى تشك؟",
        "opts": [
          "A. نقص صفائح أكتر من 50% في يوم 5-10 من الهيبارين مع تجلط، و4Ts 3 أو أقل احتمال منخفض.",
          "B. أي نقص صفائح.",
          "C. نقص الصفائح في أول 24 ساعة.",
          "D. ارتفاع الصفائح."
        ],
        "ans": "A",
        "why": "النص: Platelet fall >50% on day 5-10 of heparin with thrombosis، و4Ts <=3 low probability.",
        "others": [
          "B — مش أي نقص.",
          "C — التوقيت مش متوافق.",
          "D — العكس."
        ]
      },
      {
        "q": "TTP: العلاج؟",
        "opts": [
          "A. تبديل بلازما عاجل مع كورتيزون وكابلاكيزوماب، وتجنب نقل الصفائح إلا لنزيف مهدد للحياة.",
          "B. نقل صفائح.",
          "C. هيبارين.",
          "D. مراقبة فقط."
        ],
        "ans": "A",
        "why": "الجدول: Urgent plasma exchange + steroids + caplacizumab؛ rituximab؛ avoid platelet transfusion (unless life-threatening bleeding).",
        "others": [
          "B — خطر.",
          "C — مش العلاج.",
          "D — قاتل."
        ]
      }
    ],
    "cards": [
      {
        "q": "عكس الدابيغاتران؟",
        "a": "إيداروسيزوماب 5 جم وريد، والغسيل الكلوي بيشيل دابيغاتران. زمن ثرومبين طبيعي بينفي المستويات المعتبرة."
      },
      {
        "q": "عكس أبيكسابان/ريفاروكسابان؟",
        "a": "أنديكسانيت ألفا حسب الدواء والتوقيت، أو 4F-PCC 50 وحدة/كجم."
      },
      {
        "q": "عكس الهيبارين منخفض الوزن؟",
        "a": "بروتامين 1 مجم لكل 1 مجم إينوكسابارين خلال 8 ساعات (0.5 مجم/مجم من 8-12 ساعة)، والعكس حوالي 60% بس."
      },
      {
        "q": "نقل الدم الشديد؟",
        "a": "بروتوكول نقل: RBC:FFP:صفائح 1:1:1 (PROPPR)، TXA 1 جم على 10 دقائق + 1 جم على 8 ساعات خلال 3 ساعات (CRASH-2/WOMAN)."
      },
      {
        "q": "الأهداف في النزيف الشديد؟",
        "a": "فيبرينوجين >1.5-2 جم/لتر، صفائح >50 (>100 في إصابة المخ)، كالسيوم متأين >1.1، حرارة >36، pH >7.2."
      },
      {
        "q": "الثلاثي القاتل؟",
        "a": "انخفاض حرارة، وحماض، واعتلال تخثر، ومعاهم نقص الكالسيوم."
      },
      {
        "q": "HIT: العلاج؟",
        "a": "وقف كل هيبارين، anti-PF4 ± اختبار وظيفي، ومضاد تجلط غير هيباريني: أرجاتروبان أو بيفاليرودين أو فوندابارينوكس أو DOAC. مفيش صفائح، ومفيش وارفارين قبل رجوع الصفائح."
      },
      {
        "q": "DIC: درجة ISTH؟",
        "a": "صفائح، D-dimer أو مؤشرات فيبرين، طول PT، فيبرينوجين، و5 أو أكتر = DIC صريح. عالج السبب، وعوض لو نزيف أو إجراء."
      },
      {
        "q": "TTP: درجة PLASMIC؟",
        "a": "6 أو أكتر خطر عالي، وADAMTS13 أقل من 10% بيأكد."
      },
      {
        "q": "تسريب هيبارين للجلطات الوريدية؟",
        "a": "بلعة 80 وحدة/كجم ثم 18 وحدة/كجم/ساعة، وعاير aPTT 1.5-2.5 ضعف أو anti-Xa 0.3-0.7، ويتقاس بعد 6 ساعات من كل تغيير."
      }
    ]
  },
  {
    "id": "ch19",
    "n": 19,
    "en": "Endocrine & obstetric emergencies, nutrition, prophylaxis",
    "ar": "الطوارئ الغدية والتوليد والتغذية والوقاية",
    "html": "<p><i><span class=\"tm\">Hyperglycaemic crises consensus 2024</span> · <span class=\"tm\">Endocrine Society</span> · <span class=\"tm\">ACOG/NICE</span> لتسمم الحمل · <span class=\"tm\">ESPEN 2023</span></i></p>\n<h4 class=\"sh\">19.1 الحماض الكيتوني السكري <span class=\"tm\">DKA</span> حسب إجماع 2024</h4>\n<div class=\"tw\"><table><thead><tr><th>البند</th><th>النقطة الأساسية</th></tr></thead><tbody><tr><td><b>التشخيص</b></td><td>جلوكوز 200 مجم/دل أو أكتر، أو سكري معروف، و <span class=\"tm\">DKA</span> سكري الدم الطبيعي مع مثبطات <span class=\"tm\">SGLT2</span>، مع كيتونات بيتا هيدروكسي بيوتيرات 3.0 ملليمول/لتر أو أكتر، ودرجة حموضة أقل من 7.3 أو بيكربونات أقل من 18.</td></tr><tr><td><b>السوائل</b></td><td>متساوي الأوسمولية، ملح 0.9% أو محلول بلوري متوازن، 500 لـ 1000 مل/ساعة في أول 2 لـ 4 ساعات، ثم حسب حالة الحجم.</td></tr><tr><td><b>البوتاسيوم أولا</b></td><td>بوتاسيوم أقل من 3.5: وقف الإنسولين واعطي بوتاسيوم لحد ما يوصل 3.5. ومن 3.5 لـ 5.0: أضف بوتاسيوم للسوائل وحافظ على 4 لـ 5. وأكتر من 5.0: مفيش بوتاسيوم، وأعد الفحص كل ساعتين.</td></tr><tr><td><b>الإنسولين</b></td><td>إنسولين عادي وريد بمعدل ثابت 0.1 وحدة/كجم/ساعة. ولما الجلوكوز ينزل أقل من 250 مجم/دل: أضف دكستروز 5 لـ 10% وقلل الإنسولين لـ 0.05 وحدة/كجم/ساعة، ومتوقفوش لحد ما الحماض الكيتوني يتحل. والـ <span class=\"tm\">DKA</span> الخفيف ممكن إنسولين سريع تحت الجلد.</td></tr><tr><td><b>الانتهاء</b></td><td>كيتونات أقل من 0.6 ملليمول/لتر، ودرجة حموضة وريدية 7.3 أو أكتر، أو بيكربونات 18 أو أكتر. واعطي إنسولين قاعدي تحت الجلد قبل وقف التسريب بساعة لـ ساعتين.</td></tr><tr><td><b>البيكربونات</b></td><td>بس لو درجة الحموضة أقل من 7.0. والفوسفات بس لو أقل من 1 مجم/دل أو ضعف قلبي أو تنفسي.</td></tr><tr><td><b>حالة فرط السكر الأسمولية</b> <span class=\"tm\">HHS</span></td><td>جلوكوز 600 مجم/دل أو أكتر، وأسمولية فعالة أكتر من 300، وكيتونات قليلة. السوائل أولا، ونزول أسمولية أبطأ، 3 لـ 8 ملي أسمول/كجم/ساعة. والإنسولين بس لما الجلوكوز يبطل ينزل بالسوائل، 0.05 وحدة/كجم/ساعة.</td></tr></tbody></table></div>\n<h4 class=\"sh\">19.2 طوارئ غدية تانية</h4>\n<div class=\"tw\"><table><thead><tr><th>الطوارئ</th><th>العلاج</th></tr></thead><tbody><tr><td><b>أزمة الكظر</b></td><td>صدمة، ونقص صوديوم، وفرط بوتاسيوم، ونقص سكر، أو مريض على كورتيزون طويل. هيدروكورتيزون 100 مجم وريد فورا، ثم 200 مجم/24 ساعة تسريب أو 50 مجم كل 6 ساعات. وملح 1 لتر في أول ساعة. ومتستناش نتيجة الكورتيزول، وخد عينة أولا لو ممكن.</td></tr><tr><td><b>عاصفة الغدة الدرقية</b></td><td>درجة <span class=\"tm\">Burch-Wartofsky</span> 45 أو أكتر. بروبرانولول 60 لـ 80 مجم فموي كل 4 ساعات أو إسمولول. و <span class=\"tm\">PTU</span> تحميل 500 لـ 1000 مجم ثم 250 مجم كل 4 ساعات، أو ميثيمازول 20 مجم كل 4 لـ 6 ساعات. واليود، لوغول، بعد ساعة من مضاد الدرقية. وهيدروكورتيزون 100 مجم كل 8 ساعات. وتبريد بدون أسبرين، وعالج المحفز.</td></tr><tr><td><b>غيبوبة الوذمة المخاطية</b></td><td>انخفاض حرارة، ونقص تهوية، ونقص صوديوم، وبطء نبض. هيدروكورتيزون أولا 100 مجم كل 8 ساعات، ثم ليفوثيروكسين وريد تحميل 200 لـ 400 ميكروجرام، ثم 50 لـ 100 ميكروجرام/يوم وريد. وتدفئة سلبية، وتهوية لو لزم.</td></tr><tr><td><b>نقص سكر الدم</b></td><td>أقل من 70 مجم/دل مع أعراض، أو أقل من 54. دكستروز 10% مية وخمسين لـ ميتين مل وريد، أو 50% خمسين مل، وجلوكاجون 1 مجم عضل لو مفيش مجرى. وثيامين أولا في مدمني الكحول. ودوّر على السبب: إنسولين، أو سلفونيل يوريا يعني أوكتريوتيد، أو تعفن، أو فشل كبد، أو كظر.</td></tr></tbody></table></div>\n<h4 class=\"sh\">19.3 طوارئ التوليد في العناية</h4>\n<div class=\"tw\"><table><thead><tr><th>المشكلة</th><th>النقاط الأساسية</th></tr></thead><tbody><tr><td><b>تسمم الحمل الشديد والإرجاج</b></td><td>سلفات الماغنيسيوم 4 جم وريد على 5 لـ 15 دقيقة، ثم 1 جم/ساعة لمدة 24 ساعة، بعد الولادة أو آخر تشنج. والتشنج المتكرر يعني 2 لـ 4 جم كمان. وراقب المنعكسات، ومعدل التنفس أكتر من 12، والبول أكتر من 30 مل/ساعة. والمستوى العلاجي 2 لـ 3.5 ملليمول/لتر. والتسمم يعني وقف الماغنيسيوم وجلوكونات الكالسيوم 10% عشرة مل. وضغط 160/110 أو أكتر: لابيتالول 20 مجم وريد وتتكرر 40 ثم 80، أو هيدرالازين 5 لـ 10 مجم وريد، أو نيفيديبين فموي 10 مجم. والهدف حوالي 140/90. والولادة هي العلاج.</td></tr><tr><td><b><span class=\"tm\">HELLP</span></b></td><td>انحلال دم وارتفاع إنزيمات الكبد ونقص صفائح: ولّد، وصفائح أكتر من 50 للقيصرية، وراقب ورم دموي كبدي أو انفجار، و <span class=\"tm\">DIC</span>.</td></tr><tr><td><b>نزيف ما بعد الولادة</b></td><td>أكتر من 500 مل، وأكتر من 1000 يعني كبير: مقويات الرحم، أوكسيتوسين وإرجوميترين وكاربوبروست وميزوبروستول، و <span class=\"tm\">TXA</span> 1 جم خلال 3 ساعات حسب <span class=\"tm\">WOMAN</span>، ونقل دم شديد، وفيبرينوجين أكتر من 2 جم/لتر، وبالون أو جراحة.</td></tr><tr><td><b>توقف القلب في الحمل</b></td><td>إزاحة الرحم يدويا لليسار، ومجرى هواء مبكر، ومجرى وريدي فوق الحجاب الحاجز. وفتح بطن إنقاذي خلال 5 دقائق لو الحمل 20 أسبوع أو أكتر وبدون رجوع نبض عند 4 دقائق حسب <span class=\"tm\">AHA 2025</span>.</td></tr><tr><td><b>انسداد السائل الأمنيوسي</b></td><td>انهيار مفاجئ ونقص أكسجين و <span class=\"tm\">DIC</span> أثناء الولادة: دعم، ودعم البطين الأيمن بمقويات قلب وموسعات رئوية، ونقل دم شديد، و <span class=\"tm\">ECMO</span>.</td></tr></tbody></table></div>\n<h4 class=\"sh\">19.4 التغذية حسب <span class=\"tm\">ESPEN ICU 2023</span></h4>\n<ul><li>تغذية معوية مبكرة خلال 48 ساعة بمجرد الاستقرار الديناميكي، والتغذية المعوية بجرعة صغيرة آمنة على رافعات الضغط المستقرة.</li><li>أول 3 لـ 7 أيام: 70% أو أقل من الاحتياج المقاس أو المقدر، وتتجنب الإفراط في التغذية. والقياس غير الباضع للسعرات لو متاح، وإلا حوالي 20 لـ 25 كيلو كالوري/كجم/يوم بالزيادة التدريجية.</li><li>بروتين 1.3 جم/كجم/يوم بالزيادة التدريجية.</li><li>التغذية الوريدية لو المعوية مستحيلة: ابدأ خلال 3 لـ 7 أيام، وأبكر لو فيه سوء تغذية.</li><li>حجم باقي المعدة أكتر من 500 مل في 6 ساعات يعني محرك معوي، إريثروميسين 100 لـ 250 مجم كل 8 ساعات أو ميتوكلوبراميد 10 مجم، ثم أنبوب بعد البواب.</li></ul>\n<h4 class=\"sh\">19.5 نقل الدم والوقاية</h4>\n<ul><li>كرات الدم الحمراء: هيموجلوبين أقل من 7 جم/دل لمعظم مرضى العناية حسب <span class=\"tm\">TRICC</span>. واحتشاء قلبي حاد: فكر في حد أعلى حوالي 10 حسب <span class=\"tm\">MINT 2023</span>. ونزيف نشط: حسب الحالة.</li><li>الصفائح: أقل من 10 × 10 أس 9/لتر وقائي، وأقل من 20 قبل القسطرة المركزية، وأقل من 50 للجراحة أو البزل القطني، وأقل من 100 لجراحة الأعصاب والعين.</li><li>الـ <span class=\"tm\">FFP</span> بس للنزيف أو الإجراءات، ومش لتصليح <span class=\"tm\">INR</span>.</li><li>الوقاية من الجلطات الوريدية: إينوكسابارين 40 مجم تحت الجلد يوميا، أو هيبارين غير مجزأ 5000 وحدة كل 8 لـ 12 ساعة لو تصفية الكرياتينين أقل من 30، وضغط هوائي متقطع لو فيه خطر نزيف.</li><li>قرحة الإجهاد: مثبط مضخة البروتون للمرضى المعرضين للخطر على المنفسة. وبانتوبرازول بيقلل النزيف الهضمي المهم إكلينيكيا بدون تغيير في الوفاة حسب <span class=\"tm\">REVISE 2024</span>.</li><li>هدف الجلوكوز 140 لـ 180 مجم/دل. والتحكم الضيق بيضر حسب <span class=\"tm\">NICE-SUGAR</span>.</li></ul>",
    "questions": [
      {
        "q": "إيه أول حاجة في DKA لو البوتاسيوم 3.2؟",
        "opts": [
          "A. وقف الإنسولين واعطي بوتاسيوم لحد ما يوصل 3.5.",
          "B. ابدأ إنسولين فورا.",
          "C. بيكربونات.",
          "D. لا شيء."
        ],
        "ans": "A",
        "why": "الجدول: K <3.5: hold insulin and give K until >=3.5.",
        "others": [
          "B — خطر نقص بوتاسيوم شديد.",
          "C — البيكربونات لو pH أقل من 7.0.",
          "D — لازم تعويض."
        ]
      },
      {
        "q": "معدل الإنسولين في DKA ولما الجلوكوز ينزل تحت 250؟",
        "opts": [
          "A. 0.1 وحدة/كجم/ساعة، ثم أضف دكستروز 5-10% وقلل لـ 0.05 وحدة/كجم/ساعة.",
          "B. 1 وحدة/كجم/ساعة.",
          "C. وقف الإنسولين عند 250.",
          "D. إنسولين تحت الجلد بس."
        ],
        "ans": "A",
        "why": "الجدول: Fixed-rate IV regular insulin 0.1 U/kg/h؛ glucose <250 → add dextrose 5-10% and lower to 0.05 U/kg/h (don't stop until ketoacidosis resolves).",
        "others": [
          "B — عشرة أضعاف.",
          "C — ممنوع الوقف.",
          "D — خيار في الخفيف بس."
        ]
      },
      {
        "q": "إيه تعريف انتهاء DKA؟",
        "opts": [
          "A. كيتونات أقل من 0.6 ملليمول/لتر، وpH وريدي 7.3 أو أكتر (أو بيكربونات 18 أو أكتر)، مع إنسولين قاعدي تحت الجلد قبل وقف التسريب بساعة لـ ساعتين.",
          "B. جلوكوز أقل من 200 بس.",
          "C. غياب الأعراض.",
          "D. بيكربونات 10."
        ],
        "ans": "A",
        "why": "الجدول: Ketones <0.6 mmol/L and venous pH >=7.3 (or HCO3 >=18)؛ SC basal insulin 1-2 h before stopping IV.",
        "others": [
          "B — مش كفاية.",
          "C — مش معيار.",
          "D — قيمة غير مطابقة."
        ]
      },
      {
        "q": "عاصفة الغدة الدرقية: ترتيب العلاج؟",
        "opts": [
          "A. بروبرانولول، ثم PTU، ثم اليود بعد ساعة من مضاد الدرقية، مع هيدروكورتيزون وتبريد.",
          "B. اليود أولا.",
          "C. ليفوثيروكسين.",
          "D. يود مش مع ميثيمازول أبدا."
        ],
        "ans": "A",
        "why": "الجدول: propranolol، PTU load، iodine (Lugol's) 1 h after the thionamide، hydrocortisone 100 mg q8h، cooling (no aspirin).",
        "others": [
          "B — اليود بعد المضاد.",
          "C — ده للغيبوبة المخاطية.",
          "D — يستخدم معه."
        ]
      },
      {
        "q": "الإرجاج: جرعة الماغنيسيوم والمراقبة؟",
        "opts": [
          "A. 4 جم وريد على 5-15 دقيقة ثم 1 جم/ساعة لمدة 24 ساعة، والمستوى العلاجي 2-3.5 ملليمول/لتر، والتسمم يعني وقف الماغنيسيوم وجلوكونات الكالسيوم 10 مل.",
          "B. 1 جم وريد مرة واحدة.",
          "C. 10 جم/ساعة.",
          "D. مفيش مراقبة."
        ],
        "ans": "A",
        "why": "الجدول: MgSO4 4 g IV over 5-15 min, then 1 g/h for 24 h؛ therapeutic level 2-3.5 mmol/L؛ toxicity → stop + calcium gluconate 10% 10 mL.",
        "others": [
          "B — جرعة ناقصة.",
          "C — جرعة سامة.",
          "D — لازم مراقبة منعكسات وتنفس وبول."
        ]
      }
    ],
    "cards": [
      {
        "q": "DKA: التشخيص؟",
        "a": "جلوكوز 200 مجم/دل أو أكتر (أو سكري معروف، أو DKA سكري طبيعي مع SGLT2) + كيتونات 3.0 ملليمول/لتر أو أكتر + pH أقل من 7.3 أو بيكربونات أقل من 18."
      },
      {
        "q": "DKA: السوائل؟",
        "a": "متساوي الأوسمولية (ملح 0.9% أو بلوري متوازن) 500-1000 مل/ساعة أول 2-4 ساعات، ثم حسب حالة الحجم."
      },
      {
        "q": "HHS؟",
        "a": "جلوكوز 600 أو أكتر، أسمولية فعالة أكتر من 300، كيتونات قليلة. سوائل أولا، ونزول أسمولية 3-8 ملي أسمول/كجم/ساعة، وإنسولين 0.05 وحدة/كجم/ساعة بعد ما الجلوكوز يبطل ينزل بالسوائل."
      },
      {
        "q": "أزمة الكظر؟",
        "a": "هيدروكورتيزون 100 مجم وريد فورا ثم 200 مجم/24 ساعة، وملح 1 لتر أول ساعة، ومتستناش الكورتيزول."
      },
      {
        "q": "غيبوبة الوذمة المخاطية؟",
        "a": "هيدروكورتيزون أولا 100 مجم كل 8 ساعات، ثم ليفوثيروكسين وريد 200-400 ميكروجرام تحميل ثم 50-100 ميكروجرام/يوم، وتدفئة سلبية."
      },
      {
        "q": "نقص سكر الدم؟",
        "a": "أقل من 70 مع أعراض أو أقل من 54: دكستروز 10% 150-200 مل أو 50% 50 مل، وجلوكاجون 1 مجم عضل، وثيامين أولا في الكحولية."
      },
      {
        "q": "HELLP؟",
        "a": "انحلال دم + إنزيمات كبد عالية + نقص صفائح: ولّد، صفائح أكتر من 50 للقيصرية، وراقب ورم دموي كبدي وDIC."
      },
      {
        "q": "نزيف ما بعد الولادة؟",
        "a": "مقويات الرحم (أوكسيتوسين، إرجوميترين، كاربوبروست، ميزوبروستول)، TXA 1 جم خلال 3 ساعات، نقل دم شديد، فيبرينوجين أكتر من 2 جم/لتر، بالون أو جراحة."
      },
      {
        "q": "التغذية في العناية (ESPEN 2023)؟",
        "a": "تغذية معوية مبكرة خلال 48 ساعة، وأول 3-7 أيام 70% أو أقل من الاحتياج، وتجنب الإفراط، وحوالي 20-25 كيلو كالوري/كجم/يوم لو مفيش قياس."
      },
      {
        "q": "عتبات نقل الدم؟",
        "a": "كرات: Hb أقل من 7 (واحتشاء قلبي حاد فكر في ~10). صفائح: أقل من 10 وقائي، أقل من 20 قبل CVC، أقل من 50 للجراحة/البزل، أقل من 100 للأعصاب والعين. FFP للنزيف أو الإجراءات بس."
      }
    ]
  },
  {
    "id": "ch20",
    "n": 20,
    "en": "More medical emergencies",
    "ar": "طوارئ طبية تانية",
    "html": "<p><i><span class=\"tm\">ESC hypertension 2024</span> · <span class=\"tm\">EAN/PNS GBS 2023</span> · <span class=\"tm\">ERC/AHA</span> لانخفاض الحرارة · <span class=\"tm\">ASAM alcohol withdrawal 2020</span></i></p>\n<h4 class=\"sh\">20.1 طوارئ ارتفاع الضغط وتسلخ الأورطي</h4>\n<ul><li>الطوارئ يعني ضغط شديد، عادة 180/120 أو أكتر، مع ضرر حاد في عضو: اعتلال دماغي، أو متلازمة شريان تاجي حادة، أو وذمة رئوية، أو تسلخ، أو فشل كلوي حاد، أو إرجاج، أو اعتلال شبكية. وبدون ضرر عضو يبقى ارتفاع عاجل غير طارئ، يعني أدوية فموية ومش عناية.</li><li>القاعدة العامة: قلل متوسط الضغط 25% أو أقل في أول ساعة، ثم لـ حوالي 160/100 على 2 لـ 6 ساعات، ثم طبيعي على 24 لـ 48 ساعة.</li><li>الاستثناءات: تسلخ الأورطي ضغط انقباضي أقل من 120 ونبض أقل من 60 خلال 20 دقيقة. وتسمم الحمل أقل من 160/105. والجلطة الإقفارية والنزيف داخل المخ لهم أهدافهم في فصل العصبية. والوذمة الرئوية الحادة: نزول سريع بالنترات.</li></ul>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>جرعة الوريد</th></tr></thead><tbody><tr><td><b>لابيتالول</b></td><td>20 مجم بلعة، ثم 20 لـ 80 مجم كل 10 دقائق، أو 0.5 لـ 2 مجم/دقيقة</td></tr><tr><td><b>إسمولول</b></td><td>0.5 مجم/كجم، ثم 50 لـ 300 ميكروجرام/كجم/دقيقة، وفي التسلخ حاصر بيتا أولا</td></tr><tr><td><b>نيكارديبين</b></td><td>5 مجم/ساعة، وتزيد 2.5 مجم/ساعة كل 5 لـ 15 دقيقة، بحد أقصى 15 مجم/ساعة</td></tr><tr><td><b>يورابيديل</b></td><td>12.5 لـ 25 مجم بلعة، ثم 5 لـ 40 مجم/ساعة</td></tr><tr><td><b>نيتروغليسرين</b></td><td>5 لـ 200 ميكروجرام/دقيقة، للمتلازمة التاجية والوذمة الرئوية</td></tr><tr><td><b>نيتروبروسيد</b></td><td>0.3 لـ 10 ميكروجرام/كجم/دقيقة، وفيه سمية سيانيد بعد 48 ساعة وفي الفشل الكلوي</td></tr></tbody></table></div>\n<p>وتسلخ الأورطي: <span class=\"tm\">Stanford A</span>، يعني الصاعد، جراحة طارئة. و <span class=\"tm\">Stanford B</span>، التحكم الدوائي في الضغط والنبض، و <span class=\"tm\">TEVAR</span>، يعني إصلاح الأورطي الصدري التداخلي، لو معقد، يعني نقص تروية أو انفجار أو ألم مقاوم. والتصوير المقطعي بالصبغة للتشخيص، والإيكو عبر المريء لو غير مستقر.</p>\n<h4 class=\"sh\">20.2 الفشل التنفسي العصبي العضلي</h4>\n<div class=\"tw\"><table><thead><tr><th>المرض</th><th>النقاط الأساسية</th></tr></thead><tbody><tr><td><b>متلازمة جيلان باريه</b> <span class=\"tm\">GBS</span></td><td>ضعف صاعد، وغياب منعكسات، ومع أو بدون عدم استقرار ذاتي. والسائل الدماغي بروتين عالي وخلايا طبيعية، يعني تفارق ألبوميني خلوي، مع دراسات توصيل عصبي. والعلاج جلوبيولين مناعي وريد 0.4 جم/كجم/يوم لمدة 5 أيام، أو تبديل بلازما 5 جلسات على أسبوعين، خلال 2 لـ 4 أسابيع. والكورتيزون مش بيفيد. وراقب السعة الحيوية 2 لـ 4 مرات يوميا. وقاعدة 20/30/40 للتنبيب: سعة حيوية أقل من 20 مل/كجم، وقوة شهيقية أضعف من سالب 30 سم ماء، وقوة زفيرية أقل من 40 سم ماء، وكمان فشل بلع أو تدهور سريع. ومتعتمدش على <span class=\"tm\">SpO2</span> أو غازات الدم لوحدهم لأنهم بيتأخروا. وتتجنب سكساميثونيوم. ووقاية من الجلطات، ومسكن جابابنتين، ومراقبة عدم الاستقرار الذاتي.</td></tr><tr><td><b>الأزمة الوهنية</b></td><td>المحفزات: عدوى، أو جراحة، أو أدوية زي الأمينوجليكوزيدات والفلوروكينولونات والماكروليدات والماغنيسيوم وحاصرات بيتا، أو بدء الكورتيزون. جلوبيولين مناعي 2 جم/كجم على 2 لـ 5 أيام أو تبديل بلازما، وهو أسرع، ثم كورتيزون ومثبطات مناعة. ووقف بيريدوستيجمين أثناء التنبيب. وجرعة أقل من المرخي غير المزيل للاستقطاب، مع عكس بالسوجاماديكس، وتتجنب سكساميثونيوم لعدم التوقع. وفرّق بينها وبين الأزمة الكولينية: تضيق حدقة وإفرازات وارتعاش عضلي.</td></tr></tbody></table></div>\n<h4 class=\"sh\">20.3 انسحاب الكحول ووِرنيك</h4>\n<ul><li>الانسحاب من 6 لـ 24 ساعة، والتشنجات من 12 لـ 48 ساعة، وهذيان الارتعاش من 48 لـ 96 ساعة، يعني عاصفة ذاتية وهلاوس ووفاة تصل لـ 5%.</li><li>بنزوديازيبين حسب الأعراض بدرجة <span class=\"tm\">CIWA-Ar</span>: ديازيبام 10 لـ 20 مجم وريد كل 5 لـ 10 دقائق لحد الهدوء، أو لورازيبام في فشل الكبد وكبار السن. والفينوباربيتال مساعد، أو لوحده، في الحالات المقاومة للبنزوديازيبين. والديكسميديتوميدين مساعد بس، لأنه مش بيعالج التشنجات.</li><li>ثيامين قبل الجلوكوز: لو فيه شك في وِرنيك، يعني تشوش وترنح وشلل عضلات العين، والثلاثي موجود في حوالي 10% بس، ثيامين 200 لـ 500 مجم وريد تلات مرات يوميا لمدة 3 لـ 5 أيام. والوقاية 100 مجم يوميا. وعوض الماغنيسيوم والفوسفات والبوتاسيوم.</li></ul>\n<h4 class=\"sh\">20.4 طوارئ الحرارة</h4>\n<div class=\"tw\"><table><thead><tr><th>الحالة</th><th>النقاط الأساسية</th></tr></thead><tbody><tr><td><b>انخفاض الحرارة العارض</b></td><td>خفيف 32 لـ 35 درجة، ومتوسط 28 لـ 32، وشديد أقل من 28 مع خطر رجفان بطيني، فتعامل بلطف. والتدفئة: سلبي، ثم خارجي نشط بهواء مدفوع، ثم داخلي نشط بسوائل مدفأة وغسيل مثانة أو جنب، ثم دعم خارج الجسم بالـ <span class=\"tm\">VA-ECMO</span> للتوقف أو الشديد غير المستقر. وفي التوقف أقل من 30 درجة: 3 صدمات كحد أقصى، وامتنع عن الأدرينالين. ومن 30 لـ 35: ضاعف الفاصل بين الجرعات. والقاعدة: مش ميت لحد ما يدفى ويدفى، بس بوتاسيوم أكتر من 12 ملليمول/لتر بيرجح عدم الجدوى.</td></tr><tr><td><b>ضربة الحرارة</b></td><td>حرارة مركزية أكتر من 40 درجة مع خلل في الجهاز العصبي المركزي. برّد أولا وبسرعة: غمر في ماء بارد، أو أكياس ثلج وتبريد تبخيري، لـ أقل من 39 درجة خلال 30 دقيقة، وتوقف عند 38.5 لـ 39. وخوافض الحرارة والدانتولين مش بيفيدوا. وراقب انحلال العضلات و <span class=\"tm\">DIC</span> والفشل الكلوي وفشل الكبد.</td></tr><tr><td><b>فرط الحرارة الخبيث ومتلازمة الذهان الخبيث</b></td><td>فرط الحرارة الخبيث من المخدر المتطاير أو السكساميثونيوم: وقف المحفز، ودانتولين 2.5 مجم/كجم وريد ويتكرر لحد 10 مجم/كجم، وتبريد، وعلاج فرط البوتاسيوم. ومتلازمة الذهان الخبيث من مضادات الذهان: تصلب وحرارة وارتفاع <span class=\"tm\">CK</span> وبداية بطيئة. وقف الدواء، وتبريد، وبنزوديازيبين، وبروموكريبتين أو دانتولين.</td></tr></tbody></table></div>\n<h4 class=\"sh\">20.5 فشل البطين الأيمن الحاد وارتفاع ضغط الشريان الرئوي</h4>\n<ul><li>الأسباب: انسداد رئوي، و <span class=\"tm\">ARDS</span> مع ضغط نهاية شهيق عالي، ونقص أكسجين وفرط ثاني أكسيد الكربون، وفشل البطين الأيسر، واحتشاء البطين الأيمن، وتعفن، وارتفاع ضغط شريان رئوي، وما بعد جراحة القلب.</li><li>الإيكو: بطين أيمن متسع بنسبة أكتر من 1 للبطين الأيسر، وحاجز على شكل <span class=\"tm\">D</span>، و <span class=\"tm\">TAPSE</span> أقل من 17 مم، ووريد أجوف ممتلئ.</li><li>حسّن الحمل المسبق: تحدي سوائل صغير بس لو الضغط الوريدي المركزي منخفض، وعادة مدرات أو استبدال كلوي لو فيه احتقان.</li><li>حافظ على تروية القلب: نورأدرينالين أو فازوبريسين لـ متوسط ضغط 65 أو أكتر، والفازوبريسين بيوفر تقلص الأوعية الرئوية.</li><li>مقويات قلب: دوبوتامين أو ميلرينون أو ليفوسيميندان.</li><li>قلل مقاومة الأوعية الرئوية: صحح نقص الأكسجين وفرط ثاني أكسيد الكربون والحماض، وأكسيد نيتريك شهيقي 5 لـ 20 جزء في المليون أو بروستاسيكلين، وتتجنب ضغط نهاية شهيق عالي، ووضعية الانبطاح في <span class=\"tm\">ARDS</span>.</li><li>التنبيب خطر: التحريض والضغط الموجب بيعملوا انهيار، فكيتامين أو إيتوميديت، ورافع ضغط شغال، وفكر في <span class=\"tm\">VA-ECMO</span> أو دعم البطين الأيمن.</li></ul>\n<h4 class=\"sh\">20.6 طوارئ مجرى الهواء خارج الأنبوب</h4>\n<div class=\"tw\"><table><thead><tr><th>المشكلة</th><th>النقاط الأساسية</th></tr></thead><tbody><tr><td><b>الوذمة الوعائية</b></td><td>الهيستامينية، بأرتيكاريا وحكة، تعالج كالحساسية المفرطة بالأدرينالين. والبراديكينينية، من مثبط الإنزيم المحول أو نقص مثبط <span class=\"tm\">C1</span> الوراثي، وبدون أرتيكاريا: الأدرينالين ومضادات الهيستامين بيفيدوا بشكل ضعيف، فقف مثبط الإنزيم المحول، وإيكاتيبانت 30 مجم تحت الجلد أو مثبط إستيراز <span class=\"tm\">C1</span>، و <span class=\"tm\">FFP</span> لو مفيش. وتنبيب ليفي بصري يقيظ مبكر لو تغير الصوت أو صرير، وعدة فتح أمامي للرقبة جاهزة.</td></tr><tr><td><b>نفث دم ضخم</b></td><td>أكتر من 200 لـ 600 مل في 24 ساعة، أو أي كمية مع عدم استقرار. نيّم المريض على الجانب النازف، واحمي الرئة السليمة بأنبوب كبير أو تنبيب انتقائي للجانب غير النازف أو سدادة شعبية أو أنبوب مزدوج التجويف. واعكس مضادات التجلط، و <span class=\"tm\">TXA</span> رشاشي أو وريد، وتنظير شعبي، وانسداد الشريان القصبي بالقسطرة، وجراحة لو مقاوم.</td></tr><tr><td><b>انسداد مجرى الهواء العلوي وصرير ما بعد نزع الأنبوب</b></td><td>أدرينالين رشاشي، 1 مجم في 5 مل، وديكساميثازون وريد، وهيليوكس كجسر. وأعد التنبيب بأنبوب أصغر على إيد الخبير.</td></tr></tbody></table></div>",
    "questions": [
      {
        "q": "إيه قاعدة خفض الضغط في الطوارئ؟",
        "opts": [
          "A. متوسط الضغط ينزل 25% أو أقل في أول ساعة، ثم لـ 160/100 على 2-6 ساعات، ثم طبيعي على 24-48 ساعة.",
          "B. نزّل لطبيعي في أول ساعة.",
          "C. نزّل 50% في أول ساعة.",
          "D. مفيش خفض."
        ],
        "ans": "A",
        "why": "القاعدة: lower MAP by <=25% in the first hour, then to ~160/100 over 2-6 h, then normal over 24-48 h.",
        "others": [
          "B — خطر نقص تروية.",
          "C — سريع جدا.",
          "D — لازم خفض."
        ]
      },
      {
        "q": "تسلخ الأورطي: الهدف في أول 20 دقيقة؟",
        "opts": [
          "A. ضغط انقباضي أقل من 120 ونبض أقل من 60، وحاصر بيتا أولا.",
          "B. ضغط أقل من 180.",
          "C. نبض أقل من 100.",
          "D. مفيش هدف."
        ],
        "ans": "A",
        "why": "الاستثناءات: aortic dissection SBP <120 and HR <60 within 20 min؛ وفي جدول الأدوية: dissection: beta-block first.",
        "others": [
          "B — أعلى من الهدف.",
          "C — أعلى من الهدف.",
          "D — فيه هدف محدد."
        ]
      },
      {
        "q": "قاعدة 20/30/40 للتنبيب في GBS؟",
        "opts": [
          "A. سعة حيوية أقل من 20 مل/كجم، قوة شهيقية أضعف من -30 سم ماء، قوة زفيرية أقل من 40 سم ماء.",
          "B. SpO2 أقل من 90.",
          "C. PaCO2 أكتر من 50 بس.",
          "D. عمر أكتر من 60."
        ],
        "ans": "A",
        "why": "النص: VC <20 mL/kg, MIP weaker than -30 cmH2O, MEP <40 cmH2O، ومتستخدمش SpO2/ABG لوحدهم لأنهم بيتأخروا.",
        "others": [
          "B — متأخر.",
          "C — متأخر.",
          "D — مش معيار."
        ]
      },
      {
        "q": "انسحاب الكحول: إمتى الثيامين؟",
        "opts": [
          "A. قبل الجلوكوز، وفي شك وِرنيك 200-500 مجم وريد ثلاث مرات يوميا لمدة 3-5 أيام.",
          "B. بعد الجلوكوز.",
          "C. 100 مجم مرة واحدة.",
          "D. مفيش ثيامين."
        ],
        "ans": "A",
        "why": "النص: Thiamine before glucose؛ suspected Wernicke's → thiamine 200-500 mg IV three times daily for 3-5 days.",
        "others": [
          "B — الترتيب مهم.",
          "C — جرعة وقاية بس.",
          "D — ضروري."
        ]
      },
      {
        "q": "انخفاض الحرارة الشديد مع توقف القلب: إيه الصحيح؟",
        "opts": [
          "A. أقل من 30 درجة: 3 صدمات كحد أقصى وتأجيل الأدرينالين، ومن 30-35 تضاعف الفاصل، وVA-ECMO للتوقف.",
          "B. أدوية كل 3 دقائق عادي.",
          "C. صدمات غير محدودة.",
          "D. تدفئة سطحية بس."
        ],
        "ans": "A",
        "why": "النص: In arrest <30 °C: up to 3 shocks, withhold adrenaline؛ 30-35 °C: double the drug interval؛ ECLS (VA-ECMO) for arrest.",
        "others": [
          "B — الفاصل يتضاعف.",
          "C — 3 صدمات.",
          "D — فيه تدفئة داخلية وECMO."
        ]
      }
    ],
    "cards": [
      {
        "q": "الفرق بين طوارئ الضغط والعاجل؟",
        "a": "طارئ: ضغط 180/120 أو أكتر مع ضرر عضو حاد (اعتلال دماغي، ACS، وذمة رئوية، تسلخ، AKI، إرجاج، شبكية). بدون ضرر = عاجل: أدوية فموية ومش عناية."
      },
      {
        "q": "Stanford A مقابل B؟",
        "a": "A (الصاعد): جراحة طارئة. B: تحكم دوائي في الضغط والنبض، وTEVAR لو معقد (نقص تروية، انفجار، ألم مقاوم)."
      },
      {
        "q": "نيكارديبين: الجرعة؟",
        "a": "5 مجم/ساعة، وتزيد 2.5 مجم/ساعة كل 5-15 دقيقة، بحد أقصى 15 مجم/ساعة."
      },
      {
        "q": "GBS: العلاج؟",
        "a": "IVIG 0.4 جم/كجم/يوم 5 أيام أو تبديل بلازما 5 جلسات على أسبوعين، خلال 2-4 أسابيع. الكورتيزون مش بيفيد."
      },
      {
        "q": "GBS: المراقبة؟",
        "a": "سعة حيوية 2-4 مرات يوميا، وقاعدة 20/30/40 للتنبيب، وتجنب سكساميثونيوم، ووقاية من VTE."
      },
      {
        "q": "الأزمة الوهنية: المحفزات؟",
        "a": "عدوى، جراحة، أمينوجليكوزيدات وفلوروكينولونات وماكروليدات وماغنيسيوم وحاصرات بيتا، وبدء الكورتيزون."
      },
      {
        "q": "هذيان الارتعاش: التوقيت والعلاج؟",
        "a": "48-96 ساعة. بنزوديازيبين حسب CIWA-Ar (ديازيبام 10-20 مجم وريد كل 5-10 دقائق)، وفينوباربيتال للمقاوم، وديكسميديتوميدين مساعد بس."
      },
      {
        "q": "ضربة الحرارة: التبريد؟",
        "a": "حرارة أكتر من 40 مع خلل عصبي: تبريد سريع (غمر ماء بارد) لأقل من 39 خلال 30 دقيقة، وتوقف عند 38.5-39. خوافض الحرارة والدانتولين مش بيفيدوا."
      },
      {
        "q": "فرط الحرارة الخبيث مقابل NMS؟",
        "a": "MH: مخدر متطاير/سكساميثونيوم، دانتولين 2.5 مجم/كجم لحد 10. NMS: مضادات ذهان، تصلب وحرارة وCK عالي وبداية بطيئة، وقف الدواء وتبريد وبنزوديازيبين وبروموكريبتين/دانتولين."
      },
      {
        "q": "فشل البطين الأيمن: التنبيب؟",
        "a": "خطر: التحريض والضغط الموجب بيعملوا انهيار. كيتامين أو إيتوميديت مع رافع ضغط شغال، وفكر في VA-ECMO. الإيكو: RV/LV أكتر من 1، حاجز D، TAPSE أقل من 17."
      }
    ]
  },
  {
    "id": "ch21",
    "n": 21,
    "en": "Trauma & burns in ICU",
    "ar": "الرضوح والحروق في العناية المركزة",
    "html": "<p><i><span class=\"tm\">ATLS</span> الإصدار 11 لسنة 2025 · دليل النزيف الأوروبي الإصدار 6 لسنة 2023 · <span class=\"tm\">ABA</span> للحروق</i></p>\n<h4 class=\"sh\">21.1 الرضح الكبير حسب <span class=\"tm\">ATLS 11</span> لسنة 2025</h4>\n<p><b><span class=\"tm\">x</span></b> يعني النزيف القاتل أولا، وده الجديد في <span class=\"tm\">ATLS 11</span>: ضغط مباشر، وعاصبة، وحشو الجرح، وحزام حوض.</p>\n<p>ثم <b><span class=\"tm\">A</span></b> مجرى الهواء مع تقييد حركة العمود الفقري، وبقى انتقائي بمعايير. و<b><span class=\"tm\">B</span></b> التنفس: استرواح صدري ضاغط، أو مفتوح، أو صدر مرفرف، أو نفث دم صدري ضخم. و<b><span class=\"tm\">C</span></b> الدورة ومصادر النزيف: صدر وبطن وحوض وعظام طويلة وأرضية الحوض، بالـ <span class=\"tm\">eFAST</span>. و<b><span class=\"tm\">D</span></b> <span class=\"tm\">GCS</span> والحدقات والجلوكوز. و<b><span class=\"tm\">E</span></b> التعرض ومنع انخفاض الحرارة.</p>\n<div class=\"tw\"><table><thead><tr><th>الإنعاش بضبط الضرر</th><th>الأهداف</th></tr></thead><tbody><tr><td><b>هبوط ضغط مسموح</b></td><td>ضغط انقباضي 80 لـ 90، ومتوسط 50 لـ 60، لحد السيطرة على النزيف. ومش في إصابة المخ الرضية، فحافظ على ضغط انقباضي أكتر من 100 لـ 110 ومتوسط 80 أو أكتر، ولا في إصابة العمود الفقري.</td></tr><tr><td><b>منتجات الدم</b></td><td>فعّل بروتوكول نقل الدم الشديد مبكرا، بنسبة 1:1:1 أو دم كامل من النوع <span class=\"tm\">O</span> بعيار منخفض. والبلوري كجسر قصير بس. وفيبرينوجين أكتر من 1.5 لـ 2 جم/لتر، وكالسيوم متأين أكتر من 1.1، وتتجنب انخفاض الحرارة والحماض.</td></tr><tr><td><b><span class=\"tm\">TXA</span></b></td><td>1 جم على 10 دقائق و1 جم على 8 ساعات خلال 3 ساعات من الإصابة حسب <span class=\"tm\">CRASH-2</span>. والبلعة 2 جم مدعومة في إصابة المخ الرضية.</td></tr><tr><td><b>ضبط المصدر</b></td><td>جراحة ضبط الضرر، يعني حشو وتحويلة وإغلاق مؤقت، أو انسداد بالقسطرة. و <span class=\"tm\">REBOA</span> في مراكز مختارة. والإصلاح النهائي بعد 24 لـ 48 ساعة من التصحيح في العناية.</td></tr><tr><td><b>الصدر</b></td><td>نفث دم صدري ضخم: أكتر من 1500 مل في الأول، أو أكتر من 200 مل/ساعة لمدة 2 لـ 4 ساعات، يعني فتح صدر. والصدر المرفرف: تسكين، إيبيدورال أو حصار العضلة المنشارية، وعلاج طبيعي، وتنفس غير باضع أو تهوية، وتثبيت أضلاع في حالات مختارة.</td></tr><tr><td><b>إصابة الحبل الشوكي</b></td><td>تجنب هبوط الضغط، وارفع متوسط الضغط عادة لـ 75 لـ 80، ولحد 85 لـ 90 مم زئبق، لمدة 3 لـ 7 أيام. والصدمة العصبية يعني هبوط ضغط مع بطء نبض، فنورأدرينالين وأتروبين. والإصابات العنقية العالية يعني مجرى هواء وتهوية مبكرين.</td></tr></tbody></table></div>\n<h4 class=\"sh\">21.2 الحروق</h4>\n<div class=\"tw\"><table><thead><tr><th>المساحة والسوائل</th><th>مجرى الهواء والعناية التانية</th></tr></thead><tbody><tr><td><b>المساحة</b> بنسبة <span class=\"tm\">TBSA</span> بقاعدة التسعات: الرأس 9، وكل ذراع 9، والأمام 18، والظهر 18، وكل رجل 18، والعجان 1. أو كف المريض حوالي 1%. واحسب الحرق الجزئي والكامل بس.</td><td><b>تنبيب مبكر</b> بأنبوب غير مقطوع 7.5 أو أكبر لو فيه صرير، أو بحة صوت، أو حرق عميق في الوجه أو الرقبة، أو سخام مع ضيق تنفس، أو نقص وعي، أو حرق أكتر من 40 لـ 50% من المساحة.</td></tr><tr><td><b>السوائل</b> للحروق أكتر من 20% في الكبار: باركلاند 4 مل/كجم/نسبة المساحة من رينجر لاكتات في 24 ساعة، نصها في أول 8 ساعات من وقت الحرق، ونصها على 16 ساعة. و <span class=\"tm\">ABA</span> بقت تقترح البدء بـ 2 مل/كجم/نسبة والزيادة بالمعايرة.</td><td><b>استنشاق الدخان</b>: قس <span class=\"tm\">COHb</span>، وعالج السيانات، يعني لاكتات أكتر من 8 ملليمول/لتر، بهيدروكسوكوبالامين 5 جم وريد.</td></tr><tr><td><b>المعايرة</b> على بول 0.5 مل/كجم/ساعة، و1 لـ 1.5 مل/كجم/ساعة في الحروق الكهربية أو الميوجلوبينية. وتتجنب الزحف السائلي، لأنه بيعمل متلازمات حيز و <span class=\"tm\">ARDS</span>. وألبومين إنقاذي بعد 12 لـ 24 ساعة لو الاحتياج عالي.</td><td><b>شق النخر</b> للحرق الدائري في الصدر أو الطرف. والسكساميثونيوم خطر من حوالي 24 لـ 48 ساعة ولمدة شهور، بسبب فرط البوتاسيوم.</td></tr><tr><td></td><td><b>فرط الأيض</b>: تغذية معوية مبكرة، وبروتين 1.5 لـ 2 جم/كجم/يوم، وأوكساندرولون أو بروبرانولول في الحروق الكبيرة، وتحكم صارم في العدوى، وتيتانوس.</td></tr></tbody></table></div>\n<h4 class=\"sh\">مثال سوائل الحروق</h4>\n<p>مريض 70 كجم، وحرق 40% من المساحة، بباركلاند: 4 × 70 × 40 يعني 11,200 مل في 24 ساعة، يعني 5,600 مل في أول 8 ساعات بمعدل 700 مل/ساعة من وقت الحرق، ثم 350 مل/ساعة. ولو بدأت بطريقة <span class=\"tm\">ABA</span> بـ 2 مل/كجم/نسبة: 5,600 مل في 24 ساعة، يعني 350 مل/ساعة في أول 8 ساعات. ثم عاير كل ساعة على البول.</p>",
    "questions": [
      {
        "q": "إيه الجديد في ATLS 11؟",
        "opts": [
          "A. النزيف القاتل أولا (x) قبل مجرى الهواء: ضغط مباشر، عاصبة، حشو، حزام حوض.",
          "B. إلغاء مجرى الهواء.",
          "C. إلغاء eFAST.",
          "D. منع نقل الدم."
        ],
        "ans": "A",
        "why": "النص: x — eXsanguinating haemorrhage first (new in ATLS 11).",
        "others": [
          "B — موجود بعده.",
          "C — مستخدم في C.",
          "D — النقل مبكر و1:1:1."
        ]
      },
      {
        "q": "إيه هدف الضغط في هبوط الضغط المسموح، وإمتى ممنوع؟",
        "opts": [
          "A. انقباضي 80-90 ومتوسط 50-60، ومش في إصابة المخ (انقباضي أكتر من 100-110) ولا العمود الفقري.",
          "B. انقباضي 120 لكل المرضى.",
          "C. متوسط 30.",
          "D. مفيش هدف."
        ],
        "ans": "A",
        "why": "الجدول: SBP 80-90 (MAP 50-60) until bleeding controlled — not in TBI (SBP >100-110, MAP >=80) or spinal injury.",
        "others": [
          "B — أعلى من الهدف.",
          "C — خطر.",
          "D — فيه هدف واضح."
        ]
      },
      {
        "q": "نفث دم صدري ضخم: إمتى فتح الصدر؟",
        "opts": [
          "A. أكتر من 1500 مل في الأول، أو أكتر من 200 مل/ساعة لمدة 2-4 ساعات.",
          "B. أكتر من 100 مل.",
          "C. أي كمية.",
          "D. مفيش فتح صدر."
        ],
        "ans": "A",
        "why": "النص: Massive haemothorax: >1500 mL initially or >200 mL/h for 2-4 h → thoracotomy.",
        "others": [
          "B — قليل.",
          "C — مش أي كمية.",
          "D — موجود كخيار."
        ]
      },
      {
        "q": "باركلاند لحروق أكتر من 20%؟",
        "opts": [
          "A. 4 مل/كجم/نسبة المساحة رينجر لاكتات في 24 ساعة، نصها أول 8 ساعات من وقت الحرق.",
          "B. 10 مل/كجم/نسبة.",
          "C. 1 مل/كجم/ساعة ثابت.",
          "D. مفيش سوائل."
        ],
        "ans": "A",
        "why": "النص: Parkland 4 mL/kg/%TBSA Ringer's lactate in 24 h, half in the first 8 h from burn time.",
        "others": [
          "B — أعلى من الصيغة.",
          "C — مش الصيغة.",
          "D — السوائل أساسية."
        ]
      },
      {
        "q": "إمتى تنبّب مريض الحروق؟",
        "opts": [
          "A. صرير أو بحة صوت، أو حرق عميق بالوجه/الرقبة، أو سخام مع ضيق تنفس، أو نقص وعي، أو حرق أكتر من 40-50% من المساحة.",
          "B. كل حرق بالوجه.",
          "C. لما الكسجين ينزل بس.",
          "D. مفيش تنبيب."
        ],
        "ans": "A",
        "why": "النص: Early intubation if stridor, hoarse voice, deep facial/neck burns, soot with respiratory distress, GCS down, or burns >40-50% TBSA.",
        "others": [
          "B — مش كل حرق وجه.",
          "C — متأخر.",
          "D — ضروري في الحالات دي."
        ]
      }
    ],
    "cards": [
      {
        "q": "ترتيب ATLS 11؟",
        "a": "x النزيف القاتل أولا، ثم A مجرى الهواء مع تقييد العمود الفقري، B التنفس، C الدورة وeFAST، D GCS وحدقات وجلوكوز، E التعرض ومنع انخفاض الحرارة."
      },
      {
        "q": "هبوط الضغط المسموح؟",
        "a": "SBP 80-90 وMAP 50-60 لحد السيطرة على النزيف، ومش في إصابة المخ (SBP >100-110، MAP >=80) ولا الحبل الشوكي."
      },
      {
        "q": "TXA في الرضح؟",
        "a": "1 جم على 10 دقائق + 1 جم على 8 ساعات خلال 3 ساعات (CRASH-2)، وبلعة 2 جم مدعومة في إصابة المخ."
      },
      {
        "q": "أهداف الدم في الرضح؟",
        "a": "1:1:1 أو دم كامل O، فيبرينوجين >1.5-2 جم/لتر، كالسيوم متأين >1.1، وتجنب انخفاض الحرارة والحماض."
      },
      {
        "q": "إصابة الحبل الشوكي: الضغط؟",
        "a": "تجنب هبوط الضغط، وارفع MAP لـ 75-80 (لحد 85-90) لمدة 3-7 أيام. الصدمة العصبية: هبوط + بطء نبض → نورأدرينالين/أتروبين."
      },
      {
        "q": "قاعدة التسعات؟",
        "a": "رأس 9، كل ذراع 9، أمام 18، ظهر 18، كل رجل 18، عجان 1، وكف المريض ≈1%."
      },
      {
        "q": "باركلاند + مثال؟",
        "a": "4 مل/كجم/%TBSA في 24 ساعة، نصها أول 8 ساعات من وقت الحرق. 70 كجم و40%: 11,200 مل، 5,600 أول 8 ساعات (700 مل/ساعة) ثم 350 مل/ساعة."
      },
      {
        "q": "معايرة سوائل الحروق؟",
        "a": "بول 0.5 مل/كجم/ساعة، و1-1.5 في الحروق الكهربية أو الميوجلوبينية. تجنب fluid creep، وألبومين إنقاذي بعد 12-24 ساعة."
      },
      {
        "q": "استنشاق الدخان؟",
        "a": "قس COHb، وعالج السيانات (لاكتات >8 ملليمول/لتر) بهيدروكسوكوبالامين 5 جم وريد."
      },
      {
        "q": "السكساميثونيوم في الحروق؟",
        "a": "خطر من 24-48 ساعة ولمدة شهور بسبب فرط البوتاسيوم. وشق النخر للحرق الدائري بالصدر أو الطرف."
      }
    ]
  },
  {
    "id": "ch22",
    "n": 22,
    "en": "ECMO, circulatory support & ICU procedures",
    "ar": "ECMO والدعم الدوري وإجراءات العناية المركزة",
    "html": "<p><i><span class=\"tm\">ELSO</span> · <span class=\"tm\">CDC/SHEA CLABSI prevention 2022</span> · <span class=\"tm\">BTS pleural 2023</span></i></p>\n<h4 class=\"sh\">22.1 الـ <span class=\"tm\">ECMO</span> في نظرة</h4>\n<div class=\"tw\"><table><thead><tr><th>البند</th><th><span class=\"tm\">VV-ECMO</span> وريديا وريديا</th><th><span class=\"tm\">VA-ECMO</span> وريديا شريانيا</th></tr></thead><tbody><tr><td><b>بيدعم إيه</b></td><td>الرئتين بس، يعني الأكسجة وإخراج ثاني أكسيد الكربون</td><td>القلب والرئتين</td></tr><tr><td><b>القساطر</b></td><td>سحب من الفخذ ورجوع في الوريد الوداجي الداخلي، أو قسطرة مزدوجة التجويف في الوداجي</td><td>سحب من الوريد الفخذي ورجوع في الشريان الفخذي، أو مركزي</td></tr><tr><td><b>الدواعي</b></td><td><span class=\"tm\">ARDS</span> شديد رغم الانبطاح والحاصرات العضلية حسب معايير <span class=\"tm\">EOLIA</span>، أو جسر لزرع رئة، أو تسريب هواء شديد</td><td>صدمة قلبية مقاومة، في احتشاء عضلة القلب أو التهاب عضلة القلب أو الانسداد الرئوي أو السموم، و <span class=\"tm\">ECPR</span> في التوقف المقاوم، وما بعد جراحة القلب</td></tr><tr><td><b>خد بالك من</b></td><td>إعادة الدوران، يعني نقص <span class=\"tm\">SpO2</span> رغم تدفق عالي، والنزيف، وانحلال الدم، وتجلط الدائرة</td><td>متلازمة <span class=\"tm\">Harlequin</span> أو الشمال جنوب، يعني نقص أكسجة النصف العلوي لو الرئتين ضعيفين والقلب رجع، فقس غازات الشريان الكعبري الأيمن. وتمدد البطين الأيسر، ومحتاج تنفيس بـ <span class=\"tm\">Impella</span> أو <span class=\"tm\">IABP</span>. ونقص تروية الطرف، فقسطرة تروية طرفية</td></tr><tr><td><b>التهوية والمضاد</b></td><td>تهوية حماية فائقة وراحة للرئة: ضغط نهاية شهيق أقل من أو يساوي 25، و <span class=\"tm\">PEEP</span> حوالي 10، ومعدل 10، و <span class=\"tm\">FiO2</span> 0.4 لـ 0.5 أو أقل. ومضاد التجلط عادة هيبارين غير مجزأ، و <span class=\"tm\">anti-Xa</span> حوالي 0.2 لـ 0.4 أو <span class=\"tm\">aPTT</span> 1.5 لـ 2 ضعف. وغاز المسح بيضبط ثاني أكسيد الكربون، و <span class=\"tm\">FiO2</span> الأكسجينيتور بيضبط الأكسجين</td><td>نفس المبادئ، مع مراقبة تمدد البطين الأيسر وتروية الطرف</td></tr></tbody></table></div>\n<p><b><span class=\"tm\">IABP</span></b>: بينتفخ في الانبساط عند الحز الانبساطي، فبيزود تروية القلب، وبيتفرغ قبل الانقباض، فبيقلل المقاومة بعد الحمل. ومش روتيني في الصدمة القلبية حسب <span class=\"tm\">IABP-SHOCK II</span>، بس لسه بيتخدم في المضاعفات الميكانيكية للاحتشاء. و<b><span class=\"tm\">Impella</span></b>، مضخة دقيقة محورية من البطين الأيسر للأورطي: حسّنت البقاء في صدمة <span class=\"tm\">STEMI</span> حسب <span class=\"tm\">DanGer Shock 2024</span>، مع نزيف ومضاعفات طرف أكتر.</p>\n<h4 class=\"sh\">22.2 القسطرة الوريدية المركزية</h4>\n<div class=\"tw\"><table><thead><tr><th>التركيب</th><th>حزمة منع العدوى حسب <span class=\"tm\">CDC/SHEA 2022</span></th></tr></thead><tbody><tr><td>توجيه بالموجات فوق الصوتية في الوقت الحقيقي للوداجي والفخذي، محاولات أقل وثقب شرياني أقل. ووضعية ترندلنبورج للوداجي وتحت الترقوة.</td><td>نظافة اليدين. وحاجز معقم كامل: قبعة وقناع وروب معقم وقفازات وغطاء كامل.</td></tr><tr><td>الموقع: تحت الترقوة أقل عدوى، والفخذي أعلاها، وتحت الترقوة خطر استرواح أكتر، وتتجنب تحت الترقوة للغسيل بسبب الضيق.</td><td>تطهير الجلد بالكلورهيكسيدين أكتر من 0.5% في الكحول، وسيبه ينشف.</td></tr><tr><td>أكد الوضع الوريدي، بالموجات على السلك في الوريد أو بالضغط وغازات الدم، قبل التوسيع. والطرف عند الوصل الأجوف الأذيني. وأشعة صدر للاسترواح بعد الوداجي أو تحت الترقوة.</td><td>تجنب موقع الفخذ لو ممكن. وراجع الخطوط يوميا وشيل غير اللازم.</td></tr><tr><td>المضاعفات: ثقب أو قسطرة شريانية، ومتسحبش موسع كبير من شريان واتصل بجراحة الأوعية. واسترواح صدري. وانصمام هوائي، يعني نيّم على الجانب الأيسر برأس منخفض وأكسجين 100%. واضطراب نظم، وسلك ضايع، وعدوى، وتجلط.</td><td>ضمادة كلورهيكسيدين. وافرك الصمام قبل الدخول. وغير مجموعات التسريب حسب السياسة.</td></tr></tbody></table></div>\n<p>و <span class=\"tm\">CLABSI</span> يعني عدوى دم مرتبطة بالخط المركزي. وحزمة <span class=\"tm\">CAUTI</span> للقسطرة البولية: تركيب فقط عند الحاجة، وتركيب معقم، وتصريف مغلق، والكيس تحت المثانة، وإزالة مبكرة.</p>\n<h4 class=\"sh\">22.3 خط الشريان ومحول الضغط</h4>\n<ul><li>الشريان الكعبري أولا، والموجات بتساعد، والفخذي لو فيه صدمة. والتصفير عند المحور الفلبي، يعني المسافة الرابعة بين الضلوع على خط منتصف الإبط.</li><li>اختبار الدفع السريع بالموجة المربعة: 1 لـ 2 تذبذب يعني مثالي. وبدون تذبذب مع مسار ممسوح يعني فرط تخميد، من فقاعة هواء أو جلطة أو انثناء أو أنبوب طري، وضغط انقباضي أقل من الحقيقي. وتذبذبات كتير مع مسار مدبب يعني نقص تخميد، من أنبوب طويل أو صلب، وضغط انقباضي أعلى من الحقيقي. والمتوسط أقل تأثرا.</li></ul>\n<h4 class=\"sh\">22.4 إجراءات الجنبة حسب <span class=\"tm\">BTS 2023</span></h4>\n<ul><li>موجات صوتية لكل إجراءات السوائل. وأدخل أنابيب الصدر في المثلث الآمن: الحد الأمامي للعضلة الظهرية العريضة، والحد الجانبي للعضلة الصدرية الكبيرة، والخط عند المسافة الخامسة بين الضلوع بمستوى الحلمة، والقمة تحت الإبط.</li><li>أنبوب صغير القطر، 14 فرنش أو أقل بطريقة سيلدنجر، للاسترواح والانصباب البسيط. وأنبوب كبير لنفث الدم الصدري الحاد.</li><li>صرف السائل ببطء: اقفل بعد حوالي 1 لـ 1.5 لتر، بسبب وذمة إعادة التمدد.</li><li>عدوى الجنبة: درجة حموضة أقل من 7.2، أو جلوكوز أقل من 72 مجم/دل، أو ارتفاع <span class=\"tm\">LDH</span>، أو صديد، يعني صرف. ولو الصرف ضعيف: منشط البلازمينوجين النسيجي داخل الجنبة مع <span class=\"tm\">DNase</span> حسب <span class=\"tm\">MIST-2</span>.</li><li>البزل القطني: امتنع لو فيه علامات ارتفاع ضغط المخ أو كتلة، فاعمل <span class=\"tm\">CT</span> أولا، أو صفائح أقل من 40 لـ 50، أو <span class=\"tm\">INR</span> أكتر من 1.5، أو مضاد تجلط علاجي.</li></ul>",
    "questions": [
      {
        "q": "إيه الفرق الأساسي بين VV وVA-ECMO؟",
        "opts": [
          "A. VV بيدعم الرئتين بس، وVA بيدعم القلب والرئتين.",
          "B. VV بيدعم القلب.",
          "C. VA للرئتين بس.",
          "D. مفيش فرق."
        ],
        "ans": "A",
        "why": "الجدول: VV supports lungs only (oxygenation + CO2 removal)، VA supports heart and lungs.",
        "others": [
          "B — العكس.",
          "C — العكس.",
          "D — فيه فرق جوهري."
        ]
      },
      {
        "q": "متلازمة Harlequin في VA-ECMO؟",
        "opts": [
          "A. نقص أكسجة النصف العلوي لو الرئتين ضعيفين والقلب رجع، وتتأكد بغازات الشريان الكعبري الأيمن.",
          "B. نقص تروية الطرف.",
          "C. انحلال دم.",
          "D. تجلط الدائرة."
        ],
        "ans": "A",
        "why": "النص: Harlequin (north-south) syndrome: hypoxic upper body if lungs poor and heart recovers — check right radial ABG.",
        "others": [
          "B — دي قسطرة تروية طرفية.",
          "C — دي مضاعفة تانية.",
          "D — دي مضاعفة تانية."
        ]
      },
      {
        "q": "إيه حزمة منع CLABSI؟",
        "opts": [
          "A. نظافة يدين، حاجز معقم كامل، كلورهيكسيدين أكتر من 0.5%، تجنب الفخذ، مراجعة يومية وإزالة، ضمادة كلورهيكسيدين، فرك الصمام.",
          "B. مضاد حيوي وقائي.",
          "C. تغيير الخط كل 48 ساعة.",
          "D. مفيش حزمة."
        ],
        "ans": "A",
        "why": "النص: Hand hygiene، maximal sterile barrier، chlorhexidine >0.5% in alcohol، avoid femoral، daily review and remove، chlorhexidine dressing، scrub the hub.",
        "others": [
          "B — مش من الحزمة.",
          "C — مش روتيني.",
          "D — فيه حزمة موثقة."
        ]
      },
      {
        "q": "اختبار الموجة المربعة: مسار ممسوح بدون تذبذب يعني إيه؟",
        "opts": [
          "A. فرط تخميد (فقاعة هواء، جلطة، انثناء، أنبوب طري)، وضغط انقباضي أقل من الحقيقي.",
          "B. نقص تخميد.",
          "C. قراءة مثالية.",
          "D. مشكلة في القلب."
        ],
        "ans": "A",
        "why": "النص: no oscillation, slurred trace = over-damped → SBP falsely low؛ many oscillations = under-damped → SBP falsely high؛ MAP least affected.",
        "others": [
          "B — دي المسار المدبب.",
          "C — المثالي 1-2 تذبذب.",
          "D — مش علاقة."
        ]
      },
      {
        "q": "عدوى الجنبة: إمتى تصرف؟",
        "opts": [
          "A. pH أقل من 7.2، أو جلوكوز أقل من 72 مجم/دل، أو LDH عالي، أو صديد، مع tPA وDNase لو الصرف ضعيف.",
          "B. pH أقل من 7.4.",
          "C. أي انصباب.",
          "D. مفيش صرف."
        ],
        "ans": "A",
        "why": "النص: Pleural infection: pH <7.2 (glucose <72 mg/dL or LDH ↑, pus) → drain؛ intrapleural tPA + DNase (MIST-2) if poor drainage.",
        "others": [
          "B — عتبة غلط.",
          "C — مش أي انصباب.",
          "D — الصرف ضروري."
        ]
      }
    ],
    "cards": [
      {
        "q": "VV-ECMO: الدواعي؟",
        "a": "ARDS شديد رغم الانبطاح والحاصرات العضلية (EOLIA)، جسر لزرع رئة، تسريب هواء شديد."
      },
      {
        "q": "VA-ECMO: الدواعي؟",
        "a": "صدمة قلبية مقاومة (MI، التهاب عضلة القلب، PE، سموم)، ECPR، ما بعد جراحة القلب."
      },
      {
        "q": "تهوية على ECMO؟",
        "a": "حماية فائقة: Pplat 25 أو أقل، PEEP حوالي 10، معدل 10، FiO2 0.4-0.5 أو أقل."
      },
      {
        "q": "مضاد التجلط على ECMO؟",
        "a": "هيبارين غير مجزأ عادة، anti-Xa 0.2-0.4 أو aPTT 1.5-2 ضعف. غاز المسح للـ CO2، وFiO2 الأكسجينيتور للأكسجين."
      },
      {
        "q": "IABP مقابل Impella؟",
        "a": "IABP: انتفاخ انبساطي وفراغ قبل الانقباض، مش روتيني في الصدمة (IABP-SHOCK II) بس للمضاعفات الميكانيكية. Impella: مضخة محورية، حسّنت البقاء في صدمة STEMI (DanGer Shock 2024) مع نزيف ومضاعفات طرف."
      },
      {
        "q": "موقع القسطرة المركزية والعدوى؟",
        "a": "تحت الترقوة أقل عدوى والفخذي أعلاها، وتحت الترقوة خطر استرواح أكتر، وتتجنب تحت الترقوة للغسيل بسبب الضيق."
      },
      {
        "q": "انصمام هوائي أثناء تركيب القسطرة؟",
        "a": "نيّم على الجانب الأيسر برأس منخفض وأكسجين 100%."
      },
      {
        "q": "تصفير محول الضغط؟",
        "a": "عند المحور الفلبي: المسافة الرابعة بين الضلوع على خط منتصف الإبط."
      },
      {
        "q": "المثلث الآمن لأنبوب الصدر؟",
        "a": "الحد الأمامي للظهرية العريضة، والحد الجانبي للصدرية الكبيرة، وخط المسافة الخامسة بين الضلوع بمستوى الحلمة، والقمة تحت الإبط."
      },
      {
        "q": "البزل القطني: إمتى تمتنع؟",
        "a": "علامات ارتفاع ضغط المخ أو كتلة (CT أولا)، صفائح أقل من 40-50، INR أكتر من 1.5، أو مضاد تجلط علاجي."
      }
    ]
  },
  {
    "id": "ch23",
    "n": 23,
    "en": "Scores, ECG localisation, echo basics & ethics",
    "ar": "الدرجات وتخطيط القلب وأساسيات الإيكو والأخلاقيات",
    "html": "<p><i><span class=\"tm\">SOFA-2</span> في <span class=\"tm\">JAMA 2025</span> · <span class=\"tm\">ESC 2023</span> للمتلازمة التاجية · <span class=\"tm\">ASE/EACVI</span> للإيكو</i></p>\n<h4 class=\"sh\">23.1 مقياس غلاسكو للوعي و <span class=\"tm\">SOFA-2</span></h4>\n<div class=\"tw\"><table><thead><tr><th><span class=\"tm\">GCS</span></th><th>الدرجة</th></tr></thead><tbody><tr><td><b>فتح العين</b> <span class=\"tm\">E</span></td><td>4 تلقائي، 3 للصوت، 2 للألم، 1 لا شيء</td></tr><tr><td><b>الكلام</b> <span class=\"tm\">V</span></td><td>5 واع ومتوجه، 4 مشوش، 3 كلمات، 2 أصوات، 1 لا شيء، والمتنبب يكتب <span class=\"tm\">T</span></td></tr><tr><td><b>الحركة</b> <span class=\"tm\">M</span></td><td>6 ينفذ، 5 يبعد الألم موضعيا، 4 يسحب، 3 انثناء (تقشري)، 2 تمدد (بسطي)، 1 لا شيء</td></tr></tbody></table></div>\n<p>و <span class=\"tm\">GCS</span> 8 أو أقل يعني غيبوبة، و8 يعني تنبّب. ودرجة الحركة هي أفضل منبئ منفرد.</p>\n<div class=\"tw\"><table><thead><tr><th><span class=\"tm\">SOFA-2</span> 2025</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td><b>الجهاز التنفسي</b> <span class=\"tm\">P/F</span></td><td>300 أو أقل</td><td>225 أو أقل</td><td>150 أو أقل مع دعم متقدم</td><td>75 أو أقل مع دعم متقدم أو <span class=\"tm\">ECMO</span></td></tr><tr><td><b>الصفائح</b> × 10 أس 3</td><td>150 أو أقل</td><td>100 أو أقل</td><td>80 أو أقل</td><td>50 أو أقل</td></tr><tr><td><b>البيليروبين</b> مجم/دل</td><td>1.3 لـ 3.0</td><td>3.1 لـ 6.0</td><td>6.1 لـ 12</td><td>أكتر من 12</td></tr><tr><td><b>الدورة الدموية</b></td><td>متوسط ضغط أقل من 70 بدون أدوية</td><td>نورأدرينالين أو أدرينالين 0.2 أو أقل، أو أي عامل تاني</td><td>أكتر من 0.2 لـ 0.4، أو جرعة منخفضة مع عامل تاني</td><td>أكتر من 0.4، أو متوسط مع عامل تاني، أو دعم ميكانيكي</td></tr><tr><td><b>الجهاز العصبي</b> <span class=\"tm\">GCS</span></td><td>13 لـ 14 أو هذيان</td><td>9 لـ 12</td><td>6 لـ 8</td><td>3 لـ 5</td></tr><tr><td><b>الكلى</b></td><td>كرياتينين 2.0 أو أقل، أو بول أقل من 0.5 لمدة 6 لـ 12 ساعة</td><td>كرياتينين 3.5 أو أقل، أو بول أقل من 0.5 لمدة 12 ساعة أو أكتر</td><td>كرياتينين أكتر من 3.5، أو بول أقل من 0.3 لمدة 24 ساعة أو أكتر، أو انقطاع بول 12 ساعة</td><td>استبدال كلوي، أو يستوفي المعايير</td></tr></tbody></table></div>\n<p>والدرجة صفر يعني طبيعي: <span class=\"tm\">P/F</span> أكتر من 300، وصفائح أكتر من 150، وبيليروبين 1.2 أو أقل، ومتوسط ضغط 70 أو أكتر، و <span class=\"tm\">GCS</span> 15، وكرياتينين 1.2 أو أقل. و <span class=\"tm\">SOFA-2</span> بيحدث <span class=\"tm\">SOFA</span> 1996، و <span class=\"tm\">Sepsis-3</span> استخدمت النسخة الأصلية.</p>\n<div class=\"tw\"><table><thead><tr><th>مقاييس تانية</th><th>اللي تفتكره</th></tr></thead><tbody><tr><td><b><span class=\"tm\">Child-Pugh</span></b></td><td>بيليروبين وألبومين و <span class=\"tm\">INR</span> واستسقاء واعتلال دماغي، من 1 لـ 3 نقاط لكل بند: A من 5 لـ 6، وB من 7 لـ 9، وC من 10 لـ 15.</td></tr><tr><td><b><span class=\"tm\">MELD</span> و <span class=\"tm\">MELD 3.0</span></b></td><td>بيليروبين و <span class=\"tm\">INR</span> وكرياتينين، مع صوديوم وألبومين وجنس في 3.0: أولوية الزرع، وأكتر من 30 يعني وفاة عالية في 90 يوم.</td></tr><tr><td><b><span class=\"tm\">CURB-65</span></b></td><td>تشوش، ويوريا أكتر من 7 ملليمول/لتر يعني نيتروجين يوريا الدم أكتر من 19 مجم/دل، ومعدل تنفس 30 أو أكتر، وضغط أقل من 90 أو 60 أو أقل، وعمر 65 أو أكتر: من 0 لـ 1 في البيت، و2 دخول، و3 أو أكتر شديد وفكر في العناية. والالتهاب الرئوي الشديد حسب <span class=\"tm\">IDSA/ATS</span>: معيار كبير واحد، يعني رافع ضغط أو تهوية، أو 3 معايير صغيرة أو أكتر.</td></tr><tr><td><b><span class=\"tm\">APACHE II</span></b></td><td>أسوأ القيم في أول 24 ساعة، 12 متغير فسيولوجي مع العمر والصحة المزمنة: بيتنبأ بوفاة العناية للمقارنة، ومش لقرارات فردية.</td></tr><tr><td><b><span class=\"tm\">NUTRIC</span> و <span class=\"tm\">mNUTRIC</span></b></td><td>خطر التغذية في العناية: 5 أو أكتر في <span class=\"tm\">mNUTRIC</span> يعني خطر عالي، فاستهدف الوصول للأهداف أبكر.</td></tr><tr><td><b><span class=\"tm\">HAS-BLED</span></b></td><td>خطر النزيف على مضادات التجلط: 3 أو أكتر يعني عالي، فصلح العوامل القابلة للتعديل، ومتوقفش مضاد التجلط لمجرد الرقم.</td></tr></tbody></table></div>\n<h4 class=\"sh\">23.2 تخطيط القلب 12 قطب: تحديد مكان النقص حسب <span class=\"tm\">ESC 2023</span></h4>\n<div class=\"tw\"><table><thead><tr><th>الإقليم</th><th>الأقطاب</th><th>ملاحظات</th></tr></thead><tbody><tr><td><b>سفلي</b></td><td><span class=\"tm\">II</span> و <span class=\"tm\">III</span> و <span class=\"tm\">aVF</span></td><td>الشريان التاجي الأيمن أو المحيطي الأيسر. واعمل <span class=\"tm\">V4R</span> لاحتشاء البطين الأيمن، وارتفاع 1 مم أو أكتر، فامنع النترات واعطي سوائل. وابطأ نبض أو حصار أذيني بطيني.</td></tr><tr><td><b>أمامي وأمامي حاجزي</b></td><td><span class=\"tm\">V1</span> لـ <span class=\"tm\">V4</span></td><td>الشريان الأمامي النازل، وأكبر الاحتشاءات، وفشل البطين الأيسر، وتسارع بطيني.</td></tr><tr><td><b>جانبي</b></td><td><span class=\"tm\">I</span> و <span class=\"tm\">aVL</span> و <span class=\"tm\">V5</span> و <span class=\"tm\">V6</span></td><td>المحيطي الأيسر أو الفرعي.</td></tr><tr><td><b>خلفي</b></td><td>انخفاض <span class=\"tm\">ST</span> في <span class=\"tm\">V1</span> لـ <span class=\"tm\">V3</span> مع <span class=\"tm\">R</span> طويل</td><td>سجل <span class=\"tm\">V7</span> لـ <span class=\"tm\">V9</span>، وارتفاع 0.5 مم أو أكتر، ويعتبر مكافئ احتشاء.</td></tr><tr><td><b>مكافئات الاحتشاء</b></td><td></td><td>حاصر يسار جديد أو نظم منظّم بمعايير <span class=\"tm\">Sgarbossa</span>، وموجات <span class=\"tm\">de Winter</span>، وارتفاع في <span class=\"tm\">aVR</span> مع انخفاض منتشر، يعني الجذع الأيسر أو ثلاثة أوعية، و <span class=\"tm\">Wellens</span> بانقلاب <span class=\"tm\">T</span> عميق في <span class=\"tm\">V2</span> و <span class=\"tm\">V3</span> يعني الشريان الأمامي النازل حرج. كلها تعني قسطرة عاجلة.</td></tr></tbody></table></div>\n<h4 class=\"sh\">23.3 الإيكو السريع في الصدمة <span class=\"tm\">POCUS</span></h4>\n<ul><li>المسارات: الطولي والعرضي بجانب القص، والرباعي القمي، وتحت الضلع وهو الأفضل في المتنبب، والوريد الأجوف.</li><li>البطين الأيسر: كفاءة تقريبية بالعين، فالفرط الحركي يعني تعفن أو نقص حجم، والضعيف يعني قلبية.</li><li>البطين الأيمن: نسبة أكتر من 1 للبطين الأيسر يعني متسع، والحاجز على شكل <span class=\"tm\">D</span> يعني حمل ضغط، و <span class=\"tm\">TAPSE</span> أقل من 17 مم يعني خلل وظيفي، وعلامة <span class=\"tm\">McConnell</span>، يعني استثناء القمة، بترجح انسداد رئوي حاد.</li><li>الدكاك القلبي: انصباب مع انطواء الأذين الأيمن في الانقباض، وانطواء البطين الأيمن في الانبساط، ووريد أجوف ممتلئ، وتغير تنفسي في تدفق الميترال أكتر من 25%.</li><li>بروتوكول <span class=\"tm\">RUSH</span>، يعني إيكو سريع في الصدمة: المضخة للقلب، والخزان للوريد الأجوف و <span class=\"tm\">FAST</span> والرئتين والجنبة، والمواسير للأورطي والتجلط الوريدي العميق.</li><li>اجمع مع إيكو الرئة، خطوط <span class=\"tm\">B</span>، و <span class=\"tm\">VExUS</span> لاحتقان الوريد قبل ما تزود سوائل.</li></ul>\n<h4 class=\"sh\">23.4 الأخلاقيات والتواصل ونهاية الحياة</h4>\n<ul><li>اجتماع الأسرة بطريقة <span class=\"tm\">VALUE</span>: قيّم اللي بيقولوه، واعترف بالمشاعر، واستمع، وافهم المريض كإنسان، واستخرج الأسئلة. وغرفة هادية، وطبيب واحد قائد، وتمريض حاضر، وبدون مصطلحات، وتوثيق.</li><li>أهداف الرعاية وقرار عدم الإنعاش القلبي الرئوي <span class=\"tm\">DNACPR</span> بتتاخد في مصلحة المريض، والأفضل مع رغباته المعروفة، ومش معناها سحب كل الرعاية.</li><li>سحب الدعم الحيوي وحجبه متساويان أخلاقيا، وحافظ على الراحة، أفيونات وبنزوديازيبين معايرة على الأعراض، يعني التأثير المزدوج.</li><li>التجربة محدودة الوقت: اتفق على هدف وتاريخ مراجعة، مثلا 72 ساعة، لما الإنذار غير مؤكد.</li><li>التبرع بالأعضاء: حوّل مبكرا، واتبع القانون المحلي والاعتبارات الدينية والعائلية، واختبار موت الدماغ زي فصل العصبية.</li></ul>",
    "questions": [
      {
        "q": "إيه درجة GCS اللي تعني غيبوبة وتنبيب؟",
        "opts": [
          "A. 8 أو أقل.",
          "B. 10.",
          "C. 12.",
          "D. 15."
        ],
        "ans": "A",
        "why": "النص: GCS <=8 = coma (\"8 intubate\")، ودرجة الحركة أفضل منبئ منفرد.",
        "others": [
          "B — أعلى من الحد.",
          "C — أعلى.",
          "D — طبيعي."
        ]
      },
      {
        "q": "SOFA-2: إيه درجة الجهاز التنفسي 4؟",
        "opts": [
          "A. P/F 75 أو أقل مع دعم متقدم أو ECMO.",
          "B. P/F 300.",
          "C. P/F 225.",
          "D. P/F 150 بدون دعم."
        ],
        "ans": "A",
        "why": "الجدول: Resp P/F: 1 = <=300، 2 = <=225، 3 = <=150 + advanced support، 4 = <=75 + advanced support or ECMO.",
        "others": [
          "B — دي درجة 1.",
          "C — دي درجة 2.",
          "D — درجة 3 تشترط دعم متقدم."
        ]
      },
      {
        "q": "CURB-65: إيه اللي يخليك تفكر في العناية؟",
        "opts": [
          "A. 3 أو أكتر يعني شديد، وفكر في العناية. و0-1 في البيت و2 دخول.",
          "B. 1 أو أكتر.",
          "C. 2 بس.",
          "D. 5 بس."
        ],
        "ans": "A",
        "why": "الجدول: 0-1 home، 2 admit، >=3 severe (consider ICU).",
        "others": [
          "B — دخول للبيت.",
          "C — دخول.",
          "D — شديد بس مش الوحيد."
        ]
      },
      {
        "q": "احتشاء سفلي: إيه اللي لازم تعمله زيادة؟",
        "opts": [
          "A. V4R للبطين الأيمن، ولو ارتفاع 1 مم أو أكتر امنع النترات واعطي سوائل.",
          "B. V7-V9.",
          "C. امنع السوائل.",
          "D. مفيش حاجة."
        ],
        "ans": "A",
        "why": "الجدول: Inferior II, III, aVF — do V4R for RV infarct (ST↑ >=1 mm) → avoid nitrates, give fluids.",
        "others": [
          "B — دي للخلفي.",
          "C — العكس.",
          "D — لازم تقييم البطين الأيمن."
        ]
      },
      {
        "q": "علامة McConnell في الإيكو؟",
        "opts": [
          "A. استثناء القمة مع خلل حركة الأجزاء الحرة، وترجح انسداد رئوي حاد.",
          "B. انطواء الأذين الأيمن.",
          "C. حاجز D.",
          "D. خطوط B."
        ],
        "ans": "A",
        "why": "النص: McConnell's sign (apical sparing) suggests acute PE؛ وTAPSE <17 = RV dysfunction.",
        "others": [
          "B — دي الدكاك.",
          "C — دي حمل الضغط.",
          "D — دي إيكو الرئة."
        ]
      }
    ],
    "cards": [
      {
        "q": "GCS: مكوناتها؟",
        "a": "عين 4-1، كلام 5-1 (المتنبب T)، حركة 6-1. و8 أو أقل غيبوبة وتنبيب. درجة الحركة أفضل منبئ."
      },
      {
        "q": "SOFA-2: صفر يعني إيه؟",
        "a": "طبيعي: P/F >300، صفائح >150، بيليروبين <=1.2، MAP >=70، GCS 15، كرياتينين <=1.2."
      },
      {
        "q": "Child-Pugh؟",
        "a": "بيليروبين، ألبومين، INR، استسقاء، اعتلال دماغي (1-3 لكل بند): A 5-6، B 7-9، C 10-15."
      },
      {
        "q": "CURB-65؟",
        "a": "تشوش، يوريا >7 ملليمول/لتر (BUN >19)، تنفس >=30، ضغط <90/<=60، عمر >=65: 0-1 بيت، 2 دخول، >=3 شديد."
      },
      {
        "q": "APACHE II؟",
        "a": "أسوأ القيم في أول 24 ساعة، 12 متغير + العمر + الصحة المزمنة: للمقارنة (benchmarking)، مش لقرار فردي."
      },
      {
        "q": "ECG: الاحتشاء الأمامي؟",
        "a": "V1-V4، الشريان الأمامي النازل، أكبر الاحتشاءات، فشل بطين أيسر وتسارع بطيني."
      },
      {
        "q": "مكافئات STEMI؟",
        "a": "حاصر يسار جديد أو نظم منظّم بمعايير Sgarbossa، de Winter، ارتفاع aVR مع انخفاض منتشر، Wellens: قسطرة عاجلة."
      },
      {
        "q": "POCUS في الصدمة: البروتوكول؟",
        "a": "RUSH: Pump (القلب)، Tank (IVC، FAST، رئة وجنبة)، Pipes (أورطي، DVT). مع B-lines وVExUS قبل زيادة السوائل."
      },
      {
        "q": "الدكاك القلبي بالإيكو؟",
        "a": "انصباب + انطواء الأذين الأيمن في الانقباض + انطواء البطين الأيمن في الانبساط + وريد أجوف ممتلئ + تغير تنفسي في تدفق الميترال >25%."
      },
      {
        "q": "اجتماع الأسرة بطريقة VALUE؟",
        "a": "قيّم ما يقولونه، اعترف بالمشاعر، استمع، افهم المريض كإنسان، استخرج الأسئلة. غرفة هادية، طبيب واحد، تمريض حاضر، بدون مصطلحات، وتوثيق."
      }
    ]
  },
  {
    "id": "ch24",
    "n": 24,
    "en": "Immunocompromised patients & ICU complications",
    "ar": "المرضى ناقصو المناعة ومضاعفات العناية",
    "html": "<p><i><span class=\"tm\">IDSA/ASCO</span> لتعفن نقص العدلات · <span class=\"tm\">ECIL</span> · <span class=\"tm\">MASCC</span> · <span class=\"tm\">SCCM</span> لضعف العضلات ومتلازمة ما بعد العناية</i></p>\n<h4 class=\"sh\">24.1 طوارئ الأورام</h4>\n<div class=\"tw\"><table><thead><tr><th>المشكلة</th><th>النقاط الأساسية</th></tr></thead><tbody><tr><td><b>تعفن نقص العدلات</b></td><td>حرارة 38.3 مرة واحدة، أو 38.0 لمدة ساعة، مع عدلات مطلقة أقل من 500 في الميكرولتر. بيتا-لاكتام مضاد للـ <span class=\"tm\">Pseudomonas</span> خلال ساعة، سيفيبيم أو بيبراسيلين-تازوباكتام أو ميروبينيم. وأضف فانكومايسين لعدوى الخط أو الجلد والأنسجة الرخوة أو الالتهاب الرئوي أو تعمّر <span class=\"tm\">MRSA</span> أو الصدمة. وأضف أمينوجليكوزيد أو تغطية سالب جرام تانية في الصدمة أو خطر <span class=\"tm\">MDR</span>. والحرارة المستمرة 4 لـ 7 أيام يعني دوّر على فطريات، <span class=\"tm\">CT</span> صدر و <span class=\"tm\">galactomannan</span>، وابدأ مضاد فطري. و <span class=\"tm\">G-CSF</span> مش روتيني.</td></tr><tr><td><b>متلازمة تحلل الورم</b></td><td>ارتفاع بوتاسيوم وفوسفات ويوريك، وانخفاض كالسيوم، وفشل كلوي بعد العلاج الكيميائي، في الأورام الليمفاوية واللوكيميا. الوقاية والعلاج: سوائل وريد 2 لـ 3 لتر/م²/يوم، وبول أكتر من 100 مل/ساعة، وراسبوريكاز 0.2 مجم/كجم، واتأكد من <span class=\"tm\">G6PD</span>، أو ألوبيورينول للخطر المنخفض. وعالج فرط البوتاسيوم، واستبدال كلوي مبكر لو قلة البول. ومتعطيش كالسيوم لنقص كالسيوم بدون أعراض، لأن فوسفات الكالسيوم بيترسب.</td></tr><tr><td><b>فرط كالسيوم الدم الخبيث</b></td><td>سوائل، وحمض زوليدرونيك 4 مجم أو دينوسوماب في الفشل الكلوي، وكالسيتونين للتأثير السريع، وتفاصيله في فصل الكهارل.</td></tr><tr><td><b>انسداد الوريد الأجوف العلوي وضغط الحبل الشوكي</b></td><td>الوريد الأجوف: رأس مرفوع، ومجرى هواء، ودعامة مع أو بدون radiotherapy، والتشخيص النسيجي أولا لو مستقر. وضغط الحبل: ديكساميثازون 16 مجم/يوم، ورنين مغناطيسي عاجل للعمود كله، وجراحة أو radiotherapy.</td></tr><tr><td><b>فرط اللزوجة والركود البيضي</b></td><td>كريات بيضاء أكتر من 100,000 في الميكرولتر مع نقص أكسجين أو علامات عصبية: تقليل خلوي، هيدروكسي يوريا وكيميائي، وتتجنب نقل كرات حمراء. وفصل الكريات في حالات مختارة.</td></tr><tr><td><b>سمية <span class=\"tm\">CAR-T</span> والعلاج المناعي</b></td><td>متلازمة إطلاق السيتوكينات: حرارة وهبوط ضغط ونقص أكسجين، يعني توسيليزوماب 8 مجم/كجم مع أو بدون كورتيزون. والسمية العصبية <span class=\"tm\">ICANS</span> يعني ديكساميثازون. والتهاب عضلة القلب أو الرئة أو القولون من مثبطات نقاط التفتيش يعني كورتيزون بجرعة عالية.</td></tr></tbody></table></div>\n<h4 class=\"sh\">24.2 العدوى في ناقصي المناعة</h4>\n<ul><li><b><span class=\"tm\">PJP</span></b>: في <span class=\"tm\">HIV</span> مع <span class=\"tm\">CD4</span> أقل من 200، أو كورتيزون 20 مجم بريدنيزولون أو أكتر لمدة أكتر من 4 أسابيع، أو زرع، أو كيميائي. نقص أكسجين مع تعتيم زجاجي منتشر، و <span class=\"tm\">LDH</span> عالي، وبيتا دي جلوكان عالي. تريميثوبريم-سلفاميثوكسازول 15 لـ 20 مجم/كجم/يوم بجزء التريميثوبريم على 3 لـ 4 جرعات لمدة 21 يوم. وأضف بريدنيزولون لو <span class=\"tm\">PaO2</span> أقل من 70 في <span class=\"tm\">HIV</span>.</li><li><b>الأسبرجيلس الغازي</b>: علامة الهالة أو عقيدات على الـ <span class=\"tm\">CT</span>، و <span class=\"tm\">galactomannan</span> في غسيل القصبات. فوريكونازول مع مراقبة المستوى، أو إيزافوكونازول، وأمفوتيريسين ب الليبوزومي بديل.</li><li><b>الفيوكر</b> في السكري و <span class=\"tm\">DKA</span> والكورتيزون، وفي مصر في حقبة كوفيد: نخر وجهي أو حجاجي، وقشرة سوداء. تنضير جراحي عاجل مع أمفوتيريسين ب الليبوزومي 5 لـ 10 مجم/كجم/يوم، وصحح السكر والحماض.</li><li><b><span class=\"tm\">CMV</span></b> في زرع الأعضاء: جانciclovir. والهربس أو الحماق في التهاب الدماغ: أسيكلوفير 10 مجم/كجم كل 8 ساعات.</li><li><b>زرع الأعضاء الصلبة</b>: حافظ على مستويات مثبطات المناعة، وراجع التداخلات، لأن الأزولات بترفع التاكروليموس.</li><li><b><span class=\"tm\">PICS</span></b> متلازمة ما بعد العناية: مشاكل جسدية جديدة أو أسوأ، يعني ضعف، ومعرفية ونفسية، يعني قلق واكتئاب واضطراب ما بعد الصدمة، بعد العناية. والأسرة ممكن يصيبها <span class=\"tm\">PICS-F</span>. والعلاج: مذكرات العناية، وتأهيل مبكر، وعيادة متابعة.</li>\n<li><b>إعادة التغذية ونقص الفوسفات</b>: ثيامين وبداية بطيئة في ناقصي التغذية، والتفاصيل في فصل الكهارل.</li>\n</ul>\n<h4 class=\"sh\">فترات مراجعة المضادات الحيوية اليومية</h4>\n<p>هل فيه عدوى لسه؟ · المزارع رجعت، فقلل التغطية؟ · الجرعة صح للوزن والكلى والاستبدال المستمر والـ <span class=\"tm\">ECMO</span>؟ · ينفع يتحول من وريد لفموي؟ · إيه تاريخ الوقف؟ · فيه خط أو مصدر لازم يتشال؟</p>\n<h4 class=\"sh\">24.4 تفاعلات نقل الدم</h4>\n<div class=\"tw\"><table><thead><tr><th>التفاعل</th><th>العلامات والتعامل</th></tr></thead><tbody>\n<tr><td><b>انحلال دم حاد</b> <span class=\"tm\">ABO</span></td><td>حرارة ورجفة وهبوط ضغط وهيموغلوبين في البول و <span class=\"tm\">DIC</span> خلال دقائق: وقف النقل، وحافظ على الخط، وسوائل، وتأكد من الهوية، واختبار <span class=\"tm\">DAT</span> ومسح انحلال، وبلّغ.</td></tr>\n<tr><td><b><span class=\"tm\">TRALI</span></b></td><td>إصابة رئة حادة مرتبطة بالنقل: نقص أكسجين وتعتيم ثنائي خلال 6 ساعات، وغالبا حرارة وهبوط ضغط، وضغط أذيني طبيعي: وقف، ودعم تهوية زي <span class=\"tm\">ARDS</span>، ومفيش مدرات، وبلّغ عن المتبرع.</td></tr>\n<tr><td><b><span class=\"tm\">TACO</span></b></td><td>حمل دوري مرتبط بالنقل: ارتفاع ضغط ووذمة رئوية و <span class=\"tm\">BNP</span> عالي: وقف أو قّلل، ومدر، وتنفس غير باضع. والوقاية: وحدة واحدة كل مرة، وتحقق من الهيموجلوبين بعد كل وحدة.</td></tr>\n<tr><td><b>حروري غير انحلالي أو تحسسي</b></td><td>حرارة بس: وقف مؤقت، وباراسيتامول، وأعد ببطء لو مستقر. وأرتيكاريا: مضاد هيستامين. وتأق، في نقص <span class=\"tm\">IgA</span>: أدرينالين.</td></tr>\n<tr><td><b>تعفني بكتيري</b></td><td>حرارة عالية وصدمة، والصفائح أكتر ما يتأثر: وقف، ومزارع للمريض والكيس، ومضادات حيوية واسعة.</td></tr>\n</tbody></table></div>\n<h4 class=\"sh\">24.3 مضاعفات العناية والحياة بعدها</h4>\n<div class=\"tw\"><table><thead><tr><th>المضاعفة</th><th>الوقاية أو العلاج</th></tr></thead><tbody><tr><td><b>ضعف العضلات المكتسب في العناية</b> <span class=\"tm\">ICU-AW</span></td><td>ضعف رخو متماثل، ومجموع <span class=\"tm\">MRC</span> أقل من 48 من 60. واعتلال عصبي أو عضلي بالمرض الحرج. الخطر: تعفن، وفشل أعضاء متعدد، وفرط سكر، وكورتيزون مع حاصرات عضلية، وعدم الحركة. الوقاية: تعبئة مبكرة، وتجنب فرط السكر، وتقليل التهدئة والحاصرات العضلية.</td></tr><tr><td><b>قرح الضغط</b></td><td>تقليب كل 2 لـ 4 ساعات، ومرتبة توزع الضغط، وعناية الوجه والصدر في وضعية الانبطاح، وتغذية، وتحكم في الرطوبة. والتدريج من 1 لـ 4، مع غير القابلة للتدريج والأنسجة العميقة.</td></tr><tr><td><b><span class=\"tm\">VAE</span> و <span class=\"tm\">VAP</span> و <span class=\"tm\">CLABSI</span> و <span class=\"tm\">CAUTI</span></b></td><td>حزم الوقاية في فصلي العدوى والإجراءات، ومراجعة كل جهاز يوميا.</td></tr><tr><td><b>قرحة الإجهاد والجلطات</b></td><td>مثبط مضخة البروتون للمعرضين للخطر حسب <span class=\"tm\">REVISE 2024</span>. وهيبارين منخفض الوزن وقائي لتقريبا كل المرضى، وميكانيكي لو فيه نزيف.</td></tr><tr><td><b>الهذيان والنوم</b></td><td>حزمة <span class=\"tm\">ABCDEF</span>، وميلاتونين حسب <span class=\"tm\">PADIS 2025</span>، وتتجنب البنزوديازيبين، وحضور الأسرة، وروتين ليل ونهار.</td></tr></tbody></table></div>",
    "questions": [
      {
        "q": "تعفن نقص العدلات: إمتى تبدأ المضاد الحيوي وإيه هو؟",
        "opts": [
          "A. بيتا-لاكتام مضاد للـ Pseudomonas خلال ساعة.",
          "B. بعد نتيجة المزرعة.",
          "C. فانكومايسين لكل مريض.",
          "D. مضاد فطري أولا."
        ],
        "ans": "A",
        "why": "الجدول: Anti-pseudomonal beta-lactam within 1 h (cefepime, pip-tazo or meropenem).",
        "others": [
          "B — متأخر.",
          "C — لإضافات محددة.",
          "D — بعد 4-7 أيام حرارة مستمرة."
        ]
      },
      {
        "q": "إمتى تضيف فانكومايسين في نقص العدلات؟",
        "opts": [
          "A. عدوى خط، أو جلد وأنسجة رخوة، أو التهاب رئوي، أو تعمّر MRSA، أو صدمة.",
          "B. لكل مريض.",
          "C. لو الحرارة 39.",
          "D. ممنوع."
        ],
        "ans": "A",
        "why": "النص: add vancomycin for line infection, skin/soft tissue, pneumonia, MRSA colonisation or shock.",
        "others": [
          "B — مش روتيني.",
          "C — مش معيار.",
          "D — مطلوب في الحالات دي."
        ]
      },
      {
        "q": "متلازمة تحلل الورم: ليه ممنوع كالسيوم لنقص كالسيوم بدون أعراض؟",
        "opts": [
          "A. لأن فوسفات الكالسيوم بيترسب.",
          "B. لأن الكالسيوم سام.",
          "C. لأنه بيزود البوتاسيوم.",
          "D. مفيش سبب."
        ],
        "ans": "A",
        "why": "النص: Don't give calcium for asymptomatic hypocalcaemia (Ca-PO4 precipitation).",
        "others": [
          "B — مش سام بذاته.",
          "C — مش صحيح.",
          "D — فيه سبب واضح."
        ]
      },
      {
        "q": "PJP: العلاج والمدة؟",
        "opts": [
          "A. TMP-SMX 15-20 مجم/كجم/يوم (جزء التريميثوبريم) على 3-4 جرعات لمدة 21 يوم، مع بريدنيزولون لو PaO2 أقل من 70 في HIV.",
          "B. 5 أيام.",
          "C. أسيكلوفير.",
          "D. فوريكونازول."
        ],
        "ans": "A",
        "why": "النص: TMP-SMX 15-20 mg/kg/day (TMP part) in 3-4 doses × 21 days؛ add prednisolone if PaO2 <70 (HIV).",
        "others": [
          "B — المدة 21 يوم.",
          "C — للهربس.",
          "D — للأسبرجيلس."
        ]
      },
      {
        "q": "ICU-AW: التشخيص والوقاية؟",
        "opts": [
          "A. ضعف رخو متماثل ومجموع MRC أقل من 48/60، والوقاية تعبئة مبكرة وتقليل التهدئة والحاصرات وتجنب فرط السكر.",
          "B. ضعف أحادي الجانب.",
          "C. مفيش وقاية.",
          "D. العلاج كورتيزون."
        ],
        "ans": "A",
        "why": "الجدول: Symmetrical flaccid weakness, MRC sum score <48/60؛ Prevent: early mobilisation, avoid hyperglycaemia, minimise sedation and NMB.",
        "others": [
          "B — متماثل.",
          "C — فيه وقاية.",
          "D — الكورتيزون عامل خطر."
        ]
      }
    ],
    "cards": [
      {
        "q": "تعريف تعفن نقص العدلات؟",
        "a": "حرارة 38.3 مرة واحدة أو 38.0 لمدة ساعة، مع عدلات مطلقة أقل من 500/ميكرولتر."
      },
      {
        "q": "تحلل الورم: الوقاية؟",
        "a": "سوائل 2-3 لتر/م²/يوم، بول >100 مل/ساعة، راسبوريكاز 0.2 مجم/كجم (بعد G6PD) أو ألوبيورينول، علاج فرط البوتاسيوم، واستبدال كلوي مبكر لو قلة بول."
      },
      {
        "q": "فرط كالسيوم الدم الخبيث؟",
        "a": "سوائل، زوليدرونيك 4 مجم أو دينوسوماب في الفشل الكلوي، وكالسيتونين للتأثير السريع."
      },
      {
        "q": "ضغط الحبل الشوكي في الأورام؟",
        "a": "ديكساميثازون 16 مجم/يوم، رنين مغناطيسي عاجل للعمود كله، وجراحة أو radiotherapy."
      },
      {
        "q": "CRS وICANS؟",
        "a": "CRS: حرارة وهبوط ونقص أكسجين → توسيليزوماب 8 مجم/كجم ± كورتيزون. ICANS: ديكساميثازون. ومثبطات نقاط التفتيش بعضلة القلب/رئة/قولون: كورتيزون عالي."
      },
      {
        "q": "الفيوكر؟",
        "a": "نخر وجهي/حجاجي وقشرة سوداء في السكري وDKA والكورتيزون: تنضير جراحي عاجل + أمفوتيريسين ب ليبوزومي 5-10 مجم/كجم/يوم، وتصحيح السكر والحماض."
      },
      {
        "q": "الأسبرجيلس الغازي؟",
        "a": "هالة أو عقيدات على CT، galactomannan في BAL: فوريكونازول (TDM) أو إيزافوكونازول، وأمفوتيريسين ب بديل."
      },
      {
        "q": "قرح الضغط: الوقاية؟",
        "a": "تقليب كل 2-4 ساعات، مرتبة توزع الضغط، عناية الوجه والصدر في الانبطاح، تغذية، وتحكم رطوبة."
      },
      {
        "q": "الهذيان والنوم في العناية؟",
        "a": "حزمة ABCDEF، ميلاتونين (PADIS 2025)، تجنب البنزوديازيبين، حضور الأسرة، وروتين ليل ونهار."
      },
      {
        "q": "الوقاية من قرحة الإجهاد والجلطات؟",
        "a": "PPI للمعرضين للخطر (REVISE 2024)، وLMWH وقائي لتقريبا كل المرضى، وميكانيكي لو نزيف."
      }
    ]
  },
{
       "id": "ch25",
       "n": 25,
       "en": "ICU infusion chart & nutrition calculation",
       "ar": "خريطة التسريب وحساب التغذية",
       "html": "<p><i>تسريبات الكبار الشائعة، وراجع بروتوكول وحدتك ونشرة الدواء</i></p>\n<p>تحضيرات نموذجية في سرنجة 50 مل. ووحدات كتير بتستخدم تركيزات تانية، فاحسب دايما بالمعادلة: مل/ساعة = الجرعة × الوزن × 60 ÷ التركيز، للجرعات في الدقيقة أو في الكيلو. والمعدلات المذكورة لمريض 70 كجم.</p>\n<div class=\"tw\"><table><thead><tr><th>الدواء</th><th>التحضير</th><th>التركيز</th><th>الجرعة المعتادة</th><th>المعدل لمريض 70 كجم</th></tr></thead><tbody><tr><td><b>نورأدرينالين</b></td><td>8 مجم في 50 مل</td><td>160 ميكروجرام/مل</td><td>0.05 لـ 0.5 ميكروجرام/كجم/دقيقة</td><td>1.3 لـ 13 مل/ساعة</td></tr><tr><td><b>أدرينالين</b></td><td>4 مجم في 50 مل</td><td>80 ميكروجرام/مل</td><td>0.05 لـ 0.5 ميكروجرام/كجم/دقيقة</td><td>2.6 لـ 26 مل/ساعة</td></tr><tr><td><b>فازوبريسين</b></td><td>20 وحدة في 50 مل</td><td>0.4 وحدة/مل</td><td>0.03 وحدة/دقيقة ثابت</td><td>4.5 مل/ساعة</td></tr><tr><td><b>دوبوتامين</b></td><td>250 مجم في 50 مل</td><td>5 مجم/مل</td><td>2.5 لـ 20 ميكروجرام/كجم/دقيقة</td><td>2.1 لـ 17 مل/ساعة</td></tr><tr><td><b>دوبامين</b></td><td>200 مجم في 50 مل</td><td>4 مجم/مل</td><td>5 لـ 20 ميكروجرام/كجم/دقيقة</td><td>5.3 لـ 21 مل/ساعة</td></tr><tr><td><b>ميلرينون</b></td><td>10 مجم في 50 مل</td><td>200 ميكروجرام/مل</td><td>0.125 لـ 0.75 ميكروجرام/كجم/دقيقة</td><td>2.6 لـ 16 مل/ساعة</td></tr><tr><td><b>نيتروغليسرين</b></td><td>50 مجم في 50 مل</td><td>1 مجم/مل</td><td>10 لـ 200 ميكروجرام/دقيقة</td><td>0.6 لـ 12 مل/ساعة</td></tr><tr><td><b>لابيتالول</b></td><td>صافي 5 مجم/مل</td><td>5 مجم/مل</td><td>0.5 لـ 2 مجم/دقيقة</td><td>6 لـ 24 مل/ساعة</td></tr><tr><td><b>إسمولول</b></td><td>2.5 جم في 250 مل</td><td>10 مجم/مل</td><td>50 لـ 300 ميكروجرام/كجم/دقيقة</td><td>21 لـ 126 مل/ساعة</td></tr><tr><td><b>أميودارون</b></td><td>900 مجم في 50 مل دكستروز 5% بقسطرة مركزية</td><td>18 مجم/مل</td><td>900 مجم في 24 ساعة بعد التحميل</td><td>2.1 مل/ساعة</td></tr><tr><td><b>بروبوفول 1%</b></td><td>صافي</td><td>10 مجم/مل</td><td>0.3 لـ 3 مجم/كجم/ساعة</td><td>2 لـ 21 مل/ساعة</td></tr><tr><td><b>ميدازولام</b></td><td>50 مجم في 50 مل</td><td>1 مجم/مل</td><td>0.02 لـ 0.1 مجم/كجم/ساعة</td><td>1.4 لـ 7 مل/ساعة</td></tr><tr><td><b>فينتانيل</b></td><td>500 ميكروجرام في 50 مل</td><td>10 ميكروجرام/مل</td><td>25 لـ 100 ميكروجرام/ساعة</td><td>2.5 لـ 10 مل/ساعة</td></tr><tr><td><b>ديكسميديتوميدين</b></td><td>200 ميكروجرام في 50 مل</td><td>4 ميكروجرام/مل</td><td>0.2 لـ 1.4 ميكروجرام/كجم/ساعة</td><td>3.5 لـ 24.5 مل/ساعة</td></tr><tr><td><b>كيتامين</b></td><td>500 مجم في 50 مل</td><td>10 مجم/مل</td><td>0.1 لـ 0.5 مجم/كجم/ساعة للتسكين</td><td>0.7 لـ 3.5 مل/ساعة</td></tr><tr><td><b>روكورونيوم</b></td><td>500 مجم في 50 مل</td><td>10 مجم/مل</td><td>0.3 لـ 0.6 مجم/كجم/ساعة</td><td>2.1 لـ 4.2 مل/ساعة</td></tr><tr><td><b>إنسولين عادي</b></td><td>50 وحدة في 50 مل</td><td>1 وحدة/مل</td><td><span class=\"tm\">DKA</span> 0.1 وحدة/كجم/ساعة</td><td>7 مل/ساعة</td></tr><tr><td><b>هيبارين غير مجزأ</b></td><td>25,000 وحدة في 50 مل</td><td>500 وحدة/مل</td><td>18 وحدة/كجم/ساعة بعد بلعة 80 وحدة/كجم</td><td>2.5 مل/ساعة</td></tr><tr><td><b>فوروسيميد</b></td><td>250 مجم في 50 مل</td><td>5 مجم/مل</td><td>5 لـ 20 مجم/ساعة</td><td>1 لـ 4 مل/ساعة</td></tr><tr><td><b>أوكتريوتيد</b></td><td>500 ميكروجرام في 50 مل</td><td>10 ميكروجرام/مل</td><td>50 ميكروجرام/ساعة</td><td>5 مل/ساعة</td></tr><tr><td><b>سلفات الماغنيسيوم</b> للإرجاج</td><td>مثلا 10 جم في 50 مل</td><td>0.2 جم/مل</td><td>1 جم/ساعة</td><td>5 مل/ساعة</td></tr></tbody></table></div>\n<h4 class=\"sh\">أمان التسريب</h4>\n<ul><li>اعمل لصقة على كل سرنجة وكل خط.</li><li>راجع الأدوية عالية الخطورة مع شخص تاني: الإنسولين والهيبارين وكلوريد البوتاسيوم ورافعات الضغط.</li><li>رافعات الضغط في لمعة مخصصة، ومتغسلش اللمعة دي أبدا.</li><li>وصل السرنجة الجديدة قبل ما القديمة تخلص.</li><li>رافع الضغط من الطرف: وريد كبير قريب، وافحص مكان الحقن كل ساعة، ولمدة قصيرة.</li></ul>\n<h4 class=\"sh\">25.1 حساب التغذية حسب <span class=\"tm\">ESPEN 2023</span></h4>\n<p><b>مثال محلول:</b> مريض 70 كجم، متنبب، في اليوم الرابع. هدف الطاقة 25 كيلو كالوري/كجم يعني 1750 كيلو كالوري/يوم، وأول 3 أيام 70% أو أقل، يعني حوالي 1200 كيلو كالوري. والبروتين 1.3 جم/كجم يعني 91 جم/يوم. وتغذية معوية قياسية 1 كيلو كالوري/مل، فالهدف الكامل 1750 مل/يوم يعني حوالي 73 مل/ساعة.</p>\n<p>واحسب السعرات غير الغذائية: بروبوفول 1% فيه 1.1 كيلو كالوري/مل، فـ 10 مل/ساعة يعني حوالي 264 كيلو كالوري/يوم. ودكستروز 5% لتر واحد فيه 170 كيلو كالوري. والسترات في <span class=\"tm\">CRRT</span> بتضيف سعرات كمان. فلو فيه بروبوفول 10 مل/ساعة، التغذية المعوية تبقى حوالي 1490 كيلو كالوري، يعني حوالي 62 مل/ساعة، وفكر في تركيبة عالية البروتين.</p>\n<ul><li><b>السمنة</b>، مؤشر كتلة أكتر من 30: من 11 لـ 14 كيلو كالوري/كجم من الوزن الفعلي، أو 22 لـ 25 كيلو كالوري/كجم من الوزن المثالي، وبروتين 2 لـ 2.5 جم/كجم من الوزن المثالي.</li><li>اطلب جلوكوز وفوسفات وبوتاسيوم وماغنيسيوم يوميا في الأسبوع الأول، بسبب خطر إعادة التغذية.</li><li>التغذية المعوية بجرعة صغيرة، 10 لـ 20 مل/ساعة، آمنة على رافعات الضغط المستقرة، ووقفها لو رافعات الضغط بتزيد أو اللاكتات بترتفع أو فيه شك في نقص تروية الأمعاء.</li><li>المراقبة: الوزن، وميزان النيتروجين لو متاح، والبري ألبومين مش موثوق في الالتهاب.</li></ul>",
       "questions": [
         {
           "q": "إيه معادلة معدل التسريب؟",
           "opts": [
             "A. مل/ساعة = الجرعة × الوزن × 60 ÷ التركيز.",
             "B. مل/ساعة = الجرعة ÷ الوزن.",
             "C. مل/ساعة = التركيز × 60.",
             "D. مفيش معادلة."
           ],
           "ans": "A",
           "why": "النص: mL/h = dose × weight × 60 ÷ concentration (for per-minute, per-kg doses).",
           "others": [
             "B — غلط.",
             "C — غلط.",
             "D — فيه معادلة واضحة."
           ]
         },
         {
           "q": "نورأدرينالين 8 مجم في 50 مل لمريض 70 كجم: المدى؟",
           "opts": [
             "A. 1.3-13 مل/ساعة لجرعة 0.05-0.5 ميكروجرام/كجم/دقيقة.",
             "B. 0.6-12 مل/ساعة.",
             "C. 21-126 مل/ساعة.",
             "D. 4.5 مل/ساعة."
           ],
           "ans": "A",
           "why": "الجدول: Noradrenaline 8 mg in 50 mL = 160 mcg/mL، 0.05-0.5 mcg/kg/min → 1.3-13 mL/h.",
           "others": [
             "B — دي GTN.",
             "C — دي إسمولول.",
             "D — دي فازوبريسين."
           ]
         },
         {
           "q": "هدف الطاقة والبروتين في مثال 70 كجم؟",
           "opts": [
             "A. 25 كيلو كالوري/كجم يعني 1750 كيلو كالوري، وبروتين 1.3 جم/كجم يعني 91 جم/يوم، وأول 3 أيام 70% أو أقل.",
             "B. 40 كيلو كالوري/كجم من اليوم الأول.",
             "C. بروتين 0.5 جم/كجم.",
             "D. مفيش هدف."
           ],
           "ans": "A",
           "why": "المثال: Energy target 25 kcal/kg = 1750 kcal/day (first 3 days <=70% ≈ 1200 kcal)، protein 1.3 g/kg = 91 g/day.",
           "others": [
             "B — إفراط في التغذية.",
             "C — ناقص.",
             "D — فيه هدف واضح."
           ]
         },
         {
           "q": "إزاي تحسب سعرات البروبوفول؟",
           "opts": [
             "A. بروبوفول 1% فيه 1.1 كيلو كالوري/مل، فـ 10 مل/ساعة يعني حوالي 264 كيلو كالوري/يوم.",
             "B. مفيش سعرات.",
             "C. 10 كيلو كالوري/مل.",
             "D. 1 كيلو كالوري/ساعة."
           ],
           "ans": "A",
           "why": "النص: propofol 1% = 1.1 kcal/mL (10 mL/h ≈ 264 kcal/day)؛ 5% dextrose 1 L = 170 kcal؛ citrate in CRRT also adds calories.",
           "others": [
             "B — فيه سعرات.",
             "C — غلط.",
             "D — غلط."
           ]
         },
         {
           "q": "السمنة في التغذية؟",
           "opts": [
             "A. 11-14 كيلو كالوري/كجم من الوزن الفعلي أو 22-25 من الوزن المثالي، وبروتين 2-2.5 جم/كجم من الوزن المثالي.",
             "B. 30 كيلو كالوري/كجم.",
             "C. صيام.",
             "D. بروتين 0.5."
           ],
           "ans": "A",
           "why": "النص: Obese (BMI >30): 11-14 kcal/kg actual weight (or 22-25 kcal/kg ideal)، protein 2-2.5 g/kg ideal weight.",
           "others": [
             "B — زيادة.",
             "C — خطر.",
             "D — ناقص."
           ]
         }
       ],
       "cards": [
         {
           "q": "معادلة التسريب؟",
           "a": "مل/ساعة = الجرعة × الوزن × 60 ÷ التركيز، والتركيز = الكمية في السرنجة ÷ 50 مل."
         },
         {
           "q": "نورأدرينالين وأدرينالين: التحضير والمعدل؟",
           "a": "نورأدرينالين 8 مجم/50 مل = 160 ميكروجرام/مل → 1.3-13 مل/ساعة. أدرينالين 4 مجم/50 مل = 80 ميكروجرام/مل → 2.6-26 مل/ساعة."
         },
         {
           "q": "فازوبريسين؟",
           "a": "20 وحدة/50 مل = 0.4 وحدة/مل، جرعة ثابتة 0.03 وحدة/دقيقة = 4.5 مل/ساعة."
         },
         {
           "q": "بروبوفول وميدازولام وفينتانيل؟",
           "a": "بروبوفول 1% صافي 10 مجم/مل (2-21 مل/ساعة). ميدازولام 50 مجم/50 مل = 1 مجم/مل (1.4-7). فينتانيل 500 ميكروجرام/50 مل = 10 ميكروجرام/مل (2.5-10)."
         },
         {
           "q": "إنسولين وهيبارين: التحضير؟",
           "a": "إنسولين 50 وحدة/50 مل = 1 وحدة/مل، وDKA 0.1 وحدة/كجم/ساعة = 7 مل/ساعة. هيبارين 25,000 وحدة/50 مل = 500 وحدة/مل، 18 وحدة/كجم/ساعة بعد بلعة 80 = 2.5 مل/ساعة."
         },
         {
           "q": "سلفات الماغنيسيوم للإرجاج؟",
           "a": "مثلا 10 جم/50 مل = 0.2 جم/مل، و1 جم/ساعة = 5 مل/ساعة."
         },
         {
           "q": "أمان التسريب؟",
           "a": "لصقة على كل سرنجة وخط، مراجعة تانية للأدوية عالية الخطورة (إنسولين، هيبارين، KCl، رافعات)، لمعة مخصصة لرافعات الضغط ومتغسلش، وصل السرنجة الجديدة قبل ما القديمة تخلص."
         },
         {
           "q": "تغذية 70 كجم: الهدف؟",
           "a": "25 كيلو كالوري/كجم = 1750 كيلو كالوري/يوم (أول 3 أيام 70% ≈ 1200)، بروتين 1.3 جم/كجم = 91 جم، وتغذية 1 كيلو كالوري/مل يعني 1750 مل ≈ 73 مل/ساعة."
         },
         {
           "q": "السعرات غير الغذائية؟",
           "a": "بروبوفول 1% = 1.1 كيلو كالوري/مل (10 مل/ساعة ≈ 264 كيلو كالوري/يوم)، دكستروز 5% لتر = 170 كيلو كالوري، والسترات في CRRT بتضيف سعرات."
         },
         {
           "q": "التغذية المعوية على رافعات الضغط؟",
           "a": "جرعة صغيرة 10-20 مل/ساعة آمنة على رافعات الضغط المستقرة، ووقفها لو الرافعات بتزيد أو اللاكتات بترتفع أو فيه شك في نقص تروية الأمعاء."
         }
       ]
     },
{
       "id": "ch26",
       "n": 26,
       "en": "Common ICU cases: step-by-step management",
       "ar": "حالات العناية الشائعة خطوة بخطوة",
       "html": "<p><i>حالات محلولة، وكلها على الإرشادات اللي في الملف ده</i></p>\n<p>كل حالة سيناريو قصير تقابله في مرور العناية، بترتيب الأفعال وأشهر فخ. والجرعات زي الفصول اللي فوق.</p>\n<h4 class=\"sh\">1 · صدمة تعفنية من التهاب رئوي</h4>\n<p><b>الحالة:</b> مريض 68 سنة، التهاب رئوي مجتمعي، ضغط 78/40، ونبض 120، ولاكتات 5.2، و <span class=\"tm\">SpO2</span> 88% على 6 لتر.</p>\n<ul><li><b>1.</b> مجرى الهواء والتنفس والدورة، وأكسجين لـ 92 لـ 96%، و <span class=\"tm\">HFNO</span> لو مجهود التنفس عالي. وخطين وريد، ومزرعتين مع بلغم، ولاكتات.</li><li><b>2.</b> مضاد حيوي خلال ساعة: سيفترياكسون 2 جم مع أزيثرومايسين 500 مجم، وتضيف تغطية <span class=\"tm\">MRSA</span> أو <span class=\"tm\">Pseudomonas</span> بس لو فيه عوامل خطر. ومفيش تغطية لاهوائية روتينية حسب <span class=\"tm\">SSC 2026</span>.</li><li><b>3.</b> بلوري متوازن 30 مل/كجم في أول 3 ساعات، موجه برفع الساقين وزمن امتلاء الشعيرات، وتوقف لما ميبقاش مستجيب أو الرئة تبتل.</li><li><b>4.</b> نورأدرينالين مبكر، والخط الطرفي مقبول، لـ متوسط ضغط 65، و60 لـ 65 لو العمر 65 أو أكتر. ثم فازوبريسين 0.25 لـ 0.5 ميكروجرام/كجم/دقيقة، ثم هيدروكورتيزون 200 مجم/يوم لو لسه بيزيد.</li><li><b>5.</b> في الالتهاب الرئوي الشديد الهيدروكورتيزون موصى به كمان حسب <span class=\"tm\">SCCM 2024</span>. وأعد اللاكتات بعد 2 لـ 4 ساعات، وإيكو لو مفيش تحسن، وضبط المصدر.</li><li><b>6.</b> بعد الاستقرار: قلل التغطية حسب المزارع، وتسريب بيتا-لاكتام ممتد، وسحب سوائل نشط.</li></ul>\n<p><b>الفخ:</b> استناه خط مركزي قبل بدء النورأدرينالين، أو السوائل بلا معايرة بعد أول 30 مل/كجم.</p>\n<h4 class=\"sh\">2 · هبوط ضغط ونقص أكسجة بعد التنبيب</h4>\n<p><b>الحالة:</b> مريض اتنبب للالتهاب الرئوي: <span class=\"tm\">SpO2</span> 80%، وضغط 70/40، وضغط قمة عالي.</p>\n<ul><li><b>1.</b> افصل المريض وأكسيجنه باليد 100%، وافحص موجة <span class=\"tm\">ETCO2</span>، الأنبوب في القصبة الهوائية؟</li><li><b>2.</b> فكر في <span class=\"tm\">DOPES</span>: انزياح الأنبوب أو دخوله القصبة اليمنى، بالسمع والعمق. انسداد، بتمرير أنبوب شفط. استرواح صدري، بموجات الرئة وانزلاق الجنبة. العدة. تراكم أنفاس، فافصل 10 لـ 30 ثانية لو فيه ضغط نهاية شهيق ذاتي.</li><li><b>3.</b> عالج هبوط الضغط بعد التحريض: بلعة سوائل لو مستجيب، وفينيل إفرين 100 ميكروجرام أو أدرينالين 10 لـ 20 ميكروجرام، وابدأ نورأدرينالين.</li><li><b>4.</b> التهدئة كانت بروبوفول بجرعة كاملة؟ المرة الجاية كيتامين أو إيتوميديت بجرعة أقل مع رافع ضغط جاهز.</li><li><b>5.</b> استرواح ضاغط يعني تفريغ بإبرة ثم أنبوب صدر. والقصبة اليمنى يعني اسحب الأنبوب لـ 21 لـ 23 سم.</li></ul>\n<p><b>الفخ:</b> زيادة <span class=\"tm\">FiO2</span> والضغط على المنفسة قبل استبعاد مشاكل الأنبوب والاسترواح.</p>\n<h4 class=\"sh\">3 · <span class=\"tm\">ARDS</span> شديد</h4>\n<p><b>الحالة:</b> اليوم التاني لالتهاب بنكرياس، متنبب: نسبة <span class=\"tm\">P/F</span> 80 على <span class=\"tm\">FiO2</span> 0.9، و <span class=\"tm\">PEEP</span> 10، وضغط نهاية شهيق 32.</p>\n<ul><li><b>1.</b> قلل الحجم المدّي لـ 6 مل/كجم من الوزن المتوقع، و4 لو الضغط لسه أكتر من 30، وضغط الدفع 15 أو أقل، واقبل درجة حموضة 7.20 أو أكتر.</li><li><b>2.</b> زود <span class=\"tm\">PEEP</span> بجدول أعلى، مع مراقبة الضغط والضغط الدموي.</li><li><b>3.</b> الانبطاح 16 ساعة أو أكتر في اليوم دلوقتي، لأن النسبة أقل من 150، مع تهدئة عميقة مع أو بدون حاصرات عضلية لعدم التزامن.</li><li><b>4.</b> سوائل مقيدة بعد ما الصدمة تتحل، وفكر في كورتيزون حسب <span class=\"tm\">ATS 2024</span> بعد استبعاد عدوى غير معالجة.</li><li><b>5.</b> لو النسبة لسه أقل من 80 لمدة أكتر من 6 ساعات، أو درجة الحموضة أقل من 7.25 مع ثاني أكسيد كربون 60 أو أكتر، كلم مركز <span class=\"tm\">ECMO</span> حسب معايير <span class=\"tm\">EOLIA</span>.</li></ul>\n<p><b>الفخ:</b> مناورات توظيف مطولة بضغط عالي، لأن تجربة <span class=\"tm\">ART</span> أظهرت ضرر، وتأخير الانبطاح.</p>\n<h4 class=\"sh\">4 · رجفان أذيني سريع في مريض تعفن</h4>\n<p><b>الحالة:</b> على نورأدرينالين 0.3 ميكروجرام/كجم/دقيقة، ورجفان أذيني جديد 160/دقيقة، ومتوسط ضغط 62.</p>\n<ul><li><b>1.</b> لو غير مستقر: صدمة متزامنة 200 جول أو أكتر تحت تهدئة، وكثيرا بيرجع لو المحفز موجود.</li><li><b>2.</b> صلح المحفزات: بوتاسيوم لـ 4 لـ 5، وماغنيسيوم 1.0 ملليمول/لتر أو أكتر، يعني سلفات ماغنيسيوم 2 جم، وقلل الأدرينالين والدوبامين، وعالج التعفن، وراجع الحجم ومكان طرف القسطرة.</li><li><b>3.</b> دواء للمعدل أو النظم: أميودارون 300 مجم على 30 لـ 60 دقيقة ثم 900 مجم في 24 ساعة، وهو أرحم على الضغط من الديلتيازيم. ولانديولول أو إسمولول لو الضغط يسمح.</li><li><b>4.</b> مضاد التجلط: قرر حسب <span class=\"tm\">CHA2DS2-VA</span> وخطر النزيف لو الرجفان استمر أكتر من 48 ساعة أو رجع.</li></ul>\n<p><b>الفخ:</b> ديلتيازيم أو جرعات كبيرة من حاصرات بيتا في مريض على نورأدرينالين بجرعة عالية.</p>\n<h4 class=\"sh\">5 · نزيف دوالي في تليف كبدي</h4>\n<p><b>الحالة:</b> تليف كبدي <span class=\"tm\">Child C</span>، قيء دموي، وضغط 85/50، وهيموجلوبين 6.5، ومشوش.</p>\n<ul><li><b>1.</b> احمي مجرى الهواء، وتنبّب لو نزيف ضخم أو اعتلال دماغي، وخطين كبيرين.</li><li><b>2.</b> انقل دم لـ هيموجلوبين 7 لـ 8 بس، وامتنع عن <span class=\"tm\">FFP</span> لتصحيح <span class=\"tm\">INR</span>، وافحص الفيبرينوجين والصفائح لو النزيف مستمر.</li><li><b>3.</b> تيرليبريسين 2 مجم كل 4 ساعات، أو أوكتريوتيد 50 ميكروجرام ثم 50 ميكروجرام/ساعة، مع سيفترياكسون 1 جم/يوم فورا.</li><li><b>4.</b> إريثروميسين 250 مجم وريد، ثم منظار خلال 12 ساعة، ورباط الدوالي.</li><li><b>5.</b> لو <span class=\"tm\">Child C</span> من 10 لـ 13: <span class=\"tm\">TIPS</span> استباقي خلال 72 ساعة. ولاكتولوز لاعتلال الدماغ، وراقب <span class=\"tm\">SBP</span> و <span class=\"tm\">HRS</span> بالألبومين.</li></ul>\n<p><b>الفخ:</b> النقل الزائد، لأنه بيرفع ضغط الباب والنزيف يرجع.</p>\n<h4 class=\"sh\">6 · <span class=\"tm\">DKA</span> مع بوتاسيوم منخفض</h4>\n<p><b>الحالة:</b> مريض 24 سنة، جلوكوز 520 مجم/دل، ودرجة حموضة 7.05، وبيكربونات 6، وكيتونات 6.2، وبوتاسيوم 3.2.</p>\n<ul><li><b>1.</b> سوائل: ملح 0.9% أو متوازن لتر في أول ساعة، ثم 500 مل/ساعة حسب الحجم.</li><li><b>2.</b> وقف الإنسولين، واعطي بوتاسيوم، مثلا 20 لـ 40 ملليمول/ساعة عبر قسطرة مركزية مع مراقبة، لحد ما يوصل 3.5.</li><li><b>3.</b> ثم إنسولين بمعدل ثابت 0.1 وحدة/كجم/ساعة، وأضف دكستروز 10% لما الجلوكوز ينزل أقل من 250، وحافظ على بوتاسيوم 4 لـ 5.</li><li><b>4.</b> مفيش بيكربونات، لأن درجة الحموضة 7.0 أو أكتر. ودوّر على المحفز: عدوى، أو إنسولين فايت، أو مثبط <span class=\"tm\">SGLT2</span>، أو احتشاء قلبي.</li><li><b>5.</b> الانتهاء: كيتونات أقل من 0.6 ودرجة حموضة 7.3 أو أكتر، مع إنسولين قاعدي تحت الجلد قبل وقف التسريب بساعة لـ ساعتين.</li></ul>\n<p><b>الفخ:</b> بدء الإنسولين والبوتاسيوم أقل من 3.5، وده اضطراب نظم أو توقف.</p>\n<h4 class=\"sh\">7 · تسمم فوسفات عضوي</h4>\n<p><b>الحالة:</b> فلاح، حدقات نقطية، وصدر مليان إفرازات، ونبض 48، و <span class=\"tm\">SpO2</span> 85%، وارتعاش عضلي.</p>\n<ul><li><b>1.</b> حماية الفريق، واخلع الهدوم، واغسل الجلد. وأكسجين وشفط، وتنبّب لو لزم بروكورونيوم مش سكساميثونيوم.</li><li><b>2.</b> أتروبين 2 مجم وريد، وضاعف كل 5 دقائق لحد ما الصدر ينضف، والنبض أكتر من 80، والضغط الانقباضي أكتر من 80، والإبط ناشف.</li><li><b>3.</b> ثم تسريب 10 لـ 20% من جرعة التحميل في الساعة، وراقب سمية الأتروبين: هيجان وارتفاع حرارة وشلل معوي.</li><li><b>4.</b> براليدوكسيم مبكرا لو متاح، وبنزوديازيبين للتشنجات.</li><li><b>5.</b> راقب المتلازمة الوسطية من 24 لـ 96 ساعة: ضعف ثني الرقبة والأعصاب القحفية، يعني تهوية.</li></ul>\n<p><b>الفخ:</b> معايرة الأتروبين على حجم الحدقة أو النبض لوحده بدل صدر ناشف.</p>\n<h4 class=\"sh\">8 · فرط بوتاسيوم مع تغيرات تخطيط</h4>\n<p><b>الحالة:</b> فشل كلوي حاد، وبوتاسيوم 7.2، و <span class=\"tm\">QRS</span> عريض، ونبض 50.</p>\n<ul><li><b>1.</b> جلوكونات كالسيوم 10% تلاتين مل وريد على 10 دقائق، وتتكرر لو التخطيط ما اتغيرش، مع مراقبة مستمرة.</li><li><b>2.</b> إنسولين 10 وحدات مع 25 جم جلوكوز وريد، ومتابعة الجلوكوز 6 ساعات، وسالبوتامول 10 لـ 20 مجم رشاشي.</li><li><b>3.</b> شيل البوتاسيوم: بلايندر سيكلوسيليكات صوديوم 10 جم تلات مرات يوميا، ومدر عروي لو بيتبول، ووقف مثبطات الإنزيم المحول والسبيرونولاكتون والتريميثوبريم.</li><li><b>4.</b> استبدال كلوي عاجل لو مقاوم أو فشل كلوي قليل البول أو مرض كلوي نهائي، وأعد فحص البوتاسيوم عند 1 و2 و4 و6 و24 ساعة.</li><li><b>5.</b> بيكربونات بس لو فيه حماض استقلابي، وتنظيم نبض عبر الجلد لو بطء مش مستجيب.</li></ul>\n<p><b>الفخ:</b> استناه عينة تانية والتخطيط بيقول سمية.</p>\n<h4 class=\"sh\">9 · حالة صرعية</h4>\n<p><b>الحالة:</b> بيتشنج 15 دقيقة، وخد لورازيبام 4 مجم، ولسه بيتشنج.</p>\n<ul><li><b>1.</b> افحص الجلوكوز، وثيامين أولا لو ناقص تغذية، ومجرى هواء وأكسجين.</li><li><b>2.</b> كرر البنزوديازيبين مرة، لورازيبام 4 مجم، لو لسه ما اتكررش.</li><li><b>3.</b> الخط التاني دلوقتي: ليفيتيراسيتام 60 مجم/كجم بحد أقصى 4.5 جم، أو فوسفينيتوين 20 مكافئ/كجم، أو فالبروات 40 مجم/كجم.</li><li><b>4.</b> لو لسه بيتشنج عند 40 دقيقة: تنبيب، وتسريب ميدازولام أو بروبوفول مع <span class=\"tm\">EEG</span> مستمر، وفكر في كيتامين.</li><li><b>5.</b> دوّر على السبب: صوديوم وكالسيوم وماغنيسيوم، وسموم، وعدوى جهاز عصبي يعني بزل قطني وأسيكلوفير، و <span class=\"tm\">CT</span> أو رنين، وإرجاج.</li></ul>\n<p><b>الفخ:</b> جرعة بنزوديازيبين ناقصة، وتفويت الحالة الصرعية غير التشنجية بعد ما الرجفة توقف.</p>\n<h4 class=\"sh\">10 · إصابة مخ رضية شديدة مع حدقة متسعة</h4>\n<p><b>الحالة:</b> <span class=\"tm\">GCS</span> 6 بعد حادث، والحدقة اليمنى ثابتة ومتسعة، وضغط 170/95، ونبض 52.</p>\n<ul><li><b>1.</b> تنبّب، وتجنب هبوط الضغط ونقص الأكسجين. وثاني أكسيد كربون 35 لـ 40، و30 لـ 35 لفترة قصيرة كجسر للجراحة بس.</li><li><b>2.</b> رأس مرفوع 30 درجة، ورقبة مستقيمة. وملح مركز أو مانيتول 1 جم/كجم فورا.</li><li><b>3.</b> <span class=\"tm\">CT</span> عاجل وجراحة أعصاب لتفريغ الورم الدموي. و <span class=\"tm\">TXA</span> خلال 3 ساعات لو الإصابة خفيفة لـ متوسطة.</li><li><b>4.</b> الأهداف: ضغط انقباضي أكتر من 100 لـ 110، وضغط تروية 60 لـ 70، وضغط مخ أقل من 22، وصوديوم 145 لـ 155 لو فيه علاج أسموزي، وسكر وحرارة طبيعيين.</li><li><b>5.</b> مفيش كورتيزون حسب <span class=\"tm\">CRASH</span>، ووقاية من التشنجات 7 أيام.</li></ul>\n<p><b>الفخ:</b> فرط التهوية المطول، وهبوط الضغط، لأن نوبة واحدة بتضاعف الوفاة.</p>\n<h4 class=\"sh\">11 · انسداد رئوي ضخم</h4>\n<p><b>الحالة:</b> اليوم الخامس بعد جراحة، انهيار، وضغط 75/40، وبطين أيمن متسع بالإيكو، و <span class=\"tm\">SpO2</span> 86%.</p>\n<ul><li><b>1.</b> انسداد عالي الخطورة: هيبارين غير مجزأ 80 وحدة/كجم بلعة مع ألتيبلاز 100 مجم على ساعتين، أو 0.6 مجم/كجم على 15 دقيقة. ولو الجراحة الحديثة مانع، فعلاج بالقسطرة أو استخراج جراحي.</li><li><b>2.</b> نورأدرينالين مع أو بدون دوبوتامين، وسوائل 500 مل أو أقل.</li><li><b>3.</b> تجنب التنبيب لو ممكن، لأن التحريض ممكن يعمل توقف. ولو لازم: كيتامين مع رافع ضغط شغال و <span class=\"tm\">PEEP</span> منخفض.</li><li><b>4.</b> لو توقف: إذابة أثناء الإنعاش القلبي، وكمّل 60 لـ 90 دقيقة، و <span class=\"tm\">VA-ECMO</span> لو متاح.</li></ul>\n<p><b>الفخ:</b> بلعات سوائل كبيرة لبطين أيمن فاشل.</p>\n<h4 class=\"sh\">12 · تأق لمضاد حيوي في العناية</h4>\n<p><b>الحالة:</b> بدأ سيفازولين، وضغط 60/30، وأزيز، واحمرار.</p>\n<ul><li><b>1.</b> وقف الدواء، وأدرينالين 0.5 مجم عضل، أو 20 لـ 50 ميكروجرام وريد بلعات بإيد خبيرة مع مراقبة، وسوائل لتر.</li><li><b>2.</b> مقاوم بعد جرعتين: تسريب أدرينالين، ورافع ضغط تاني، وجلوكاجون لو على حاصر بيتا.</li><li><b>3.</b> تشنج شعبي: سالبوتامول. ووذمة مجرى هواء: تنبيب مبكر بإيد خبيرة.</li><li><b>4.</b> تربتاز عند ساعة لـ ساعتين، ووثّق الحساسية، وراقب التفاعل ثنائي الطور.</li></ul>\n<p><b>الفخ:</b> إعطاء مضاد هيستامين أو كورتيزون بدل الأدرينالين.</p>\n<h4 class=\"sh\">13 · إرجاج بعد الولادة</h4>\n<p><b>الحالة:</b> اليوم الأول بعد الولادة: تشنج معمم، وضغط 180/115، وصفائح 85.</p>\n<ul><li><b>1.</b> وضعية جانبية يسرى، ومجرى هواء وأكسجين. وسلفات ماغنيسيوم 4 جم على 5 لـ 15 دقيقة، ثم 1 جم/ساعة لمدة 24 ساعة.</li><li><b>2.</b> الضغط: لابيتالول 20 مجم وريد ثم 40 ثم 80، أو هيدرالازين أو نيفيديبين، لـ أقل من 160/110 والهدف حوالي 140/90.</li><li><b>3.</b> افحص المنعكسات ومعدل التنفس والبول، وجلوكونات الكالسيوم لو تسمم، وقلل الجرعة في الفشل الكلوي.</li><li><b>4.</b> افحص <span class=\"tm\">HELLP</span> و <span class=\"tm\">DIC</span> والوذمة الرئوية، و <span class=\"tm\">CT</span> لو علامات بؤرية أو صورة غير نمطية، جلطة أو <span class=\"tm\">PRES</span>.</li></ul>\n<p><b>الفخ:</b> استخدام بنزوديازيبين أو فينيتوين بدل الماغنيسيوم.</p>\n<h4 class=\"sh\">14 · فشل اختبار التنفس بسبب الهيجان</h4>\n<p><b>الحالة:</b> اليوم السادس على المنفسة، انسداد رئوي مزمن: فشل <span class=\"tm\">SBT</span> مع هيجان، وتنفس 38، و <span class=\"tm\">CAM-ICU</span> إيجابي.</p>\n<ul><li><b>1.</b> استبعد الأسباب الرجعية: ألم، ونقص أكسجين، واحتباس بول، وانسحاب، وتعفن، ونقص فوسفات أو بوتاسيوم، وحمل سوائل بالإيكو و <span class=\"tm\">BNP</span>، وضغط نهاية شهيق ذاتي.</li><li><b>2.</b> التسكين أولا، وحوّل من بنزوديازيبين لـ ديكسميديتوميدين حسب <span class=\"tm\">PADIS 2025</span>، وتدابير غير دوائية للهذيان، ونوم، وتعبئة.</li><li><b>3.</b> حسّن: مدر لو حمل سوائل، وموسعات شعبية، وتغذية وفوسفات.</li><li><b>4.</b> كرر <span class=\"tm\">SAT/SBT</span> المتزاوج يوميا، وافصل على تنفس غير باضع في الانسداد الرئوي المزمن عالي الخطورة.</li><li><b>5.</b> الفصل المطول، أكتر من 3 اختبارات فاشلة أو أكتر من 7 أيام، يعني فكر في فتحة رغامية.</li></ul>\n<p><b>الفخ:</b> تعميق التهدئة عشان المريض يهدى، وده بيطول التهوية والهذيان.</p>\n<h4 class=\"sh\">15 · نزيف هضمي علوي على مضاد تجلط</h4>\n<p><b>الحالة:</b> مريض 78 سنة على أبيكسابان، تبرز أسود، وضغط 90/55، وهيموجلوبين 7.2، و <span class=\"tm\">Glasgow-Blatchford</span> 14.</p>\n<ul><li><b>1.</b> إنعاش، وانقل لـ هيموجلوبين 8 لـ 10 لو فيه مرض قلبي وعائي، والهدف 7 لـ 9 لو مفيش.</li><li><b>2.</b> وقف الأبيكسابان. ولو نزيف مهدد للحياة: أنديكسانيت ألفا أو <span class=\"tm\">4F-PCC</span> 50 وحدة/كجم.</li><li><b>3.</b> مثبط مضخة البروتون وريد قبل المنظار، وإريثروميسين 250 مجم، ومنظار خلال 24 ساعة، وأبكر لو غير مستقر.</li><li><b>4.</b> علامات خطر عالية: علاج بالمنظار مع جرعة عالية من مثبط المضخة 72 ساعة. والنزيف المتكرر: منظار تاني ثم انسداد بالقسطرة.</li><li><b>5.</b> أعد مضاد التجلط حوالي اليوم السابع لو الدواعي قوية.</li></ul>\n<p><b>الفخ:</b> الـ <span class=\"tm\">TXA</span>، مفيش فايدة ونزيف أكتر وتجلط أكتر في النزيف الهضمي حسب <span class=\"tm\">HALT-IT</span>.</p>\n<h4 class=\"sh\">16 · وذمة رئوية حادة</h4>\n<p><b>الحالة:</b> ضغط انقباضي 190، وتنفس 34، و <span class=\"tm\">SpO2</span> 82%، وبلغم رغوي، وخراخر لحد القمم.</p>\n<ul><li><b>1.</b> اقعد المريض، وأكسجين، وضغط موجب مستمر أو تنفس غير باضع فورا، و <span class=\"tm\">PEEP</span> 8 لـ 10.</li><li><b>2.</b> نترات بجرعة عالية: تسريب نيتروغليسرين لحد 100 لـ 200 ميكروجرام/دقيقة، وبلعات في الوذمة الرئوية الحادة المصحوبة بارتفاع ضغط.</li><li><b>3.</b> فوروسيميد وريد 40 لـ 80 مجم، أو 1 لـ 2.5 ضعف جرعته المنزلية، وراقب البول والصوديوم.</li><li><b>4.</b> تخطيط وتروبونين للمتلازمة التاجية، وقسطرة عاجلة لو احتشاء، وإيكو للصمام ووظيفة البطين. وتتجنب المورفين الروتيني.</li><li><b>5.</b> الصورة المصحوبة بهبوط ضغط: مسار الصدمة القلبية، نورأدرينالين ودوبوتامين.</li></ul>\n<p><b>الفخ:</b> مدر لوحده وتفويت تقليل المقاومة بعد الحمل في الوذمة المصحوبة بارتفاع الضغط.</p>\n<h4 class=\"sh\">17 · نقص صوديوم شديد مع تشنج</h4>\n<p><b>الحالة:</b> صوديوم 112 ملليمول/لتر، وتشنج، على ثيازيد، وامرأة 60 كجم.</p>\n<ul><li><b>1.</b> ملح 3% مية وخمسين مل على 20 دقيقة، ويتكرر لحد 2 لـ 3 مرات لحد ما الصوديوم يزيد 5 ملليمول/لتر أو التشنج يوقف.</li><li><b>2.</b> وقف الثيازيد، وافحص أسمولية الدم والبول، وصوديوم البول، والجلوكوز، والغدة الدرقية، والكورتيزول.</li><li><b>3.</b> حدد الزيادة بـ 8 ملليمول/لتر في 24 ساعة هنا، لأن الخطر عالي بالثيازيد ونقص البوتاسيوم وسوء التغذية، وافحص الصوديوم كل 2 لـ 4 ساعات.</li><li><b>4.</b> لو زاد بسرعة، مثلا إدرار مائي غزير: دكستروز 5% عشرة مل/كجم مع أو بدون ديسموبريسين 2 ميكروجرام.</li><li><b>5.</b> عوض البوتاسيوم، لأنه بيرفع الصوديوم كمان.</li></ul>\n<p><b>الفخ:</b> تصليح الرقم بسرعة بعد ما الأعراض تهدى، وده إزالة ميلين النخاع بعد أيام.</p>\n<h4 class=\"sh\">18 · بلع فوسفيد الألومنيوم</h4>\n<p><b>الحالة:</b> شاب بلع قرص قمح من ساعة: ضغط 70/40، ودرجة حموضة 7.12، وتغيرات <span class=\"tm\">ST</span>.</p>\n<ul><li><b>1.</b> عناية مبكرة، ومجرى هواء لو لزم، وحماية الفريق من غاز الفوسفين.</li><li><b>2.</b> مفيش ترياق: نورأدرينالين مع أو بدون أدرينالين ودوبوتامين موجهين بالإيكو، بسبب التهاب عضلة القلب السام، وتصحيح الحماض والبوتاسيوم والماغنيسيوم.</li><li><b>3.</b> تتجنب الغسيل بالماء، والفحم النشط ممكن مبكرا لو مجرى الهواء آمن.</li><li><b>4.</b> عالج اضطراب النظم، و <span class=\"tm\">VA-ECMO</span> للصدمة القلبية المقاومة حيث متاح.</li><li><b>5.</b> راقب <span class=\"tm\">ARDS</span> والفشل الكلوي وإصابة الكبد ونقص السكر، وكرر الإيكو.</li></ul>\n<p><b>الفخ:</b> أحجام سوائل كبيرة لقلب مسموم وضعيف الانقباض.</p>\n<h4 class=\"sh\">19 · جرعة باراسيتامول زائدة متأخرة</h4>\n<p><b>الحالة:</b> بعد 20 ساعة من بلع 20 جم: إنزيمات الكبد 3200، و <span class=\"tm\">INR</span> 3.1، ودرجة حموضة 7.28 بعد السوائل، ونعسان.</p>\n<ul><li><b>1.</b> ابدأ <span class=\"tm\">NAC</span> فورا بغض النظر عن المستوى، نظام 21 ساعة أو <span class=\"tm\">SNAP</span>، وكمّل بعد 21 ساعة لحد ما <span class=\"tm\">INR</span> أقل من 2 وإنزيمات الكبد بتنزل.</li><li><b>2.</b> جلوكوز كل 1 لـ 2 ساعة لنقص السكر، وتتجنب <span class=\"tm\">FFP</span> إلا لو نزيف، لأن <span class=\"tm\">INR</span> بيتبع الإنذار.</li><li><b>3.</b> راجع معايير <span class=\"tm\">King</span>: درجة حموضة أقل من 7.30 بعد السوائل يعني حوّل لمركز زرع كبد فورا.</li><li><b>4.</b> اعتلال دماغي درجة 3 لـ 4 أو أمونيا أكتر من 150: تنبّب، وصوديوم 145 لـ 155، و <span class=\"tm\">CRRT</span> للأمونيا، ورأس 30 درجة.</li><li><b>5.</b> عالج العدوى مبكرا، وتتجنب المهدئات اللي بتشوش تقييم الأعصاب.</li></ul>\n<p><b>الفخ:</b> استناه مستوى والمريض جاي متأخر أو الجرعة متقطعة.</p>\n<h4 class=\"sh\">20 · <span class=\"tm\">GBS</span> مع سعة حيوية نازلة</h4>\n<p><b>الحالة:</b> اليوم الرابع لضعف صاعد، والسعة الحيوية 18 مل/كجم بعد ما كانت 30، وكحة ضعيفة، وتقلبات نبض.</p>\n<ul><li><b>1.</b> تنبّب اختياري بقاعدة 20/30/40، قبل نقص الأكسجين أو فرط ثاني أكسيد الكربون، وتتجنب سكساميثونيوم.</li><li><b>2.</b> جلوبيولين مناعي 0.4 جم/كجم/يوم لمدة 5 أيام، أو تبديل بلازما، ومفيش كورتيزون.</li><li><b>3.</b> راقب عدم الاستقرار الذاتي: أدوية قصيرة المفعول لتقلبات الضغط، وأتروبين وتنظيم نبض جاهزين للبطء أثناء الشفط.</li><li><b>4.</b> هيبارين منخفض الوزن، وتسكين بجابابنتين، ورعاية أمعاء، وفتحة رغامية مبكرة لو التهوية هتطول.</li><li><b>5.</b> تأهيل ووسائل تواصل، وأغلب المرضى بيتعافوا على أسابيع لـ شهور.</li></ul>\n<p><b>الفخ:</b> الاعتماد على <span class=\"tm\">SpO2</span> في قرار التنبيب في الفشل العصبي العضلي.</p>\n<h4 class=\"sh\">21 · صدمة قلبية بعد احتشاء أمامي</h4>\n<p><b>الحالة:</b> احتشاء أمامي من 3 ساعات، وضغط 80/50، ولاكتات 6، وأطراف باردة، ووذمة رئوية.</p>\n<ul><li><b>1.</b> أسبرين ومثبط <span class=\"tm\">P2Y12</span> وهيبارين، واتصل بمعمل القسطرة: قسطرة أولية للشريان المسبب بس.</li><li><b>2.</b> نورأدرينالين لـ متوسط ضغط 65 أو أكتر، وأضف دوبوتامين لضعف النتاج، وتتجنب السوائل لو فيه احتقان.</li><li><b>3.</b> إيكو للمضاعفات الميكانيكية: انثقاب الحاجز البطيني، أو انفصال العضلة الحلمية، أو انفجار الجدار الحر.</li><li><b>4.</b> صعّد مبكرا: مضخة محورية <span class=\"tm\">Impella</span> أو <span class=\"tm\">VA-ECMO</span> في حالات مختارة حسب تصنيف <span class=\"tm\">SCAI</span> C لـ E. ومفيش <span class=\"tm\">IABP</span> روتيني.</li><li><b>5.</b> هوية لو لزم، غير باضع أو تنبيب، وصحح الحماض والبوتاسيوم والماغنيسيوم.</li></ul>\n<p><b>الفخ:</b> تأخير إعادة التروية عشان تستقر الأول.</p>\n<h4 class=\"sh\">22 · حرق كبير مع إصابة استنشاق</h4>\n<p><b>الحالة:</b> مريض 35 سنة من حريق منزل، 40% من المساحة، وبحة صوت، وسخام في الفم، و <span class=\"tm\">COHb</span> 22%، ولاكتات 9.</p>\n<ul><li><b>1.</b> تنبّب مبكر بأنبوب غير مقطوع 7.5 أو أكبر قبل وذمة المجرى، وأكسجين 100%.</li><li><b>2.</b> لاكتات أكتر من 8 في الدخان يعني اشتباه سيانيد: هيدروكسوكوبالامين 5 جم وريد.</li><li><b>3.</b> سوائل من وقت الحرق: <span class=\"tm\">ABA</span> 2 مل/كجم لكل نسبة، وباركلاند لحد 4، رينجر لاكتات، نصها في أول 8 ساعات، وعاير على بول 0.5 مل/كجم/ساعة.</li><li><b>4.</b> شق النخر للحرق الدائري في الصدر أو الطرف، وتتجنب سكساميثونوم من 24 لـ 48 ساعة.</li><li><b>5.</b> تغذية معوية مبكرة عالية البروتين، وتيتانوس، وتحكم صارم في العدوى، وغرفة دافية.</li></ul>\n<p><b>الفخ:</b> زحف سوائل من معادلات ثابتة بدون مراجعة البول كل ساعة.</p>\n<h4 class=\"sh\">23 · تعفن نقص عدلات</h4>\n<p><b>الحالة:</b> اليوم العاشر بعد كيميائي، وعدلات 200، وحرارة 39، وضغط 85/50.</p>\n<ul><li><b>1.</b> مزارع من الطرف ومن كل لمعة، ثم سيفيبيم أو ميروبينيم خلال ساعة.</li><li><b>2.</b> لو صدمة: أضف أمينوجليكوزيد أو سالب جرام تاني، مع أو بدون فانكومايسين لو خطر خط أو جلد أو <span class=\"tm\">MRSA</span>.</li><li><b>3.</b> إنعاش التعفن كالمعتاد: سوائل ونورأدرينالين لـ متوسط 65.</li><li><b>4.</b> دوّر على المصدر: الخط، ومنطقة حول الشرج بدون فحص شرجي، والرئة بالـ <span class=\"tm\">CT</span>، والفم. وشيل الخط المصاب.</li><li><b>5.</b> حرارة مستمرة 4 لـ 7 أيام: <span class=\"tm\">CT</span> صدر و <span class=\"tm\">galactomannan</span>، وابدأ مضاد فطري.</li></ul>\n<p><b>الفخ:</b> استناه نتيجة العدلات قبل المضاد الحيوي.</p>\n<h4 class=\"sh\">24 · عاصفة درقية</h4>\n<p><b>الحالة:</b> داء جرافس، وحرارة 40، ورجفان أذيني 170، وهيجان، وفشل قلب بعد جراحة.</p>\n<ul><li><b>1.</b> دعم: تبريد، وسوائل، وأكسجين، وعالج المحفز، وباراسيتامول مش أسبرين.</li><li><b>2.</b> حاصر بيتا: بروبرانولول 60 لـ 80 مجم كل 4 ساعات، أو إسمولول لو فشل قلب أو غير مستقر.</li><li><b>3.</b> <span class=\"tm\">PTU</span> تحميل 500 لـ 1000 مجم ثم 250 مجم كل 4 ساعات، أو ميثيمازول 20 مجم كل 4 لـ 6 ساعات.</li><li><b>4.</b> اليود بعد ساعة من مضاد الدرقية، وهيدروكورتيزون 100 مجم كل 8 ساعات.</li><li><b>5.</b> معدل النظم ومضاد تجلط للرجفان، وتبديل بلازما أو استئصال درقية لو مقاوم.</li></ul>\n<p><b>الفخ:</b> إعطاء اليود قبل مضاد الدرقية، لأنه بيغذي تصنيع الهرمون.</p>\n<h4 class=\"sh\">25 · التهاب رئوي بالمنفسة بميكروب مقاوم</h4>\n<p><b>الحالة:</b> اليوم التاسع على المنفسة، وتعتيم جديد، وإفرازات صديدية، و <span class=\"tm\">CRAB</span> في مزرعة البلغم، و <span class=\"tm\">FiO2</span> بيزيد.</p>\n<ul><li><b>1.</b> أكد العدوى مش التعمر: تعتيم جديد، وحرارة، وإفرازات، وأكسجة، واتجاه البروكالسيتونين.</li><li><b>2.</b> سالبكتام-ديرلوبكتام مع ميروبينيم أو إيميبينيم حسب <span class=\"tm\">IDSA 2024</span> لو متاح. وإلا أمبيسيلين-سالبكتام بجرعة عالية، سالبكتام 9 جم/يوم، مع عامل تاني: بوليميكسين ب أو مينوسيكلين أو تيجيسيكلين أو سيفيديروكول.</li><li><b>3.</b> جرعات تحميل، كوليستين 9 مليون وحدة لو استخدم، وتسريب ممتد، وعاير الصيانة للكلى و <span class=\"tm\">CRRT</span>.</li><li><b>4.</b> عالج 7 أيام لو بيتحسن، مع احتياطات تلامس وحزمة <span class=\"tm\">VAP</span>.</li></ul>\n<p><b>الفخ:</b> كوليستين لوحده، أو علاج مزرعة إيجابية بدون التهاب رئوي إكلينيكي.</p>\n<h4 class=\"sh\">26 · طوارئ ضغط مع تسلخ أورطي</h4>\n<p><b>الحالة:</b> ألم ظهر ممزق، وضغط 210/120 في الذراع اليمين، و160/90 في الشمال، ونبض 105.</p>\n<ul><li><b>1.</b> خطين كبيرين، وتسكين بأفيوني، وخط شرياني في الذراع الأعلى ضغطا.</li><li><b>2.</b> حاصر بيتا أولا: إسمولول أو لابيتالول لـ نبض أقل من 60، ثم موسع وعائي، نيكارديبين أو نيتروبروسيد، لـ ضغط انقباضي أقل من 120 خلال 20 دقيقة.</li><li><b>3.</b> تصوير مقطعي بالصبغة، أو إيكو عبر المريء لو غير مستقر. النوع A يعني جراحة قلب عاجلة، والنوع B دوائي مع <span class=\"tm\">TEVAR</span> لو معقد.</li><li><b>4.</b> راقب الدكاك، وارتجاع الأورطي، ونقص التروية: طرف، وكلوي، ومساريقي، وجلطة.</li></ul>\n<p><b>الفخ:</b> موسع وعائي قبل حاصر بيتا، لأن تسرع النبض الانعكاسي بيزود إجهاد القص.</p>\n<h4 class=\"sh\">27 · هذيان الارتعاش</h4>\n<p><b>الحالة:</b> اليوم التالت من الدخول، واضطراب استخدام كحول: رعشة وهلاوس، ونبض 130، وحرارة 38.4، وتعرق.</p>\n<ul><li><b>1.</b> استبعد أسباب تانية: نقص سكر، وتعفن، وإصابة رأس، ووِرنيك، واعتلال دماغي كبدي.</li><li><b>2.</b> ثيامين 200 لـ 500 مجم وريد تلات مرات يوميا قبل الجلوكوز، وعوض الماغنيسيوم والفوسفات والبوتاسيوم.</li><li><b>3.</b> ديازيبام 10 لـ 20 مجم وريد كل 5 لـ 10 دقائق حسب الأعراض بدرجة <span class=\"tm\">CIWA-Ar</span> لحد الهدوء، ولورازيبام في فشل الكبد.</li><li><b>4.</b> المقاوم للبنزوديازيبين: فينوباربيتال، مثلا 10 مجم/كجم وريد، مع أو بدون تنبيب وبروبوفول، وديكسميديتوميدين مساعد بس.</li><li><b>5.</b> سوائل وتبريد ووقاية من الجلطات، وخطة منع النكسة بعد العناية.</li></ul>\n<p><b>الفخ:</b> مضادات الذهان لوحدها، لأنها بتقلل عتبة التشنج ومش بتعالج الانسحاب.</p>",
       "questions": [
         {
           "q": "في صدمة تعفنية، إمتى تبدأ النورأدرينالين؟",
           "opts": [
             "A. مبكرا، والخط الطرفي مقبول، لـ متوسط ضغط 65.",
             "B. بعد خط مركزي.",
             "C. بعد 30 مل/كجم سوائل كاملة.",
             "D. بعد المزرعة."
           ],
           "ans": "A",
           "why": "الحالة 1: Noradrenaline early (peripheral line OK) to MAP 65، والفخ هو استناه خط مركزي.",
           "others": [
             "B — ده الفخ.",
             "C — السوائل موجهة ومتوقفة لو مش مستجيب.",
             "D — المضاد الحيوي هو اللي مستني المزرعة."
           ]
         },
         {
           "q": "هبوط أكسجة بعد التنبيب: إيه أول حاجة؟",
           "opts": [
             "A. افصل وأكسيجن باليد 100% وافحص موجة ETCO2، ثم فكر في DOPES.",
             "B. زوّد PEEP.",
             "C. زوّد FiO2 على المنفسة.",
             "D. أعطي مدر."
           ],
           "ans": "A",
           "why": "الحالة 2: Disconnect and hand-bag with 100% O2; check ETCO2 waveform، ثم DOPES، والفخ هو زيادة FiO2/PEEP قبل استبعاد مشاكل الأنبوب والاسترواح.",
           "others": [
             "B — ده الفخ.",
             "C — ده الفخ.",
             "D — مش الأول."
           ]
         },
         {
           "q": "ARDS شديد: إمتى تكلم مركز ECMO؟",
           "opts": [
             "A. P/F أقل من 80 لأكتر من 6 ساعات، أو pH أقل من 7.25 مع PaCO2 60 أو أكتر، رغم الانبطاح والتحسين.",
             "B. أول ما يتنبّب.",
             "C. لو FiO2 أكتر من 0.5.",
             "D. مفيش تحويل."
           ],
           "ans": "A",
           "why": "الحالة 3: Still P/F <80 for >6 h or pH <7.25 with PaCO2 >=60 despite this → call ECMO centre (EOLIA).",
           "others": [
             "B — متأخر جدا.",
             "C — مش المعيار.",
             "D — فيه معايير."
           ]
         },
         {
           "q": "فرط بوتاسيوم مع QRS عريض: أول خطوة؟",
           "opts": [
             "A. جلوكونات كالسيوم 10% تلاتين مل وريد على 10 دقائق، وتتكرر لو التخطيط ما اتغيرش.",
             "B. بلايندر سيكلوسيليكات.",
             "C. إنسولين وجلوكوز.",
             "D. غسيل كلوي فورا."
           ],
           "ans": "A",
           "why": "الحالة 8: Calcium gluconate 10% 30 mL IV over 10 min (repeat if ECG unchanged)، والفخ هو استناه عينة تانية والتخطيط بيقول سمية.",
           "others": [
             "B — لإزالة البوتاسيوم بس.",
             "C — بعد حماية القلب.",
             "D — لو مقاوم أو قليل البول."
           ]
         },
         {
           "q": "عاصفة درقية: ترتيب العلاج؟",
           "opts": [
             "A. حاصر بيتا، ثم PTU، ثم اليود بعد ساعة، مع هيدروكورتيزون وتبريد.",
             "B. اليود أولا.",
             "C. ليفوثيروكسين.",
             "D. أسبرين للتبريد."
           ],
           "ans": "A",
           "why": "الحالة 24: β-blocker، PTU، iodine 1 h after the thionamide، hydrocortisone، والفخ هو إعطاء اليود قبل مضاد الدرقية، وأسبرين ممنوع للتبريد.",
           "others": [
             "B — الفخ.",
             "C — ده للغيبوبة المخاطية.",
             "D — أسبرين ممنوع."
           ]
         }
       ],
       "cards": [
         {
           "q": "DOPES؟",
           "a": "Displaced tube، Obstruction، Pneumothorax، Equipment، Stacked breaths. افصل وأكسيجن باليد 100% وافحص ETCO2 الأول."
         },
         {
           "q": "الصدمة التعفنية: ترتيب رافعات الضغط؟",
           "a": "نورأدرينالين لـ MAP 65، ثم فازوبريسين 0.25-0.5 ميكروجرام/كجم/دقيقة، ثم هيدروكورتيزون 200 مجم/يوم لو لسه بيزيد."
         },
         {
           "q": "ARDS: إعدادات؟",
           "a": "VT 6 مل/كجم (4 لو Pplat >30)، ضغط دفع 15 أو أقل، اقبل pH 7.20، وانبطاح 16 ساعة/يوم لو P/F <150."
         },
         {
           "q": "رجفان أذيني في التعفن؟",
           "a": "صلح البوتاسيوم (4-5) والماغنيسيوم (≥1.0)، قلل الأدرينالين/الدوبامين، وأميودارون 300 مجم ثم 900/24 ساعة أرحم على الضغط من الديلتيازيم."
         },
         {
           "q": "نزيف دوالي: الأخطاء؟",
           "a": "النقل الزائد (يرفع ضغط الباب)، وFFP لتصحيح INR. الهدف Hb 7-8، وتيرليبريسين + سيفترياكسون فورا، ومنظار خلال 12 ساعة."
         },
         {
           "q": "DKA مع K أقل من 3.5؟",
           "a": "وقف الإنسولين واعطي بوتاسيوم لحد 3.5، ثم إنسولين 0.1 وحدة/كجم/ساعة، ودكستروز لما الجلوكوز <250."
         },
         {
           "q": "فرط بوتاسيوم: الترتيب؟",
           "a": "كالسيوم للحماية القلبية، إنسولين+جلوكوز وسالبوتامول للنقل داخل الخلية، ثم إزالة (SZC/مدر/غسيل)."
         },
         {
           "q": "إصابة مخ رضية بحدقة متسعة؟",
           "a": "تنبيب، رأس 30°، مانيتول 1 جم/كجم أو ملح مركز، CT وجراحة عاجلة، تجنب هبوط الضغط، ومفيش كورتيزون."
         },
         {
           "q": "انسداد رئوي ضخم مع توقف؟",
           "a": "إذابة أثناء الإنعاش وكمّل 60-90 دقيقة، وVA-ECMO لو متاح. وتتجنب بلعات سوائل كبيرة."
         },
         {
           "q": "هذيان الارتعاش: الخطوة الأولى دوائيا؟",
           "a": "ثيامين 200-500 مجم وريد تلات مرات يوميا قبل الجلوكوز، ثم ديازيبام 10-20 مجم وريد كل 5-10 دقائق حسب CIWA-Ar."
         }
       ]
     }
    ]
   }
  ]
};
