---
layout: ../../../layouts/post.astro
title: Un script simple para ahorrar mucho tiempo
description: Un post sobre cómo crear un script simple para filtrar datos en una interfaz frontend puede ahorrar muchísimo tiempo.
dateFormatted: 4 de junio de 2024
---

![Foto del script](/portfolio/assets/images/filter-script/01.png)

## **Introducción**

Aunque mi trabajo principal está en el campo de la ingeniería mecánica como diseñador, siempre busco oportunidades para aplicar mis conocimientos de informática y mejorar la eficiencia en mi trabajo.

En este caso, la aplicación web que usamos para gestionar los pedidos de materiales para la fabricación de equipos tiene limitaciones, como la falta de herramientas para filtrar resultados de forma eficiente.

## **Algunos errores al pedir materiales**

El problema que enfrenté afectaba directamente el cálculo de los kilogramos de chapa necesarios para la compra. Esto se debía a que la tabla contenía filas con un valor de espesor igual a cero, lo que generaba errores en el cálculo del volumen y, por lo tanto, en la cantidad de material requerida.


![Foto del script](/portfolio/assets/images/filter-script/03.png)

Ante esta situación, y sin tener acceso al servidor, escribí un pequeño script (que pegué en la consola del navegador) con el que logré seleccionar la tabla que se renderiza con información del backend y filtrar los elementos de espesor cero. Esto me permitió identificar que la tabla tenía más de 6.400 filas, de las cuales 191 presentaban el error.

Comparado con revisar manualmente cada fila de la tabla, el script automatizó la tarea y redujo el tiempo invertido en más de un 90%. Esto se traduce en un ahorro de horas de trabajo que pueden destinarse a otras actividades más productivas.

Esta experiencia reafirma la importancia de pensar fuera de lo convencional y aprovechar las herramientas que tenemos a mano para resolver problemas de forma eficiente.

Podés ver cómo usé el script en [este video](/portfolio/assets/images/filter-script/video.mp4) 📽
