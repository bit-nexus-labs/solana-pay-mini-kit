# Solana Pay Ukraine Mini Kit
## Open-Source USDC Payments & Wallet Safety Onboarding

| Field | Value |
|---|---|
| Draft version | v0.1 |
| Grant target | Solana Foundation Ukraine Grants / Superteam Ukraine |
| Requested amount | 3,500 USDG |
| Estimated timeline | 4 weeks |
| Format | Open-source web starter kit + documentation |
| Languages | Ukrainian + English |
| Tech stack | TypeScript, React, Solana Pay, Solana Web3.js |

## 1. Коротка ідея

Solana Pay Ukraine Mini Kit - це невеликий open-source starter kit, який допомагає українським фрилансерам, малому бізнесу, креаторам і початківцям-білдерам зрозуміти, як безпечно приймати USDC/SOL платежі через Solana Pay.

У першій версії проєкт включатиме mobile-friendly demo payment page, QR invoice flow, базовий приклад перевірки платежу, wallet safety checklist і документацію українською та англійською.

Мета проєкту - не побудувати повноцінний платіжний процесор. Мета - створити простий міст між технологією Solana Pay і реальними українськими користувачами, яким потрібен зрозумілий, практичний і безпечний onboarding.

## 2. Пояснення дуже простими словами

Solana Pay можна уявити як крипто-QR для оплати. Наш mini kit показує, як такий QR створити, як покупець може оплатити з гаманця, як продавець перевіряє платіж і які помилки треба уникати.

- Який гаманець потрібен?
- Як створити payment QR?
- Як прийняти USDC або SOL?
- Як зрозуміти, що платіж справді прийшов?
- Що робити, якщо гаманець не відкрився?
- Як не дати людині відправити кошти не туди?
- Що ніколи не можна підписувати або вводити?

Замість абстрактного “read the docs” користувач бачить простий шлях: ввести суму, побачити QR-код, відкрити оплату в гаманці, перевірити transaction signature і прочитати короткі правила безпеки.

## 3. Чому це потрібно

Для звичайної людини Solana Pay усе ще може виглядати технічно складно. Український фрилансер, невеликий онлайн-продавець або founder може хотіти приймати оплату в USDC, але не розуміти, як це зробити безпечно.

Також існує проблема wallet safety: користувачі часто не до кінця розуміють seed phrase, suspicious QR links, fake support, неправильні мережі, помилки адреси або незрозумілі підписи транзакцій.

Проєкт поєднує практичний payment flow з невеликим safety/onboarding модулем, щоб користувач не просто побачив кнопку оплати, а зрозумів, що відбувається і де ризики.

## 4. Цільові користувачі

### Основна аудиторія

- Українські фрилансери.
- Малі онлайн-продавці.
- Креатори та консультанти.
- Початківці founders.
- Організатори невеликих спільнот.
- Користувачі, які отримують або надсилають crypto, але не до кінця розуміють wallet risks.

### Додаткова аудиторія

- Українські Web3 builders.
- Solana ecosystem educators.
- Superteam / Kumeka community members.
- Розробники, яким потрібен простий Solana Pay reference example.

## 5. Що саме буде робити Mini Kit

### 5.1 Demo invoice page

Проста mobile-first сторінка, на якій користувач може створити demo payment request.

| Field | Example |
| --- | --- |
| Amount | 10 USDC |
| Recipient wallet | Demo wallet address |
| Payment method | Solana Pay |
| Result | QR code + payment link |

### 5.2 QR payment flow

Сторінка генерує Solana Pay QR-код. Підтримуються два сценарії:

- Desktop / tablet: продавець показує QR, покупець сканує його гаманцем.
- Mobile: покупець відкриває invoice на телефоні і натискає “Pay in Wallet”.
- Fallback: кнопка “Copy payment link”, якщо гаманець не відкрився автоматично.

### 5.3 Basic payment verification example

Mini kit пояснить, що саме треба перевіряти перед тим, як вважати оплату отриманою:

- Чи платіж прийшов на правильний wallet address?
- Чи правильний token використано?
- Чи правильна сума?
- Чи транзакція була саме в мережі Solana?
- Чи є transaction signature?
- Де користувач може самостійно перевірити транзакцію?

### 5.4 Wallet safety checklist

- Ніколи не вводити seed phrase.
- Не сканувати підозрілі QR-коди.
- Перевіряти адресу отримувача.
- Перевіряти token і network.
- Спочатку використовувати test wallet.
- Не підключати main wallet до невідомих сайтів.
- Не підписувати транзакції, які незрозумілі.
- Якщо щось виглядає терміновим або “занадто вигідним” - зупинитися.

### 5.5 Ukrainian and English documentation

Документація буде двома мовами: docs/ua/ та docs/en/.

- What is Solana Pay?
- What is USDC on Solana?
- How to accept a test payment.
- How to verify payment.
- What can go wrong.
- Wallet safety checklist.
- How to deploy the demo.
- Developer notes.

## 6. Чим цей проєкт НЕ є

Цей розділ важливий для безпеки та чесного scope.

- Не full payment processor.
- Не банк і не біржа.
- Не custody service.
- Не off-ramp provider.
- Не юридична або податкова консультація.
- Не production-ready merchant platform.
- Не wallet.
- Не сервіс, який зберігає кошти користувачів.
- Не інструмент, який просить seed phrase.

Проєкт є open-source educational starter kit, demo checkout, payment-flow example і wallet-safety onboarding resource.

