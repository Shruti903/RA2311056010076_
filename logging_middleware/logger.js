import axios from "axios";

export const logEvent = async (level, pkg, message) => {
  try {
    await axios.post("http://20.207.122.201/evaluation-service/logs", {
      stack: "frontend",
      level: level,
      package: pkg,
      message: message
    });
  } catch (err) {
    console.error("Logging failed");
  }
};