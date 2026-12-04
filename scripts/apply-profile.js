// Reads a profile JSON block from the issue body and writes it into profiles.json.
const fs = require("fs");

const ROSTER = ["Jake","Damiano","Giuliano","Stefano","Marco","Daniel","Brayden","Moretti","Quinn","FA"];
const POS = ["C","LW","RW","LD","RD","G"];
const out = (k, v) => fs.appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${String(v).replace(/[\r\n]/g," ")}\n`);
const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);

try {
  const body = process.env.ISSUE_BODY || "";
  const m = body.match(/```json\s*([\s\S]*?)```/);
  if (!m) throw new Error("no profile data found");
  const d = JSON.parse(m[1]);

  if (!ROSTER.includes(d.name)) throw new Error(`"${d.name}" isn't on the roster`);
  if (!POS.includes(d.pos)) throw new Error("main position is missing");

  // photo: an image dragged into the issue wins, otherwise the small one the site attached
  const ATT = /^https:\/\/(github\.com\/user-attachments\/|user-images\.githubusercontent\.com\/|private-user-images\.githubusercontent\.com\/)[^\s"'()<>]+$/;
  const DATA = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
  const dragged = body.match(/!\[[^\]]*\]\((https:\/\/[^\s)]+)\)/) || body.match(/<img[^>]+src="(https:\/\/[^"]+)"/);
  let photo = "";
  if (dragged && ATT.test(dragged[1])) photo = dragged[1];
  else if (typeof d.photo === "string" && ((DATA.test(d.photo) && d.photo.length <= 20000) || ATT.test(d.photo))) photo = d.photo;

  const num = d.num === "" || d.num === undefined ? "" : Math.max(0, Math.min(99, parseInt(d.num, 10) || 0));
  const profile = {
    pos: d.pos,
    alt: POS.includes(d.alt) ? d.alt : "",
    num,
    shoots: ["Left","Right"].includes(d.shoots) ? d.shoots : "",
    tag: clean(d.tag, 30),
    build: clean(d.build, 40),
    bio: clean(d.bio, 240),
    photo,
    updated: Date.now()
  };

  const file = "profiles.json";
  const all = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8") || "{}") : {};
  all[d.name] = profile;
  fs.writeFileSync(file, JSON.stringify(all, null, 2) + "\n");
  out("ok", "true");
  out("name", d.name);
} catch (e) {
  out("ok", "false");
  out("error", e.message);
}
