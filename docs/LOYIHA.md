# portfolio-3d: egasi uchun xarita

Unutib qo'ysangiz, shu faylni o'qing. Firebase sozlash: [`FIREBASE.md`](FIREBASE.md).

## Nima bu

Shaxsiy portfolio sayti, https://abdulmajid.uz. React, 3D sahnalar va alohida `/ocean` sahifasi. Firebase Hosting'da turadi, `main` ga merge bo'lsa o'zi yangilanadi.

## Nima qayerda

| Izlayapman | Joyi |
|---|---|
| Loyihalar, tajriba, havolalar | `src/data/content.ts` |
| Ekrandagi so'zlar, uch til | `src/i18n` |
| Sahifa bo'limlari | `src/components` |
| 3D narsalar | `src/components/three` |
| Okean sahifasi | `src/features/ocean`, [`OCEAN.md`](OCEAN.md) |
| Aloqa formasi serveri | `functions/src` |
| Qidiruv uchun sarlavhalar | `src/seo.ts` |
| Rezyume PDF | `scripts/resume` |

## Bitta amalning yo'li

Sahifa ochilishi: tayyor HTML keladi (`scripts/prerender.mjs` yig'ishda yasagan) → `src/main.tsx` React'ni ulaydi → `src/App.tsx` bo'limlarni chizadi → 3D qismlar kerak bo'lgandagina yuklanadi (`src/components/three/Deferred3D.tsx`).

## Nega shunday

- **HTML oldindan tayyorlanadi:** Google matnni ko'radi, sahifa tez ochiladi
- **3D keyin yuklanadi:** kuchsiz telefon qotib qolmaydi
- **Matn bitta joyda:** bo'lim kodiga tegmasdan yangi loyiha qo'shiladi

## Ishga tushirish va tekshirish

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint && npm test && npm run build
```

## O'zim o'zgartirsam

| Nima | Qayerda |
|---|---|
| Yangi loyiha yoki ish joyi | `src/data/content.ts` |
| Tarjima | `src/i18n/uz.ts`, `src/i18n/en.ts`, `src/i18n/ru.ts`, uchalasini birga |
| Ko'nikma ikonkalari | `src/data/skillIcons.ts` |

Tartibi: yangi branch → bitta kichik o'zgarish → tekshiruv buyrug'i → commit → PR. Test yiqilsa, avval xabarini o'qing.
