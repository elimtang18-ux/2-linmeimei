import OpenClaw from "openclaw";

const linMeimei = new OpenClaw.Agent({
  name: "linmeimei",
  identity: "./identity.md",
  soul: "./soul.md",
  heartbeat: "./heartbeat.md",
  model: "deepseek/deepseek-v4-flash"
});

// Start the agent directly
linMeimei.start();
console.log("LinMeimei is now running! You can chat with her here.");