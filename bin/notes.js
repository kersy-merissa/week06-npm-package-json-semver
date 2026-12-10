#!/usr/bin/env node
// bin/notes.js — the file that runs when you type `notes` in the terminal
import { run } from "../src/notes.js"

run(process.argv.slice(2))
