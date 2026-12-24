
/* ==========================================
   H대학교병원 - 의료진 데이터
   H University Hospital

   ★ 모든 의료진은 창작용 가상 인물입니다.
   ★ departmentId: departments.js의 id와 일치
   ★ id: 의료진 고유값 (중복 금지)
   ★ fields: 전문 진료 분야
   ★ clinics: 전문 클리닉
   ★ schedule: 오전 / 오후 진료 일정
     0 = 월요일, 1 = 화요일, 2 = 수요일
     3 = 목요일, 4 = 금요일
   ★ reservable: 인터넷 예약 가능 여부
   ★ career: 학력 및 경력
   ★ papers: 연구 논문
   ★ news: 관련 병원 소식
   ========================================== */


/* ==========================================
   의료진 데이터 공통 생성 함수
   ========================================== */

function createDoctor(
  id,
  name,
  departmentId,
  fields,
  am,
  pm,
  options = {}
) {
  return {
    id: id,
    name: name,
    departmentId: departmentId,

    // 의료진 프로필 사진
    photo: `../images/doctors/${id}.jpg`,

    // 의료진 직위
    position: "교수",

    // 일반 의료진 목록에서 숨김 여부
    hidden: false,

    // 전문 진료 분야
    fields: fields,

    // 전문 클리닉 및 특이사항
    clinics: [],
    specialNotes: [],

    // 진료 일정
    schedule: {
      am: am,
      pm: pm
    },

    // 인터넷 예약 가능 여부
    reservable: true,

    // 기본 학력
   education: [
     "H대학교 의과대학 의학사",
     "H대학교 의과대학 의학석사"
       ],
   
   // 기본 경력
   career: [
     "H대학교병원 전공의",
     "현 H대학교병원 교수"
   ],
   
   // 소속 학회 및 학회활동
   societies: [],

    // 연구 논문 및 관련 소식
    papers: [],
    news: [],

    // 의료진별 개별 설정
    ...options
  };
}


/* ==========================================
   의료진 전체 목록
   ========================================== */

