# aws-quiz-web

Frontend **React + TypeScript (Vite)** cho app ôn thi AWS SAA-C03.
Backend: [aws-quiz-be](https://github.com/kailearndev/aws-quiz-be).

Gồm: đăng ký/đăng nhập (chờ admin duyệt), lộ trình học 6 tuần có đánh dấu tiến độ, đọc tài liệu, quiz 65 câu, tra cứu.

## Chạy local

```bash
npm install
npm run dev        # http://localhost:5173, /api/* được proxy sang Go API ở :8080
```
Cần chạy backend trước (`make run` trong repo aws-quiz-be).

## Cấu trúc

```
src/
  api.ts                 Hàm gọi API (fetch, có kiểu)
  types.ts               Kiểu dữ liệu khớp JSON từ Go
  App.tsx                Kiểm tra phiên đăng nhập, chia tab
  components/
    AuthPage.tsx         Đăng nhập / đăng ký
    LearningPath.tsx     Lộ trình + tiến độ
    DocView.tsx          Đọc tài liệu markdown
    Quiz.tsx             Làm quiz
    Search.tsx           Tra cứu
```

## Deploy Vercel

1. Deploy backend trước, lấy domain (vd `https://aws-quiz-be.vercel.app`).
2. Sửa `destination` trong `vercel.json` thành domain đó.
3. Import repo này vào Vercel (Vercel tự nhận Vite) rồi deploy.

**Vì sao dùng rewrite thay vì gọi thẳng domain BE?** Vercel chuyển `/api/*` sang backend, nên với trình duyệt
web và API là cùng một domain: không cần cấu hình CORS, và cookie đăng nhập (HttpOnly, SameSite=Lax) vẫn hoạt động.
