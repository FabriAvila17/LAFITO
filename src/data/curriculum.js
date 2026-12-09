export const MASCOT_MAP_TIPS = [
  'Tip de Voltio: En un circuito en serie la corriente es la misma en todos los resistores, ¡como autos en un túnel de un solo carril!',
  'Dato curioso: 1 Ampere significa que 6.24 trillones de electrones cruzan un punto del cable cada segundo.',
  'Truco rápido: En paralelo, la resistencia equivalente SIEMPRE es menor que la resistencia más pequeña del grupo.',
  '¿Sabías esto? Puedes elegir cualquier nivel del mapa libremente para practicar o repasar cuando quieras.',
  'Regla de oro: Antes de usar Ley de Ohm, pasa siempre los miliamperes (mA) a Amperes (A) y los kΩ a Ω.',
  'LCK en una frase: Toda la corriente que entra a un nodo tiene que salir por otro lado. ¡Nada se pierde!',
  'LVK en una frase: Si das una vuelta completa por una malla cerrada, la suma de subidas y caídas de voltaje es cero.',
  'Tip de potencia: Duplicar el voltaje en una misma resistencia ¡multiplica por 4 la potencia que disipa!',
];

export const UNITS = [
  {
    id: 'unit-1',
    number: 1,
    title: 'Fundamentos Eléctricos',
    subtitle: 'Las bases de la electricidad en corriente directa',
    themeColor: '#58CC02',
    shadowColor: '#46A302',
    bgSoft: '#ECFDF5',
    borderColor: '#A7F3D0',
    badgeText: '#15803D',
    levels: [
      {
        id: 1,
        unitId: 'unit-1',
        title: 'Voltaje, corriente y resistencia',
        shortTitle: 'Magnitudes Básicas',
        icon: 'zap',
        xpReward: 40,
        theory: {
          summary:
            'Todo circuito en corriente directa (CD) se entiende con tres magnitudes fundamentales: el Voltaje (V) que impulsa las cargas, la Corriente (I) que mide cuánta carga fluye por segundo, y la Resistencia (R) que se opone a ese flujo.',
          analogy: {
            title: 'La analogía de la tubería de agua',
            description:
              'Imagina una bomba de agua conectada a una manguera: el Voltaje es la presión que empuja al agua, la Corriente es el caudal de agua que pasa cada segundo y la Resistencia es un estrechamiento en la tubería que dificulta el paso.',
          },
          mascotTip:
            'Truco de Voltio: Recuerda que 1 kΩ = 1000 Ω (kilo multiplica por 1000) y 1 mA = 0.001 A (mili divide entre 1000). ¡Siempre revisa los prefijos!',
          formulas: [
            {
              symbol: 'I = Q / t',
              expression: 'Corriente eléctrica',
              description: 'I en Amperes (A), carga Q en Coulombs (C) y tiempo t en segundos (s).',
            },
            {
              symbol: 'Q = I · t',
              expression: 'Carga acumulada',
              description: 'Permite calcular cuánta carga pasa durante un intervalo de tiempo.',
            },
            {
              symbol: '1 kΩ = 1000 Ω',
              expression: 'Prefijos métricos',
              description: 'k (kilo) = ×10³ · M (mega) = ×10⁶ · m (mili) = ×10⁻³.',
            },
          ],
          solvedExample: {
            problem:
              'Por el cable de un cargador pasa una carga eléctrica de Q = 30 C en un tiempo de t = 5 s. ¿Cuál es la corriente I?',
            diagram: {
              type: 'charge-flow',
              charge: 'Q = 30 C',
              time: 't = 5 s',
              current: 'I = ?',
            },
            steps: [
              'Identifica los datos: carga Q = 30 C y tiempo t = 5 s.',
              'Aplica la definición de corriente eléctrica: I = Q / t.',
              'Sustituye y divide: I = 30 C / 5 s = 6 A.',
            ],
            finalAnswer: 'I = 6 A',
          },
        },
        exercises: [
          {
            id: '1-1',
            type: 'multiple-choice',
            prompt:
              '¿Qué magnitud eléctrica representa la "presión" o diferencia de potencial que impulsa a las cargas eléctricas a moverse por un circuito?',
            options: [
              { id: 'a', text: 'Corriente eléctrica, medida en Amperes (A)' },
              { id: 'b', text: 'Voltaje o tensión eléctrica, medido en Volts (V)' },
              { id: 'c', text: 'Resistencia eléctrica, medida en Ohms (Ω)' },
              { id: 'd', text: 'Carga eléctrica, medida en Coulombs (C)' },
            ],
            correctOptionId: 'b',
            hint: 'Piensa en la analogía del agua: no es el caudal ni el estrechamiento del tubo, sino la "presión" de la bomba.',
            steps: [
              'El voltaje (o diferencia de potencial) es la energía por unidad de carga que impulsa el movimiento de electrones.',
              'Su unidad en el Sistema Internacional es el Volt (V).',
              'La corriente (A) mide el flujo y la resistencia (Ω) mide la oposición a ese flujo.',
            ],
          },
          {
            id: '1-2',
            type: 'numeric',
            quantity: 'current',
            expectedBaseValue: 3,
            defaultUnit: 'A',
            displayAnswer: '3 A',
            placeholder: 'Ingresa el valor',
            prompt:
              'Por un conductor de cobre circula una carga eléctrica de Q = 24 C en un tiempo de t = 8 s. ¿Cuál es la intensidad de corriente eléctrica I?',
            diagram: {
              type: 'charge-flow',
              charge: 'Q = 24 C',
              time: 't = 8 s',
              current: 'I = ?',
            },
            hint: 'Usa la fórmula I = Q / t. Divide la carga total en Coulombs entre los segundos transcurridos.',
            steps: [
              'Datos conocidos: Q = 24 C y t = 8 s.',
              'Fórmula de corriente: I = Q / t.',
              'Cálculo: I = 24 C / 8 s = 3 A.',
            ],
          },
          {
            id: '1-3',
            type: 'multiple-choice',
            prompt:
              'Un resistor comercial tiene un valor nominal marcado de 4.7 kΩ. ¿A cuántos Ohms (Ω) equivale exactamente?',
            diagram: {
              type: 'resistor-label',
              name: 'R',
              value: '4.7 kΩ',
            },
            options: [
              { id: 'a', text: '47 Ω' },
              { id: 'b', text: '470 Ω' },
              { id: 'c', text: '4700 Ω' },
              { id: 'd', text: '0.0047 Ω' },
            ],
            correctOptionId: 'c',
            hint: 'El prefijo "k" (kilo) siempre significa multiplicar por 1000.',
            steps: [
              '1 kΩ equivale a 1000 Ω.',
              'Multiplicamos 4.7 × 1000 = 4700 Ω.',
            ],
          },
          {
            id: '1-4',
            type: 'numeric',
            quantity: 'charge',
            expectedBaseValue: 5,
            defaultUnit: 'C',
            displayAnswer: '5 C',
            placeholder: 'Ingresa el valor',
            prompt:
              'Un LED indicador consume una corriente constante de I = 250 mA durante t = 20 s. ¿Cuánta carga eléctrica Q atraviesa el LED en ese tiempo?',
            diagram: {
              type: 'charge-flow',
              charge: 'Q = ?',
              time: 't = 20 s',
              current: 'I = 250 mA',
            },
            hint: 'Primero convierte 250 mA a Amperes dividiendo entre 1000, y luego multiplica por el tiempo usando Q = I · t.',
            steps: [
              'Convierte la corriente a Amperes: I = 250 mA = 0.25 A.',
              'Despeja la carga: Q = I · t.',
              'Multiplica: Q = 0.25 A × 20 s = 5 C.',
            ],
          },
        ],
      },
      {
        id: 2,
        unitId: 'unit-1',
        title: 'Ley de Ohm y potencia',
        shortTitle: 'Ley de Ohm',
        icon: 'gauge',
        xpReward: 45,
        theory: {
          summary:
            'La Ley de Ohm conecta voltaje, corriente y resistencia en una sola relación lineal. La potencia eléctrica (P) indica cuánta energía transforma o disipa un componente cada segundo, medida en Watts (W).',
          analogy: {
            title: 'El triángulo V-I-R y el ritmo de trabajo',
            description:
              'Si tapas la letra que quieres calcular en el triángulo V arriba e I·R abajo, obtienes su fórmula al instante. La potencia es qué tan rápido trabaja la corriente bajo ese voltaje.',
          },
          mascotTip:
            'Truco de Voltio: "Viva la Reina Isabel" -> V = R · I. Y para potencia recuerda "P = V · I" (¡Pura Vida!).',
          formulas: [
            {
              symbol: 'V = I · R',
              expression: 'Ley de Ohm',
              description: 'Despejes: I = V / R y R = V / I.',
            },
            {
              symbol: 'P = V · I',
              expression: 'Potencia eléctrica (W)',
              description: 'Energía por segundo consumida o entregada.',
            },
            {
              symbol: 'P = I²·R = V²/R',
              expression: 'Potencia en un resistor',
              description: 'Muy útil cuando solo conoces V y R, o I y R.',
            },
          ],
          solvedExample: {
            problem:
              'Una fuente de V = 12 V alimenta a un resistor R = 4 Ω. Calcula la corriente I y la potencia P disipada.',
            diagram: {
              type: 'simple-loop',
              voltage: '12 V',
              resistance: '4 Ω',
              currentLabel: 'I = ?',
            },
            steps: [
              'Calcula la corriente con la Ley de Ohm: I = V / R = 12 V / 4 Ω = 3 A.',
              'Calcula la potencia disipada: P = V · I = 12 V × 3 A = 36 W.',
              'Comprobación alternativa: P = V² / R = 144 / 4 = 36 W.',
            ],
            finalAnswer: 'I = 3 A, P = 36 W',
          },
        },
        exercises: [
          {
            id: '2-1',
            type: 'numeric',
            quantity: 'current',
            expectedBaseValue: 3,
            defaultUnit: 'A',
            displayAnswer: '3 A',
            placeholder: 'Ingresa el valor',
            prompt:
              'Observa el circuito de un lazo simple con una fuente de V = 24 V y un resistor R = 8 Ω. ¿Cuál es la corriente I que circula por el circuito?',
            diagram: {
              type: 'simple-loop',
              voltage: '24 V',
              resistance: '8 Ω',
              currentLabel: 'I = ?',
            },
            hint: 'Aplica directamente la Ley de Ohm despejada para corriente: I = V / R.',
            steps: [
              'Datos del diagrama: V = 24 V y R = 8 Ω.',
              'Ley de Ohm: I = V / R.',
              'Sustitución: I = 24 V / 8 Ω = 3 A.',
            ],
          },
          {
            id: '2-2',
            type: 'multiple-choice',
            prompt:
              'Por un resistor de R = 150 Ω circula una corriente de I = 200 mA. ¿Qué voltaje V cae entre sus terminales?',
            diagram: {
              type: 'simple-loop',
              voltage: 'V = ?',
              resistance: '150 Ω',
              currentLabel: '200 mA',
            },
            options: [
              { id: 'a', text: '3 V' },
              { id: 'b', text: '30 V' },
              { id: 'c', text: '300 V' },
              { id: 'd', text: '0.75 V' },
            ],
            correctOptionId: 'b',
            hint: 'Cuidado con los miliamperes: 200 mA equivalen a 0.2 A antes de multiplicar por 150 Ω.',
            steps: [
              'Convierte I a Amperes: 200 mA = 0.2 A.',
              'Aplica V = I · R = 0.2 A × 150 Ω = 30 V.',
            ],
          },
          {
            id: '2-3',
            type: 'numeric',
            quantity: 'power',
            expectedBaseValue: 24,
            defaultUnit: 'W',
            displayAnswer: '24 W',
            placeholder: 'Ingresa el valor',
            prompt:
              'Una fuente de V = 12 V se conecta a un resistor R = 6 Ω. ¿Cuánta potencia eléctrica P disipa el resistor en forma de calor?',
            diagram: {
              type: 'simple-loop',
              voltage: '12 V',
              resistance: '6 Ω',
              currentLabel: 'I',
              powerBadge: 'P = ?',
            },
            hint: 'Puedes usar P = V² / R directamente, o hallar primero I = V / R y luego calcular P = V · I.',
            steps: [
              'Paso 1 (opcional): I = 12 V / 6 Ω = 2 A.',
              'Paso 2: P = V · I = 12 V × 2 A = 24 W.',
              'Con fórmula directa: P = 12² / 6 = 144 / 6 = 24 W.',
            ],
          },
          {
            id: '2-4',
            type: 'multiple-choice',
            prompt:
              'Un elemento calefactor de corriente directa disipa una potencia de P = 100 W cuando se conecta a V = 20 V. ¿Cuál es su resistencia R?',
            diagram: {
              type: 'simple-loop',
              voltage: '20 V',
              resistance: 'R = ?',
              currentLabel: 'I',
              powerBadge: 'P = 100 W',
            },
            options: [
              { id: 'a', text: '5 Ω' },
              { id: 'b', text: '4 Ω' },
              { id: 'c', text: '20 Ω' },
              { id: 'd', text: '0.25 Ω' },
            ],
            correctOptionId: 'b',
            hint: 'De la fórmula P = V² / R, despeja R = V² / P (eleva el voltaje al cuadrado antes de dividir).',
            steps: [
              'Usa P = V² / R y despeja R = V² / P.',
              'Eleva al cuadrado: 20² = 400.',
              'Divide entre la potencia: R = 400 / 100 = 4 Ω.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    number: 2,
    title: 'Circuitos Básicos y Divisores',
    subtitle: 'Combina resistencias y reparte voltajes o corrientes',
    themeColor: '#1CB0F6',
    shadowColor: '#1899D6',
    bgSoft: '#EFF6FF',
    borderColor: '#BFDBFE',
    badgeText: '#0369A1',
    levels: [
      {
        id: 3,
        unitId: 'unit-2',
        title: 'Circuitos en serie y paralelo',
        shortTitle: 'Serie y Paralelo',
        icon: 'git-branch',
        xpReward: 50,
        theory: {
          summary:
            'En serie, los componentes comparten la misma corriente y sus resistencias se suman directamente. En paralelo, comparten el mismo voltaje y ofrecen múltiples caminos a la corriente, reduciendo la resistencia equivalente.',
          analogy: {
            title: 'Un carril vs. varios carriles de autopista',
            description:
              'Un circuito en serie es una fila de casetas en un solo carril: cada obstáculo suma más retraso. Un circuito en paralelo abre carriles adicionales: el tráfico (corriente) fluye con menos resistencia total.',
          },
          mascotTip:
            'Truco de Voltio: Para DOS resistencias en paralelo usa el atajo "Producto entre Suma": Req = (R1 × R2) / (R1 + R2). ¡Súper rápido!',
          formulas: [
            {
              symbol: 'Req = R₁ + R₂ + ...',
              expression: 'Resistencias en serie',
              description: 'La corriente I es idéntica en todas; el voltaje se reparte.',
            },
            {
              symbol: '1/Req = 1/R₁ + 1/R₂',
              expression: 'Resistencias en paralelo',
              description: 'El voltaje V es idéntico en todas; las corrientes se suman.',
            },
            {
              symbol: 'Req = (R₁·R₂)/(R₁+R₂)',
              expression: 'Atajo para 2 en paralelo',
              description: 'Si ambas valen R, entonces Req = R / 2.',
            },
          ],
          solvedExample: {
            problem:
              'Calcula la resistencia equivalente de R₁ = 6 Ω y R₂ = 3 Ω conectadas en paralelo.',
            diagram: {
              type: 'parallel-2',
              voltage: '12 V',
              r1: '6 Ω',
              r2: '3 Ω',
            },
            steps: [
              'Aplica el atajo Producto entre Suma: Req = (R₁ × R₂) / (R₁ + R₂).',
              'Multiplica arriba: 6 × 3 = 18.',
              'Suma abajo: 6 + 3 = 9.',
              'Divide: Req = 18 / 9 = 2 Ω.',
            ],
            finalAnswer: 'Req = 2 Ω',
          },
        },
        exercises: [
          {
            id: '3-1',
            type: 'numeric',
            quantity: 'current',
            expectedBaseValue: 0.2,
            defaultUnit: 'A',
            displayAnswer: '0.2 A (o 200 mA)',
            placeholder: 'Ingresa el valor',
            prompt:
              'Tres resistores R₁ = 10 Ω, R₂ = 20 Ω y R₃ = 30 Ω están conectados en serie con una fuente de V = 12 V. Calcula la corriente total I del circuito.',
            diagram: {
              type: 'series-3',
              voltage: '12 V',
              r1: '10 Ω',
              r2: '20 Ω',
              r3: '30 Ω',
              currentLabel: 'I = ?',
            },
            hint: 'Primero suma las tres resistencias para obtener Req, luego usa la Ley de Ohm I = V / Req.',
            steps: [
              'Suma las resistencias en serie: Req = 10 Ω + 20 Ω + 30 Ω = 60 Ω.',
              'Calcula la corriente total: I = V / Req = 12 V / 60 Ω = 0.2 A (equivale a 200 mA).',
            ],
          },
          {
            id: '3-2',
            type: 'multiple-choice',
            prompt:
              'En el circuito en paralelo de la figura, R₁ = 12 Ω y R₂ = 4 Ω. ¿Cuál es su resistencia equivalente Req?',
            diagram: {
              type: 'parallel-2',
              voltage: '12 V',
              r1: '12 Ω',
              r2: '4 Ω',
            },
            options: [
              { id: 'a', text: '16 Ω' },
              { id: 'b', text: '8 Ω' },
              { id: 'c', text: '3 Ω' },
              { id: 'd', text: '4.8 Ω' },
            ],
            correctOptionId: 'c',
            hint: 'Usa Req = (R₁ × R₂) / (R₁ + R₂). Recuerda que en paralelo Req siempre es menor que la resistencia más pequeña (4 Ω).',
            steps: [
              'Fórmula para dos resistores en paralelo: Req = (12 × 4) / (12 + 4).',
              'Numerador: 12 × 4 = 48. Denominador: 12 + 4 = 16.',
              'Req = 48 / 16 = 3 Ω.',
            ],
          },
          {
            id: '3-3',
            type: 'numeric',
            quantity: 'resistance',
            expectedBaseValue: 9,
            defaultUnit: 'Ω',
            displayAnswer: '9 Ω',
            placeholder: 'Ingresa el valor',
            prompt:
              'En este circuito mixto, R₁ = 6 Ω está en serie con el paralelo de R₂ = 6 Ω y R₃ = 6 Ω. Calcula la resistencia equivalente total Req vista por la fuente.',
            diagram: {
              type: 'series-parallel',
              voltage: '18 V',
              r1: '6 Ω',
              r2: '6 Ω',
              r3: '6 Ω',
            },
            hint: 'Reduce primero el bloque en paralelo (R₂ || R₃) y después súmalo con R₁ que está en serie.',
            steps: [
              'Paralelo de dos resistencias iguales de 6 Ω: Rp = (6 × 6) / (6 + 6) = 36 / 12 = 3 Ω.',
              'Suma R₁ en serie con Rp: Req = 6 Ω + 3 Ω = 9 Ω.',
            ],
          },
          {
            id: '3-4',
            type: 'multiple-choice',
            prompt:
              'Una fuente de V = 24 V alimenta a R₁ = 8 Ω y R₂ = 12 Ω en paralelo. ¿Qué afirmación describe correctamente al circuito?',
            diagram: {
              type: 'parallel-2',
              voltage: '24 V',
              r1: '8 Ω',
              r2: '12 Ω',
            },
            options: [
              { id: 'a', text: 'Ambas resistencias tienen 24 V y la corriente total es 5 A' },
              { id: 'b', text: 'Ambas resistencias tienen 12 V y la corriente total es 1.2 A' },
              { id: 'c', text: 'Por ambas pasa la misma corriente de 2.4 A' },
              { id: 'd', text: 'La corriente total es 1.2 A porque Req = 20 Ω' },
            ],
            correctOptionId: 'a',
            hint: 'En paralelo el voltaje es exactamente 24 V en cada rama. Calcula I₁ = 24/8 e I₂ = 24/12 por separado y súmalas.',
            steps: [
              'Por estar en paralelo, tanto R₁ como R₂ reciben los 24 V completos.',
              'Corriente en R₁: I₁ = 24 V / 8 Ω = 3 A.',
              'Corriente en R₂: I₂ = 24 V / 12 Ω = 2 A.',
              'Corriente total: IT = 3 A + 2 A = 5 A.',
            ],
          },
        ],
      },
      {
        id: 4,
        unitId: 'unit-2',
        title: 'Divisores de voltaje y corriente',
        shortTitle: 'Divisores',
        icon: 'split',
        xpReward: 55,
        theory: {
          summary:
            'Los divisores permiten calcular rápidamente qué fracción del voltaje total cae en una resistencia en serie, o qué fracción de la corriente total viaja por una rama en paralelo sin resolver todo el circuito.',
          analogy: {
            title: 'La regla justa vs. la regla opuesta',
            description:
              'En un divisor de voltaje (serie), la resistencia más grande se lleva el mayor voltaje. En un divisor de corriente (paralelo), la corriente prefiere el camino más fácil: ¡la resistencia más pequeña recibe mayor corriente!',
          },
          mascotTip:
            'Truco de Voltio: En divisor de VOLTAJE pones TU resistencia arriba; en divisor de CORRIENTE de 2 ramas pones la resistencia OPUESTA arriba.',
          formulas: [
            {
              symbol: 'Vout = Vs · R₂/(R₁+R₂)',
              expression: 'Divisor de voltaje (serie)',
              description: 'Voltaje sobre R₂ en una cadena serie.',
            },
            {
              symbol: 'I₁ = IT · R₂/(R₁+R₂)',
              expression: 'Divisor de corriente (2 ramas)',
              description: '¡Atención! Lleva R₂ en el numerador para hallar I₁.',
            },
            {
              symbol: 'I₂ = IT · R₁/(R₁+R₂)',
              expression: 'Corriente en la rama 2',
              description: 'Verifica siempre que I₁ + I₂ = IT.',
            },
          ],
          solvedExample: {
            problem:
              'En un divisor de voltaje con Vs = 10 V, R₁ = 3 Ω y R₂ = 2 Ω, halla Vout sobre R₂.',
            diagram: {
              type: 'voltage-divider',
              voltage: '10 V',
              r1: '3 Ω',
              r2: '2 Ω',
              vout: 'Vout = ?',
            },
            steps: [
              'Fórmula del divisor de voltaje: Vout = Vs · R₂ / (R₁ + R₂).',
              'Sustituye: Vout = 10 V × 2 Ω / (3 Ω + 2 Ω) = 20 / 5 = 4 V.',
            ],
            finalAnswer: 'Vout = 4 V',
          },
        },
        exercises: [
          {
            id: '4-1',
            type: 'numeric',
            quantity: 'voltage',
            expectedBaseValue: 5,
            defaultUnit: 'V',
            displayAnswer: '5 V',
            placeholder: 'Ingresa el valor',
            prompt:
              'Se tiene un divisor de voltaje con Vs = 20 V, resistencia superior R₁ = 30 Ω y resistencia inferior R₂ = 10 Ω. ¿Cuál es el voltaje de salida Vout sobre R₂?',
            diagram: {
              type: 'voltage-divider',
              voltage: '20 V',
              r1: '30 Ω',
              r2: '10 Ω',
              vout: 'Vout = ?',
            },
            hint: 'Usa Vout = Vs · R₂ / (R₁ + R₂). Recuerda colocar R₂ (10 Ω) en el numerador y la suma total (30 + 10) abajo.',
            steps: [
              'Resistencia total de la rama: R₁ + R₂ = 30 Ω + 10 Ω = 40 Ω.',
              'Fracción sobre R₂: 10 / 40 = 0.25.',
              'Vout = 20 V × 0.25 = 5 V.',
            ],
          },
          {
            id: '4-2',
            type: 'multiple-choice',
            prompt:
              'Necesitas obtener Vout = 6 V a partir de una fuente de Vs = 18 V usando R₁ = 2 kΩ arriba. ¿Qué valor debe tener R₂?',
            diagram: {
              type: 'voltage-divider',
              voltage: '18 V',
              r1: '2 kΩ',
              r2: 'R₂ = ?',
              vout: '6 V',
            },
            options: [
              { id: 'a', text: '1 kΩ' },
              { id: 'b', text: '2 kΩ' },
              { id: 'c', text: '4 kΩ' },
              { id: 'd', text: '6 kΩ' },
            ],
            correctOptionId: 'a',
            hint: '6 V es exactamente un tercio (1/3) de 18 V, así que R₂ debe ser 1 parte y R₁ las otras 2 partes del total.',
            steps: [
              'Plantea el divisor: 6 / 18 = R₂ / (2 kΩ + R₂) -> 1/3 = R₂ / (2 + R₂).',
              'Multiplica en cruz: 2 + R₂ = 3·R₂ -> 2 = 2·R₂.',
              'Despeja: R₂ = 1 kΩ.',
            ],
          },
          {
            id: '4-3',
            type: 'numeric',
            quantity: 'current',
            expectedBaseValue: 4,
            defaultUnit: 'A',
            displayAnswer: '4 A',
            placeholder: 'Ingresa el valor',
            prompt:
              'Una corriente total de IT = 6 A llega a un divisor con R₁ = 4 Ω y R₂ = 8 Ω en paralelo. Calcula la corriente I₁ que circula por R₁.',
            diagram: {
              type: 'current-divider',
              itotal: '6 A',
              r1: '4 Ω',
              r2: '8 Ω',
              i1: 'I₁ = ?',
              i2: 'I₂',
            },
            hint: 'En el divisor de corriente para I₁, en el numerador va la resistencia CONTRARIA (R₂ = 8 Ω): I₁ = IT · R₂ / (R₁ + R₂).',
            steps: [
              'Aplica el divisor de corriente: I₁ = IT · R₂ / (R₁ + R₂).',
              'Sustituye: I₁ = 6 A × 8 Ω / (4 Ω + 8 Ω) = 48 / 12 = 4 A.',
              'Nota intuitiva: Como R₁ es la mitad de R₂, por R₁ pasa el doble de corriente (4 A vs 2 A).',
            ],
          },
          {
            id: '4-4',
            type: 'multiple-choice',
            prompt:
              'Una corriente total de IT = 10 A se reparte entre R₁ = 15 Ω y R₂ = 10 Ω en paralelo. ¿Cuánta corriente circula por R₂?',
            diagram: {
              type: 'current-divider',
              itotal: '10 A',
              r1: '15 Ω',
              r2: '10 Ω',
              i1: 'I₁',
              i2: 'I₂ = ?',
            },
            options: [
              { id: 'a', text: '4 A' },
              { id: 'b', text: '5 A' },
              { id: 'c', text: '6 A' },
              { id: 'd', text: '7.5 A' },
            ],
            correctOptionId: 'c',
            hint: 'Para hallar I₂, pon R₁ (15 Ω) en el numerador: I₂ = IT · R₁ / (R₁ + R₂). R₂ es más pequeña, así que recibirá más de la mitad.',
            steps: [
              'Fórmula para I₂: I₂ = IT · R₁ / (R₁ + R₂).',
              'Sustituye: I₂ = 10 A × 15 Ω / (15 Ω + 10 Ω) = 150 / 25 = 6 A.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'unit-3',
    number: 3,
    title: 'Análisis de Redes',
    subtitle: 'Domina Kirchhoff, nodos y mallas como un ingeniero',
    themeColor: '#CE82FF',
    shadowColor: '#A55EEA',
    bgSoft: '#FAF5FF',
    borderColor: '#E9D5FF',
    badgeText: '#7E22CE',
    levels: [
      {
        id: 5,
        unitId: 'unit-3',
        title: 'Leyes de Kirchhoff (LCK y LVK)',
        shortTitle: 'Kirchhoff',
        icon: 'repeat',
        xpReward: 60,
        theory: {
          summary:
            'Las leyes de Kirchhoff permiten analizar cualquier red eléctrica. La Ley de Corrientes (LCK) dice que la suma de corrientes que entran a un nodo iguala a las que salen. La Ley de Voltajes (LVK) dice que la suma algebraica de voltajes en cualquier lazo cerrado es cero.',
          analogy: {
            title: 'Cruce de ríos y montaña rusa',
            description:
              'LCK es como un cruce de tuberías: el agua que entra al nudo debe salir sin desaparecer. LVK es como una montaña rusa: tras subir por la fuente y bajar por las resistencias, regresas exactamente a la misma altura (0 V netos).',
          },
          mascotTip:
            'Truco de Voltio: En LCK haz dos columnas: "Entran =" a la izquierda y "Salen" a la derecha. ¡Nunca te equivocarás de signo!',
          formulas: [
            {
              symbol: 'Σ I_entran = Σ I_salen',
              expression: 'Ley de Corrientes (LCK)',
              description: 'Conservación de la carga en cualquier nodo.',
            },
            {
              symbol: 'Σ V_subidas = Σ V_caídas',
              expression: 'Ley de Voltajes (LVK)',
              description: 'Conservación de la energía en toda malla cerrada.',
            },
          ],
          solvedExample: {
            problem:
              'A un nodo entran I₁ = 5 A e I₂ = 3 A, y salen I₃ = 2 A e I₄. Calcula I₄ usando LCK.',
            diagram: {
              type: 'kcl-node',
              i1: '5 A (entra)',
              i2: '3 A (entra)',
              i3: '2 A (sale)',
              i4: 'I₄ = ? (sale)',
            },
            steps: [
              'Corrientes que entran: 5 A + 3 A = 8 A.',
              'Corrientes que salen: 2 A + I₄.',
              'Iguala por LCK: 8 A = 2 A + I₄ -> I₄ = 6 A.',
            ],
            finalAnswer: 'I₄ = 6 A',
          },
        },
        exercises: [
          {
            id: '5-1',
            type: 'numeric',
            quantity: 'current',
            expectedBaseValue: 5,
            defaultUnit: 'A',
            displayAnswer: '5 A',
            placeholder: 'Ingresa el valor',
            prompt:
              'Al nodo A entran las corrientes I₁ = 4 A e I₂ = 2.5 A, mientras que salen I₃ = 1.5 A e I₄. Aplicando LCK, ¿cuánto vale la corriente saliente I₄?',
            diagram: {
              type: 'kcl-node',
              i1: '4 A (entra)',
              i2: '2.5 A (entra)',
              i3: '1.5 A (sale)',
              i4: 'I₄ = ? (sale)',
            },
            hint: 'Suma primero las dos corrientes que entran al nodo y réstales la corriente conocida que sale (1.5 A).',
            steps: [
              'Total que entra al nodo A: 4 A + 2.5 A = 6.5 A.',
              'Por LCK: 6.5 A = 1.5 A + I₄.',
              'Despeja: I₄ = 6.5 A - 1.5 A = 5 A.',
            ],
          },
          {
            id: '5-2',
            type: 'multiple-choice',
            prompt:
              'En la malla cerrada de la figura hay una fuente Vs = 15 V y tres caídas de voltaje en resistores: V₁ = 4 V, V₂ = 6 V y V₃ = ?. Según la LVK, ¿cuánto vale V₃?',
            diagram: {
              type: 'kvl-loop',
              vs: '15 V',
              v1: 'V₁ = 4 V',
              v2: 'V₂ = 6 V',
              v3: 'V₃ = ?',
            },
            options: [
              { id: 'a', text: '10 V' },
              { id: 'b', text: '5 V' },
              { id: 'c', text: '25 V' },
              { id: 'd', text: '3 V' },
            ],
            correctOptionId: 'b',
            hint: 'La suma de todas las caídas (V₁ + V₂ + V₃) debe ser igual al voltaje de la fuente (15 V).',
            steps: [
              'Aplica LVK alrededor de la malla: Vs - V₁ - V₂ - V₃ = 0.',
              'Sustituye: 15 V = 4 V + 6 V + V₃.',
              'V₃ = 15 V - 10 V = 5 V.',
            ],
          },
          {
            id: '5-3',
            type: 'numeric',
            quantity: 'current',
            expectedBaseValue: 2,
            defaultUnit: 'A',
            displayAnswer: '2 A',
            placeholder: 'Ingresa el valor',
            prompt:
              'En esta malla hay dos fuentes enfrentadas: V₁ = 24 V (impulsa en sentido horario) y V₂ = 6 V (se opone), junto con R₁ = 3 Ω y R₂ = 6 Ω. Calcula la corriente I en sentido horario.',
            diagram: {
              type: 'kvl-two-sources',
              v1: '24 V',
              v2: '6 V',
              r1: '3 Ω',
              r2: '6 Ω',
              currentLabel: 'I = ?',
            },
            hint: 'Recorre la malla en sentido horario con LVK: +24 - 3·I - 6 - 6·I = 0. Resta las fuentes opuestas y divide entre la suma de resistencias.',
            steps: [
              'Plantea LVK en sentido horario: +24 V - I·R₁ - 6 V - I·R₂ = 0.',
              'Agrupa voltajes y resistencias: 18 V = I·(3 Ω + 6 Ω) = 9·I.',
              'Despeja: I = 18 V / 9 Ω = 2 A.',
            ],
          },
          {
            id: '5-4',
            type: 'multiple-choice',
            prompt:
              'A un nodo entran I₁ = 800 mA, I₂ = 400 mA y una tercera corriente entrante Id. Si del nodo sale I₃ = 1.5 A (y no hay más ramas salientes), ¿cuánto vale Id?',
            diagram: {
              type: 'kcl-node',
              i1: '800 mA (entra)',
              i2: '400 mA (entra)',
              i3: '1.5 A (sale)',
              i4: 'Id = ? (entra)',
              i4Direction: 'in',
            },
            options: [
              { id: 'a', text: '2.7 A' },
              { id: 'b', text: '300 mA (0.3 A)' },
              { id: 'c', text: '1.2 A' },
              { id: 'd', text: '500 mA (0.5 A)' },
            ],
            correctOptionId: 'b',
            hint: 'Unifica unidades primero: 1.5 A = 1500 mA. Luego iguala las que entran (800 + 400 + Id) con lo que sale (1500).',
            steps: [
              'Convierte 1.5 A a miliamperes: 1.5 A = 1500 mA.',
              'Aplica LCK (entran = salen): 800 mA + 400 mA + Id = 1500 mA.',
              'Despeja: Id = 1500 - 1200 = 300 mA (equivale a 0.3 A).',
            ],
          },
        ],
      },
      {
        id: 6,
        unitId: 'unit-3',
        title: 'Introducción a nodos y mallas',
        shortTitle: 'Nodos y Mallas',
        icon: 'network',
        xpReward: 70,
        theory: {
          summary:
            'El Análisis Nodal usa LCK y un nodo de referencia (Tierra = 0 V) para encontrar los voltajes de los nodos. El Análisis de Mallas asigna corrientes de lazo (I₁, I₂) y usa LVK para resolver redes con múltiples lazos.',
          analogy: {
            title: 'Alturas sobre el nivel del mar vs. remolinos',
            description:
              'En nodos eliges el "nivel del mar" (GND = 0 V) y calculas la altura eléctrica (voltaje) de cada cruce. En mallas imaginas la corriente girando en cada ventana del circuito; en la pared compartida entre dos ventanas actúa la diferencia I₁ - I₂.',
          },
          mascotTip:
            'Truco de Voltio: En nodos, si planteas todas las corrientes SALIENDO del nodo VA como (VA - Vvecino)/R, la suma siempre da cero: ¡súper ordenado!',
          formulas: [
            {
              symbol: 'Σ (VA - Vk)/Rk = 0',
              expression: 'Ecuación nodal básica',
              description: 'Corrientes saliendo de VA por cada resistencia hacia nodos vecinos Vk.',
            },
            {
              symbol: 'Σ R·I₁ - Rcomp·I₂ = Σ V',
              expression: 'Ecuación de malla',
              description: 'En la resistencia compartida Rcomp, resta el efecto de la malla vecina.',
            },
          ],
          solvedExample: {
            problem:
              'Calcula el voltaje nodal VA si está conectado a V₁ = 12 V mediante R₁ = 4 Ω, a GND mediante R₂ = 4 Ω, y recibe además una fuente de corriente Is = 1 A entrando al nodo.',
            diagram: {
              type: 'nodal-single',
              v1: '12 V',
              r1: '4 Ω',
              r2: '4 Ω',
              r3: null,
              v2: null,
              isCurrent: '1 A',
            },
            steps: [
              'Aplica LCK en el nodo VA (corrientes saliendo = corriente entrando): (VA - 12)/4 + VA/4 = 1.',
              'Multiplica toda la ecuación por 4: (VA - 12) + VA = 4.',
              'Agrupa: 2·VA = 16 -> VA = 8 V.',
            ],
            finalAnswer: 'VA = 8 V',
          },
        },
        exercises: [
          {
            id: '6-1',
            type: 'numeric',
            quantity: 'voltage',
            expectedBaseValue: 10,
            defaultUnit: 'V',
            displayAnswer: '10 V',
            placeholder: 'Ingresa el valor',
            prompt:
              'Por análisis nodal, el nodo VA se conecta a V₁ = 18 V mediante R₁ = 6 Ω, a tierra (0 V) mediante R₂ = 6 Ω, y a V₂ = 12 V mediante R₃ = 6 Ω. Calcula el voltaje del nodo VA.',
            diagram: {
              type: 'nodal-single',
              v1: '18 V',
              v2: '12 V',
              r1: '6 Ω',
              r2: '6 Ω',
              r3: '6 Ω',
            },
            hint: 'Plantea LCK saliendo de VA: (VA - 18)/6 + VA/6 + (VA - 12)/6 = 0. Multiplica todo por 6 para eliminar denominadores.',
            steps: [
              'Ecuación nodal en VA: (VA - 18)/6 + VA/6 + (VA - 12)/6 = 0.',
              'Multiplica toda la ecuación por 6: (VA - 18) + VA + (VA - 12) = 0.',
              'Simplifica: 3·VA - 30 = 0 -> 3·VA = 30.',
              'Resultado: VA = 10 V.',
            ],
          },
          {
            id: '6-2',
            type: 'multiple-choice',
            prompt:
              'Una fuente de corriente Is = 3 A entra directamente al nodo VA, del cual salen R₁ = 4 Ω y R₂ = 12 Ω hacia tierra (0 V). ¿Cuál es el voltaje VA?',
            diagram: {
              type: 'nodal-current-source',
              isVal: '3 A',
              r1: '4 Ω',
              r2: '12 Ω',
            },
            options: [
              { id: 'a', text: '12 V' },
              { id: 'b', text: '9 V' },
              { id: 'c', text: '48 V' },
              { id: 'd', text: '6 V' },
            ],
            correctOptionId: 'b',
            hint: 'Escribe LCK en VA: VA/4 + VA/12 = 3 (o halla primero el paralelo 4 Ω || 12 Ω y multiplícalo por 3 A).',
            steps: [
              'Ecuación nodal en VA: VA/4 + VA/12 = 3.',
              'Multiplica todo por 12: 3·VA + VA = 36 -> 4·VA = 36.',
              'Despeja: VA = 9 V.',
            ],
          },
          {
            id: '6-3',
            type: 'numeric',
            quantity: 'current',
            expectedBaseValue: 2,
            defaultUnit: 'A',
            displayAnswer: '2 A',
            placeholder: 'Ingresa el valor',
            prompt:
              'En esta red de dos mallas horarias (I₁ e I₂), V₁ = 16 V, R₁ = 2 Ω, la resistencia central compartida es R₃ = 4 Ω, y R₂ = 4 Ω en la malla 2. Calcula la corriente de malla I₂.',
            diagram: {
              type: 'mesh-two-loops',
              v1: '16 V',
              r1: '2 Ω',
              r3: '4 Ω',
              r2: '4 Ω',
            },
            hint: 'Plantea ambas ecuaciones de malla: Malla 1: 6·I₁ - 4·I₂ = 16. Malla 2: -4·I₁ + 8·I₂ = 0 (de aquí obtienes que I₁ = 2·I₂).',
            steps: [
              'Malla 1: (2 + 4)·I₁ - 4·I₂ = 16 -> 6·I₁ - 4·I₂ = 16.',
              'Malla 2: -4·I₁ + (4 + 4)·I₂ = 0 -> 8·I₂ = 4·I₁ -> I₁ = 2·I₂.',
              'Sustituye I₁ = 2·I₂ en la Malla 1: 6·(2·I₂) - 4·I₂ = 16 -> 8·I₂ = 16.',
              'Despeja: I₂ = 2 A (y I₁ = 4 A).',
            ],
          },
          {
            id: '6-4',
            type: 'multiple-choice',
            prompt:
              'En esta red de dos mallas horarias con V₁ = 12 V, R₁ = 2 Ω, R₃ = 6 Ω (compartida) y R₂ = 3 Ω, ¿cuál es la corriente que baja por la resistencia compartida R₃ (IR3 = I₁ - I₂)?',
            diagram: {
              type: 'mesh-two-loops',
              v1: '12 V',
              r1: '2 Ω',
              r3: '6 Ω',
              r2: '3 Ω',
              highlightR3: true,
            },
            options: [
              { id: 'a', text: '1 A' },
              { id: 'b', text: '2 A' },
              { id: 'c', text: '3 A' },
              { id: 'd', text: '5 A' },
            ],
            correctOptionId: 'a',
            hint: 'Primero halla I₁ e I₂ resolviendo las mallas: en Malla 2, 9·I₂ = 6·I₁. Al final recuerda restar I₁ - I₂ para la rama compartida.',
            steps: [
              'Malla 1: (2 + 6)·I₁ - 6·I₂ = 12 -> 8·I₁ - 6·I₂ = 12.',
              'Malla 2: -6·I₁ + (6 + 3)·I₂ = 0 -> 9·I₂ = 6·I₁ -> I₁ = 1.5·I₂.',
              'Sustituye en Malla 1: 8·(1.5·I₂) - 6·I₂ = 12 -> 6·I₂ = 12 -> I₂ = 2 A.',
              'Entonces I₁ = 1.5 × 2 = 3 A, y por R₃ baja IR3 = I₁ - I₂ = 3 A - 2 A = 1 A.',
            ],
          },
        ],
      },
    ],
  },
];

export const ALL_LEVELS = UNITS.flatMap((unit) =>
  unit.levels.map((level) => ({ ...level, unit }))
);

export function getLevelById(levelId) {
  return ALL_LEVELS.find((l) => l.id === Number(levelId)) || ALL_LEVELS[0];
}
