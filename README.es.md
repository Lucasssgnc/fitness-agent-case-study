# Fitness Agent — Caso de estudio de AI Engineering

**Estado fiable para la IA conversacional.** Fitness Agent explora una separación práctica: ChatGPT interpreta el lenguaje natural y resuelve ambigüedades, mientras un backend determinista en Python registra datos, aplica reglas de dominio y devuelve resultados autoritativos. Una PWA de Next.js y un worker independiente de seguimiento utilizan los mismos servicios de aplicación.

Diseñado y desarrollado por Lucas Guinnot Cumplido · [GitHub](https://github.com/Lucasssgnc) · [LinkedIn](https://es.linkedin.com/in/lucas-guinnot-cumplido-0b4263329)

Este repositorio es un **portfolio técnico estático**; no contiene la aplicación Fitness Agent, una demostración en vivo ni un panel del estado de producción. No incluye código privado de la aplicación, credenciales ni registros personales de fitness.

[Read in English](README.md). El portfolio se abre en inglés de forma predeterminada. El selector EN/ES conserva el idioma elegido entre la portada, la arquitectura y la secuencia MCP.

## Explorar

- [Portada en español](es/index.html)
- [Mapa interactivo de arquitectura](es/architecture.html) — selecciona un componente y utiliza **Explicar** para ver responsabilidades, dependencias, estado de validación y referencias al código.
- [Secuencia de transacción MCP](es/sequence.html) — sigue `fitness_record_meal` por validación, idempotencia, commit y rollback.

Los archivos HTML funcionan localmente sin compilación. En la vista de archivos de GitHub, los enlaces anteriores muestran el código HTML; el sitio publicado renderiza las páginas una vez incorporadas a la rama de publicación.

![Mapa de arquitectura con tres entradas independientes](es/architecture.png)

![Secuencia de transacción MCP](es/sequence.png)

## Capacidades técnicas demostradas

| Área | Capacidad demostrable |
| --- | --- |
| Integración conversacional | Herramientas MCP tipadas y un adaptador convierten la intención resuelta en operaciones del backend. |
| Arquitectura de aplicación | Entradas independientes por MCP, HTTP y worker utilizan servicios de aplicación y reglas de dominio comunes. |
| Estado fiable | Repositorios SQLAlchemy, SQLite, Unit of Work y recibos de idempotencia respaldan las escrituras transaccionales. |
| Interfaz de producto | Una PWA Next.js/React llama a la API HTTP de Starlette sin acceder directamente a la persistencia. |
| Seguimiento | Un worker independiente evalúa la elegibilidad de forma determinista y utiliza un transporte de entrega configurado. |

**Tecnologías:** Python 3.12+, MCP, Starlette/Uvicorn, Pydantic, SQLAlchemy, SQLite, pytest, Next.js y React. Los diagramas distinguen entre código implementado, validación aislada y comportamiento pendiente de verificación real.

## Evidencia y límites

La referencia de código es el **commit local** `52f3454928ff9299b8b0d98f532bf37d72d353fe`. Existe en Git localmente, pero **no está presente en el remoto de GitHub conectado**. Los diagramas se prepararon desde un árbol de trabajo con otros 21 cambios sin commit; se contrastaron 32 rangos de código citados y coinciden exactamente con el commit local. Las referencias a archivos y líneas se conservan como pista de auditoría, no como enlaces públicos al código ni como prueba de que todo el árbol de trabajo coincide con el commit. Una revisión aislada anterior registró **118 pruebas seleccionadas superadas**; esta versión del portfolio no volvió a ejecutar las pruebas de la aplicación. Los 21 cambios locales y sus nuevos archivos de prueba no se atribuyen aquí como comportamiento verificado.

Los diagramas **no** demuestran la salud actual de producción, la aceptación del proveedor de Web Push ni la visualización de notificaciones en un iPhone. No se afirma ningún estado de despliegue.

Consulta las [decisiones técnicas](docs/TECHNICAL_DECISIONS.md), el [informe de validación](docs/VALIDATION_REPORT.md), las [atribuciones](docs/ATTRIBUTIONS.md) y las [instrucciones de publicación](docs/PUBLISHING.md). Esos documentos técnicos originales permanecen en inglés.
