<p align="center">
  <img src="assets/banner.svg" width="100%" alt="sdlc-kit: quy trình 7 bước SDLC cho Claude Code">
</p>

<div align="center">

# sdlc-kit

[![stars](https://img.shields.io/github/stars/tuanntq99/sdlc-kit?style=for-the-badge&logo=github)](https://github.com/tuanntq99/sdlc-kit/stargazers)
[![last commit](https://img.shields.io/github/last-commit/tuanntq99/sdlc-kit?style=for-the-badge)](https://github.com/tuanntq99/sdlc-kit/commits/main)
[![license](https://img.shields.io/github/license/tuanntq99/sdlc-kit?style=for-the-badge)](LICENSE)
![version](https://img.shields.io/badge/version-0.3.0-4a5ae0?style=for-the-badge)
<br>
![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-d97757?style=for-the-badge)
![steps](https://img.shields.io/badge/SDLC-7_bước-2f9e6b?style=for-the-badge)
![tests](https://img.shields.io/badge/tests-41_pass-1f7a4f?style=for-the-badge)
![node](https://img.shields.io/badge/node-%E2%89%A522-339933?style=for-the-badge&logo=node.js&logoColor=white)

**Một quy trình phát triển phần mềm đủ 7 bước, cài một lần, dùng cho mọi dự án.**

Brainstorm và code ở Claude Code, whiteboard và design hiện trực quan trên claude.ai, và "xong" phải có bằng chứng nằm trong repo.

[Tính năng](#tính-năng) · [Bắt đầu nhanh](#bắt-đầu-nhanh) · [Cách hoạt động](#cách-hoạt-động) · [Thay đổi](CHANGELOG.md) · [Đóng góp](CONTRIBUTING.md)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
    <img src="assets/hero-light.svg" width="100%" alt="Ví dụ kết quả của /sdlc-next (bước hiện tại, bằng chứng còn thiếu, việc tiếp theo) và /sdlc-status (bảng các bước và dòng bằng chứng)">
  </picture>
  <br>
  <sub>Ví dụ minh họa theo đúng định dạng đầu ra của <code>/sdlc-next</code> và <code>/sdlc-status</code>.</sub>
</p>

---

## Vì sao có sdlc-kit

- **Superpowers chỉ phủ phần giữa.** Brainstorm, plan, code và review đã có skill tốt. Thiết kế tổng, triển khai và vận hành thì chưa có gì dẫn dắt, nên dễ bị bỏ qua.
- **Bản vẽ và code nằm ở hai nơi.** Whiteboard và mockup trên claude.ai dễ nhìn hơn trong terminal, nhưng không chảy về repo.
- **Mỗi session phải đọc lại cả file tiến độ dài.** sdlc-kit giữ trạng thái gọn trong một file JSON và tự tóm tắt khi mở session.
- **Các dự án rất khác nhau.** Vì vậy triển khai và vận hành là checklist câu hỏi chung, không phải mẫu cho một nền tảng cụ thể.
- **"Xong" hay chỉ là một câu trong chat.** Phần khó nhất thường để cuối, test xanh chưa chắc bắt được lỗi, finding review bị bỏ qua im lặng. sdlc-kit bắt làm phần rủi ro trước, gài lỗi để chứng minh test, ghi triage và báo cáo thành file trong repo.
- **Repo công ty không nên dính file cá nhân.** Chế độ local-only giữ mọi thứ trên máy bạn.

## Tính năng

### 🧭 Điều phối 7 bước
- **Skill `sdlc`**: xác định dự án đang ở bước nào và chuyển việc sang đúng skill. Gồm vòng dự án (kế hoạch, kiến trúc tổng, vận hành) và vòng tính năng (yêu cầu → thiết kế → phát triển → kiểm thử → triển khai).
- **Đường tắt cho thay đổi nhỏ**: sửa lỗi hoặc chỉnh nhỏ được đi thẳng vào code, chỉ cần ghi lý do vào `feature.fastPath`.
- **Dùng lại superpowers** cho brainstorm, plan, TDD, review và chốt nhánh. Thiếu superpowers thì skill báo rõ và dùng hướng dẫn rút gọn.

### 🎨 Whiteboard và design trên claude.ai
- **`sdlc-whiteboard`**: tạo sơ đồ kiến trúc, sequence và ERD trên artifact **Whiteboard**, đọc comment của bạn, và khi duyệt thì ghi bản Mermaid vào `docs/ARCHITECTURE.md`.
- **`sdlc-ui-design`**: tạo mockup trên artifact **Design** bằng token thật của dự án, rồi ghi mô tả vào `docs/DESIGN.md`.
- **Tự dò loại artifact** của tài khoản, không ghi cứng. Khi không có công cụ Artifact thì viết thẳng Mermaid vào repo.

### ✅ Checklist chung
- **`sdlc-checklists`**: bốn bộ câu hỏi cho yêu cầu phi chức năng, kiểm thử, triển khai và vận hành, khoảng 11 đến 16 câu mỗi bộ.
- Mỗi mục kết thúc là ✅, ❌ (kèm cách sửa) hoặc N/A **kèm lý do**.

### 🧪 Xong là có bằng chứng
- **Rủi ro trước**: spec có mục "Điều chưa chắc nhất", và task 1 của plan làm đúng lát đó. Làm xong ghi "giữ hướng" hoặc "đổi hướng" (tối đa 2 lần).
- **Không được hỏng**: một câu "Nếu X sai thì người dùng bỏ đi", có test riêng. Gài lỗi thật để thấy test đỏ, lưu output đỏ vào `docs/sdlc/evidence/<feature-id>/`.
- **Triage review**: mọi finding ghi nhận / bác / hoãn kèm lý do, không bỏ qua im lặng.
- **Báo cáo cuối**: `docs/sdlc/reports/<feature-id>.md` gồm kết luận, cách chạy và thử, bảng kiểm tra có bằng chứng, yêu cầu xong hay bỏ, việc tiếp theo.

### 🔒 Chế độ local-only
- **`/sdlc-start --local`** cho repo chung hoặc repo công ty: tài liệu nằm trong `docs/sdlc/`, quy tắc ghi vào `CLAUDE.local.md`, cả hai được ẩn qua `.git/info/exclude` (không đụng `.gitignore` của team).
- Whiteboard và design dùng bản local, chỉ đẩy lên claude.ai khi bạn đồng ý.

### 🔔 Hook chỉ cảnh báo
- **Khi mở session**: chèn tóm tắt dưới 10 dòng về tính năng và bước hiện tại, kèm lời nhắc nếu dự án ở chế độ local-only.
- **Khi spec vừa được duyệt**: nếu bước thiết kế chưa xong, nhắc Claude chuyển sang whiteboard và design **trước** khi viết plan, thay vì nhảy thẳng vào plan như mặc định của superpowers.
- **Khi sửa mã nguồn mà spec chưa duyệt**: nhắc một lần mỗi session cho mỗi tính năng. **Không bao giờ chặn.**
- Hook viết bằng Node nên chạy được trên Windows, macOS và Linux. Hook lỗi thì im lặng, không làm hỏng session.

### 🤝 Dùng được với Gemini (Antigravity)
- **Một repo cho cả hai**: `agy plugin install` cài thẳng từ GitHub, hook tự nhận payload của Antigravity và trả đúng định dạng.
- Quy tắc đi kèm plugin trong `rules/AGENTS.md`, nên dự án không bị ghi thêm file. Xem [khác biệt](#gemini-antigravity).

## Dành cho ai

- Người làm dự án một mình hoặc nhóm nhỏ, dùng Claude Code hằng ngày.
- Người đã quen superpowers và muốn thêm thiết kế, triển khai và vận hành.
- Người thích xem kiến trúc và giao diện trực quan trên claude.ai thay vì sơ đồ ASCII.
- Người làm dự án ngắn ở công ty, muốn nắm chắc dự án mà không để lại file trong repo chung (`--local`).

## Cài đặt

**Yêu cầu:** Claude Code bản có hỗ trợ plugin, Node 22 trở lên. Nên cài thêm [superpowers](https://github.com/obra/superpowers).

```sh
# 1. Thêm marketplace
claude plugin marketplace add tuanntq99/sdlc-kit

# 2. Cài cho mọi dự án (phạm vi user)
claude plugin install sdlc-kit@sdlc-kit --scope user

# 3. Kiểm tra
claude plugin list
```

Trong một session Claude Code cũng có thể dùng `/plugin marketplace add tuanntq99/sdlc-kit` rồi `/plugin install sdlc-kit@sdlc-kit`. Khởi động lại session để hook và skill có hiệu lực.

<details>
<summary>Cài từ thư mục local (khi phát triển plugin)</summary>

```sh
git clone https://github.com/tuanntq99/sdlc-kit.git
claude plugin marketplace add ./sdlc-kit
claude plugin install sdlc-kit@sdlc-kit --scope user
```

Sau khi sửa plugin, chạy `claude plugin marketplace update sdlc-kit` rồi mở session mới.
</details>

<details>
<summary>Cập nhật và gỡ</summary>

```sh
claude plugin marketplace update sdlc-kit   # lấy bản mới
claude plugin uninstall sdlc-kit@sdlc-kit   # gỡ plugin
claude plugin marketplace remove sdlc-kit   # gỡ marketplace
```
</details>

### Gemini (Antigravity)

Cùng một repo cài được vào Antigravity. `agy` tự chuyển plugin: 4 skill giữ nguyên, 3 lệnh thành skill (`sdlc-kit-cmd-sdlc-start`, `-next`, `-status`), hook được map sang sự kiện của Antigravity, và `rules/AGENTS.md` mang quy tắc quy trình.

```sh
agy plugin install https://github.com/tuanntq99/sdlc-kit
agy plugin validate ~/.gemini/config/plugins/sdlc-kit   # kỳ vọng: skills 7 · rules 1 · hooks 1
```

Trên Windows, lần cài đầu có thể báo `Access is denied` khi đổi tên thư mục; chạy lại lệnh là được.

| Phần | Claude Code | Antigravity |
|---|---|---|
| Skill, checklist, template, báo cáo | ✅ | ✅ |
| Lệnh `/sdlc-start`, `/sdlc-next`, `/sdlc-status` | lệnh | skill cùng tên có tiền tố `sdlc-kit-cmd-` |
| Quy tắc dự án | chèn vào `CLAUDE.md` / `CLAUDE.local.md` | đi kèm plugin (`rules/AGENTS.md`), không ghi gì vào dự án |
| Tóm tắt trạng thái đầu phiên | ✅ | ✅, kèm điều cần tránh lúc đó |
| Nhắc giữa phiên (sửa code khi spec chưa duyệt, viết plan khi chưa thiết kế) | ✅ | ❌ chỉ có ở đầu phiên: Antigravity không đưa lời nhắc của hook giữa phiên tới model |
| Whiteboard, design trên claude.ai | ✅ | ❌ dùng bản local (Mermaid, mockup HTML) |

## Bắt đầu nhanh

1. **Khởi tạo trong dự án**

   ```text
   /sdlc-start Tên dự án
   ```

   Lệnh này tạo `docs/sdlc/state.json`, `docs/sdlc/STATUS.md` và bộ khung `ROADMAP`, `ARCHITECTURE`, `DESIGN`, `RELEASE`, `RUNBOOK` trong `docs/`. Nó không ghi đè file đã có: file nào trùng thì hỏi trước.

   Repo chung hoặc repo công ty thì dùng `/sdlc-start Tên dự án --local`: mọi thứ nằm trong `docs/sdlc/` và `CLAUDE.local.md`, không vào git.

2. **Xem việc tiếp theo**

   ```text
   /sdlc-next
   ```

   ```text
   Dự án: my-app · Tính năng: v0.2-login
   Bước hiện tại: 5. Kiểm thử (in-progress)
   Còn thiếu: docs/sdlc/evidence/v0.2-login/must-not-break-red.txt, review-triage.md
   Việc tiếp theo: gài lỗi cho câu "Không được hỏng" → dùng sdlc-kit:sdlc-checklists (test)
   ```

3. **Làm theo gợi ý.** Ví dụ "vẽ kiến trúc", "làm mockup trang đăng nhập", "chạy checklist kiểm thử", "viết báo cáo tính năng". Skill tương ứng sẽ được gọi.

4. **Xem toàn cảnh**

   ```text
   /sdlc-status
   ```

   Ngoài bảng các bước, lệnh này hiện dòng bằng chứng của tính năng: kết luận lát rủi ro, output gài lỗi, số finding nhận / bác / hoãn và link báo cáo.

5. **Kết thúc tính năng.** Bước 6 chỉ xong khi có `docs/sdlc/reports/<feature-id>.md`, viết từ `templates/REPORT.md`. Mục trong `docs/RELEASE.md` link sang báo cáo này.

## Cách hoạt động

```mermaid
flowchart LR
  subgraph CC[Claude Code]
    B[Brainstorm<br/>superpowers] --> S[Spec + NFR<br/>rủi ro, không được hỏng]
    S --> P[Plan<br/>task 1 = lát rủi ro] --> C[Code + TDD] --> T[Kiểm thử<br/>gài lỗi, triage]
    T --> R[Checklist triển khai<br/>+ báo cáo] --> O[Checklist vận hành]
  end
  T -- bằng chứng --> EV[docs/sdlc/evidence/]
  R -- báo cáo --> RP[docs/sdlc/reports/]
  subgraph AI[claude.ai]
    W[Whiteboard<br/>kiến trúc, sequence, ERD]
    D[Design<br/>mockup màn hình]
  end
  S -- tạo artifact --> W
  S -- tạo artifact --> D
  W -- comment, duyệt --> M1[docs/ARCHITECTURE.md<br/>Mermaid]
  D -- comment, duyệt --> M2[docs/DESIGN.md]
  M1 --> P
  M2 --> P
  ST[(docs/sdlc/state.json)] -. hook đọc .-> CC
```

- **Một nguồn sự thật:** `docs/sdlc/state.json` ghi bước của dự án, tính năng đang làm và link artifact. Skill ghi file này, hook chỉ đọc.
- **claude.ai là nơi làm việc trực quan, repo là bản cho agent:** khi bạn duyệt bản vẽ, skill ghi bản văn bản vào repo và đánh dấu `syncedAt`. `/sdlc-next` nhắc khi bản trong repo có thể đã cũ.
- **Duyệt là duyệt tài liệu:** một bước chỉ được đánh dấu `approved` khi bạn duyệt trong chat.
- **Spec → thiết kế → plan, không nhảy cóc:** skill brainstorming của superpowers mặc định đi thẳng từ spec sang plan. `/sdlc-start` chèn vào `CLAUDE.md` của dự án (hoặc `CLAUDE.local.md` với `--local`) một quy tắc bắt làm bước 3 trước. Superpowers tự quy định CLAUDE.md đứng trên skill, nên quy tắc này thắng. Hook `PostToolUse` nhắc thêm đúng lúc spec được duyệt.
- **Xong là có file làm chứng:** lát rủi ro ghi kết luận trong plan, output đỏ khi gài lỗi và triage review nằm trong `docs/sdlc/evidence/<feature-id>/`, báo cáo nằm trong `docs/sdlc/reports/`. `/sdlc-next` kiểm các file này trên đĩa, không tin vào trạng thái ghi trong `state.json`. Hook vẫn chỉ nhắc, không chặn.
- **Local-only:** `"localOnly": true` đưa mọi tài liệu vào `docs/sdlc/`, ẩn chúng và `CLAUDE.local.md` qua `.git/info/exclude`, và giữ whiteboard/design ở bản local trừ khi bạn cho phép đẩy lên claude.ai.

<details>
<summary>Cấu trúc <code>docs/sdlc/state.json</code></summary>

```json
{
  "version": 1,
  "projectName": "my-app",
  "localOnly": false,
  "project": { "phase1": "done", "architecture": "in-progress", "operate": "todo" },
  "sourceGlobs": ["src/**", "web/**"],
  "feature": {
    "id": "v0.2-login",
    "steps": { "requirements": "approved", "design": "in-progress",
               "build": "todo", "test": "todo", "release": "todo" },
    "spec": "docs/specs/2026-11-20-login-design.md",
    "plan": null,
    "fastPath": null
  },
  "artifacts": [
    { "kind": "whiteboard", "title": "my-app – Kiến trúc",
      "url": "https://claude.ai/artifact/…", "mirror": "docs/ARCHITECTURE.md", "syncedAt": null }
  ]
}
```

Giá trị mỗi bước: `todo` · `in-progress` · `approved` · `done` · `n/a`.
</details>

### Bảy bước

| Bước | Skill | Đầu ra trong repo |
|---|---|---|
| 1. Kế hoạch | `superpowers:brainstorming` | `docs/ROADMAP.md` |
| 2. Yêu cầu | `superpowers:brainstorming`, `sdlc-checklists` (nfr) | spec có mục yêu cầu phi chức năng, "Điều chưa chắc nhất", "Không được hỏng" |
| 3. Thiết kế | `sdlc-whiteboard`, `sdlc-ui-design` | `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, link artifact |
| 4. Phát triển | `superpowers:writing-plans`, `executing-plans` / `subagent-driven-development`, TDD | plan (task 1 = lát rủi ro, có kết luận giữ / đổi hướng), code |
| 5. Kiểm thử | `superpowers:verification-before-completion`, `sdlc-checklists` (test) | kết quả test tự động và thử tay, `docs/sdlc/evidence/<id>/must-not-break-red.txt`, `review-triage.md` |
| 6. Triển khai | `sdlc-checklists` (release), `superpowers:finishing-a-development-branch` | `docs/sdlc/reports/<id>.md`, mục trong `docs/RELEASE.md` |
| 7. Vận hành | `sdlc-checklists` (operate) | `docs/RUNBOOK.md` |

Với `--local`, các file `docs/X.md` ở bảng trên nằm trong `docs/sdlc/X.md`.

## Thành phần

| Loại | Tên | Mô tả |
|---|---|---|
| Skill | `sdlc` | Điều phối 7 bước, quản lý `state.json` |
| Skill | `sdlc-whiteboard` | Kiến trúc trên Whiteboard artifact, đồng bộ về `ARCHITECTURE.md` |
| Skill | `sdlc-ui-design` | Mockup trên Design artifact, đồng bộ về `DESIGN.md` |
| Skill | `sdlc-checklists` | Checklist NFR, kiểm thử, triển khai, vận hành |
| Lệnh | `/sdlc-start [--local]` | Khởi tạo quy trình và bộ khung tài liệu; `--local` cho repo chung |
| Lệnh | `/sdlc-next` | Bước hiện tại, bằng chứng còn thiếu (kiểm trên đĩa), việc tiếp theo |
| Lệnh | `/sdlc-status` | Bảng trạng thái và dòng bằng chứng, sinh lại `STATUS.md` |
| Template | `REPORT.md` | Báo cáo cuối mỗi tính năng (bước 6) |
| Template | `REVIEW-TRIAGE.md` | Triage finding review: nhận / bác / hoãn kèm lý do (bước 5) |
| Hook | `SessionStart` | Tóm tắt trạng thái khi mở session |
| Hook | `PreToolUse` | Cảnh báo một lần khi sửa mã nguồn trước khi spec được duyệt |
| Hook | `PostToolUse` | Spec vừa duyệt mà chưa thiết kế: nhắc sang whiteboard và design trước khi viết plan |
| Rules | `rules/AGENTS.md` | Quy tắc quy trình cho Antigravity (Gemini), luôn bật khi plugin bật |

## Công nghệ

| Phần | Dùng |
|---|---|
| Định dạng | Claude Code plugin và marketplace riêng |
| Hook | Node ≥ 22, ESM, không có dependency |
| Kiểm thử | `node:test` (41 test cho ba hook, cả định dạng Claude Code lẫn Antigravity), script lint cấu trúc plugin |
| Nối claude.ai | Artifact (Whiteboard, Design), ArtifactComments |
| Quy trình nền | [superpowers](https://github.com/obra/superpowers) |

## Phát triển

```sh
npm test                       # 41 test cho ba hook (Claude Code và Antigravity)
npm run lint                   # kiểm manifest, frontmatter, template, đường dẫn hook
claude plugin validate .       # kiểm tra chính thức của Claude Code
```

```text
sdlc-kit/
├─ .claude-plugin/        plugin.json, marketplace.json
├─ skills/                sdlc, sdlc-whiteboard, sdlc-ui-design, sdlc-checklists
├─ commands/              sdlc-start, sdlc-next, sdlc-status
├─ hooks/                 hooks.json, session-start.mjs, pre-edit-warn.mjs, post-spec-approved.mjs, lib/
├─ templates/             bộ khung tài liệu, REPORT, REVIEW-TRIAGE (tiếng Việt)
├─ rules/                 AGENTS.md cho Antigravity
├─ tests/                 hooks.test.mjs, post-spec.test.mjs, antigravity.test.mjs, lint-plugin.mjs
└─ docs/                  spec và plan của chính plugin
```

Muốn sửa hoặc thêm tính năng: xem [CONTRIBUTING.md](CONTRIBUTING.md).

## Lộ trình

- [ ] Chạy thật lần đầu: chỉnh một dự án đang dở theo quy trình.
- [ ] Chạy thử `/sdlc-start --local` trên một repo công ty.
- [ ] Đọc thời điểm artifact được sửa lần cuối để phát hiện lệch chính xác hơn.
- [ ] Bộ eval cho skill (`claude plugin eval`).
- [ ] Cân nhắc script kiểm bằng chứng trước khi đánh dấu `release = done` (hiện chỉ là quy tắc cho Claude, chưa có tool chặn).

## Ủng hộ

Nếu sdlc-kit giúp được bạn, hãy cho repo một ⭐. Lỗi hoặc ý tưởng thì mở [issue](https://github.com/tuanntq99/sdlc-kit/issues).

<a href="https://star-history.com/#tuanntq99/sdlc-kit&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=tuanntq99/sdlc-kit&type=Date&theme=dark">
    <img src="https://api.star-history.com/svg?repos=tuanntq99/sdlc-kit&type=Date" width="600" alt="Biểu đồ số sao của sdlc-kit theo thời gian">
  </picture>
</a>

## Giấy phép

[MIT](LICENSE). Bạn được dùng, sửa và phân phối lại, kể cả cho mục đích thương mại, miễn là giữ lại thông báo bản quyền và giấy phép.
