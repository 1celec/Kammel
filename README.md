# كمّل · Kammel for Codex

> **لو ما تبي قروشة، ادخل على كمّل مباشرة من هنا 👈** [**https://kammel.surge.sh**](https://kammel.surge.sh)
>
> No setup needed. [**Open Kammel in English →**](https://kammel.surge.sh/#en)

[English guide](#english) · [MIT](LICENSE)

اختر **العربية** أو **English** من أعلى الصفحة. يحتفظ المتصفح باختيارك إذا سمح بالتخزين المحلي. أضف `#ar` أو `#en` إلى رابط الموقع لمشاركة لغة محددة. زر التنزيل داخل الصفحة يوفّر حزمة السكربت ودليلها.

كم مرة رجعت لكودكس عشان تكتب «كمل»؟ **كمّل** يساعده يتخذ القرارات البسيطة، يجرب حلًا آخر عند الفشل ويتحقق من النتيجة. اختر الطريقة اللي تناسبك.

## أسهل طريقة

افتح **[index.html](index.html)** في المتصفح. ما يحتاج تثبيت أو تسجيل دخول. اختر بطاقة السفينة «لمهمة واحدة»، اكتب النتيجة المطلوبة، ثم انسخ الطلب والصقه في كودكس. جرّب زر «جرّب مثالًا» لتشوف شكل الطلب. تقدر ترسل ملف الصفحة وحده لأي شخص، أو ترفعه كصفحة ثابتة. تعرض الساعة والتقويم توقيت جهازك. زر القمر يبدّل الوضع الليلي.

للمهمة الطويلة، جرّب خيار `/goal` إذا كان إصدارك يدعمه. قد يزيد الاستهلاك. الصفحة تجهّز النص محليًا، ويبدأ التنفيذ بعد ما ترسله لكودكس.

## لكل محادثة جديدة

من الصفحة اختر بطاقة السفينة «لكل المحادثات». أضف النص في نهاية ملف التعليمات العام. لا تستبدل ملفك الحالي. تقدر بدلًا من النسخ تستخدم الأوامر التالية بعد فك الضغط إذا عندك Node.js 20 أو أحدث. شغّلها من مجلد الحزمة.

```sh
node kammel.mjs install --ar
node kammel.mjs status
```

افتح محادثة جديدة. إذا ظهر `present (ar)` فالكتلة موجودة. لإزالتها استخدم `node kammel.mjs remove`. الإزالة تترك الملف فارغًا إذا كان يحتوي على تعليمات كمّل وحدها. إذا عدّلت الكتلة يدويًا، احذفها بنفسك بين العلامتين مع العلامتين. للتبديل بين اللغتين أزل النسخة الحالية ثم ثبّت اللغة الثانية.

تسري التعليمات على المستخدم الحالي. مسارها `~/.codex/AGENTS.md` أو `%USERPROFILE%\.codex\AGENTS.md` في ويندوز. إذا عيّنت `CODEX_HOME` فله الأولوية. المثبّت يرفض تعديل ملف متعارض أو مرتبط، ويتوقف عند وجود `AGENTS.override.md` فعّال. تعليمات المشروع قد تغيّر السلوك. ما فيه ضمان أن كل سؤال يختفي.

## الاستئناف التلقائي للمطورين

يتطلب [Codex CLI](https://developers.openai.com/codex/cli/) مستقلًا ومحدّثًا ومسجّل الدخول، وNode.js 20 أو أحدث. افتح طرفية مستقلة داخل مشروع Git تثق به. غيّر مسار السكربت في المثال إلى مكانه بعد فك الضغط. ما تحتاج تثبّت التعليمات العامة عشان تستخدم هذا الخيار.

```sh
node "/path/to/Kammel/kammel.mjs" run --ar "راجع آلية حفظ النموذج وحدد سبب التكرار"
node "/path/to/Kammel/kammel.mjs" run --ar --write --max 3 "أصلح تكرار الحفظ وأضف اختبارًا وشغّله"
```

وضع الطرفية يبدأ جلسة منفصلة مع `codex exec`. القراءة فقط هي الوضع الافتراضي لأوامر الطرفية. خيار `--write` يطلب صلاحية الكتابة في مساحة العمل. راجع تغييراتك بعد التشغيل. لا تستخدم أسرارًا في الطلب. إعدادات التكامل والخدمات المتصلة وصلاحياتها تظل مهمة.

- عند `continue` يستأنف السكربت نفس معرّف الجلسة تلقائيًا إذا أبلغ كودكس عن تقدم وخطوة باقية.
- عند `done` أو `blocked` يتوقف. لا يوافق تلقائيًا على طلبات الأذونات. إذا احتاج دخولك أو قرارك، عالج السبب بنفسك. يمكنك متابعة الجلسة يدويًا عبر `codex resume SESSION_ID`.
- الحد الافتراضي ثلاث جولات تشمل الأولى، وتقدر تختار من 1 إلى 8. يتوقف أيضًا إذا غابت الخطوة أو تكررت بنفس النص بعد توحيد المسافات وحالة الأحرف. الحد للجولات فقط. كل جولة قد تطول وتستهلك من رصيدك. للإيقاف اضغط Ctrl+C.
- السكربت يعتمد على تقرير كودكس، ولا يفحص صحة النتيجة بنفسه. لا يراقب محادثاتك الأخرى ولا يعمل في الخلفية بعد الخروج. تشغيله يستخدم اتصال كودكس المعتاد.

## English

Select **English** in the header or append `#en` to the page URL. Use `#ar` for Arabic. The browser remembers your choice when local storage is available. The download button provides the CLI and its guide.

**Kammel** helps Codex handle reversible choices, work through failures and verify results. It is an independent community tool. Pick one of these paths.

1. **One task.** Open [index.html](index.html) in a browser and choose English. Enter the outcome, preview the prompt and paste it into Codex. The page runs offline and can be shared by itself. The optional `/goal` prefix is for supported clients and may increase usage.
2. **New chats.** Append [rules.en.md](rules.en.md) to your global `AGENTS.md`, or run the installer below. Start a new chat. These instructions guide the model. Local rules and higher-priority instructions still apply.
3. **Automatic follow-up.** Use the optional CLI runner with a standalone Codex CLI. It starts a separate session, reads structured reports and resumes only that session. It does not watch existing chats.

### Install or remove preferences

Use Node.js 20+ in the extracted folder. No npm dependencies are required.

```sh
node kammel.mjs install
node kammel.mjs status
node kammel.mjs remove
```

Run the last command only to uninstall. The installer uses `$CODEX_HOME/AGENTS.md`, defaulting to `~/.codex/AGENTS.md` or `%USERPROFILE%\.codex\AGENTS.md`. It preserves existing UTF-8 text, skips duplicate installs and refuses ambiguous markers, locally edited blocks and linked files. An active global `AGENTS.override.md` takes precedence. Remove a manually changed block by hand, including its markers. Removal can leave an empty file. Remove before switching languages. Use `install --ar` for Arabic.

### Run a task

Use a current, authenticated [Codex CLI](https://developers.openai.com/codex/cli/) with structured output and resume support. In a **trusted Git repository**, replace the script path with your own. Global installation of the rules is optional.

```sh
node "/path/to/Kammel/kammel.mjs" run "Find the source of duplicate submissions"
node "/path/to/Kammel/kammel.mjs" run --write --max 3 "Fix duplicate submissions, add a test and run it"
```

The wrapper calls `codex exec` and `codex exec resume <id>` with JSON events and [a response schema](status.schema.json). The default shell sandbox is read-only. Explicit `--write` selects workspace-write. Approval requests are declined in this non-interactive run. Review configured tools and external integrations separately. Avoid secrets in arguments or command history. Codex uses its normal service, account, session storage and usage allowance. The wrapper adds no analytics.

| Exit | Meaning |
| --- | --- |
| 0 | Codex reported completion with evidence. Review the result independently. |
| 1 | Execution, configuration or response error. No automatic retry. |
| 2 | Codex reported a blocker. Resolve the issue and use `codex resume SESSION_ID` if appropriate. |
| 3 | Round cap, missing next step or repeated next-step text ignoring case and whitespace. |

The default limit is three rounds including the first. The allowed range is 1–8. Each round can take time and use tokens. Ctrl+C interrupts the foreground process. The script relies on the model's report. It does not independently certify completion, automatically grant permissions or recover from a killed process.

### Troubleshooting and testing

- On Windows, run from an independent terminal with the standalone CLI on PATH. The app's internal runtime can fail to start shell commands. Use `KAMMEL_CODEX` for an absolute path to a trusted native executable if needed.
- Run `node --test test.mjs` for offline tests. These use temporary files and simulated turns.
- Tested on Windows with Node 24 and standalone Codex CLI 0.180.0. Other systems and client versions may differ.
- To distribute the browser tool, share `index.html` alone or serve it as a static page. Keep the MIT notice in the source. To distribute the runner, share the complete folder.

[Codex instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md) · [Long-running work](https://learn.chatgpt.com/docs/long-running-work) · [MIT license](LICENSE)

The two illustrated boat buttons switch between a single task and global instructions for new chats. The calendar and clock follow your device's time. Choose the moon or sun to switch themes.

The embedded Cairo, Manrope and Short Stack fonts are distributed under the SIL Open Font License 1.1. Their copyright and license notices are included in the HTML source.
