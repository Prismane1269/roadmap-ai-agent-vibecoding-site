(function () {
  const START_KEY = "roadmap_ai_start_date";
  const CHECK_KEY = "roadmap_ai_checks";

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function getChecks() {
    return safeParse(localStorage.getItem(CHECK_KEY), {});
  }

  function setChecks(checks) {
    localStorage.setItem(CHECK_KEY, JSON.stringify(checks));
    window.dispatchEvent(new CustomEvent("roadmap:checks-changed"));
  }

  function getStartDate() {
    return localStorage.getItem(START_KEY) || "";
  }

  function setStartDate(date) {
    if (date) {
      localStorage.setItem(START_KEY, date);
    } else {
      localStorage.removeItem(START_KEY);
    }
    window.dispatchEvent(new CustomEvent("roadmap:start-date-changed"));
  }

  function toggleCheck(key, nextValue) {
    const checks = getChecks();
    checks[key] = nextValue;
    setChecks(checks);
  }

  function isChecked(key) {
    return Boolean(getChecks()[key]);
  }

  function traverseChecklistItems(roadmapData) {
    const items = [];
    if (!roadmapData || !roadmapData.phases) {
      return items;
    }

    roadmapData.phases.forEach((phase, phaseIndex) => {
      phase.weeks.forEach((week) => {
        week.days.forEach((day) => {
          (day.checkpoints || []).forEach((checkpoint, checkpointIndex) => {
            items.push({
              key: `phase-${phaseIndex + 1}-week-${week.number}-day-${day.number}-check-${checkpointIndex + 1}`,
              phaseId: phase.id,
              weekNumber: week.number,
              dayNumber: day.number,
              label: checkpoint,
            });
          });
        });
      });
    });

    return items;
  }

  function getCompletionMetrics(roadmapData) {
    const items = traverseChecklistItems(roadmapData);
    const total = items.length;
    const done = items.filter((item) => isChecked(item.key)).length;
    return {
      total,
      done,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
    };
  }

  function getPhaseMetrics(roadmapData, phaseId) {
    const items = traverseChecklistItems(roadmapData).filter((item) => item.phaseId === phaseId);
    const total = items.length;
    const done = items.filter((item) => isChecked(item.key)).length;
    return {
      total,
      done,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
    };
  }

  function dateDiffInDays(startDate, endDate) {
    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T00:00:00");
    const milliseconds = end.getTime() - start.getTime();
    return Math.floor(milliseconds / 86400000);
  }

  function getLocalDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function getCurrentDayInfo(roadmapData) {
    const startDate = getStartDate();
    if (!startDate || !roadmapData) {
      return null;
    }

    const currentDate = getLocalDateString();
    const dayOffset = dateDiffInDays(startDate, currentDate);

    if (dayOffset < 0) {
      return {
        index: 0,
        started: false,
        startsIn: Math.abs(dayOffset),
        currentDate,
      };
    }

    const totalDays = roadmapData.totalDays || 112;
    const clampedIndex = Math.min(dayOffset + 1, totalDays);
    const flatDays = [];

    roadmapData.phases.forEach((phase) => {
      phase.weeks.forEach((week) => {
        week.days.forEach((day) => {
          flatDays.push({
            phase,
            week,
            day,
          });
        });
      });
    });

    return {
      index: clampedIndex,
      started: true,
      complete: clampedIndex >= totalDays,
      currentDate,
      current: flatDays[clampedIndex - 1] || flatDays[flatDays.length - 1],
    };
  }

  window.ProgressStore = {
    getChecks,
    getStartDate,
    setStartDate,
    toggleCheck,
    isChecked,
    traverseChecklistItems,
    getCompletionMetrics,
    getPhaseMetrics,
    getCurrentDayInfo,
  };
})();
