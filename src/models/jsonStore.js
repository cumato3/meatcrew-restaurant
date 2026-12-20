const fs = require("fs").promises;
const path = require("path");

const dataDirectory = path.join(__dirname, "..", "..", "data");

async function read(collection) {
  const filePath = path.join(dataDirectory, `${collection}.json`);
  try {
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function write(collection, items) {
  await fs.mkdir(dataDirectory, { recursive: true });
  const filePath = path.join(dataDirectory, `${collection}.json`);
  const tempPath = `${filePath}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(items, null, 2), "utf8");
  await fs.rename(tempPath, filePath);
}

async function add(collection, item) {
  const items = await read(collection);
  items.unshift(item);
  await write(collection, items);
  return item;
}

async function remove(collection, id) {
  const items = await read(collection);
  const filtered = items.filter(item => String(item.id) !== String(id));
  await write(collection, filtered);
  return items.length !== filtered.length;
}

module.exports = { read, write, add, remove };
