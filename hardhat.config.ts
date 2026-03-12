import { defineConfig } from "hardhat/config";

export default defineConfig({
  solidity: {
    compilers: [
      {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 1,
          },
        },
      },
    ],
  },
  paths: {
    sources: "./src",
  },

  // Foundry-only settings (no Hardhat equivalent):
  // - out = "out" → Hardhat uses artifacts/ + cache/
  // - libs = ["lib"] → Hardhat resolves lib/ deps via remappings.txt; npm deps via Node.js resolution
});
