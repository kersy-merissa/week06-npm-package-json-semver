// =============================================
// notes-cli — the app logic
// Notes are saved in a JSON file in your home folder,
// so the `notes` command works from ANY folder.
// =============================================

import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import chalk from "chalk"

const NOTES_FILE = path.join(os.homedir(), ".notes-cli.json")

// ---------- Colour helpers ----------
const success = (message) => console.log(chalk.green(`✔ ${message}`))
const error = (message) => console.log(chalk.red(`✖ ${message}`))
const hint = (message) => console.log(chalk.dim(message))

// ---------- Reading and saving ----------
function loadNotes() {
  if (!fs.existsSync(NOTES_FILE)) return []
  try {
    return JSON.parse(fs.readFileSync(NOTES_FILE, "utf8"))
  } catch {
    error(`Could not read ${NOTES_FILE} — starting with an empty list.`)
    return []
  }
}

function saveNotes(notes) {
  fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2))
}

// ---------- Commands ----------
function addNote(text) {
  if (!text) {
    error("Please write the note text.")
    hint('Example: notes add "Revise semver"')
    return
  }
  const notes = loadNotes()
  const id = notes.length > 0 ? Math.max(...notes.map((n) => n.id)) + 1 : 1
  const note = { id, text, createdAt: new Date().toISOString() }
  saveNotes([...notes, note])
  success(`Added note #${id}: ${text}`)
}

function listNotes() {
  const notes = loadNotes()
  if (notes.length === 0) {
    hint("No notes yet.")
    hint('Add one with: notes add "Revise semver"')
    return
  }
  console.log(chalk.bold(`Your notes (${notes.length}):`))
  notes.forEach((note) => {
    const date = new Date(note.createdAt).toLocaleDateString()
    console.log(
      `  ${chalk.cyan(`#${note.id}`)} ${note.text} ${chalk.dim(`(${date})`)}`,
    )
  })
}

function removeNote(idText) {
  const id = Number(idText)
  if (!Number.isInteger(id)) {
    error("Please give the number of the note to remove.")
    hint("Example: notes remove 2   (see numbers with: notes list)")
    return
  }
  const notes = loadNotes()
  const note = notes.find((n) => n.id === id)
  if (!note) {
    error(`Note #${id} not found.`)
    hint("See all notes with: notes list")
    return
  }
  saveNotes(notes.filter((n) => n.id !== id))
  success(`Removed note #${id}: ${note.text}`)
}

function clearNotes() {
  saveNotes([])
  success("All notes deleted.")
}

function showHelp() {
  console.log(chalk.bold("notes — a tiny command-line notes app\n"))
  console.log("Usage:")
  console.log(`  notes add "text"    ${chalk.dim("add a new note")}`)
  console.log(`  notes list          ${chalk.dim("show all notes")}`)
  console.log(`  notes remove <id>   ${chalk.dim("delete one note")}`)
  console.log(`  notes clear         ${chalk.dim("delete all notes")}`)
  console.log(`  notes help          ${chalk.dim("show this help")}`)
  hint(`\nNotes are saved in ${NOTES_FILE}`)
}

// ---------- Entry point ----------
export function run(args) {
  const [command, ...rest] = args

  switch (command) {
    case "add":
      return addNote(rest.join(" ").trim())
    case "list":
      return listNotes()
    case "remove":
      return removeNote(rest[0])
    case "clear":
      return clearNotes()
    case "help":
    case undefined:
      return showHelp()
    default:
      error(`Unknown command: ${command}`)
      hint("Run: notes help")
      process.exitCode = 1
  }
}
