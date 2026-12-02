# ChillRBL

ChillRBL là giao diện desktop Windows cho các action shop đã được allowlist. Ứng dụng không thực thi mã tùy ý từ URL.

## Tải và chạy Windows

Hãy tải file **ChillRBL-Windows-Portable.zip** trong GitHub Releases, giải nén toàn bộ thư mục rồi chạy `START-ChillRBL.bat` hoặc `ChillRBL.exe`. Không tách riêng `ChillRBL.exe` khỏi thư mục vì Electron cần các file runtime nằm cạnh nó, đặc biệt là `icudtl.dat`, `resources.pak` và thư mục `resources`.

Nếu thấy lỗi `icu_util.cc(223) Invalid file descriptor to ICU data received`, hãy xóa thư mục cũ, tải lại ZIP và giải nén lại bằng Windows Explorer hoặc 7-Zip. Không chạy file `.exe` khi vẫn còn nằm trong cửa sổ ZIP và không tải file `.exe` đơn lẻ.

## Phát triển

```bash
npm install
npm run dev
npm run build
```

Mã nguồn nằm trong `src/`; entrypoint Electron nằm ở `electron/main.cjs`.
