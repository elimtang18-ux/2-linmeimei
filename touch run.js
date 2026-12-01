import OpenClaw from "openclaw";

const agent = new OpenClaw.Agent({
  name: "lin-meimei",
  identity: "./identity.md",
  soul: "./soul.md",
  heartbeat: "./heartbeat.md"
});

agent.start();