# sdlc-kit: plugin Claude Code cho quy trình 7 bước SDLC

- Ngày: 2026-11-19
- Trạng thái: **Đã duyệt, đã triển khai v0.1.0**
- Người quyết định: chủ dự án (một người)

## 1. Mục đích và lý do

Chủ dự án muốn một quy trình phát triển **chung cho mọi dự án làm từ đầu** về sau, đủ 7 bước SDLC: kế hoạch, yêu cầu, thiết kế, phát triển, kiểm thử, triển khai, vận hành.

Hai vấn đề cần giải quyết:

1. **Brainstorm, spec và code nằm ở Claude Code, còn whiteboard và design nằm ở claude.ai.** Lý do chọn claude.ai: hình hiển thị trực quan, dễ nhìn hơn trong terminal. Hiện hai bên không nối với nhau, và design làm trong chat claude.ai không chảy về repo.
2. **Superpowers mới phủ phần giữa của SDLC** (brainstorm → plan → code → review). Ba bước thiết kế, triển khai và vận hành chưa có gì dẫn dắt. Bài đánh giá SDLC của dự án `secretary-assistant` cho thấy đúng ba chỗ này đang yếu: không có tài liệu kiến trúc tổng, không có CI/staging, không có monitoring/backup.

Dự án `secretary-assistant` đang chạy dở sẽ được chỉnh lại theo quy trình này, nhưng đó là **một dự án riêng làm sau** (xem mục 9).

## 2. Mục tiêu, không làm, phản mục tiêu

**Mục tiêu**
- Một plugin Claude Code cài một lần, dùng cho mọi dự án, bất kể nền tảng.
- Dẫn dắt đủ 7 bước. Mỗi bước có đầu ra rõ ràng nằm trong repo.
- Whiteboard và design được làm trên claude.ai bằng các loại artifact có sẵn, khởi tạo ngay từ Claude Code. Link và bản tóm tắt dạng văn bản được lưu lại trong repo.
- Dùng lại superpowers cho những bước nó đã làm tốt, không viết lại.
- Hook chỉ **cảnh báo**, không bao giờ chặn.

**Không làm**
- Không sinh CI/CD, Dockerfile hay hạ tầng cho một nền tảng cụ thể. Triển khai và vận hành chỉ là **checklist chung**, vì các dự án sau rất khác nhau.
- Không thay thế superpowers, không sao chép nội dung skill của superpowers.
- Không đồng bộ ngược tự động từ claude.ai về repo. Việc kéo nội dung về chỉ chạy khi người dùng yêu cầu.
- Không dùng DesignSync hay Claude Design bản độc lập (đóng cửa ngày 14/12/2026).

**Phản mục tiêu** (chạy đúng kỹ thuật nhưng vẫn coi là thất bại)
- Một thay đổi nhỏ cũng bị bắt đi đủ 7 bước. Phải có đường tắt cho thay đổi nhỏ.
- Cảnh báo lặp đi lặp lại đến mức người dùng tắt hook.
- Whiteboard trên claude.ai và tài liệu trong repo lệch nhau mà không ai biết.
- Tài liệu trạng thái phình to như `PROGRESS.md` hiện tại (khoảng 57k token), khiến mỗi session tốn context.

## 3. Ràng buộc

- Chạy được trên Windows (máy hiện tại là win32, có Git Bash và Node). Hook viết bằng **Node (`.mjs`)**, không viết bằng bash.
- Hook chỉ nhìn thấy lệnh gọi tool và file trên đĩa. Mọi "cửa" kiểm tra phải dựa trên một file làm bằng chứng.
- Loại artifact (Whiteboard, Design, Docs…) **tùy theo từng tài khoản**. Skill phải tự dò bằng `Artifact action:"list", scope:"types"`, không ghi cứng `type_url`.
- Có thể có session không có công cụ Artifact (ví dụ chạy CI hoặc không đăng nhập). Khi đó phải có đường lui.
- Gói Free của claude.ai giới hạn connector. Không phụ thuộc vào custom connector.

