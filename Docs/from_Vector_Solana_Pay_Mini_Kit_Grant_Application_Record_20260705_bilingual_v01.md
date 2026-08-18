# Solana Pay Mini Kit — Grant Application Record / Запис грантової заявки

**Date / Дата:** 2026-07-05  
**Version / Версія:** v01  
**Purpose / Призначення:** record of the texts used in the Superteam Ukraine / Solana Foundation grant form, with Ukrainian translation.  

## 1. Quick Summary / Коротке резюме

**Project Title:** Solana Pay Mini Kit  
**Назва проєкту:** Solana Pay Mini Kit

**One-Liner Description:** Ukrainian-first open-source starter kit for safe USDC/SOL payments with Solana Pay.  
**Опис одним реченням:** Ukrainian-first open-source starter kit для безпечних USDC/SOL payments через Solana Pay.

**Grant Amount:** 3,500 USDG  
**Сума гранту:** 3,500 USDG

**Telegram:** t.me/morning_lines  
**Telegram:** t.me/morning_lines

**Solana Wallet Address:** Entered in the form. Not repeated in this document for privacy/security.  
**Solana Wallet Address:** Внесена у форму. Не дублюється в цьому документі з міркувань приватності/безпеки.

**Deadline:** August 9, 2026 — verify against the final submitted form if you selected another date.  
**Дедлайн:** 9 серпня 2026 — звірити з фінальною формою, якщо була вибрана інша дата.

**Personal X Profile:** x.com/Rosomaxa_solo  
**X профіль:** x.com/Rosomaxa_solo

**GitHub Profile:** github.com/bit-nexus-labs  
**GitHub профіль:** github.com/bit-nexus-labs

## 2. Project Details / Деталі проєкту

### EN
Solana Pay is a powerful payment protocol, but for many non-technical users, freelancers, small businesses, and beginner builders it is still difficult to understand how to safely accept USDC/SOL payments, generate a payment request, verify that a payment arrived, and avoid common wallet mistakes.

I want to build Solana Pay Mini Kit — a small open-source, mobile-first starter kit for Ukrainian users and builders. The MVP will include a demo invoice page, Solana Pay QR payment flow, “Pay in Wallet” mobile flow, copy-link fallback, basic payment verification example, and Ukrainian/English documentation.

The project is intentionally scoped as an educational and developer-onboarding public good, not a full payment processor, custody service, or off-ramp provider. It will help users understand the payment flow safely and give builders a simple reusable reference implementation.

### UA
Solana Pay — це потужний платіжний протокол, але для багатьох нетехнічних користувачів, фрилансерів, малих бізнесів і початківців-білдерів все ще складно зрозуміти, як безпечно приймати платежі в USDC/SOL, створювати платіжний запит, перевіряти, що платіж справді надійшов, і уникати типових помилок із гаманцями.

Я хочу створити Solana Pay Mini Kit — невеликий open-source, mobile-first стартовий набір для українських користувачів і білдерів. MVP включатиме demo invoice page, Solana Pay QR payment flow, мобільний сценарій “Pay in Wallet”, fallback “copy link”, базовий приклад перевірки платежу та документацію українською й англійською.

Проєкт навмисно обмежений як освітній і developer-onboarding public good, а не як повноцінний payment processor, custody service або off-ramp provider. Він допоможе користувачам безпечно зрозуміти payment flow, а білдерам дасть простий reusable reference implementation.

## 3. Proof of Work / Доказ досвіду

### EN
GitHub: https://github.com/bit-nexus-labs/nexus-vector-mantle
Demo: https://bit-nexus-labs.github.io/nexus-vector-mantle/frontend/

I recently built Nexus Vector, a verifiable AI risk agent for crypto trading with an on-chain proof layer on Mantle Network. The project includes live trading logic, SHA-256 decision verification, Telegram control panel, risk management module, SQLite recovery/state machine, open-source documentation, and verified demo cases. This experience is directly relevant to building clear open-source crypto tooling and documentation for non-technical users.

### UA
GitHub: https://github.com/bit-nexus-labs/nexus-vector-mantle
Demo: https://bit-nexus-labs.github.io/nexus-vector-mantle/frontend/

Нещодавно я створила Nexus Vector — верифікований AI risk agent для крипто-трейдингу з on-chain proof layer у Mantle Network. Проєкт включає live trading logic, SHA-256 decision verification, Telegram control panel, risk management module, SQLite recovery/state machine, open-source documentation і verified demo cases. Цей досвід напряму релевантний для створення зрозумілого open-source crypto tooling і документації для нетехнічних користувачів.

## 4. Goals and Milestones / Цілі та мілстоуни

