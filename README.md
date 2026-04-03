# Практична робота 4

Рішення для `Practice 4: Manual HTTP Router` з пакета `eu-node-basics-workshop`.

## Як запустити

```bash
node solution.js 3000
```

## Як перевірити

```bash
npx eu-node-basics-workshop
```

В інтерактивному меню оберіть `Practice 4 (Manual HTTP Router)`, відкрийте вправу та виконайте `Verify` для `solution.js`.

## Що виконано

- `GET /` -> `Welcome to Manual HTTP Router`
- `GET /time` -> JSON з поточним ISO-часом
- `GET /echo?msg=hello` -> повертає значення `msg`
- `GET /sum?a=2&b=5` -> JSON із сумою або `400` для невалідних чисел
- `404` JSON-відповідь для всіх інших маршрутів або методів

## Приклади

```bash
curl http://localhost:3000/
curl http://localhost:3000/time
curl "http://localhost:3000/echo?msg=hello"
curl "http://localhost:3000/sum?a=2&b=5"
curl http://localhost:3000/nope
```
