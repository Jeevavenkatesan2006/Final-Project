export const splitVideoIntoSessions = (totalDuration) => {
  const chunks = [15, 20, 25, 15, 20, 25];
  let sessions = [];
  let left = totalDuration;

  chunks.forEach((chunk, i) => {
    if (left <= 0) return;

    let duration = Math.min(chunk, left);
    sessions.push({
      title: `Session ${i + 1}`,
      duration
    });
    left -= duration;
  });

  return sessions;
};
