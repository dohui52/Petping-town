# 펫핑타운

강원도 고성의 캠핑형 별장지 `펫핑타운` 소개 및 상담 접수 웹앱입니다.

## 배포 순서

1. Supabase에서 새 프로젝트를 만듭니다.
2. SQL Editor에 `supabase-schema.sql` 내용을 실행합니다.
3. GitHub에 이 폴더를 올리고 Vercel에서 저장소를 Import합니다.
4. Vercel Project Settings → Environment Variables에 아래 값을 추가하고 재배포합니다.
   - `SUPABASE_URL`: Supabase 프로젝트 URL
   - `SUPABASE_SERVICE_ROLE_KEY`: Supabase의 service_role 키 (절대 브라우저 코드에 넣지 않음)

문의는 `inquiries` 테이블에 저장되며 Supabase Table Editor에서 확인할 수 있습니다.