## 4. Các cách đã cân nhắc

| Cách | Mô tả | Đánh đổi |
|---|---|---|
| A. Skill điều phối và vài skill nhỏ | Skill `sdlc` toàn cục, cộng skill whiteboard/design và checklist | Gọn, nhưng không có gì nhắc khi bỏ bước |
| B. Bộ khung tài liệu và CLAUDE.md mẫu | Copy vào mỗi dự án | Đơn giản nhất, nhưng các bản copy lệch nhau dần và bước thiết kế dễ bị bỏ |
| **C. Plugin đầy đủ (đã chọn)** | Skill, lệnh, hook cảnh báo, bộ khung tài liệu và marketplace | Tốn công làm và bảo trì hơn, đổi lại cài một lần, cập nhật tập trung và có nhắc nhở |

Chủ dự án chọn **C** vì cần dùng lâu dài cho các dự án sau. Hook để ở chế độ **chỉ cảnh báo**, cũng do chủ dự án chọn.

## 5. Thiết kế

### 5.1 Cấu trúc plugin

Theo mẫu của superpowers 7.0.2 đang cài trên máy:

```
sdlc-kit/
├─ .claude-plugin/
│  ├─ plugin.json            # name: sdlc-kit, version, description
│  └─ marketplace.json       # marketplace một plugin, để /plugin marketplace add
├─ skills/
│  ├─ sdlc/                  # điều phối: biết đang ở bước nào, gọi skill phù hợp
│  │  └─ SKILL.md
│  ├─ sdlc-whiteboard/       # bước 3: kiến trúc, sequence, ERD trên Whiteboard artifact
│  │  └─ SKILL.md
│  ├─ sdlc-ui-design/        # bước 3: mockup trên Design artifact
│  │  └─ SKILL.md
│  └─ sdlc-checklists/       # yêu cầu phi chức năng, kiểm thử, triển khai, vận hành
│     ├─ SKILL.md
│     └─ references/{nfr,test,release,operate}.md
├─ commands/
│  ├─ sdlc-start.md          # tạo bộ khung tài liệu và file trạng thái
│  ├─ sdlc-next.md           # bước hiện tại, còn thiếu gì, làm gì tiếp
│  └─ sdlc-status.md         # bảng 7 bước của dự án và của tính năng đang làm
├─ hooks/
│  ├─ hooks.json
│  ├─ session-start.mjs
│  └─ pre-edit-warn.mjs
├─ templates/                # bộ khung tài liệu cho dự án mới (tiếng Việt)
└─ docs/specs/               # tài liệu này
```

### 5.2 Hai vòng: dự án và tính năng

7 bước không chạy thẳng một lần. Chúng chia thành hai vòng:

- **Vòng dự án** (một lần, cập nhật khi cần): bước 1 Kế hoạch, bước 3 phần kiến trúc tổng, bước 7 Vận hành.
- **Vòng tính năng** (lặp cho mỗi tính năng hoặc version): bước 2 Yêu cầu → 3 Thiết kế (phần của tính năng) → 4 Phát triển → 5 Kiểm thử → 6 Triển khai.

**Đường tắt cho thay đổi nhỏ:** sửa lỗi hay chỉnh nhỏ được đi thẳng vào bước 4, với một ghi chú ngắn ghi lý do. Bước 3 được đánh dấu "không áp dụng" khi tính năng không có giao diện hoặc không đổi kiến trúc.

### 5.3 File trạng thái

`docs/sdlc/state.json` được commit cùng repo. Đây là nguồn mà hook và lệnh đọc. Con người đọc `docs/sdlc/STATUS.md`, file này do `/sdlc-status` sinh lại từ `state.json`.

