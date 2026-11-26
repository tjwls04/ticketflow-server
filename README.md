
# TICKETFLOW

Supabase와 Express를 활용한 공연 관리 API 서버

## 기술 스택

- JavaScript
- Node.js
- Express
- Supabase
- Render

## 주요 기능

- GET /performances : 공연 목록 조회
- POST /performances : 공연 등록
- PATCH /performances/:id : 공연 수정
- DELETE /performances/:id : 공연 삭제

## 실행 방법

1. npm install
2. .env.example을 참고하여 .env 설정
3. npm start

## 보안

공연 등록, 수정, 삭제 요청에는 x-admin-key 헤더가 필요합니다.
비밀 API 키는 환경 변수로 관리합니다.
