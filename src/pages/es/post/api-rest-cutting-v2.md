---
layout: ../../../layouts/post.astro
title: "Actualización 19 de julio: Frontend para el seguimiento de corte láser"
description: Creación de interfaces simples para navegar por la aplicación.
dateFormatted: 19 de julio de 2024
---
![Frontend](/portfolio/assets/images/api-tav/05.png)
## Introducción

En el [post anterior](/portfolio/es/post/api-rest-cutting) escribí sobre el desarrollo de una API Rest con Java y el framework Spring Boot, que provee información de una base de datos SQL Server creada por un software de corte láser.

Como ya sabés, hace un tiempo que vengo trabajando mucho en esta app, y me alegra anunciar que ya tengo terminada una parte considerable de la API.

## Desarrollo del frontend
![Frontend](/portfolio/assets/images/api-tav/animacion-recorrido.gif)

Desarrollé algunas pantallas que muestran información clave para el proceso de corte, como:

* Clientes: una lista completa de los clientes para los que se están realizando cortes, con una barra de filtros.
* Espesores de chapa: muestra los espesores de chapa programados para cortar en el equipo, desglosados por cliente.
* Nesting: presenta las piezas contenidas en una chapa de metal.
* Piezas por nesting: ofrece información específica de cada pieza dentro de un nesting.

El siguiente paso es desarrollar menús para gestionar el estado de los nestings. Estas funcionalidades permitirán a los usuarios:

* Actualizar el estado de un nesting de "programado" a "cortado" (para los operadores de la máquina)
* Asignar una ubicación de almacenamiento y actualizar el estado a "almacenado" (para el personal de depósito)

## Funcionalidades futuras

Pronto la aplicación implementará un sistema robusto de gestión de usuarios con distintos roles y permisos. Esto garantizará que:

* **Control del operador de máquina:** solo los operadores de la máquina pueden actualizar el estado de un nesting de "programado" a "cortado". No podrán revertir el estado.
* **Gestión del almacenamiento:** el personal de depósito puede asignar la ubicación donde se guardan las piezas y actualizar el estado a "almacenado".

Implementar estas funcionalidades implicará desarrollar nuevos menús y pantallas en el frontend, autenticación y lógica en el backend, y agregar nuevas tablas a la base de datos para gestionar los roles de usuario, los permisos y la información relacionada.
