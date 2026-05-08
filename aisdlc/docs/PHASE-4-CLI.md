# Phase 4: Delivery & Packaging

## What is it?
This phase packages our Node script into an executable global CLI utility named `aisdlc`.

## How does it work?
By defining `"bin": {"aisdlc": "./engine/index.js"}` in our `package.json`, and running `npm link`. 

## How to Configure / Run
Simply execute:
`npm link` inside the `/aisdlc` folder to map it to your machine's global `$PATH`.

## Real Use Cases
It allows the developer to sit anywhere in their repository (e.g., `/Users/.../QA-Dev/src`) and merely type `aisdlc run ../workflows/test.aisdlc` as if it were a native command like `git` or `npm`.