# Lingua Cognitive 🌿
## Sistema de aprendizaje cognitivamente optimizado

Versión 2.0 — arquitectura completa con neurociencia aplicada.

---

## Algoritmos implementados

### FSRS-4.5 (Free Spaced Repetition Scheduler)
Implementado en `src/lib/srs/fsrs.ts`. Más preciso que SM-2 (Anki):

- Modela la memoria con **dos componentes**: estabilidad (S) y dificultad (D)
- `R(t, S) = (1 + FACTOR × t/S)^DECAY` — curva de olvido personalizada
- Actualiza S y D tras cada revisión con weights pre-entrenados
- Detecta **falsas memorias** (respuesta rápida + incorrecta)
- Genera grados dinámicos: again/hard/good/easy según velocidad de respuesta

### Thompson Sampling Bandit
Implementado en `src/lib/rl/bandit.ts`. Selección inteligente de ítems:

- Cada ítem tiene distribución Beta(α, β) sobre su "valor de aprendizaje"
- Samplea de cada distribución y elige el mayor — balancea exploración/explotación
- Combina: **urgencia** (retrievability baja) + **Thompson score** + **recency bonus**
- 15% de exploración para introducir ítems nuevos

### CUSUM Fatigue Detector
Implementado en `src/lib/cognitive/monitoring.ts`:

- **CUSUM** (Cumulative Sum Control Chart) detecta cambios en la distribución de tiempos de respuesta
- Señala fatiga cuando los tiempos derivan significativamente sobre la baseline
- Calcula `fatigueScore ∈ [0,1]` en tiempo real
- Sugiere pausa cuando el score supera 0.75

### Engagement State Estimation
HMM simplificado sobre señales de comportamiento:
- **Flow**: error rate bajo, respuesta normal
- **Bored**: respuestas muy rápidas, pocos errores (ítems demasiado fáciles)
- **Frustrated**: errores consecutivos + respuestas rápidas (rendición)
- **Anxious**: errores + respuestas lentas + muchos skips
- **Fatigued**: CUSUM alto o sesión muy larga

### Cognitive Learner Profile
`CognitiveLearnerProfile` almacena:
- Estado FSRS por ítem (stability, difficulty, retrievability, lapses)
- Capacidad IRT (θ) por dominio
- Patrones de errores y errores fossilizados
- Modelo de engagement en tiempo real
- Historial de hábito (streak, consistencia)

---

## Estructura del proyecto

```
src/
├── lib/
│   ├── srs/fsrs.ts          # FSRS-4.5 algorithm
│   ├── rl/bandit.ts         # Thompson Sampling item selection
│   └── cognitive/
│       ├── monitoring.ts    # CUSUM fatigue + engagement HMM
│       └── validation.ts    # Fuzzy answer matching (Levenshtein)
├── context/
│   └── CognitiveContext.tsx # Zustand store + FSRS integration
├── hooks/
│   └── useDeck.ts           # Thompson Sampling deck management
├── components/
│   ├── plant/               # PlantSVG + PlantCompanion
│   ├── games/               # OptionsGame + WriteGame
│   └── ui/Dashboard.tsx     # FSRS metrics + retention rings
├── data/phrases.ts          # 30+ frases con metadata semántica
└── types/index.ts           # Full TypeScript types
```

---

## Setup

```bash
npm install
npm run dev   # → http://localhost:3000

# Deploy
npm install -g vercel
vercel --prod
```

---

## Lo que NO hace (aún) esta versión

- Fine-tuning de los weights FSRS per-user (necesita 30+ sesiones de datos)
- PPO full RL (necesita 10k+ sesiones)
- Voice AI / pronunciación scoring (requiere WebRTC + Whisper)
- Retention tests diferidos a 30/90 días (infraestructura de notificaciones)
- IRT 3PL completo (se usa una actualización bayesiana simplificada)

Todos los fundamentos están implementados correctamente.
Estas extensiones se añaden sobre esta base sin cambios de arquitectura.
