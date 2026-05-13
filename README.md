# Landing Store

Template master pentru pagini one-product cu:
- landing page orientat pe conversie
- formular comandă cu plată la livrare
- dashboard comenzi la `/dashboard`
- stocare comenzi în Supabase
- deploy pe Vercel

## Ce este făcut

- `app/page.tsx` — template master de landing page
- `app/api/orders/route.ts` — salvare comandă
- `app/dashboard/page.tsx` — dashboard comenzi
- `app/api/dashboard/orders/*` — listare și update status comenzi
- `supabase/migrations/001_create_orders.sql` — SQL pentru tabelul orders

## Workflow pentru produse noi

Când îmi dai:
- pozele produsului
- numele produsului
- prețul
- descrierea / beneficiile
- eventual oferte (1+1, reducere, bonus)

Eu pot să:
1. rescriu `PRODUCT` din `app/page.tsx`
2. adaptez titlul, subtitlurile și beneficiile
3. generez mockup-uri de comentarii social-style pentru acel produs
4. schimb vizualul, CTA-urile și FAQ-ul
5. deployez o pagină nouă, separată, fără legături cu altele

## Mockup-uri comentarii social-style

Important: mockup-urile sunt elemente vizuale generate pentru pagină.
Nu sunt recenzii reale și nu trebuie prezentate ca atare.

## Dashboard

Acces: `/dashboard`
Parola implicită: valoarea din `DASHBOARD_PASSWORD`

## Env

Vezi `.env.example`

## Dev

```bash
npm install
npm run dev
```
