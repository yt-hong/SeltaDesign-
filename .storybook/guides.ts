/**
 * 컴포넌트 사용 가이드 — Figma 각 페이지의 「· 사용 가이드」 프레임 내용을 코드 사용자에 맞게 옮긴 것.
 * 키는 스토리 title. Docs 페이지(DocsPage)가 대표 예시 · 속성 표 아래에 보여 줘요.
 * rules: '않아요 · 말아요'가 들어간 문장은 Don't(✕), 나머지는 Do(✓)로 표시돼요.
 */
export interface Guide {
  /** 「고르는 기준」 카드 묶음 */
  choose?: { title: string; lead?: string; items: Array<[name: string, desc: string]> };
  /** 「사용 기준」 */
  rules: string[];
  /** Figma 가이드 프레임 node id (링크용) */
  figmaNode?: string;
}

export const guides: Record<string, Guide> = {
  'Components/Avatar/Avatar': {
    figmaNode: '13227-2913',
    choose: {
      title: 'type · shape 고르는 기준',
      lead: '가진 정보에 따라 image → initial → icon 순서로 고르고, 대상이 사람이 아니면 square를 써요.',
      items: [
        ['image · 사진', '프로필 사진이나 워크스페이스 로고가 있을 때'],
        ['initial · 이니셜', '사진이 없을 때 이름 첫 글자로'],
        ['icon · 아이콘', '이름을 알 수 없거나 초대 전 사용자처럼 정보가 없을 때'],
        ['square · 워크스페이스', '워크스페이스 · 조직처럼 사람이 아닌 대상'],
      ],
    },
    rules: [
      '사람은 circle, 워크스페이스 · 조직 · 팀은 square예요.',
      '이니셜은 label에 한글 2자 · 영문 대문자 2자까지 적어요. (권하은 → 권하, Platform Design → PD)',
      '크기: 표 · 태그 xs · sm / 목록 · 헤더 · 사이드바 계정 md / 프로필 카드 · 상세 상단 lg · xl / 프로필 편집 2xl',
      '이름을 옆에 쓸 때는 텍스트를 따로 두지 말고 AvatarLabel을 써요.',
      '아바타 바로 아래에 「사진 변경」 같은 동작을 둘 때는 AvatarAction을 써요.',
      '색은 바꾸지 않아요. 토큰이 정해져 있어요.',
    ],
  },
  'Components/Breadcrumb': {
    figmaNode: '13258-3120',
    choose: {
      title: '화면 깊이별 모습',
      lead: '경로 형식은 IVI / 워크스페이스 / 앱 / 메뉴 / 페이지예요.',
      items: [
        ['Depth 1', '플랫폼 홈'],
        ['Depth 2', '앱 선택 화면'],
        ['Depth 3', '앱 홈'],
        ['Depth 4 · 5', '메뉴 화면 · 페이지(상세 · 등록)'],
      ],
    },
    rules: [
      '워크스페이스 · 앱 칸만 누를 수 있어요(Select sm). 메뉴 · 페이지는 위치 표시만 해요.',
      '워크스페이스를 고르면 그 워크스페이스의 앱 선택 화면으로 이동해요. 편집 중이면 미저장 경고를 먼저 띄워요.',
      '고를 워크스페이스 · 앱이 1개뿐이면 그 칸은 readOnly예요.',
      '넘치면 truncated로 앱 · 메뉴를 …로 줄이고, … 위에 마우스를 올리면 Tooltip으로 줄어든 경로를 보여 줘요.',
      'Header가 없는 화면(로그인 · 비밀번호 재설정 · 권한 없음)에는 쓰지 않아요.',
    ],
  },
  'Components/Button/Button': {
    figmaNode: '12333-843',
    choose: {
      title: '종류 고르는 기준',
      lead: '한 영역 안에서 강조가 가장 높은 버튼은 하나만 둬요.',
      items: [
        ['primary', '가장 중요한 행동 1개. 저장, 등록, 제출, 확인'],
        ['secondary', 'primary 옆에서 함께 강조할 보조 행동. 내보내기, 새로 만들기'],
        ['outlined', '일반적인 보조 행동. 취소, 이전, 편집'],
        ['text', '강조가 낮은 행동. 더 보기, 초기화'],
      ],
    },
    rules: [
      '크기: 2xs 표 안 행 단위 작업 · xs 표 위 도구 막대 · sm 카드 · 폼 안 · md 기본(모달 · 페이지 상단) · lg 페이지의 주요 행동 · xl 로그인 같은 단독 화면',
      '버튼 문구는 동사로 짧게 적어요. "확인"보다 "저장", "삭제"처럼 결과를 알 수 있게 적어요.',
      '여러 버튼을 나란히 둘 때는 보조 행동을 왼쪽, 주요 행동을 오른쪽에 둬요.',
      '같은 줄의 버튼은 크기를 맞춰요.',
      '아이콘만 있는 버튼(IconButton)은 무슨 동작인지 툴팁으로 알려 줘요.',
      '누를 수 없는 이유가 있다면 disabled만 두지 말고 이유를 함께 안내해요.',
      '저장 · 삭제 · 확인처럼 결정이 필요한 동작에는 UnderlineButton을 쓰지 않아요.',
    ],
  },
  'Components/Button/Icon Button': {
    figmaNode: '12333-843',
    rules: [
      '아이콘만으로 뜻이 전해지는 동작(닫기 · 설정 · 더보기)에만 써요.',
      'label은 꼭 넣어요. 스크린리더 이름이자 마우스를 올렸을 때의 툴팁이에요.',
      '테두리가 있는 곳(툴바 · 표 위)은 outlined, 헤더 · 모달 닫기처럼 가벼운 곳은 ghost예요.',
      '같은 줄의 Button과 크기를 맞춰요.',
    ],
  },
  'Components/Button/Action Bar': {
    figmaNode: '12849-1873',
    choose: {
      title: 'size · layout 고르는 기준',
      items: [
        ['sm', '메뉴 · 드롭다운 · 팝오버 안'],
        ['md', '모달'],
        ['lg', '페이지 아래 고정 영역'],
        ['row', '오른쪽 정렬 (기본)'],
        ['fill', '버튼 반반 꽉 채움 — 가운데 정렬 모달'],
        ['stack', '폭이 좁은 곳(모바일 · 시트). primary가 맨 위'],
      ],
    },
    rules: [
      '버튼이 하나면 secondaryLabel을 비워요.',
      '선택 개수 · 상태 · 보조 버튼은 왼쪽 leading에 넣어요.',
      'row의 버튼은 최소 너비 80이에요.',
      '버튼 너비를 직접 바꾸지 않아요. 꽉 채우려면 layout="fill"이에요.',
      '내용이 길거나 스크롤되면 separator로 위 내용과 나눠요. 짧은 확인 · 알림은 선 없이 써도 돼요.',
    ],
  },
  'Components/Button/Underline Button': {
    figmaNode: '12333-843',
    rules: [
      '토스트 · 스낵바 · 문장 안처럼 좁은 곳의 가벼운 동작과 이동에 써요.',
      '동작이면 onClick(button), 이동이면 href(a)로 써요.',
      '외부로 이동할 때만 external(↗)을 켜요.',
      '저장 · 삭제 · 확인처럼 결정이 필요한 동작은 Button을 쓰고, 밑줄 버튼은 쓰지 않아요.',
    ],
  },
  'Components/Card/Card': {
    figmaNode: '13370-59294',
    choose: {
      title: '본문 여백 · 부품 고르는 기준',
      items: [
        ['헤더만', '제목과 이동 버튼만 필요할 때. 카드 밖에서는 CardHeader 단독'],
        ['CardBody padding="default"', '텍스트 · 설정 · 위젯처럼 여백 안에 놓는 내용'],
        ['CardBody padding="none"', '목록 · 표 · 이미지처럼 가장자리까지 차는 내용. 헤더 separator와 함께'],
        ['CardHeader badge', '제목 옆에 개수 · New 같은 상태를 보여 줄 때'],
      ],
    },
    rules: [
      'CardHeader · CardBody의 size는 같은 값으로 맞춰요.',
      '목록을 넣으면 CardHeader의 separator를 켜고, 첫 줄 ListItem은 separator={false}예요.',
      '전체 보기 · 더보기는 CardHeader의 action이에요.',
      '카드에는 확인 · 취소 버튼을 두지 않아요. 결정은 모달, 페이지 입력은 페이지 하단 ActionBar예요.',
      '목록 · 표 · 글처럼 내용을 담는 카드는 outlined, filled는 다른 카드 · 패널 안의 보조 면이에요.',
      '테두리 · 그림자 · 배경을 직접 바꾸지 않아요. 이미지가 대표면 MediaCard, 앱 바로가기는 TileCard예요.',
    ],
  },
  'Components/Card/Media Card': {
    figmaNode: '13346-3744',
    choose: {
      title: '옵션 고르는 기준',
      items: [
        ['기본', '어둡거나 단순한 이미지, 날짜 같은 보조 정보 한 줄'],
        ['dim', '밝거나 복잡한 이미지라 카드가 흐려 보일 때'],
        ['dim + coverBadge', '사용 불가 · 준비 중처럼 커버 위에 상태를 알릴 때'],
        ['badge + trailingIcon', '새 항목(New) · 외부 탭으로 열리는 제품 소개'],
      ],
    },
    rules: [
      '이미지(썸네일 · 제품 이미지)가 들어가는 항목에 써요. 아이콘 바로가기는 TileCard, 이미지 없는 정보 묶음은 Card예요.',
      '크기는 256 × 208이에요. 그리드는 카드 크기 대신 열 수와 gap으로 맞춰요.',
      '이미지 위에 레이어를 덧대거나 투명도로 어둡게 만들지 말고 dim을 켜요.',
      '보조 정보는 짧은 정보 하나만 넣어요. 여러 정보를 이어 붙이지 않아요.',
      'New 같은 상태는 badge, 외부 탭 이동은 trailingIcon(↗)이에요. 제목에 글자로 붙이지 않아요.',
      '흰 페이지 위는 outlined, 회색 패널 · filled 카드 안은 plain이에요.',
    ],
  },
  'Components/Card/Tile Card': {
    figmaNode: '13403-3475',
    choose: {
      title: 'layout 고르는 기준',
      items: [
        ['horizontal', '바로가기가 많아 촘촘하게 놓을 때. 설명 한 줄'],
        ['vertical', '설명을 두 줄까지 보여 주거나 바로가기가 적을 때'],
        ['badge', '새로 생긴 앱 · 베타 앱처럼 상태를 알려야 할 때'],
        ['disabled', '권한이 없거나 아직 쓸 수 없는 앱'],
      ],
    },
    rules: [
      '한 그리드 안에서는 layout을 하나로 맞춰요. horizontal · vertical을 섞지 않아요.',
      '너비 256은 고정이에요. 그리드는 열 수와 gap 16으로 맞춰요.',
      '↗(trailingIcon)는 외부 탭으로 열릴 때만 켜요.',
      '설정형 타일은 control에 Switch를 넣어요. 스위치와 ↗를 함께 쓰지 않아요.',
      '쓸 수 없는 앱은 disabled예요. 테두리 · 색 · 투명도를 직접 바꾸지 않아요.',
    ],
  },
  'Components/Control/Checkbox': {
    figmaNode: '12615-1237',
    choose: {
      title: '상태 고르는 기준',
      items: [
        ['unchecked', '아직 고르지 않은 항목'],
        ['checked', '고른 항목'],
        ['indeterminate', '하위 항목 중 일부만 고른 「전체 선택」'],
        ['error', '필수인데 체크하지 않고 제출했을 때'],
      ],
    },
    rules: [
      '여러 개를 고를 수 있을 때 써요. 하나만 고르면 Radio, 누르는 즉시 켜고 끄는 설정은 Switch예요.',
      '라벨이 붙는 곳은 label을 넣어요. 컨트롤만 단독으로 쓰는 건 표 행 선택처럼 라벨이 따로 있는 곳뿐이에요.',
      'error는 체크하지 않은 상태에만 켜요. 묶음 단위 오류(최대 선택 수 초과 등)는 Field 도움말로만 알려요.',
      '크기는 16px 하나예요. 임의로 키우지 않아요.',
      'readOnly는 조회 화면처럼 값은 보이되 바꿀 수 없을 때, disabled는 지금 조건에서 고를 수 없을 때예요.',
    ],
  },
  'Components/Control/Radio': {
    figmaNode: '12616-1214',
    rules: [
      '하나만 고를 때 써요. 여러 개면 Checkbox, 즉시 켜고 끄는 설정은 Switch예요.',
      '항상 2개 이상을 같은 name으로 묶어서 써요.',
      '선택지가 6개 이상이거나 자리가 좁으면 Select를 써요.',
      'error는 필수 선택을 하지 않고 제출했을 때 묶음 전체에 켜고, 오류 문구는 Field 도움말로 보여 줘요.',
      '크기는 16px 하나예요. 임의로 키우지 않아요.',
    ],
  },
  'Components/Control/Switch': {
    figmaNode: '12616-1600',
    choose: {
      title: 'Switch와 Checkbox 고르는 기준',
      lead: '바로 반영되면 Switch, 저장해야 반영되면 Checkbox예요.',
      items: [
        ['켜짐', '켜진 설정. 누르는 즉시 꺼져요'],
        ['꺼짐', '꺼진 설정. 누르는 즉시 켜져요'],
        ['disabled', '권한이 없거나 바꿀 수 없는 설정'],
      ],
    },
    rules: [
      '누르는 즉시 적용되는 켜기/끄기에만 써요. 저장 버튼이 있는 폼 안에서는 Checkbox를 써요.',
      '라벨은 켰을 때의 상태를 말해요(예: 「이메일 알림」).',
      '설정 화면처럼 너비를 채울 때는 position="right"로 스위치를 끝에 붙여요.',
      'error는 없어요. 즉시 적용되는 컨트롤이라 검증 실패 상황이 없어요.',
      '크기는 36×20 하나예요. 임의로 키우지 않아요.',
    ],
  },
  'Components/Feedback/Toast': {
    figmaNode: '12796-4225',
    rules: [
      '저장 · 복사 · 전송처럼 방금 한 행동의 결과를 확인만 하면 될 때 써요.',
      '약 3초 뒤 자동으로 사라지고, 화면을 막지 않아요.',
      '이어서 할 작업(실행 취소 · 다시 시도)이 있으면 Snackbar를 써요.',
      '토스트 안에는 버튼을 넣지 않아요.',
    ],
  },
  'Components/Feedback/Snackbar': {
    figmaNode: '12800-1551',
    rules: [
      '방금 한 행동의 결과와 함께 실행 취소 · 다시 시도 같은 동작 1개를 제안할 때 써요.',
      '동작은 UnderlineButton(xs) 하나만 넣어요.',
      '동작이나 닫기를 누를 때 사라지고, 화면을 막지 않아요.',
      '확인이 꼭 필요한 결정은 스낵바가 아니라 Modal로 받아요. 스낵바로 대신하지 않아요.',
    ],
  },
  'Components/Feedback/Tooltip': {
    figmaNode: '12800-3533',
    rules: [
      '아이콘이나 용어의 뜻처럼 요소에 대한 짧은 설명을 보여 줄 때 써요.',
      '마우스를 올리거나 키보드로 포커스하면 뜨고, 빠지면 사라져요.',
      '텍스트만 넣어요. 링크나 버튼이 필요하면 툴팁을 쓰지 않아요.',
      '긴 설명은 size="medium"으로 줄바꿈해요.',
    ],
  },
  'Components/Feedback/Notice Banner': {
    figmaNode: '12800-6184',
    rules: [
      '입력 누락 · 권한 · 마감처럼 해결될 때까지 계속 보여야 하는 상태를 알릴 때 써요.',
      '페이지나 섹션 안, 관련 영역 위에 놓아요. 폭은 놓인 영역에 맞춰 늘어나요.',
      '새로고침해도 상태가 그대로면 다시 보여요.',
      '이름이 아직 정해지지 않은 임시 컴포넌트예요. 대체될 수 있어요.',
    ],
  },
  'Components/Field': {
    figmaNode: '12820-6812',
    choose: {
      title: '안에 넣을 입력 고르는 기준',
      lead: '받을 값에 맞는 입력을 Field 안에 넣어요.',
      items: [
        ['TextInput', '한 줄 텍스트 · 숫자 (기본)'],
        ['Select', '정해진 목록에서 고르기'],
        ['TextArea', '여러 줄 사유 · 메모'],
        ['FileInput', '파일 첨부'],
        ['Radio', '2~5개 중 하나'],
        ['Checkbox', '여러 개 고르기'],
      ],
    },
    rules: [
      '폼의 입력은 Field로 감싸요. 라벨이 필요 없는 입력(검색창 · 표 안 입력)만 Field 없이 써요.',
      '글자 위계: 라벨 14 Semibold › 설명 12 › 도움말 12. 설명은 입력 전에, 도움말은 입력 후에 읽는 문구예요.',
      'layout="horizontal"은 라벨 칸이 120px이에요. 짧은 설정 · 필터 폼에 써요.',
      '오류 문구는 supportingText 자리에 보여 줘요. 별도 문구를 따로 그리지 않아요.',
      'Field에 error · disabled를 주면 안쪽 입력에도 그대로 이어져요.',
    ],
  },
  'Components/Input/Text Input': {
    figmaNode: '12491-54905',
    choose: {
      title: '크기 고르는 기준',
      lead: '같은 줄에 놓이는 버튼과 높이를 맞춰요. 입력 sm(32)은 Button sm(32)과 짝이에요.',
      items: [
        ['xs · 28', '글자 12px · 표 · 필터처럼 촘촘한 곳'],
        ['sm · 32 (권장)', '글자 14px · 대부분의 폼'],
        ['md · 36', '글자 14px · 넓은 폼, 눈에 띄어야 하는 입력'],
      ],
    },
    rules: [
      '폼에서는 Field로 감싸요. 라벨 없는 입력칸을 폼에 두지 않아요.',
      '라벨 없이 쓰는 건 표 상단 검색, 필터 바 정도예요.',
      '도움말과 에러 메시지는 Field의 supportingText 한 곳에서만 보여 줘요. 에러는 무엇을 고치면 되는지 적어요.',
      '입력창 안에는 badge만 넣어요. 다른 요소를 넣지 않아요.',
      '값 지우기(onClear)는 disabled · readOnly에서는 보이지 않아요.',
    ],
  },
  'Components/Input/Text Area': {
    figmaNode: '12518-1408',
    choose: {
      title: '무엇을 쓸지 고르는 기준',
      lead: '줄바꿈이 필요 없으면 TextInput, 필요하면 TextArea를 써요.',
      items: [
        ['sm', '한 줄로 시작해 늘어나는 입력. 메모 · 코멘트'],
        ['md (기본)', '몇 줄 정도의 입력. 사유 · 설명'],
        ['lg', '긴 서술형 입력. 사례 경과 · 상세 설명'],
      ],
    },
    rules: [
      '글자 수 제한이 있으면 maxLength와 showCount를 함께 써요. 넘으면 error로 바꿔요.',
      '크기 조절 손잡이는 사용자가 칸을 늘릴 수 있을 때만 둬요. 고정 높이면 resizable={false}예요.',
      '라벨 · 도움말은 Field로 감싸서 붙여요.',
      '한 줄 값에는 TextArea를 쓰지 않아요.',
    ],
  },
  'Components/Input/File Input': {
    figmaNode: '12539-1909',
    rules: [
      '파일 첨부에는 FileInput을 써요. TextInput에 아이콘만 바꿔 쓰지 않아요.',
      '여러 파일이어도 높이는 늘리지 않아요. 한 줄을 넘으면 +N으로 줄여요. 첨부가 중심인 화면은 아래에 파일 목록을 따로 둬요.',
      '올리는 중에는 FileItem state="uploading", 형식 · 용량 오류는 "error"로 표시하고 이유는 Field 도움말에 적어요.',
      '개수 제한이 있으면 Field 도움말에 "최대 N개"처럼 적어요.',
      '생김새 규칙(높이 · 여백 · 색 · 상태)은 TextInput과 같아요.',
    ],
  },
  'Components/List Item': {
    figmaNode: '13356-3145',
    choose: {
      title: 'variant 고르는 기준',
      lead: '놓이는 배경과 강조 여부에 따라 골라요. 기본은 ghost예요.',
      items: [
        ['ghost', '카드 · 패널 안 기본 목록. 구분선으로 나눠요'],
        ['filled', '흰 배경 위에서 줄을 면으로 묶을 때. 구분선 끄고 gap 4~8'],
        ['outlined', '줄을 하나씩 상자로 구분할 때. 구분선 끄고 gap 4~8'],
        ['data-list="brand"', '선택 · 강조가 필요한 목록 전체. 목록을 감싼 요소에 지정'],
      ],
    },
    rules: [
      '누르면 상세로 이동하는 목록 한 줄에 써요.',
      '목록은 ListItem을 세로로 쌓아서 만들어요. 첫 줄만 separator={false}예요.',
      '중요 공지만 badge를 켜요. 첨부 파일이 있을 때만 leadingIcon(paperclip)을 켜요.',
      '상세로 이동하는 줄이면 chevron을 켜 둬요.',
    ],
  },
  'Components/Menu & Select/Select': {
    figmaNode: '12698-156025',
    rules: [
      '목록에서 하나 또는 여러 개를 고를 때 써요. 선택지가 2~5개로 적고 한눈에 보여야 하면 Radio예요.',
      '크기 · 상태는 TextInput과 같아요. 한 폼 안에서는 TextInput과 같은 size를 써요.',
      '여러 개를 고르면 첫 값만 보여 주고 나머지는 count(+N)로 보여 줘요. 칸 높이는 늘리지 않아요.',
      'readOnly는 값을 바꿀 수 없어서 ▼를 숨겨요. disabled는 ▼를 회색으로 남겨요.',
      '오류 문구는 Field의 supportingText로 보여 줘요.',
    ],
  },
  'Components/Menu & Select/Menu': {
    figmaNode: '12698-156332',
    choose: {
      title: '선택 표시 고르는 기준',
      lead: '목록이 하는 일에 따라 표시 방식을 하나만 골라요.',
      items: [
        ['selected 체크', '하나만 고르는 목록 (정렬, 단일 Select)'],
        ['Checkbox', '여러 개를 고르는 목록 (필터, 다중 선택)'],
        ['아이콘', '실행하는 동작 목록'],
        ['disabled', '지금은 고를 수 없는 항목'],
      ],
    },
    rules: [
      '트리거(Select · 버튼) 아래 4px에 놓고 너비를 트리거에 맞춰요. 기본 200, 최소 160이에요.',
      '묶음 사이에는 Separator(spacing 4)를 넣어요.',
      '항목 10개 이상이면 위에 검색(header), 여러 개 고른 뒤 한 번에 반영하면 아래 ActionBar(footer)를 둬요.',
      '단일 선택은 누르면 바로 반영되고 닫혀요. 다중 선택은 적용을 눌러야 반영돼요.',
      '메뉴 바깥을 누르거나 Esc를 누르면 닫혀요.',
    ],
  },
  'Components/Modal': {
    figmaNode: '12312-953',
    choose: {
      title: '형태 고르는 기준',
      items: [
        ['알림 · type="center"', 'status 아이콘 + 짧은 문구 + 버튼 하나'],
        ['확인 · type="center"', 'warning · error 상태 + 취소 + 삭제 같은 구체적인 문구'],
        ['입력 · type="left"', '제목 + 닫기 + 폼 + 취소 · 저장'],
        ['표 · padding="none"', '표 · 목록을 끝까지 붙일 때. 너비 560, separator 끔'],
      ],
    },
    rules: [
      '너비는 기본 400이에요. 400 · 480 · 560 중에서 고르고, 360보다 작게 줄이지 않아요.',
      '확인(primary) 버튼은 하나만 둬요. 되돌릴 수 없는 작업이면 버튼 문구를 "삭제"처럼 구체적으로 적어요.',
      '버튼은 오른쪽 정렬(row)이 기본이에요. 좁은 화면이나 문구가 길면 stack이에요.',
      '카드에는 확인 · 취소 버튼을 두지 않아요. 결정이 필요한 동작은 카드 헤더 action으로 모달을 열어요.',
      '바로 적용되는 설정(스위치)은 모달 없이 카드에서 바꿔요.',
    ],
  },
  'Components/Navigation/Header': {
    figmaNode: '13275-3666',
    rules: [
      '화면 위에 고정하고, 너비는 LNB를 뺀 나머지를 채워요.',
      '왼쪽 path에는 Breadcrumb을 넣어요.',
      '자동 로그아웃 타이머는 서버 요청이 성공할 때마다 60:00으로 돌아가요. 5분 전부터 amber로 바꾸고 안내 모달을 띄워요.',
      '회원 정보를 누르면 내 정보 모달을 열어요.',
      'Header가 없는 화면(로그인 · 비밀번호 재설정 · 권한 없음)에는 쓰지 않아요.',
    ],
  },
  'Components/Navigation/LNB': {
    figmaNode: '13276-3585',
    choose: {
      title: '항목 부품 고르는 기준',
      items: [
        ['SidebarItem', '페이지로 이동하는 메뉴. 하위는 level={2}'],
        ['SidebarTree', '하위 메뉴가 있는 1단계 메뉴'],
        ['SidebarIconItem', '접힘 상태 아이콘. 마우스를 올리면 Tooltip · Flyout'],
      ],
    },
    rules: [
      '현재 화면 메뉴만 selected예요. 하위 메뉴가 선택되면 상위 트리는 펼쳐 둬요.',
      '접힘에서 마우스를 올리면: 하위 메뉴 없음 → Tooltip(right) / 있음 → SidebarFlyout(제목 = 상위 메뉴 이름).',
      '메뉴 묶음은 컴포넌트로 만들지 않고 항목을 그때그때 넣어요.',
    ],
  },
  'Components/Pagination': {
    figmaNode: '13474-3781',
    choose: {
      title: 'type 고르는 기준',
      items: [
        ['number', '페이지 이동이 잦은 목록 · 표 아래'],
        ['compact', '좁은 영역 · 카드 · 캐러셀. 현재 / 전체만 보여요'],
      ],
    },
    rules: [
      '목록 · 표 아래에 두고 너비는 목록 · 표와 같게 맞춰요. 이동은 항상 가운데에 와요.',
      '표 · 목록 아래에 테두리가 없으면 separator를 켜요.',
      '첫 페이지면 이전, 마지막 페이지면 다음 버튼이 비활성이에요.',
      '좁으면 rowsLabel만 빼요.',
    ],
  },
  'Components/Scroll': {
    figmaNode: '12526-1133',
    rules: [
      '내용이 영역을 넘칠 때만 스크롤이 생겨요.',
      '테두리가 없는 영역(패널 · 목록 · 표)은 showLine을 켜고, 테두리가 있는 상자(TextArea 등) 안에서는 꺼요.',
      '막대 색은 scroll/thumb 토큰이에요. 직접 색을 넣지 않아요.',
    ],
  },
  'Components/Separator': {
    figmaNode: '12579-1348',
    choose: {
      title: 'spacing 고르는 기준',
      lead: '나누는 범위가 클수록 여백을 크게 줘요.',
      items: [
        ['spacing 0', '영역 경계 · 표 행 · 패널 머리처럼 바로 붙여 나눌 때'],
        ['spacing 4', '메뉴 · 드롭다운에서 항목 묶음을 나눌 때'],
        ['spacing 8', '폼 · 카드 안에서 섹션을 나눌 때'],
        ['vertical', '툴바 아이콘 묶음, 한 줄로 나열한 정보 사이'],
      ],
    },
    rules: [
      '여백은 spacing으로만 줘요. 위아래에 간격을 따로 더하지 않아요.',
      '간격만 필요하면 Separator 대신 gap을 써요.',
      '선 색은 line/normal이에요. 강조가 필요해도 색이나 두께를 바꾸지 않아요.',
      '카드 · 모달처럼 이미 테두리로 나뉜 곳 바깥에는 넣지 않아요. 안쪽을 나눌 때만 써요.',
    ],
  },
};
