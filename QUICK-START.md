# Quick Start

Open a terminal in the experiment folder, then:

```bash
npm install   # only where package.json lists dependencies
npm start
```

For built-in Node.js experiments, `npm install` is not needed; `npm start` runs the script. For MongoDB shell experiments, run the `.js` commands inside `mongosh`. For Experiments 9 and 12, configure `.env` from `.env.example` first. For Docker experiments, start Docker Desktop before running `docker compose up --build`.