## 7. Чому Solana

Solana добре підходить, бо проєкт побудований навколо Solana Pay і USDC/SOL payment flows. Це прямий use case для payments, education і developer tooling.

Проєкт допомагає зробити Solana payment experience зрозумілішим для нетехнічних користувачів і small builders.

## 8. Чому Ukraine first

Україна є першою аудиторією, бо українські crypto users часто відкривають Web3 через Telegram, communities, біржі, airdrops і практичні money-use cases. Багато користувачів активні, але їм усе ще потрібна проста safety guidance.

Проєкт буде Ukrainian-first, але не Ukraine-only. Код і англомовна документація зроблять його корисним для ширшої Solana ecosystem.

> Built from Ukraine. Tested with Ukrainian users and founders first. Open-source and reusable for the wider Solana ecosystem.

## 9. Основні deliverables

1. Open-source GitHub repository.
2. Mobile-first Solana Pay demo invoice page.
3. QR payment flow for USDC/SOL.
4. “Pay in Wallet” mobile flow.
5. Copy payment link fallback.
6. Basic payment verification example.
7. Ukrainian + English documentation.
8. Wallet safety checklist.
9. Short community demo or feedback post.

## 10. Технічний підхід

Проєкт буде написаний на TypeScript з React. Для Solana-частини використовуються Solana Pay і Solana Web3.js. Смарт-контракт у першій версії не планується.

```text
Frontend app
  -> Solana Pay payment link generation
  -> QR code / wallet deep link
  -> User wallet payment
  -> Basic transaction verification guidance
  -> Docs and safety checklist
```

```text
src/
  components/
  solana/
  payment/
  safety/
  pages/
  content/
docs/
  ua/
  en/
```

## 11. Mobile-first принцип

Demo має добре працювати на мобільних телефонах, бо багато українських користувачів відкриватимуть посилання з Telegram, X або мобільного браузера.

- QR для desktop/tablet сценарію.
- Pay in Wallet button для phone сценарію.
- Copy payment link fallback.
- Простий mobile UI.
- Великі кнопки.
- Короткі інструкції.
- UA/EN language switch.

## 12. 4-тижневий план

| Week | Focus | Deliverables |
| --- | --- | --- |
| Week 1 | Research, scope and UX | GitHub repo, finalized MVP, user scenarios, payment flow, docs structure, README draft. |
| Week 2 | Demo invoice and QR flow | React/TypeScript frontend, Solana Pay link generation, QR display, mobile Pay in Wallet, copy-link fallback. |
| Week 3 | Verification and safety | Basic verification example, UA/EN safety checklist, what-can-go-wrong section, mobile wallet flow testing. |
| Week 4 | Polish and community demo | UI/docs polish, deployment guide, public demo, community feedback, final report. |

## 13. Budget

Requested amount: 3,500 USDG.

| Area | Amount |
| --- | --- |
| Development and testing | 1,500 USDG |
| Documentation Ukrainian/English | 700 USDG |
| UX, safety module and examples | 600 USDG |
| Community demo, feedback and final report | 400 USDG |
| Maintenance buffer / fixes | 300 USDG |

## 14. Future roadmap

Ці пункти не входять у перший grant scope, але показують можливість модернізації:

- Merchant Dashboard Lite.
- Payment status list.
- Webhook / verification API examples.
- Checkout QA toolkit.
- Wallet safety simulator.
- Common error explainer.
- DAO/community payment templates.
- More wallet compatibility tests.

## 15. Ризики та mitigations

| Risk | Mitigation |
| --- | --- |
| Scope creep: проєкт може розростися в повну payment platform. | Тримати v1 тільки в межах demo checkout, QR flow, docs, verification example і safety checklist. |
| Може виглядати занадто commercial. | Позиціонувати як open-source public infrastructure, education і developer onboarding. |
| Wallet compatibility problems. | Додати fallback instructions, copy payment link і документувати tested flows. |
| Users may treat demo as production-ready. | Додати clear warnings: educational demo, not full payment processor, test with small amounts first. |
| Security misunderstandings. | Додати wallet safety checklist і “stop before signing” warnings. |

## 16. One-line public description

> Solana Pay Ukraine Mini Kit is an open-source Ukrainian-first starter kit that helps freelancers, small businesses, and builders understand how to accept USDC/SOL payments with Solana Pay safely through a mobile-friendly demo checkout, QR invoice flow, payment verification example, and wallet safety docs.

## 17. Short grant-style description

I propose to build Solana Pay Ukraine Mini Kit, a small open-source starter kit for Ukrainian users, freelancers, small businesses, and beginner builders who want to understand how to accept USDC/SOL payments with Solana Pay safely.

The MVP will include a mobile-first demo invoice page, QR payment flow, wallet deep-link flow, copy-link fallback, basic payment verification example, Ukrainian/English documentation, and wallet safety checklist.

The project is intentionally scoped as an educational and developer-onboarding public good, not a full payment processor or custody product. The first version will help users understand the payment flow, avoid common wallet mistakes, and give builders a simple reusable reference implementation.

## 18. Internal decision

- Small enough to finish.
- Useful enough to matter.
- Solana-specific enough for the grant.
- Ukrainian-first but globally reusable.
- Open-source and public-good oriented.
- Low custody and financial risk.

> Apply for 3,500 USDG / 4 weeks with Solana Pay Ukraine Mini Kit. Keep scope small. Do not promise a full payment platform. Show future roadmap only as optional next steps.
