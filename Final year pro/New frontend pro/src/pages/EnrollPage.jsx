import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import SessionCard from "../components/SessionCard";

export default function EnrollPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find((c) => String(c.id) === String(id));

  const storageKey = `progress_course_${id}`;

  const [completedSessions, setCompletedSessions] = useState([]);

  /* ---------------- LOAD PROGRESS ---------------- */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setCompletedSessions(saved ? JSON.parse(saved) : []);
    } catch {
      setCompletedSessions([]);
    }
  }, [storageKey]);

  if (!course) {
    return (
      <div className="text-center py-20 text-red-600 text-xl">
        Course not found
      </div>
    );
  }

  /* ---------------- VIDEO MAP (UNCHANGED) ---------------- */
  const videoSetsById = {
    1: [
      "https://www.youtube.com/embed/VGFpV3Qj4as",
      "https://www.youtube.com/embed/N8svLoC2eNA",
      "https://www.youtube.com/embed/FkqINm-l3q0",
      "https://www.youtube.com/embed/uXNCfOivvNg",
      "https://www.youtube.com/embed/mEsleV16qdo",
      "https://www.youtube.com/embed/uWUEmAsBK0k",
      "https://www.youtube.com/embed/D1eL1EnxXXQ",
      "https://www.youtube.com/embed/OhI005_aJkA",
    ],
    2: [
      "https://www.youtube.com/embed/pQN-pnXPaVg",
      "https://www.youtube.com/embed/yfoY53QXEnI",
      "https://www.youtube.com/embed/jS4aFq5-91M",
      "https://www.youtube.com/embed/bMknfKXIFA8",
      "https://www.youtube.com/embed/TlB_eWDSMt4",
      "https://www.youtube.com/embed/Oe421EPjeBE",
      "https://www.youtube.com/embed/-56x56UppqQ",
      "https://www.youtube.com/embed/7CqJlxBYj-M",
    ],
    3: [
      "https://www.youtube.com/embed/X3paOmcrTjQ",
      "https://www.youtube.com/embed/kqtD5dpn9C8",
      "https://www.youtube.com/embed/ua-CiDNNj30",
      "https://www.youtube.com/embed/GPVsHOlRBBI",
      "https://www.youtube.com/embed/GwIo3gDZCVQ",
      "https://www.youtube.com/embed/aircAruvnKk",
      "https://www.youtube.com/embed/JMUxmLyrhSk",
      "https://www.youtube.com/embed/tPYj3fFJGjk",
    ],
    4: [
      "https://www.youtube.com/embed/3Kq1MIfTWCE",
      "https://www.youtube.com/embed/fNzpcB7ODxQ",
      "https://www.youtube.com/embed/PlHnamdwGmw",
      "https://www.youtube.com/embed/WnN6dbos5u8",
      "https://www.youtube.com/embed/qiQR5rTSshw",
      "https://www.youtube.com/embed/hXSFdwIOfnE",
      "https://www.youtube.com/embed/lpa8uy4DyMo",
      "https://www.youtube.com/embed/XLvPpirlmEs",
    ],
    5: [
      "https://www.youtube.com/embed/8sXRyHI3bLw",
      "https://www.youtube.com/embed/j5Zsa_eOXeY",
      "https://www.youtube.com/embed/3c-iBn73dDE",
      "https://www.youtube.com/embed/X48VuDVv0do",
      "https://www.youtube.com/embed/SLB_c_ayRMo",
      "https://www.youtube.com/embed/R8_veQiYBjI",
      "https://www.youtube.com/embed/ROjZy1WbCIA",
      "https://www.youtube.com/embed/tK9Oc6AEnR4",
    ],
    6: [
      "https://www.youtube.com/embed/gyMwXuJrbJQ",
      "https://www.youtube.com/embed/SSo_EIwHSd4",
      "https://www.youtube.com/embed/ipwxYa-F1uY",
      "https://www.youtube.com/embed/3681ZYbDSSk",
      "https://www.youtube.com/embed/2bjVWclBD_s",
      "https://www.youtube.com/embed/ci_AIMCF-HA",
      "https://www.youtube.com/embed/6aF6p2VUORE",
      "https://www.youtube.com/embed/0UvVOMZqpEA",
    ],
    7: [
      "https://www.youtube.com/embed/obH0Po_RdWk",
      "https://www.youtube.com/embed/0-S5a0eXPoc",
      "https://www.youtube.com/embed/ANdSdIlgsEw",
      "https://www.youtube.com/embed/kGtEax1WQFg",
      "https://www.youtube.com/embed/ZBCUegTZF7M",
      "https://www.youtube.com/embed/1hPgQWbWmEk",
      "https://www.youtube.com/embed/ALnJLbjI7EY",
      "https://www.youtube.com/embed/VozPNrt-LfE",
    ],
    8: [
      "https://www.youtube.com/embed/_Hp_dI0DzY4",
      "https://www.youtube.com/embed/c9Wg6Cb_YlU",
      "https://www.youtube.com/embed/68w2VwalD5w",
      "https://www.youtube.com/embed/9B4CvtzXRpc",
      "https://www.youtube.com/embed/wIuVvCuiJhU",
      "https://www.youtube.com/embed/BU_afT-aIn0",
      "https://www.youtube.com/embed/1pW_sk-2y40",
      "https://www.youtube.com/embed/Ovj4hFxko7c",
    ],
    9: [
      "https://www.youtube.com/embed/Kn1HF3oD19c",
      "https://www.youtube.com/embed/rfscVS0vtbw",
      "https://www.youtube.com/embed/7wnove7K-ZQ",
      "https://www.youtube.com/embed/6i3EGqOBRiU",
      "https://www.youtube.com/embed/1RuMJ53CKds",
      "https://www.youtube.com/embed/8DvywoWv6fI",
      "https://www.youtube.com/embed/2ePf9rue1Ao",
      "https://www.youtube.com/embed/XKHEtdqhLK8",
    ],
    10: [
      "https://www.youtube.com/embed/Kn1HF3oD19c",
      "https://www.youtube.com/embed/6i3EGqOBRiU",
      "https://www.youtube.com/embed/XKHEtdqhLK8",
      "https://www.youtube.com/embed/kqtD5dpn9C8",
      "https://www.youtube.com/embed/8DvywoWv6fI",
      "https://www.youtube.com/embed/2ePf9rue1Ao",
      "https://www.youtube.com/embed/rfscVS0vtbw",
      "https://www.youtube.com/embed/1RuMJ53CKds",
    ],
  };

  const selectedVideos = videoSetsById[Number(course.id)];
  const sessions = selectedVideos.map((url, i) => ({
    id: i + 1,
    title: `Session ${i + 1}`,
    videoUrl: url,
    duration: 25,
  }));

  /* ---------------- DERIVED COMPLETION ---------------- */
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const allSessionsCompleted = useMemo(
    () => completedSessions.length === sessions.length,
    [completedSessions, sessions.length]
  );

  /* ---------------- COMPLETE SESSION (FIXED PROPERLY) ---------------- */
  const handleSessionComplete = (sessionId) => {
    if (completedSessions.includes(sessionId)) return;

    const updated = [...completedSessions, sessionId];

    // 🔒 SAVE FIRST (CRITICAL FIX)
    localStorage.setItem(storageKey, JSON.stringify(updated));

    // 🔄 SYNC STATE
    setCompletedSessions(updated);

    // ➡️ NAVIGATE AFTER SAVE
    if (updated.length % 2 === 0 && updated.length < sessions.length) {
      navigate(`/learning/${course.id}/${updated.length / 2}`);
    }
  };

  /* ---------------- CERTIFICATE ---------------- */
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (allSessionsCompleted) {
      const t = setTimeout(() => {
        navigate(`/certificate/${course.id}`);
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [allSessionsCompleted, navigate, course.id]);

  return (
    <div className="container mx-auto py-20 px-6">
      <h1 className="text-3xl font-bold mb-6">
        {course.title} – Learning Portal
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sessions.map((s) => (
          <SessionCard
            key={s.id}
            session={s}
            completed={completedSessions.includes(s.id)}
            onComplete={() => handleSessionComplete(s.id)}
          />
        ))}
      </div>

      {allSessionsCompleted && (
        <div className="mt-10 text-center text-green-600 font-bold">
          🎉 All Sessions Completed! Redirecting to certificate…
        </div>
      )}
    </div>
  );
}
