import Course from "../models/Course.js";
import Session from "../models/Session.js";
import { splitVideoIntoSessions } from "../utils/contentSplitter.js";

export const createCourse = async (req, res) => {
  try {
    const { title, description, price, totalDuration } = req.body;

    const course = await Course.create({
      title,
      description,
      price,
      totalDuration
    });

    const sessionData = splitVideoIntoSessions(totalDuration);

    const sessions = await Promise.all(
      sessionData.map((s, i) =>
        Session.create({
          courseId: course._id,
          title: s.title,
          duration: s.duration,
          videoUrl: `/videos/${course._id}/session${i + 1}.mp4`,
          order: i + 1
        })
      )
    );

    course.sessions = sessions.map(s => s._id);
    await course.save();

    res.json({ success: true, course });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
