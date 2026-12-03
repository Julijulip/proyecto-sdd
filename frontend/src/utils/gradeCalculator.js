export function calculateGradeProjection(cuts, minPassing = 3.0, targetGrade = 3.5) {
  if (!Array.isArray(cuts) || cuts.length === 0) {
    return { error: "Agrega al menos una evaluación para calcular." };
  }

  let evaluatedWeight = 0;
  let accumulatedPoints = 0;

  for (const cut of cuts) {
    const grade = Number(cut.grade);
    const weight = Number(cut.weight);

    if (Number.isNaN(grade) || grade < 0 || grade > 5) {
      return { error: `La nota de "${cut.name}" debe estar entre 0.0 y 5.0.` };
    }
    if (Number.isNaN(weight) || weight <= 0 || weight > 100) {
      return { error: `El peso de "${cut.name}" debe estar entre 1% y 100%.` };
    }

    evaluatedWeight += weight;
    accumulatedPoints += grade * (weight / 100);
  }

  if (evaluatedWeight > 100) {
    return {
      error: `La suma de los porcentajes evaluados (${evaluatedWeight}%) supera el 100%. Ajusta los pesos.`,
    };
  }

  const remainingWeight = Number((100 - evaluatedWeight).toFixed(2));
  const accumulatedRounded = Number(accumulatedPoints.toFixed(2));

  if (remainingWeight === 0) {
    const passed = accumulatedRounded >= minPassing;
    return {
      error: null,
      evaluatedWeight,
      remainingWeight: 0,
      accumulatedPoints: accumulatedRounded,
      requiredAverage: 0,
      achievable: passed,
      projectedFinal: accumulatedRounded,
      statusMessage: passed
        ? `¡Felicitaciones! Ya alcanzaste la nota mínima aprobatoria (${minPassing.toFixed(1)}).`
        : `Con el 100% evaluado, faltaron ${(minPassing - accumulatedRounded).toFixed(2)} puntos para llegar a ${minPassing.toFixed(1)}.`,
    };
  }

  const remainingFraction = remainingWeight / 100;
  const neededPoints = minPassing - accumulatedPoints;
  const requiredAverage = neededPoints <= 0 ? 0 : neededPoints / remainingFraction;
  const achievable = requiredAverage <= 5.0;
  const projectedFinal = accumulatedPoints + Number(targetGrade) * remainingFraction;

  let statusMessage = "";
  if (requiredAverage <= 0) {
    statusMessage = `Ya aseguraste la nota mínima (${minPassing.toFixed(1)}) con tus puntos actuales.`;
  } else if (achievable) {
    statusMessage = `Necesitas mantener un promedio mínimo de ${requiredAverage.toFixed(2)} en las evaluaciones restantes.`;
  } else {
    statusMessage = `Matemáticamente requiere ${requiredAverage.toFixed(2)} (supera el máximo de 5.0). Consulta opciones de habilitación o refuerzo.`;
  }

  return {
    error: null,
    evaluatedWeight,
    remainingWeight,
    accumulatedPoints: accumulatedRounded,
    requiredAverage,
    achievable,
    projectedFinal,
    statusMessage,
  };
}