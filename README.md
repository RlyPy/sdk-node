# RollyPay Node.js SDK

Официальная Node.js библиотека для интеграции с платежной системой [RollyPay](https://rollypay.io).

**RollyPay** — это современная платежная система для приема платежей в интернете.

Разработчики: [Rolly.pro](https://rolly.pro)

## Установка

Установите библиотеку через npm:

```bash
npm install rollypay-sdk
```

## Использование

```typescript
import RollyPayClient from 'rollypay-sdk';

// Инициализация
const client = new RollyPayClient('ваш_api_ключ');

async function main() {
  try {
    // Создание платежа
    const payment = await client.payments.create({
      amount: '100.00',
      order_id: 'order_123',
      payment_currency: 'RUB',
      description: 'Test payment',
      redirect_url: 'https://example.com/success'
    });
    
    console.log('Payment created:', payment);
    
    // Получение информации о платеже
    const info = await client.payments.get(payment.payment_id);
    console.log('Payment info:', info);
    
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
```
