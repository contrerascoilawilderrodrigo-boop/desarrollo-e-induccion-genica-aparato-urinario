# 🫀 Estudio del Riñón — MiIA

Web para memorizar **los dos PDFs completos** con técnicas de aprendizaje basadas en neurociencia.

## Cómo abrirla

Doble clic en `index.html`. No necesita instalación ni internet: todo funciona en tu navegador.

Si prefieres servirla localmente:

```powershell
python -m http.server 8765 --directory "C:\Users\USER\Documents\Proyecto predeterminado\Estudio_Rinon"
```

y abre `http://localhost:8765`.

## Qué incluye

- **100 flashcards** extraídas y sintetizadas de:
  - `Desarrollo Sist Urinario. histoconrodri 2025 (4).pdf`
  - `Copia de Inducción Génica del Riñón (1).pdf`
- **Repetición espaciada** tipo SM-2: la tarjeta vuelve cuando estás a punto de olvidarla. Intervalos: 1 día → 6 días → crecientes según tu ease.
- **Recuperación activa**: intentas responder antes de girar la tarjeta.
- **Mini-test**: 4 opciones generadas con respuestas de tarjetas del mismo tema; feedback inmediato.
- **Práctica intercalada**: mezcla bloques para mejorar la discriminación.
- **Esquema interactivo** de la inducción génica (WT-1 → GDNF/HGF → RET/MET → brote ureteral → FGF2/BMP7/WNT11 → blastema → Wnt4/Pax2 → nefrona).
- **Formación paso a paso**: 13 pasos guiados desde el mesodermo hasta la nefrona funcional, con tarjetas relacionadas en cada paso.
- **Con imágenes**: 13 esquemas vectoriales (SVG) hechos con el contenido de los PDFs, cada uno con su explicación y opción de ampliar.
- **Línea de tiempo**: 4ª, 5ª, 7ª, 8ª y 13ª semana.
- **Pomodoro** de 25/5 minutos.
- **Ruta de 7 días** con casillas marcables.
- **Progreso guardado** en `localStorage`, con exportación/importación en JSON.

## Atajos de teclado

| Tecla | Acción |
|---|---|
| `Espacio` | Ver respuesta |
| `1` / `2` / `3` / `4` | Otra vez / Difícil / Bien / Fácil |
| `→` | Siguiente tarjeta / siguiente paso (en «Paso a paso») |
| `←` | Paso anterior (en «Paso a paso») |
| `H` | Pista |

## Nota importante sobre HGF / HNF

El PDF de **Desarrollo** llama a la señal **HGF** (factor de crecimiento de hepatocitos, receptor **MET**). El PDF de **Inducción** escribe **HNF** con el mismo receptor. En las tarjetas aparece como **HGF/HNF** para que reconozcas ambos nombres.

## Sugerencia de uso

20–25 minutos al día. Responde en voz alta antes de girar, califica con honestidad y repasa las fallidas al final. Después de la última sesión, duerme bien: la consolidación ocurre durante el sueño. 🌙
