# 💰 PlaniCash - Backend API

<div align="center">
  <h3>API REST para Gestión Financiera Personal</h3>
  <p>Construido con NestJS, TypeORM, PostgreSQL y Stripe</p>
  
  ![NestJS](https://img.shields.io/badge/NestJS-11.x-E0234E?style=for-the-badge&logo=nestjs)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=for-the-badge&logo=postgresql)
  ![Stripe](https://img.shields.io/badge/Stripe-Payment-635BFF?style=for-the-badge&logo=stripe)
</div>

---

> **Project overview (EN):** REST API for personal finance management, including accounts, transactions, budgets, authentication and Stripe payment integration.

## Problema y objetivos

PlaniCash es un proyecto académico colaborativo orientado a centralizar la gestión de las finanzas personales, facilitar el seguimiento de ingresos y gastos y apoyar la planificación mediante presupuestos. Este repositorio documenta el componente **Backend API** del producto.

## Ecosistema PlaniCash

| Componente | Tecnologías |
| --- | --- |
| **Backend API (este repositorio)** | NestJS, TypeORM, PostgreSQL, Stripe |
| [Mobile App](https://github.com/IngElmer10/planicash-mobile) | Flutter, Dart, Provider |
| [Web Landing Page](https://github.com/IngElmer10/planicash-web) | Angular, TypeScript, SCSS |

```mermaid
flowchart LR
    M[Mobile - Flutter] -->|REST API| A[Backend - NestJS]
    W[Website - Angular] -->|Contact form| A
    A --> D[(PostgreSQL)]
    A --> S[Stripe]
```

Arquitectura lógica del producto según la documentación de sus componentes. Proyecto desarrollado por el equipo de SW2.

## Descripción

Backend API para la aplicación de gestión financiera personal **PlaniCash**. Construido con NestJS, TypeORM, PostgreSQL y Stripe para procesamiento de pagos.

## Características

- 🔐 Autenticación JWT
- 💳 Integración con Stripe (Payment Intents API)
- 📊 Gestión de cuentas y transacciones
- 📈 Presupuestos y categorías personalizadas
- 💰 Planes de suscripción (Freemium, Estándar, Pro)
- 🤖 Sugerencias con IA
- 📧 Notificaciones por email
- 🏥 Health checks

## Tecnologías

- **Framework**: NestJS 11.x
- **Base de datos**: PostgreSQL 17
- **ORM**: TypeORM
- **Pagos**: Stripe
- **Autenticación**: JWT + Passport
- **Email**: Nodemailer

## Requisitos previos

- Node.js >= 18.x
- PostgreSQL >= 14
- npm o pnpm

## Instalación

1. Clonar el repositorio
```bash
git clone https://github.com/IngElmer10/planicash-api.git
cd planicash-api
```

2. Instalar dependencias
```bash
npm install
```

3. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
# Database
DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=postgres
DB_PASSWORD=root
DB_DATABASE=PlaniCashDB

# JWT
JWT_SECRET=tu_jwt_secret_aqui

# Stripe
STRIPE_SECRET_KEY=sk_test_tu_clave_secreta_aqui
STRIPE_WEBHOOK_SECRET=whsec_tu_webhook_secret_aqui

# Email (opcional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu-email@gmail.com
EMAIL_PASSWORD=tu-password-de-app

# Server
PORT=3000
```

4. Crear la base de datos PostgreSQL
```bash
psql -U postgres
CREATE DATABASE PlaniCashDB;
```

5. Ejecutar migraciones (las tablas se crean automáticamente con TypeORM)

## Ejecutar la aplicación

```bash
# development
npm run start

# watch mode (recomendado para desarrollo)
npm run start:dev

# production mode
npm run start:prod
```

La API estará disponible en `http://localhost:3000`

## Inicializar planes de suscripción

Después del primer inicio, ejecuta el siguiente endpoint para crear los planes predefinidos:

```bash
curl -X POST http://localhost:3000/api/plans/init
```

Esto creará los planes:
- **Freemium**: $0.00
- **Estándar**: $9.99/mes o $99.99/año
- **Pro**: $19.99/mes o $199.99/año

## API Endpoints principales

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión

### Usuarios
- `GET /api/users` - Listar usuarios
- `GET /api/users/:id` - Obtener usuario por ID
- `PATCH /api/users/:id` - Actualizar usuario

### Cuentas
- `GET /api/accounts/user/:userId` - Obtener cuentas de un usuario
- `POST /api/accounts` - Crear cuenta
- `PATCH /api/accounts/:id` - Actualizar cuenta
- `DELETE /api/accounts/:id` - Eliminar cuenta

### Transacciones
- `GET /api/transactions/account/:accountId` - Obtener transacciones de una cuenta
- `POST /api/transactions` - Crear transacción
- `PATCH /api/transactions/:id` - Actualizar transacción
- `DELETE /api/transactions/:id` - Eliminar transacción

### Planes y Pagos (Stripe)
- `GET /api/plans` - Listar planes disponibles
- `GET /api/plans/my-active-plan/:userId` - Obtener plan activo del usuario
- `POST /api/plans/init` - Inicializar planes predefinidos (solo primera vez)
- `POST /api/payments/create-payment-intent` - Crear intención de pago
- `POST /api/payments/webhook` - Webhook de Stripe (confirmar pagos)

### Categorías
- `GET /api/categories` - Listar categorías
- `POST /api/categories` - Crear categoría

### Presupuestos
- `GET /api/budgets/user/:userId` - Obtener presupuestos del usuario
- `POST /api/budgets` - Crear presupuesto
- `PATCH /api/budgets/:id` - Actualizar presupuesto

## Stripe Integration

### Configurar Webhook

1. Ir a [Stripe Dashboard](https://dashboard.stripe.com/webhooks)
2. Agregar endpoint: `https://tu-dominio.com/api/payments/webhook`
3. Eventos a escuchar:
   - `payment_intent.succeeded`
4. Copiar el Webhook Secret a `.env` como `STRIPE_WEBHOOK_SECRET`

### Flujo de pago

1. El cliente selecciona un plan y llama a `/api/payments/create-payment-intent`
2. El backend crea un Payment Intent en Stripe y retorna el `client_secret`
3. El cliente usa el Payment Sheet nativo con el `client_secret`
4. Cuando el pago es exitoso, Stripe envía un webhook a `/api/payments/webhook`
5. El backend asigna el plan al usuario automáticamente

## Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

## 🚀 Deployment

### Variables de entorno en producción

Asegúrate de configurar todas las variables de entorno necesarias en tu servicio de hosting:

```env
DB_HOST=<tu-host-de-postgresql>
DB_PORT=5432
DB_USERNAME=<usuario>
DB_PASSWORD=<contraseña-segura>
DB_DATABASE=PlaniCashDB
JWT_SECRET=<jwt-secret-super-seguro>
STRIPE_SECRET_KEY=<clave-secreta-de-produccion>
STRIPE_WEBHOOK_SECRET=<webhook-secret-de-produccion>
PORT=3000
NODE_ENV=production
```

### Opciones de hosting recomendadas

- **Railway**: Deploy automático desde GitHub
- **Render**: Free tier disponible con PostgreSQL incluido
- **DigitalOcean App Platform**: Escalable y fácil de configurar
- **AWS**: EC2 + RDS para mayor control
- **Heroku**: Deploy rápido con add-ons de PostgreSQL

### Checklist de producción

- [ ] Cambiar `JWT_SECRET` a un valor seguro y único
- [ ] Usar claves de Stripe de producción (no `sk_test_`)
- [ ] Configurar CORS para permitir solo tu dominio frontend
- [ ] Habilitar SSL/HTTPS
- [ ] Configurar webhook de Stripe con URL de producción
- [ ] Ejecutar `/api/plans/init` una vez en producción
- [ ] Configurar logs y monitoreo
- [ ] Hacer backup de la base de datos regularmente

---

## 📚 Estructura del proyecto

```
src/
├── accounts/       # Gestión de cuentas bancarias
├── ai/            # Sugerencias con IA
├── auth/          # Autenticación JWT
├── budgets/       # Presupuestos personalizados
├── categories/    # Categorías de transacciones
├── contact/       # Sistema de contacto
├── debts/         # Gestión de deudas
├── health/        # Health checks
├── payments/      # Integración con Stripe
├── plans/         # Planes de suscripción
├── transactions/  # Transacciones financieras
└── users/         # Gestión de usuarios
```

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'feat: agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

---

## 📞 Soporte

Si encuentras algún bug o tienes sugerencias:
- Abre un [Issue](../../issues)
- Contacta al equipo de desarrollo

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

---

## 👥 Autores

Desarrollado por el equipo de SW2 como proyecto de gestión financiera personal.

---

**Construido con ❤️ usando NestJS**
