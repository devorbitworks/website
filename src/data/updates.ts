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
    "slug": "2026-12-03-improvements",
    "date": "2026-12-03",
    "kind": "개선사항 모음",
    "title": "11월 중순 이후 주요 개선사항",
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
