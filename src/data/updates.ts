export interface UpdateScreenshot {
  src: string; width: number; height: number; alt: string; caption: string; note: string;
}
export interface UpdateFeature { id: string; title: string; body: string; image?: UpdateScreenshot; }
export interface UpdateGroup { id: string; title: string; items: UpdateFeature[]; }
export interface UpdatePost {
  slug: string; date: string; kind: '주간 노트' | '개선사항 모음';
  title: string; summary: string; intro: string; groups: UpdateGroup[];
}

// Add confirmed, approved entries here. Never invent release versions or scheduled posts.
export const updatePosts: UpdatePost[] = [
{
  "slug": "2026-12-27-improvements",
  "date": "2026-12-28",
  "kind": "개선사항 모음",
  "title": "12월 27일 주요 개선사항",
  "summary": "모바일에서 단지별 출근자를 확인하고, 근로자 목록에서 사번을 바로 볼 수 있습니다. 단지별 엑셀 다운로드와 일정·알림 변경 사항도 안내합니다.",
  "intro": "12월 4주차에는 모바일에서 단지별로 출근자를 확인하는 화면이 추가됐습니다. 근로자 목록과 단지관리, 일정 등록과 알림에서 달라진 점도 함께 안내합니다.",
  "groups": [
    {
      "id": "field-and-people",
      "title": "출근 확인과 근로자 관리",
      "items": [
        {
          "id": "mobile-attendance",
          "title": "모바일에서 단지별 근무 상태 확인과 전화 연결",
          "body": "‘단지별 출근자 확인’에서 날짜와 단지를 선택하면 이름 옆에 ‘근무중’ 또는 ‘미근무’가 표시됩니다. 연락이 필요한 근로자의 전화 아이콘을 누르면 전화 연결을 확인하는 창이 열립니다.",
          "image": {
            "src": "/assets/updates/2026-12/mobile-attendance-roster.png",
            "width": 1046,
            "height": 592,
            "alt": "가상 근로자 세 명의 명단. 두 명은 민트색 근무중, 한 명은 회색 미근무로 표시되며 각 행 오른쪽에 전화 아이콘이 있습니다.",
            "caption": "근무 상태 오른쪽의 전화 버튼으로 해당 근로자에게 연락할 수 있습니다.",
            "note": "모바일 디자인 시안 일부 · 이름과 근무 상태는 가상 예시입니다."
          }
        },
        {
          "id": "worker-number",
          "title": "근로자 목록에서 이름 옆에 사번 표시",
          "body": "인사관리의 근로자 목록에서 순번 대신 사번이 표시됩니다. 이름이 같은 근로자가 있어도 사번과 근무지를 함께 보고 구분할 수 있습니다.",
          "image": {
            "src": "/assets/updates/2026-12/worker-number.png",
            "width": 1132,
            "height": 418,
            "alt": "이름이 같은 두 근로자를 사번과 근무지로 구분한 목록 예시",
            "caption": "이름 왼쪽에서 사번을 확인하세요.",
            "note": "실제 목록 화면 일부 · 사번, 이름, 직책, 근무지는 가상 예시입니다."
          }
        }
      ]
    },
    {
      "id": "complex-data",
      "title": "단지관리",
      "items": [
        {
          "id": "complex-excel",
          "title": "선택한 단지의 상세 정보를 엑셀로 다운로드",
          "body": "단지 목록에서 필요한 단지만 체크하고 ‘엑셀 다운로드’를 누르세요. 계약관리에서 내려받는 파일과 같은 상세 항목을 확인할 수 있습니다.",
          "image": {
            "src": "/assets/updates/2026-12/complex-excel.png",
            "width": 1964,
            "height": 388,
            "alt": "단지 목록에서 오빗아파트 한 곳을 선택하고 오른쪽 위 엑셀 다운로드 버튼이 활성화된 화면",
            "caption": "목록 왼쪽에서 단지를 선택하면 오른쪽 위의 다운로드 버튼이 활성화됩니다.",
            "note": "실제 단지관리 화면 일부 · 표의 내용은 가상 예시입니다."
          }
        }
      ]
    },
    {
      "id": "schedules-and-notices",
      "title": "일정과 알림",
      "items": [
        {
          "id": "schedule-site",
          "title": "일정에 방문할 단지명 입력",
          "body": "방문 일정을 등록할 때 ‘위치’에 단지명을 입력할 수 있습니다. 예를 들어 ‘오빗아파트’라고 적어 두면 일정에서 방문지를 바로 확인할 수 있습니다."
        },
        {
          "id": "schedule-mail",
          "title": "일반 일정 변경은 그룹웨어에서 확인",
          "body": "일반 일정을 등록하거나 수정·삭제할 때마다 보내던 이메일을 줄였습니다. 최신 일정은 그룹웨어에서 확인하세요. 할 일 요청 메일은 별도로 발송됩니다."
        },
        {
          "id": "app-push",
          "title": "모바일 앱에서 푸시 알림 받기",
          "body": "모바일 앱에서 푸시 알림을 받을 수 있습니다. 알림을 받으려면 휴대폰 설정에서 오빗웍스 앱의 알림을 허용해 주세요."
        }
      ]
    }
  ]
},
{
  "slug": "2026-12-20-improvements",
  "date": "2026-12-21",
  "kind": "개선사항 모음",
  "title": "12월 20일 주요 개선사항",
  "summary": "미래 퇴직일 사전등록부터 과거 근무이력, 단지·신고서 관리와 모바일 업무까지, 12월 20일에 개선된 13개 항목을 안내합니다.",
  "intro": "퇴직일을 미리 등록하고 과거 근무이력을 정리하는 일부터 단지 명단 확인, 신고서 목록 정리와 모바일 업무까지. 실제로 달라진 화면과 함께 12월 20일 주요 개선사항을 안내합니다.",
  "groups": [
    {
      "id": "people-assignments",
      "title": "인사·근무지 관리",
      "items": [
        {
          "id": "retirement-reservation",
          "title": "미래의 퇴직일을 미리 등록",
          "body": "퇴직 처리에서 미래의 퇴직일자를 미리 등록할 수 있습니다. 자동 처리 전까지 예약 내용을 변경하거나 취소할 수 있습니다.\n입력하는 퇴사일은 마지막 근무일입니다. 실제 화면 안내에 따라 한국시간으로 다음 날 00:00부터 자동으로 퇴직 처리됩니다.",
          "image": {
            "src": "/assets/updates/2026-12/retirement-reservation.png",
            "width": 1152,
            "height": 808,
            "alt": "퇴사처리 창에 미래 날짜를 입력하면 마지막 근무일과 한국시간 다음 날 00:00 자동 처리 안내가 표시되는 실제 화면",
            "caption": "퇴사일을 미리 입력하면 자동 처리 기준을 확인할 수 있습니다.",
            "note": "실제 서비스 입력 화면 · 날짜는 저장하지 않은 입력 예시 · 근로자 개인정보가 없는 영역만 사용"
          }
        },
        {
          "id": "retirement-assignment-date",
          "title": "근무지 배정 해제일을 실제 퇴직일로 기록",
          "body": "퇴직 처리 시 근무지 배정 해제일이 업무를 처리한 날짜가 아니라 실제 퇴직일로 기록됩니다.\n퇴직 건을 나중에 정리하더라도 근무지 이력을 실제 퇴직일 기준으로 확인할 수 있도록 개선했습니다."
        },
        {
          "id": "last-assignment-display",
          "title": "마지막 근무지·직책을 회색으로 구분",
          "body": "배정이 해제되거나 퇴직한 근로자의 마지막 근무지와 직책을 근로자 목록에서도 확인할 수 있습니다.\n회색으로 구분해 현재 배정 정보와 이전 근무 정보를 구별할 수 있도록 표시했습니다.",
          "image": {
            "src": "/assets/updates/2026-12/last-assignment.png",
            "width": 594,
            "height": 205,
            "alt": "퇴직 근로자의 마지막 직책과 근무지가 회색으로 구분된 실제 목록 일부. 이름과 단지는 가상 예시",
            "caption": "퇴직 근로자도 마지막 직책·근무지를 확인할 수 있습니다.",
            "note": "실제 서비스 화면 일부 · 이름·단지는 공개를 위해 가상값으로 치환"
          }
        },
        {
          "id": "past-contract-assignment",
          "title": "종료된 계약에도 과거 배정·해제 등록",
          "body": "이미 종료된 근로계약도 해당 계약기간 안의 날짜를 선택해 근무지 배정·해제를 등록할 수 있습니다.\n과거 근무이력을 정리할 때 오늘 날짜가 아니라 해당 계약기간에 맞춰 기록할 수 있도록 개선했습니다."
        },
        {
          "id": "worker-registration-cancel",
          "title": "개별등록 취소 후 근로자 목록으로",
          "body": "근로자 개별등록을 취소하면 근로자 목록으로 바로 돌아갑니다.\n등록을 중단하고 목록 업무를 이어갈 때의 이동 동작을 정리했습니다."
        },
        {
          "id": "worker-photo",
          "title": "등록한 근로자 사진을 상세에서도 확인",
          "body": "근로자 등록 시 올린 사진이 근로자 상세 화면에도 표시됩니다.\n등록 화면에서 첨부한 사진이 상세 정보에도 이어지도록 표시를 보완했습니다."
        },
        {
          "id": "mobile-hr-files",
          "title": "모바일에서도 근로계약서·기타파일 첨부",
          "body": "모바일 인사관리에서도 근로계약서와 기타 첨부파일을 올릴 수 있습니다.\n긴 파일명도 화면 안에서 확인할 수 있도록 표시를 개선했습니다."
        }
      ]
    },
    {
      "id": "complexes-contracts-reports",
      "title": "단지·계약·신고 관리",
      "items": [
        {
          "id": "draft-report-visibility",
          "title": "임시저장 신고서 여러 건을 한 번에 숨김",
          "body": "임시저장 신고서 여러 건을 선택한 뒤 비밀번호를 한 번 확인해 목록에서 숨길 수 있습니다.\n화면의 ‘선택 삭제’는 비공개 처리로 안내됩니다. 원본과 처리 기록은 보존되며, 실제 배치·폐지 이력은 변경되지 않습니다.",
          "image": {
            "src": "/assets/updates/2026-12/report-visibility.png",
            "width": 1152,
            "height": 544,
            "alt": "임시저장 신고서 2건 비공개 처리 확인창. 원본과 처리 기록 보존 안내와 현재 비밀번호 입력란이 표시된 실제 화면",
            "caption": "여러 임시저장 신고서를 선택해 비밀번호 한 번으로 비공개 처리할 수 있습니다.",
            "note": "실제 서비스 확인창 · 비밀번호 입력·비공개 처리는 실행하지 않음 · 개인정보가 없는 영역만 사용"
          }
        },
        {
          "id": "complex-worker-list",
          "title": "단지 상세의 재직자·퇴직자 명단 표시 수정",
          "body": "단지 상세에서 재직자·퇴직자 탭을 열었을 때 근로자 명단이 표시되지 않던 오류를 수정했습니다.\n탭을 전환하며 해당 단지의 재직자와 퇴직자 목록을 확인할 수 있습니다.",
          "image": {
            "src": "/assets/updates/2026-12/complex-workers-dec20.png",
            "width": 830,
            "height": 500,
            "alt": "단지 상세의 퇴직자 탭에 근로자 목록이 표시되는 실제 화면 구성. 표의 데이터는 가상 예시",
            "caption": "단지 상세에서 탭별 근로자 명단을 확인합니다. 화면은 퇴직자 탭입니다.",
            "note": "실제 서비스 화면 구성 · 공개를 위해 표의 데이터는 가상값으로 치환"
          }
        },
        {
          "id": "contract-without-registration-number",
          "title": "사업자등록번호 없이도 신규 계약 등록",
          "body": "관리단지의 사업자등록번호가 없어도 신규 계약을 등록할 수 있습니다.\n사업자등록번호 미입력 때문에 등록이 막히지 않도록 계약 등록 조건을 보완했습니다."
        }
      ]
    },
    {
      "id": "tasks-sales-app",
      "title": "업무 요청·영업·앱",
      "items": [
        {
          "id": "task-requests",
          "title": "요청 직원 선택과 모바일 시간 입력 개선",
          "body": "홈과 일정관리에서 요청할 직원을 검색·선택하는 절차를 개선했습니다.\n모바일 시간 입력 화면도 함께 정리해 직원 선택과 요청 시간 입력을 더 명확하게 진행할 수 있도록 했습니다.",
          "image": {
            "src": "/assets/updates/2026-12/mobile-schedule-time.png",
            "width": 686,
            "height": 350,
            "alt": "모바일 일정 등록의 시작 시간과 종료 시간 입력 영역을 보여주는 실제 화면",
            "caption": "모바일 일정 등록에서 시작 시간과 종료 시간을 입력합니다.",
            "note": "실제 모바일 입력 화면 일부 · 일정은 저장하지 않은 입력 전 예시 · 개인정보가 없는 영역만 사용"
          }
        },
        {
          "id": "sales-dashboard-nfc",
          "title": "고객사별 영업 데이터와 NFC 방문 기록",
          "body": "웹 영업 대시보드에 고객사별 영업 데이터를 연동했습니다.\n앱에는 NFC 태그로 단지 방문을 기록하는 기능을 추가했습니다. 웹의 영업 데이터 확인과 앱의 현장 방문 기록을 각각 지원합니다."
        },
        {
          "id": "admin-app-confirm-buttons",
          "title": "본사 관리자 앱 확인 버튼 동작 보완",
          "body": "본사 관리자 앱의 로그인 안내창과 이메일 찾기 화면에서 확인 버튼 동작을 개선했습니다.\n안내를 확인한 뒤 이어지는 화면 동작을 보완했습니다."
        }
      ]
    }
  ]
},
  {
    "slug": "2026-12-03-improvements",
    "date": "2026-12-04",
    "kind": "개선사항 모음",
    "title": "11월 15일 주요 개선사항",
    "summary": "인사·근무지 관리부터 계약·문서·앱까지, 완료·배포된 11개 주요 개선사항을 정리했습니다.",
    "intro": "필요한 인원을 찾고 배치 현황을 확인하는 과정부터 계약정보와 문서 작업까지, 실제 적용된 개선사항을 안내합니다.",
    "groups": [
      {
        "id": "people",
        "title": "인사·근무지 관리",
        "items": [
          {
            "id": "monthly-hires",
            "title": "월별 입·퇴사자 한눈에",
            "body": "전체 단지의 입·퇴사자를 월별로 조회합니다.\n같은 달 입사·퇴사 인원도 각각 집계합니다.",
            "image": {
              "src": "/assets/updates/2026-12/monthly-hires.png",
              "width": 1520,
              "height": 300,
              "alt": "실제 월별 입퇴사 화면의 조회 월과 입퇴사 구분 선택 영역",
              "caption": "‘월별 입퇴사’ 탭에서 조회 월과 입·퇴사 구분을 선택합니다.",
              "note": "실제 서비스 화면 일부 · 고객사·개인정보가 없는 영역만 사용"
            }
          },
          {
            "id": "complex-workers",
            "title": "단지별 재직자·퇴직자 조회",
            "body": "단지 상세에 재직자·퇴직자 탭을 추가했습니다.\n상세 확인 후에도 기존 조회 조건을 유지합니다.",
            "image": {
              "src": "/assets/updates/2026-12/complex-workers.png",
              "width": 2508,
              "height": 670,
              "alt": "단지별 재직자·퇴직자 조회 화면. 인물·단지·일정은 가상 예시입니다.",
              "caption": "단지 안에서 전체·재직자·퇴직자 탭을 바꿔 조회합니다.",
              "note": "화면 구성은 실제 서비스 · 표의 인물·단지·일정은 가상 예시"
            }
          },
          {
            "id": "worker-filters",
            "title": "재직상태·직종별 필터",
            "body": "재직·퇴직 여부와 경비·미화·주택관리·기타 직종을 조합해 근로자를 조회할 수 있습니다."
          },
          {
            "id": "worker-list-export",
            "title": "근로자 목록·엑셀 개선",
            "body": "목록을 간소화하고 계약서 확인을 편리하게 했습니다.\n엑셀에는 근무지·직책·입퇴사·계약기간 등을 담았습니다."
          },
          {
            "id": "assignment-dates",
            "title": "배치일·폐지일 직접 입력",
            "body": "근무지 배정 시 배치일, 배정 해제 시 폐지일을 직접 입력할 수 있도록 기능을 추가했습니다."
          },
          {
            "id": "assignment-overview",
            "title": "배치·폐지 현황 정리",
            "body": "인사관리에서 배치·폐지 현황을 확인할 수 있습니다.\n상단의 월 표시와 집계 오류도 수정했습니다."
          }
        ]
      },
      {
        "id": "contracts-documents",
        "title": "계약·문서·앱 관리",
        "items": [
          {
            "id": "past-contract-site",
            "title": "과거 계약이력의 단지 표시",
            "body": "이전 계약이력에서 배치단지가 ‘-’로 표시되던 문제를 개선하고 계약별 단지 연결을 보완했습니다."
          },
          {
            "id": "complex-contract-filters",
            "title": "단지 계약 현황·필터 개선",
            "body": "전체 단지 수와 계약중·종료예정 건수를 구분해 집계합니다.\n현황 박스 클릭 시 해당 조건으로 조회되도록 했습니다."
          },
          {
            "id": "contract-rounds-amounts",
            "title": "계약 회차·금액 표시 수정",
            "body": "계약이력과 기존 거래처 불러오기 화면의 회차 정렬 및 금액 단위 표시 오류를 수정했습니다."
          },
          {
            "id": "attachments-documents",
            "title": "첨부파일·업무문서 관리",
            "body": "근로계약서·공문서 드래그 업로드를 개선했습니다.\n근로자 일반 첨부 삭제와 업무문서 저장 오류도 보완했습니다."
          },
          {
            "id": "app-official-documents",
            "title": "앱에서도 공문서 작성·수정·삭제",
            "body": "앱 공문서 수발신에 작성·수정·삭제 기능을 추가해 웹에서 하던 문서 업무를 앱에서도 처리할 수 있습니다."
          }
        ]
      }
    ]
  }
];

export function getUpdatePosts(): UpdatePost[] {
  return [...updatePosts].sort((a, b) => b.date.localeCompare(a.date));
}
export function getUpdatePost(slug: string): UpdatePost | undefined {
  return updatePosts.find(post => post.slug === slug);
}