```json
{
  "version": 1,
  "project": { "phase1": "done", "architecture": "in-progress", "operate": "todo" },
  "sourceGlobs": ["src/**", "worker/**", "web/**", "modules/**"],
  "feature": {
    "id": "v0.0.11-observability",
    "steps": { "requirements": "approved", "design": "n/a", "build": "in-progress",
               "test": "todo", "release": "todo" },
    "spec": "docs/specs/2026-11-20-observability-design.md",
    "plan": "docs/plans/2026-11-20-observability.md",
    "fastPath": null
  },
  "artifacts": [
    { "kind": "whiteboard", "title": "Kiến trúc tổng", "url": "https://claude.ai/artifact/…",
      "mirror": "docs/ARCHITECTURE.md", "syncedAt": "2026-11-20" }
  ]
}
```

Giá trị bước: `todo | in-progress | approved | done | n/a`. Bước chỉ được chuyển sang `approved` khi chủ dự án duyệt trong chat. Skill ghi trạng thái, hook không bao giờ ghi.

### 5.4 Bảy bước: dùng gì, ra gì

| Bước | Skill / công cụ | Đầu ra trong repo | Bằng chứng để coi là xong |
|---|---|---|---|
| 1. Kế hoạch | `superpowers:brainstorming` | `docs/ROADMAP.md` (mục tiêu, không làm, thứ tự) | `project.phase1 = done` |
| 2. Yêu cầu | `superpowers:brainstorming` và `sdlc-checklists/nfr` | spec của tính năng, có mục NFR | spec có dòng `Trạng thái: Đã duyệt` |
| 3. Thiết kế | `sdlc-whiteboard`, `sdlc-ui-design` | `docs/ARCHITECTURE.md`, `docs/DESIGN.md` và link artifact | `artifacts[]` có link, bản tóm tắt cập nhật |
| 4. Phát triển | `superpowers:writing-plans`, `executing-plans` / `subagent-driven-development`, `test-driven-development` | plan, code | các task trong plan đã tick |
| 5. Kiểm thử | `superpowers:verification-before-completion` và `sdlc-checklists/test` | mục kiểm thử trong plan, gồm cả test tay | test tự động sạch, test tay đã ghi kết quả |
| 6. Triển khai | `sdlc-checklists/release`, `superpowers:finishing-a-development-branch` | `docs/RELEASE.md` (mỗi bản phát hành một mục) | checklist release đã đi hết, có cách rollback |
| 7. Vận hành | `sdlc-checklists/operate` | `docs/RUNBOOK.md` | log, cảnh báo, backup, cập nhật dependency đều đã có câu trả lời |

Checklist triển khai và vận hành là **câu hỏi chung**, không gắn với nền tảng nào. Ví dụ: "Có CI chạy test khi mở PR chưa?", "Có môi trường thử trước khi lên bản thật chưa?", "Rollback thế nào?", "Lỗi xem ở đâu?", "Dữ liệu sao lưu ở đâu, khôi phục đã thử chưa?". Mục nào không áp dụng thì ghi lý do, không được bỏ trống.

### 5.5 Nối Claude Code với claude.ai

Hai bên không chạy song song mà nối qua artifact:

