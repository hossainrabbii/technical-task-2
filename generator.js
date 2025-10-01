const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const { execSync } = require("child_process");

const results = [];

fs.createReadStream("websites.csv")
  .pipe(csv())
  .on("data", (row) => {
    results.push(row);
  })
  .on("end", () => {
    results.forEach((row) => {
      const domain = row.domain || row.title || "site";
      const siteName = domain
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/\.com$/, "");

      const siteDir = path.join(__dirname, "build", `${siteName}.com`);

      // copy template folder
      fs.mkdirSync(siteDir, { recursive: true });
      fs.cpSync(path.join(__dirname, "template"), siteDir, { recursive: true });

      // in the copied template, write data.json inside src/
      const srcDir = path.join(siteDir, "src");
      fs.mkdirSync(srcDir, { recursive: true });
      fs.writeFileSync(
        path.join(srcDir, "data.json"),
        JSON.stringify(row, null, 2),
        "utf8"
      );

      console.log("Wrote data.json into", path.join(siteName + ".com", "src/data.json"));

      // now build it
      execSync(`cd ${siteDir} && npm install && npm run build`, {
        stdio: "inherit",
      });

      console.log(`✅ Built site: ${siteDir}`);
    });

    console.log("🎉 All done!");
  });
