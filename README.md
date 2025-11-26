# Mini Notion Clone

> Notion 스타일의 페이지/블록 구조를 구현하는  
> **풀스택 학습용 노트/문서 관리 서비스**입니다.

---

## 🎯 프로젝트 목표 (Project Goal)

- 컴포넌트 기반 아키텍처와 상태 관리 설계 연습
- 인증/CRUD/리스트-디테일 구조를 가진 **실제 서비스 수준**의 SPA 설계
- Supabase 또는 직접 만든 API와 연동하여  
  **프론트 + 백엔드 흐름**을 모두 경험하는 것이 목표입니다.

---

## 🛠 기술 스택 (Tech Stack)

- **Frontend**: React / Next.js / TypeScript
- **State Management**: Zustand (전역 상태), React Context (테마/환경)
- **Backend**: Supabase (Auth + DB) 또는 직접 구현 API
- **Styling**: Tailwind CSS
- **Etc**: React Hook Form, Zod 등 필요시 추가

---

## 🧩 핵심 기능 (MVP)

- 워크스페이스 & 페이지 리스트
- 페이지 생성/수정/삭제
- 기본 텍스트 블록 편집
- 반응형 레이아웃 (모바일 Sidebar 토글 등)

---

## 🚀 Getting Started

```bash
npm install
npm run dev
환경 변수 예시:
```

## 🔐 환경변수 설정 (Environment Variables)

#### .env.local

`.env.local` 파일을 프로젝트 루트에 생성하고 아래 환경변수를 설정해야 합니다.

```bash
# 현재 개발중이므로 PUBLIC 유지
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## 📌 개발 체크 리스트
- 기본 페이지 CRUD
- 블록 구조 확장 (텍스트, 체크리스트 등)
- 드래그 앤 드롭 정렬
- 공유/권한 시스템