1. **Tạo:** `sdlc-whiteboard` và `sdlc-ui-design` dò loại artifact của tài khoản, rồi tạo artifact mới từ loại **Whiteboard** hoặc **Design** với tiêu đề có tên dự án và bước. Lúc khảo sát (19/11/2026), tài khoản này có các loại Whiteboard, Design, Design System, Docs, Slides, Sheets và Data.
2. **Ghi link:** thêm vào `state.json → artifacts[]` và vào đầu file tóm tắt tương ứng.
3. **Góp ý:** chủ dự án xem, kéo thả và comment trên claude.ai. Khi được yêu cầu, skill đọc comment bằng `ArtifactComments` và đọc nội dung bằng `Artifact action:"read"`, sửa, rồi trả lời hoặc đóng thread.
4. **Kéo về repo:** khi chủ dự án duyệt, skill viết bản tóm tắt dạng văn bản vào repo: Mermaid trong `ARCHITECTURE.md` cho kiến trúc, mô tả màn hình và token trong `DESIGN.md` cho UI. Đồng thời cập nhật `syncedAt`. Repo là bản chính để agent đọc, claude.ai là nơi làm việc trực quan.
5. **Chống lệch:** `/sdlc-next` so `syncedAt` với thời điểm artifact được sửa lần cuối, nếu đọc được, và nhắc khi artifact mới hơn bản tóm tắt.
6. **Thiết kế cũ trong chat claude.ai:** nếu chủ dự án đưa link artifact, skill đọc và nhập vào như bước 4. Chỉ dùng Claude in Chrome khi không có link, và chỉ khi được yêu cầu.
7. **Đường lui khi không có Artifact:** viết thẳng Mermaid vào repo và ghi `"url": null` kèm lý do.

Với dự án có codebase sẵn, `sdlc-ui-design` đọc token màu và font của dự án trước, rồi dùng design system mặc định của tài khoản nếu có.

### 5.6 Lệnh

- **`/sdlc-start`**: hỏi tên dự án và thư mục mã nguồn, tạo `docs/sdlc/state.json`, `STATUS.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RELEASE.md`, `RUNBOOK.md` từ `templates/`. Thêm một đoạn ngắn vào `CLAUDE.md` của dự án trỏ tới quy trình. Không ghi đè file đã có: file nào trùng thì hỏi trước.
- **`/sdlc-next`**: đọc `state.json`, in bước hiện tại, liệt kê bằng chứng còn thiếu và gợi ý đúng một việc tiếp theo kèm skill sẽ dùng.
- **`/sdlc-status`**: sinh lại `STATUS.md` và in bảng 7 bước.

### 5.7 Hook (chỉ cảnh báo)

- **SessionStart** (`startup|clear|compact`): nếu repo có `docs/sdlc/state.json`, chèn một đoạn ngữ cảnh dưới 10 dòng gồm tính năng đang làm, bước hiện tại và việc tiếp theo. Nếu không có file thì không làm gì. Đoạn này thay cho việc đọc cả file trạng thái dài.
- **PreToolUse** trên `Write|Edit|MultiEdit|NotebookEdit`: nếu đường dẫn khớp `sourceGlobs` và tính năng hiện tại chưa có spec `approved` (và không đi đường tắt), trả về **cảnh báo** cho model, không từ chối lệnh. Mỗi session chỉ cảnh báo **một lần** cho mỗi tính năng (ghi dấu vào thư mục tạm của hệ điều hành) để tránh làm phiền.
- **PostToolUse** trên `Write|Edit|MultiEdit` (thêm ở 0.1.1): nếu file vừa ghi là spec (`feature.spec`, hoặc `.md` trong `docs/**/specs/`), có dòng `Trạng thái: Đã duyệt`, và `feature.steps.design` chưa là `done`/`approved`/`n/a` (và không đi đường tắt), thì nhắc làm bước 3 trước khi gọi `superpowers:writing-plans`. Mỗi session chỉ nhắc một lần cho mỗi tính năng. Lý do: `superpowers:brainstorming` mặc định chuyển thẳng sang `writing-plans`. Quy tắc tương ứng nằm trong `templates/CLAUDE-snippet.md`, vì CLAUDE.md đứng trên skill.
- Hook lỗi (JSON hỏng, thiếu file) thì lặng lẽ bỏ qua và thoát với mã 0. Hook không bao giờ được làm hỏng session.

### 5.8 Phụ thuộc vào superpowers

Skill `sdlc` kiểm tra các skill superpowers cần dùng có trong danh sách hay không. Nếu thiếu, nó báo rõ tên skill thiếu và cách cài, rồi làm tiếp bằng hướng dẫn rút gọn ghi sẵn trong `sdlc/SKILL.md`. Plugin không sao chép nội dung của superpowers.

