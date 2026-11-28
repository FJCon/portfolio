---
layout: ../../../layouts/post.astro
title: Notificaciones push desde WordPress a una app móvil
description: Cómo convertí un sitio WordPress en el backend de notificaciones push de una app React Native, con deep links y métricas de entrega.
dateFormatted: 25 de noviembre de 2026
---

![Flujo de WordPress a React Native](/portfolio/assets/images/WordPress-to-React-Native-Workflow.png)

## Introducción

Muchas apps móviles consumen su contenido de un sitio WordPress. Los editores ya trabajan ahí todos los días, entonces **¿por qué no enviar también las notificaciones push desde WordPress?**

En este artículo explico cómo lo implementé. El editor escribe una notificación en el panel de administración de WordPress, elige qué pantalla de la app debe abrir, y el backend la envía a través de Expo. Luego la app informa cuando la notificación fue recibida o abierta.

## Visión general de la arquitectura

```text
Admin de WordPress ──► Plugin de WordPress ──► Expo Push API ──► FCM / APNs ──► App móvil
       ▲                                                                           │
       └──────────────── Endpoint REST: "received" / "opened" ◄────────────────────┘
```

* **Plugin de WordPress (PHP):** página de administración, API REST, tablas en la base de datos y una tarea programada.
* **Expo Push Service:** una única API que envía tanto a Firebase (Android) como a Apple (iOS).
* **App móvil (React Native + Expo):** registra su token, maneja los toques y reporta eventos.

## Paso 1: Guardar los tokens de Expo

WordPress necesita saber a dónde enviar cada notificación. Para eso hay que implementar un método que guarde en la base de datos el **Expo push token** de cada dispositivo. Guardar el **sistema operativo** (`android` o `ios`) es opcional, pero permite ver las métricas por plataforma más adelante.

La app envía su token a un endpoint REST cuando se inicia, y de nuevo cada vez que el token cambia. Recomiendo firmar estas peticiones, para que nadie pueda registrar dispositivos falsos.

## Paso 2: El modelo de datos

Usé cuatro tablas, manteniendo separados **el estado actual** y **el historial**:

* `app_push_tokens`: el token de cada dispositivo, su plataforma y si está activo.
* `app_push_notifications`: una fila por cada notificación escrita por el editor.
* `app_push_notification_attempts`: una fila por cada dispositivo al que se envió una notificación, con la respuesta de Expo.
* `app_push_notification_events`: eventos `received` y `opened` reportados por la app.

La tabla de eventos tiene una clave única sobre `notification_id + device_id + event_type`, así que si la app envía el mismo evento dos veces, igual se cuenta una sola vez.

## Paso 3: Enviar la notificación

En el formulario de administración, un selector de **Destino** permite al editor elegir entre una **URL externa** y una **pantalla interna** de la app. Para las pantallas de detalle, un buscador encuentra la publicación por título o ID. El servidor arma un deep link y lo envía a Expo:

```json
{
  "to": "ExponentPushToken[...]",
  "title": "Nueva actividad",
  "body": "Tocá para ver los detalles",
  "data": {
    "notification_id": 987,
    "url": "myapp://agenda/789"
  }
}
```

`notification_id` se usa para las métricas, y el ID dentro de la URL es el de la publicación. Son IDs distintos, y confundirlos es un error fácil de cometer.

## Paso 4: Tickets, recibos y tokens inválidos

Expo confirma la entrega en dos etapas. Un **ticket** significa que Expo aceptó el mensaje, pero no que el teléfono lo recibió. Un **recibo** es el resultado que informan Firebase o Apple, disponible unos minutos después.

Una tarea de WP-Cron busca los recibos pendientes cada 15 minutos. Los tokens que Expo informa como `DeviceNotRegistered` se desactivan, pero se conserva su historial.

## Paso 5: Deep linking en la app

Cuando el usuario toca una notificación, la app lee `data.url` y abre la pantalla correcta, ya sea que la app esté abierta, en segundo plano o cerrada. La app solo acepta rutas conocidas e IDs válidos, espera a que la navegación esté lista e ignora los toques duplicados.

## Paso 6: Guardar las métricas en WordPress

La app reporta `received` y `opened` a un endpoint REST, y el panel de WordPress muestra los últimos 30 días con gráficos y un desglose por Android e iOS.

Si tu app está hecha con React Native y Expo, guardar las métricas en tu propia base de datos de WordPress tiene una ventaja extra: **no dependés del tiempo que Expo conserva los datos (60 días)**. El historial completo de cada notificación queda en tu sitio y podés consultarlo cuando lo necesites.

## Lecciones aprendidas

* **"Enviado" no es "entregado".** Solo un evento del dispositivo prueba que la notificación llegó.
* **Hacé los eventos idempotentes.** Las redes móviles fallan y las apps reintentan, así que habrá duplicados.
* **Validá de ambos lados.** El backend solo arma enlaces válidos, y la app solo acepta enlaces válidos.

Este proyecto me mostró que WordPress puede ser mucho más que un CMS: con un plugin a medida, funciona como un backend completo para una app móvil.

¿Qué opinás? ¿Usarías WordPress como backend de notificaciones push?
