# 0012 — BD: Normalización (1FN, 2FN, 3FN)

**Fecha:** 2026-07-27

## Contenido publicado
Lección 12 (`lessons/0012-bd-normalizacion.html`): proceso de 3 pasos. Tabla sin normalizar (celda con lista +
ciudad repetida) → 3 tablas normalizadas (SVG). Mnemónico: 1FN = un valor por celda; 2FN = depende de toda la
clave; 3FN = depende solo de la clave. 4 quizzes.

## Punto de fricción esperado
2FN y 3FN solo tienen sentido con clave compuesta — se aclara en nota. Distinguir qué FN viola cada síntoma
(celda multivaluada → 1FN; dependencia transitiva ciudad↔cliente → 3FN).

## Próximo paso
Lección 13 (Diccionario de datos) publicada — cierra Bases de datos. Sigue bloque Análisis de sistemas:
Requerimientos funcionales/no funcionales primero.