### 5.9 Ngôn ngữ

- Nội dung `SKILL.md` và lệnh viết bằng tiếng Anh, vì model đọc và để thống nhất với superpowers.
- Bộ khung tài liệu, checklist và mọi thông điệp hiện cho người dùng viết bằng **tiếng Việt**.
- Code hook và tên biến viết bằng tiếng Anh.

### 5.10 Phân phối

- Repo riêng `sdlc-kit` (git), có `marketplace.json` trỏ tới chính nó.
- Cài trên máy: `/plugin marketplace add <đường dẫn hoặc repo GitHub>`, rồi `/plugin install sdlc-kit`.
- Dùng semver trong `plugin.json` và ghi `CHANGELOG.md`.

## 6. Kiểm thử plugin

- Unit test cho hai hook bằng `node --test`: có hoặc không có `state.json`, đường dẫn khớp hoặc không khớp `sourceGlobs`, spec đã hoặc chưa duyệt, chỉ cảnh báo một lần, JSON hỏng.
- Một dự án mẫu trống để chạy thử `/sdlc-start` → `/sdlc-next` qua đủ 7 bước bằng tay.
- Chạy thử thật đầu tiên là việc chỉnh lại `secretary-assistant` (mục 9).

## 7. Những gì đã chốt

- Đóng gói dạng plugin (C), hook chỉ cảnh báo, triển khai và vận hành là checklist chung: chủ dự án quyết định.
- Whiteboard và design dùng loại artifact Whiteboard và Design trên claude.ai, repo giữ bản tóm tắt văn bản: chủ dự án đồng ý hướng nối qua artifact.

**Các lựa chọn do tôi tự quyết** (chủ dự án có thể sửa khi đọc):
- Tên `sdlc-kit`, đặt tại `d:\WorkSpace\Liam\card-5\sdlc-kit`.
- Hai vòng dự án và tính năng, cùng đường tắt cho thay đổi nhỏ.
- File trạng thái `docs/sdlc/state.json` là JSON thay vì Markdown, để hook đọc chắc chắn.
- Hook viết bằng Node, cảnh báo một lần mỗi session cho mỗi tính năng.
- Ngôn ngữ như mục 5.9.

## 8. Để lại cho người xây

- **Kiểm lại định dạng đầu ra của hook PreToolUse** ở bản Claude Code đang dùng: cách trả thông điệp cảnh báo cho model mà không từ chối lệnh (`hookSpecificOutput.additionalContext` hay một trường tương đương). Không được dùng `permissionDecision: "deny"`.
- Cách gọi Node trong `hooks.json` để chạy được cả trên Windows và Unix (tham khảo mục `command`/`powershell` trong `hooks.json` của superpowers).
- Cách khớp glob trong hook mà không thêm dependency, ví dụ tự viết bộ khớp nhỏ hoặc dùng `path.matchesGlob` nếu bản Node có hỗ trợ.
- Nội dung chi tiết của từng checklist, mỗi checklist khoảng 10 đến 20 câu hỏi.
- Có đọc được thời điểm artifact được sửa lần cuối hay không. Nếu không đọc được thì `/sdlc-next` chỉ nhắc theo `syncedAt` quá N ngày.

## 9. Việc tiếp theo, ngoài phạm vi tài liệu này

Chỉnh lại `secretary-assistant` theo quy trình là một đợt brainstorm riêng, làm sau khi plugin chạy được. Dự kiến gồm: tạo `state.json` từ `PROGRESS.md`, tách phần nhật ký cũ của `PROGRESS.md` ra file lưu trữ, nhập hai artifact "Kiến trúc AI Assistant cá nhân" và "AI Assistant – Dashboard UI" từ chat claude.ai, viết `ARCHITECTURE.md`, rồi đi qua checklist triển khai và vận hành để lấp ba chỗ yếu đã nêu.