const doctors = [

  /* ========================================
     1. 내과계
     ======================================== */


  /* ===== 감염내과 ===== */

  createDoctor(
    "infectious-01",
    "김태원",
    "infectious",
    ["감염질환", "불명열", "항생제 내성균 감염"],
    [0, 2],
    [1, 3],
    {
      education: [
        "H대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
         ],
      career: [
        "H대학교병원 내과 전공의",
        "H대학교병원 감염내과 전임의",
        "현 H대학교병원 감염내과 교수"
      ]
    }
  ),

  createDoctor(
    "infectious-02",
    "정유진",
    "infectious",
    ["해외유입 감염병", "말라리아", "여행자 감염질환"],
    [1, 4],
    [0, 2],
    {
      clinics: [
        { name: "여행의학 클리닉" }
      ]
    }
  ),


  /* ===== 내분비내과 ===== */

  createDoctor(
    "endocrinology-01",
    "송성문",
    "endocrinology",
    ["당뇨병", "이상지질혈증", "대사증후군"],
    [0, 2, 4],
    [1],
    {
      photo: "../images/doctors/ssm.jpg",
      clinics: [
        { name: "당뇨병 클리닉" }
         ],
      education: [
         "H대학교 의과대학 의학사",
         "H대학교 의과대학 의학석사",
         "H대학교 의과대학 의학박사"
         ],
      career: [
        "H대학교병원 인턴",
        "H대학교병원 내과 전공의",
        "H대학교병원 내분비내과 전임의",
        "현 H대학교병원 내분비내과 임상조교수"
         ],
       societies: [
         "대한비만학회 정회원",
         "대한당뇨병학회 정회원",
         "대한내분비학회 정회원"
         ],
       papers: [
          "The Effect of Obesity on Arterial Stiffness. Cardiometab Syndr Journal 2025;",
          "Polymorphism in the Haelll single nucleotide polymorphism of the SLC2A1 gene and cardiovascular disease in the early type 2 diabetes mellitu. Diabetes & Vascular Disease Research {2024}",
       ],
    }
  ),

  createDoctor(
    "endocrinology-02",
    "한지혜",
    "endocrinology",
    ["갑상선질환", "갑상선결절", "골다공증"],
    [1, 3],
    [0, 4]
  ),

  createDoctor(
    "endocrinology-03",
    "여동욱",
    "endocrinology",
    ["뇌하수체 질환", "부신 질환", "내분비성 고혈압"],
    [0, 4],
    [2, 3],
    {
    position: "인턴",
    hidden: true,
    education: [
      "H대학교 의과대학 의학사"
      ],
    career: [
      "H대학교병원 내과 인턴"
        ],
    reservable: false
    }
  ),


  /* ===== 소화기내과 ===== */

  createDoctor(
    "gastroenterology-01",
    "최현석",
    "gastroenterology",
    ["위장관 질환", "위암", "치료내시경"],
    [0, 2],
    [3, 4],
    {
      clinics: [
        { name: "위암 클리닉" }
      ]
    }
  ),

  createDoctor(
    "gastroenterology-02",
    "이승호",
    "gastroenterology",
    ["염증성 장질환", "대장질환", "대장내시경"],
    [1, 3],
    [0, 2],
    {
      photo: "",
      education: [
       "H대학교 의과대학 의학사",
       "H대학교 의과대학 의학석사"
          ],
      career: [
       "H대학교병원 인턴",
       "H대학교병원 내과 전공의",
       "현 H대학교병원 소화기내과 임상강사"
        ],
      papers: [
        "Increased bronchiectasis risk and related risk factors in inflammatory bowel disease: a 10-year Korean national cohort study {2022}",
        "Optimal Diagnostic and Treatment Response Threshold of the Eosinophilic Esophagitis Endoscopic Reference Score: A Single-Center Study of 102 Patients With Eosinophilic Esophagitis {2021}"
          ]
    }
  ),

  createDoctor(
    "gastroenterology-03",
    "강준혁",
    "gastroenterology",
    ["췌장질환", "담도질환", "췌담도 내시경"],
    [2, 4],
    [1, 3]
  ),


  /* ===== 신장내과 ===== */

  createDoctor(
    "nephrology-01",
    "오정훈",
    "nephrology",
    ["만성 신부전", "혈액투석", "당뇨병성 신증"],
    [0, 2, 4],
    [1],
    {
      clinics: [
        { name: "만성콩팥병 클리닉" }
      ]
    }
  ),

  createDoctor(
    "nephrology-02",
    "문소연",
    "nephrology",
    ["사구체신염", "혈뇨 및 단백뇨", "복막투석"],
    [1, 3],
    [0, 4]
  ),


  /* ===== 심장내과 ===== */

  createDoctor(
    "cardiology-01",
    "권도현",
    "cardiology",
    ["협심증", "심근경색", "관상동맥 중재시술"],
    [0, 3],
    [1, 4]
  ),

  createDoctor(
    "cardiology-02",
    "임수진",
    "cardiology",
    ["부정맥", "심방세동", "심장 전기생리학"],
    [1, 4],
    [0, 2],
    {
      clinics: [
        { name: "부정맥 클리닉" }
      ]
    }
  ),

  createDoctor(
    "cardiology-03",
    "박준현",
    "cardiology",
    [""],
    [2, 3],
    [1, 4],
     {
      position: "인턴",
      hidden: true,
      education: [
         "H대학교 의과대학 의학사"
         ],
      career: [
         "H대학교병원 내과 인턴"
         ],
      reservable: false
     }
  ),


  /* ===== 알레르기내과 ===== */

  createDoctor(
    "allergy-01",
    "배은영",
    "allergy",
    ["기관지천식", "알레르기 비염", "만성기침"],
    [0, 2],
    [1, 3],
    {
      clinics: [
        { name: "천식 클리닉" }
      ]
    }
  ),

  createDoctor(
    "allergy-02",
    "신유진",
    "allergy",
    ["만성 두드러기", "약물알레르기", "아나필락시스"],
    [1, 4],
    [2, 3]
  ),


  /* ===== 호흡기내과 ===== */

  createDoctor(
    "pulmonology-01",
    "조성환",
    "pulmonology",
    ["만성폐쇄성폐질환", "폐렴", "호흡부전"],
    [0, 2, 4],
    [1]
  ),

  createDoctor(
    "pulmonology-02",
    "유혜원",
    "pulmonology",
    ["간질성 폐질환", "폐결핵", "기관지내시경"],
    [1, 3],
    [0, 4]
  ),


  /* ========================================
     2. 외과계
     ======================================== */

  /* ===== 간담췌외과 ===== */

  createDoctor(
    "hepatobiliary-surgery-01",
    "김영준",
    "hepatobiliary-surgery",
    ["간암", "간 종양", "복강경 간절제술"],
    [0, 3],
    [2]
  ),

  createDoctor(
    "hepatobiliary-surgery-02",
    "김성진",
    "hepatobiliary-surgery",
    ["췌장암", "담도암", "췌담도 수술"],
    [1, 4],
    [3],
    {
     photo: "../images/doctors/ksj.jpg",
     education: [
      "H대학교 의과대학 의학사",
      "H대학교 의과대학 의학석사"
        ],
     career: [
      "H대학교병원 인턴",
      "H대학교병원 외과 전공의",
      "H대학교병원 간담췌외과 전임의",
      "현 H대학교병원 간담췌외과 임상강사"
        ],
     papers: [
      "2021, Oncologic efficacy of the surgical treatment for oligometastasis of the pancreatic cancer after neoadjuvant chemotherapy"
      ]
    }
  ),

  createDoctor(
    "hepatobiliary-surgery-03",
    "정하윤",
    "hepatobiliary-surgery",
    ["담석증", "담낭염", "복강경 담낭절제술"],
    [2, 4],
    [0]
  ),


  /* ===== 대장항문외과 ===== */

  createDoctor(
    "proctology-01",
    "박재윤",
    "proctology",
    ["대장암", "직장암", "로봇 대장수술"],
    [0, 2],
    [4]
  ),

  createDoctor(
    "proctology-02",
    "김건희",
    "proctology",
    ["항문질환", "직장탈출증"],
    [1, 3],
    [2, 4],
     {
        position: "전임의",
        hidden: false,
        education: [
        "H대학교 의과대학 의학사",
        "H대학교 의과대학 석사"
            ],
        career: [
        "현 H대학교병원 대장항문외과 전임의"
           ],
        reservable: false,
     }
  ),


  /* ===== 위장관외과 ===== */

  createDoctor(
    "gastrointestinal-surgery-01",
    "최경훈",
    "gastrointestinal-surgery",
    ["위암", "위 종양", "복강경 위절제술"],
    [0, 3],
    [1]
  ),

  createDoctor(
    "gastrointestinal-surgery-02",
    "송현우",
    "gastrointestinal-surgery",
    ["소장 종양", "탈장", "위식도역류질환 수술"],
    [1, 4],
    [2]
  ),


  /* ===== 유방갑상선외과 ===== */

  createDoctor(
    "breast-surgery-01",
    "김은채",
    "breast-surgery",
    ["유방암", "유방 양성종양", "유방보존술"],
    [0, 2, 4],
    [1],
    {
      clinics: [
        { name: "유방암 클리닉" }
      ]
    }
  ),

  createDoctor(
    "breast-surgery-02",
    "남지훈",
    "breast-surgery",
    ["갑상선암", "갑상선결절", "부갑상선질환"],
    [1, 3],
    [0, 4],
    {
      clinics: [
        { name: "갑상선 클리닉" }
      ]
    }
  ),



  /* ========================================
     3. 진료과
     ======================================== */


  /* ===== 마취통증의학과 ===== */

  createDoctor(
    "anesthesiology-01",
    "배동현",
    "anesthesiology",
    ["수술마취", "심폐마취", "중환자 관리"],
    [],
    [],
    {
      photo: "../images/doctors/bdh.jpg",
       
      education: [
        "S대학교 의과대학 의학사",
        "E대학교 의과대학 의학석사"
           ],
      career: [
        "S대학교병원 인턴",
        "E대학교 서산병원 마취통증의학과 전공의",
        "E대학교 서산병원 마취통증의학과 전임의",
        "현 H대학교병원 마취통증의학과 임상조교수"
         ],
      societies:[
         "대한마취통증의학회 정회원",
         "대한기도관리학회 정회원",
         "대한심폐혈관마취학회 정회원"
          ],
       papers: [
         "Cardiac surgeries without transfusion. Korean Journal of Anesthesiology 2021;",
         "2025, Impact of frailty on in-hospital outcomes in nonagenarian ICU patients: a binational multicenter analysis of 8,220 cases, CRITICAL CARE",
         "Alternatives to the P value: connotations of siginificance, KOREAN JOURNAL OF ANESTHESIOLOGY"
          ],
       news: [],
       
      reservable: false
    }
  ),

  createDoctor(
    "anesthesiology-02",
    "박진형",
    "anesthesiology",
    ["통증의학", "부위마취"],
    [0, 2],
    [1, 4],
    {
      education: [
        "G대학교 의과대학 의학사",
        "G대학교 의과대학 의학석사"
           ],
      career: [
        "G대학교 상동병원 인턴",
        "G대학교 사직병원 마취통증의학과 전공의",
        "G대학교 사직병원 마취통증의학과 전임의",
        "현 H대학교병원 마취통증의학과 진료교수"
         ],
      societies:[
         "대한마취통증의학회 정회원",
         "대한부위마취학회 정회원"
         ]
    }
  ),

  createDoctor(
    "anesthesiology-03",
    "허준석",
    "anesthesiology",
    ["암성 통증", "복합부위통증증후군", "만성통증"],
    [1, 3],
    [2, 4],
        {
      clinics: [
        { name: "통증 클리닉" }
      ]
    }
  ),


  /* ===== 병리과 ===== */

  createDoctor(
    "pathology-01",
    "이선영",
    "pathology",
    ["뇌신경병리", "소화기병리", "분자병리"],
    [],
    [],
    {
      reservable: false
    }
  ),

  createDoctor(
    "pathology-02",
    "정재원",
    "pathology",
    ["외과병리", "내분비병리", "소화기병리"],
    [],
    [],
    {
      reservable: false
    }
  ),

  /* ===== 정형외과 ===== */

  createDoctor(
    "orthopedics-01",
    "한승우",
    "orthopedics",
    ["척추질환", "척추관협착증", "척추외상"],
    [0, 2],
    [3],
    {
      clinics: [
        { name: "척추 클리닉" }
      ]
    }
  ),

  createDoctor(
    "orthopedics-02",
    "서준영",
    "orthopedics",
    ["슬관절질환", "고관절질환", "인공관절수술"],
    [1, 3],
    [0, 4]
  ),

  createDoctor(
    "orthopedics-03",
    "추재현",
    "orthopedics",
    ["견관절질환", "스포츠 손상", "관절경 수술"],
    [2, 4],
    [1, 3],
    {
      photo: "../images/doctors/cjh.jpg",
      clinics: [
        { name: "스포츠의학 클리닉" }
      ],
       education: [
        "H대학교 의과대학 의학사",
        "D대학교 의과대학 의학석사"
            ],
       career:[
        "H대학교병원 인턴",
        "D대학교병원 정형외과 전공의",
        "G대학교 사직병원 정형외과 전임의",
        "현 H대학교병원 정형외과 임상조교수"    
            ],
       societies: [
         "대한정형외과학회 정회원",
         "대한슬관절학회 정회원"
           ],
       papers: [
         "2025, Longitudinal correlation between X‐ray and MRI ﬁndings in medial compartment knee osteoarthritis: Insights into early cartilage loss and structural changes, KNEE SURGERY SPORTS TRAUMATOLOGY ARTHROSCOPY",
         "Risk factors of recurrent periprosthetic joint infection of the knee after two-stage reimplantation, KNEE SURGERY AND RELATED RESEARCH",
         "Long-term Outcomes of Anterior Cruciate Ligament Reconstruction Using Quadriceps Tendon–Patellar Bone Autograft. 9 (6), 23259671211017474, Orthopaedic Journal of Sports Medicine,"
          ],
    }
  ),



  /* ===== 산부인과 ===== */

  createDoctor(
    "obgyn-01",
    "박병호",
    "obgyn",
    ["고위험 임신", "태아기형", "난임"],
    [0, 2, 4],
    [1],
    {
      photo: "../images/doctors/pbh.jpg",
      clinics: [
        { name: "태아정밀진단클리닉" }
      ],
      education: [
        "L대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
        ],
      career: [
        "L대학교병원 인턴",
        "H대학교병원 산부인과 전공의",
        "H대학교병원 산부인과 임상강사",
        "M Health Fairview Medical Center(Minnesota, USA) 난임 분과 단기연수",
        "K대학교 수원병원 산부인과 진료교수",
        "S대학교병원 산부인과 조교수",
        "현 H대학교병원 산부인과 부교수"
         ],
      societies: [
        "대한산부인과학회 정회원",
        "대한모체태아의학회 정회원",
        "대한산부인과초음파학회 정회원",
        "대한가임력보존학회 정회원"
         ],
      papers: [
        "Clinical efficacy of a novel method of fertility-preserving adenomyomectomy in infertile women with diffuse adenomyosis, Medicine (Baltimore){2024}",
        "Abnormal Vaginal Flora in Cervical Incompetence Patients - the Impact of Escherichia coli, Reprod Sci",
        "Effect of Sperm DNA Fragmentation on Embryo Quality in Normal Responder Women in In Vitro Fertilization and Intracytoplasmic Sperm Injection . Yonsei Medical Journal {2019}"
        ],
        
      specialNotes: ["태아기형 등 정밀초음파 및 양수검사가 필요한 환자는 전화예약을 이용해 주시기 바랍니다."]
    }
  ),

  createDoctor(
    "obgyn-02",
    "김도윤",
    "obgyn",
    ["난소암", "자궁암", "부인종양 수술"],
    [1, 3],
    [0, 4]
  ),

  createDoctor(
    "obgyn-03",
    "김하성",
    "obgyn",
    ["고위험임신", "조산(조기진통, 조기양막파수)", "임신중독증"],
    [2, 4],
    [1, 3],
     {
      photo: "../images/doctors/khs2.jpg",
      clinics: [
        { name: "태아정밀진단클리닉" }
      ],
      education: [
        "H대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
            ],
      career: [
        "H대학교병원 인턴",
        "H대학교병원 산부인과 전공의",
        "H대학교병원 산부인과 임상강사",
        "UC San Diego health Medical Center(CA,USA)　단기연수",
        "H대학교병원 산부인과 조교수",
         ],
      societies: [
        "대한산부인과학회 정회원",
        "대한모체태아의학회 정회원",
        "대한산부인과초음파학회 정회원"
          ],
      papers: [
        "Obstetric and Neonatal Outcomes Following Immediate Delivery Versus Expectant Management in Pregnant Women With Preterm Premature Rupture of Membranes During the Late Preterm Period in Korea{2024}",
        "The Development of an Ultrasound-Based Scoring System for the Prediction of Interstitial Pregnancy",
        "A Huge Umbilical Vein Aneurysm: Case Report and a Brief Review of Literatures Describing Umbilical Vessel Aneurysm"
          ],
      }
  ),


  /* ===== 소아청소년과 ===== */

  createDoctor(
    "pediatrics-01",
    "김지훈",
    "pediatrics",
    ["소아 성장장애", "성조숙증", "소아내분비질환"],
    [0, 2, 4],
    [1, 3],
    {
      clinics: [
        { name: "성장발달 클리닉" }
      ],
      education: [
        "H대학교 의과대학 의학사",
        "H대학교 의학석사"
        ],
      career: [
        "H대학교병원 소아청소년과 전공의",
        "H대학교병원 소아내분비 전임의",
        "현 H대학교병원 소아청소년과 교수"
      ]
    }
  ),

  createDoctor(
    "pediatrics-02",
    "임병욱",
    "pediatrics",
    ["소아신경", "뇌전증", "발달지연"],
    [1, 3],
    [0, 2, 4],
    {
      photo: "../images/doctors/lbw.jpg",
      clinics: [
        { name: "소아 뇌전증 클리닉" }
         ],
      education: [
        "H대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
            ],
      career : [
        "H대학교병원 인턴",
        "H대학교병원 소아청소년과 전공의",
        "H대학교병원 소아청소년과 전임의",
        "현 H대학교병원 소아청소년과 임상조교수"
         ],
      societies: [
        "대한소아청소년과학회 정회원",
        "대한소아신경학회 정회원",
        "대한뇌전증학회 정회원"
          ],
      papers: [
        "Characterization and Predictors of Headache-RelatedDisability among School Children: A Population-BasedStudy.",
        "2019, A compound heterozygous mutation in the FMO3, Korean Journal of Pediatrics",
        "A Case of Hemiparesis after Generalized Tonic-clonic Seizure with Influenza Infection. Korean Epilepsy Congress"
          ]
    }
  ),

  createDoctor(
    "pediatrics-03",
    "김혜성",
    "pediatrics",
    ["소아심장질환", "선천성 심혈관 중재시술", "소아 희귀질환"],
    [0, 4],
    [2, 3],
    {
      photo: "../images/doctors/khs.jpg",
      clinics: [
        { name: "선천성 심장질환 클리닉" }
      ],
      education: [
        "H대학교 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
        ],
      career: [
        "H대학교병원　인턴",
        "H대학교병원 소아청소년과 전공의",
        "H대학교병원 소아청소년과 임상강사",
        "현 H대학교병원 소아청소년과 임상조교수"
         ],
      societies: [
        "대한소아청소년과학회 정회원",
        "대한소아심장학회 정회원"
          ],
      papers: [
        "Predictive Scoring System for Spontaneous Closure of Infant Ventricular Septal Defect: The P-VSD Score{2025}",
        "Myocardial Layers Specific Strain Analysis for the Acute Phase of Infant Kawasaki Disease",
        "Impact of Flow Differentials According to Cardiac and Respiratory Cycles on Three Types of Fontan Operation.{2019}"
          ],
    }
  ),

  /* ===== 신경과 ===== */

  createDoctor(
    "neurology-01",
    "박진우",
    "neurology",
     ["뇌졸중(중풍)", "뇌혈관질환", "어지럼증"],
    [1, 3],
    [0, 4],
    {
      clinics: [
        { name: "어지럼증 클리닉" }
      ]
    }
  ),

  createDoctor(
    "neurology-02",
    "하영민",
    "neurology",
    ["두통", "수면장애", "뇌전증(간질)"],
    [2, 4],
    [1, 3],
    {
      photo: "../images/doctors/hym.jpg",
      clinics: [
        { name: "두통 클리닉" }
      ],
      education: [
       "H대학교 의과대학 의학사",
       "H대학교 의과대학 의학석사",
       "H대학교 의과대학 의학박사"
        ],
      career: [
       "H대학교병원 인턴",
       "H대학교병원 신경과 전공의",
       "H대학교병원 신경과 임상강사",
       "H대학교병원 신경과 임상조교수",
       "현 H대학교병원 신경과 조교수"
        ],
      societies: [
       "대한신경과학회",
       "대한수면연구회",
       "대한두통학회"
        ],
      papers: [
       "2022, A Case of Seizure Like Movement During Rapid Eye Movement Sleep Diagnosed With Pseudo-Rapid Eye Movement Sleep Behavior Disorder Associated With Severe Obstructive Sleep Apnea, 19(3):164-167., Journal of Sleep Medicine",
       "Improvement of motor evoked potentials during moyamoya bypass surgery correlated with MRI: a case report, Journal of Intraoperative Neurophysiology",
       "Dizziness in Patients With Obstructive Sleep Apnea ;19(2):39-45., JSleepMed"
          ]
    }
  ),


  /* ===== 신경외과 ===== */

  createDoctor(
    "neurosurgery-01",
    "서건창",
    "neurosurgery",
    ["뇌혈관질환","혈관내수술", "뇌출혈","두부외상"],
    [0, 3],
    [2],
     {
        photo: "../images/doctors/sgc.jpg",
        education: [
        "L대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
           ],
        career: [
        "H대학교병원 인턴",
        "H대학교병원 신경외과 전공의",
        "H대학교병원 신경외과 전임의",
        "L대학교병원 신경외과 진료교수",
        "K대학교 광주병원 신경외과 조교수",
        "현 H대학교병원 신경외과 부교수"
           ],
        societies: [
         "대한신경외과학회 정회원",
         "대한뇌혈관외과학회 정회원",
         "대한뇌혈관내수술학회 정회원",
         "대한신경중재치료학회 정회원"
            ],
        papers: [
         "The Fate of Partially Thrombosed Intracranial Aneurysms Treated with Endovascular Intervention, JOURNAL OF KOREAN NEUROSURGICAL SOCIETY,",
         "Stent-assisted Coiling vs. Flow Diverter for Treating Blood Blister-like Aneurysms A Proportion Meta-analysis, CLINICAL NEURORADIOLOGY",
         "2021, Follow-up outcomes of intracranial aneurysms treated using braided or laser-cut stents with closedcell design: a propensity score-matched case controlled comparison"
            ],
     }
  ),

  createDoctor(
    "neurosurgery-02",
    "안치홍",
    "neurosurgery",
    ["뇌종양", "뇌정위수술", "뇌혈관질환", "방사선수술"],
    [1, 4],
    [0, 3],
    {
        photo: "../images/doctors/ach.jpg",
        education: [
        "K대학교 의과대학 의학사",
        "G대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
           ],
        career: [
        "K대학교 함평병원 인턴",
        "K대학교 광주병원 신경외과 전공의",
        "K대학교 광주병원 신경외과 전임의",
        "G대학교 사직병원 신경외과 진료교수",
        "E대학교 대전병원 신경외과 조교수",
        "현 H대학교병원 신경외과 조교수"
           ],
        societies: [
         "대한신경외과학회 정회원",
         "대한뇌종양과학회 정회원",
         "대한두개저외과학회 정회원",
         "대한방사선수술학회 정회원"
            ],
        papers: [
         "Suggestion of Follow-Up Period in Nonfunctioning Pituitary Incidentaloma Based on MRI Characteristics, Brain Tumor Research and Treatment",
         "Stent-assisted Coiling vs. Flow Diverter for Treating Blood Blister-like Aneurysms A Proportion Meta-analysis, CLINICAL NEURORADIOLOGY",
         "Seizures after spontaneous intracerebral hemorrhage, J Korean Neurosurg Soc"
         ]
    }
  ),

   createDoctor(
       "neurosurgery-03",
       "권혁빈",
       "neurosurgery",
       [""],
       [0],
       [2],
        {
         position: "인턴",
         hidden: true,
         photo: "../images/doctors/khb.jpg",
         education: [
           "H대학교 의과대학 의학사"
           ],
         career: [
           "H대학교병원 신경외과 인턴"
         ],
         reservable: false,
        }
     ),
  

  /* ===== 심장혈관흉부외과 ===== */

  createDoctor(
    "cardiac-surgery-01",
    "이정후",
    "cardiac-surgery",
    ["심장판막질환", "판막 수술", "후천성 심장질환"],
    [0, 3],
    [2],
     {
      photo: "../images/doctors/ljh.jpg",
      education: [
        "H대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
         ],
      career: [
        "H대학교병원 인턴",
        "H대학교병원 흉부외과 전공의",
        "H대학교병원 흉부외과 임상강사",
        "미국 캘리포니아 G대학교 심장혈관센터 박사 후 과정",
        "H대학교병원 심장혈관흉부외과 임상조교수",
        "현 H대학교병원 심장혈관흉부외과 조교수"
         ],
      societies: [
        "대한흉부심장혈관외과학회 정회원",
        "대한심장학회 정회원",
        "국제심장판막학회 정회원"
      ],
      papers: [
         "Surgical outcome of postinfarction left ventricular free wall rupture. Tex Heart Inst J. 2024;51",
         "National Midterm Outcomes of Transcatheter Aortic Valve Implantation vs Surgical Aortic Valve Replacement;2025",
         "Recent Outcomes of Surgical Redo Aortic Valve Replacement in Prosthetic Valve Failure",
      ],
      news: []
     }
  ),

  createDoctor(
    "cardiac-surgery-02",
    "이건호",
    "cardiac-surgery",
    ["폐암", "폐 종양", "흉강경 수술"],
    [1],
    [4]
  ),

  createDoctor(
    "cardiac-surgery-03",
    "안우진",
    "cardiac-surgery",
    ["관상동맥질환", "심부전", "후천성심장질환", "심장이식"],
    [2, 4],
    [0],
     {
        photo: "../images/doctors/awj.jpg",
        
        education: [
        "H대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사",
           ],
        career: [
        "H대학교병원 인턴",
        "H대학교병원 흉부외과 전공의",
        "H대학교병원 심장혈관흉부외과 임상강사",
        "현 H대학교병원 심장혈관흉부외과 임상조교수"
           ],
        societies: [
        "대한심장혈관흉부외과학회 정회원",
        "대한관상동맥외과학회 정회원",
        "대한심부전학회 정회원",
        "아시아흉부심장혈관학회 정회원"
           ],
        papers: [
           "관상동맥 우회술 후 혈관조영술을 이용한 요골동맥의 개통률 분석. 대한흉부외과 학회지{2022}",
           "Hemodynamic management during off-pump coronary artery bypass surgery: a narrative review of proper targets for safe execution and troubleshooting(2026),Korean journal of anesthesiology",
           "Nationwide Trends in Coronary Artery Bypass Grafting in the Republic of Korea, 2005-2022: A Comparison with International Data(2025)"
                ],
        news: [],
        
        reservable: false,
        specialNotes: ["외상환자 외래진료는 전화문의 바랍니다"],
           }
     ),
   
   createDoctor(
       "cardiac-surgery-04",
       "박찬혁",
       "cardiac-surgery",
       [""],
       [0],
       [0],
       {
        photo: "../images/doctors/pch.jpg",
        position: "전임의",
        hidden: false,
        photo: "",
        education: [
          "H대학교 의과대학 의학사",
          "H대학교 의과대학 의학석사"
            ],
        career:　[
          "H대학교병원 인턴",
          "H대학교병원 심장혈관흉부외과 전공의",
          "현 H대학교병원 심장혈관흉부외과 전임의"
            ],
        reservable: false,
       }
      ),
   
    createDoctor(
       "cardiac-surgery-05",
       "하현승",
       "cardiac-surgery",
       [""],
       [0],
       [2],
        {
         position: "인턴",
         hidden: true,
         photo: "../images/doctors/hhs.jpg",
         education: [
           "H대학교 의과대학 의학사"
           ],
         career: [
           "H대학교병원 심장혈관흉부외과 인턴"
         ],
         reservable: false,
        }
     ),



  /* ===== 응급의학과 ===== */

  createDoctor(
    "emergency-medicine-01",
    "이주형",
    "emergency-medicine",
    ["응급의학", "중증외상", "소생의학"],
    [],
    [],
    {
      position: "전임의",
      hidden: false,
      photo: "../images/doctors/ljh2.jpg",
      education: [
        "L대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사"
        ],
      career: [
        "L대학교병원 인턴",
        "H대학교병원 응급의학과 전공의",
        "H대학교병원 응급의학과 전임의",
         ],
      reservable: false
    }
  ),

  createDoctor(
    "emergency-medicine-02",
    "문지은",
    "emergency-medicine",
    ["중환자의학", "응급중독", "응급초음파"],
    [],
    [],
    {
      reservable: false
    }
  ),

  /* ===== 안과 ===== */

  createDoctor(
    "ophthalmology-01",
    "정유석",
    "ophthalmology",
    ["백내장", "각막질환", "안구건조증"],
    [0, 2, 4],
    [1]
  ),

  createDoctor(
    "ophthalmology-02",
    "한예진",
    "ophthalmology",
    ["망막질환", "당뇨망막병증", "녹내장"],
    [1, 3],
    [0, 4]
  ),


  /* ===== 이비인후과 ===== */

  createDoctor(
    "otorhinolaryngology-01",
    "이상윤",
    "otorhinolaryngology",
    ["난청", "이명", "중이염", "어지럼증"],
    [0, 2],
    [1, 4],
    {
      clinics: [
        { name: "난청 및 이명 클리닉" }
      ]
    }
  ),

  createDoctor(
    "otorhinolaryngology-02",
    "김채원",
    "otorhinolaryngology",
    ["알레르기 비염", "부비동염", "비중격질환"],
    [1, 3],
    [0, 2]
  ),

  createDoctor(
    "otorhinolaryngology-03",
    "정우석",
    "otorhinolaryngology",
    ["인후두질환", "음성질환", "수면무호흡"],
    [2, 4],
    [1, 3],
    {
      clinics: [
        { name: "수면무호흡 클리닉" }
      ]
    }
  ),


  /* ===== 정신건강의학과 ===== */

  createDoctor(
    "psychiatry-01",
    "오석주",
    "psychiatry",
    ["우울증", "불안장애", "공황장애"],
    [0, 2, 4],
    [1],
    {
      clinics: [
        { name: "기분장애 클리닉" }
      ],
      education: [
        "L대학교 의학사",
        "H대학교 의과대학 의학석사",
        "H대학교 의과대학 의학박사"
          ],
      career: [
        "L대학교병원 인턴",
        "H대학교병원 정신건강의학과 전공의",
        "H대학교병원 정신건강의학과 임상강사",
        "현 H대학교병원 정신건강의학과 진료교수"
          ]
    }
  ),

  createDoctor(
    "psychiatry-02",
    "김윤하",
    "psychiatry",
    ["조현병", "양극성장애", "망상장애"],
    [1, 3],
    [0, 4],
     {
        position: "전임의",
        hidden: false,
        photo: "../images/doctors/kyh.jpg",
        education: [
        "H대학교 의과대학 의학사",
        "H대학교 의과대학 의학석사"
            ],
        career: [
        "H대학교병원 인턴",
        "H대학교병원 정신건강의학과 전공의",
        "현 H대학교병원 정신건강의학과 임상강사"
           ]
     }
  )


  /* ========================================
     ★ 새로운 의료진은 이 위에 추가하세요.
     ★ 기존 마지막 항목 뒤에 쉼표를 추가한 후
       createDoctor() 형식으로 작성하면 됩니다.
     ======================================== */

];
    
