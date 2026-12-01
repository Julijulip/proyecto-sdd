export function calculateGradeSimulation(grades, minGrade = 0.0, maxGrade = 5.0, passingGrade = 3.0, simulatedFuture = null) {
  const validItems = grades.filter((g) => g.weight !== "" && !isNaN(Number(g.weight)));

  let evaluatedWeight = 0;
  let accumulatedPoints = 0;

  for (const item of validItems) {
    const score = Number(item.score);
    const weight = Number(item.weight);

    if (weight < 0 || weight > 100) {
      return { error: "Los porcentajes deben estar entre 0% y 100%." };
    }
    if (score < minGrade || score > maxGrade) {
      return { error: `Todas las calificaciones deben estar entre ${minGrade} y ${maxGrade}.` };
    }

    evaluatedWeight += weight;
    accumulatedPoints += score * (weight / 100);
  }

  evaluatedWeight = Math.round(evaluatedWeight * 100) / 100;
  accumulatedPoints = Math.round(accumulatedPoints * 1000) / 1000;

  if (evaluatedWeight > 100) {
    return { error: `La suma de porcentajes (${evaluatedWeight}%) supera el 100% permitido.` };
  }

  const pendingWeight = Math.round((100 - evaluatedWeight) * 100) / 100;
  const currentWeightedAvg = evaluatedWeight > 0
    ? Math.round((accumulatedPoints / (evaluatedWeight / 100)) * 100) / 100
    : 0;

  const missingPoints = Math.max(0, Math.round((passingGrade - accumulatedPoints) * 1000) / 1000);

  let neededAverage = null;
  let status = "in_progress";
  let statusMessage = "";

  if (pendingWeight === 0) {
    status = accumulatedPoints >= passingGrade ? "passed_complete" : "failed_complete";
    statusMessage = accumulatedPoints >= passingGrade
      ? `¡Felicitaciones! Completaste el 100% con nota final de ${accumulatedPoints.toFixed(2)}.`
      : `Evaluación completada al 100%. Nota final: ${accumulatedPoints.toFixed(2)} (mínima: ${passingGrade}).`;
  } else {
    const rawNeeded = (passingGrade - accumulatedPoints) / (pendingWeight / 100);
    neededAverage = Math.round(rawNeeded * 100) / 100;

    if (neededAverage <= minGrade) {
      neededAverage = minGrade;
      status = "already_passed";
      statusMessage = `¡Meta asegurada! Ya acumulaste ${accumulatedPoints.toFixed(2)} puntos y superas la nota mínima (${passingGrade}).`;
    } else if (neededAverage > maxGrade) {
      status = "impossible";
      statusMessage = `Con el ${pendingWeight}% restante necesitarías ${neededAverage.toFixed(2)}, lo cual supera la nota máxima (${maxGrade}). Consulta con tu docente sobre planes de mejoramiento.`;
    } else {
      status = "achievable";
      statusMessage = `Necesitas un promedio mínimo de ${neededAverage.toFixed(2)} en el ${pendingWeight}% restante para aprobar con ${passingGrade}.`;
    }
  }

  let projectedFinal = null;
  if (simulatedFuture !== null && simulatedFuture !== "" && pendingWeight > 0) {
    const simVal = Number(simulatedFuture);
    if (simVal >= minGrade && simVal <= maxGrade) {
      projectedFinal = Math.round((accumulatedPoints + simVal * (pendingWeight / 100)) * 100) / 100;
    }
  }

  return {
    error: null,
    evaluatedWeight,
    pendingWeight,
    accumulatedPoints,
    currentWeightedAvg,
    missingPoints,
    neededAverage,
    status,
    statusMessage,
    projectedFinal,
  };
}