### EN
Goal: build and publish Solana Pay Mini Kit — an open-source, mobile-first starter kit that helps Ukrainian users, freelancers, small businesses, and beginner builders understand and test USDC/SOL payments with Solana Pay safely.

Milestones:
1. Week 1 — Research and initial structure
- create the GitHub repository;
- define the initial MVP scope;
- draft user scenarios for freelancers, small businesses, and beginner builders;
- prepare the payment flow sketch and documentation outline.

2. Week 2 — Demo invoice and QR flow
- build the React/TypeScript demo invoice page;
- generate a Solana Pay payment link;
- display a QR code;
- add “Pay in Wallet” mobile flow;
- add copy payment link fallback.

3. Week 3 — Verification and safety
- add a basic payment verification example using transaction signature / Solana RPC / explorer-style checks;
- write Ukrainian and English wallet safety checklists;
- document common mistakes and “what can go wrong” scenarios.

4. Week 4 — Polish, docs and community demo
- improve UI and mobile experience;
- finalize Ukrainian and English documentation;
- publish the open-source repository and demo;
- share the project with the Superteam/Kumeka community and collect feedback.

### UA
Мета: створити та опублікувати Solana Pay Mini Kit — open-source, mobile-first стартовий набір, який допомагає українським користувачам, фрилансерам, малим бізнесам і початківцям-білдерам безпечно зрозуміти й протестувати USDC/SOL payments через Solana Pay.

Мілстоуни:
1. Тиждень 1 — Research and initial structure
- створити GitHub repository;
- визначити початковий MVP scope;
- підготувати draft user scenarios для freelancers, small businesses і beginner builders;
- підготувати payment flow sketch і documentation outline.

2. Тиждень 2 — Demo invoice and QR flow
- створити React/TypeScript demo invoice page;
- генерувати Solana Pay payment link;
- показувати QR code;
- додати мобільний flow “Pay in Wallet”;
- додати fallback “copy payment link”.

3. Тиждень 3 — Verification and safety
- додати базовий приклад перевірки платежу через transaction signature / Solana RPC / explorer-style checks;
- написати український і англійський wallet safety checklist;
- задокументувати common mistakes і сценарії “what can go wrong”.

4. Тиждень 4 — Polish, docs and community demo
- покращити UI і mobile experience;
- фіналізувати українську й англійську документацію;
- опублікувати open-source repository і demo;
- поділитися проєктом із Superteam/Kumeka community та зібрати feedback.

## 5. Primary KPI / Основний показник успіху

### EN
The project will be considered successful if, by the deadline, there is a public open-source GitHub repository and a working mobile-first demo that can generate a Solana Pay USDC/SOL payment request, show a QR code, provide a wallet payment link, and include Ukrainian/English documentation with a wallet safety checklist and payment verification guidance.

Primary KPI:
- 1 public GitHub repository;
- 1 working deployed demo invoice page;
- 1 Solana Pay QR/payment-link flow;
- Ukrainian and English documentation;
- wallet safety checklist;
- basic payment verification example;
- at least 1 public community update or demo post.

### UA
Проєкт вважатиметься успішним, якщо до дедлайну буде публічний open-source GitHub repository і робоче mobile-first demo, яке може генерувати Solana Pay USDC/SOL payment request, показувати QR code, давати wallet payment link і містити українську/англійську документацію з wallet safety checklist та payment verification guidance.

Primary KPI:
- 1 публічний GitHub repository;
- 1 робоча deployed demo invoice page;
- 1 Solana Pay QR/payment-link flow;
- українська й англійська документація;
- wallet safety checklist;
- базовий приклад payment verification;
- щонайменше 1 публічний community update або demo post.

## 6. What is NOT promised / Що НЕ обіцяно

### EN
This grant does not promise a full payment processor, custody service, off-ramp provider, legal/tax advice, production-grade merchant platform, wallet, or smart contract. For v1, no smart contract is planned. Payment verification is handled off-chain through transaction signature lookup and Solana RPC / explorer-style checks.

### UA
Цей грант не обіцяє повноцінний payment processor, custody service, off-ramp provider, юридичну/податкову консультацію, production-grade merchant platform, wallet або smart contract. Для v1 smart contract не планується. Перевірка платежу виконується off-chain через transaction signature lookup і Solana RPC / explorer-style checks.

## 7. Submission Checkboxes / Галочки у формі

### EN
- I acknowledge that to receive grant funding, I may need to send proofs of milestone completion and outcomes that reflect the application and grant listing.
- I understand that sponsors may not be able to send individual feedback to applicants.

### UA
- Я розумію, що для отримання грантового фінансування може знадобитися надіслати докази виконання мілстоунів і результатів, які відповідають заявці та умовам гранту.
- Я розумію, що спонсори можуть не надсилати індивідуальний feedback заявникам.
