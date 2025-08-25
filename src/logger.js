
const customLogger = (message, data = null) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    message,
    data
  };

  
  let logs = JSON.parse(localStorage.getItem("logs") || "[]");
  logs.push(logEntry);
  localStorage.setItem("logs", JSON.stringify(logs));
};

export default customLogger;
